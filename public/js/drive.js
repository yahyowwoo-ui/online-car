// Общие формулы движения: мотор, коробка передач и предел сцепления шин.
// Одни и те же для игрока (car.js), ботов (bots.js, в том числе на сервере) и полиции (chase.js).

export const ENGINE = {
  launch: 15,      // м/с² — разгон с места, дальше ограничивает мощность
  power: 420,      // мощность на килограмм: ускорение = power / скорость
  air: 0.00134,    // сопротивление воздуха; вместе с power даёт максимум ≈ 68 м/с (245 км/ч)
  nitro: 15,       // добавка нитро, м/с²
  nitroTop: 88,    // к этой скорости добавка нитро сходит на нет
  brake: 36,       // торможение, м/с²
  shift: 0.13,     // пауза тяги при переключении передачи, с
};
// скорость (м/с), на которой включается следующая передача
export const GEARS = [0, 13, 24, 36, 48, 59, 90];

export const TYRES = {
  side: 33,        // м/с² — сколько держат шины в повороте
  downforce: 0.27, // прибавка от скорости: прижимная сила
};

export const engineAccel = (v) => Math.min(ENGINE.launch, ENGINE.power / Math.max(1, v));
export const airDrag = (v) => ENGINE.air * v * v;
export const nitroAccel = (v) => ENGINE.nitro * Math.min(1, Math.max(0, (ENGINE.nitroTop - v) / 25));
export const sideGrip = (v) => TYRES.side + TYRES.downforce * v;
// с какой скоростью можно пройти поворот кривизны c (1/радиус) без сноса
export const cornerSpeed = (c) => {
  const k = Math.max(1e-4, Math.abs(c)), d = TYRES.downforce;
  return (d + Math.sqrt(d * d + 4 * k * TYRES.side)) / (2 * k);
};
