// Силы в гонке: значки на дороге, удар, волна, мина, щит, ускорение, ремонт.
// Считает всё сервер (или офлайн-замена), игра только показывает. Один код на всех.
export const POWERS = {
  boost: { name: 'Ускорение', color: 0x35ff7a },
  bolt: { name: 'Удар', color: 0xff4b3a },
  wave: { name: 'Волна', color: 0x3aa8ff },
  mine: { name: 'Мина', color: 0xff3df0 },
  shield: { name: 'Щит', color: 0xffc61a },
  repair: { name: 'Ремонт', color: 0xffffff },
};
export const POWER_IDS = Object.keys(POWERS);
export const SLOTS = 2; // сколько сил можно держать
const DAMAGE = { bolt: 35, mine: 30, wave: 20 };
const PAD_BACK = 6000, MINE_LIFE = 45000, SHIELD_MS = 6000, WRECK_MS = 2000;

// места значков одинаковы у сервера и у всех игроков
export function padSpots(track) {
  const out = [], rows = Math.floor(track.length / 150), N = track.N;
  for (let r = 0; r < rows; r++) {
    const i = Math.round(((r + 0.75) / rows) * N) % N;
    if (i < 30 || i > N - 45) continue; // не на стартовой решётке
    [-4.6, 0, 4.6].forEach((off, k) => {
      const p = track.at(i, off, 0);
      out.push({ id: out.length, i, x: p.x, y: p.y, z: p.z, type: POWER_IDS[(r * 2 + k * (r % 2 ? 1 : 5)) % POWER_IDS.length] });
    });
  }
  return out;
}

// расстояние от точки до отрезка пути за шаг: быстрая машина не проскочит значок
function near(x, z, a, b) {
  const dx = b.x - a.x, dz = b.z - a.z, l = dx * dx + dz * dz;
  const t = l && l < 900 ? Math.min(1, Math.max(0, ((x - a.x) * dx + (z - a.z) * dz) / l)) : 1;
  return Math.hypot(x - (a.x + dx * t), z - (a.z + dz * t));
}

export class PowerField {
  // emit(событие) — всем в комнате; onHit(id, вид, сторона) — чтобы притормозить бота
  constructor(track, emit, onHit) {
    Object.assign(this, { track, emit, onHit });
    this.pads = padSpots(track).map((p) => ({ ...p, back: 0 }));
    this.cars = new Map();
    this.mines = [];
    this.bolts = [];
    this.next = 1;
  }
  car(id) {
    let c = this.cars.get(id);
    if (!c) this.cars.set(id, (c = { items: [], hp: 100, shield: 0, wreck: 0, prev: null, think: 0 }));
    return c;
  }

  // racers: [{ id, x, y, z, q (метры пути), off, bot, finished }]
  step(now, racers) {
    this.racers = racers;
    for (const r of racers) {
      const c = this.car(r.id), prev = c.prev || r;
      c.prev = { x: r.x, z: r.z };
      if (r.finished || now < c.wreck) continue;
      for (const p of this.pads) {
        if (now < p.back || c.items.length >= SLOTS || Math.abs(p.x - r.x) > 30 || near(p.x, p.z, prev, r) > 2.5) continue;
        p.back = now + PAD_BACK;
        c.items.push(p.type);
        this.emit({ type: 'fx', k: 'pick', id: r.id, pad: p.id, power: p.type, items: c.items, ms: PAD_BACK });
      }
      for (const m of this.mines) {
        if (m.gone || (m.by === r.id && now < m.safe) || near(m.x, m.z, prev, r) > 2.3) continue;
        m.gone = true;
        this.emit({ type: 'fx', k: 'mineoff', mine: m.id });
        this.hit(now, r.id, m.by, 'mine', 0);
      }
      if (r.bot && c.items.length) this.botThink(now, r, c);
    }
    this.mines = this.mines.filter((m) => {
      if (!m.gone && now > m.till) this.emit({ type: 'fx', k: 'mineoff', mine: m.id, quiet: 1 });
      return !m.gone && now <= m.till;
    });
    for (const b of this.bolts) if (now >= b.at) this.hit(now, b.to, b.by, 'bolt', 0);
    this.bolts = this.bolts.filter((b) => now < b.at);
  }

