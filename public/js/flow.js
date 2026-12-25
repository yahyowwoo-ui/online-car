// Городской поток: машины едут по полосам настоящих улиц, держат дистанцию, стоят на красный, уступают и перестраиваются.
// Здесь только логика, без графики: её же проверяет tests/traffic.mjs. Рисует машины traffic.js.
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const PATH = 95; // на столько метров вперёд у машины готов путь
// ---------- светофоры: одни часы для ламп и для машин ----------
export const CYCLE = 24000, RED_ALL = 1800; // мс: полкруга одним, полкруга другим, между ними красный всем
export function greenGroup(now) {
  const t = ((now % CYCLE) + CYCLE) % CYCLE, half = CYCLE / 2, g = t < half ? 0 : 1;
  return t % half < half - RED_ALL ? g : -1;
}
const groupOf = (tan) => (Math.abs(tan.z) > 0.7 ? 0 : 1); // та же делёжка, что у столбов в openworld.js

const NATURE = [ // характер водителя: скорость, разгон, дистанция (с), как часто
  { v: 0.86, a: 1.5, gap: 1.9, w: 3 }, // спокойный
  { v: 1, a: 2, gap: 1.5, w: 5 },
  { v: 0.8, a: 1.3, gap: 2.4, w: 2 }, // осторожный
  { v: 1.14, a: 2.6, gap: 1.15, w: 2 }, // динамичный
];
const LEN = { bus: 5, jeep: 4.55, sedan: 4.6, hatch: 4.1, coupe: 4.55 };
const KINDS = [['sedan', 5], ['hatch', 4], ['jeep', 2], ['bus', 2], ['coupe', 1]];
const pick = (list, r) => { let s = 0; for (const x of list) s += x[1]; r *= s; for (const x of list) if ((r -= x[1]) < 0) return x[0]; return list[0][0]; };

export class Flow {
  constructor(track, rand = Math.random) {
    this.track = track;
    this.rand = rand;
    this.cars = [];
    this.want = 0;
    this.id = 1;
    this.t = 0;
    this.tick = 0;
    this.lit = new Set((track.lights || []).map((g) => track.nodeAt[g[0]]));
    this.hold = new Map(); // перекрёсток → кто сейчас проезжает
    this.queue = new Map(); // перекрёсток → кто дольше всех уступает
    this.stats = { born: 0, stuck: 0, laneChanges: 0, solved: 0 };
  }
  // середина полосы k (0 — ближняя к оси) на дороге R при движении dir: сколько метров вбок от оси
  laneOff(R, dir, k) {
    const w = this.width(R);
    return R.one ? R.half - 0.6 - (k + 0.5) * w : -dir * (0.15 + (k + 0.5) * w);
  }
  // Сколько полос помещается на самом деле: у узких улиц в данных карты их записано больше, чем влезает машин
  lanes(R) { return (R.fit ??= Math.max(1, Math.min(R.lanes, Math.floor((R.one ? 2 * R.half - 1.2 : R.half - 0.6) / 2.7)))); }
  width(R) { return (R.one ? 2 * R.half - 1.2 : R.half - 0.6) / this.lanes(R); }
  // Встречные половины проспекта местами начерчены внахлёст (оси ближе, чем сумма полуширин).
  // Сколько левых полос накрыто встречной дорогой — по ним не ездим.
  first(id) {
    const T = this.track, R = T.roads[id];
    if (R.first !== undefined) return R.first;
    R.first = 0;
    if (!R.one || this.lanes(R) < 2) return 0;
    let gap = 1e9;
    for (let i = R.from + 2; i < R.to - 2; i += 2) {
      if (T.crossR[i]) continue;
      const p = T.pts[i], t = T.tan[i], sd = T.side[i];
      for (const [ox, oz] of [[0, 0], [sd.x * 6, sd.z * 6]]) for (const j of T.cells.get((Math.floor((p.x + ox) / 8) + 4096) * 8192 + Math.floor((p.z + oz) / 8) + 4096) || []) {
        if (T.road[j] === id || t.x * T.tan[j].x + t.z * T.tan[j].z > -0.8) continue;
        const o = T.offset(j, p.x, p.z);
        if (o && Math.abs(o[1] - p.y) < 1.2 && (T.pts[j].x - p.x) * sd.x + (T.pts[j].z - p.z) * sd.z > 0) gap = Math.min(gap, Math.abs(o[0]));
      }
    }
    while (R.first < this.lanes(R) - 1 && this.laneOff(R, 1, R.first) + 1.2 > gap / 2) R.first++;
    return R.first;
  }
  limit(R) { return R.r >= 5 ? 16.7 : R.r >= 3 ? 13.9 : R.r === 2 ? 11.1 : 8.4; }
  ahead(i, dir) { const R = this.track.roads[this.track.road[i]]; return R.loop ? 1e3 : dir > 0 ? R.to - 1 - i : i - R.from; }

