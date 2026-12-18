// Офлайн-замена сервера: та же логика лобби/старта/финиша, но внутри браузера (один игрок)
import * as THREE from 'three';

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
      players: [{ id: p.id, name: p.name, color: p.color, model: p.model, look: p.look, ready: p.ready, racing: p.racing, finished: p.finished, place: p.place, time: p.time }],
    });
  }
  send(m) {
    const p = this.me;
    switch (m.type) {
      case 'join':
        this.me = { id: 'me', name: m.name, color: m.color, model: m.model, look: m.look, ready: false, racing: false, finished: false, place: 0, time: null };
        this.out({ type: 'welcome', id: 'me', serverTime: Date.now(), laps: LAPS });
        this.lobby();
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
        this.out({ type: 'countdown', startAt: this.startAt, slots: { me: 0 } });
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
        p.place = 1;
        p.time = Date.now() - this.startAt;
        this.out({ type: 'finished', id: 'me', time: p.time, place: 1 });
        this.phase = 'results';
        this.out({ type: 'results', list: [{ id: 'me', name: p.name, color: p.color, place: 1, time: p.time }] });
        this.lobby();
        const seq = this.seq;
        setTimeout(() => {
          if (seq !== this.seq) return;
          this.phase = 'lobby';
          Object.assign(p, { ready: false, racing: false, finished: false, place: 0, time: null });
          this.lobby();
        }, RESULTS_MS);
        break;
      }
    }
  }
}
