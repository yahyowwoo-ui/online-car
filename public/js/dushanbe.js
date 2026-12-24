// Центр Душанбе в масштабе 1:1: улицы и контуры домов — OpenStreetMap, рельеф — SRTM.
// Данные готовит scripts/import-dushanbe.py; здесь они превращаются в описание мира для open.js и openworld.js.
import * as THREE from 'three';
import { smoothstep } from './track.js';
import { tr } from './lang.js';

const lerp = (a, b, k) => a + (b - a) * k;
const CELL = 10, HALF = 2150, W = (HALF * 2) / CELL + 1; // карта покрытия: клетки по 10 м
export const COVER = { town: 0, park: 1, river: 2, water: 3 };

let def = null, wait = null;
// файл города качаем один раз и только тем, кто туда едет
// get — загрузчик с повторами (тот же, что у машин); второй вызов ждёт ту же загрузку
export async function loadDushanbe(json, get) {
  if (def) return def;
  if (json) return build(json);
  wait ??= get('/maps/dushanbe.json').then((buf) => build(JSON.parse(new TextDecoder().decode(buf)))).finally(() => (wait = null));
  return wait;
}
export const dushanbe = () => def;

const pairs = (a, k = 1) => Array.from({ length: a.length / 2 }, (_, i) => [a[i * 2] * k, a[i * 2 + 1] * k]);
const inPoly = (p, x, z) => {
  let c = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > z !== p[j][1] > z && x < ((p[j][0] - p[i][0]) * (z - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c;
  return c;
};

function build(D) {
  const at = (lat, lon) => [(lon - D.lon) * 111320 * Math.cos((D.lat * Math.PI) / 180), (D.lat - lat) * 110990];
  // ---------- рельеф ----------
  const { n, step, h } = D.grid, edge = ((n - 1) / 2) * step, low = Math.min(...h);
  // спутник видит и крыши: сглаживаем соседями
  const G = h.map((_, q) => {
    const i = q % n, j = Math.floor(q / n);
    let s = 0, w = 0;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (i + a >= 0 && i + a < n && j + b >= 0 && j + b < n) { const k = a || b ? (a && b ? 0.5 : 1) : 2; (s += h[(j + b) * n + i + a] * k), (w += k); }
    return s / w - low + 12;
  });
  const ground = (x, z) => {
    const u = Math.max(0, Math.min(n - 1.001, (x + edge) / step)), v = Math.max(0, Math.min(n - 1.001, (z + edge) / step)), i = Math.floor(u), j = Math.floor(v), a = smoothstep(0, 1, u - i) * 0.5 + (u - i) * 0.5, b = smoothstep(0, 1, v - j) * 0.5 + (v - j) * 0.5;
    return lerp(lerp(G[j * n + i], G[j * n + i + 1], a), lerp(G[(j + 1) * n + i], G[(j + 1) * n + i + 1], a), b);
  };
  // ---------- покрытие и русло ----------
  const cover = new Uint8Array(W * W), deep = new Float32Array(W * W), cell = (v) => Math.round((v + HALF) / CELL);
  const fill = (p, k) => {
    const xs = p.map((q) => q[0]), zs = p.map((q) => q[1]);
    for (let j = Math.max(0, cell(Math.min(...zs))); j <= Math.min(W - 1, cell(Math.max(...zs))); j++)
      for (let i = Math.max(0, cell(Math.min(...xs))); i <= Math.min(W - 1, cell(Math.max(...xs))); i++) if (inPoly(p, i * CELL - HALF, j * CELL - HALF)) cover[j * W + i] = k;
  };
  const parks = D.parks.map((p) => ({ ...p, p: pairs(p.p) })), lakes = D.water.map((p) => ({ ...p, p: pairs(p.p) }));
  for (const p of parks) if (p.k !== 'pitch') fill(p.p, COVER.park);
  for (const p of lakes) fill(p.p, COVER.water);
  const rivers = D.river.filter((r) => r.k === 'river').map((r) => ({ ...r, p: pairs(r.p) }));
  for (const r of rivers)
    for (let q = 0; q < r.p.length - 1; q++) {
      const [ax, az] = r.p[q], [bx, bz] = r.p[q + 1], L = Math.hypot(bx - ax, bz - az) || 1, R = r.w / 2 + 16;
      for (let j = Math.max(0, cell(Math.min(az, bz) - R)); j <= Math.min(W - 1, cell(Math.max(az, bz) + R)); j++)
        for (let i = Math.max(0, cell(Math.min(ax, bx) - R)); i <= Math.min(W - 1, cell(Math.max(ax, bx) + R)); i++) {
          const x = i * CELL - HALF, z = j * CELL - HALF, t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / (L * L))), d = Math.hypot(x - ax - (bx - ax) * t, z - az - (bz - az) * t), k = 1 - smoothstep(r.w / 2 - 3, r.w / 2 + 13, d), o = j * W + i;
          if (k > deep[o]) deep[o] = k;
          if (d < r.w / 2 + 4) cover[o] = COVER.river;
        }
    }
  const sample = (A, x, z) => {
    const u = (x + HALF) / CELL, v = (z + HALF) / CELL, i = Math.floor(u), j = Math.floor(v);
    if (i < 0 || j < 0 || i >= W - 1 || j >= W - 1) return 0;
    const a = u - i, b = v - j, o = j * W + i;
    return lerp(lerp(A[o], A[o + 1], a), lerp(A[o + W], A[o + W + 1], a), b);
  };
  const coverAt = (x, z) => { const i = cell(x), j = cell(z); return i < 0 || j < 0 || i >= W || j >= W ? 0 : cover[j * W + i]; };
  const base = (x, z) => ground(x, z) - 6 * sample(deep, x, z);

  // ---------- районы ----------
  const SPOT = [[tr('Майдони Дӯстӣ'), ...at(38.5737, 68.7855), 230], [tr('Боғи Рӯдакӣ'), ...at(38.5768, 68.7832), 250], [tr('Боғи Парчами миллӣ'), ...at(38.579, 68.7801), 260], [tr('Монументи Истиқлол'), ...at(38.5912, 68.7816), 280], [tr('Боғи Айнӣ'), ...at(38.5624, 68.7991), 220]];
  const district = (x, z) => {
    for (const [name, a, b, r] of SPOT) if (Math.hypot(x - a, z - b) < r) return name;
    // граница района Исмоили Сомонӣ и Шоҳмансур идёт примерно по проспекту Рудаки — деление приблизительное
    return x < -900 ? tr('Соҳили Варзоб') : z > 900 ? tr('Шоҳмансур') : tr('Маркази шаҳр');
  };

  return (def = {
    id: 'dushanbe', name: tr('Душанбе'), city: true, data: D, sea: false, gap: 12, passes: 420,
    nodes: D.nodes, roads: D.roads.map((r) => ({ ...r, loop: !!r.loop, one: !!r.one })),
    base, over: ground, under: (x, z) => sample(deep, x, z) > 0.25, coverAt, rivers, lakes, parks, at, district,
    ring: { ...D.ring, low: low - 12 },
    pads: [], garages: [], events: null, stats: {},
    surface: (x, z) => (coverAt(x, z) === COVER.town ? 'road' : 'grass'),
    fill: (T) => fillTown(T, D, def),
  });
}

