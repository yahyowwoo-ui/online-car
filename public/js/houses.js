// Архитектура Душанбе: шесть семейств домов. Контур, место и высота — из OpenStreetMap, отделка — правдоподобная реконструкция.
// Вид дома зависит только от его номера, поэтому у всех игроков он одинаковый.
import * as THREE from 'three';

// ширина окна-ячейки и высота этажа; рисунок окон — в шейдере (nature.js), вид поверхности = 8 + номер семейства
export const FAM = [
  { id: 'soviet', cw: 3.2, ch: 2.9, wall: [0xd9cfbc, 0xcfc7b8, 0xdcc7ae, 0xc9c9c2, 0xd8c3b4, 0xc4bda9], trim: 0xbdb5a6 },
  { id: 'stone', cw: 3.1, ch: 3.3, wall: [0xeee6d6, 0xe8dcc3, 0xf1ebdf, 0xe2d2b4, 0xead9c0], trim: 0xf6f1e6 },
  { id: 'glass', cw: 1.55, ch: 3.6, wall: [0x5e6b73, 0x6d7a80, 0x55606a, 0x7b858a], trim: 0xc5ccd0 },
  { id: 'classic', cw: 3.5, ch: 3.9, wall: [0xf0e2bf, 0xf3ecd9, 0xe9cfa6, 0xe6d9c4, 0xf0d9b8], trim: 0xfaf6ec },
  { id: 'office', cw: 1.7, ch: 3.5, wall: [0xe4e2db, 0xd2d3d0, 0xdcd3c3, 0xc7cbcc], trim: 0xf2f1ec },
  { id: 'brick', cw: 3.0, ch: 3.0, wall: [0xb9735a, 0xc08a66, 0xd3b48a, 0xa9654e, 0xcaa27c], trim: 0xe7dfd0 },
];
const [SOVIET, STONE_, GLASS, CLASSIC, OFFICE, BRICK] = [0, 1, 2, 3, 4, 5];
const GOLD = 0xc9a24a, DARK = 0x3a3f45, PANE = 0x3b5563, RAILC = 0x596068, CONC = 0xb9b3a7, SHOPW = [0x1f8a5a, 0xb8362b, 0x2a62a6, 0xd6901c, 0x6d3a86, 0x187f86];
const WALLS = [0xefe6d4, 0xe8dcc4, 0xdfcdb0, 0xe6e4dc, 0xd9c3a2, 0xcfd6d2], ROOFS = [0x8a4a3a, 0x7e8a90, 0x5d7168, 0xa8583c, 0x6f7a82, 0x7a5a48];
// облицовка по ярусам: [низ, акцент] — у каждого семейства свои сочетания, вместе с выступами это 24 вида фасадов
const LOOK = [
  [[0xa9a294, 0xc98a62], [0x9f978a, 0x7fa3a6], [0xb0a48f, 0xd9b27a], [0x8f8b84, 0xe5ddcc]],
  [[0xb89f7c, 0xf7f1e4], [0x8d7a66, 0xd8bf95], [0xcbbb9e, 0xb98f66], [0x9b9186, 0xffffff]],
  [[0x3c444c, 0xd9dde0], [0x4a4038, 0xb99a6a], [0x59636b, 0x8fa9b5], [0x2f363d, 0xe9e6de]],
  [[0xd9c7a0, 0xffffff], [0xcdb48a, 0xf7e7c2], [0xc9b9a0, 0xe7f0ee], [0xd8b98e, 0xfaf3e2]],
  [[0x8a8f92, 0xb5553c], [0x6d747a, 0xe8c27a], [0xa39a8a, 0x5f8a94], [0x7a7f83, 0xf4f2ec]],
  [[0x8a7a6c, 0xe3d3b4], [0x9a8f80, 0x8f4f3c], [0x77706a, 0xf0e6d2], [0xa08a70, 0xc7a27c]],
];
const rnd = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7 + 74.7) * 43758.5453; return s - Math.floor(s); };

export const isLow = (h) => h.H < 7.6;
// семейство: тип из карты, площадь, высота, вытянутость, близость к центру
export function family(h) {
  if (h.fam !== undefined) return h.fam;
  const A = h.w * h.d, long = Math.max(h.w, h.d) / Math.max(1, Math.min(h.w, h.d)), r = rnd(h.id, 1), core = Math.hypot(h.x - 60, h.z - 150) < 1050;
  let f;
  if (h.t === 'apartments' || h.t === 'residential' || h.t === 'dormitory') f = h.H > 31 ? (r < 0.72 ? STONE_ : SOVIET) : r < 0.68 ? SOVIET : r < 0.85 ? BRICK : STONE_;
  else if (['school', 'university', 'government', 'public', 'theatre', 'museum', 'kindergarten', 'mosque', 'civic'].includes(h.t)) f = r < 0.7 ? CLASSIC : STONE_;
  else if (['office', 'commercial'].includes(h.t)) f = r < 0.45 ? GLASS : r < 0.8 ? OFFICE : STONE_;
  else if (h.t === 'hotel') f = r < 0.5 ? STONE_ : GLASS;
  else if (h.H > 36) f = r < 0.55 ? STONE_ : r < 0.8 ? GLASS : SOVIET;
  else if (h.H > 13 && long > 2.4) f = r < 0.6 ? SOVIET : r < 0.8 ? BRICK : STONE_;
  else if (core) f = r < 0.38 ? CLASSIC : r < 0.62 ? STONE_ : r < 0.78 ? OFFICE : r < 0.9 ? BRICK : GLASS;
  else f = A > 1500 ? (r < 0.6 ? OFFICE : BRICK) : r < 0.3 ? SOVIET : r < 0.6 ? BRICK : r < 0.8 ? OFFICE : STONE_;
  return (h.fam = f);
}

