// Общие формулы движения: мотор, коробка передач и предел сцепления шин.
// Одни и те же для игрока (car.js), ботов (bots.js, в том числе на сервере) и полиции (chase.js).

export const ENGINE = {
  launch: 15,      // м/с² — разгон с места, дальше ограничивает мощность
  power: 420,      // мощность на килограмм: ускорение = power / скорость
  air: 0.00134,    // сопротивление воздуха; вместе с power даёт максимум ≈ 68 м/с (245 км/ч)
  nitro: 27,       // добавка нитро, м/с²
  nitroTop: 105,   // к этой скорости добавка нитро сходит на нет
  brake: 36,       // торможение, м/с²
  shift: 0.13,     // пауза тяги при переключении передачи, с
};
// скорость (м/с), на которой включается следующая передача
export const GEARS = [0, 13, 24, 36, 48, 59, 90];

// ---------- касание двух машин ----------
// Машина — капсула: отрезок вдоль кузова с радиусом. Борта гладкие, поэтому машины скользят друг вдоль друга, а не цепляются.
const HALF = 1.34, RADIUS = 1.02;
// a, b: { x, z, yaw }. Возвращает глубину касания и направление (nx, nz) от b к a, либо null
export function carContact(a, b) {
  const dx = a.x - b.x, dz = a.z - b.z;
  if (dx * dx + dz * dz > 24) return null;
  const ux = Math.sin(a.yaw), uz = Math.cos(a.yaw), wx = Math.sin(b.yaw), wz = Math.cos(b.yaw);
  const lim = (t) => Math.min(HALF, Math.max(-HALF, t));
  let best = null;
  const near = (s, t) => {
    const x = dx + ux * s - wx * t, z = dz + uz * s - wz * t, d = Math.hypot(x, z);
    if (!best || d < best.d) best = { d, x, z };
  };
  // ближайшие точки двух отрезков: достаточно проверить концы каждого против другого
  for (const s of [HALF, -HALF]) near(s, lim((dx + ux * s) * wx + (dz + uz * s) * wz));
  for (const t of [HALF, -HALF]) near(lim((wx * t - dx) * ux + (wz * t - dz) * uz), t);
  const depth = RADIUS * 2 - best.d;
  if (depth <= 0) return null;
  if (best.d < 0.05) {
    // кузова пересеклись — расходимся от центра к центру
    const d = Math.hypot(dx, dz) || 1;
    return { depth, nx: dx / d || 1, nz: dz / d };
  }
  return { depth, nx: best.x / best.d, nz: best.z / best.d };
}

export const TYRES = {
  side: 33,        // м/с² — сколько держат шины в повороте
  downforce: 0.27, // прибавка от скорости: прижимная сила
};

// ---------- характер машин ----------
// v — максимальная скорость, a — разгон, g — сцепление, n — нитро. Сумма у всех примерно равна: у каждой своя сильная сторона
export const CAR_STATS = {
  sport: { v: 1.05, a: 1.02, g: 0.99, n: 0.95 },
  coupe: { v: 1.02, a: 1.0, g: 0.99, n: 1.0 },
  hatch: { v: 0.97, a: 1.04, g: 1.05, n: 0.96 },
  sedan: { v: 1.01, a: 0.97, g: 1.0, n: 1.04 },
  jeep: { v: 0.96, a: 1.05, g: 1.0, n: 1.0 },
  bus: { v: 0.95, a: 0.98, g: 1.03, n: 1.06 },
  police: { v: 1.03, a: 1.03, g: 0.98, n: 0.97 },
};
export const PLAIN = { v: 1, a: 1, g: 1, n: 1, b: 1, t: 1, d: 1 };
// тормоза, турбина и дрифт у всех одинаковые с завода; меняются прокачкой в гараже
export const brakeOf = (s) => ENGINE.brake * (1 + ((s.b ?? 1) - 1) * 4);
export const turboOf = (s) => ((s.t ?? 1) - 1) * 3; // прибавка к тяге при полном наддуве
// настоящие цифры машины: считаем той же физикой, что и в заезде
export function figures(s) {
  const drag = s.a / s.v ** 3, k = 1 + turboOf(s);
  let v = 0, t = 0, t100 = 0, top = 0;
  for (; t < 60; t += 0.02) {
    const boost = Math.min(1, t / 1.4), a = engineAccel(v) * s.a * (1 + turboOf(s) * boost) - airDrag(v) * drag;
    v += a * 0.02;
    if (!t100 && v >= 55.56) t100 = t;
    if (a < 0.02) break;
  }
  top = v;
  let u = 27.78, m = 0;
  while (u > 0) (u -= brakeOf(s) * 0.01), (m += Math.max(0, u) * 0.01);
  return { v: Math.round(top * 3.6), a: Math.round(t100 * 100) / 100, b: Math.round(m * 10) / 10, g: Math.round(s.g * 100), n: Math.round(s.n * 100), t: Math.round((k - 1) * 100), d: Math.round((1 + ((s.d ?? 1) - 1) * 3) * 100) };
}

export const engineAccel = (v) => Math.min(ENGINE.launch, ENGINE.power / Math.max(1, v));
export const airDrag = (v) => ENGINE.air * v * v;
export const nitroAccel = (v) => ENGINE.nitro * Math.min(1, Math.max(0, (ENGINE.nitroTop - v) / 25));
export const sideGrip = (v) => TYRES.side + TYRES.downforce * v;
// с какой скоростью можно пройти поворот кривизны c (1/радиус) без сноса
export const cornerSpeed = (c, grip = 1) => {
  const k = Math.max(1e-4, Math.abs(c)) / grip, d = TYRES.downforce;
  return (d + Math.sqrt(d * d + 4 * k * TYRES.side)) / (2 * k);
};