  // ---------- путь ----------
  put(c, x, y, z, lim) {
    const n = c.P.length, p = c.P[n - 1];
    if (p) {
      const d = Math.hypot(x - p.x, z - p.z);
      if (d < 0.4) return;
      const h = Math.atan2(x - p.x, z - p.z);
      let dh = n > 1 ? h - p.h : 0;
      dh = Math.atan2(Math.sin(dh), Math.cos(dh));
      if (n > 1) p.v = Math.min(p.v, Math.sqrt(2.4 / Math.max(1e-3, Math.abs(dh) / Math.max(2, d))));
      c.P.push({ x, y, z, s: p.s + d, h, v: lim });
      if (n === 1) p.h = h;
    } else c.P.push({ x, y, z, s: c.s, h: 0, v: lim });
  }
  lanePoint(i, dir, k) {
    const T = this.track, R = T.roads[T.road[i]], o = this.laneOff(R, dir, k), p = T.pts[i], s = T.side[i];
    return [p.x + s.x * o, p.y, p.z + s.z * o];
  }
  // куда можно поехать с перекрёстка: своя дорога прямо и все остальные, кроме разворота
  exits(i, dir, k) {
    const T = this.track, R = T.roads[T.road[i]], g = T.nodes[T.nodeAt[i]], a = T.tan[i], out = [];
    for (const j of g) for (const d of [1, -1]) {
      const Q = T.roads[T.road[j]];
      if ((Q.one && d < 0) || this.ahead(j, d) < 4 || Math.abs(T.pts[j].y - T.pts[i].y) > 1.2) continue;
      const b = T.tan[Math.max(Q.from, Math.min(Q.to - 1, j + d * 2))], cos = (a.x * b.x + a.z * b.z) * dir * d, left = (a.z * b.x - a.x * b.z) * dir * d;
      if (cos < -0.7) continue;
      const turn = cos > 0.82 ? 0 : left > 0 ? 1 : 2;
      out.push({ j, d, turn, w: (turn ? 1 : 5) * (0.5 + Q.r * 0.3) });
    }
    // налево — из левой полосы, направо — из правой; если больше ехать некуда, годится любая
    const ok = out.filter((e) => e.turn === 0 || this.lanes(R) < 2 || (e.turn === 1 ? k === this.first(T.road[i]) : k === this.lanes(R) - 1));
    return ok.length ? ok : out;
  }
  extend(c) {
    const T = this.track, q = c.q, R = T.roads[T.road[q.i]], node = T.nodeAt[q.i], g = node && T.nodes[node];
    if (g && g.length > 1 && q.done !== q.i) {
      const E = this.exits(q.i, q.dir, q.k);
      if (E.length) {
        const e = this.pickExit(E), Q = T.roads[T.road[e.j]], wide = Math.max(...g.map((j) => T.roads[T.road[j]].half)) + 1.8, C = T.pts[q.i], a = T.tan[q.i];
        // отступаем к началу перекрёстка — там стоп-линия
        while (c.P.length > 3 && c.P[c.P.length - 1].s > Math.max(c.s + 3, c.free) && Math.hypot(c.P[c.P.length - 1].x - C.x, c.P[c.P.length - 1].z - C.z) < wide) c.P.pop();
        const A = c.P[c.P.length - 1], n = Math.min(this.ahead(e.j, e.d), Math.ceil(wide / 4)), end = T.step(e.j, e.d * n);
        const f0 = this.first(T.road[e.j]), k = e.turn === 1 ? f0 : e.turn === 2 ? this.lanes(Q) - 1 : clamp(q.k, f0, this.lanes(Q) - 1), B = this.lanePoint(end, e.d, k), b = T.tan[end], L = Math.hypot(B[0] - A.x, B[2] - A.z) * (e.turn ? 0.5 : 0.35);
        const hx = Math.sin(A.h), hz = Math.cos(A.h), lim = e.turn ? 7.5 : Math.min(this.limit(R), this.limit(Q)), m = Math.max(3, Math.round(L / 1.1));
        const X = [A.x, A.x + hx * L, B[0] - b.x * e.d * L, B[0]], Z = [A.z, A.z + hz * L, B[2] - b.z * e.d * L, B[2]];
        const stop = { s: A.s, node, sig: this.lit.has(node), grp: groupOf(a), turn: e.turn, from: T.road[q.i] };
        for (let u = 1; u <= m; u++) {
          const t = u / m, w = 1 - t, f = (P) => w * w * w * P[0] + 3 * w * w * t * P[1] + 3 * w * t * t * P[2] + t * t * t * P[3];
          this.put(c, f(X), A.y + (B[1] - A.y) * t, f(Z), lim);
        }
        c.free = stop.out = c.P[c.P.length - 1].s;
        c.stops.push(stop);
        c.q = { i: end, dir: e.d, k, done: end };
        return true;
      }
    }
    if (this.ahead(q.i, q.dir) < 1) return false; // тупик или край карты
    q.i = T.step(q.i, q.dir);
    q.done = -1;
    this.put(c, ...this.lanePoint(q.i, q.dir, q.k), this.limit(R));
    return true;
  }
  pickExit(E) { let r = this.rand() * E.reduce((s, e) => s + e.w, 0); for (const e of E) if ((r -= e.w) < 0) return e; return E[0]; }
  // где машина: точка пути на расстоянии s
  at(c, s, o = {}) {
    const P = c.P;
    let k = s >= (P[c.n]?.s ?? 1e9) ? c.n : 0;
    while (k < P.length - 2 && P[k + 1].s < s) k++;
    const a = P[k], b = P[k + 1] || a, u = clamp((s - a.s) / (b.s - a.s || 1), 0, 1);
    o.k = k;
    o.x = a.x + (b.x - a.x) * u;
    o.y = a.y + (b.y - a.y) * u;
    o.z = a.z + (b.z - a.z) * u;
    const h0 = P[Math.max(0, k)].h, h1 = b.h, w = u < 0.5 ? 0 : 0;
    let dh = Math.atan2(Math.sin(h1 - h0), Math.cos(h1 - h0));
    o.yaw = h0 + dh * (u + w);
    o.slope = Math.atan2(b.y - a.y, b.s - a.s || 1);
    return o;
  }

