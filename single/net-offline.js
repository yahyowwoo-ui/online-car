// Офлайн-замена сервера: та же логика лобби/старта/финиша, но внутри браузера (один игрок)
import * as THREE from 'three';
import { Track } from '../public/js/track.js';
import { BotField, makeBots, GRID } from '../public/js/bots.js';
import { PowerField } from '../public/js/powers.js';

// модели и текстура встроены в HTML как data-URL
const ASSETS = window.__ASSETS || {};
THREE.DefaultLoadingManager.setURLModifier((url) => {
  const m = url.match(/([a-z-]+\.glb|colormap\.png|[a-z0-9_]+\.jpg)$/i);
  return m && ASSETS[m[1]] ? ASSETS[m[1]] : url;
});

const LAPS = 3, COUNTDOWN_MS = 4000, RESULTS_MS = 10000;

export class Net {
  constructor() {
    this.handlers = {};
    this.offline = true; // без сервера: приглашения по ссылке недоступны
    this.me = null;
    this.phase = 'lobby';
    this.startAt = 0;
    this.seq = 0;
    this.botId = 0;
  }
  botStep() {
    const t = Date.now(), p = this.me;
    const dt = Math.min(0.25, (t - (this.botT || t)) / 1000);
    this.botT = t;
    if (t >= this.startAt) this.field.step(dt, p.state ? [Object.assign(p.state, { finished: p.finished })] : []);
    if (this.phase === 'race')
      for (const b of this.field.done(LAPS)) {
        Object.assign(b, { finished: true, place: ++this.order, time: t - this.startAt });
        this.emit('finished', { id: b.id, time: b.time, place: b.place });
      }
    if (this.powers && this.phase === 'race') {
      const st = this.field.states(), N = this.track.N, seg = this.track.seg, s = p.state;
      const rs = this.field.cars.map((c, i) => ({ id: c.b.id, x: st[i].p[0], y: st[i].p[1], z: st[i].p[2], q: c.q, off: c.off, bot: true, finished: c.b.finished }));
      if (s) rs.push({ id: 'me', x: s.p[0], y: s.p[1], z: s.p[2], q: (s.prog >= N ? s.prog - N : s.prog) * seg, off: 0, finished: p.finished });
      this.powers.step(t, rs);
    }
    this.emit('snap', { t, players: this.field.states() });
  }
  connect() {
    return Promise.resolve();
  }
  on(type, fn) {
    (this.handlers[type] ??= []).push(fn);
  }
  emit(type, m) {
    for (const fn of this.handlers[type] || []) fn(m);
  }
  out(m) {
    setTimeout(() => this.emit(m.type, m), 0);
  }
  lobby() {
    const p = this.me;
    this.out({
      type: 'lobby',
      phase: this.phase,
      startAt: this.startAt,
      laps: LAPS,
      players: [...(this.bots || []), { id: p.id, name: p.name, color: p.color, model: p.model, look: p.look, ready: p.ready, racing: p.racing, finished: p.finished, place: p.place, time: p.time }],
    });
  }
  send(m) {
    const p = this.me;
    switch (m.type) {
      case 'join':
        this.map = m.map === 'day' ? 'day' : 'city';
        this.track = new Track(this.map);
        this.me = { id: 'me', name: m.name, color: m.color, model: m.model, look: m.look, ready: false, racing: false, finished: false, place: 0, time: null };
        this.out({ type: 'welcome', id: 'me', map: this.map, serverTime: Date.now(), laps: LAPS });
        this.lobby();
        break;
      case 'state':
        if (p) p.state = m;
        break;
      case 'use':
        if (this.powers) this.powers.use(Date.now(), 'me');
        break;
      case 'ping':
        this.out({ type: 'pong', c: m.c, s: Date.now() });
        break;
      case 'ready': {
        if (!p || this.phase !== 'lobby') return;
        p.ready = !!m.value;
        if (!p.ready) return this.lobby();
        const seq = ++this.seq;
        this.phase = 'countdown';
        this.startAt = Date.now() + COUNTDOWN_MS;
        Object.assign(p, { racing: true, finished: false, place: 0, time: null });
        this.bots = makeBots(GRID - 1, () => 'b' + ++this.botId);
        this.bots.forEach((b, i) => (b.slot = i));
        this.field = new BotField((this.track), this.bots);
        this.order = 0;
        this.powers = this.map !== 'city' ? null : new PowerField(this.track, (ev) => {
          this.out(ev);
          if (ev.k === 'use' && ev.power === 'boost') for (const c of this.field.cars) if (c.b.id === ev.id) c.rush = 2.2;
        }, (id, kind, side) => this.field.hit(id, kind, side));
        this.out({ type: 'countdown', powers: this.powers ? 1 : 0, startAt: this.startAt, slots: { me: GRID - 1 } });
        clearInterval(this.botTimer);
        this.botTimer = setInterval(() => this.botStep(), 50);
        this.lobby();
        setTimeout(() => {
          if (seq !== this.seq || this.phase !== 'countdown') return;
          this.phase = 'race';
          this.lobby();
        }, COUNTDOWN_MS);
        break;
      }
      case 'finish': {
        if (!p || this.phase !== 'race' || p.finished) return;
        p.finished = true;
        p.place = ++this.order;
        p.time = Date.now() - this.startAt;
        this.out({ type: 'finished', id: 'me', time: p.time, place: p.place });
        this.phase = 'results';
        for (const x of this.field.rest(LAPS)) Object.assign(x.b, { finished: true, place: ++this.order, time: p.time + Math.max(0, x.left) * 1000 });
        this.out({ type: 'results', list: [p, ...this.bots].sort((a, b) => a.place - b.place).map(({ id, name, color, place, time }) => ({ id, name, color, place, time })) });
        this.lobby();
        const seq = this.seq;
        setTimeout(() => {
          if (seq !== this.seq) return;
          this.phase = 'lobby';
          clearInterval(this.botTimer);
          this.bots = [];
          Object.assign(p, { ready: false, racing: false, finished: false, place: 0, time: null });
          this.lobby();
        }, RESULTS_MS);
        break;
      }
    }
  }
}
