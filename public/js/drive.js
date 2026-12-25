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

// Мотор тянет по-разному на разных оборотах: мало внизу, лучше всего у 86 % от красной зоны.
// r — обороты в долях красной зоны. В среднем по рабочим оборотам выходит 1, поэтому баланс машин и ботов не меняется.
export const pullAt = (r) => Math.max(0.4, 1.07 - 1.6 * (r - 0.86) ** 2);

// ---------- ходовая: у каждой машины своя ----------
// m — масса, кг; L — база, м; f — доля веса спереди; h — высота центра масс, м; tr — колея, м; drv — привод;
// red — красная зона, об/мин; kw — мощность с завода, кВт; spr, damp, bar — пружины, амортизаторы, стабилизатор (1 — обычные)
export const CHASSIS = {
  sport: { m: 1380, air: 0.00034, L: 2.62, f: 0.45, h: 0.44, tr: 1.62, drv: 'RWD', red: 8200, kw: 330, spr: 1.35, damp: 1.25, bar: 1.4 },
  coupe: { m: 1490, air: 0.00035, L: 2.7, f: 0.51, h: 0.48, tr: 1.6, drv: 'RWD', red: 7400, kw: 290, spr: 1.15, damp: 1.1, bar: 1.2 },
  hatch: { m: 1240, air: 0.00042, L: 2.56, f: 0.62, h: 0.52, tr: 1.53, drv: 'FWD', red: 7000, kw: 185, spr: 1.05, damp: 1, bar: 1.1 },
  sedan: { m: 1660, air: 0.00036, L: 2.86, f: 0.53, h: 0.53, tr: 1.6, drv: 'AWD', red: 6800, kw: 260, spr: 0.95, damp: 1, bar: 1 },
  jeep: { m: 2180, air: 0.00060, L: 2.72, f: 0.52, h: 0.78, tr: 1.62, drv: '4WD', red: 5400, kw: 240, spr: 0.62, damp: 0.8, bar: 0.6 },
  bus: { m: 2050, air: 0.00066, L: 2.95, f: 0.55, h: 0.8, tr: 1.6, drv: 'RWD', red: 5200, kw: 170, spr: 0.7, damp: 0.85, bar: 0.7 },
  police: { m: 1740, air: 0.00038, L: 2.88, f: 0.54, h: 0.54, tr: 1.61, drv: 'AWD', red: 6800, kw: 280, spr: 1.1, damp: 1.1, bar: 1.15 },
};
export const chassisOf = (id) => CHASSIS[id] || CHASSIS.coupe;
// доля тяги на передней оси
export const FRONT = { FWD: 1, RWD: 0, AWD: 0.4, '4WD': 0.5 };

// ---------- режимы езды ----------
// grip — сцепление, turn — резкость руля, slide — насколько легко сорвать и держать занос, help — помощь на дороге
export const MODES = {
  easy: { grip: 1, turn: 1, slide: 1, help: true },
  sport: { grip: 1, turn: 1.25, slide: 1.12, help: false },
  drift: { grip: 0.94, turn: 1.2, slide: 1.5, help: false },
  sim: { grip: 1, turn: 1, slide: 1, help: false },
};
export const modeOf = (v) => (MODES[v] ? v : 'easy');