  // ---------- появление и уход ----------
  // eye: { x, z, hx, hz (куда смотрит камера), v } — вокруг этого места живёт поток
  spawn(eye, near = 75, far = 200) {
    const T = this.track, a = Math.atan2(eye.hx, eye.hz) + (this.rand() < 0.6 && eye.v > 8 ? (this.rand() - 0.5) * 1.6 : (this.rand() - 0.5) * 6.28), d = near + this.rand() * (far - near);
    const n = T.nearest(eye.x + Math.sin(a) * d, eye.z + Math.cos(a) * d);
    if (!n || n.d > 60) return null;
    const i = n.i, R = T.roads[T.road[i]];
    // чем главнее улица, тем больше на ней машин; во дворах почти пусто
    if (!R.lanes || R.dirt || this.rand() > [0.12, 0.22, 0.5, 0.75, 0.9, 1][clamp(R.r || 1, 0, 5)]) return null;
    const dir = R.one || this.rand() < 0.5 ? 1 : -1, f0 = this.first(T.road[i]), k = f0 + Math.floor(this.rand() * (this.lanes(R) - f0));
    if (this.ahead(i, dir) < 6 || T.crossR[i]) return null;
    const [x, y, z] = this.lanePoint(i, dir, k), dx = x - eye.x, dz = z - eye.z, D = Math.hypot(dx, dz);
    // не появляемся на глазах: ближе 150 м — только за спиной камеры
    if (D < near * 0.85 || (D < 150 && (dx * eye.hx + dz * eye.hz) / D > 0.25)) return null;
    for (const c of this.cars) if (Math.hypot(c.x - x, c.z - z) < 16 && Math.abs(c.y - y) < 3) return null;
    return this.add(i, dir, k);
  }
  add(i, dir, k) {
    const T = this.track, R = T.roads[T.road[i]], w = NATURE.flatMap((q, n) => Array(q.w).fill(n)), nat = NATURE[w[Math.floor(this.rand() * w.length)]], model = pick(KINDS, this.rand());
    const c = { id: this.id++, model, len: LEN[model], taxi: model === 'sedan' && this.rand() < 0.3, tint: this.rand(), nat, s: 0, v: 0, a: 0, lat: 0, P: [], n: 0, stops: [], free: 0, q: { i, dir, k, done: -1 }, sig: 0, brake: false, wait: 0, stun: 0, kx: 0, kz: 0, seen: 0, age: 0 };
    this.put(c, ...this.lanePoint(i, dir, k), this.limit(R));
    while (c.P[c.P.length - 1].s < PATH && this.extend(c));
    if (c.P[c.P.length - 1].s < 20) return null;
    c.v = Math.min(this.limit(R) * nat.v * 0.7, c.stops.length ? Math.sqrt(4 * Math.max(0, c.stops[0].s - c.len)) : 99); // у стоп-линии успеет остановиться
    this.pose(c);
    this.cars.push(c);
    this.stats.born++;
    return c;
  }
  drop(c) {
    for (const [n, h] of this.hold) if (h.c === c) this.hold.delete(n);
    this.cars.splice(this.cars.indexOf(c), 1);
    c.gone = true;
  }
  pose(c) {
    const o = this.at(c, c.s, (c.o ??= {})), sn = Math.sin(o.yaw), cs = Math.cos(o.yaw);
    c.n = o.k;
    c.x = o.x + cs * c.lat + c.kx;
    c.y = o.y;
    c.z = o.z - sn * c.lat + c.kz;
    // перестраиваясь, машина чуть повёрнута
    c.yaw = o.yaw + Math.atan2(c.latV || 0, Math.max(5, c.v)) * 0.8;
    c.pitch = -o.slope;
    c.vx = Math.sin(c.yaw) * c.v;
    c.vz = Math.cos(c.yaw) * c.v;
  }

