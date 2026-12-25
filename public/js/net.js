// Подключение к серверу игры через WebSocket
import { Net as OfflineNet } from '../../single/net-offline.js';

class OnlineNet {
  constructor() {
    this.ws = null;
    this.open = false;
    this.handlers = {};
    this.heard = 0; // когда пришло последнее сообщение
  }

  // уже подключаемся (список комнат и «Войти» могут нажать почти сразу) — ждём то же соединение
  connect(wait = 15000) {
    if (this.pending) return this.pending;
    const p = this.dial(wait).finally(() => (this.pending = null));
    return (this.pending = p);
  }

  dial(wait) {
    return new Promise((resolve, reject) => {
      const proto = location.protocol === 'https:' ? 'wss' : 'ws';
      const ws = (this.ws = new WebSocket(`${proto}://${location.host}`));
      // сеть «зависла» (плохой Wi-Fi, школьный прокси) — не ждём вечно
      const timer = setTimeout(() => {
        if (this.open) return;
        reject(new Error('timeout'));
        try {
          ws.close();
        } catch {}
      }, wait);
      ws.onopen = () => {
        clearTimeout(timer);
        if (ws !== this.ws) return ws.close();
        this.open = true;
        this.heard = Date.now();
        resolve();
      };
      ws.onerror = (e) => {
        if (!this.open) reject(e);
      };
      ws.onclose = (e) => {
        if (ws !== this.ws) return reject(new Error('replaced'));
        const was = this.open;
        this.open = false;
        if (was) this.emit('close', { reason: e.reason });
        else reject(new Error(e.reason || 'closed'));
      };
      ws.onmessage = (e) => {
        if (ws !== this.ws) return;
        this.heard = Date.now();
        let m;
        try {
          m = JSON.parse(e.data);
        } catch {
          return;
        }
        if (!m || typeof m.type !== 'string') return;
        // мир ещё готовится — сообщения ждут своей очереди, порядок не меняется
        if (this.held && m.type !== 'pong') this.held.push(m);
        else this.emit(m.type, m);
      };
    });
  }

  // закрыть без события «close»
  quiet() {
    const ws = this.ws;
    this.ws = null;
    this.open = false;
    if (ws) ws.close();
  }

  // соединение «зависло»: не ждём, пока браузер это заметит
  drop() {
    const ws = this.ws;
    if (!this.open) return;
    this.ws = null;
    this.open = false;
    try {
      ws.close();
    } catch {}
    this.emit('close', {});
  }

  on(type, fn) {
    (this.handlers[type] ??= []).push(fn);
  }

  // hold() — копить; hold(true) — забрать накопленное и больше не копить; release(список) — раздать по порядку
  hold(take) {
    if (!take) return void (this.held ??= []);
    const list = this.held || [];
    this.held = null;
    return list;
  }
  release(list = []) {
    for (const m of list) this.emit(m.type, m);
  }
  emit(type, m) {
    for (const fn of this.handlers[type] || []) fn(m);
  }

  send(obj) {
    if (this.open && this.ws.readyState === 1) this.ws.send(JSON.stringify(obj));
  }
}

// Переключатель: онлайн (сервер) или офлайн (вся гонка в браузере, с ботами). Игра подписывается один раз — на оба
export class Net {
  constructor() {
    this.online = new OnlineNet();
    this.local = new OfflineNet();
    this.cur = this.online;
    this.canOnline = true;
  }
  use(mode) {
    this.cur = mode === 'offline' ? this.local : this.online;
  }
  get offline() {
    return this.cur.offline === true;
  }
  get open() {
    return this.cur.open;
  }
  get heard() {
    return this.cur.heard;
  }
  on(type, fn) {
    this.online.on(type, fn);
    this.local.on(type, fn);
  }
  hold(take) {
    return this.cur.hold(take);
  }
  release(list) {
    this.cur.release(list);
  }
  emit(type, m) {
    this.cur.emit(type, m);
  }
  connect(wait) {
    return this.cur.connect(wait);
  }
  send(m) {
    this.cur.send(m);
  }
  drop() {
    if (this.cur.drop) this.cur.drop();
  }
  quiet() {
    if (this.cur.quiet) this.cur.quiet();
  }
}