// ---------- дома, деревья, стоянки ----------
function fillTown(T, D, def) {
  const r = rng(2024), S = def.stats;
  T.shapes = [];
  S.cut = S.box = S.wall = 0;
  // гараж: свободное место у дороги ближе к центру
  spotGarages(T, D, def);
  // памятники твёрдые: сквозь постамент не проехать
  for (const s of SIGHTS) { const [x, z] = def.at(...s.at); T.solid({ x, z, r: s.r }); }
  for (const b of D.builds) {
    const p = pairs(b.p, 0.1), m = p.length;
    let cx = 0, cz = 0, bad = false;
    for (const q of p) (cx += q[0] / m), (cz += q[1] / m);
    if (def.under(cx, cz) || SIGHTS.some((s) => { const [x, z] = def.at(...s.at); return Math.hypot(x - cx, z - cz) < s.r; })) continue;
    // дом заходит на проезжую часть (ширина улиц взята по числу полос) — такой не ставим
    for (let i = 0; i < m && !bad; i++) {
      const [ax, az] = p[i], [bx, bz] = p[(i + 1) % m], L = Math.hypot(bx - ax, bz - az), k = Math.max(1, Math.ceil(L / 5));
      for (let q = 0; q < k; q++) { const x = lerp(ax, bx, q / k), z = lerp(az, bz, q / k), o = T.nearest(x, z); if ((o && o.d < T.roads[T.road[o.i]].half + 1) || T.garages.some((g) => Math.hypot(g.x - x, g.z - z) < 24)) { bad = true; break; } }
    }
    if (bad) { S.cut++; continue; }
    // прямоугольный дом — одна коробка, сложный — стены по контуру
    let best = null, area = 0;
    for (let i = 0; i < m; i++) {
      const a = p[i], q = p[(i + 1) % m], L = Math.hypot(q[0] - a[0], q[1] - a[1]) || 1, ux = (q[0] - a[0]) / L, uz = (q[1] - a[1]) / L;
      area += (a[0] * q[1] - q[0] * a[1]) / 2;
      let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
      for (const s of p) { const u = s[0] * ux + s[1] * uz, v = -s[0] * uz + s[1] * ux; (u0 = Math.min(u0, u)), (u1 = Math.max(u1, u)), (v0 = Math.min(v0, v)), (v1 = Math.max(v1, v)); }
      const A = (u1 - u0) * (v1 - v0);
      if (!best || A < best.A) best = { A, ux, uz, u: (u0 + u1) / 2, v: (v0 + v1) / 2, hx: (u1 - u0) / 2, hz: (v1 - v0) / 2 };
    }
    let y = 1e9;
    for (const q of p) y = Math.min(y, T.groundAt(q[0], q[1]));
    // местная ось x коробки — вдоль (ux, uz): c = ux, s = -uz
    const yaw = Math.atan2(-best.uz, best.ux), bx = best.u * best.ux - best.v * best.uz, bz = best.u * best.uz + best.v * best.ux, rect = Math.abs(area) / best.A > 0.86;
    if (rect) S.box++, T.box(bx, bz, best.hx, best.hz, yaw, b.h);
    else for (let i = 0; i < m; i++) { const a = p[i], q = p[(i + 1) % m], L = Math.hypot(q[0] - a[0], q[1] - a[1]); if (L > 0.3) S.wall++, T.box((a[0] + q[0]) / 2, (a[1] + q[1]) / 2, L / 2, 0.45, Math.atan2(-(q[1] - a[1]) / L, (q[0] - a[0]) / L), b.h); }
    T.buildings.push({ x: cx, z: cz, w: best.hx * 2, d: best.hz * 2, H: b.h, yaw, y, id: T.buildings.length, poly: p, rect, t: b.t, n: b.n, exact: b.e, bx, bz });
  }
  // деревья: аллеи вдоль улиц, парки
  const add = (x, z, kind, H) => { T.trees.push({ x, z, y: T.soil(x, z), kind, h: H, q: r() * 6.28, sh: 0.78 + r() * 0.3 }); if (kind !== 'bush') T.solid({ x, z, r: 0.35 }); };
  const free = (x, z, m) => { const o = T.nearest(x, z); return (!o || o.d > T.roads[T.road[o.i]].half + 1.6) && T.clear(x, z, m) && !def.under(x, z) && def.coverAt(x, z) !== COVER.water && !T.garages.some((g) => Math.hypot(g.x - x, g.z - z) < 30); };
  for (const R of T.roads)
    for (let i = R.from + 2; i < R.to - 2; i += R.r >= 4 ? 2 : 4) {
      if (T.crossR[i] || T.bridge[i]) continue;
      for (const s of [-1, 1]) {
        if (r() > (R.r >= 4 ? 0.85 : 0.45)) continue;
        const e = s * (R.half + (R.r >= 3 ? 3.1 : 2.4)), x = T.pts[i].x + T.side[i].x * e, z = T.pts[i].z + T.side[i].z * e;
        if (free(x, z, 1.1)) add(x, z, r() < 0.8 ? 'round' : 'poplar', R.r >= 4 ? 8 + r() * 4 : 5 + r() * 3);
      }
    }
  for (let x = -1690; x < 1690; x += 11)
    for (let z = -1950; z < 1950; z += 11) {
      const k = def.coverAt(x, z), X = x + (r() - 0.5) * 9, Z = z + (r() - 0.5) * 9;
      if (k === COVER.park ? r() < 0.42 : k === COVER.town && r() < 0.055) if (free(X, Z, 1.6)) add(X, Z, r() < 0.62 ? 'round' : r() < 0.5 ? 'pine' : r() < 0.5 ? 'poplar' : 'bush', 5 + r() * 6);
    }
  // машины у обочин спокойных улиц
  const ids = ['coupe', 'hatch', 'sedan', 'jeep', 'bus', 'sedan', 'hatch'];
  for (const R of T.roads) {
    if (R.r > 2 || R.half < 3.5) continue;
    for (let i = R.from + 5; i < R.to - 5; i += 3) {
      if (r() > 0.1 || T.crossR[i] || T.bridge[i]) continue;
      const s = r() < 0.5 ? 1 : -1, x = T.pts[i].x + T.side[i].x * s * (R.half + 1.5), z = T.pts[i].z + T.side[i].z * s * (R.half + 1.5), t = T.tan[i], o = T.nearest(x, z);
      if (!T.clear(x, z, 2.5) || (o && o.d < T.roads[T.road[o.i]].half + 1.2)) continue;
      const yaw = Math.atan2(t.x, t.z) + (s > 0 ? Math.PI : 0);
      T.parked.push({ x, z, yaw, y: T.groundAt(x, z), id: ids[Math.floor(r() * 7)], c: Math.floor(r() * 6) });
      T.box(x, z, 1, 2.3, yaw, 2);
    }
  }
  // светофоры там, где они есть на самом деле
  const near = new Set();
  for (const [k, x, z] of D.marks) {
    if (k !== 'signal') continue;
    let b = null, bd = 32;
    for (const [nm, g] of Object.entries(T.nodes)) { const q = T.pts[g[0]], d = Math.hypot(q.x - x, q.z - z); if (g.length > 1 && d < bd) (bd = d), (b = nm); }
    if (b) near.add(b);
  }
  T.lights = [...near].map((k) => T.nodes[k]);
  T.stops = D.marks.filter((m) => m[0] === 'bus').map(([, x, z, name]) => ({ x, z, name }));
}
function spotGarages(T, D, def) {
  // три свободных площадки 34 × 40 м рядом с улицами, подальше друг от друга
  const polys = D.builds.map((b) => pairs(b.p, 0.1)), out = [];
  const boxes = polys.map((p) => [Math.min(...p.map((q) => q[0])), Math.max(...p.map((q) => q[0])), Math.min(...p.map((q) => q[1])), Math.max(...p.map((q) => q[1]))]);
  const cand = [];
  for (const R of T.roads) {
    if (R.r < 1) continue;
    for (let i = R.from + 6; i < R.to - 6; i += 4) if (!T.crossR[i] && !T.bridge[i]) for (const s of [-1, 1]) cand.push([i, s, R]);
  }
  cand.sort((a, b) => Math.hypot(T.pts[a[0]].x, T.pts[a[0]].z) - Math.hypot(T.pts[b[0]].x, T.pts[b[0]].z));
  for (const [i, s, R] of cand) {
    if (out.length === 3) break;
    const e = s * (R.half + 25), x = T.pts[i].x + T.side[i].x * e, z = T.pts[i].z + T.side[i].z * e, yaw = Math.atan2(-T.side[i].x * s, -T.side[i].z * s);
    if (Math.max(Math.abs(x), Math.abs(z)) > 1650 || out.some((g) => Math.hypot(g.x - x, g.z - z) < 1000)) continue;
    if (boxes.some(([a, b, c, d]) => x > a - 19 && x < b + 19 && z > c - 19 && z < d + 19)) continue;
    let ok = true;
    for (let u = -16; u <= 16 && ok; u += 8) for (let v = -14; v <= 18; v += 8) { const X = x + u * Math.cos(yaw) + v * Math.sin(yaw), Z = z - u * Math.sin(yaw) + v * Math.cos(yaw), o = T.nearest(X, Z); if ((o && o.d < T.roads[T.road[o.i]].half + 1) || def.under(X, Z) || def.coverAt(X, Z) === COVER.water) { ok = false; break; } }
    if (ok) out.push({ id: 'd' + out.length, name: `${tr('Гараж')} ${out.length + 1}`, x, z, yaw, y: 0 });
  }
  T.garages = def.garages = out;
  for (const g of out) g.y = T.groundAt(g.x, g.z);
}
function rng(s) {
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- как рисуется дом ----------
export const STONE = [0xf1ece1, 0xe9dfcc, 0xe2d6c0, 0xf3ead6, 0xdccfb8, 0xeae4d8, 0xcdbb9f, 0xd8dde0]; // светлый камень и штукатурка: окна рисует шейдер
const WALLS = [0xefe6d4, 0xe8dcc4, 0xdfcdb0, 0xe6e4dc, 0xd9c3a2], ROOFS = [0x8a4a3a, 0x9aa3a8, 0x6d7f78, 0xa8583c, 0x7c8890], SIGN = [0x1f8a5a, 0xc23b2e, 0x2a6cb0, 0xe39a1f, 0x7a3f8c];
export function drawHouse(b, h) {
  const p = h.poly, m = p.length, y0 = h.y - 2.5, y1 = h.y + h.H, low = h.H < 7.6, hex = low ? WALLS[h.id % 5] : STONE[h.id % 8], big = h.w * h.d > 260;
  const wall = (a, q, lo, hi, c, k = 1) => b.quad([a[0], lo, a[1]], [q[0], lo, q[1]], [q[0], hi, q[1]], [a[0], hi, a[1]], c, k);
  for (let i = 0; i < m; i++) {
    // контур идёт так, что наружная сторона справа — переворачиваем для правильных нормалей
    const q = p[i], a = p[(i + 1) % m], L = Math.hypot(q[0] - a[0], q[1] - a[1]);
    if (L < 0.05) continue;
    const ux = (q[0] - a[0]) / L, uz = (q[1] - a[1]) / L, nx = -uz, nz = ux;
    const at = (u, o = 0) => [a[0] + ux * u + nx * o, a[1] + uz * u + nz * o];
    wall(a, q, y0, y1, hex);
    if (low) {
      // окна и дверь частного дома
      const n = Math.min(5, Math.floor(L / 3.4));
      for (let k = 0; k < n; k++) {
        const u = ((k + 0.5) / n) * L, door = i === 0 && k === n >> 1;
        wall(at(u - 0.62, 0.07), at(u + 0.62, 0.07), h.y + (door ? 0 : 0.95), h.y + 2.35, 0xf4f1ea);
        wall(at(u - 0.5, 0.1), at(u + 0.5, 0.1), h.y + (door ? 0 : 1.07), h.y + 2.23, door ? 0x5a3d2a : 0x35505e, 1.05);
        if (h.H > 6 && !door) wall(at(u - 0.5, 0.1), at(u + 0.5, 0.1), h.y + 4.3, h.y + 5.5, 0x35505e, 1.05);
      }
    } else {
      // цоколь, карниз; у больших домов первый этаж — магазины с витринами
      wall(at(-0.1, 0.12), at(L + 0.1, 0.12), y0, h.y + 0.7, 0xb9b0a0);
      wall(at(-0.35, 0.35), at(L + 0.35, 0.35), y1 - 0.5, y1 + 0.7, 0xf4f0e6);
      if (big && L > 14 && (h.id + i) % 3 === 0) {
        wall(at(0, 0.3), at(L, 0.3), y0, h.y + 3.9, 0xd9d2c4);
        const n = Math.floor(L / 4.2), s = L / n;
        for (let k = 0; k < n; k++) wall(at((k + 0.1) * s, 0.36), at((k + 0.9) * s, 0.36), h.y + 0.45, h.y + 2.9, 0x2f5f70, 1.15);
        wall(at(0.4, 0.42), at(L - 0.4, 0.42), h.y + 3.05, h.y + 3.8, SIGN[(h.id * 7 + i) % 5]);
      } else if (h.t === 'apartments' && L > 11) {
        // балконы панельных домов: выступ с торцами
        const n = Math.max(1, Math.floor(L / 9));
        for (let k = 0; k < n; k++) for (let y = h.y + 4.3; y < y1 - 2.4; y += 3.3) {
          const u = ((k + 0.5) / n) * L, A = at(u - 1.5, 1.05), B = at(u + 1.5, 1.05);
          wall(A, B, y, y + 1.05, 0xf1ede4);
          wall(at(u - 1.5, 0), A, y, y + 1.05, 0xd8d2c6);
          wall(B, at(u + 1.5, 0), y, y + 1.05, 0xd8d2c6);
          const [P, Q] = [at(u - 1.5, 0), at(u + 1.5, 0)];
          b.quad([P[0], y, P[1]], [Q[0], y, Q[1]], [B[0], y, B[1]], [A[0], y, A[1]], 0xb9b3a8);
        }
      }
    }
  }
  if (low && h.rect) {
    // вальмовая крыша со свесом
    const c = Math.cos(h.yaw), s = Math.sin(h.yaw), f = (x, y, z) => [h.bx + x * c + z * s, y, h.bz - x * s + z * c], long = h.w > h.d, X = h.w / 2 + 0.55, Z = h.d / 2 + 0.55, t = Math.min(X, Z) * 0.62, r = long ? X - Z * 0.9 : Z - X * 0.9, hx = ROOFS[h.id % 5];
    const A = f(-X, y1 - 0.1, Z), B = f(X, y1 - 0.1, Z), C = f(X, y1 - 0.1, -Z), E = f(-X, y1 - 0.1, -Z), P = long ? f(-r, y1 + t, 0) : f(0, y1 + t, r), Q = long ? f(r, y1 + t, 0) : f(0, y1 + t, -r);
    if (long) b.quad(A, B, Q, P, hx), b.quad(C, E, P, Q, hx), b.tri(B, C, Q, hx), b.tri(E, A, P, hx);
    else b.quad(B, C, Q, P, hx), b.quad(E, A, P, Q, hx), b.tri(A, B, P, hx), b.tri(C, E, Q, hx);
    b.quad(E, C, B, A, 0x8d867a);
    return;
  }
  const top = low ? y1 : y1 + 0.35, v = p.map(([x, z]) => new THREE.Vector2(x, z));
  for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(v, [])) {
    const t = [p[i], p[j], p[k]], up = (t[1][0] - t[0][0]) * (t[2][1] - t[0][1]) - (t[1][1] - t[0][1]) * (t[2][0] - t[0][0]) < 0;
    if (!up) t.reverse();
    b.tri(...t.map(([x, z]) => [x, top, z]), low ? ROOFS[h.id % 5] : 0xb4b2ac);
  }
  // техника на крыше
  if (!low && big) {
    const c = Math.cos(h.yaw), s = Math.sin(h.yaw), f = (x, y, z) => [h.bx + x * c + z * s, y, h.bz - x * s + z * c];
    if (h.rect) b.box(f, -h.w * 0.12, h.w * 0.12, y1, y1 + 2.6, -h.d * 0.16, h.d * 0.16, 0xc9c5bb);
  }
}

