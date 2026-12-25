// Лепит персонажа: форма задана формулами (поле расстояний), отсюда же сетка, нормали, тени в складках и привязка к костям.
// Результат — public/js/person-data.js, его и берёт игра. Запуск: npm run bake:person (после правок формы), потом npm run build.
import fs from 'node:fs';
import { MeshoptSimplifier as MS } from 'meshoptimizer';

// ---------- скелет: имя, родитель, сустав. Лицо смотрит на +z, левая сторона +x, руки чуть отведены ----------
export const BONES = [
  ['hips', -1, 0, 0.94, 0], ['spine', 0, 0, 1.08, 0], ['chest', 1, 0, 1.26, 0], ['neck', 2, 0, 1.485, -0.018], ['head', 3, 0, 1.57, -0.012],
  ['armL', 2, 0.172, 1.432, -0.012], ['foreL', 5, 0.258, 1.162, -0.016], ['handL', 6, 0.331, 0.92, 0.006],
  ['armR', 2, -0.172, 1.432, -0.012], ['foreR', 8, -0.258, 1.162, -0.016], ['handR', 9, -0.331, 0.92, 0.006],
  ['legL', 0, 0.09, 0.91, 0], ['shinL', 11, 0.1, 0.49, 0.008], ['footL', 12, 0.105, 0.085, -0.02], ['toeL', 13, 0.113, 0.03, 0.105],
  ['legR', 0, -0.09, 0.91, 0], ['shinR', 15, -0.1, 0.49, 0.008], ['footR', 16, -0.105, 0.085, -0.02], ['toeR', 17, -0.113, 0.03, 0.105],
];
const J = Object.fromEntries(BONES.map(([n, , x, y, z], i) => [n, { i, p: [x, y, z] }]));

// ---------- кирпичики ----------
const { min, max, abs, hypot, sin, cos, sqrt, exp } = Math;
const clamp = (v, a, b) => min(b, max(a, v)), mix = (a, b, t) => a + (b - a) * t, ss = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * 0.25; }, smax = (a, b, k) => -smin(-a, -b, k);
const ell = (x, y, z, a, b, c) => { const k0 = hypot(x / a, y / b, z / c), k1 = hypot(x / (a * a), y / (b * b), z / (c * c)); return k1 < 1e-9 ? -min(a, b, c) : (k0 * (k0 - 1)) / k1; };
// сужающаяся капсула от a до b
const cap = (x, y, z, a, b, r1, r2) => { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], t = clamp(((x - a[0]) * dx + (y - a[1]) * dy + (z - a[2]) * dz) / (dx * dx + dy * dy + dz * dz), 0, 1); return hypot(x - a[0] - dx * t, y - a[1] - dy * t, z - a[2] - dz * t) - mix(r1, r2, t); };
// тело вращения с овальным сечением: таблица [y, полуширина, полуглубина, сдвиг вперёд, угловатость]
const curve = (T, y, k) => { let i = 0; while (i < T.length - 2 && y > T[i + 1][0]) i++; const a = T[max(0, i - 1)], b = T[i], c = T[i + 1], d = T[min(T.length - 1, i + 2)], h = c[0] - b[0], t = clamp((y - b[0]) / h, 0, 1), m0 = i ? ((c[k] - a[k]) / (c[0] - a[0])) * h : c[k] - b[k], m1 = d !== c ? ((d[k] - b[k]) / (d[0] - b[0])) * h : c[k] - b[k], t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * b[k] + (t3 - 2 * t2 + t) * m0 + (3 * t2 - 2 * t3) * c[k] + (t3 - t2) * m1; };
const loft = (T, x, y, z, grow = 0) => { const rx = curve(T, y, 1) + grow, rz = curve(T, y, 2) + grow, X = abs(x) / rx, Z = abs(z - curve(T, y, 3)) / rz, q = 2.35, k = (X ** q + Z ** q) ** (1 / q); return max((k - 1) * min(rx, rz), T[0][0] - y, y - T[T.length - 1][0]); };
const noise = (x, y, z) => sin(x * 1.7 + sin(y * 1.3 + z)) * sin(y * 1.1 + sin(z * 1.9 + x * 0.7)) * sin(z * 1.5 + sin(x * 1.2 + y * 0.8));
const box = (x, y, z, a, b, c, r) => { const X = abs(x) - a + r, Y = abs(y) - b + r, Z = abs(z) - c + r; return hypot(max(X, 0), max(Y, 0), max(Z, 0)) + min(max(X, Y, Z), 0) - r; };