  // ---------- решения ----------
  // others: [{ x, y, z, vx, vz, r }] — игроки и пешеходы, которых надо видеть
  think(c, others, now) {
    const P = c.P, top = c.nat.v, half = c.len / 2;
    let acc = 4, block = null, gapB = 1e9;
    // 1. скорость на этом участке и заранее перед поворотами
    let want = 1e9;
    for (let k = c.n; k < P.length && P[k].s < c.s + 60; k++) want = Math.min(want, Math.sqrt((P[k].v * top) ** 2 + 2 * 2 * Math.max(0, P[k].s - c.s - 1)));
    if (!Number.isFinite(want)) want = 5;
    // 2. кто впереди на моём пути
    const look = Math.max(16, c.v * 3.2 + 10);
    const scan = (o, r, vx, vz, who) => {
      if (Math.abs((o.y ?? c.y) - c.y) > 3) return;
      const dx = o.x - c.x, dz = o.z - c.z, D = Math.hypot(dx, dz);
      if (D > look + 6) return;
      for (let k = c.n; k < P.length && P[k].s < c.s + look; k++) {
        if (P[k].s < c.s - 1) continue;
        const h = P[k].h, cx = P[k].x + Math.cos(h) * c.lat, cz = P[k].z - Math.sin(h) * c.lat, ex = o.x - cx, ez = o.z - cz, along = ex * Math.sin(h) + ez * Math.cos(h), side = ex * Math.cos(h) - ez * Math.sin(h);
        if (Math.abs(along) > 2.4 || Math.abs(side) > 1.05 + r) continue;
        // бок о бок и на слиянии уступает тот, кто сзади
        if (who && P[k].s + along - c.s < (who.id < c.id ? -0.3 : 0.3)) return;
        const g = P[k].s + along - c.s - half - (who?.len || 4.6) / 2;
        if ((who || g > -half * 1.6) && g < gapB) (gapB = g), (block = { v: vx * Math.sin(h) + vz * Math.cos(h), who, o });
        return;
      }
    };
    for (const q of this.cars) if (q !== c && !(c.pass > 0 && q === c.by && Math.cos(q.yaw - c.yaw) < 0.9)) {
      scan(q, 0.95, q.vx, q.vz, q);
      // тот, кто едет наперерез: смотрим, где он будет через секунду
      if (q.v > 1 && Math.cos(q.yaw - c.yaw) < 0.95 && Math.hypot(q.x - c.x, q.z - c.z) < 22) scan({ x: q.x + q.vx, y: q.y, z: q.z + q.vz }, 0.8, 0, 0, q);
    }
    for (const q of others) scan(q, q.r ?? 0.95, q.vx || 0, q.vz || 0, null);
    // модель «разумного водителя»: держим дистанцию по времени и по скорости сближения
    const free = 1 - (c.v / Math.max(0.5, want)) ** 4;
    acc = c.nat.a * Math.max(-3, free);
    if (block) {
      const dv = c.v - block.v, s0 = 2.2, S = s0 + Math.max(0, c.v * c.nat.gap + (c.v * dv) / (2 * Math.sqrt(c.nat.a * 3)));
      acc = Math.min(acc, c.nat.a * (free - (S / Math.max(0.4, gapB)) ** 2));
    }
    // 3. стоп-линии: красный, занятый перекрёсток
    c.why = block && gapB < 12 ? 'car' : '';
    while (c.stops.length && c.stops[0].out < c.s - half) {
      const st = c.stops.shift(), h = this.hold.get(st.node);
      if (h?.c === c) this.hold.delete(st.node);
    }
    let sig = c.shift || 0;
    for (const st of c.stops) {
      const d = st.s - c.s - half - 0.6;
      if (st.turn && d < 42 && !sig) sig = st.turn;
      if (d < -1.5 || d > 60) continue; // уже на перекрёстке — освобождаем его, не останавливаясь
      const need = (c.v * c.v) / (2 * 4.5);
      let stop = st.sig && greenGroup(now) !== st.grp && !(d < need && greenGroup(now - 2200) === st.grp); // только что погас — затормозить уже не успеть
      if (stop) c.why = 'red';
      if (!stop) {
        // занимаем перекрёсток: главная дорога — заранее, второстепенная — когда подъехала
        const main = (this.track.roads[st.from].r || 1) >= 3, h = this.hold.get(st.node);
        if (h && h.c !== c && !h.c.gone && this.t - h.t < 9 && !(h.from === st.from && h.turn === st.turn)) {
          if (!(st.sig && h.from !== st.from && h.turn === 0 && st.turn === 0)) {
            (stop = true), (c.why = 'yield');
            const w = this.queue.get(st.node);
            if (!w || w.c.gone || this.t - w.seen > 0.5) this.queue.set(st.node, { c, from: st.from, since: this.t, seen: this.t });
            else if (w.c === c) w.seen = this.t;
          }
        } else if (h && h.c !== c && !h.c.gone && d > 0.5 && this.late(st)) (stop = true), (c.why = 'yield'); // за вереницей с одной улицы давно ждут — пропускаем по одному
        else if (d > 0.5 && (!h || h.c !== c) && this.late(st)) (stop = true), (c.why = 'yield');
        else if (d < (main || st.sig ? 14 + c.v * 1.4 : 5 + c.v * 0.7) && (!h || h.c === c || h.c.gone || this.t - h.t >= 9)) this.hold.set(st.node, { c, from: st.from, turn: st.turn, t: h?.c === c ? h.t : this.t });
      }
      if (stop) {
        const S = 0.6 + (c.v * c.v) / (2 * 2.4);
        const hard = (c.v * c.v) / (2 * Math.max(0.3, d));
        acc = Math.min(acc, d < 0.7 ? -7 : c.nat.a * (free - (S / d) ** 2), hard > 1.3 ? -hard * 1.12 : 9);
        break;
      }
    }
    // 4. долго стоим за тем, кто не едет, или плетёмся — перестраиваемся
    c.wait = block && gapB < 14 && block.v < want * 0.55 && c.why === 'car' ? c.wait + 0.1 : 0;
    if (c.wait > (block?.who ? 3.5 : 2.2) && !c.shift && c.stun <= 0) this.changeLane(c, block, others);
    c.a = clamp(acc, -7.5, c.nat.a);
    c.sig = c.stun > 0 ? 3 : sig;
    c.pass = Math.max(0, (c.pass || 0) - 0.1);
    // две машины потока ждут друг друга: та, что приехала раньше, проезжает первой
    if (c.stuck > 5 && block?.who && block.who.v < 0.3 && !(c.pass > 0) && (!block.who.block || block.who.block === c || block.who.stuck > 5) && c.id < block.who.id && Math.cos(block.who.yaw - c.yaw) < 0.9) (c.pass = 4), (c.by = block.who), this.stats.solved++;
    c.block = block?.who || null;
    c.stuck = c.v < 0.25 && c.why !== 'red' ? (c.stuck || 0) + 0.1 : 0;
  }
  // на перекрёстке кто-то с другой улицы ждёт дольше трёх секунд
  late(st) { const w = this.queue.get(st.node); return !!w && !w.c.gone && w.from !== st.from && this.t - w.seen < 0.5 && this.t - w.since > 3; }
  clear(c, off, others, back = 14, front = 22) {
    const sn = Math.sin(c.o.yaw), cs = Math.cos(c.o.yaw);
    for (const q of [...this.cars, ...others]) {
      if (q === c || Math.abs((q.y ?? c.y) - c.y) > 3) continue;
      const dx = q.x - c.x, dz = q.z - c.z, a = dx * sn + dz * cs, b = dx * cs - dz * sn;
      if (a > -back && a < front && Math.abs(b - off) < 1.9) return false;
    }
    return true;
  }
  changeLane(c, block, others) {
    const T = this.track, q = c.q, near = c.stops.find((s) => s.out > c.s);
    c.wait = 0;
    if (near && near.s - c.s < 32) return; // перед перекрёстком не мечемся
    // на какой дороге мы сейчас: та же, что у конца пути, если между ними нет поворота
    if (near) return;
    const R = T.roads[T.road[q.i]], w = this.width(R);
    const go = (dk) => {
      const off = -dk * w; // полоса с большим номером — правее
      if (q.k + dk < this.first(T.road[q.i]) || q.k + dk >= this.lanes(R) || !this.clear(c, off, others)) return false;
      // путь строим заново по новой полосе, а машину плавно ведём к нему
      const o = this.at(c, c.s, {}), n = T.nearest(o.x, o.z), from = T.road[q.i];
      let i = n && T.road[n.i] === from ? n.i : -1;
      if (i < 0) return false;
      const s = c.s, dir = q.dir;
      i = T.step(i, -dir);
      Object.assign(c, { P: [], n: 0, stops: [], free: s });
      c.q = { i, dir, k: q.k + dk, done: i };
      const p = this.lanePoint(i, dir, c.q.k);
      c.s = s;
      this.put(c, ...p, this.limit(R));
      while (c.P[c.P.length - 1].s < s + PATH && this.extend(c));
      // место на новом пути, ближайшее к машине
      let best = 1e9;
      for (const e of c.P) { const d = Math.hypot(e.x - c.x, e.z - c.z); if (d < best) (best = d), (c.s = e.s); }
      const h = this.at(c, c.s, {}), al = (c.x - h.x) * Math.sin(h.yaw) + (c.z - h.z) * Math.cos(h.yaw);
      c.s = Math.max(c.P[0].s, c.s + al);
      const z = this.at(c, c.s, {});
      c.lat = (c.x - z.x) * Math.cos(z.yaw) - (c.z - z.z) * Math.sin(z.yaw);
      c.shift = dk < 0 ? 1 : 2;
      c.aim = 0;
      this.stats.laneChanges++;
      return true;
    };
    if (go(-1) || go(1)) return;
    // соседней полосы нет, а впереди стоит игрок — объезжаем слева, если там свободно
    if (block && !block.who && Math.abs(block.v) < 1 && this.clear(c, 3, others, 6, 46)) (c.shift = 1), (c.aim = 3), (c.round = c.s + 17);
  }