// ---------- достопримечательности: свои модели на настоящих местах, размеры приблизительные ----------
export const SIGHTS = [
  { id: 'flag', at: [38.579003, 68.780107], r: 11 },
  { id: 'somoni', at: [38.57372, 68.7853], r: 13 },
  { id: 'rudaki', at: [38.576597, 68.783546], r: 9 },
  { id: 'istiklol', at: [38.591227, 68.78164], r: 21 },
];
const GOLD = 0xd8a838, MARBLE = 0xf0ede6, GRANITE = 0x9a8f86;
export function drawSights(b, T, inside) {
  for (const s of SIGHTS) {
    const [x, z] = T.def.at(...s.at);
    if (!inside(x, z)) continue;
    const y = T.groundAt(x, z), f = (u, v, w) => [x + u, y + v, z + w], steps = (n, r, h, hex) => { for (let k = 0; k < n; k++) b.lathe(f, 28, [[r - k * 1.1, k * h - (k ? 0 : 1.5)], [r - k * 1.1, (k + 1) * h], [r - (k + 1) * 1.1, (k + 1) * h]], hex); };
    if (s.id === 'flag') {
      steps(3, 13, 0.4, MARBLE);
      // 165 метров: стальная мачта сужается кверху
      b.lathe(f, 18, [[1.7, 1.2], [1.35, 40], [1.05, 90], [0.7, 140], [0.42, 164]], 0xe6e9ec);
      b.lathe(f, 14, [[0.4, 164], [0.95, 164.4], [0.95, 165.2], [0, 165.8]], GOLD);
    } else if (s.id === 'somoni') {
      // арка с золотой короной и фигурой Исмоила Сомони перед ней
      steps(5, 17, 0.42, GRANITE);
      const h = 2.1, R = 7.6, n = 22;
      for (const e of [-1, 1]) b.box((u, v, w) => f(u, v + h, w), e * R - 1.5, e * R + 1.5, 0, 19, -2, 2, MARBLE);
      for (let k = 0; k < n; k++) {
        const p = (i, r, w) => { const a = (i / n) * Math.PI; return f(-Math.cos(a) * r, h + 19 + Math.sin(a) * r * 1.12, w); };
        for (const [w, d] of [[2, 1], [-2, -1]]) { const q = [p(k, R - 1.5, w), p(k + 1, R - 1.5, w), p(k + 1, R + 1.5, w), p(k, R + 1.5, w)]; b.quad(...(d > 0 ? q.reverse() : q), GOLD); }
        b.quad(p(k, R + 1.5, -2), p(k, R + 1.5, 2), p(k + 1, R + 1.5, 2), p(k + 1, R + 1.5, -2), GOLD);
        b.quad(p(k, R - 1.5, 2), p(k, R - 1.5, -2), p(k + 1, R - 1.5, -2), p(k + 1, R - 1.5, 2), 0xb98a28);
      }
      for (let k = -3; k <= 3; k++) b.lathe((u, v, w) => f(k * 1.5 + u, h + 28.6 - Math.abs(k) * 0.5 + v, w), 6, [[0.5, 0], [0.34, 1.4], [0, 2.2]], GOLD);
      const st = (u, v, w) => f(u, v + h, w + 5);
      b.box(st, -1.9, 1.9, 0, 4.6, -1.9, 1.9, 0x6e5a4c, 0x7d6858);
      b.lathe((u, v, w) => st(u, v + 4.6, w), 14, [[1.35, 0], [1.15, 3], [1.3, 5], [1.05, 6.4], [0.45, 7]], 0x5b4a3a);
      b.lathe((u, v, w) => st(u, v + 11.5, w), 12, [[0.35, 0], [0.62, 0.5], [0.6, 1.1], [0.72, 1.2], [0.5, 1.7], [0, 1.9]], (j) => (j > 2 ? GOLD : 0x5b4a3a));
      b.box((u, v, w) => st(u, v + 4.6, w), 0.9, 1.4, 4.6, 5.2, -0.3, 2, 0x5b4a3a);
      b.lathe((u, v, w) => st(u + 1.15, v + 9.2, w + 2), 8, [[0.12, -3.4], [0.12, 1.6], [0.55, 2.1], [0, 2.7]], GOLD);
      for (const e of [-1, 1]) for (const [k, H] of [[0, 1.6], [1, 1.2]]) b.box(st, e * 5.2 - 0.6, e * 5.2 + 0.6, 0, 1 + H * k, -0.6 + k * 1.2, 1.6 + k * 0.6, 0xb98a28);
    } else if (s.id === 'rudaki') {
      // Рудаки под мозаичной аркой
      steps(3, 11, 0.4, MARBLE);
      const n = 24, R = 7;
      for (let k = 0; k < n; k++) {
        const p = (i, r, w) => { const a = (i / n) * Math.PI; return f(-Math.cos(a) * r, 1.2 + Math.sin(a) * r * 1.5, w - 4); };
        for (const d of [1, -1]) { const q = [p(k, R - 1.7, d * 0.5), p(k + 1, R - 1.7, d * 0.5), p(k + 1, R, d * 0.5), p(k, R, d * 0.5)]; b.quad(...(d > 0 ? q.reverse() : q), k % 2 ? 0x1f6fa8 : 0x2a9bb0); }
        b.quad(p(k, R, -0.5), p(k, R, 0.5), p(k + 1, R, 0.5), p(k + 1, R, -0.5), GOLD);
      }
      b.box((u, v, w) => f(u, v + 1.2, w), -1.1, 1.1, 0, 2, -1.1, 1.1, 0x5c5750);
      b.lathe((u, v, w) => f(u, v + 3.2, w), 12, [[0.8, 0], [0.66, 1.8], [0.74, 2.9], [0.3, 3.6], [0.36, 3.9], [0.36, 4.4], [0, 4.7]], 0x4c4a40);
    } else {
      // монумент Независимости: башня с короной
      steps(6, 26, 0.6, MARBLE);
      b.lathe((u, v, w) => f(u, v + 3.6, w), 8, [[11, 0], [9, 14], [6.2, 40], [4.6, 80], [4.2, 104]], (j, i) => (i % 2 ? MARBLE : 0xdfe6ea));
      b.lathe((u, v, w) => f(u, v + 107, w), 16, [[4.4, 0], [8, 4], [8.4, 5.5], [8, 7]], GOLD);
      for (let k = 0; k < 7; k++) { const a = (k / 7) * 6.2832; b.lathe((u, v, w) => f(Math.cos(a) * 7.4 + u, v + 114, Math.sin(a) * 7.4 + w), 6, [[0.8, 0], [0.5, 3], [0, 5]], GOLD); }
      b.lathe((u, v, w) => f(u, v + 107, w), 12, [[4, 7], [3, 9], [0, 12]], GOLD);
    }
  }
}

