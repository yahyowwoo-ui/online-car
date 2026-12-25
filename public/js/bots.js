// Соперники-боты для обычной гонки. Один и тот же код работает на сервере (онлайн) и в офлайн-версии.
// Бот едет по линии трассы: тормозит перед поворотами, обгоняет, подстраивается под игроков.
import { tuneIds } from './tune.js';
import { engineAccel, airDrag, cornerSpeed } from './drive.js';

export const GRID = 6; // столько машин на старте: свободные места занимают боты

const NAMES = ['Рустам', 'Ҷамшед', 'Ғайрат', 'Қосим', 'Далер', 'Фируз', 'Шухрат', 'Сомон', 'Парвиз', 'Баҳром'];
const MODELS = ['coupe', 'hatch', 'sport', 'sedan', 'jeep'];
const PAINTS = [['blue', '#2464e0'], ['yellow', '#ffc91f'], ['green', '#2fa84f'], ['orange', '#ff8a1e'], ['teal', '#12b5bd'], ['white', '#f4f4f0'], ['black', '#2d323d'], ['red', '#e3262e']];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const shuffle = (a) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);

// у части ботов машины с тюнингом
function botTune() {
  if (Math.random() < 0.35) return {};
  const t = {}, some = (k, p) => { if (Math.random() < p) { const l = tuneIds(k); t[k] = l[1 + Math.floor(Math.random() * (l.length - 1))]; } };
  some('rim', 0.5), some('rimCol', 0.5), some('cal', 0.5), some('fin', 0.4), some('st', 0.45), some('stCol', 0.7), some('sp', 0.4), some('tint', 0.4), some('neon', 0.3);
  return t;
}
// внешность ботов; nextId() выдаёт номера, которые не совпадут с игроками
export function makeBots(n, nextId) {
  const names = shuffle(NAMES), paints = shuffle(PAINTS), models = shuffle(MODELS);
  return Array.from({ length: n }, (_, i) => ({
    id: nextId(),
    bot: true,
    name: 'Бот ' + names[i % names.length],
    color: paints[i % paints.length][1],
    model: models[i % models.length],
    look: { tune: botTune(), paint: paints[i % paints.length][0], flag: 'wave', plate: { style: 'tj', num: String(1000 + Math.floor(Math.random() * 9000)), ser: 'BT', reg: '0' + (1 + Math.floor(Math.random() * 9)) } },
    role: 'race', ready: true, racing: true, finished: false, place: 0, time: null,
  }));
}

// допустимая скорость в каждой точке трассы: предел поворота + запас на торможение до него
function speedLine(track) {
  if (track.botLine) return track.botLine;
  const N = track.N, v = track.curv.map((c) => Math.min(68, cornerSpeed(c, track.grip) * 1.06));
  for (let k = 2 * N; k > 0; k--) {
    const i = k % N, j = (i + 1) % N;
    v[i] = Math.min(v[i], Math.sqrt(v[j] * v[j] + 2 * 20 * track.seg));
  }
  // траектория: ближе к внутренней стороне поворота, плавно
  const off = track.curv.map((_, i) => {
    let s = 0;
    for (let k = -16; k <= 16; k += 2) s += track.curv[(i + k + N) % N];
    return clamp((s / 17) * 260, -4.2, 4.2);
  });
  return (track.botLine = { v, off });
}

// правила «Симулятора»: настоящее сцепление шин, торможение и мощность — как у машины игрока в этом режиме (drive.js)
const SIM = { grip: 0.7 * 9.81, brake: 8, launch: 6, power: 135, drag: 0.00036, top: 72 };
function simLine(track) {
  if (track.botSim) return track.botSim;
  const N = track.N, v = track.curv.map((c) => Math.min(SIM.top, Math.sqrt((SIM.grip * track.grip) / Math.max(1e-4, Math.abs(c)))));
  for (let k = 2 * N; k > 0; k--) {
    const i = k % N, j = (i + 1) % N;
    v[i] = Math.min(v[i], Math.sqrt(v[j] * v[j] + 2 * SIM.brake * track.seg));
  }
  return (track.botSim = v);
}

export class BotField {
  // list — боты с полем slot (место на стартовой решётке)
  constructor(track, list) {
    this.track = track;
    this.line = speedLine(track);
    this.t = 0;
    this.cars = list.map((b, k) => {
      const g = track.gridPose(b.slot);
      return {
        b, q: (g.i > track.N / 2 ? g.i - track.N : g.i) * track.seg, off: b.slot % 2 ? 3.4 : -3.4, vo: 0, v: 0, yaw: g.yaw,
        skill: 0.74 + (k / Math.max(1, list.length - 1)) * 0.16, hold: k * 16 - 24, lane: (Math.random() - 0.5) * 3.6, phase: Math.random() * 6.28, wait: 0.1 + Math.random() * 0.35, brake: 0,
      };
    });
  }

