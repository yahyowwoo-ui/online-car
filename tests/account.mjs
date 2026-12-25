// Аккаунты целиком: настоящий сервер игры + настоящий Postgres на этом компьютере. node tests/account.mjs
import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { openDb, serve } from './pglocal.mjs';
const WebSocket = createRequire(import.meta.url)('ws');
const P = 4020, D = 4021, U = 'http://localhost:' + P, KEY = 'test-secret-key-for-local-db', CID = 'test.apps.googleusercontent.com';
const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
const sl = (ms) => new Promise((r) => setTimeout(r, ms)), out = [];
const ok = (c, t, x = '') => (out.push(!!c), console.log(c ? 'OK  ' : 'FAIL', t, x));
const db = await openDb(), base = serve(db, D, KEY);
let log = '', srv;
const start = async () => {
  srv = spawn('node', ['-r', './tests/fakegoogle.cjs', 'server.js'], { env: { ...process.env, PORT: P, SUPABASE_URL: 'http://localhost:' + D, SUPABASE_SECRET_KEY: KEY, GOOGLE_CLIENT_ID: CID, TEST_PUB: publicKey.export({ type: 'spki', format: 'pem' }) } });
  srv.stderr.on('data', (d) => (log += d));
  for (let i = 0; i < 40; i++) { await sl(150); if (await fetch(U + '/api/ping').then((r) => r.ok, () => false)) return; }
};
const op = () => crypto.randomBytes(12).toString('hex');
class Dev { // устройство: свои куки
  constructor() { this.ck = {}; }
  async go(path, body, head = {}) {
    const r = await fetch(U + path, { method: body === undefined ? 'GET' : 'POST', headers: { cookie: Object.entries(this.ck).map((x) => x.join('=')).join('; '), ...(body === undefined ? {} : { 'content-type': 'application/json', origin: U }), ...head }, body: body === undefined ? undefined : JSON.stringify(body) });
    for (const c of r.headers.getSetCookie()) { const [, k, v] = /^(\w+)=([^;]*)/.exec(c); if (v) this.ck[k] = v; else delete this.ck[k]; this.raw = c; }
    const d = await r.json().catch(() => ({}));
    return Object.assign(d, { code: r.status });
  }
  async token(sub, o = {}) {
    const n = (await this.go('/api/account')).nonce, t = Math.floor(Date.now() / 1000), b = (x) => Buffer.from(JSON.stringify(x)).toString('base64url');
    const s = b({ alg: 'RS256', kid: 't1', typ: 'JWT' }) + '.' + b({ iss: 'https://accounts.google.com', aud: CID, sub, nonce: n, iat: t, exp: t + 600, ...o });
    return s + '.' + crypto.sign('sha256', Buffer.from(s), o.key || privateKey).toString('base64url');
  }
}
await start();
const a = new Dev();
let r = await a.go('/api/account'); ok(r.on && r.user === null && r.google === CID, 'без входа: аккаунта нет');
r = await a.go('/api/guest', {}); const uid = r.user.id; ok(r.user.coins === 500 && /HttpOnly; SameSite=Lax/.test(a.raw), 'гость создан, ключ недоступен скриптам');
ok(!JSON.stringify(r).includes(KEY), 'секретный ключ в ответах не появляется');
r = await a.go('/api/import', { coins: 900, ups: { sport: { v: 2 } }, best: { s1: { v: 160, n: 1 } }, found: [3, 4] }); ok(r.user.coins === 900 && r.user.ups.sport.v === 2 && r.user.found.length === 2, 'старый прогресс перенесён');
r = await a.go('/api/import', { coins: 50000 }); ok(r.user.coins === 900, 'повторный перенос не добавляет монет');
const one = op(), many = await Promise.all(Array.from({ length: 6 }, () => a.go('/api/buy', { op: one, car: 'sport', stat: 'a', from: 0 }))); ok(many.every((x) => x.result === 'ok') && (await a.go('/api/account')).user.coins === 750, '6 одинаковых покупок сразу: списано один раз');
const race = await Promise.all(Array.from({ length: 5 }, () => a.go('/api/buy', { op: op(), car: 'sport', stat: 'b', from: 0 }))); ok(race.filter((x) => x.result === 'ok').length === 1 && (await a.go('/api/account')).user.coins === 600, '5 разных покупок одной ступени сразу: прошла одна');
r = await a.go('/api/buy', { op: op(), car: 'ferrari', stat: 'v', from: 0 }); ok(r.result === 'notOwned', 'чужая машина: отказ');
r = await a.go('/api/save', { name: 'Рустам<b>', coins: 1e9, xp: 1e9, car: 'jeep', settings: { sens: '1.2', evil: '<script>' }, tunes: { jeep: { neon: 'zzz' } } }); r = await a.go('/api/account'); ok(r.user.coins === 600 && r.user.name === 'Рустамb' && r.user.car === 'jeep' && r.user.settings.sens === '1.2' && !r.user.settings.evil, 'сохранение чистит данные и не меняет деньги');
r = await a.go('/api/earn', { op: op(), kind: 'km' }); ok(r.coins === 600, 'километр без езды не оплачен');
r = await a.go('/api/earn', { op: op(), kind: 'drift', n: 400 }); ok(r.coins === 600, 'дрифт без езды не оплачен');
r = await a.go('/api/earn', { op: op(), kind: 'money', n: 9999 }); ok(r.code === 400, 'выдуманная награда: отказ');
r = await a.go('/api/earn', { op: op(), kind: 'mission', id: 's1', stars: 3, v: 400 }); ok(r.coins === 600, 'радар, мимо которого не ехали, не оплачен', r.coins);
const ws = async (d, room = 'DUSH') => { const t = (await d.go('/api/account')).ticket, w = new WebSocket('ws://localhost:' + P), got = []; w.on('message', (x) => got.push(JSON.parse(x))); await new Promise((f) => w.on('open', f)); w.send(JSON.stringify({ type: 'join', name: 'Т', room, acc: t })); await sl(200); return { w, got }; };
const F = await ws(a, 'FREE'); for (let z = 250; z < 420; z += 5.2) { F.w.send(JSON.stringify({ type: 'state', p: [561.6, 0, z], r: 0, s: 52, prog: 0 })); await sl(100); } F.w.close();
const m1 = op(); await a.go('/api/earn', { op: m1, kind: 'mission', id: 's1', stars: 2, v: 160 }); r = await a.go('/api/earn', { op: m1, kind: 'mission', id: 's1', stars: 2, v: 160 }); ok(r.coins === 600 + 300 + 80, 'новая звезда и повтор оплачены, повторная отправка нет', r.coins);
r = await a.go('/api/buy', { op: op(), car: 'sport', stat: 'v', from: 2 }, { origin: 'https://evil.example' }); ok(r.code === 403, 'запрос с чужого сайта отклонён');
r = await new Dev().go('/api/buy', { op: op(), car: 'sport', stat: 'v', from: 0 }); ok(r.code === 401, 'без входа купить нельзя');
// езда в открытом мире
const A = await ws(a); let x = 0; const drive = setInterval(() => A.w.send(JSON.stringify({ type: 'state', p: [(x += 10), 0, 5], r: 0, s: 80, prog: 0 })), 100);
while (x < 1150) await sl(100); clearInterval(drive); await sl(100);
const before = (await a.go('/api/account')).user.coins; r = await a.go('/api/earn', { op: op(), kind: 'km' }); ok(r.coins === before + 50, 'проехал километр: +50', Math.round(x) + ' м');
r = await a.go('/api/earn', { op: op(), kind: 'km' }); ok(r.coins === before + 50, 'за тот же километр второй раз не платим');
await sl(200); ok(A.got.some((m) => m.type === 'wallet' && m.coins === before + 50), 'открытая игра получила новый баланс');
// Google
r = await a.go('/api/google', { credential: 'мусор' }); ok(r.code === 401, 'мусор вместо токена: отказ');
const wrong = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 }).privateKey;
r = await a.go('/api/google', { credential: await a.token('g1', { key: wrong }) }); ok(r.code === 401, 'поддельная подпись: отказ');
r = await a.go('/api/google', { credential: await a.token('g1', { aud: 'other' }) }); ok(r.code === 401, 'токен для другого сайта: отказ');
r = await a.go('/api/google', { credential: await a.token('g1', { exp: 1000, iat: 900 }) }); ok(r.code === 401, 'просроченный токен: отказ');
r = await a.go('/api/google', { credential: await a.token('g1', { nonce: 'чужой' }) }); ok(r.code === 401, 'токен с чужим кодом входа: отказ');
r = await a.go('/api/google', { credential: await a.token('g1') }); ok(r.code === 200 && r.user.id === uid && r.user.google && r.user.how === 'linked', 'первый вход: гость привязан к Google');
const b = new Dev(); await b.go('/api/guest', {}); const guestB = (await b.go('/api/account')).user.id;
r = await b.go('/api/google', { credential: await b.token('g1') }); ok(r.user.id === uid && r.user.coins === before + 50, 'второе устройство: тот же прогресс');
ok((await a.go('/api/account')).user.id === uid, 'первое устройство осталось в аккаунте');
r = await b.go('/api/logout', {}); ok(r.user.id === guestB, 'выход: на втором устройстве вернулся его гость');
const two = await Promise.all([new Dev(), new Dev()].map(async (d) => d.go('/api/google', { credential: await d.token('g2') }))); ok(two[0].user?.id === two[1].user?.id, 'два первых входа сразу: один аккаунт');
// перезапуск
A.w.close(); await sl(300);
srv.kill(); await sl(300); await start();
r = await a.go('/api/account'); ok(r.user.id === uid && r.user.coins === before + 50 && r.user.ups.sport.v === 2, 'перезапуск сервера: прогресс и вход на месте');
// база пропала
base.down = true; r = await a.go('/api/account'); ok(r.code === 503, 'база недоступна: честный ответ 503'); const alive = (await fetch(U + '/')).status; ok(alive === 200, 'игра при этом открывается');
const late = op(); r = await a.go('/api/buy', { op: late, car: 'sport', stat: 'v', from: 2 }); ok(r.code === 503, 'покупка не прошла');
base.down = false; r = await a.go('/api/buy', { op: late, car: 'sport', stat: 'v', from: 2 }); ok(r.result === 'ok' && r.coins === before + 50 - 350, 'база вернулась: повтор с тем же номером прошёл один раз');
const s2 = (await db.query('select bool_and(w.balance = t.s) as ok, count(*)::int n from wallets w join (select user_id, sum(amount) s from transactions group by 1) t using (user_id)')).rows[0]; ok(s2.ok, 'балансы равны журналу', s2.n + ' игроков');
ok(!log.includes(KEY), 'ключа нет в журнале сервера');
console.log('ИТОГО', out.filter(Boolean).length, 'из', out.length);
srv.kill(); process.exit(out.every(Boolean) ? 0 : 1);
