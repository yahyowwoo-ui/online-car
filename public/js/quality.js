// Единое управление качеством графики. Один профиль задаёт всё сразу, «Авто» само ищет, что тянет устройство.
// pr — чёткость, px — карта теней, sh — тени есть, cheap — простые материалы, near — до скольких метров чужие машины подробные,
// far — дальность города, cl — объёмные облака, room — мебель за окнами, veg — радиус объёмных деревьев и предметов, м,
// fx — доля частиц, env — раз в сколько кадров обновлять отражения, ao — тень-подложка: 1 простая, 2 подробная, bits — осколки
export const LEVELS = {
  min: { pr: 0.7, px: 1024, sh: 0, cheap: true, near: 0, far: 0.6, cl: 'off', room: 0, veg: 30, fx: 0.4, env: 240, ao: 1, bits: 0, cars: 5 },
  low: { pr: 1, px: 1024, sh: 0, cheap: true, near: 0, far: 0.8, cl: 'off', room: 0, veg: 45, fx: 0.5, env: 120, ao: 2, bits: 6, cars: 10 },
  mid: { pr: 1.25, px: 1024, sh: 1, near: 1, far: 0.9, cl: 'off', room: 0.6, veg: 60, fx: 0.8, env: 60, ao: 2, bits: 16, cars: 16 },
  high: { pr: 1.5, px: 1024, sh: 1, near: 13, far: 1, cl: 'low', room: 1, veg: 72, fx: 1, env: 30, ao: 2, bits: 32, cars: 24 },
  ultra: { pr: 2, px: 2048, sh: 1, near: 26, far: 1.15, cl: 'high', room: 1, veg: 90, fx: 1, env: 30, ao: 2, bits: 64, cars: 32 },
};
// настройки прежних версий
export const OLD = { perf: 'mid', extreme: 'ultra' };
const LOWER = { ultra: 'high', high: 'medium', medium: 'low', low: 'off', off: 'off' };

// Что убираем при нехватке кадров, по порядку: сначала то, что заметно меньше всего.
// Физика, столкновения, управление и сеть в этом списке не участвуют никогда.
export const CUTS = [
  ['облака', (q) => { q.cl = LOWER[LOWER[q.cl]]; }],
  ['отражения', (q) => { q.env *= 4; q.near = Math.min(q.near, 1); }],
  ['облака выключены, комнаты проще', (q) => { q.cl = 'off'; q.room = Math.min(q.room, 0.4); }],
  ['тени', (q) => { q.px = 1024; q.sh = q.sh && 0.7; }],
  ['частицы', (q) => { q.fx *= 0.5; q.bits = Math.min(q.bits, 8); }],
  ['деревья, предметы, часть машин потока', (q) => { q.veg *= 0.6; q.cars = Math.round(q.cars * 0.65); }],
  ['чёткость', (q) => { q.scale = 0.85; }],
  ['чёткость ещё', (q) => { q.scale = 0.7; q.sh = 0; }],
  ['простые материалы и ближе даль', (q) => { q.cheap = true; q.near = 0; q.scale = 0.8; q.far *= 0.8; }],
  ['минимум', (q) => { q.scale = 0.6; q.far *= 0.75; q.veg = 30; q.ao = 1; q.cars = Math.min(q.cars, 4); }],
];