// ---------- голова ----------
function face(x0, y, z) {
  const x = abs(x0);
  let d = ell(x, y - 1.703, z + 0.012, 0.0755, 0.088, 0.096);
  d = smin(d, ell(x, y - 1.638, z - 0.02, 0.0575, 0.078, 0.066), 0.035);
  d = smin(d, cap(x, y, z, [0.049, 1.612, 0.004], [0.015, 1.571, 0.062], 0.0155, 0.015), 0.03); // челюсть
  d = smin(d, ell(x, y - 1.571, z - 0.069, 0.019, 0.0145, 0.0165), 0.022); // подбородок
  d = smin(d, ell(x - 0.041, y - 1.648, z - 0.05, 0.022, 0.018, 0.021), 0.026); // скулы
  d = smin(d, ell(x - 0.034, y - 1.615, z - 0.041, 0.023, 0.026, 0.024), 0.03); // щёки
  d = smin(d, cap(x, y, z, [0.012, 1.6865, 0.0785], [0.048, 1.688, 0.058], 0.0085, 0.0075), 0.02); // надбровье
  d = smax(d, -ell(x - 0.031, y - 1.6685, z - 0.096, 0.019, 0.0125, 0.0185), 0.016); // глазницы
  d = smin(d, cap(x, y, z, [0, 1.683, 0.0795], [0, 1.644, 0.1035], 0.0062, 0.0092), 0.0105); // нос
  d = smin(d, ell(x - 0.0115, y - 1.639, z - 0.0925, 0.0068, 0.0062, 0.0098), 0.007);
  d = smax(d, -ell(x - 0.0062, y - 1.6325, z - 0.0985, 0.0032, 0.003, 0.0046), 0.003);
  d = smin(d, ell(x, y - 1.606, z - 0.068, 0.027, 0.02, 0.0215), 0.014); // губы
  d = smin(d, cap(x, y, z, [0.004, 1.6125, 0.0885], [0.0225, 1.6075, 0.0765], 0.0043, 0.0022), 0.005);
  d = smin(d, cap(x, y, z, [0, 1.6015, 0.0875], [0.018, 1.6045, 0.0785], 0.0052, 0.0026), 0.005);
  d = smax(d, -cap(x, y, z, [0, 1.6072, 0.0965], [0.0225, 1.6068, 0.083], 0.0016, 0.0012), 0.0035);
  // веки: купол над глазом со щелью
  let lid = hypot(x - 0.031, y - 1.668, z - 0.0685) - 0.0147;
  lid = smax(lid, -ell(x - 0.0312, y - 1.6675 - (x - 0.031) * 0.08, z - 0.088, 0.0138, 0.0046, 0.016), 0.002);
  d = smin(d, lid, 0.005);
  d = smax(d, -(hypot(x - 0.031, y - 1.668, z - 0.0685) - 0.0122), 0.001);
  // уши
  const ez = z + 0.014 + (y - 1.655) * 0.2, ex = x - 0.0785 - max(0, -ez) * 0.2;
  let ear = ell(ex, y - 1.656, ez, 0.0075, 0.031, 0.0185);
  ear = smax(ear, -ell(ex - 0.0075, y - 1.659, ez - 0.002, 0.0062, 0.021, 0.0115), 0.004);
  ear = smin(ear, ell(ex, y - 1.632, ez - 0.004, 0.006, 0.0085, 0.008), 0.006);
  d = smin(d, ear, 0.007);
  // шея с кадыком и мышцами
  let n = cap(x, y, z, [0, 1.45, -0.026], [0, 1.6, -0.022], 0.06, 0.053);
  n = smin(n, cap(x, y, z, [0.022, 1.475, 0.026], [0.054, 1.6, -0.018], 0.0095, 0.012), 0.022);
  n = smin(n, ell(x, y - 1.527, z - 0.03, 0.009, 0.013, 0.009), 0.014);
  return smin(d, n, 0.024);
}
const eye = (x, y, z) => hypot(abs(x) - 0.031, y - 1.668, z - 0.0685) - 0.0125;
// граница волос на высоте y: спереди лоб, у ушей виски, сзади затылок
const hairline = (x, z) => { const f = 1.738 - 0.014 * ss(0.02, 0.055, abs(x)), t = mix(1.672, f, ss(0.026, 0.05, z)); return mix(mix(1.598, 1.69, ss(-0.042, -0.024, z)), t, ss(-0.004, 0.006, z)); };
function hair(x, y, z) {
  const up = ss(1.69, 1.775, y), front = ss(-0.02, 0.07, z), lay = noise(x * 95 + 3, y * 30, z * 34 - x * 40);
  let d = ell(x, y - 1.708, z + 0.013, 0.08, 0.094, 0.1005) - up * (0.0065 + 0.004 * front) - lay * (0.0012 + up * 0.003);
  d = smin(d, cap(x, y, z, [0.045, 1.768, 0.046], [-0.04, 1.777, 0.052], 0.012, 0.0145) - lay * 0.003, 0.03); // чёлка набок
  return smax(d, (hairline(x, z) - y) * 0.85 + noise(x * 160, 0, z * 160) * 0.0012, 0.0055);
}