// ---------- «Симулятор»: четыре шины с настоящей нагрузкой ----------
// Состояние — скорости вперёд u и влево w, поворот r. Нагрузка на колёса меняется при разгоне, торможении и в повороте;
// у каждой шины свой угол увода, а тяга и боковая сила делят один запас сцепления (круг трения).
const G = 9.81, MU = 1.22, B = 9.5, C = 1.45;
export function simStep(q, dt, k) {
  const { m, L, f, h, tr } = k.c, b = L * f, a = L - b, Iz = m * (a * b + 0.18), steer = q.steer, F = FRONT[k.c.drv];
  // a — от центра масс до передней оси, b — до задней: чем больше веса спереди, тем ближе передняя ось
  const speed = Math.abs(q.u), dir = q.u < -0.3 ? -1 : 1, mu = MU * k.grip;
  const down = 1 + 0.00009 * speed * speed; // прижимная сила
  // руль: предел — угол, на котором передние шины держат лучше всего; в заносе колёса сами доворачивают в его сторону
  const beta = speed > 3 ? Math.atan2(q.w, speed) : 0, lim = Math.min(0.58, Math.atan((L * mu * G) / Math.max(9, q.u * q.u)) + 0.07);
  let d = steer * lim * (dir > 0 ? 1 : 1);
  if (speed > 6 && dir > 0) d += Math.max(-0.42, Math.min(0.42, beta * 0.85 - (q.r * a) / Math.max(8, speed) * 0.15));
  d = Math.max(-0.62, Math.min(0.62, d));
  const cd = Math.cos(d), sd = Math.sin(d);
  // нагрузка осей и сторон
  const W = m * G * down, shift = Math.max(-0.34, Math.min(0.34, (q.ax * h) / (G * L))), Nf = W * (b / L - shift), Nr = W * (a / L + shift), roll = Math.max(-0.42, Math.min(0.42, (q.ay * h) / (G * tr)));
  // тяга и тормоза
  const drive = k.thrust * m, brake = k.brake * m, fx = { f: 0, r: 0 };
  let fwd = drive * F, rwd = drive * (1 - F);
  const lf = mu * Nf, lr = mu * Nr;
  let spin = 0;
  const cap = (x, l) => { if (Math.abs(x) <= l) return x; spin = Math.max(spin, Math.min(1, Math.abs(x) / l - 1 + 0.25)); return Math.sign(x) * l * (k.assist ? 0.97 : 0.86); }; // колесо сорвалось — тянет слабее
  fx.f = cap(fwd, lf * (k.assist ? 0.94 : 1));
  fx.r = cap(rwd, lr * (k.assist ? 0.94 : 1));
  if (brake > 0 && speed > 0.05) {
    // антиблокировка держит колёса у предела; баланс 64 на 36 вперёд
    fx.f -= dir * Math.min(brake * 0.64, lf * 0.96);
    fx.r -= dir * Math.min(brake * 0.36, lr * 0.96);
  }
  if (k.hand && speed > 0.05) (fx.r = -dir * lr * 0.82), (spin = Math.max(spin, 0.6));
  // боковые силы: каждая сторона оси со своей нагрузкой — внутреннее колесо в повороте почти висит
  const side = (alpha, N, long, l, locked) => {
    let y = 0;
    for (const s of [0.5 * (1 - roll), 0.5 * (1 + roll)]) {
      const n = N * s, soft = 1 - 0.1 * (s * 2 - 1); // перегруженная шина держит чуть хуже
      y -= mu * soft * n * Math.sin(C * Math.atan(B * alpha));
    }
    const used = Math.min(1, Math.abs(long) / Math.max(1, l));
    return y * Math.sqrt(Math.max(locked ? 0.06 : 0.14, 1 - used * used));
  };
  const vx = Math.max(2.2, speed), af = Math.atan2(q.w + a * q.r, vx) - d * dir, ar = Math.atan2(q.w - b * q.r, vx);
  const yf = side(af, Nf, fx.f, lf), yr = side(ar, Nr, fx.r, lr, k.hand);
  const drag = k.drag * q.u * speed * m + (0.014 * W + k.engine * m) * Math.max(-1, Math.min(1, q.u / 0.6));
  const X = fx.f * cd - yf * sd + fx.r - drag + k.slope * m, Y = yf * cd + fx.f * sd + yr;
  const ax = X / m, ay = Y / m;
  let u = q.u + (ax + q.r * q.w) * dt, w = q.w + (ay - q.r * q.u) * dt, r = q.r + ((a * (yf * cd + fx.f * sd) - b * yr) / Iz) * dt;
  // почти стоим: катимся ровно по направлению колёс, без дрожания
  const slow = Math.max(0, 1 - speed / 3.2);
  if (slow > 0) { const t = Math.min(1, slow * dt * 24); (r += ((u * Math.tan(d)) / L - r) * t), (w += (r * b - w) * t); }
  if (!k.thrust && !k.slope && Math.abs(u) < 0.12) u = 0;
  if (brake > 0 && Math.sign(u) !== Math.sign(q.u) && speed > 0.05) u = 0;
  const e = Math.min(1, dt * 14);
  q.ax += (ax - q.ax) * e;
  q.ay += (ay - q.ay) * e;
  return Object.assign(q, { u, w, r, spin, delta: d, beta });
}