  // игрок потерял связь: его машину с того же места ведёт бот
  add(b, state) {
    const N = this.track.N, pr = this.track.project(state.p[0], state.p[2]);
    const lap = state.prog >= N ? Math.floor(state.prog / N) - 1 : pr.i > N / 2 ? -1 : 0;
    const q = (lap * N + pr.i) * this.track.seg + pr.along, off = clamp(pr.off, -8, 8);
    this.cars.push({ b, q, q0: q, off, vo: 0, v: Math.max(0, state.s), yaw: state.r, skill: 0.78, hold: 40, lane: clamp(off, -2, 2), phase: 0, wait: 0, brake: 0 });
  }
  // связь вернулась: убираем водителя-бота
  remove(id) {
    this.cars = this.cars.filter((c) => c.b.id !== id);
  }

  // humans: [{ p:[x,y,z], s, prog, finished }] — их боты объезжают и под них подстраивают темп
  // clock — секунд от старта по часам гонки: по ним стоит поток машин (raceflow.js), он один на всех
  step(dt, humans, clock) {
    const { track, line } = this, N = track.N, L = N * track.seg;
    this.t += dt;
    const all = this.cars.map((c) => ({ c, q: ((c.q % L) + L) % L, off: c.off, v: c.v }));
    if (this.flow) for (const c of this.flow.set(clock ?? this.t)) all.push({ q: c.q, off: c.off, v: c.v, flow: true });
    let lead = -Infinity;
    // все живые игроки едут в «Симуляторе» — боты едут по тем же правилам; хоть один в другом режиме — по обычным
    const live = humans.filter((h) => !h.finished), sim = live.length ? live.every((h) => h.sim) : !!this.sim, speed = sim ? simLine(track) : line.v;
    this.sim = sim;
    for (const h of humans) {
      const pr = track.project(h.p[0], h.p[2], h.hint ?? -1);
      h.hint = pr.i;
      if (Math.abs(pr.off) < track.open) all.push({ q: pr.i * track.seg + pr.along, off: pr.off, v: h.s, human: true });
      if (!h.finished) lead = Math.max(lead, (h.prog >= N ? h.prog - N : h.prog) * track.seg);
    }
    for (const c of this.cars) {
      if (this.t < c.wait) continue;
      const i = ((Math.floor(c.q / track.seg) % N) + N) % N;
      // впереди игрока — едут спокойнее, отстали — догоняют: гонка остаётся плотной
      const gap = lead === -Infinity ? 0 : c.q - lead + Math.max(0, c.q / L - 1) * 22;
      // к концу гонки отпускают вперёд: каждый бот держит свой отрыв, слабые пропускают сразу
      const mood = gap > c.hold ? 1 - Math.min(0.32, (gap - c.hold) / 160) : gap < -30 ? 1 + Math.min(0.08, -gap / 1500) : 1;
      let vmax = speed[(i + 2) % N] * c.skill * mood * (c.b.finished ? 0.6 : 1);
      let want = clamp(line.off[(i + 14) % N] + c.lane + Math.sin(this.t * 0.25 + c.phase) * 0.8, -5.8, 5.8);
      for (const o of all) {
        if (o.c === c) continue;
        let d = o.q - (((c.q % L) + L) % L);
        d -= Math.round(d / L) * L;
        const side = c.off - o.off;
        // игрок врезался: бота отбрасывает в сторону, удар сзади подталкивает, спереди — тормозит
        if (o.human && Math.abs(d) < 4.6 && Math.abs(side) < 2.2) {
          c.vo = (Math.sign(side) || 1) * 3.5;
          c.v = d < 0 ? c.v + Math.max(0, o.v - c.v) * 0.3 : c.v * 0.96;
        }
        if (d > 0 && d < 7 + Math.max(0, c.v - o.v) * 1.4 && Math.abs(side) < 2.9) {
          // объезжаем с той стороны, где больше места
          const s = Math.abs(side) > 0.8 ? Math.sign(side) : o.off > 0 ? -1 : 1;
          want = o.off + s * 3.3;
          if (Math.abs(want) > 6.6) want = o.off - s * 3.3;
          if (d < 7 && Math.abs(side) < 2.2) vmax = Math.min(vmax, Math.max(3, o.v * 0.96));
        } else if (Math.abs(d) < 5.2 && Math.abs(side) < 3.1) want = o.off + (Math.sign(side) || 1) * 3.4; // едем рядом — держим дистанцию
      }
      if (track.splitAhead(i)) want = (Math.sign(c.off) || 1) * Math.max(3.6, Math.abs(want)); // в чёрном ходе держимся своей стороны
      // трамплин впереди: либо ровно на него, либо мимо — но не боком сквозь него
      for (const r of track.ramps) {
        const ahead = (r.i - i) * track.seg;
        if (ahead > 120 || ahead < -r.len - 3 || Math.abs(r.off) > track.half + 3) continue;
        if (track.ramps.some((q) => q !== r && Math.abs(q.off) <= track.half + 3 && q.i < r.i && (q.i - i) * track.seg > -q.len - 3 && q.i > i - 20)) continue; // сначала ближний
        const d = c.off - r.off;
        want = Math.abs(d) < r.w / 2 - 0.4 ? r.off : r.off + Math.sign(d) * Math.max(r.w / 2 + 1.8, Math.abs(want - r.off));
        if (Math.abs(want) > 6.6 && Math.abs(r.off + Math.sign(d) * (r.w / 2 + 1.8)) > track.wall - 4) want = r.off;
      }
      want = clamp(want, -Math.max(6.6, track.half - 1), Math.max(6.6, track.half - 1));
      const a = c.v < vmax ? Math.max(sim ? 0.3 : 1, sim ? Math.min(SIM.launch, SIM.power / Math.max(1, c.v)) - SIM.drag * c.v * c.v : engineAccel(c.v) * 0.95 - airDrag(c.v)) : -Math.min(sim ? SIM.brake * 1.15 : 30, (c.v - vmax) * 6);
      c.brake = a < -6 ? 1 : 0;
      c.v = Math.max(0, c.v + a * dt);
      const vo = clamp((want - c.off) * 1.6, -1, 1) * Math.min(5, Math.max(this.t > 6 ? 1.5 : 0, c.v * 0.2)); // даже медленно — объезжает, а не упирается
      c.vo += (vo - c.vo) * Math.min(1, dt * 5);
      c.off += c.vo * dt;
      // по внутренней стороне поворота путь короче
      c.q += (c.v * dt) / Math.max(0.6, 1 - track.curv[i] * c.off);
    }
  }