// ---------- одежда ----------
const TORSO = [[0.86, 0.179, 0.131, -0.004], [0.915, 0.18, 0.133, -0.004], [0.935, 0.187, 0.14, -0.003], [1.04, 0.172, 0.126, 0.002], [1.18, 0.17, 0.124, 0.004], [1.3, 0.176, 0.131, 0.004], [1.38, 0.172, 0.124, 0], [1.435, 0.142, 0.103, -0.008], [1.475, 0.096, 0.082, -0.015], [1.515, 0.074, 0.076, -0.018], [1.55, 0.071, 0.073, -0.02]];
const A0 = J.armL.p, A1 = J.foreL.p, A2 = J.handL.p;
const along = (p, a, b) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; return ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1] + (p[2] - a[2]) * d[2]) / hypot(...d); };
const wedge = (x, y) => abs(x) * 0.93 - max(0, y - 1.355) * 0.33 - 0.0025; // вырез: молния расстёгнута до груди
function jacket(x0, y, z) {
  const x = abs(x0), p = [x, y, z];
  let t = loft(TORSO, x, y, z);
  t = smin(t, cap(x, y, z, [0.05, 1.462, -0.018], [0.163, 1.424, -0.012], 0.05, 0.053), 0.045); // плечи
  t = smin(t, ell(x - 0.07, y - 1.31, z - 0.075, 0.075, 0.07, 0.052), 0.05); // грудь
  t = smin(t, ell(x - 0.085, y - 1.33, z + 0.085, 0.07, 0.09, 0.045), 0.05); // лопатки
  let s = min(cap(x, y, z, A0, A1, 0.056, 0.049), cap(x, y, z, A1, A2, 0.05, 0.043));
  const u = along(p, A0, A1), v = along(p, A1, A2), L1 = 0.2835, L2 = 0.2537;
  // складки: у локтя, над манжетой, у подмышки, над поясом
  const w = noise(x0 * 14 + 7, y * 11, z * 14) * 1.4;
  const fold = (q, f, a) => a * (1 - abs(sin(q * f + w))) ** 1.6;
  s += -fold(u + z * 0.7, 88, 0.0062) * exp(-(((u - L1 + 0.012) / 0.05) ** 2)) - fold(v - z * 0.5, 100, 0.0058) * exp(-(((v - L2 + 0.065) / 0.045) ** 2)) - fold(u - z * 0.9, 55, 0.0036) * exp(-(((u - 0.09) / 0.07) ** 2));
  s = smax(s, v - L2 + 0.028, 0.008);
  const cuff = max(cap(x, y, z, A1, A2, 0.05, 0.0365) - 0.0012 * sin(Math.atan2(z - A2[2], x - A2[0]) * 26), v - L2 - 0.008, L2 - 0.045 - v);
  s = smin(s, cuff, 0.006);
  t = smin(t, s, 0.03);
  t -= fold(y * 1.25 + x0 * 0.55 + z * 0.3, 62, 0.0058) * exp(-(((y - 0.97) / 0.055) ** 2)) + fold(y * 0.8 - x * 1.1, 60, 0.0042) * exp(-((hypot(x - 0.13, y - 1.29) / 0.075) ** 2)) + 0.0022 * noise(x0 * 22, y * 16, z * 22);
  if (y < 0.925) t += 0.0011 * (1 + sin(Math.atan2(x0, z) * 90)) * ss(0.927, 0.92, y);
  t = smax(t, 0.866 - y, 0.004);
  // воротник: стойка, отвёрнутая наружу
  const col = abs(loft([[1.44, 0.084, 0.082, -0.016], [1.5, 0.078, 0.079, -0.018], [1.56, 0.088, 0.09, -0.022], [1.6, 0.098, 0.1, -0.026]], x, y, z)) - 0.0062;
  t = smin(t, smax(smax(col, 1.45 - y, 0.006), y - 1.552 + max(0, z) * 0.25, 0.007), 0.008);
  t = smax(t, -loft([[1.3, 0.09, 0.07, -0.016], [1.44, 0.074, 0.073, -0.016], [1.5, 0.071, 0.072, -0.018], [1.62, 0.09, 0.09, -0.024]], x, y, z), 0.004);
  if (z > 0) t = smax(t, -max(wedge(x0, y), 1.355 - y) , 0.006);
  if (z > 0 && y < 1.36) t += 0.003 * exp(-((x0 / 0.0035) ** 2)); // молния
  return t;
}
const tee = (x, y, z) => { let d = loft(TORSO, x, y, z, -0.0085); d = smin(d, ell(abs(x) - 0.06, y - 1.31, z - 0.069, 0.07, 0.07, 0.05), 0.05); d = smax(d, y - 1.478 + z * 0.24, 0.006); return smax(d, 1.24 - y, 0.004); };
function jeans(x0, y, z) {
  const x = abs(x0), H = [0.087, 0.885, -0.004], K = [0.1, 0.49, 0.01], F = [0.105, 0.07, -0.014];
  let d = loft([[0.8, 0.125, 0.07, 0], [0.88, 0.158, 0.108, -0.002], [0.95, 0.154, 0.108, 0], [1.02, 0.15, 0.106, 0]], x, y, z);
  d = smin(d, ell(x - 0.072, y - 0.885, z + 0.056, 0.074, 0.08, 0.062), 0.04);
  const w = noise(x0 * 13 + 2, y * 9, z * 13) * 1.5, f = (q, k, a) => a * (1 - abs(sin(q * k + w))) ** 1.6;
  let l = min(cap(x, y, z, H, K, 0.083, 0.0625), cap(x, y, z, K, F, 0.0625, 0.0515));
  l = smin(l, ell(x - 0.1, y - 0.36, z + 0.02, 0.05, 0.12, 0.05), 0.03); // икра
  l -= f(y + z * 0.6, 74, 0.0068) * exp(-(((y - 0.15) / 0.06) ** 2)) + f(y - z * 0.55, 66, 0.005) * exp(-(((y - 0.48) / 0.07) ** 2)) + f(y - x * 0.9 + z * 0.3, 52, 0.0045) * exp(-(((y - 0.79) / 0.07) ** 2));
  l = smax(l, 0.078 + (z + 0.014) * 0.22 - y, 0.006);
  l = smax(l, 0.003 - x, 0.01);
  d = smin(d, l, 0.05) - 0.0018 * noise(x0 * 25, y * 18, z * 25);
  return max(d, 0.05 - y);
}
// ---------- обувь ----------
const shoeAt = (x, z) => { const a = 0.1, X = x - 0.105, Z = z + 0.02; return [X * cos(a) - Z * sin(a), X * sin(a) + Z * cos(a)]; };
const foot2 = (u, w, g) => smin(smin(smin(hypot(u + 0.001, w + 0.036) - 0.0345 - g, hypot(u, w - 0.035) - 0.033 - g, 0.04), hypot(u - 0.004, w - 0.105) - 0.045 - g, 0.07), hypot(u + 0.004, w - 0.158) - 0.036 - g, 0.04);
function shoe(x0, y, z) {
  const [u, w] = shoeAt(abs(x0), z);
  let d = ell(u, y - 0.052, w + 0.03, 0.036, 0.058, 0.046);
  d = smin(d, cap(u, y, w, [0, 0.075, 0.0], [0.003, 0.04, 0.125], 0.0385, 0.036), 0.03);
  d = smin(d, ell(u, y - 0.032, w - 0.145, 0.041, 0.034, 0.048), 0.025);
  d = smax(d, foot2(u, w, 0.001), 0.012);
  // язычок и шнурки
  d = smin(d, cap(u, y, w, [0, 0.098, 0.042], [0, 0.076, 0.085], 0.013, 0.013), 0.008);
  for (let k = 0; k < 4; k++) { const t = k / 3; d = smin(d, cap(abs(u), y, w, [0, mix(0.116, 0.083, t), mix(0.044, 0.103, t)], [0.021, mix(0.104, 0.074, t), mix(0.04, 0.098, t)], 0.0034, 0.003), 0.002); }
  return smax(d, 0.018 - y, 0.003);
}
const sole = (x0, y, z) => { const [u, w] = shoeAt(abs(x0), z), a = foot2(u, w, 0.0035) + 0.005, up = 0.029 + 0.008 * ss(0.1, 0.18, w), b = abs(y - up / 2) - up / 2 + 0.005; return hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - 0.005 - (y < 0.024 && y > 0.008 ? 0.0008 * sin(w * 420) : 0); };
// ---------- кисть: расслабленная, пальцы чуть согнуты к бедру ----------
const HD = (() => { const d = [A2[0] - A1[0], A2[1] - A1[1], A2[2] - A1[2]], L = hypot(...d); return d.map((v) => v / L); })();
const HN = [-HD[1] * -1, HD[0] * -1, 0].map((v) => v); // к телу
{ const L = hypot(...HN); HN.forEach((v, i) => (HN[i] = v / L)); if (HN[0] > 0) HN.forEach((v, i) => (HN[i] = -v)); }
const hp = (a, n, f) => [A2[0] + HD[0] * a + HN[0] * n, A2[1] + HD[1] * a + HN[1] * n, A2[2] + HD[2] * a + f];
const FING = [[0.083, 0.0285, 0.071, 0.0086, 0.3], [0.088, 0.0095, 0.08, 0.0088, 0.36], [0.084, -0.0095, 0.074, 0.0084, 0.42], [0.076, -0.027, 0.058, 0.0074, 0.5]].map(([a, f, L, r, c]) => {
  const P = [hp(a, 0, f)]; let A = a, N = 0, g = c * 0.6;
  for (const k of [0.46, 0.3, 0.24]) { A += cos(g) * L * k; N += sin(g) * L * k; P.push(hp(A, N, f * (1 + (A - a) * 0.6))); g += c; }
  return { base: hp(0.012, 0.002, f * 0.55), P, r };
});
const TH = [hp(0.016, 0.004, 0.016), hp(0.046, 0.014, 0.036), hp(0.076, 0.021, 0.043), hp(0.1, 0.026, 0.042)];
function hand(x0, y, z) {
  const x = abs(x0);
  if (y > 0.99 || x < 0.2) return 0.05;
  let d = cap(x, y, z, hp(-0.05, 0, 0), hp(0.02, 0, 0), 0.0265, 0.026), f = 1;
  for (const { base, P, r } of FING) { d = smin(d, cap(x, y, z, base, P[0], 0.0135, r + 0.0022), 0.012); let q = 1; for (let k = 0; k < 3; k++) q = smin(q, cap(x, y, z, P[k], P[k + 1], r - k * 0.0007, r - 0.0007 - k * 0.0007), 0.002); f = min(f, q); }
  d = smin(d, f, 0.006);
  let t = smin(cap(x, y, z, TH[0], TH[1], 0.0155, 0.0115), cap(x, y, z, TH[1], TH[2], 0.0112, 0.0098), 0.006);
  t = min(t, cap(x, y, z, TH[2], TH[3], 0.0098, 0.008));
  return smin(d, t, 0.009);
}

