// Общее для проверок игры: свой сервер на свободном порту, игрок по WebSocket, автопилот по трассе.
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import net from 'node:net';
const WebSocket = createRequire(import.meta.url)('ws');

export const ROOT = fileURLToPath(new URL('..', import.meta.url));
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ждём, пока get() вернёт не пустое значение; не дождались — ошибка с понятным названием
export async function until(what, get, ms = 5000) {
  for (const end = Date.now() + ms; ; await sleep(20)) {
    const v = await get();
    if (v) return v;
    if (Date.now() > end) throw new Error(`не дождались за ${ms / 1000} с: ${what}`);
  }
}

// счёт проверок в том же виде, что у остальных тестов
export function checks() {
  const list = [];
  const ok = (pass, name, info = '') => (list.push(!!pass), console.log(pass ? 'OK  ' : 'FAIL', name, info));
  // сценарий: если он прервался, это тоже ошибка, но остальные сценарии идут дальше
  const scenario = (name, fn) => fn().catch((e) => ok(false, name + ': сценарий прерван', e.message));
  const total = () => {
    const good = list.filter(Boolean).length;
    console.log(`ИТОГО ${good} из ${list.length}`);
    return good === list.length ? 0 : 1;
  };
  return { ok, scenario, total };
}

const freePort = () => new Promise((done) => {
  const s = net.createServer().listen(0, () => {
    const { port } = s.address();
    s.close(() => done(port));
  });
});

export async function startServer() {
  const port = await freePort(), env = { ...process.env, PORT: String(port) };
  // проверки никогда не трогают настоящую базу и настоящий сайт
  for (const k of Object.keys(env)) if (/^(SUPABASE_|GOOGLE_|RENDER|PUBLIC_URL$)/.test(k)) delete env[k];
  const proc = spawn(process.execPath, ['server.js'], { cwd: ROOT, env, stdio: ['ignore', 'ignore', 'pipe'] });
  const srv = { port, url: `http://localhost:${port}`, errors: '', stop: () => proc.kill() };
  proc.stderr.on('data', (d) => (srv.errors += d));
  proc.on('exit', (code) => (srv.exited = code ?? 'остановлен'));
  process.on('exit', srv.stop);
  await until('запуск сервера', async () => {
    if (srv.exited !== undefined) throw new Error(`сервер упал при запуске (код ${srv.exited})\n${srv.errors}`);
    return fetch(srv.url + '/api/ping').then((r) => r.ok, () => false);
  }, 15000);
  return srv;
}

// игрок без браузера: помнит все сообщения сервера
export class Player {
  static async connect(srv, name) {
    const p = new Player();
    p.name = name;
    p.got = [];
    p.ws = new WebSocket(srv.url.replace('http', 'ws'));
    p.ws.on('message', (raw) => p.got.push(JSON.parse(raw)));
    // как настоящая игра, подаём голос раз в 2 с: молчащего в заезде сервер через 6 с считает пропавшим
    const alive = setInterval(() => p.send('ping', { c: Date.now() }), 2000);
    p.ws.on('close', (code) => (clearInterval(alive), (p.closed = code)));
    p.ws.on('error', () => {});
    await until(name + ' подключился', () => p.ws.readyState === 1);
    return p;
  }
  send(type, more = {}) {
    if (this.ws.readyState === 1) this.ws.send(JSON.stringify({ type, ...more }));
  }
  last(type) {
    return this.got.findLast((m) => m.type === type);
  }
  get lobby() {
    return this.last('lobby');
  }
  wait(type, ms, test = () => true) {
    return until(`${this.name}: ${type}`, () => this.got.find((m) => m.type === type && test(m)), ms);
  }
  phase(name, ms) {
    return until(`${this.name}: этап ${name}`, () => this.lobby?.phase === name && this.lobby, ms);
  }
  // вход в комнату; ответ сервера — welcome или причина отказа
  async join(more) {
    const from = this.got.length;
    this.send('join', { name: this.name, ...more });
    return until(this.name + ': ответ на вход', () => this.got.slice(from).find((m) => ['welcome', 'noRoom', 'needPass', 'badPass', 'full'].includes(m.type)));
  }
  leave() {
    this.ws.close();
  }
}

// где машина через ms после старта, если проехать всю гонку ровно за raceMs; до старта стоит перед линией
export function autopilot(track, raceMs) {
  const from = track.N - 6, way = track.N * track.laps + 6;
  return (ms) => {
    const p = track.pts[Math.floor(from + (way * Math.max(0, ms)) / raceMs) % track.N];
    return [p.x, p.y, p.z];
  };
}
