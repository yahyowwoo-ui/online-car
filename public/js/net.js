// Подключение к серверу игры через WebSocket
export class Net {
  constructor() {
    this.ws = null;
    this.open = false;
    this.handlers = {};
  }

  connect() {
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
      }, 15000);
      ws.onopen = () => {
        clearTimeout(timer);
        this.open = true;
        resolve();
      };
      ws.onerror = (e) => {
        if (!this.open) reject(e);
      };
      ws.onclose = (e) => {
        const was = this.open;
        this.open = false;
        if (was) this.emit('close', { reason: e.reason });
        else reject(new Error(e.reason || 'closed'));
      };
      ws.onmessage = (e) => {
        let m;
        try {
          m = JSON.parse(e.data);
        } catch {
          return;
        }
        if (m && typeof m.type === 'string') this.emit(m.type, m);
      };
    });
  }

  on(type, fn) {
    (this.handlers[type] ??= []).push(fn);
  }

  emit(type, m) {
    for (const fn of this.handlers[type] || []) fn(m);
  }

  send(obj) {
    if (this.open && this.ws.readyState === 1) this.ws.send(JSON.stringify(obj));
  }
}
