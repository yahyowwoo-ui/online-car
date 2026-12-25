// Приз за гонку по-настоящему: игрок проезжает трассу, сервер сам ставит место и платит один раз. ~75 с
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { openDb, serve } from './pglocal.mjs';
import { Track } from '../public/js/track.js';
const WebSocket = createRequire(import.meta.url)('ws'), P = 4030, KEY = 'test-secret-key-for-local-db', U = 'http://localhost:' + P;
const db = await openDb(); serve(db, 4031, KEY);
const srv = spawn('node', ['server.js'], { env: { ...process.env, PORT: P, SUPABASE_URL: 'http://localhost:4031', SUPABASE_SECRET_KEY: KEY }, stdio: ['ignore', 'ignore', 'inherit'] }), sl = (ms) => new Promise((r) => setTimeout(r, ms));
await sl(2500);
const g = await (await fetch(U + '/api/guest', { method: 'POST', headers: { 'content-type': 'application/json', origin: U }, body: '{}' })).json();
const w = new WebSocket('ws://localhost:' + P), got = []; let start = 0, T, end;
w.on('message', (x) => { const m = JSON.parse(x); got.push(m); if (m.type === 'welcome') T = new Track(m.map); if (m.startAt) start = m.startAt; if (m.type === 'results') end = m; });
w.on('close', (c, r) => console.log('СОЕДИНЕНИЕ ЗАКРЫТО', c, String(r), Date.now() - start));
await new Promise((f) => w.on('open', f));
w.send(JSON.stringify({ type: 'join', name: 'Т', create: true, map: 'day', acc: g.ticket })); await sl(400);
w.send(JSON.stringify({ type: 'start' }));
await sl(300); w.send(JSON.stringify({ type: 'vote', value: 'day' }));
setInterval(() => w.readyState === 1 && w.send(JSON.stringify({ type: 'ping', c: Date.now() })), 2000);
const t0 = Date.now(); let i = null, last;
while (!end && Date.now() - t0 < 95000) {
  await sl(60);
  if (!start || Date.now() < start || !T) continue;
  const t = (Date.now() - start) / 1000; // едем так, чтобы финиш был после минимальных 60 секунд
  if (i === null) { i = T.N - 6; last = t; }
  i += ((t - last) * 1.02 * T.N * T.laps) / 60; last = t;
  const p = T.pts[Math.floor(i) % T.N];
  w.send(JSON.stringify({ type: 'state', p: [p.x, p.y, p.z], r: 0, s: 90, prog: 0 }));
  if (t > 61) w.send(JSON.stringify({ type: 'finish' }));
}
await sl(700);
const me = end?.list.find((x) => x.name === 'Т'), pay = got.filter((m) => m.type === 'wallet'), rows = (await db.query("select amount from transactions where kind = 'race'")).rows, top = (await db.query('select board, value from leaderboards')).rows;
const ok = me && pay.length === 1 && rows.length === 1 && Number(rows[0].amount) === (me.place ? [300, 220, 170, 130, 100, 80][me.place - 1] ?? 60 : 30) && pay[0].coins === 500 + Number(rows[0].amount);
if (!ok) console.log([...new Set(got.map((m) => m.type))].join(), 'start', start, 'i', i, T?.N, T?.laps, 'noFinish', JSON.stringify(got.filter((m) => m.type === 'noFinish').slice(-1)));
console.log(ok ? 'OK  ' : 'FAIL', 'приз за гонку:', 'место', me?.place, 'время', me?.time, 'начислено', rows.map((x) => x.amount).join(), 'баланс', pay.map((x) => x.coins).join(), 'рекорд', JSON.stringify(top));
srv.kill(); process.exit(ok ? 0 : 1);