// ---------- настоящие горы на горизонте ----------
// Кольцо рельефа до 38 км. Рисуем его уменьшенным вокруг камеры: каждая точка остаётся ровно в том направлении,
// где она на самом деле, поэтому при езде вид меняется правильно, а дальность камеры увеличивать не нужно.
export const PEAK_K = 18;
export function peaksGeometry(def) {
  const { r, n, h, low } = def.ring, pos = [], idx = [], col = [], g = new THREE.BufferGeometry(), H = (i, k) => h[i * n + (((k % n) + n) % n)] - low;
  // между измеренными точками сглаживаем и добавляем мелкие гребни
  const F = 3, NN = n * F, rows = [];
  for (let i = 0; i < r.length - 1; i++) for (let q = 0; q < 2; q++) rows.push([i, q / 2]);
  rows.push([r.length - 2, 1]);
  const nz = (a, b) => { const s = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return s - Math.floor(s); };
  rows.forEach(([i, t], j) => {
    const R = lerp(r[i], r[i + 1], t);
    for (let k = 0; k < NN; k++) {
      const u = k / F, a = Math.floor(u), f = u - a, s = f * f * (3 - 2 * f), y0 = lerp(H(i, a), H(i, a + 1), s), y1 = lerp(H(i + 1, a), H(i + 1, a + 1), s), y = lerp(y0, y1, t), steep = Math.abs(y1 - y0) / (r[i + 1] - r[i]), w = (u / n) * Math.PI * 2;
      pos.push(Math.sin(w) * R, y + (nz(j, k) - 0.5) * Math.min(420, 90 + steep * 1500) * (y > 450 ? 1 : 0.12), Math.cos(w) * R);
    }
  });
  for (let j = 0; j < rows.length - 1; j++) for (let k = 0; k < NN; k++) { const a = j * NN + k, b = j * NN + ((k + 1) % NN); idx.push(a, a + NN, b, b, a + NN, b + NN); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  void col;
  return g;
}
