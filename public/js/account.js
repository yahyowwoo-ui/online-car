// Аккаунт игрока. Деньги и покупки считает сервер, здесь только показ, очередь отправки и вход.
// База не подключена или игра без сервера — acct.user пуст, и всё хранится в браузере, как раньше.
const get = (k) => {
  try {
    return JSON.parse(localStorage.getItem(k));
  } catch {
    return null;
  }
};
const put = (k, v) => {
  try {
    if (v === null) localStorage.removeItem(k);
    else localStorage.setItem(k, JSON.stringify(v));
  } catch {}
};
export const opId = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (x) => x.toString(16).padStart(2, '0')).join('');
export const levelOf = (xp) => {
  const n = Math.floor(Math.sqrt(xp / 250));
  return { level: n + 1, part: (xp - n * n * 250) / ((2 * n + 1) * 250) };
};

async function call(path, body, { wait = 9000, keep = false } = {}) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), wait);
  try {
    const r = await fetch(path, body === undefined ? { signal: c.signal, cache: 'no-store' } : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: c.signal, keepalive: keep });
    return { code: r.status, data: await r.json().catch(() => ({})) };
  } catch {
    return { code: 0, data: {} };
  } finally {
    clearTimeout(t);
  }
}

export class Account {
  // api: { apply(user, fresh), coins(n), snapshot(), local(), changed() }
  constructor(api) {
    this.api = api;
    this.on = false;
    this.google = this.nonce = this.ticket = null;
    this.user = null;
    this.ops = get('nr_ops') || []; // награды, которые сервер ещё не подтвердил
    this.sent = '';
    this.ready = window.__ASSETS || location.protocol === 'file:' ? Promise.resolve() : this.load();
    if (window.__ASSETS || location.protocol === 'file:') return;
    setInterval(() => (this.save(), this.flush()), 5000);
    addEventListener('visibilitychange', () => document.hidden && this.save(true));
    addEventListener('online', () => (this.stale ? this.load() : this.flush()));
  }

  async load() {
    const { code, data } = await call('/api/account');
    if (code === 200) return this.take(data);
    // сервер или база не ответили: играем с последним известным прогрессом, награды копятся в очереди
    const id = get('nr_acc');
    if (id && !this.user) this.user = { ...id, stale: true };
    this.on = !!id;
    this.stale = true;
    this.api.changed();
    clearTimeout(this.again);
    this.again = setTimeout(() => this.load(), 20000);
  }

  async take(data) {
    this.on = !!data.on;
    this.stale = false;
    if (!data.on) return this.api.changed();
    this.google = data.google;
    this.nonce = data.nonce || this.nonce;
    this.ticket = data.ticket;
    const prev = get('nr_acc');
    this.user = data.user;
    if (!data.user) {
      put('nr_acc', null);
      return this.api.changed();
    }
    // старый прогресс этого браузера переносим один раз на новый аккаунт
    if (!data.user.imported) {
      const r = await call('/api/import', this.api.local());
      if (r.code === 200 && r.data.user) (this.user = r.data.user), (this.ticket = r.data.ticket);
      this.sent = '';
    } else if (prev?.id !== data.user.id && !get('nr_backup')) put('nr_backup', { ...this.api.local(), t: Date.now() }); // прогресс, который был в браузере до входа, не теряем
    put('nr_acc', { id: this.user.id, number: this.user.number, google: this.user.google, xp: this.user.xp, name: this.user.name, place: this.user.place });
    const mine = prev?.id === this.user.id && get('nr_dirty'); // здесь есть несохранённые изменения — они новее
    this.api.apply(this.user, !data.user.imported || !!mine);
    this.api.changed();
    if (!mine && data.user.imported) this.sent = JSON.stringify(this.api.snapshot());
    this.flush();
  }

  // первый выход в игру без входа: создаём гостя
  async guest() {
    await Promise.race([this.ready, new Promise((r) => setTimeout(r, 4000))]);
    if (!this.on || this.user || this.stale) return;
    const { code, data } = await call('/api/guest', {}, { wait: 6000 });
    if (code === 200) await this.take(data);
  }
  async signIn(credential) {
    const { code, data } = await call('/api/google', { credential }, { wait: 15000 });
    if (code !== 200) return code === 401 ? 'google' : 'net';
    this.nonce = null; // код одноразовый: для следующего входа сервер выдаст новый
    await this.take(data);
    return data.user.how || 'known';
  }
  async signOut() {
    await this.save();
    const { code } = await call('/api/logout', {});
    if (code !== 200) return false;
    put('nr_acc', null);
    return true;
  }

  // награда: показываем сразу, сервер проверяет и присылает настоящий баланс
  earn(info) {
    if (!this.user) return;
    this.ops.push({ ...info, op: opId(), u: this.user.id });
    if (this.ops.length > 200) this.ops.shift();
    put('nr_ops', this.ops);
    this.flush();
  }
  async flush() {
    if (this.busy || !this.user || this.user.stale) return;
    this.busy = true;
    try {
      let j;
      while ((j = this.ops.find((x) => x.u === this.user.id))) {
        const { u, ...body } = j, r = await call('/api/earn', body);
        if (r.code === 0 || r.code === 429 || r.code >= 500) break; // повторим позже с тем же номером
        if (r.code === 401) return this.load();
        this.ops.splice(this.ops.indexOf(j), 1);
        put('nr_ops', this.ops);
        if (r.code === 200) this.wallet(r.data);
      }
    } finally {
      this.busy = false;
    }
  }
  wallet(m) {
    if (!this.user || !Number.isFinite(m.coins)) return;
    if (m.xp !== undefined) this.user.xp = m.xp;
    // пока есть неподтверждённые награды, показываем их сверху; последний ответ всё выравнивает
    if (!this.ops.some((x) => x.u === this.user.id)) this.api.coins(m.coins);
    this.api.changed();
  }
  buy(car, stat, from) {
    return this.spend('/api/buy', { op: opId(), car, stat, from });
  }
  // ремонт зон k (damage.js); цену назначает сервер
  repair(k) {
    return this.spend('/api/repair', { op: opId(), k });
  }
  async spend(path, body) {
    if (this.user?.stale) return { result: 'net' };
    for (let i = 0; i < 3; i++) {
      const r = await call(path, body);
      if (r.code === 200) return this.wallet(r.data), r.data;
      if (r.code && r.code < 500) break;
      await new Promise((f) => setTimeout(f, 600));
    }
    this.load(); // не знаем, прошла ли покупка, — спрашиваем настоящее состояние
    return { result: 'net' };
  }

  async save(leaving) {
    if (!this.user || this.user.stale || this.saving) return;
    const s = JSON.stringify(this.api.snapshot());
    if (s === this.sent) return;
    this.saving = true;
    put('nr_dirty', 1);
    const { code } = await call('/api/save', JSON.parse(s), { keep: leaving });
    this.saving = false;
    if (code === 200) (this.sent = s), put('nr_dirty', null);
  }
}
