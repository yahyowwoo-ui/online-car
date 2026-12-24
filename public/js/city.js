// Город у моря: мост, небоскрёбы, улицы, набережная с пляжем, порт и колесо обозрения.
// Все дома и вывески придуманы для игры. Рисуется тем же строителем граней, что и остальной мир (world.js).
import * as THREE from 'three';
import { WALL } from './track.js';
import { PAL } from './world.js';

// цвета фасадов: по ним шейдер (KIND.tower) рисует окна — см. nature.js
export const FACADES = [0x7fa6bd, 0xd9d2c4, 0x5f7f9b, 0xc9a98a, 0x8fb8b4, 0xb7bfc8, 0xe4dccb, 0x6d8792];
export const ROUND = [0xb9c7cf, 0xd2b59a, 0xe0dccf]; // круглые башни: окна лентами
export const PLAZA = 0xb5b2a6;
const SHOPS = [0xe0262e, 0x12a5a8, 0xffc61a, 0x2464e0, 0x2f8f4e, 0xf08a1c];
const DECK = 3; // насколько плита моста шире отбойника

export function buildCity(W) {
  const t = W.track, { a, b } = t.map.bridge;
  bridge(W, a, b);
  W.taken.push([...xz(W, 205, W.e(205, 1) + 30), 27]); // место для колеса обозрения
  towers(W);
  streets(W);
  beach(W);
  port(W);
  sea(W);
}
const xz = (W, i, off) => { const p = W.v(i, off); return [p[0], p[2]]; };
const wet = (W, x, z, pad) => Math.hypot(x - W.lake.x, z - W.lake.z) < W.lake.r + pad;

// ---------- мост: плита, опоры, две пары пилонов с вантами ----------
function bridge(W, A, B) {
  const S = 2, R = WALL + DECK, deep = W.lake.y - 8, seg = W.track.seg;
  const pair = (i, j, b, o0, h0, o1, h1, hex, k, flip) => {
    const q = [W.v(i, o0, h0), W.v(j, o0, h0), W.v(j, o1, h1), W.v(i, o1, h1)];
    if (flip) q.reverse();
    b.quad(...q, hex, k);
  };
  for (let i = A; i < B; i += S) {
    const b = W.chunk(i), j = Math.min(B, i + S);
    for (const s of [-1, 1]) {
      pair(i, j, b, s * (WALL + 0.6), -0.3, s * R, -0.3, PAL.pave, 1, s < 0); // служебный тротуар
      pair(i, j, b, s * R, 0.35, s * R, -2.1, 0xe8ecef, 1, s < 0);
      pair(i, j, b, s * (R - 0.4), -0.3, s * (R - 0.4), 0.35, 0xe8ecef, 0.9, s < 0);
      pair(i, j, b, s * (R - 0.4), 0.35, s * R, 0.35, 0xffffff, 1, s < 0);
      pair(i, j, b, s * R, -2.1, s * 9, -4.2, 0xb4bdc6, 0.8, s < 0);
    }
    pair(i, j, b, 9, -4.2, -9, -4.2, 0x9aa5b0, 0.7, false);
  }
  // торцы плиты на берегу
  for (const i of [A, B]) {
    const f = W.frame(i, 0.0001);
    W.chunk(i).box(f, -3, 3, -12, -0.45, -R, R, 0xc6cbd0);
  }
  for (let i = A + 14; i < B - 8; i += 24) {
    const f = W.frame(i, 0.0001), y = W.v(i, 0)[1];
    for (const z of [-8, 8]) W.chunk(i).lathe((x, h, q) => f(x, h, z + q), 10, [[2.3, deep - y], [2.3, W.lake.y - y + 1.6], [1.6, W.lake.y - y + 1.8], [1.5, -4]], (j) => (j === 0 ? 0x8b949d : 0xd4d9de));
  }
  const n = B - A;
  for (const i of [A + Math.round(n * 0.29), A + Math.round(n * 0.71)]) {
    const f = W.frame(i, 0.0001), b = W.chunk(i), y = W.v(i, 0)[1], H = 52, Z = R + 1.4, top = 3.4;
    const leg = (s, y0, y1, z0, z1, w0, w1) => {
      // нога пилона: сужается и наклоняется внутрь
      const c = (h, z, w, e, d) => f(e * w, h, s * z + d * w * 0.8), q = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      for (let k = 0; k < 4; k++) {
        const [e0, d0] = q[k], [e1, d1] = q[(k + 1) % 4];
        b.quad(c(y0, z0, w0, e1, d1), c(y0, z0, w0, e0, d0), c(y1, z1, w1, e0, d0), c(y1, z1, w1, e1, d1), 0xf2f4f5, 1 - k * 0.03);
      }
    };
    for (const s of [-1, 1]) {
      leg(s, deep - y, 14, Z, Z, 2, 1.8);
      leg(s, 14, H, Z, top, 1.8, 1.2);
    }
    b.box(f, -1.4, 1.4, 13, 15.4, -Z, Z, 0xf2f4f5);
    b.box(f, -1.5, 1.5, H - 7, H + 4, -top - 1.2, top + 1.2, 0xf2f4f5);
    b.box(f, -1.6, 1.6, H + 4, H + 5, -top - 1.4, top + 1.4, 0xe0262e);
    // ванты веером
    for (let k = -8; k <= 8; k++) {
      if (!k) continue;
      const g = i + k * 9;
      if (g < A + 2 || g > B - 2) continue;
      const bb = W.chunk(g), h = H - 1 - (8 - Math.abs(k)) * 0.9;
      for (const s of [-1, 1]) {
        const p = f(0, h, s * (top + 0.4)), L = W.v(g, R - 0.2, 0.3), M = W.v(g, -R + 0.2, 0.3);
        const e = Math.hypot(L[0] - p[0], L[2] - p[2]) < Math.hypot(M[0] - p[0], M[2] - p[2]) ? L : M, w = 0.09;
        bb.quad([p[0], p[1] - w, p[2]], [e[0], e[1] - w, e[2]], [e[0], e[1] + w, e[2]], [p[0], p[1] + w, p[2]], 0xffffff);
        bb.quad([p[0], p[1] + w, p[2]], [e[0], e[1] + w, e[2]], [e[0], e[1] - w, e[2]], [p[0], p[1] - w, p[2]], 0xffffff);
      }
    }
  }
}