// ---------- части: номер материала, поле, коробка, шаг сетки, сколько треугольников оставить вблизи и вдали ----------
const PARTS = [
  { id: 'skin', m: 0, f: face, b: [-0.1, 1.455, -0.13, 0.1, 1.8, 0.13], h: 0.0028, n: 5200, far: 620, part: 'head' },
  { id: 'eyes', m: 1, f: (x, y, z) => max(eye(x, y, z), 0.072 - z), b: [-0.05, 1.65, 0.066, 0.05, 1.69, 0.09], h: 0.002, n: 240, far: 60, part: 'head' },
  { id: 'hair', m: 2, f: hair, b: [-0.11, 1.58, -0.14, 0.11, 1.84, 0.13], h: 0.0036, n: 2300, far: 330, part: 'head' },
  { id: 'jacket', m: 3, f: jacket, b: [-0.41, 0.87, -0.19, 0.41, 1.58, 0.19], h: 0.0062, n: 6200, far: 900, part: 'top' },
  { id: 'tee', m: 4, f: tee, b: [-0.12, 1.23, 0.0, 0.12, 1.51, 0.17], h: 0.007, n: 260, far: 60, part: 'top' },
  { id: 'jeans', m: 5, f: jeans, b: [-0.2, 0.03, -0.17, 0.2, 1.03, 0.17], h: 0.0072, n: 3600, far: 560, part: 'legs' },
  { id: 'shoe', m: 6, f: shoe, b: [-0.2, 0.0, -0.13, 0.2, 0.14, 0.2], h: 0.0036, n: 1900, far: 240, part: 'foot' },
  { id: 'sole', m: 7, f: sole, b: [-0.2, -0.01, -0.13, 0.2, 0.05, 0.2], h: 0.0036, n: 760, far: 160, part: 'foot' },
  { id: 'hands', m: 0, f: hand, b: [-0.44, 0.7, -0.08, 0.44, 0.97, 0.1], h: 0.0032, n: 2600, far: 260, part: 'hand' },
];
const all = (x, y, z) => { let d = 1; for (const p of PARTS) { const b = p.b, o = max(b[0] - x, x - b[3], b[1] - y, y - b[4], b[2] - z, z - b[5]); if (o > min(d, 0.12)) continue; d = min(d, o > 0.02 ? max(o, p.f(x, y, z)) : p.f(x, y, z)); } return d; };

