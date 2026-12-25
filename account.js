'use strict';
// Аккаунты и кошелёк. Работает, только если владелец задал ключи в окружении:
//   SUPABASE_URL, SUPABASE_SECRET_KEY — база;  GOOGLE_CLIENT_ID — вход через Google (необязательно).
// Без ключей игра работает как раньше: прогресс в браузере.
const crypto = require('crypto');

// значение часто копируют с кавычками, пробелами или хвостом /rest/v1/ — это не ошибка
const env = (k) => (process.env[k] || '').trim().replace(/^(["'])(.*)\1$/, '$2').trim();
const URL_ = (/^https?:\/\/[^\s/?#]+/.exec(env('SUPABASE_URL')) || [''])[0];
const KEY = env('SUPABASE_SECRET_KEY');
const GOOGLE = env('GOOGLE_CLIENT_ID');
// у ключа старого образца роль записана внутри: публичный (anon) не подойдёт
const roleOf = (k) => { try { return JSON.parse(Buffer.from(k.split('.')[1], 'base64url')).role; } catch { return null; } };
// что именно не так с ключами: в /api/status видно только это слово, само значение — никогда
const keys = {
  url: !env('SUPABASE_URL') ? 'missing' : URL_ ? 'ok' : 'bad',
  secret: !KEY ? 'missing' : KEY.startsWith('sb_publishable_') || roleOf(KEY) === 'anon' ? 'public' : KEY.length > 20 && !/\s/.test(KEY) ? 'ok' : 'bad',
  google: !GOOGLE ? 'missing' : /\.apps\.googleusercontent\.com$/.test(GOOGLE) ? 'ok' : 'bad',
};
const on = keys.url === 'ok' && keys.secret === 'ok';

const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const rnd = () => crypto.randomBytes(32).toString('base64url');
const isTok = (s) => typeof s === 'string' && /^[\w-]{43}$/.test(s);
const isOp = (s) => typeof s === 'string' && /^[\w-]{8,40}$/.test(s);
const num = (v, lo, hi) => (typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : null);
const STATS = ['v', 'a', 't', 'b', 'g', 'd'];
const MISSION = /^(s[1-7]|d[1-5]|r[1-6]|g1|ts[0-3]|tr[0-9])$/;
const PLACES = [300, 220, 170, 130, 100, 80];
const DAY = { km: 6000, drift: 8000, solo: 3000 }; // предел повторяемых наград за сутки

class DbError extends Error {}
// когда база в последний раз ответила и когда нет: /api/status показывает правду, а не наличие ключей
const seen = { ok: 0, bad: 0, ask: 0 };
function alive() {
  if (!on) return false;
  if (Date.now() - Math.max(seen.ok, seen.ask) > 60000) (seen.ask = Date.now()), rpc('game_session', { p_hash: sha('status') }, 1).catch(() => {});
  return seen.ok > seen.bad;
}
// У каждой операции свой номер, поэтому повтор после обрыва безопасен
async function rpc(fn, args, tries = 2) {
  const head = { apikey: KEY, 'Content-Type': 'application/json' };
  if (KEY.startsWith('eyJ')) head.Authorization = 'Bearer ' + KEY; // ключ старого образца
  let last;
  for (let i = 0; i < tries; i++) {
    if (i) await new Promise((r) => setTimeout(r, 400 * i));
    let r;
    try {
      r = await fetch(`${URL_}/rest/v1/rpc/${fn}`, { method: 'POST', headers: head, body: JSON.stringify(args), signal: AbortSignal.timeout(7000) });
    } catch (e) {
      last = e;
      continue;
    }
    if (r.ok) {
      seen.ok = Date.now();
      return r.status === 204 ? null : r.json().catch(() => null);
    }
    last = new DbError(`${fn}: ${r.status} ${(await r.text().catch(() => '')).slice(0, 200)}`);
    if (r.status < 500) break;
  }
  seen.bad = Date.now();
  console.error('База:', last.message);
  throw last;
}

let google = null;
async function googleSub(credential, nonce) {
  if (!GOOGLE || typeof credential !== 'string' || credential.length > 4096) return null;
  const { OAuth2Client } = require('google-auth-library');
  google ??= new OAuth2Client();
  try {
    const p = (await google.verifyIdToken({ idToken: credential, audience: GOOGLE })).getPayload();
    return p && p.sub && nonce && p.nonce === nonce ? p.sub : null;
  } catch {
    return null;
  }
}

// ---------- куки и заголовки ----------
const cookies = (req) => Object.fromEntries((req.headers.cookie || '').split(';').map((s) => s.trim().split('=')).filter((x) => x.length === 2));
const secure = (req) => req.headers['x-forwarded-proto'] === 'https';
const cookie = (req, name, v, days = 180) => `${name}=${v}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${v ? days * 86400 : 0}${secure(req) ? '; Secure' : ''}`;
// чужой сайт не должен менять прогресс от имени игрока
function sameSite(req) {
  try {
    return new URL(req.headers.origin).host === req.headers.host;
  } catch {
    return false;
  }
}
const readBody = (req) =>
  new Promise((ok, no) => {
    let s = '';
    req.setEncoding('utf8');
    req.on('data', (d) => {
      s += d;
      if (s.length > 20000) no(new Error('big')), req.destroy();
    });
    req.on('end', () => {
      try {
        const o = JSON.parse(s || '{}');
        if (o && typeof o === 'object' && !Array.isArray(o)) ok(o);
        else no(new Error('json'));
      } catch (e) {
        no(e);
      }
    });
    req.on('error', no);
  });

// ограничение частоты: ключ → [сколько, когда обнулить]
const hits = new Map();
function limit(key, max, ms) {
  const t = Date.now(), h = hits.get(key);
  if (!h || h[1] < t) return hits.set(key, [1, t + ms]), true;
  return ++h[0] <= max;
}
setInterval(() => {
  const t = Date.now();
  for (const [k, h] of hits) if (h[1] < t) hits.delete(k);
  for (const [k, x] of tickets) if (x.till < t) tickets.delete(k);
  for (const [k, x] of known) if (x.till < t) known.delete(k);
  for (const [k, x] of trail) if (t - x.t > 3600e3) trail.delete(k);
}, 60000).unref();
const ipOf = (req) => String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim().slice(0, 60);

// пропуск для игрового соединения: WebSocket узнаёт игрока по нему, а не по куки
const tickets = new Map();
function ticketFor(user) {
  const t = rnd();
  tickets.set(t, { user, till: Date.now() + 12 * 3600e3 });
  return t;
}
const userOf = (t) => (typeof t === 'string' && tickets.get(t)?.till > Date.now() ? tickets.get(t).user : null);

// ключ входа → игрок; ненадолго помним, чтобы не спрашивать базу на каждое действие
const known = new Map();
async function whoIs(tok) {
  if (!isTok(tok)) return null;
  const h = sha(tok), k = known.get(h);
  if (k && k.till > Date.now()) return k.user;
  const st = await rpc('game_session', { p_hash: h });
  if (!st) return null;
  known.set(h, { user: st.id, till: Date.now() + 600e3 });
  return st.id;
}

// ---------- что игрок правда проехал в открытом мире (по сообщениям о положении) ----------
const proof = require('./proof.js');
const trail = new Map(); // игрок → что сервер видел сам (proof.js)
const trailOf = (u) => trail.get(u) || trail.set(u, proof.fresh()).get(u);
function moved(user, pos, yaw, ct, map) {
  if (trail.size > 5000) for (const [u, x] of trail) if (Date.now() - x.t > 3600e3) trail.delete(u);
  proof.seen(trailOf(user), map, pos, yaw, ct, Date.now());
}

module.exports = function account({ push, cleanName, cleanLook, cleanTune, version }) {
  // награда не дошла до базы — держим в очереди и повторяем с тем же номером операции
  const queue = [];
  async function flush() {
    if (flush.busy) return;
    flush.busy = true;
    try {
      while (queue.length) {
        const j = queue[0];
        try {
          push(j.user, { type: 'wallet', ...(await rpc(j.fn, j.args)) });
        } catch (e) {
          if (!(e instanceof DbError) || / 5\d\d /.test(e.message)) break;
        }
        queue.shift();
      }
    } finally {
      flush.busy = false;
    }
  }
  if (on) setInterval(flush, 15000).unref();
  // бесплатная база засыпает без обращений: два раза в сутки спрашиваем её сами
  if (on) setInterval(() => rpc('game_session', { p_hash: sha('wake') }, 1).catch(() => {}), 12 * 3600e3).unref();

  const boot = rnd().slice(0, 8); // номера заездов не повторятся и после перезапуска сервера
  function raceReward(user, room, seq, map, place, time) {
    if (!on || !user) return;
    if (queue.length > 500) queue.shift();
    queue.push({ user, fn: 'game_race', args: { p_user: user, p_op: `race:${boot}:${room}:${seq}`, p_board: 'race:' + map, p_amount: place ? PLACES[place - 1] ?? 60 : 30, p_time: place && time ? Math.round(time) : 0 } });
    flush();
  }

  function savePlace(user, map, st) {
    if (!on || !user || !st) return;
    const p = st.w ? [st.w[0], 0, st.w[1]] : st.p;
    rpc('game_save', { p_user: user, p: { place: { map, x: Math.round(p[0] * 10) / 10, z: Math.round(p[2] * 10) / 10 } } }, 1).catch(() => {});
  }

  // чистим всё, что прислал браузер: в базу попадают только известные поля
  function cleanSave(m) {
    const o = {};
    if (typeof m.name === 'string' && m.name.trim()) o.name = cleanName(m.name);
    if (typeof m.car === 'string' && /^[a-z0-9-]{1,24}$/.test(m.car)) o.car = m.car;
    if (m.look && typeof m.look === 'object') {
      const { tune, ...look } = cleanLook(m.look);
      o.look = look;
    }
    if (m.tunes && typeof m.tunes === 'object') {
      o.tunes = {};
      for (const k of Object.keys(m.tunes).slice(0, 20)) if (/^[a-z0-9-]{1,24}$/.test(k)) o.tunes[k] = cleanTune(m.tunes[k]);
    }
    if (m.settings && typeof m.settings === 'object') {
      o.settings = {};
      for (const [k, v] of Object.entries(m.settings).slice(0, 20)) if (/^[a-z]{1,8}$/.test(k) && /^[\w.]{1,12}$/.test(String(v))) o.settings[k] = String(v);
    }
    return o;
  }
  function cleanImport(m) {
    const o = { coins: Math.floor(num(m.coins, 0, 50000) ?? 500), ups: {}, missions: {} };
    for (const [car, s] of Object.entries(m.ups && typeof m.ups === 'object' ? m.ups : {}).slice(0, 20)) {
      if (!/^[a-z0-9-]{1,24}$/.test(car) || !s || typeof s !== 'object') continue;
      o.ups[car] = {};
      for (const k of STATS) if (num(Number(s[k]), 0, 5)) o.ups[car][k] = Math.floor(num(Number(s[k]), 0, 5));
    }
    for (const [id, b] of Object.entries(m.best && typeof m.best === 'object' ? m.best : {}).slice(0, 60))
      if (MISSION.test(id) && b && num(b.v, 0, 1e6) !== null) o.missions[id] = { v: num(b.v, 0, 1e6), n: Math.floor(num(b.n, 0, 3) ?? 0) };
    for (const k of Array.isArray(m.found) ? m.found.slice(0, 40) : []) if (Number.isInteger(k) && k >= 0 && k < 40) o.missions['shard' + k] = { v: 0, n: 1 };
    return o;
  }

  async function earn(user, m) {
    if (!isOp(m.op)) return null;
    const x = trailOf(user), args = { p_user: user, p_op: 'e:' + m.op };
    if (m.kind === 'km') {
      if (x.km < 950) return rpc('game_brief', { p_user: user }); // столько не проехано — не платим
      x.km -= 950;
      return rpc('game_earn', { ...args, p_kind: 'km', p_amount: 50, p_day: DAY.km });
    }
    if (m.kind === 'drift') {
      const n = Math.floor(Math.min(num(m.n, 0, 400) ?? 0, (x.drift / 20) * 1.3)); // занос, который сервер видел сам: 20 очков — монета
      x.drift = Math.max(0, x.drift - n * 20);
      if (n < 1) return rpc('game_brief', { p_user: user });
      return rpc('game_earn', { ...args, p_kind: 'drift', p_amount: n, p_day: DAY.drift });
    }
    if (m.kind === 'solo') {
      // заезд с ботами без интернета сервер не видит: платим по местам, но не чаще 10 раз за 10 минут и с пределом за сутки
      if (!limit('solo' + user, 10, 600000)) return rpc('game_brief', { p_user: user });
      const p = Math.floor(num(m.n, 0, 14) ?? 0);
      return rpc('game_earn', { ...args, p_kind: 'solo', p_amount: p ? PLACES[p - 1] ?? 60 : 30, p_day: DAY.solo });
    }
    if (m.kind === 'mission') {
      const id = String(m.id), shard = /^shard([0-9]|[1-3][0-9])$/.test(id);
      if (!shard && !MISSION.test(id)) return null;
      const said = shard ? 0 : num(m.v, 0, 1e6);
      if (said === null) return null;
      // звёзды считает сервер по своей записи, число звёзд из браузера не берём
      const seen = proof.check(x, id, said, Date.now());
      if (!seen) return rpc('game_brief', { p_user: user });
      const { stars, v } = seen;
      const t = Date.now(), again = !shard && stars > 0 && t - (x.rep[id] || 0) > 45000;
      if (again) x.rep[id] = t;
      return rpc('game_mission', { p_user: user, p_id: id, p_stars: stars, p_value: v, p_lower: /^(r|g|tr)/.test(id), p_op: 'e:' + m.op, p_repeat: again ? 40 * stars : 0 });
    }
    return null;
  }

  async function api(req, res, path) {
    const end = (code, o, set = []) => {
      const h = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
      if (set.length) h['Set-Cookie'] = set;
      res.writeHead(code, h);
      res.end(JSON.stringify(o));
    };
    if (!on) return end(200, { on: false });
    const ck = cookies(req), s = ck.nr_s, full = (st) => ({ on: true, google: GOOGLE || null, version, user: st, ticket: st ? ticketFor(st.id) : null });
    try {
      if (req.method === 'GET') {
        if (path !== '/api/account') return end(404, {});
        const st = isTok(s) ? await rpc('game_session', { p_hash: sha(s) }) : null;
        const nonce = isTok(ck.nr_n) ? ck.nr_n : rnd();
        return end(200, { ...full(st), nonce }, [cookie(req, 'nr_n', nonce, 1), ...(st ? [cookie(req, 'nr_s', s)] : [])]);
      }
      if (req.method !== 'POST') return end(405, {});
      if (!sameSite(req) || !/^application\/json/.test(req.headers['content-type'] || '')) return end(403, { error: 'origin' });
      if (!limit('ip' + ipOf(req), 240, 60000)) return end(429, { error: 'often' });
      const m = await readBody(req);

      if (path === '/api/guest') {
        const old = isTok(s) ? await rpc('game_session', { p_hash: sha(s) }) : null;
        if (old) return end(200, full(old));
        if (!limit('guest' + ipOf(req), 20, 3600e3)) return end(429, { error: 'often' });
        const t = rnd();
        return end(200, full(await rpc('game_guest', { p_hash: sha(t) }, 1)), [cookie(req, 'nr_s', t)]);
      }
      if (path === '/api/google') {
        if (!limit('google' + ipOf(req), 20, 600e3)) return end(429, { error: 'often' });
        const sub = await googleSub(m.credential, ck.nr_n);
        if (!sub) return end(401, { error: 'google' });
        const t = rnd(), st = await rpc('game_google', { p_sub: sub, p_new: sha(t), p_old: isTok(s) ? sha(s) : null }, 1);
        const set = [cookie(req, 'nr_s', t), cookie(req, 'nr_n', '')];
        if (isTok(s)) known.delete(sha(s));
        // на устройстве был свой гость, а открылся другой аккаунт: ключ гостя храним, он вернётся после выхода
        if (st.how === 'known' && isTok(s) && !isTok(ck.nr_g)) {
          const g = await rpc('game_session', { p_hash: sha(s) });
          if (g && !g.google) set.push(cookie(req, 'nr_g', s));
        }
        return end(200, full(st), set);
      }
      if (path === '/api/logout') {
        if (isTok(s)) {
          await rpc('game_logout', { p_hash: sha(s) });
          known.delete(sha(s));
        }
        const g = isTok(ck.nr_g) ? await rpc('game_session', { p_hash: sha(ck.nr_g) }) : null;
        return end(200, full(g), [cookie(req, 'nr_s', g ? ck.nr_g : ''), cookie(req, 'nr_g', '')]);
      }

      const user = await whoIs(s);
      if (!user) return end(401, { error: 'login' });
      if (!limit('u' + user, 120, 60000)) return end(429, { error: 'often' });
      if (path === '/api/import') return end(200, full(await rpc('game_import', { p_user: user, p: cleanImport(m) })));
      if (path === '/api/save') {
        await rpc('game_save', { p_user: user, p: cleanSave(m) });
        return end(200, { ok: true });
      }
      let r = null;
      // ремонт: браузер присылает только что чинить, цену считаем здесь — 15 монет за ступень каждой зоны (damage.js → PRICE)
      if (path === '/api/repair') {
        if (!isOp(m.op) || !Number.isInteger(m.k) || m.k < 1 || m.k > 0xffffff) return end(400, { error: 'bad' });
        let cost = 0;
        for (let z = 0; z < 8; z++) cost += ((m.k >> (z * 3)) & 7) * 15;
        r = await rpc('game_repair', { p_user: user, p_op: 'f:' + m.op, p_cost: cost });
      }
      if (path === '/api/earn') r = await earn(user, m);
      else if (path === '/api/buy' && isOp(m.op) && typeof m.car === 'string') {
        if (m.stat === undefined) r = await rpc('game_buy_car', { p_user: user, p_op: 'b:' + m.op, p_car: m.car.slice(0, 24) });
        else if (STATS.includes(m.stat) && Number.isInteger(m.from)) r = await rpc('game_buy_upgrade', { p_user: user, p_op: 'b:' + m.op, p_car: m.car.slice(0, 24), p_stat: m.stat, p_from: num(m.from, 0, 5) });
      }
      if (!r) return end(400, { error: 'bad' });
      push(user, { type: 'wallet', coins: r.coins, xp: r.xp }); // второе открытое устройство видит новый баланс сразу
      return end(200, r);
    } catch (e) {
      if (!res.headersSent) end(e instanceof SyntaxError || e.message === 'json' || e.message === 'big' ? 400 : 503, { error: 'db' });
    }
  }

  if (on) alive();
  return { on, alive, google: !!GOOGLE, keys, api, userOf, raceReward, savePlace, moved, waiting: () => queue.length };
};