// ---------- дома ----------
function towers(W) {
  const r = W.rnd, { N, corner } = W.track;
  // где что стоит: [от, до, высота, шаг]
  const zones = [[770, 1010, 34, 20], [1010, 1420, 88, 15], [1420, 1600, 46, 19], [1600, 1640, 60, 18], [1805, 2240, 74, 15], [2240, 2420, 36, 20], [2420, N - 45, 24, 22]];
  const at = (i) => zones.find(([a, b]) => i >= a && i < b);
  for (const row of [0, 1, 2])
    for (let i = 60; i < N - 45; ) {
      const z = at(i);
      if (!z) { i += 10; continue; }
      for (const s of [-1, 1]) {
        const w = 15 + r() * 9, d = 14 + r() * 7, tight = W.e(i, s) < WALL + 5;
        const H = z[2] * (0.42 + r() * 0.8) * [0.72, 1.25, 1.45][row];
        const off = s * (W.e(i, s) + (tight ? 7 : 10) + d / 2 + row * 30 + (row ? r() * 8 : 0));
        if (row === 2 && r() > 0.7) continue;
        tower(W, i + Math.floor(r() * 3), off, w, d, Math.max(11, H), row);
      }
      i += z[3] + (corner[i] > 0.3 ? 2 : 0);
    }
  // кварталы внутри города, куда дорога не заходит
  const B = W.track.bounds;
  for (let x = B.minX; x < B.maxX; x += 37)
    for (let z = B.minZ; z < B.maxZ; z += 34) {
      const X = x + (r() - 0.5) * 9, Z = z + (r() - 0.5) * 9;
      if (!W.inside(X, Z) || r() < 0.16) continue;
      const g = W.track.nearestGlobal(X, Z), d = Math.sqrt(g.bd);
      if (d < 60) continue;
      tower(W, g.best, W.track.project(X, Z, g.best).off, 17 + r() * 9, 16 + r() * 7, 16 + r() * r() * 95, 2);
    }
  // за набережной, на первой линии: белые гостиницы
  for (let i = 60; i < 400; i += 19) tower(W, i, -(W.e(i, -1) + 14 + r() * 5), 17 + r() * 6, 14, 17 + r() * 26, 0, 6);
  for (let i = 70; i < 400; i += 21) tower(W, i, -(W.e(i, -1) + 48 + r() * 8), 18 + r() * 7, 16, 40 + r() * 52, 1);
}
function tower(W, i, off, w, d, H, row, face) {
  const r = W.rnd, b = W.chunk(i), f = W.frame(i, off, -0.5), c = f(0, 0, 0), x = w / 2, z = d / 2, R = Math.hypot(x, z);
  if (wet(W, c[0], c[2], R + 6) || !W.free(c[0], c[2], R * 0.82, 1)) return;
  W.taken.push([c[0], c[2], R * 0.86]);
  const base = Math.min(0, W.terrain(c[0], c[2]) - c[1]), low = base - 8;
  drawTower(b, f, { i, w, d, H, low, face: face ?? Math.floor(r() * FACADES.length), kind: r(), shop: !row, r });
  if (row < 2) W.shadowBox(f, x, z, H);
}
// сам дом: f — местные координаты, лицо в сторону +z; рисуется и в «Городе у моря», и в открытом мире
export function drawTower(b, f, { i, w, d, H, low, face, kind, shop, r }) {
  const x = w / 2, z = d / 2, hex = FACADES[face], trim = 0xe9e6df;
  const box = (u, v, a, e, col, top) => b.box(f, -u, u, a, e, -v, v, col, top);
  if (H > 30 && kind < 0.2) {
    // круглая башня
    b.lathe(f, 24, [[z, low], [z, H]], ROUND[i % 3]);
    b.lathe(f, 20, [[z + 0.5, H], [z + 0.5, H + 1.4], [z * 0.6, H + 1.5], [z * 0.6, H + 5], [0, H + 5.2]], (j) => (j === 2 || j === 3 ? trim : 0xc7ccd1));
  } else if (H > 34 && kind < 0.55) {
    // ступенчатая: два уступа и шпиль
    const h1 = H * (0.5 + r() * 0.15), h2 = H * 0.86;
    box(x, z, low, h1, hex, 0xb8bcc0);
    box(x + 0.3, z + 0.3, h1 - 0.8, h1 + 0.5, trim);
    box(x * 0.76, z * 0.76, h1, h2, hex, 0xb8bcc0);
    box(x * 0.76 + 0.3, z * 0.76 + 0.3, h2 - 0.8, h2 + 0.5, trim);
    box(x * 0.5, z * 0.5, h2, H, hex, 0xb8bcc0);
    b.box(f, -0.18, 0.18, H, H + 13, -0.18, 0.18, 0xd8dde2);
  } else if (H > 26 && kind < 0.78) {
    // две пластины разной высоты с узким стеклянным стыком
    b.box(f, -x, -0.6, low, H, -z, z, hex, 0xb8bcc0);
    b.box(f, 0.6, x, low, H * 0.84, -z, z, hex, 0xb8bcc0);
    b.box(f, -0.6, 0.6, low, H * 0.8, -z + 0.8, z - 0.8, FACADES[2]);
    for (const [a, e, h] of [[-x, -0.6, H], [0.6, x, H * 0.84]]) b.box(f, a - 0.25, e + 0.25, h - 0.5, h + 0.9, -z - 0.25, z + 0.25, trim);
  } else {
    box(x, z, low, H, hex, 0xb8bcc0);
    box(x + 0.35, z + 0.35, H - 0.5, H + 0.9, trim, 0xc9cdd1);
    b.box(f, -x * 0.4, x * 0.4, H + 0.9, H + 3.6, -z * 0.4, z * 0.4, 0xaeb4ba);
    // балконы у невысоких домов
    if (H < 32) for (let y = 7; y < H - 2; y += 3.4) b.box(f, -x * 0.8, x * 0.8, y, y + 0.9, z, z + 1.3, trim);
  }
  // первый этаж: витрины, навес и вывеска
  if (shop) {
    const col = SHOPS[Math.floor(r() * SHOPS.length)], q = kind < 0.2 && H > 30 ? z * 0.72 : x;
    const front = kind < 0.2 && H > 30 ? z * 0.72 : z;
    b.box(f, -q - 0.5, q + 0.5, -6, 4.3, -front, front + 0.6, 0xddd6c8);
    const n = Math.max(2, Math.round((q * 2) / 4)), s = (q * 2) / n;
    for (let k = 0; k < n; k++) {
      const u = -q + (k + 0.5) * s, e = front + 0.66;
      b.quad(f(u - s * 0.4, 0.5, e), f(u + s * 0.4, 0.5, e), f(u + s * 0.4, 3.1, e), f(u - s * 0.4, 3.1, e), k === n >> 1 ? 0x4a3a30 : 0x2f6c80, 1.1);
      const w0 = u - s / 2, w1 = u + s / 2, A = f(w0, 3.1, e + 1.9), B = f(w1, 3.1, e + 1.9), C = f(w1, 4, e), D = f(w0, 4, e), h = k % 2 ? 0xffffff : col;
      b.quad(A, B, C, D, h);
      b.quad(D, C, B, A, h, 0.6);
    }
  }
}