  // бот проехал дистанцию?
  done(laps) {
    return this.cars.filter((c) => !c.b.finished && c.q >= laps * this.track.N * this.track.seg).map((c) => c.b);
  }

  // места тем, кто ещё едет: по пройденному пути; секунд до финиша — по средней скорости
  rest(laps) {
    const L = laps * this.track.N * this.track.seg;
    return this.cars.filter((c) => !c.b.finished).sort((a, b) => b.q - a.q).map((c) => ({ b: c.b, prog: this.prog(c), left: (L - c.q) / clamp(c.q / Math.max(1, this.t), 25, 60) }));
  }

  // прогресс в тех же единицах, что у игроков: до линии старта — отрицательный, первый круг начинается с N
  prog(c) {
    const i = Math.floor(c.q / this.track.seg);
    return i < 0 ? i : this.track.N + i;
  }

  states() {
    const { track } = this, N = track.N, r2 = (x) => Math.round(x * 100) / 100;
    return this.cars.map((c) => {
      const f = c.q / track.seg, k = Math.floor(f), u = f - k, i = ((k % N) + N) % N, j = (i + 1) % N;
      const a = track.pts[i], b = track.pts[j], sa = track.side[i], sb = track.side[j];
      const mix = (x, y) => x + (y - x) * u;
      const tx = mix(track.tan[i].x, track.tan[j].x), tz = mix(track.tan[i].z, track.tan[j].z);
      // нос чуть внутрь поворота — видно, что машина скользит
      const yaw = Math.atan2(tx, tz) + Math.atan2(c.vo, Math.max(6, c.v)) + clamp(track.curv[i] * c.v * 0.16, -0.22, 0.22);
      return {
        id: c.b.id, p: [r2(mix(a.x, b.x) + mix(sa.x, sb.x) * c.off), r2(mix(a.y, b.y)), r2(mix(a.z, b.z) + mix(sa.z, sb.z) * c.off)],
        r: Math.round(yaw * 1000) / 1000, s: r2(c.v), prog: this.prog(c), n: 0, b: c.brake,
      };
    });
  }
}