// стены дома: место, направление наружу, число окон и этажей
function sides(h) {
  if (h.sides) return h.sides;
  const p = h.poly, m = p.length, F = FAM[family(h)], floors = Math.max(1, Math.round(h.H / F.ch)), out = [];
  let best = 0;
  for (let i = 0; i < m; i++) {
    const q = p[i], a = p[(i + 1) % m], L = Math.hypot(q[0] - a[0], q[1] - a[1]);
    if (L < 0.05) continue;
    const ux = (q[0] - a[0]) / L, uz = (q[1] - a[1]) / L;
    out.push({ i, L, n: L < 2.2 ? 0 : Math.max(1, Math.round((L - 0.5) / F.cw)), nx: -uz, nz: ux, ux, uz, at: (u, o = 0) => [a[0] + ux * u - uz * o, a[1] + uz * u + ux * o], a, q });
    if (L > (out[best]?.L ?? 0)) best = out.length - 1;
  }
  // магазины на первом этаже и выступы фасада: решаем здесь, чтобы ближний и дальний вид совпадали
  const f = family(h), shopAll = f !== SOVIET && h.w * h.d > 260 && rnd(h.id, 5) < 0.75, low = isLow(h);
  out.forEach((s, k) => {
    s.shop = !low && shopAll && s.n > 2 && s.L > 9 && (k === best || rnd(h.id, k + 20) < 0.4);
    s.segs = [{ u0: 0, u1: s.L, o: 0, up: 0 }];
    if (low || s.shop || s.n < 7 || s.L < 20) return;
    const n = s.n, cw = s.L / n, pick = Math.floor(rnd(h.id, 60) * 4), deep = [0.55, 0.8, 0.45, 1, 0.7, 0.5][f], up = f === GLASS ? 0 : [0, 0.9, 1.8][Math.floor(rnd(h.id, 61) * 3)], cut = [];
    const mid = Math.min(n - 4, 2 * Math.max(2, Math.round(n / 9)) + (n % 2)); // середина той же чётности, что и весь ряд: вход остаётся по центру
    if (f === CLASSIC || pick === 0) cut.push([(n - mid) / 2, (n + mid) / 2, up]);
    else if (pick === 1) cut.push([0, 2, up], [n - 2, n, up]);
    else if (pick === 2 && n > 11) for (let c = 2; c < n - 2; c += 6) cut.push([c, Math.min(n, c + 2), 0]);
    else cut.push([0, 2, 0], [(n - mid) / 2, (n + mid) / 2, up], [n - 2, n, 0]);
    s.segs = [];
    let u = 0;
    for (const [a, b, t] of cut) { if (a < u) continue; if (a > u) s.segs.push({ u0: u * cw, u1: a * cw, o: 0, up: 0 }); s.segs.push({ u0: a * cw, u1: b * cw, o: deep, up: t }); u = b; }
    if (u < n) s.segs.push({ u0: u * cw, u1: s.L, o: 0, up: 0 });
    const raw = s.at;
    s.raw = raw;
    s.at = (x, o = 0) => { const g = s.segs.find((q) => x < q.u1 - 1e-4) || s.segs[s.segs.length - 1]; return raw(x, o + g.o); };
  });
  out.floors = floors;
  out.fh = h.H / floors;
  out.main = best;
  return (h.sides = out);
}
const wall = (b, a, q, lo, hi, c, k = 1) => b.quad([a[0], lo, a[1]], [q[0], lo, q[1]], [q[0], hi, q[1]], [a[0], hi, a[1]], c, k);
// брусок на стене: от u0 до u1 вдоль, от o0 до o1 наружу; на выступах фасада он идёт вместе со стеной
function bar(b, S, u0, u1, lo, hi, o0, o1, c, k = 1, ends = true, under = true) {
  if (S.raw && S.segs.length > 1) {
    const last = S.segs.length - 1;
    S.segs.forEach((g, i) => {
      const a = i ? Math.max(u0, g.u0) : u0, z = i < last ? Math.min(u1, g.u1) : u1;
      if (z - a > 1e-3) beam(b, S.raw, a, z, lo, hi, o0 + g.o, o1 + g.o, c, k, ends || g.o > 0, under);
    });
  } else beam(b, S.at, u0, u1, lo, hi, o0, o1, c, k, ends, under);
}
function beam(b, at, u0, u1, lo, hi, o0, o1, c, k, ends, under) {
  const A = at(u0, o1), B = at(u1, o1), C = at(u1, o0), D = at(u0, o0);
  wall(b, A, B, lo, hi, c, k);
  if (ends) wall(b, D, A, lo, hi, c, k * 0.86), wall(b, B, C, lo, hi, c, k * 0.86);
  b.quad([A[0], hi, A[1]], [B[0], hi, B[1]], [C[0], hi, C[1]], [D[0], hi, D[1]], c, k * 1.05);
  if (under) b.quad([D[0], lo, D[1]], [C[0], lo, C[1]], [B[0], lo, B[1]], [A[0], lo, A[1]], c, k * 0.55);
}
function roofFlat(b, h, y, c) {
  const p = h.poly;
  h.tris ??= THREE.ShapeUtils.triangulateShape(p.map(([x, z]) => new THREE.Vector2(x, z)), []);
  for (const [i, j, k] of h.tris) {
    const t = [p[i], p[j], p[k]];
    if ((t[1][0] - t[0][0]) * (t[2][1] - t[0][1]) - (t[1][1] - t[0][1]) * (t[2][0] - t[0][0]) > 0) t.reverse();
    b.tri(...t.map(([x, z]) => [x, y, z]), c);
  }
}
const frameOf = (h) => { const c = Math.cos(h.yaw), s = Math.sin(h.yaw); return (x, y, z) => [h.bx + x * c + z * s, y, h.bz - x * s + z * c]; };

// стены с окнами: нижний ярус, основная часть и выступы — своей облицовки, над выступом башенка
function walls(b, h, s, S, y0, top, off) {
  const f = family(h), F = FAM[f], hex = F.wall[h.id % F.wall.length], [low, acc] = LOOK[f][Math.floor(rnd(h.id, 62) * 4)], base = S.floors > 3 && rnd(h.id, 63) < 0.72 ? (S.floors > 8 ? 2 : 1) : 0;
  const cw = s.L / s.n, raw = s.raw || s.at;
  for (const g of s.segs) {
    const A = raw(g.u0, g.o), B = raw(g.u1, g.o), a = off + Math.round(g.u0 / cw), z = off + Math.round(g.u1 / cw), y1 = h.y + base * S.fh, main = g.o ? acc : hex;
    if (base) b.facade(A, B, y0, y1, low, 8 + f, a, z, (y0 - h.y) / S.fh, base);
    b.facade(A, B, base ? y1 : y0, top, main, 8 + f, a, z, base || (y0 - h.y) / S.fh, S.floors);
    if (!g.o) continue;
    for (const [u, p, q] of [[g.u0, 0, g.o], [g.u1, g.o, 0]]) if (u > 0.01 && u < s.L - 0.01) { wall(b, raw(u, p), raw(u, q), y0, y1, low, 0.9); wall(b, raw(u, p), raw(u, q), base ? y1 : y0, top, main, 0.9); } else wall(b, raw(u, p), raw(u, q), y0, top, main, 0.9);
    // крышка выступа и башенка над карнизом
    const t = top + 0.1 + g.up, C = raw(g.u1, g.up ? -3.2 : 0), D = raw(g.u0, g.up ? -3.2 : 0);
    if (g.up) wall(b, A, B, top, t + 0.7, main), wall(b, D, A, top, t + 0.7, main, 0.88), wall(b, B, C, top, t + 0.7, main, 0.88), wall(b, C, D, top, t + 0.7, main, 0.8);
    b.quad([A[0], t, A[1]], [B[0], t, B[1]], [C[0], t, C[1]], [D[0], t, D[1]], 0xa7a49c);
  }
}
// панҷара: восьмиконечные звёзды плиткой. m — размер звезды, метров
const panjara = (b, s, u0, u1, lo, hi, o, m, hex) => { if (s.raw) for (const g of s.segs) { const a = Math.max(u0, g.u0), z = Math.min(u1, g.u1); if (z - a > m) b.facade(s.raw(a, o + g.o), s.raw(z, o + g.o), lo, hi, hex, 16, 0, Math.round((z - a) / m), 0, Math.max(1, Math.round((hi - lo) / m))); } else b.facade(s.at(u0, o), s.at(u1, o), lo, hi, hex, 16, 0, Math.max(1, Math.round((u1 - u0) / m)), 0, Math.max(1, Math.round((hi - lo) / m))); };
const TILE = [0x2b7f8f, 0x2f6ea5, 0x9a4f36, 0x3d7f66];
function ornament(b, h, s, S, k, top) {
  const f = family(h), t = TILE[Math.floor(rnd(h.id, 64) * 4)];
  // глухой торец панельного дома — орнамент во всю высоту, как у домов на Рӯдакӣ
  if (f === SOVIET && k !== S.main && s.L > 8 && s.L < 17 && rnd(h.id, 65) < 0.6) { const w = 3.2; panjara(b, s, s.L / 2 - w / 2, s.L / 2 + w / 2, h.y + S.fh, top - 0.6, 0.06, 1.6, t); }
  // фриз на парапете над карнизом
  if ((f === CLASSIC || f === STONE_) && s.L > 6 && rnd(h.id, 66) < 0.6) panjara(b, s, 0.1, s.L - 0.1, top + 0.12, top + 0.83, 0.09, 0.71, t);
}