// ---------- улицы: переходы, светофоры, скамейки, пальмы, остановки ----------
function streets(W) {
  const t = W.track, r = W.rnd, wood = 0x9c6b3f;
  const zebra = (i) => {
    for (let k = -8; k < 8; k++) {
      const o = k * 1.55 + 0.35, A = W.v(i, o, 0.03), B = W.v(i + 2, o, 0.03), C = W.v(i + 2, o + 0.85, 0.03), D = W.v(i, o + 0.85, 0.03);
      W.chunk(i).quad(A, B, C, D, PAL.white);
    }
  };
  for (const i of [1100, 1215, 1312, 1890, 1990, 2110]) {
    zebra(i);
    // светофор на балке над дорогой
    const f = W.frame(i + 5, 0.0001), b = W.chunk(i + 5), X = WALL + 1.1;
    for (const s of [-1, 1]) b.box(f, -0.16, 0.16, -0.8, 7.4, s * X - 0.16, s * X + 0.16, 0x5c656e);
    b.box(f, -0.12, 0.12, 7.1, 7.4, -X, X, 0x5c656e);
    for (const z of [-7, 7]) {
      b.box(f, -0.3, 0.3, 5.5, 7.1, z - 0.42, z + 0.42, 0x20252b);
      for (const [y, c, k] of [[6.75, 0xe0262e, 0.5], [6.3, 0xffc61a, 0.5], [5.85, 0x2fe36a, 1.7]])
        for (const e of [-0.32, 0.32]) {
          const q = [f(e, y - 0.18, z - 0.18), f(e, y - 0.18, z + 0.18), f(e, y + 0.18, z + 0.18), f(e, y + 0.18, z - 0.18)];
          if (e > 0) q.reverse();
          b.quad(...q, c, k);
        }
    }
  }
  const put = (i, off, R) => {
    const p = W.v(i, off);
    if (!W.free(p[0], p[2], R, 0.5)) return null;
    W.taken.push([p[0], p[2], R]);
    return W.frame(i, off, -0.35);
  };
  for (const [a, e] of [...t.map.streets, [60, 395]])
    for (let i = a + 4, k = 0; i < e; i += 9, k++)
      for (const s of [-1, 1]) {
        if (t.corner[i] > 0.45) continue;
        const off = s * (W.e(i, s) + 3.1), b = W.chunk(i);
        if (k % 3) {
          if (W.e(i, s) < WALL + 5) W.tree(i, off, k % 6 === 1 ? 'round' : 'palm', 6 + r() * 3);
          continue;
        }
        if (k % 12 === 3) {
          // остановка: стеклянный навес, скамейка, рекламный щит
          const f = put(i, off + s * 0.6, 2.2);
          if (!f) continue;
          b.box(f, -3, 3, 2.7, 2.9, -1.1, 1.1, 0x2b3036);
          for (const x of [-2.9, 2.9]) b.box(f, x - 0.07, x + 0.07, -0.6, 2.7, -1, -0.86, 0x2b3036);
          b.box(f, -2.9, 2.9, 0.6, 2.4, -1, -0.95, 0x8fc3d4);
          b.box(f, -1.8, 1.8, 0.35, 0.5, -0.8, -0.2, wood);
          b.box(f, 2.95, 3.1, 0.3, 2.4, -0.9, 0.9, SHOPS[(k + i) % SHOPS.length]);
        } else if (k % 2) {
          const f = put(i, off, 1);
          if (!f) continue;
          b.box(f, -1.1, 1.1, 0.35, 0.47, -0.3, 0.3, wood);
          b.box(f, -1.1, 1.1, 0.6, 1, -0.36, -0.28, wood);
          for (const x of [-0.9, 0.9]) b.box(f, x - 0.05, x + 0.05, -0.5, 0.4, -0.3, 0.3, 0x3c4249);
        } else {
          // клумба
          const f = put(i, off, 1.3);
          if (!f) continue;
          b.lathe(f, 10, [[1.25, -0.6], [1.35, 0.55], [1.1, 0.55], [0, 0.6]], (j) => (j < 2 ? 0xcfc8ba : 0x5d8f3a));
          for (let q = 0; q < 9; q++) {
            const c = r() * 6.28, u = r() * 0.95;
            b.lathe((x, y, z) => f(Math.cos(c) * u + x, 0.55 + y, Math.sin(c) * u + z), 5, [[0.16, 0], [0.2, 0.2], [0, 0.34]], [0xe0262e, 0xffc61a, 0xf26fa5, 0xffffff][q % 4]);
          }
        }
      }
  // большие экраны на домах у площадей
  for (const [i, s, c] of [[1070, 1, 0], [1190, -1, 1], [1870, 1, 3], [2060, -1, 0], [1500, -1, 4]]) {
    const f = put(i, s * (W.e(i, s) + 3.4), 1.4), b = W.chunk(i);
    if (!f) continue;
    b.box(f, -0.35, 0.35, -1, 9, -0.35, 0.35, 0x3c4249);
    b.box(f, -5.2, 5.2, 9, 15, -0.4, 0.4, 0x20252b);
    const P = (x, y) => f(x, y, 0.45), m = SHOPS[c];
    b.quad(P(-5, 9.2), P(5, 9.2), P(5, 14.8), P(-5, 14.8), m, 1.25);
    b.quad(P(-5, 9.2), P(-1.5, 9.2), P(1.4, 14.8), P(-2.1, 14.8), 0xffffff, 1.4);
    b.quad(P(-0.6, 9.2), P(0.6, 9.2), P(3.5, 14.8), P(2.3, 14.8), 0x14161a);
  }
}