// поверхность по полю: в каждой ячейке со сменой знака — одна вершина (surface nets)
function mesh(p) {
  const [x0, y0, z0, x1, y1, z1] = p.b, h = p.h, X = Math.ceil((x1 - x0) / h) + 1, Y = Math.ceil((y1 - y0) / h) + 1, Z = Math.ceil((z1 - z0) / h) + 1, F = new Float32Array(X * Y * Z), at = (i, j, k) => i + X * (j + Y * k);
  for (let k = 0; k < Z; k++) for (let j = 0; j < Y; j++) for (let i = 0; i < X; i++) F[at(i, j, k)] = p.f(x0 + i * h, y0 + j * h, z0 + k * h);
  const id = new Int32Array(X * Y * Z).fill(-1), V = [], T = [];
  for (let k = 0; k < Z - 1; k++) for (let j = 0; j < Y - 1; j++) for (let i = 0; i < X - 1; i++) {
    let n = 0, sx = 0, sy = 0, sz = 0;
    const v = [0, 1, 2, 3, 4, 5, 6, 7].map((c) => F[at(i + (c & 1), j + ((c >> 1) & 1), k + (c >> 2))]);
    for (let c = 0; c < 8; c++) for (const b of [1, 2, 4]) if (!(c & b) && v[c] < 0 !== v[c | b] < 0) { const t = v[c] / (v[c] - v[c | b]); sx += (c & 1) + (b === 1 ? t : 0); sy += ((c >> 1) & 1) + (b === 2 ? t : 0); sz += (c >> 2) + (b === 4 ? t : 0); n++; }
    if (n) (id[at(i, j, k)] = V.length / 3), V.push(x0 + (i + sx / n) * h, y0 + (j + sy / n) * h, z0 + (k + sz / n) * h);
  }
  const quad = (a, b, c, d, f) => (f ? T.push(a, b, c, a, c, d) : T.push(a, c, b, a, d, c));
  for (let k = 1; k < Z - 1; k++) for (let j = 1; j < Y - 1; j++) for (let i = 1; i < X - 1; i++) {
    const a = F[at(i, j, k)] < 0;
    if (a !== F[at(i + 1, j, k)] < 0) quad(id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j, k)], id[at(i, j - 1, k)], a);
    if (a !== F[at(i, j + 1, k)] < 0) quad(id[at(i - 1, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k)], id[at(i, j, k - 1)], a);
    if (a !== F[at(i, j, k + 1)] < 0) quad(id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i, j, k)], id[at(i - 1, j, k)], a);
  }
  return { V: new Float32Array(V), T: new Uint32Array(T) };
}
const grad = (f, x, y, z, e) => { const g = [f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)], L = hypot(...g) || 1; return g.map((v) => v / L); };