// ---------- дом целиком: силуэт, виден издалека ----------
// lite — вид издалека: стены с окнами, карниз и крыша
export function drawHouse(b, h, lite = false) {
  if (isLow(h)) return drawPrivate(b, h, lite);
  if (lite) return drawLite(b, h);
  const f = family(h), F = FAM[f], S = sides(h), hex = F.wall[h.id % F.wall.length], y0 = h.low - 1.5, top = h.y + h.H, off = 1 + (h.id % 61), near = S.main;
  const trim = F.trim;
  S.forEach((s, k) => {
    const { L, n } = s, face = k === near || L > 14;
    // стена с окнами: координаты в окнах и этажах, поэтому на стене всегда целое их число
    if (n) walls(b, h, s, S, y0, top, off), ornament(b, h, s, S, k, top);
    else wall(b, s.a, s.q, y0, top, hex, 0.96);
    // цоколь
    bar(b, s, -0.06, L + 0.06, y0, h.y + (f === CLASSIC ? 1 : 0.6), 0, 0.14, f === GLASS ? DARK : 0xa89f90, 1, false, false);
    const cw = n ? L / n : L;
    if (f === SOVIET) {
      bar(b, s, -0.2, L + 0.2, top - 0.25, top + 0.55, 0, 0.3, trim, 1, false);
      // балконы и лоджии стопками
      if (n > 2 && face) for (let c = 1; c < n - 0.5; c++) {
        const kind = (c + (h.id % 3)) % 3;
        if (kind === 1) continue;
        const closed = rnd(h.id, c) > 0.45, u0 = c * cw + 0.12, u1 = (c + 1) * cw - 0.12, o = kind ? 1.15 : 0.95;
        if (closed) {
          // застеклённая лоджия — одна коробка на всю высоту с лентами стекла
          bar(b, s, u0, u1, h.y + S.fh - 0.15, top - 0.9, 0, o, 0xe5e0d4, 0.98);
          for (let q = 1; q < S.floors; q++) { const y = h.y + q * S.fh; wall(b, s.at(u0 + 0.06, o + 0.03), s.at(u1 - 0.06, o + 0.03), y + 1.0, y + S.fh - 0.45, PANE, 1.15); }
        } else for (let q = 1; q < S.floors; q++) { const y = h.y + q * S.fh; bar(b, s, u0, u1, y - 0.14, y + 0.02, 0, o, CONC); bar(b, s, u0, u1, y + 0.02, y + 1.0, o - 0.07, o, [0xd8d2c4, 0xb9c4c2, 0xcfb9a0][(h.id + c) % 3], 1, true, false); }
      }
      // подъезды с козырьками
      if (k === near) for (let c = 1; c < n; c += 5) entrance(b, h, s, c * cw + cw * 0.5, 0x5a4636, 1.6);
    } else if (f === STONE_) {
      const step = n > 7 ? 2 : 1;
      if (n > 1) for (let c = 0; c <= n; c += step) bar(b, s, Math.max(-0.1, c * cw - 0.3), Math.min(L + 0.1, c * cw + 0.3), h.y, top - 0.6, 0, 0.32, trim, 0.97, true, false);
      cornice(b, s, top, trim, 0.75);
      bar(b, s, -0.3, L + 0.3, top - 1.5, top - 1.28, 0, 0.42, GOLD, 1, false);
      if (h.H > 24) for (const g of [0.36, 0.7]) { const y = h.y + Math.round(S.floors * g) * S.fh; bar(b, s, -0.3, L + 0.3, y - 0.2, y + 0.25, 0, 0.5, trim, 1, false); }
      if (n > 3 && face && h.H > 14) for (let c = 1; c < n - 1; c += 4) for (let q = 1; q < S.floors; q++) { const y = h.y + q * S.fh, u0 = c * cw + 0.35, u1 = (c + 1) * cw - 0.35; bar(b, s, u0, u1, y - 0.15, y, 0, 1.25, trim); bar(b, s, u0, u1, y, y + 1.02, 1.18, 1.23, 0x9fb6bd, 1.1, true, false); }
    } else if (f === GLASS) {
      if (n > 1) for (let c = 0; c <= n; c += 2) bar(b, s, c * cw - 0.07, c * cw + 0.07, h.y + 4.6, top + 1.6, 0, 0.38, trim, 1, true, false);
      for (let q = 2; q < S.floors; q += 4) bar(b, s, -0.1, L + 0.1, h.y + q * S.fh - 0.12, h.y + q * S.fh + 0.12, 0, 0.45, trim, 1, false);
      bar(b, s, -0.38, L + 0.38, top + 1.4, top + 1.9, 0.1, 0.42, trim, 1.04, false);
    } else if (f === CLASSIC) {
      cornice(b, s, top, trim, 0.95);
      for (let q = 1; q < S.floors; q++) bar(b, s, -0.12, L + 0.12, h.y + q * S.fh - 0.16, h.y + q * S.fh + 0.12, 0, 0.24, trim, 1, false);
      if (n > 1) for (let c = 0; c <= n; c++) bar(b, s, Math.max(-0.05, c * cw - 0.24), Math.min(L + 0.05, c * cw + 0.24), h.y + 1, top - 0.8, 0, 0.17, trim, 0.98, true, false);
      if (k === near && n >= 4) portico(b, h, s, S, cw, trim);
    } else if (f === OFFICE) {
      for (let q = 1; q <= S.floors; q++) bar(b, s, -0.15, L + 0.15, h.y + q * S.fh - 0.3, h.y + q * S.fh - 0.02, 0, 0.36, trim, 1, false);
      if (n > 5) for (const c of [0, n]) bar(b, s, c ? L - 0.9 : -0.1, c ? L + 0.1 : 0.9, h.y, top + 0.9, 0, 0.55, hex, 1.02, true, false);
      bar(b, s, -0.15, L + 0.15, top - 0.05, top + 0.8, 0, 0.4, trim, 1, false);
    } else {
      cornice(b, s, top, trim, 0.45);
      for (let q = 2; q < S.floors; q += 2) bar(b, s, -0.08, L + 0.08, h.y + q * S.fh - 0.1, h.y + q * S.fh + 0.1, 0, 0.16, trim, 1, false);
      if (n > 3 && face) for (let c = 1; c < n - 1; c += 3) for (let q = 1; q < S.floors; q++) { const y = h.y + q * S.fh; bar(b, s, c * cw + 0.2, (c + 1) * cw - 0.2, y - 0.14, y, 0, 1.1, CONC); bar(b, s, c * cw + 0.2, (c + 1) * cw - 0.2, y, y + 1, 1.04, 1.1, RAILC, 1, true, false); }
      if (k === near) for (let c = 2; c < n; c += 6) entrance(b, h, s, c * cw + cw * 0.5, 0x6a4a34, 1.4);
    }
    // первый этаж: витрины, входы, навесы
    if (s.shop) shops(b, h, s, f);
    else if (k === near && f !== SOVIET && f !== BRICK && !(f === CLASSIC && n >= 4)) entrance(b, h, s, L / 2, 0x2c3a42, 2.6);
  });
  // крыша: парапет изнутри, надстройки, машинное отделение лифта, вентиляция
  const g = frameOf(h), ry = top + (f === GLASS ? 0.05 : 0.12);
  roofFlat(b, h, ry, f === CLASSIC && h.rect ? 0x8b8478 : 0xa7a49c);
  if (h.rect && Math.min(h.w, h.d) > 8) {
    const w = h.w / 2, d = h.d / 2, r = (k) => rnd(h.id, k + 40);
    if (f === STONE_ && h.H > 26) {
      // уступ: последний этаж меньше, над ним навес
      b.box(g, -w * 0.72, w * 0.72, ry, ry + 3.4, -d * 0.7, d * 0.7, hex, 0xb4b1a8);
      b.box(g, -w * 0.78, w * 0.78, ry + 3.4, ry + 3.8, -d * 0.78, d * 0.78, trim);
      b.box(g, -w * 0.28, w * 0.28, ry + 3.8, ry + 6.6, -d * 0.34, d * 0.34, hex, 0xb4b1a8);
      b.box(g, -w * 0.32, w * 0.32, ry + 6.6, ry + 6.95, -d * 0.4, d * 0.4, GOLD);
    } else if (f === CLASSIC && Math.min(h.w, h.d) < 26) hip(b, g, w + 0.7, d + 0.7, ry + 0.5, 0x7d5344, 0.42);
    else {
      const n = f === SOVIET ? Math.max(1, Math.floor(Math.max(h.w, h.d) / 22)) : 1;
      for (let k = 0; k < n; k++) { const u = n > 1 ? (k + 0.5) / n * 2 - 1 : (r(1) - 0.5) * 0.5, x = h.w >= h.d ? u * w : 0, z = h.w >= h.d ? 0 : u * d; b.box(g, x - 2, x + 2, ry, ry + 2.7, z - 1.7, z + 1.7, F.wall[(h.id + 1) % F.wall.length], 0x8e8b84); b.box(g, x - 2.2, x + 2.2, ry + 2.7, ry + 2.95, z - 1.9, z + 1.9, 0x8e8b84); }
      if (f === GLASS || f === OFFICE) for (let k = 0; k < 3; k++) { const x = (r(k + 5) - 0.5) * w * 1.1, z = (r(k + 9) - 0.5) * d; b.box(g, x - 1.1, x + 1.1, ry, ry + 1.5, z - 0.8, z + 0.8, 0xc3c8ca, 0x6f757a); }
      if (h.H > 30) b.box(g, -0.08, 0.08, ry + 2.7, ry + 9, -0.08, 0.08, 0xd84a3a);
    }
  }
}
function cornice(b, s, y, c, o) {
  bar(b, s, -o * 0.5, s.L + o * 0.5, y - 0.75, y - 0.35, 0, o * 0.5, c, 0.94, false);
  bar(b, s, -o, s.L + o, y - 0.35, y + 0.1, 0, o, c, 1, false);
  bar(b, s, -0.05, s.L + 0.05, y + 0.1, y + 0.85, -0.25, 0.05, c, 0.97, false, false);
}
const TILES = 17, PLASTER = 18; // рисунки поверхностей (nature.js)
function hip(b, f, X, Z, y, c, k) {
  const t = Math.min(X, Z) * k, long = X > Z, r = long ? X - Z * 0.92 : Z - X * 0.92;
  const A = f(-X, y, Z), B = f(X, y, Z), C = f(X, y, -Z), E = f(-X, y, -Z), P = long ? f(-r, y + t, 0) : f(0, y + t, r), Q = long ? f(r, y + t, 0) : f(0, y + t, -r), S = (k, ...p) => b.sheet(p, c, TILES, k);
  if (long) S(1, A, B, Q, P), S(0.94, C, E, P, Q), S(0.97, B, C, Q), S(0.97, E, A, P);
  else S(1, B, C, Q, P), S(0.94, E, A, P, Q), S(0.97, A, B, P), S(0.97, C, E, Q);
  b.quad(E, C, B, A, 0x8d867a);
  return { A, B, C, E, P, Q };
}
function entrance(b, h, s, u, door, w) {
  u = Math.max(w / 2 + 0.4, Math.min(s.L - w / 2 - 0.4, u));
  if (s.L < w + 1.2) return;
  wall(b, s.at(u - w / 2 - 0.18, 0.2), s.at(u + w / 2 + 0.18, 0.2), h.y, h.y + 2.75, 0xe9e3d6);
  wall(b, s.at(u - w / 2, 0.23), s.at(u + w / 2, 0.23), h.y + 0.15, h.y + 2.5, door, w > 2 ? 1.2 : 1);
  bar(b, s, u - w / 2 - 0.7, u + w / 2 + 0.7, h.y + 2.8, h.y + 3.02, 0, 1.7, 0xd3ccbd);
  bar(b, s, u - w / 2 - 0.5, u + w / 2 + 0.5, h.low - 1, h.y + 0.15, 0, 1.3, CONC, 1, true, false);
}
// парадный вход с колоннами на два этажа и фронтоном
function portico(b, h, s, S, cw, c) {
  const k = Math.min(4, Math.floor(s.n / 2) * 2), u0 = s.L / 2 - (k / 2) * cw, u1 = s.L / 2 + (k / 2) * cw, H = h.y + Math.min(2, S.floors) * S.fh - 0.2, o = 2.3;
  bar(b, s, u0 - 0.6, u1 + 0.6, h.low - 1, h.y + 0.5, 0, o + 0.6, 0xcfc8b8, 1, true, false);
  bar(b, s, u0 - 0.9, u1 + 0.9, h.low - 1, h.y + 0.25, 0, o + 1.1, 0xc4bcab, 1, true, false);
  for (let q = 0; q <= k; q++) {
    const p = s.at(u0 + (q / k) * (u1 - u0), o - 0.1), f = (x, y, z) => [p[0] + x, y, p[1] + z];
    b.lathe(f, 9, [[0.44, h.y + 0.5], [0.44, h.y + 0.75], [0.33, h.y + 0.85], [0.28, H - 0.5], [0.42, H - 0.25], [0.42, H]], c);
  }
  bar(b, s, u0 - 0.7, u1 + 0.7, H, H + 0.85, 0, o + 0.35, c);
  bar(b, s, u0 - 0.9, u1 + 0.9, H + 0.85, H + 1.1, 0, o + 0.6, GOLD);
  const A = s.at(u0 - 0.9, o + 0.45), B = s.at(u1 + 0.9, o + 0.45), M = s.at((u0 + u1) / 2, o + 0.45), A2 = s.at(u0 - 0.9, 0), B2 = s.at(u1 + 0.9, 0), M2 = s.at((u0 + u1) / 2, 0), y = H + 1.1, t = 1.9;
  b.tri([A[0], y, A[1]], [B[0], y, B[1]], [M[0], y + t, M[1]], c, 0.95);
  b.quad([A2[0], y, A2[1]], [A[0], y, A[1]], [M[0], y + t, M[1]], [M2[0], y + t, M2[1]], 0x7d5344);
  b.quad([B[0], y, B[1]], [B2[0], y, B2[1]], [M2[0], y + t, M2[1]], [M[0], y + t, M[1]], 0x7d5344);
  wall(b, s.at((u0 + u1) / 2 - 1.3, 0.2), s.at((u0 + u1) / 2 + 1.3, 0.2), h.y + 0.5, h.y + 3.5, 0x5a3d28);
}
// витрины: настоящие ниши между столбами, дверь, навес
export function shopPlan(h, s) {
  const k = Math.max(1, Math.round(s.L / 7.5)), w = s.L / k;
  return Array.from({ length: k }, (_, i) => ({ u0: i * w, u1: (i + 1) * w, id: Math.floor(rnd(h.id * 3 + s.i, i) * 1000) }));
}
function shops(b, h, s, f) {
  const H = Math.min(4, h.sides.fh + 0.55), y = h.y;
  bar(b, s, -0.1, s.L + 0.1, y + H - 0.35, y + H, 0, 0.7, 0xdad4c7, 1, false);
  for (const p of shopPlan(h, s)) {
    const c = SHOPW[p.id % 6], w = p.u1 - p.u0;
    for (const u of [p.u0, p.u1 - 0.42]) bar(b, s, u, u + 0.42, h.low - 1, y + H - 0.35, 0, 0.62, f === GLASS ? DARK : 0xcfc7b6, 1, true, false);
    // подоконная стенка, стекло в глубине ниши, дверь
    bar(b, s, p.u0 + 0.42, p.u1 - 0.42, h.low - 1, y + 0.42, 0, 0.5, 0x8f887c, 1, false, false);
    const d = p.u0 + 0.42 + (p.id % 2 ? 0.2 : w - 2.3);
    b.facade(s.at(p.u0 + 0.42, 0.12), s.at(p.u1 - 0.42, 0.12), y + 0.42, y + H - 0.95, 0x46606c, 14, 1 + (p.id % 50), 1 + (p.id % 50) + Math.max(1, Math.round(w / 2.4)), 0, 1);
    bar(b, s, d, d + 1.25, y - 0.4, y + 2.55, 0.1, 0.3, DARK, 1, true, false);
    wall(b, s.at(d + 0.12, 0.32), s.at(d + 1.13, 0.32), y + 0.25, y + 2.4, 0x5f7c88, 1.2);
    bar(b, s, p.u0 + 0.2, p.u1 - 0.2, y + H - 0.98, y + H - 0.36, 0.5, 0.78, c); // место вывески
    if (p.id % 5 < 2) { const A = s.at(p.u0 + 0.3, 0.75), B = s.at(p.u1 - 0.3, 0.75), C = s.at(p.u1 - 0.3, 2.1), D = s.at(p.u0 + 0.3, 2.1), y1 = y + H - 1, y2 = y1 - 0.6; b.quad([D[0], y2, D[1]], [C[0], y2, C[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], c, 1.1); b.quad([A[0], y1, A[1]], [B[0], y1, B[1]], [C[0], y2, C[1]], [D[0], y2, D[1]], c, 0.6); }
  }
}
// ---------- частный дом ----------
function drawLite(b, h) {
  const f = family(h), F = FAM[f], S = sides(h), hex = F.wall[h.id % F.wall.length], y0 = h.low - 1.5, top = h.y + h.H, off = 1 + (h.id % 61);
  for (const s of S) {
    if (s.n) walls(b, h, s, S, y0, top, off), ornament(b, h, s, S, S.indexOf(s), top);
    else wall(b, s.a, s.q, y0, top, hex, 0.96);
    for (const g of s.segs) wall(b, (s.raw || s.at)(g.u0 - 0.3, 0.35 + g.o), (s.raw || s.at)(g.u1 + 0.3, 0.35 + g.o), top - 0.5, top + 0.8, F.trim);
  }
  if (f === CLASSIC && h.rect && Math.min(h.w, h.d) < 26 && Math.min(h.w, h.d) > 8) hip(b, frameOf(h), h.w / 2 + 0.7, h.d / 2 + 0.7, top + 0.6, 0x7d5344, 0.42);
  else roofFlat(b, h, top + 0.12, 0xa7a49c);
  if (f === STONE_ && h.H > 26 && h.rect) { const g = frameOf(h); b.box(g, -h.w * 0.36, h.w * 0.36, top, top + 3.8, -h.d * 0.35, h.d * 0.35, hex, 0xb4b1a8); }
}
// Частный дом: штукатурка, черепичная крыша, у парадной стены айвон с резными колоннами. Мелочи — в nearPrivate.
const FRAMES = [0xf4f1ea, 0x6b4a32, 0x3f6f8a, 0xf4f1ea, 0x4f7358, 0x5a3b28];
const pathOf = (h, S) => S.map((s, k) => { // окна и дверь стены: считаем одинаково для ближнего и дальнего вида
  const n = Math.min(6, Math.floor(s.L / 3.2)), two = h.H > 6, out = [];
  for (let c = 0; c < n; c++) {
    const u = ((c + 0.5) / n) * s.L, door = k === S.main && c === n >> 1;
    for (const y of two && !door ? [h.y + 1, h.y + 4.2] : [h.y + (door ? 0.17 : 1)]) out.push({ u, y, door, w: door ? 0.55 : 0.62, H: door ? 2.2 : 1.35, id: rnd(h.id * 5 + k, c * 7 + y) });
    if (two && door) out.push({ u, y: h.y + 4.2, door: false, w: 0.62, H: 1.35, id: 0.5 });
  }
  return out;
});
// навес накрывает дверь и оба соседних окна целиком, а в узком доме — только дверь
const porchOf = (h, s) => { const n = Math.min(6, Math.floor(s.L / 3.2)); if (!n) return null; const cw = s.L / n, d = n >> 1, wide = d > 0 && d < n - 1 && cw < 4.4; return { u: (d + 0.5) * cw, w: wide ? cw * 1.5 - 0.25 : Math.min(1.5, cw / 2 - 0.1), o: 1.6 }; };
function drawPrivate(b, h, lite) {
  const S = sides(h), hex = WALLS[h.id % 6], top = h.y + h.H, y0 = h.low - 1.5, roof = ROOFS[(h.id * 5) % 6], fr = FRAMES[(h.id * 7) % 6], holes = lite ? [] : pathOf(h, S);
  S.forEach((s, k) => {
    const { L } = s;
    b.sheet([[s.a[0], h.y, s.a[1]], [s.q[0], h.y, s.q[1]], [s.q[0], top, s.q[1]], [s.a[0], top, s.a[1]]], hex, PLASTER);
    wall(b, s.a, s.q, y0, h.y, 0x9b9285, 0.9);
    bar(b, s, -0.05, L + 0.05, y0, h.y + 0.45, 0, 0.1, 0x9b9285, 1, false, false);
    for (const { u, y, w, H, door } of holes[k] || []) {
      // откос тёмный — окно кажется утопленным в стену
      wall(b, s.at(u - w, 0.03), s.at(u + w, 0.03), y, y + H, door ? 0x5a3d2a : PANE, door ? 1.1 : 0.95);
      bar(b, s, u - w - 0.13, u + w + 0.13, y + H, y + H + 0.14, 0, 0.13, fr);
      if (!door) bar(b, s, u - w - 0.16, u + w + 0.16, y - 0.1, y, 0, 0.2, fr);
      for (const e of [-1, 1]) bar(b, s, u + e * (w + 0.065) - 0.065, u + e * (w + 0.065) + 0.065, y, y + H, 0, 0.09, fr, 1, true, false);
      if (!door) wall(b, s.at(u - 0.035, 0.07), s.at(u + 0.035, 0.07), y, y + H, fr);
    }
    const p = !lite && k === S.main && porchOf(h, s);
    if (p) {
      const { u, w, o } = p, A = s.at(u - w - 0.2, o + 0.25), B = s.at(u + w + 0.2, o + 0.25), C = s.at(u + w + 0.2, 0), D = s.at(u - w - 0.2, 0), y = h.y + 2.6, z = Math.min(top - 0.15, y + 0.62);
      b.sheet([[A[0], y, A[1]], [B[0], y, B[1]], [C[0], z, C[1]], [D[0], z, D[1]]], roof, TILES);
      b.quad([D[0], y - 0.02, D[1]], [C[0], y - 0.02, C[1]], [B[0], y - 0.02, B[1]], [A[0], y - 0.02, A[1]], 0x8a6a48, 0.8);
      b.tri([D[0], y, D[1]], [A[0], y, A[1]], [D[0], z, D[1]], fr, 0.85), b.tri([B[0], y, B[1]], [C[0], y, C[1]], [C[0], z, C[1]], fr, 0.85);
      bar(b, s, u - w - 0.1, u + w + 0.1, y - 0.24, y - 0.02, o - 0.06, o + 0.12, fr); // балка
      bar(b, s, u - w - 0.1, u + w + 0.1, y0, h.y + 0.15, 0, o + 0.15, CONC, 1, true, false);
    }
  });
  const g = frameOf(h);
  if (h.rect) {
    const X = h.w / 2 + 0.6, Z = h.d / 2 + 0.6, k = h.id % 3 ? 0.5 : 0.36;
    hip(b, g, X, Z, top - 0.05, roof, k);
    if (h.id % 2) { const t = top + Math.min(h.w, h.d) * 0.3 + 0.9; b.box(g, h.w * 0.18, h.w * 0.18 + 0.6, top, t, -h.d * 0.12, -h.d * 0.12 + 0.6, 0xa56a50, 0x4a4a4a); if (!lite) b.box(g, h.w * 0.18 - 0.08, h.w * 0.18 + 0.68, t, t + 0.12, -h.d * 0.12 - 0.08, -h.d * 0.12 + 0.68, CONC); }
  } else {
    roofFlat(b, h, top + 0.05, roof);
    S.forEach((s) => bar(b, s, -0.4, s.L + 0.4, top - 0.2, top + 0.12, 0, 0.45, roof, 0.9, false));
  }
}
// мелочи частного дома рядом с игроком: переплёты, ставни, колонны айвона, ступени, конёк, водостоки, фонарь
function* nearPrivate(b, h) {
  const S = sides(h), top = h.y + h.H, fr = FRAMES[(h.id * 7) % 6], roof = ROOFS[(h.id * 5) % 6], dark = fr === 0xf4f1ea ? [0x6b4a32, 0x3f6f8a, 0x4f7358][h.id % 3] : fr, holes = pathOf(h, S), shut = rnd(h.id, 71) < 0.55, g = frameOf(h);
  const pole = (p, y, q, rad, n, c) => { // круглый брус между двумя точками
    const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], L = Math.hypot(...d), a = d.map((v) => v / L), e = Math.abs(a[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], u = [a[1] * e[2] - a[2] * e[1], a[2] * e[0] - a[0] * e[2], a[0] * e[1] - a[1] * e[0]], l = Math.hypot(...u), m = u.map((v) => v / l), w = [a[1] * m[2] - a[2] * m[1], a[2] * m[0] - a[0] * m[2], a[0] * m[1] - a[1] * m[0]];
    b.lathe((X, Y, Z) => [0, 1, 2].map((i) => p[i] + a[i] * Y + m[i] * X * -1 + w[i] * Z), n, [[rad, y], [rad, L]], c);
  };
  for (let k = 0; k < S.length; k++) {
    const s = S[k], { L } = s, p = k === S.main && porchOf(h, s);
    yield;
    for (const { u, y, w, H, door, id } of holes[k]) {
      if (door) {
        // филёнки, стекло над дверью, ручка, коврик
        for (const e of [-1, 1]) for (const [lo, hi] of [[0.12, 0.85], [0.98, 1.62]]) bar(b, s, u + e * 0.27 - 0.19, u + e * 0.27 + 0.19, y + lo, y + hi, 0.03, 0.055, 0x74503a, 1.05);
        wall(b, s.at(u - w + 0.08, 0.045), s.at(u + w - 0.08, 0.045), y + 1.74, y + H - 0.08, PANE, 1.25);
        bar(b, s, u + 0.02, u + 0.06, y + 0.92, y + 1.08, 0.05, 0.12, GOLD);
        continue;
      }
      for (const [x0, x1] of [[-w, -0.035], [0.035, w]]) { // створки
        for (const [lo, hi] of [[0, 0.06], [H * 0.68, H * 0.68 + 0.05], [H - 0.06, H]]) bar(b, s, u + x0, u + x1, y + lo, y + hi, 0.03, 0.08, fr, 1, false);
        for (const x of [x0, x1 - 0.05]) bar(b, s, u + x, u + x + 0.05, y, y + H, 0.03, 0.08, fr, 1, true, false);
      }
      if (shut && L / holes[k].length > 2.6) for (const e of [-1, 1]) { // ставни с планками
        const c = u + e * (w + 0.13 + 0.31);
        bar(b, s, c - 0.29, c + 0.29, y - 0.03, y + H + 0.03, 0.02, 0.06, dark, 0.92);
        for (let q = 0; q < 8; q++) bar(b, s, c - 0.22, c + 0.22, y + 0.08 + (q * (H - 0.16)) / 8, y + 0.08 + ((q + 0.55) * (H - 0.16)) / 8, 0.06, 0.085, dark, 1.12, false);
      } else if (id < 0.16 && !(p && Math.abs(u + w + 0.7 - p.u) < p.w + 0.6)) { const x = u + w + 0.3; bar(b, s, x, x + 0.78, y + 0.2, y + 0.74, 0.08, 0.4, 0xe9ebea); wall(b, s.at(x + 0.12, 0.41), s.at(x + 0.6, 0.41), y + 0.25, y + 0.69, 0x8b9296); }
    }
    // пояс под карнизом и водосток
    bar(b, s, -0.02, L + 0.02, top - 0.36, top - 0.22, 0, 0.07, fr, 0.98, false);
    if (h.rect) {
      const a = s.at(-0.62, 0.64), z = s.at(L + 0.62, 0.64), y = top - 0.09;
      pole([a[0], y, a[1]], 0, [z[0], y, z[1]], 0.075, 6, 0x8f979b);
      const c = s.at(0.08, 0.12), e = s.at(0.08, 0.62);
      pole([e[0], y, e[1]], 0, [c[0], y - 0.55, c[1]], 0.05, 6, 0x8f979b), pole([c[0], y - 0.55, c[1]], 0, [c[0], h.y + 0.2, c[1]], 0.05, 6, 0x8f979b);
    }
    if (p) {
      yield;
      const { u, w, o } = p, n = w > 2 ? 6 : 2, base = h.y + 0.15, y = h.y + 2.36;
      for (let q = 0; q < n; q++) { // резные колонны: груша внизу, тонкий ствол, капитель
        const c = s.at(u - w + (q / (n - 1)) * 2 * w, o + 0.02), f = (X, Y, Z) => [c[0] + X, base + Y, c[1] + Z], H = y - base;
        b.lathe(f, 8, [[0.13, 0], [0.13, 0.1], [0.08, 0.16], [0.125, 0.34], [0.115, 0.48], [0.065, 0.62], [0.075, 0.7], [0.055, H - 0.42], [0.07, H - 0.36], [0.06, H - 0.3], [0.13, H - 0.08], [0.13, H]], dark);
      }
      if (w > 2) for (const e of [-1, 1]) { // перила по бокам от прохода
        const x0 = e < 0 ? u - w : u + w / 5, x1 = e < 0 ? u - w / 5 : u + w;
        for (const q of [0.12, 0.86]) bar(b, s, x0, x1, base + q, base + q + 0.06, o - 0.01, o + 0.05, dark);
        for (let x = x0 + 0.12; x < x1; x += 0.17) bar(b, s, x, x + 0.045, base + 0.18, base + 0.86, o, o + 0.04, dark, 1.05, true, false);
      }
      for (let q = 0; q < 2; q++) bar(b, s, u - 0.85, u + 0.85, h.low - 0.6, h.y + 0.15 - 0.15 * (q + 1) + 0.02, o + 0.15 + q * 0.3, o + 0.45 + q * 0.3, CONC, 1.04, true, false);
      bar(b, s, u + 0.72, u + 0.86, base + 1.85, base + 2.1, 0.02, 0.16, 0xffe9b8, 1.1); // фонарь у двери
    }
  }
  if (h.rect) {
    // конёк и рёбра крыши накрыты полукруглой черепицей
    const X = h.w / 2 + 0.6, Z = h.d / 2 + 0.6, k = h.id % 3 ? 0.5 : 0.36, y = top - 0.05, t = Math.min(X, Z) * k, long = X > Z, r = long ? X - Z * 0.92 : Z - X * 0.92, P = long ? g(-r, y + t, 0) : g(0, y + t, r), Q = long ? g(r, y + t, 0) : g(0, y + t, -r);
    yield;
    pole(P, 0, Q, 0.1, 6, roof);
    for (const [c, e] of long ? [[P, g(-X, y, Z)], [P, g(-X, y, -Z)], [Q, g(X, y, Z)], [Q, g(X, y, -Z)]] : [[P, g(-X, y, Z)], [P, g(X, y, Z)], [Q, g(X, y, -Z)], [Q, g(-X, y, -Z)]]) pole(c, 0, e, 0.085, 6, roof);
    if (rnd(h.id, 73) < 0.4) { const c = g(-h.w * 0.2, top + t * 0.45, h.d * 0.2); b.lathe((x, q, z) => [c[0] + x, c[1] + 0.55 + q * 0.9 + z * 0.35, c[2] + z], 10, [[0.42, 0.12], [0.28, 0.02], [0, 0]], 0xdfe2e3); }
  }
}

// ---------- подробности рядом с игроком ----------
export const SIGNS = ['ДОРУХОНА', 'МАҒОЗА', 'НОНВОЙХОНА', 'ЧОЙХОНА', 'ОШХОНА', 'САРТАРОШХОНА', 'ҚАҲВАХОНА', 'ЛИБОС', 'ТЕЛЕФОН', 'МЕВА ВА САБЗАВОТ', 'КИТОБХОНА', 'ГУЛҲО', 'БОНК', 'ШИРИНИҲО', 'ТАЪМИРИ ТЕЛЕФОН', 'ХУШ ОМАДЕД!'];
// окно в ячейке: [слева, снизу, справа, сверху] в долях — те же числа, что в шейдере
export const WIN = [[0.2, 0.3, 0.8, 0.82], [0.24, 0.14, 0.76, 0.86], [0.04, 0.06, 0.96, 0.94], [0.3, 0.2, 0.7, 0.86], [0.03, 0.34, 0.97, 0.88], [0.24, 0.3, 0.76, 0.82]];
// генератор: отдаёт управление после каждого ряда окон, чтобы большой дом не строился целиком в одном кадре
export function* drawNear(b, h, signs) {
  if (isLow(h)) return yield* nearPrivate(b, h);
  const f = family(h), F = FAM[f], S = sides(h), [x0, v0, x1, v1] = WIN[f], c = F.trim, max = Math.min(S.floors, 9);
  for (let k = 0; k < S.length; k++) {
    const s = S[k], { n, L } = s;
    if (!n) continue;
    const cw = L / n;
    if (f !== GLASS && f !== OFFICE) for (let q = s.shop || f === SOVIET ? 1 : 0; q < max; q++) {
      yield;
      for (let u = 0; u < n; u++) {
        const y = h.y + q * S.fh, a = (u + x0) * cw, e = (u + x1) * cw, lo = y + v0 * S.fh, hi = y + v1 * S.fh, r = rnd(h.id * 7 + k, u * 31 + q);
        // подоконник с отливом, наличник сверху и по бокам
        bar(b, s, a - 0.1, e + 0.1, lo - 0.09, lo, 0, 0.2, c);
        bar(b, s, a - 0.12, e + 0.12, hi, hi + (f === CLASSIC ? 0.24 : 0.12), 0, f === CLASSIC ? 0.28 : 0.13, c);
        if (q < 6) { bar(b, s, a - 0.1, a, lo, hi, 0, 0.12, c, 1, true, false); bar(b, s, e, e + 0.1, lo, hi, 0, 0.12, c, 1, true, false); }
        if (f === CLASSIC && q === 1) bar(b, s, (a + e) / 2 - 0.12, (a + e) / 2 + 0.12, hi, hi + 0.45, 0, 0.34, c);
        // кондиционеры и тарелки — не на каждом окне
        if ((f === SOVIET || f === BRICK) && r < 0.2 && q < 7) { const x = e + 0.16 + 0.75 < (u + 1) * cw ? e + 0.14 : a - 0.92; bar(b, s, x, x + 0.78, lo + 0.05, lo + 0.6, 0.08, 0.42, 0xe9ebea); wall(b, s.at(x + 0.12, 0.43), s.at(x + 0.6, 0.43), lo + 0.1, lo + 0.55, 0x8b9296); }
        else if (f === SOVIET && r > 0.93) { const p = s.at(e + 0.3, 0.45), g = (X, Y, Z) => [p[0] + s.ux * X + s.nx * Y, lo + 0.5 + Z, p[1] + s.uz * X + s.nz * Y]; b.lathe((X, Y, Z) => g(X, Y, Z), 9, [[0.42, 0.12], [0.28, 0.02], [0, 0]], 0xdfe2e3); }
      }
    }
    yield;
    if (f === CLASSIC || f === STONE_) for (let u = 0.4; u < L; u += 0.8) bar(b, s, u, u + 0.34, h.y + h.H - 0.98, h.y + h.H - 0.75, 0, 0.42, c); // сухарики под карнизом
    // водосточные трубы по углам
    if (f === SOVIET || f === BRICK || f === CLASSIC) bar(b, s, 0.12, 0.26, h.y + 0.3, h.y + h.H - 0.4, 0.02, 0.17, 0x8f979b, 1, true, false);
    if (s.shop) for (const p of shopPlan(h, s)) {
      const H = Math.min(4, S.fh + 0.55), w = Math.min(p.u1 - p.u0 - 0.6, 6.4), m = (p.u0 + p.u1) / 2, y = h.y + H - 0.98;
      signs.push({ a: s.at(m - w / 2, 0.8), q: s.at(m + w / 2, 0.8), lo: y + 0.02, hi: y + 0.6, id: p.id % SIGNS.length, n: [s.nx, s.nz] });
    }
  }
}
// все вывески — одна картинка
let atlas = null;
export function signMaterial() {
  if (atlas) return atlas;
  const c = document.createElement('canvas'), g = c.getContext('2d');
  c.width = 1024;
  c.height = 1024;
  SIGNS.forEach((t, i) => {
    const y = i * 64, col = ['#157a4c', '#a92e24', '#20558f', '#b9780f', '#5c2f74', '#116c72'][i % 6];
    g.fillStyle = col;
    g.fillRect(0, y, 1024, 64);
    g.fillStyle = '#ffffff';
    g.font = '800 46px "NR", "Arial Black", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(t, 512, y + 35, 960);
  });
  const x = new THREE.CanvasTexture(c);
  x.colorSpace = THREE.SRGBColorSpace;
  x.anisotropy = 4;
  return (atlas = new THREE.MeshLambertMaterial({ map: x, emissive: 0xffffff, emissiveMap: x, emissiveIntensity: 0.18 }));
}
export function signMesh(list) {
  const p = [], u = [], n = [], G = new THREE.BufferGeometry();
  for (const s of list) {
    const v1 = 1 - s.id / 16, v0 = v1 - 1 / 16, W = Math.min(1, Math.hypot(s.q[0] - s.a[0], s.q[1] - s.a[1]) / 6.4) / 2, A = [s.a[0], s.lo, s.a[1]], B = [s.q[0], s.lo, s.q[1]], C = [s.q[0], s.hi, s.q[1]], D = [s.a[0], s.hi, s.a[1]];
    void W;
    p.push(...A, ...B, ...C, ...A, ...C, ...D);
    u.push(0, v0, 1, v0, 1, v1, 0, v0, 1, v1, 0, v1);
    for (let k = 0; k < 6; k++) n.push(s.n[0], 0, s.n[1]);
  }
  G.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  G.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2));
  G.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
  const m = new THREE.Mesh(G, signMaterial());
  m.matrixAutoUpdate = false;
  return m;
}