// ---------- пляж: зонтики, лежаки, вышка спасателей, волейбол ----------
function beach(W) {
  const r = W.rnd;
  for (let i = 78; i < 372; i += 3)
    for (let q = 0; q < 2; q++) {
      const off = W.e(i, 1) + 7 + r() * 66, p = W.v(i, off), x = p[0], z = p[2];
      if (wet(W, x, z, 13) || !W.free(x, z, 1.6, 1)) continue;
      W.taken.push([x, z, 2.1]);
      const y = W.terrain(x, z) - 0.1, a = r() * 0.5, c = Math.cos(a), s = Math.sin(a), b = W.chunk(i), f = (u, h, v) => [x + u * c - v * s, y + h, z + u * s + v * c];
      const col = SHOPS[Math.floor(r() * SHOPS.length)];
      b.lathe(f, 5, [[0.05, -0.8], [0.05, 2.5]], 0xf2efe6);
      b.lathe(f, 10, [[1.75, 2.05], [0.9, 2.55], [0, 2.75]], (j, k) => (k % 2 ? 0xffffff : col));
      b.lathe((u, h, v) => f(u, h, -v), 10, [[1.75, 2.05], [0, 2.7]], (j, k) => (k % 2 ? 0xcfcac0 : col));
      for (const e of [-1, 1]) {
        b.box(f, e * 1.1 - 0.35, e * 1.1 + 0.35, 0.28, 0.4, -1, 0.5, 0xffffff, col);
        b.quad(f(e * 1.1 - 0.35, 0.4, -1), f(e * 1.1 + 0.35, 0.4, -1), f(e * 1.1 + 0.35, 0.95, -1.5), f(e * 1.1 - 0.35, 0.95, -1.5), col);
        b.quad(f(e * 1.1 - 0.35, 0.95, -1.5), f(e * 1.1 + 0.35, 0.95, -1.5), f(e * 1.1 + 0.35, 0.4, -1), f(e * 1.1 - 0.35, 0.4, -1), col);
        for (const v of [-0.85, 0.4]) b.box(f, e * 1.1 - 0.3, e * 1.1 + 0.3, -0.4, 0.3, v - 0.04, v + 0.04, 0xd8d2c4);
      }
    }
  for (const i of [130, 300]) {
    const p = W.v(i, W.e(i, 1) + 24), y = W.terrain(p[0], p[2]);
    if (!W.free(p[0], p[2], 3, 1)) continue;
    W.taken.push([p[0], p[2], 3]);
    const f = (u, h, v) => [p[0] + u, y + h, p[2] + v], b = W.chunk(i);
    for (const u of [-1.3, 1.3]) for (const v of [-1.3, 1.3]) b.box(f, u - 0.1, u + 0.1, -1, 3, v - 0.1, v + 0.1, 0xffffff);
    b.box(f, -1.7, 1.7, 3, 3.2, -1.7, 1.7, 0xd9b27c);
    b.box(f, -1.2, 1.2, 3.2, 5.2, -1.2, 1.2, 0xe0262e);
    b.quad(f(-0.9, 3.9, -1.22), f(-0.9, 4.8, -1.22), f(0.9, 4.8, -1.22), f(0.9, 3.9, -1.22), 0x2f6c80);
    b.lathe(f, 4, [[2.4, 5.2], [0, 6.3]], 0xffffff);
  }
}

