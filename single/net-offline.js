// Офлайн-замена сервера: та же логика лобби/старта/финиша, но внутри браузера (один игрок)
import * as THREE from 'three';
import { Track, MAPS } from '../public/js/track.js';
import { BotField, makeBots, GRID } from '../public/js/bots.js';
import { RaceFlow } from '../public/js/raceflow.js';

// модели и текстура встроены в HTML как data-URL
const ASSETS = window.__ASSETS || {};
THREE.DefaultLoadingManager.setURLModifier((url) => {
  const m = url.match(/([a-z-]+\.glb|colormap\.png|[a-z0-9_]+\.jpg)$/i);
  return m && ASSETS[m[1]] ? ASSETS[m[1]] : url;
});

const COUNTDOWN_MS = 4000, RESULTS_MS = 10000;

export class Net {
  constructor() {
    this.handlers = {};
    this.offline = true; // без сервера: приглашения по ссылке недоступны
    this.me = null;
    this.phase = 'lobby';
    this.startAt = 0;
    this.seq = 0;
    this.botId = 0;
    this.canOnline = false; // отдельный файл без сервера: только офлайн
  }
  use() {}
  get open() {
    return true;
  }
  botStep() {
    const t = Date.now(), p = this.me;
    const dt = Math.min(0.25, (t - (this.botT || t)) / 1000);
    this.botT = t;
    if (t >= this.startAt) this.field.step(dt, p.state ? [Object.assign(p.state, { finished: p.finished, sim: p.state.y === 1 })] : [], (t - this.startAt) / 1000);
    if (this.phase === 'race')
      for (const b of this.field.done(this.laps)) {
        Object.assign(b, { finished: true, place: ++this.order, time: t - this.startAt });
        this.emit('finished', { id: b.id, time: b.time, place: b.place });
      }
    this.emit('snap', { t, players: this.field.states() });
  }
  connect() {
    return Promise.resolve();
  }
  on(type, fn) {
    (this.handlers[type] ??= []).push(fn);
  }
  // мир ещё готовится: сообщения ждут, порядок не меняется (то же самое в public/js/net.js)
  // hold() — копить; hold(true) — забрать накопленное и больше не копить; release(список) — раздать по порядку
  hold(take) {
    if (!take) return void (this.held ??= []);
    const list = this.held || [];
    this.held = null;
    return list;
  }
  release(list = []) {
    for (const [t, m] of list) this.emit(t, m);
  }
  emit(type, m) {
    if (this.held && type !== 'pong') return void this.held.push([type, m]);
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
      laps: this.laps,
      map: this.map,
      traffic: !!this.traffic,
      players: [...(this.bots || []), { id: p.id, name: p.name, color: p.color, model: p.model, look: p.look, ready: p.ready, racing: p.racing, finished: p.finished, place: p.place, time: p.time }],
    });
  }
  send(m) {
    const p = this.me;
    switch (m.type) {
      case 'join':
        this.map = m.room === 'FREE' ? 'bay' : m.room === 'DUSH' ? 'dushanbe' : m.map || 'day';
        this.phase = this.map === 'bay' || this.map === 'dushanbe' ? 'free' : 'lobby';
        this.laps = MAPS[this.map]?.laps || 3;
        this.me = { id: 'me', name: m.name, color: m.color, model: m.model, look: m.look, ready: false, racing: false, finished: false, place: 0, time: null };
        this.out({ type: 'welcome', id: 'me', map: this.map, serverTime: Date.now(), laps: this.laps });
        this.lobby();
        break;
      case 'state':
        if (p) p.state = m;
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
        this.field = new BotField(new Track(this.map), this.bots);
        this.traffic = typeof localStorage === 'undefined' || localStorage.getItem('nr_traffic') !== 'off';
        if (this.traffic) this.field.flow = new RaceFlow(this.field.track, this.startAt);
        this.order = 0;
        this.out({ type: 'countdown', startAt: this.startAt, slots: { me: GRID - 1 } });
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
        for (const x of this.field.rest(this.laps)) Object.assign(x.b, { finished: true, place: ++this.order, time: p.time + Math.max(0, x.left) * 1000 });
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