  // бот думает, когда применить силу
  botThink(now, r, c) {
    if (!c.think) c.think = now + 1200 + Math.random() * 3500;
    if (now < c.think) return;
    c.think = now + 900;
    const it = c.items[0], gap = (t) => t.q - r.q;
    const others = this.racers.filter((t) => t.id !== r.id && !t.finished);
    const ok = {
      boost: () => true,
      repair: () => c.hp < 70 || c.items.length > 1,
      shield: () => Math.random() < 0.4,
      bolt: () => others.some((t) => gap(t) > 8 && gap(t) < 130),
      wave: () => others.some((t) => Math.hypot(t.x - r.x, t.z - r.z) < 11),
      mine: () => others.some((t) => gap(t) < -6 && gap(t) > -70),
    }[it]();
    if (ok || Math.random() < 0.06) {
      this.use(now, r.id);
      c.think = now + 1500 + Math.random() * 3000;
    }
  }

  use(now, id) {
    const c = this.car(id), r = (this.racers || []).find((x) => x.id === id);
    if (!r || r.finished || !c.items.length || now < c.wreck) return;
    const power = c.items.shift();
    const ev = { type: 'fx', k: 'use', id, power, items: c.items };
    if (power === 'shield') {
      c.shield = now + SHIELD_MS;
      ev.ms = SHIELD_MS;
    } else if (power === 'repair') ev.hp = c.hp = 100;
    else if (power === 'bolt') {
      // летит в ближайшего соперника впереди
      let t = null;
      for (const o of this.racers) if (o.id !== id && !o.finished && o.q > r.q + 3 && o.q < r.q + 190 && (!t || o.q < t.q)) t = o;
      if (t) {
        ev.to = t.id;
        ev.ms = Math.round(Math.max(350, ((t.q - r.q) / 130) * 1000));
        this.bolts.push({ to: t.id, by: id, at: now + ev.ms });
      }
    } else if (power === 'mine') {
      const i = this.track.project(r.x, r.z).i, t = this.track.tan[i];
      const m = { id: this.next++, by: id, x: r.x - t.x * 4.5, y: r.y, z: r.z - t.z * 4.5, safe: now + 1500, till: now + MINE_LIFE };
      this.mines.push(m);
      if (this.mines.length > 14) this.mines[0].till = 0;
      ev.mine = { id: m.id, x: +m.x.toFixed(2), y: +m.y.toFixed(2), z: +m.z.toFixed(2) };
    }
    this.emit(ev);
    if (power === 'wave')
      for (const o of this.racers) {
        if (o.id === id || o.finished || Math.hypot(o.x - r.x, o.z - r.z) > 15) continue;
        this.hit(now, o.id, id, 'wave', Math.sign(o.off - r.off) || 1);
      }
  }

  hit(now, id, by, kind, side) {
    const c = this.car(id), r = (this.racers || []).find((x) => x.id === id);
    if (!r || r.finished || now < c.wreck) return;
    if (now < c.shield) {
      c.shield = 0;
      return this.emit({ type: 'fx', k: 'block', id, by });
    }
    c.hp -= DAMAGE[kind];
    const wreck = c.hp <= 0;
    if (wreck) {
      c.hp = 100;
      c.wreck = now + WRECK_MS;
      c.items = [];
    }
    this.emit({ type: 'fx', k: 'hit', id, by, kind, side, hp: c.hp, wreck: wreck ? 1 : 0, ms: WRECK_MS, items: c.items });
    this.onHit(id, wreck ? 'wreck' : kind, side);
  }
}