// ---------- порт: краны, контейнеры, грузовое судно ----------
function port(W) {
  const r = W.rnd, cols = [0xc23b2e, 0x2a6cb0, 0x2f8f5b, 0xe39a1f, 0x7d8790, 0xe6e2d8];
  for (let i = 752; i < 905; i += 9)
    for (let row = 0; row < 3; row++) {
      const p = W.v(i, W.e(i, 1) + 12 + row * 9), n = 1 + Math.floor(r() * 4);
      if (wet(W, p[0], p[2], 12) || !W.free(p[0], p[2], 4.6, 1)) continue;
      W.taken.push([p[0], p[2], 5]);
      const g = W.terrain(p[0], p[2]), t = W.track.tan[i];
      const f = (x, y, z) => [p[0] + t.x * x - t.z * z, g + y, p[2] + t.z * x + t.x * z], b = W.chunk(i);
      for (let k = 0; k < n; k++)
        for (const z of [-1.35, 1.35]) {
          const h = cols[Math.floor(r() * cols.length)], x = (r() - 0.5) * 0.8;
          b.box(f, x - 6, x + 6, k * 2.6 - (k ? 0 : 1.5), k * 2.6 + 2.5, z - 1.22, z + 1.22, h);
          for (let q = -5; q <= 5; q += 2) b.quad(f(x + q - 0.25, k * 2.6 + 0.2, z + 1.24), f(x + q + 0.25, k * 2.6 + 0.2, z + 1.24), f(x + q + 0.25, k * 2.6 + 2.3, z + 1.24), f(x + q - 0.25, k * 2.6 + 2.3, z + 1.24), h, 0.78);
        }
    }
  // портальные краны стоят у самой воды
  const L = W.lake;
  for (const a of [0.735, 0.79, 0.845]) {
    const c = Math.cos(a), s = Math.sin(a), R = L.r + 13, x = L.x + c * R, z = L.z + s * R, y = L.y + 1.5, b = W.chunk(760);
    if (!W.free(x, z, 9, 2)) continue;
    W.taken.push([x, z, 12]);
    const f = (u, h, v) => [x - s * u + c * v, y + h, z + c * u + s * v], hex = 0xe39a1f; // v — от воды к берегу
    for (const u of [-7, 7]) for (const v of [-6, 6]) b.box(f, u - 0.6, u + 0.6, -8, 26, v - 0.6, v + 0.6, hex);
    for (const u of [-7, 7]) b.box(f, u - 0.5, u + 0.5, 12, 13, -6, 6, hex);
    for (const v of [-6, 6]) b.box(f, -7, 7, 24.5, 26, v - 0.5, v + 0.5, hex);
    b.box(f, -1.2, 1.2, 26, 28, -34, 15, hex);
    b.box(f, -2.4, 2.4, 28, 32, 6, 14, 0xf2efe6);
    b.box(f, -0.5, 0.5, 28, 42, -5.5, -4.5, hex);
    for (const [v0, v1] of [[-5, -32], [-5, 13]]) {
      const A = f(0, 42, v0), B = f(0, 28, v1), C = f(0, 28.5, v1), D = f(0, 42.5, v0);
      b.quad(A, B, C, D, hex);
      b.quad(D, C, B, A, hex);
    }
    b.box(f, -1.4, 1.4, 14, 16, -20.5, -17.5, 0x2a6cb0);
    for (const u of [-1, 1]) b.box(f, u - 0.05, u + 0.05, 16, 26, -19.05, -18.95, 0x3c4249);
  }
}