// ---------- кости: к каким двум и с какой долей ----------
function weights(part, x, y, z) {
  const L = x >= 0 ? 'L' : 'R', a = abs(x), p = [a, y, z], W = {};
  const put = (n, w) => { if (w > 1e-3) W[n] = (W[n] || 0) + w; };
  if (part === 'head') { const h = ss(1.5, 1.59, y - z * 0.25), n = ss(1.445, 1.5, y); put('head', h); put('neck', (1 - h) * n); put('chest', (1 - h) * (1 - n)); }
  else if (part === 'hand') { const h = ss(-0.03, 0.012, along(p, A1, A2) - 0.2537); put('hand' + L, h); put('fore' + L, 1 - h); }
  else if (part === 'foot') { const t = ss(0.075, 0.125, z); put('toe' + L, t); put('foot' + L, 1 - t); }
  else if (part === 'top') {
    const arm = ss(0.002, 0.052, loft(TORSO, a, clamp(y, 0.862, 1.5), z) - max(0, y - 1.4) * 0.35) * ss(0.1, 0.17, a) , u = along(p, A0, A1) - 0.2835, v = along(p, A1, A2) - 0.2537, e = ss(-0.05, 0.05, u);
    const h = ss(-0.02, 0.02, v) * e;
    put('arm' + L, arm * (1 - e)); put('fore' + L, arm * (e - h)); put('hand' + L, arm * h);
    const b = 1 - arm, c = ss(1.1, 1.3, y), s = ss(0.94, 1.1, y), n = ss(1.485, 1.56, y) * 0.55;
    put('neck', b * n); put('chest', b * c * (1 - n)); put('spine', b * (1 - c) * s); put('hips', b * (1 - c) * (1 - s));
  } else {
    const leg = ss(0.965, 0.83, y + z * 0.12), side = ss(-0.022, 0.022, x), k = ss(0.555, 0.43, y), f = ss(0.15, 0.06, y) * 0.45;
    put('hips', (1 - leg) * (1 - ss(0.98, 1.08, y) * 0.35)); put('spine', (1 - leg) * ss(0.98, 1.08, y) * 0.35);
    for (const [q, w] of [['L', side], ['R', 1 - side]]) { put('leg' + q, leg * w * (1 - k)); put('shin' + q, leg * w * k * (1 - f)); put('foot' + q, leg * w * k * f); }
  }
  const o = Object.entries(W).map(([n, w]) => [J[n].i, w]).sort((p, q) => q[1] - p[1]).slice(0, 4), S = o.reduce((s, q) => s + q[1], 0);
  while (o.length < 4) o.push([0, 0]);
  return o.map(([i, w]) => [i, w / S]);
}