export class Quality {
  constructor({ store, coarse, safe, onChange }) {
    this.store = store;
    this.coarse = coarse;
    this.safe = safe;
    this.onChange = onChange;
    const v = store.getItem('nr_gfx');
    this.pick = LEVELS[v] ? v : LEVELS[OLD[v]] ? OLD[v] : 'auto';
    // объёмные облака: своя настройка, «auto» — как в профиле
    const c = store.getItem('nr_clouds');
    this.cloudPick = ['off', 'low', 'medium', 'high', 'ultra'].includes(c) ? c : 'auto';
    this.base = 'mid'; // «Авто» начинает с безопасного и поднимается, если кадры стоят ровно
    this.cut = 0;
    this.reset();
  }
  reset() {
    Object.assign(this, { t: 0, n: 0, slow: 0, bad: 0, good: 0, wait: 6, hold: 30, tried: null, lock: 0 });
  }
  set(v) {
    this.pick = LEVELS[v] ? v : 'auto';
    this.store.setItem('nr_gfx', this.pick);
    this.cut = 0;
    this.base = 'mid';
    this.reset();
    this.onChange(this.now());
  }
  setClouds(v) {
    this.cloudPick = v;
    this.store.setItem('nr_clouds', v);
    this.onChange(this.now());
  }
  get name() { return this.safe ? 'min' : this.pick === 'auto' ? this.base : this.pick; }
  // что уже убрано и почему — для диагностики
  get why() { return CUTS.slice(0, this.cut).map((c) => c[0]).join(', ') + (this.tried ? ` (${this.tried.ms.toFixed(0)} ms)` : ''); }
  // готовый набор чисел с учётом того, что уже убрано
  now() {
    const q = { scale: 1, ...LEVELS[this.name] };
    if (this.pick === 'auto' && this.coarse && !this.safe) q.pr = 1.5;
    if (this.cloudPick !== 'auto' && !this.safe) q.cl = this.cloudPick;
    for (let k = 0; k < this.cut; k++) CUTS[k][1](q);
    return q;
  }
  // раз в кадр. cap — предел кадров, который выбрал игрок (0 — нет)
  tick(dt, cap = 0) {
    this.t += dt;
    this.n++;
    if (dt > 0.0336) this.slow++;
    if (this.t < 2) return;
    const ms = (this.t / this.n) * 1000, late = this.slow / this.n, goal = 1000 / (cap === 30 ? 30 : 50); // 50, а не 60: редкие пропуски — не повод портить картинку
    this.t = this.n = this.slow = 0;
    if ((this.wait -= 2) > 0) return; // после перемены даём игре успокоиться
    // устройство держит ровно 30 кадров, что ни убирай (экономия заряда, экран): считаем это нормой
    const over = this.lock ? ms > this.lock * 1.12 : ms > goal * 1.15 || late > 0.12;
    this.bad = over ? this.bad + 1 : 0;
    this.good = !over && ms < goal * 0.98 && late < 0.02 ? this.good + 1 : 0;
    const max = this.pick === 'auto' ? CUTS.length : 8; // выбранный игроком профиль не меняем на простые материалы
    if (this.tried && over) {
      if (ms < this.tried.ms * 0.94) this.tried = { ms, from: this.cut, miss: 0 };
      else if (++this.tried.miss >= 3) {
        // три упрощения подряд ничего не дали
        if (Math.abs(ms - 33.3) < 1.8) { this.lock = ms; this.cut = this.tried.from; this.tried = null; this.wait = 30; this.bad = 0; return this.onChange(this.now()); }
        this.tried.miss = 0;
      }
    }
    if (this.bad >= 2 && this.cut < max) {
      this.tried ??= { ms, from: this.cut, miss: 0 };
      this.cut++;
      this.bad = 0;
      this.wait = 4;
      this.hold = Math.min(600, this.hold * 1.6); // каждый спад отодвигает следующую попытку подняться
      return this.onChange(this.now());
    }
    // ровно полминуты и дольше — пробуем вернуть одну ступень
    if (this.good * 2 >= this.hold && (this.cut > 0 || (this.pick === 'auto' && this.base === 'mid' && !this.coarse))) {
      this.good = 0;
      this.wait = 4;
      this.tried = null;
      if (this.cut > 0) this.cut--;
      else this.base = 'high';
      this.onChange(this.now());
    }
  }
  get label() { return `${this.pick}${this.pick === 'auto' ? ' → ' + this.name : ''}${this.cut ? ' −' + this.cut + ' (' + CUTS[this.cut - 1][0] + ')' : ''}`; }
}