// ---------- на воде: яхты, парусники, судно, маяк на острове ----------
function sea(W) {
  const r = W.rnd, L = W.lake, y = L.y, b = W.chunk(300);
  const place = (x, z, a, k = 1) => { const c = Math.cos(a), s = Math.sin(a); return (u, h, v) => [x + (u * c - v * s) * k, y + h * k, z + (u * s + v * c) * k]; };
  const hull = (f, len, w, h, hex, deck) => {
    // корпус: острый нос, прямая корма
    const sec = [[-0.5, 0.8, 0.95], [-0.2, 1, 0.95], [0.2, 0.9, 1], [0.42, 0.45, 1.12], [0.5, 0.02, 1.25]].map(([q, a, t]) => [[q * len, h * t, -a * w], [q * len, -0.6, -a * w * 0.6], [q * len, -0.6, a * w * 0.6], [q * len, h * t, a * w]].map((p) => f(...p)));
    for (let i = 0; i < sec.length - 1; i++) {
      const A = sec[i], B = sec[i + 1];
      b.quad(A[1], B[1], B[0], A[0], hex, 0.92);
      b.quad(A[3], B[3], B[2], A[2], hex);
      b.quad(A[0], B[0], B[3], A[3], deck);
      for (const [p, q] of [[0, 1], [2, 3], [3, 0]]) b.quad(A[p], B[p], B[q], A[q], p === 3 ? deck : hex);
    }
    const A = sec[0];
    b.quad(A[2], A[1], A[0], A[3], hex, 0.85);
    b.quad(A[3], A[0], A[1], A[2], hex, 0.85);
  };
  const far = (i, off) => xz(W, i, off);
  let n = 0;
  for (let i = 90; i < 700; i += 17) {
    for (const off of [150 + r() * 150, i > 430 ? -(70 + r() * 110) : 260 + r() * 120]) {
      const [x, z] = far(i, off);
      if (!wet(W, x, z, -26) || Math.sqrt(W.track.nearestGlobal(x, z).bd) < 48) continue;
      const a = r() * 6.28, f = place(x, z, a, 0.9 + r() * 0.5);
      if (n++ % 2) {
        hull(f, 11, 1.7, 1.3, 0xffffff, 0xd9b27c);
        b.box(f, -2.5, 1.5, 1.2, 2, -0.9, 0.9, 0xf2efe6);
        b.box(f, 0.45, 0.6, 1, 15, -0.08, 0.08, 0xc9d0d6);
        const c = [0xffffff, 0xe0262e, 0xffc61a, 0x2464e0][n % 4], sail = (A, B, C, h) => (b.tri(A, B, C, h), b.tri(C, B, A, h));
        sail(f(0.3, 2.6, 0), f(-5, 2.8, 0.7), f(0.3, 14.5, 0), 0xffffff);
        sail(f(0.8, 2.4, 0), f(5.2, 1.9, 0.4), f(0.8, 13, 0), c);
      } else {
        hull(f, 17, 2.4, 1.9, 0xffffff, 0xd9b27c);
        b.box(f, -6, 3.4, 1.8, 3.6, -1.7, 1.7, 0xffffff);
        b.box(f, -5.6, 3.5, 2.3, 3.1, -1.75, 1.75, 0x24333f);
        b.box(f, -5, 1.2, 3.6, 5, -1.4, 1.4, 0xffffff);
        b.box(f, -4.6, 1.3, 4, 4.7, -1.45, 1.45, 0x24333f);
      }
    }
  }
  // грузовое судно
  {
    const f = place(L.x + 330, L.z + 420, 0.6, 1);
    hull(f, 120, 11, 9, 0x9c2f2a, 0x8d969e);
    b.box(f, -54, -42, 9, 27, -9, 9, 0xf2efe6);
    b.box(f, -54.2, -41.8, 22, 25, -9.2, 9.2, 0x24333f);
    b.box(f, -51, -47, 27, 34, -2, 2, 0xe39a1f);
    for (let x = -36; x < 38; x += 13) for (let z = -8; z < 8; z += 2.7) for (let k = 0; k < 2 + Math.floor(r() * 3); k++) b.box(f, x, x + 12, 9 + k * 2.6, 11.5 + k * 2.6, z, z + 2.5, [0xc23b2e, 0x2a6cb0, 0x2f8f5b, 0xe39a1f, 0xe6e2d8][Math.floor(r() * 5)]);
  }
  // остров с маяком
  {
    const f = place(L.x - 330, L.z + 440, 0, 1);
    b.lathe(f, 14, [[46, -9], [34, 0.6], [22, 5], [10, 8], [0, 8.4]], (j) => (j < 1 ? PAL.sand : j < 2 ? PAL.grassDry : PAL.grass));
    b.lathe(f, 12, [[4, 6], [3.4, 13], [2.9, 20], [2.5, 27], [2.2, 33]], (j) => (j % 2 ? 0xe0262e : 0xffffff));
    b.lathe(f, 12, [[3.3, 33], [3.3, 34], [1.7, 34.1], [1.7, 37], [2.2, 37.1], [0, 39.4]], (j) => (j === 2 ? 0xffe9a0 : j > 3 ? 0xe0262e : 0x3c4249));
    b.box(f, 7, 14, 5, 10, -3, 3, 0xffffff, 0xe0734a);
  }
}