  // ---------- шаг ----------
  step(dt, now, eye, others = []) {
    this.t += dt;
    this.acc = (this.acc || 0) + dt;
    const think = this.acc >= 0.1;
    if (think) this.acc = Math.min(0.1, this.acc - 0.1);
    for (const c of [...this.cars]) {
      c.age += dt;
      if (think) {
        if (c.stun > 0) (c.stun -= 0.1), (c.a = -6), (c.sig = 3);
        else this.think(c, others, now);
      }
      const v0 = c.v;
      c.v = Math.max(0, c.v + c.a * dt);
      c.s += ((v0 + c.v) / 2) * dt;
      c.brake = c.a < -0.7 || (c.v < 0.2 && c.a <= 0.05);
      // к своей полосе возвращаемся плавно, и только на ходу
      const aim = c.round > c.s ? c.aim : 0, d = aim - c.lat, step = clamp(d, -1, 1) * Math.min(1.7, c.v * 0.28) * dt;
      c.latV = dt > 0 ? (Math.abs(d) < 0.02 ? 0 : step / dt) : 0;
      c.lat += Math.abs(d) < 0.02 ? d : step;
      if (c.shift && Math.abs(c.lat) < 0.25 && !(c.round > c.s)) c.shift = 0;
      // после удара машину возвращает на её путь
      const k = c.stun > 0 ? 1 : Math.exp(-dt * Math.min(1.2, c.v * 0.3));
      c.kx *= k;
      c.kz *= k;
      while (c.P[c.P.length - 1].s < c.s + PATH && this.extend(c));
      while (c.P.length > 6 && c.P[3].s < c.s - 6) c.P.shift(), (c.n = Math.max(0, c.n - 1));
      this.pose(c);
      const D = Math.hypot(c.x - eye.x, c.z - eye.z), back = ((c.x - eye.x) * eye.hx + (c.z - eye.z) * eye.hz) / (D || 1) < 0.1, end = c.P[c.P.length - 1].s - c.s < 5;
      // у тупика тормозим; убираем только далеко или за спиной
      if (end) c.v = Math.min(c.v, 1), (c.dead = (c.dead || 0) + dt);
      if (D > 290 || (D > 120 && back && (D > 230 || c.stuck > 8 || this.cars.length > this.want)) || (c.dead > 1 && (D > 170 || (D > 60 && back)))) this.drop(c);
      else if (c.stuck > 25) this.stats.stuck++, (c.stuck = 0), (this.hold = new Map());
    }
    if (think) for (let q = 0; q < 4 && this.cars.length < this.want; q++) if (this.spawn(eye)) break;
  }
  // игрок врезался: машину отбрасывает, она включает аварийку и ждёт
  hit(c, force, nx, nz) {
    c.stun = Math.max(c.stun, 2 + Math.min(3, force * 0.12));
    c.v *= 0.4;
    c.kx = clamp(c.kx - nx * Math.min(1.6, force * 0.07), -2.4, 2.4);
    c.kz = clamp(c.kz - nz * Math.min(1.6, force * 0.07), -2.4, 2.4);
  }
}