await MS.ready;
const P = [], N = [], M = [], SI = [], SW = [], near = [], far = [];
for (const p of PARTS) {
  const { V, T } = mesh(p), n = V.length / 3, nor = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    // подтягиваем вершину точно на поверхность
    let [x, y, z] = V.subarray(i * 3, i * 3 + 3);
    for (let k = 0; k < 2; k++) { const g = grad(p.f, x, y, z, 0.0006), d = clamp(p.f(x, y, z), -p.h * 0.5, p.h * 0.5); (x -= g[0] * d * 0.7), (y -= g[1] * d * 0.7), (z -= g[2] * d * 0.7); }
    V.set([x, y, z], i * 3);
    nor.set(grad(p.f, x, y, z, p.h * 0.45), i * 3);
  }
  const simp = (t) => MS.simplifyWithAttributes(T, V, 3, nor, 3, [0.35, 0.35, 0.35], null, t * 3, 0.2, [])[0], A = simp(p.n), B = MS.simplify(A, V, 3, p.far * 3, 0.5, [])[0], map = new Map();
  // кожа под курткой не видна: такие треугольники выбрасываем
  const hid = (i) => { const [x, y, z] = V.subarray(i * 3, i * 3 + 3); return p.id === 'jeans' ? jacket(x, y, z) < -0.012 && y > 0.91 : p.id === 'hands' ? along([abs(x), y, z], A1, A2) < 0.2 : p.id === 'jacket' ? y > 1.36 && y < 1.44 && jacket(x, y, z) > -1 && loft(TORSO, x, y, z, -0.03) < 0 : false; };
  const use = (src, out) => { let c = 0; for (let k = 0; k < src.length; k += 3) { const t = [src[k], src[k + 1], src[k + 2]]; if (t.every(hid)) continue; c++; for (const v of t) { if (!map.has(v)) map.set(v, P.length / 3 + 0), add(v); out.push(map.get(v)); } } return c; };
  const add = (i) => {
    const [x, y, z] = V.subarray(i * 3, i * 3 + 3), g = nor.subarray(i * 3, i * 3 + 3);
    let o = 0, w = 0;
    for (const [d, k] of [[0.006, 0.8], [0.014, 1], [0.03, 1], [0.055, 0.9], [0.09, 0.7]]) (o += k * clamp(1 - all(x + g[0] * d, y + g[1] * d, z + g[2] * d) / d, 0, 1)), (w += k);
    P.push(x, y, z); N.push(...g); M.push(p.m, Math.round(255 * clamp(1 - (o / w) * 0.95, 0.12, 1)));
    for (const [b, q] of weights(p.part, x, y, z)) SI.push(b), SW.push(Math.round(q * 255));
  };
  const a = use(A, near), b = use(B, far);
  console.log(p.id.padEnd(7), 'сырых', T.length / 3, '→ вблизи', a, ', вдали', b);
}
// ---------- упаковка: место 16 бит, нормаль 8 бит ----------
const n = P.length / 3, buf = Buffer.alloc(n * (6 + 3 + 2 + 4 + 4)), I = new Uint16Array([...near, ...far]);
let o = 0;
for (let i = 0; i < n * 3; i++, o += 2) buf.writeInt16LE(Math.round((P[i] - (i % 3 === 1 ? 1 : 0)) * 32000), o);
for (let i = 0; i < n * 3; i++) buf.writeInt8(Math.round(N[i] * 127), o++);
for (const A of [M, SI, SW]) for (const v of A) buf.writeUInt8(v, o++);
const bytes = Buffer.concat([buf, Buffer.from(I.buffer)]);
fs.writeFileSync(new URL('../public/js/person-data.js', import.meta.url), `// Создано scripts/bake-person.mjs, руками не править\nexport const BONES = ${JSON.stringify(BONES)};\nexport const COUNT = ${n}, NEAR = ${near.length}, FAR = ${far.length};\nexport const DATA = '${bytes.toString('base64')}';\n`);
console.log('вершин', n, 'треугольников', near.length / 3, '/', far.length / 3, 'байт', bytes.length);