// ---------- удар ----------
// Удар приходится в точку, а не в центр: вскользь углом — машину закручивает, прямо — останавливает.
// A — кто ударил: { x, z, vx, vz, w — поворот, рад/с, m — масса, i — квадрат радиуса инерции, м² }; B — такое же тело или null (стена).
// h — место удара { x, z } и направление (nx, nz) от A к препятствию. Меняет скорости, возвращает силу удара в м/с.
export const inertiaOf = (c) => c.L * c.f * c.L * (1 - c.f) + 0.18;
export function strike(A, B, h, mu = 0.32) {
  const ax = h.x - A.x, az = h.z - A.z, bx = B ? h.x - B.x : 0, bz = B ? h.z - B.z : 0;
  const push = (nx, nz, j) => {
    A.vx -= nx * j;
    A.vz -= nz * j;
    A.w -= ((az * nx - ax * nz) * j) / A.i;
    if (!B) return;
    const q = (j * A.m) / B.m;
    B.vx += nx * q;
    B.vz += nz * q;
    B.w += ((bz * nx - bx * nz) * q) / B.i;
  };
  // скорость сближения в точке касания и то, насколько легко точка поддаётся
  const speed = (nx, nz) => (A.vx + A.w * az) * nx + (A.vz - A.w * ax) * nz - (B ? (B.vx + B.w * bz) * nx + (B.vz - B.w * bx) * nz : 0);
  const give = (nx, nz) => 1 + (az * nx - ax * nz) ** 2 / A.i + (B ? (A.m / B.m) * (1 + (bz * nx - bx * nz) ** 2 / B.i) : 0);
  const vn = speed(h.nx, h.nz);
  if (vn <= 0) return 0;
  const j = vn / give(h.nx, h.nz), e = vn > 1.5 ? 0.2 : 0;
  push(h.nx, h.nz, j * (1 + e));
  // трение борта о препятствие
  const tx = h.nz, tz = -h.nx, vt = speed(tx, tz), f = Math.min(mu * j * (1 + e), Math.abs(vt) / give(tx, tz));
  push(tx, tz, Math.sign(vt) * f);
  return j;
}

// ---------- касание двух машин ----------
// Машина — капсула: отрезок вдоль кузова с радиусом. Борта гладкие, поэтому машины скользят друг вдоль друга, а не цепляются.
const HALF = 1.34, RADIUS = 1.02;
// a, b: { x, z, yaw }. Возвращает глубину касания, направление (nx, nz) от b к a и место удара (x, z) на машине a, либо null
export function carContact(a, b) {
  const dx = a.x - b.x, dz = a.z - b.z;
  if (dx * dx + dz * dz > 24) return null;
  const ux = Math.sin(a.yaw), uz = Math.cos(a.yaw), wx = Math.sin(b.yaw), wz = Math.cos(b.yaw);
  const lim = (t) => Math.min(HALF, Math.max(-HALF, t));
  let best = null;
  const near = (s, t) => {
    const x = dx + ux * s - wx * t, z = dz + uz * s - wz * t, d = Math.hypot(x, z);
    if (!best || d < best.d) best = { d, x, z, s };
  };
  // ближайшие точки двух отрезков: достаточно проверить концы каждого против другого
  for (const s of [HALF, -HALF]) near(s, lim((dx + ux * s) * wx + (dz + uz * s) * wz));
  for (const t of [HALF, -HALF]) near(lim((wx * t - dx) * ux + (wz * t - dz) * uz), t);
  const depth = RADIUS * 2 - best.d;
  if (depth <= 0) return null;
  if (best.d < 0.05) {
    // кузова пересеклись — расходимся от центра к центру
    const d = Math.hypot(dx, dz) || 1;
    return { depth, nx: dx / d || 1, nz: dz / d, x: a.x, z: a.z };
  }
  const nx = best.x / best.d, nz = best.z / best.d;
  return { depth, nx, nz, x: a.x + ux * best.s - nx * RADIUS, z: a.z + uz * best.s - nz * RADIUS };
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