// ---------- колесо обозрения: вращается, кабинки всегда висят ровно ----------
export class Wheel {
  constructor(W) {
    const i = 205, off = W.e(i, 1) + 30, p = W.v(i, off), t = W.track.tan[i], R = 27, n = 16, B = W.newBuilder();
    this.group = new THREE.Group();
    const y = W.terrain(p[0], p[2]);
    this.group.position.set(p[0], y + R + 6, p[2]);
    this.group.rotation.y = -Math.atan2(t.z, t.x); // плоскость колеса вдоль дороги
    const id = (x, h, z) => [x, h, z], stand = W.newBuilder();
    for (const z of [-3.4, 3.4])
      for (const s of [-1, 1]) {
        const w = 0.55, a = [[-w, 0], [w, 0]];
        const q = [id(s * 13 + a[0][0], -R - 9, z * 1.7), id(s * 13 + a[1][0], -R - 9, z * 1.7), id(a[1][0], 0, z), id(a[0][0], 0, z)];
        stand.quad(...q, 0xffffff);
        stand.quad(...q.slice().reverse(), 0xffffff, 0.85);
      }
    stand.box(id, -11, 11, -R - 9, -R - 5, -6, 6, 0xd3d2cb, 0xe6e2d8);
    // обод, спицы и ступица
    const ring = (r0, z, w, hex) => {
      for (let k = 0; k < 48; k++) {
        const a0 = (k / 48) * 6.2832, a1 = ((k + 1) / 48) * 6.2832, P = (a, r, q) => [Math.cos(a) * r, Math.sin(a) * r, q], c = k % 6 < 3 ? hex : 0xffffff;
        B.quad(P(a0, r0, z + w), P(a1, r0, z + w), P(a1, r0, z - w), P(a0, r0, z - w), c, 0.8);
        B.quad(P(a0, r0 + 0.6, z - w), P(a1, r0 + 0.6, z - w), P(a1, r0 + 0.6, z + w), P(a0, r0 + 0.6, z + w), c);
        B.quad(P(a0, r0, z + w), P(a0, r0 + 0.6, z + w), P(a1, r0 + 0.6, z + w), P(a1, r0, z + w), c);
        B.quad(P(a1, r0, z - w), P(a1, r0 + 0.6, z - w), P(a0, r0 + 0.6, z - w), P(a0, r0, z - w), c);
      }
    };
    for (const z of [-2, 2]) ring(R - 0.6, z, 0.2, 0xe0262e), ring(R * 0.62, z, 0.14, 0xffc61a);
    for (let k = 0; k < n; k++) {
      const a = (k / n) * 6.2832, c = Math.cos(a), s = Math.sin(a);
      for (const z of [-2, 2]) B.box((u, h, v) => [c * u - s * h, s * u + c * h, v + z], 1.4, R, -0.13, 0.13, -0.13, 0.13, 0xffffff);
      B.box((u, h, v) => [c * u - s * h, s * u + c * h, v], R - 0.3, R, -0.1, 0.1, -2, 2, 0xc9d0d6);
    }
    B.lathe((x, h, z) => [x, z, h], 16, [[0, -3.8], [1.7, -3.8], [1.7, 3.8], [0, 3.8]], 0xffc61a);
    this.spin = B.mesh(W.mat);
    this.spin.matrixAutoUpdate = true;
    const cab = W.newBuilder();
    cab.box(id, -1.35, 1.35, -3.1, -1.9, -1.2, 1.2, 0xffffff);
    cab.box(id, -1.25, 1.25, -1.9, -0.9, -1.1, 1.1, 0x2f6c80);
    cab.lathe(id, 10, [[1.8, -0.9], [1, -0.35], [0, -0.2]], 0xffffff);
    const cm = cab.mesh(W.mat);
    this.cabs = new THREE.InstancedMesh(cm.geometry, W.mat, n);
    this.cabs.frustumCulled = false;
    for (let k = 0; k < n; k++) this.cabs.setColorAt(k, new THREE.Color([0xff5a4d, 0xffd23f, 0x36c2c4, 0x5b8cff][k % 4]));
    this.group.add(stand.mesh(W.mat), this.spin, this.cabs);
    this.R = R;
    this.n = n;
    this.m = new THREE.Matrix4();
    this.update(0);
  }
  update(time) {
    const a = time * 0.09;
    this.spin.rotation.z = a;
    for (let k = 0; k < this.n; k++) {
      const q = a + (k / this.n) * 6.2832;
      this.cabs.setMatrixAt(k, this.m.makeTranslation(Math.cos(q) * this.R, Math.sin(q) * this.R, 0));
    }
    this.cabs.instanceMatrix.needsUpdate = true;
  }
}
