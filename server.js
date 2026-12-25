'use strict';
// NITRO RUSH — сервер: раздаёт игру и ведёт онлайн-гонку через WebSocket.
const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const zlib = require('zlib');
const { WebSocketServer } = require('ws');

const PORT = Number(process.env.PORT) || 3000;
// публичный адрес туннеля (npm run online) — тогда приглашение ведёт через интернет
const PUBLIC_URL = /^https:\/\/[a-z0-9.-]+$/i.test(process.env.PUBLIC_URL || '') ? process.env.PUBLIC_URL : '';
const PUBLIC_DIR = path.join(__dirname, 'public');
const THREE_DIR = path.join(__dirname, 'node_modules', 'three');

const lapsOf = (room) => (tracks && tracks[room.map] ? tracks[room.map].laps : 3);
const VOTE_MS = 12000, PICK_MS = 4000; // голосование за карту и показ победителя (игра в это время строит карту)
const VERSION = require('./package.json').version;
const MAX_PLAYERS = 14;
const COUNTDOWN_MS = 4000;
const RESULTS_MS = 10000;
const FINISH_GRACE_MS = 45000;
const MIN_RACE_MS = 60000;     // 3 круга по ~1,8 км быстрее минуты физически невозможны
const TRACK_LEN = 1786;        // длина трассы в метрах (как на клиенте)
const MAX_SPEED_MS = 115;      // максимум скорости с нитро и слипстримом + запас
const MAX_JUMP_M = 25;         // разрешённый «прыжок» — возврат на трассу клавишей R
const MSG_PER_SEC = 60;        // лимит сообщений от одного игрока
const SNAPSHOT_HZ = 20;
const RACE_MAX_MS = 900000;     // гонка не дольше 15 минут: если кто-то не доехал (ушёл, бросил) — комната не зависает
const CHASE_MS = 150000;       // погоня: столько беглецу нужно продержаться
const CATCH_DIST_M = 25;       // «поймал» засчитываем, только если полицейский правда рядом
const QUICK_MS = 8000;          // общая комната («Играть»): старт через 8 с после первого готового, остальных не ждём
const AWAY_MS = 15000;         // связь пропала в заезде: столько машину ведёт бот и ждём игрока обратно
const SILENT_MS = 6000;        // игрок в заезде молчит дольше — считаем связь потерянной
const ROLES = ['race', 'cop', 'runner'];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.glb': 'model/gltf-binary',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

// ---------- статические файлы ----------
// Свои машины для игры на этом компьютере: models-local/<имя>.glb заменяет public/models/<имя>.glb.
// Папка не попадает в Git, поэтому на сайте всегда машины из public/models.
const LOCAL_MODELS = path.join(__dirname, 'models-local');

function resolveFile(urlPath) {
  const own = /^\/models\/([a-z0-9-]+\.glb)$/.exec(urlPath);
  if (own && fs.existsSync(path.join(LOCAL_MODELS, own[1]))) return path.join(LOCAL_MODELS, own[1]);
  let root = PUBLIC_DIR;
  let rel = urlPath;
  if (urlPath.startsWith('/vendor/three/')) {
    root = THREE_DIR;
    rel = urlPath.slice('/vendor/three'.length);
  }
  if (rel === '/') rel = '/index.html';
  const file = path.normalize(path.join(root, rel));
  if (!file.startsWith(root + path.sep)) return null; // защита от выхода из папки
  return file;
}

// Файлы игры: сжимаем один раз и держим в памяти; метка ETag — чтобы при повторном заходе ничего не качать заново
const staticCache = new Map();
const PACK = new Set(['.html', '.js', '.css', '.json', '.glb', '.svg']);
function getStatic(file, done) {
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) return done(err || new Error('нет файла'));
    const c = staticCache.get(file);
    if (c && c.mtime === st.mtimeMs && c.size === st.size) return done(null, c);
    fs.readFile(file, (err2, raw) => {
      if (err2) return done(err2);
      const ext = path.extname(file).toLowerCase();
      const f = {
        mtime: st.mtimeMs, size: st.size, raw, type: MIME[ext] || 'application/octet-stream',
        etag: '"' + crypto.createHash('sha1').update(raw).digest('base64').slice(0, 20) + '"',
        gz: PACK.has(ext) && raw.length > 1024 ? zlib.gzipSync(raw, { level: 9 }) : null,
      };
      staticCache.set(file, f);
      done(null, f);
    });
  });
}

const server = http.createServer((req, res) => {
  // аккаунты: чтение и запись прогресса (account.js)
  const apiPath = String(req.url).split('?')[0];
  if (/^\/api\/(account|guest|google|logout|import|save|earn|buy|repair)$/.test(apiPath)) return account.api(req, res, apiPath);
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405);
    return res.end();
  }
  let urlPath;
  try {
    urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    res.writeHead(400);
    return res.end();
  }
  if (urlPath === '/api/status') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    return res.end(JSON.stringify({
      ok: true,
      version: VERSION,
      build: (process.env.RENDER_GIT_COMMIT || '').slice(0, 7) || undefined,
      protocol: 1,
      uptimeMin: Math.round(process.uptime() / 60),
      players: [...players.values()].filter((p) => p.joined).length,
      rooms: rooms.size,
      accounts: { configured: account.on, database: account.alive(), google: account.google, keys: account.keys, waiting: account.waiting() },
      selfPing: SELF_URL ? { lastOkMinAgo: lastSelfPing ? Math.round((Date.now() - lastSelfPing) / 60000) : null } : 'off',
    }));
  }
  if (urlPath === '/api/ping') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
    return res.end('ok');
  }
  if (urlPath === '/api/lan') {
    // сначала реальные Wi-Fi/Ethernet адреса, виртуальные адаптеры (WSL, Hyper-V, VirtualBox) — в конец
    const ips = [];
    for (const [name, list] of Object.entries(os.networkInterfaces()))
      for (const a of list || []) if (a.family === 'IPv4' && !a.internal) ips.push({ ip: a.address, virt: /vEthernet|WSL|VirtualBox|VMware|Hyper-V|docker/i.test(name) });
    ips.sort((x, y) => x.virt - y.virt || (y.ip.startsWith('192.168.') - x.ip.startsWith('192.168.')));
    const list = ips.map((x) => x.ip);
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    return res.end(JSON.stringify({ ips: list, port: PORT, public: PUBLIC_URL }));
  }
  if (urlPath === '/sw.js') {
    // версия кэша — отпечаток самих файлов: поменялся любой из главных — кэш новый
    return buildTag().then((tag) => {
      res.writeHead(200, { 'Content-Type': MIME['.js'], 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
      res.end(fs.readFileSync(path.join(PUBLIC_DIR, 'sw.js'), 'utf8').replace('__VERSION__', tag));
    });
  }
  const file = resolveFile(urlPath);
  if (!file) {
    res.writeHead(403);
    return res.end();
  }
  getStatic(file, (err, f) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Не найдено');
    }
    const head = { 'Content-Type': f.type, 'Cache-Control': 'no-cache', ETag: f.etag, Vary: 'Accept-Encoding', 'X-Content-Type-Options': 'nosniff' };
    // файл не менялся — браузер берёт свою копию, ничего не качаем
    if (req.headers['if-none-match'] === f.etag) {
      res.writeHead(304, head);
      return res.end();
    }
    const gz = f.gz && /\bgzip\b/.test(req.headers['accept-encoding'] || '');
    if (gz) head['Content-Encoding'] = 'gzip';
    if (f.type === MIME['.glb'] || urlPath === '/dist/game.js' || urlPath === '/maps/dushanbe.json') head['X-Raw-Length'] = f.raw.length; // браузеру — честный процент загрузки
    head['Content-Length'] = (gz ? f.gz : f.raw).length;
    res.writeHead(200, head);
    res.end(req.method === 'HEAD' ? undefined : gz ? f.gz : f.raw);
  });
});

// ---------- комнаты: друзья заходят по ID из 6 цифр ----------
const MAX_CONN = 200;
// боты и трасса — те же файлы, что в браузере (ES-модули)
let Bots = null, RaceFlow = null, tracks = null, cleanTune = () => ({});
let MAPS = ['day']; // список карт приходит из public/js/track.js
const trackOf = (room) => tracks && tracks[room.map];
Promise.all([import('./public/js/bots.js'), import('./public/js/track.js'), import('./public/js/tune.js'), import('./public/js/raceflow.js')])
  .then(([b, t, u, f]) => {
    RaceFlow = f.RaceFlow;
    cleanTune = u.cleanTune;
    MAPS = t.MAP_IDS;
    tracks = Object.fromEntries(MAPS.map((id) => [id, new t.Track(id)]));
    Bots = b;
  })
  .catch((e) => console.error('Боты отключены:', e.message));

let tagWait = null;
function buildTag() {
  return (tagWait ??= Promise.all(['index.html', 'style.css', 'dist/game.js', 'maps/dushanbe.json', 'models/coupe.glb', 'sw.js'].map((f) => fs.promises.readFile(path.join(PUBLIC_DIR, f)))).then((b) => { const h = crypto.createHash('sha1'); for (const x of b) h.update(x); return VERSION + '-' + h.digest('hex').slice(0, 10); }));
}

// сообщить всем устройствам игрока (например, новый баланс)
const pushUser = (user, msg) => {
  for (const p of players.values()) if (p.user === user) send(p, msg);
};
const account = require('./account.js')({ push: pushUser, cleanName: (v) => cleanName(v), cleanLook: (v) => cleanLook(v), cleanTune: (v) => cleanTune(v), version: VERSION });

const wss = new WebSocketServer({ server, maxPayload: 4096 });
const players = new Map();
const rooms = new Map();
let nextId = 1;

const isNum = (v, lim) => typeof v === 'number' && Number.isFinite(v) && Math.abs(v) < lim;
const cleanName = (v) =>
  String(v ?? '')
    .replace(/[\u0000-\u001f\u007f<>]/g, '')
    .trim()
    .slice(0, 16) || 'Ронанда';
const cleanColor = (v, fallback) => (typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? v : fallback);
// комната друзей: ID из 6 цифр и пароль по желанию
const isRoomId = (v) => typeof v === 'string' && /^\d{6}$/.test(v);
const cleanPass = (v) => (typeof v === 'string' ? v.trim().slice(0, 12) : '');
const MAX_BAD_PASS = 6; // столько неверных попыток входа на одно соединение
function freeRoomId() {
  let id;
  do id = String(crypto.randomInt(100000, 1000000));
  while (rooms.has(id));
  return id;
}

// внешний вид машины: цвет кузова, номер и флаг — те же правила, что в public/js/plates.js
const REGIONS = ['01', '02', '03', '04', '05', '06', '07', '08', '09'];
function cleanLook(v) {
  const l = v && typeof v === 'object' ? v : {};
  const paint = typeof l.paint === 'string' && /^[a-z]{1,10}$/.test(l.paint) ? l.paint : 'red';
  const flag = ['wave', 'emblem', 'none'].includes(l.flag) ? l.flag : 'wave';
  const p = l.plate && typeof l.plate === 'object' ? l.plate : {};
  let plate;
  if (p.style === 'custom') {
    const text = String(p.text ?? '').toUpperCase().replace(/[^A-Z0-9А-ЯЁҒӢӮҚҲҶ -]/g, '').replace(/\s+/g, ' ').trim().slice(0, 9);
    plate = { style: 'custom', text: text || 'NITRO' };
  } else {
    plate = {
      style: 'tj',
      num: String(p.num ?? '').replace(/\D/g, '').slice(0, 4).padStart(4, '0'),
      ser: String(p.ser ?? '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 2).padEnd(2, 'A'),
      reg: REGIONS.includes(p.reg) ? p.reg : '01',
    };
  }
  const tune = cleanTune(l.tune);
  return { tune, paint, flag, plate };
}

function getRoom(code) {
  let r = rooms.get(code);
  if (!r) {
    r = { code, players: new Set(), phase: 'lobby', game: 'race', startAt: 0, raceSeq: 0, finishOrder: [], graceTimer: null, chaseTimer: null, quickTimer: null, goAt: 0, bots: [], traffic: true, field: null, botT: 0, pass: '', withBots: false, map: 'day' };
    rooms.set(code, r);
  }
  return r;
}

// общие комнаты быстрой игры: MAIN, MAIN2, MAIN3… Занятая гонкой комната никого не заставляет ждать
const isFree = (code) => /^(FREE|DUSH)\d*$/.test(code); // общий открытый мир
function freeRoom(kind = 'FREE') {
  for (let k = 1; k <= MAX_CONN; k++) {
    const code = k === 1 ? kind : kind + k, r = rooms.get(code);
    if (!r || joinedPlayers(r).length < MAX_PLAYERS) return Object.assign(getRoom(code), FREE_WORLD, { map: kind === 'DUSH' ? 'dushanbe' : 'bay' });
  }
}
const FREE_WORLD = { map: 'bay', phase: 'free', game: 'free' }; // свободная езда: без заездов и финиша
const isQuick = (code) => /^MAIN\d*$/.test(code);
function quickRoom() {
  for (let k = 1; k <= MAX_CONN; k++) {
    const code = k === 1 ? 'MAIN' : 'MAIN' + k, r = rooms.get(code);
    if (!r || (r.phase === 'lobby' && joinedPlayers(r).length < MAX_PLAYERS)) return getRoom(code);
  }
  return getRoom('MAIN');
}

// ---------- обрыв связи в заезде ----------
function goAway(p) {
  const room = p.room;
  p.away = true;
  p.awayTimer = setTimeout(() => drop(p), AWAY_MS);
  if (Bots && p.state && room.phase !== 'free') {
    if (!room.field) {
      room.field = new Bots.BotField(trackOf(room), []);
      if (room.traffic && room.game === 'race') room.field.flow = new RaceFlow(trackOf(room), room.startAt);
      room.field.t = Math.max(0, (Date.now() - room.startAt) / 1000);
    }
    room.field.add(p, p.state);
    p.dist0 = p.dist;
  }
  broadcast(room, { type: 'away', id: p.id, on: true });
}

// ---------- круги считает сервер ----------
// p.run — путь по трассе в точках: до линии старта меньше нуля, полный круг — track.N.
// Игрок присылает только место машины; где он на трассе и когда финишировал, решает сервер.
function trackRun(p, pos, moved) {
  const room = p.room, track = trackOf(room), N = track.N;
  if (room.phase !== 'race' || p.run === null) {
    p.run = track.project(pos[0], pos[2]).i - N; // на решётке: сразу за линией старта
    p.moved = 0;
    return;
  }
  p.moved += moved;
  const last = ((p.run % N) + N) % N;
  const pr = track.project(pos[0], pos[2], last);
  if (Math.abs(pr.off) > track.open + 6) return; // далеко от дороги — путь не идёт
  let d = pr.i - last;
  d -= Math.round(d / N) * N;
  // продвинулся по трассе сильно больше, чем проехал (срезал, перескочил) — этот круг не в счёт
  if (d * track.seg > p.moved * 3 + 15) d -= N;
  p.run += d;
  p.moved = 0;
}
// в тех же единицах, что у ботов и в игре
const progOf = (p) => (p.run < 0 ? p.run : trackOf(p.room).N + p.run);

// игрок вернулся с новым соединением: продолжает с того места, куда его довёз бот
function resume(ws, token) {
  const p = typeof token === 'string' && token.length === 32 ? [...players.values()].find((x) => x.joined && x.token === token) : null;
  if (!p) return null;
  const old = p.ws, room = p.room, was = p.away;
  p.ws = ws;
  if (old !== ws) old.terminate();
  clearTimeout(p.awayTimer);
  p.away = false;
  p.alive = true;
  p.heard = p.lastAt = Date.now();
  p.budget = MAX_SPEED_MS;
  p.rejects = 0;
  if (room.field) room.field.remove(p.id);
  send(p, {
    type: 'resumed', id: p.id, room: room.code, map: room.map, pass: room.pass, laps: lapsOf(room), startAt: room.startAt, game: room.game, chaseMs: CHASE_MS,
    roles: Object.fromEntries(joinedPlayers(room).filter((x) => x.racing).map((x) => [x.id, x.gameRole])), serverTime: Date.now(), phase: room.phase, racing: p.racing, finished: p.finished, place: p.place, time: p.time,
    state: p.state, caught: joinedPlayers(room).filter((x) => x.caught).map((x) => x.id),
  });
  if (room.phase === 'results' && room.lastEnd) send(p, room.lastEnd);
  send(p, lobbyInfo(room));
  if (was) broadcast(room, { type: 'away', id: p.id, on: false });
  return p;
}

// игрок ушёл совсем
function drop(p) {
  clearTimeout(p.awayTimer);
  players.delete(p.id);
  const room = p.room;
  if (!p.joined || !room) return;
  p.joined = false;
  if (p.user && room.phase === 'free') account.savePlace(p.user, room.map, p.state);
  room.players.delete(p);
  if (room.field) room.field.remove(p.id);
  if (room.players.size === 0) {
    clearTimeout(room.graceTimer);
    clearTimeout(room.chaseTimer);
    clearTimeout(room.quickTimer);
    clearTimeout(room.voteTimer);
    rooms.delete(room.code);
    return;
  }
  broadcast(room, { type: 'left', id: p.id });
  quickStart(room);
  broadcast(room, lobbyInfo(room));
  checkRaceEnd(room);
  checkAllReady(room);
  checkVote(room);
}

// участники заезда: игроки и боты
const racers = (room) => [...joinedPlayers(room), ...room.bots];
function clearBots(room) {
  room.bots = [];
  room.field = null;
}

function joinedPlayers(room) {
  return [...room.players].filter((p) => p.joined);
}

function send(p, msg) {
  if (p.ws.readyState === 1) p.ws.send(JSON.stringify(msg));
}

function broadcast(room, msg) {
  const data = JSON.stringify(msg);
  for (const p of room.players) if (p.joined && p.ws.readyState === 1) p.ws.send(data);
}

// хозяин комнаты — кто пришёл первым; ушёл — следующий
const hostOf = (room) => (isQuick(room.code) || isFree(room.code) ? null : joinedPlayers(room)[0]);

function lobbyInfo(room) {
  return {
    type: 'lobby',
    room: room.code,
    phase: room.phase,
    startAt: room.startAt,
    goAt: room.goAt,
    host: hostOf(room)?.id,
    bots: room.withBots,
    traffic: room.traffic,
    map: room.map,
    vote: room.phase === 'vote' ? { at: room.voteAt, picked: room.picked } : undefined,
    laps: lapsOf(room),
    game: room.phase === 'free' ? 'free' : room.phase === 'lobby' ? planRoles(joinedPlayers(room)).game : room.game,
    chaseMs: CHASE_MS,
    players: racers(room).map((p) => ({
      id: p.id,
      bot: p.bot,
      name: p.name,
      color: p.color,
      model: p.model,
      look: p.look,
      role: p.role,
      ready: p.ready,
      vote: p.vote || undefined,
      racing: p.racing,
      finished: p.finished,
      place: p.place,
      time: p.time,
    })),
  };
}

function checkAllReady(room) {
  if (room.phase !== 'lobby') return;
  const list = joinedPlayers(room);
  if (list.length > 0 && list.every((p) => p.ready)) begin(room);
}

// ---------- голосование за карту: в комнате друзей перед каждым заездом ----------
function begin(room) {
  if (isQuick(room.code) || MAPS.length < 2) return startCountdown(room);
  room.phase = 'vote';
  room.voteAt = Date.now() + VOTE_MS;
  room.picked = null;
  for (const p of room.players) p.vote = null;
  clearTimeout(room.voteTimer);
  room.voteTimer = setTimeout(() => endVote(room), VOTE_MS);
  broadcast(room, lobbyInfo(room));
}
function checkVote(room) {
  if (room.phase !== 'vote' || room.picked) return;
  const list = joinedPlayers(room);
  if (list.length && list.every((p) => p.vote)) endVote(room);
}
function endVote(room) {
  clearTimeout(room.voteTimer);
  if (room.phase !== 'vote' || room.picked || !rooms.has(room.code)) return;
  const n = Object.fromEntries(MAPS.map((id) => [id, 0]));
  for (const p of joinedPlayers(room)) if (p.vote) n[p.vote]++;
  const top = Math.max(...Object.values(n)), best = MAPS.filter((id) => n[id] === top);
  // поровну или никто не выбрал — случайная из лучших
  room.map = room.picked = best[crypto.randomInt(best.length)];
  for (const p of room.players) p.state = null;
  broadcast(room, lobbyInfo(room));
  room.voteTimer = setTimeout(() => {
    if (rooms.has(room.code) && room.phase === 'vote') startCountdown(room);
  }, PICK_MS);
}

// Быстрая игра: в общей комнате заезд начинается через несколько секунд с теми, кто готов
function quickStart(room) {
  if (!isQuick(room.code) || room.phase !== 'lobby') return;
  if (!joinedPlayers(room).some((p) => p.ready)) {
    clearTimeout(room.quickTimer);
    room.quickTimer = null;
    room.goAt = 0;
    return;
  }
  if (room.quickTimer) return;
  room.goAt = Date.now() + QUICK_MS;
  room.quickTimer = setTimeout(() => {
    room.quickTimer = null;
    const list = joinedPlayers(room).filter((p) => p.ready);
    if (room.phase === 'lobby' && list.length) startCountdown(room, list);
  }, QUICK_MS);
}

// Кто есть кто: если хоть один выбрал погоню — играем погоню, остальные дополняют меньшую сторону.
function planRoles(list) {
  const roles = {};
  if (list.length < 2 || list.every((p) => p.role === 'race')) {
    for (const p of list) roles[p.id] = 'race';
    return { game: 'race', roles };
  }
  const cops = list.filter((p) => p.role === 'cop');
  const runners = list.filter((p) => p.role === 'runner');
  for (const p of list) {
    if (p.role !== 'race') continue;
    (runners.length <= cops.length ? runners : cops).push(p);
  }
  if (!cops.length) cops.push(runners.shift());
  if (!runners.length) runners.push(cops.pop());
  for (const p of cops) roles[p.id] = 'cop';
  for (const p of runners) roles[p.id] = 'runner';
  return { game: 'chase', roles };
}

function startCountdown(room, list = joinedPlayers(room)) {
  clearTimeout(room.quickTimer);
  room.quickTimer = null;
  room.goAt = 0;
  room.phase = 'countdown';
  room.raceSeq++;
  const seq = room.raceSeq;
  room.startAt = Date.now() + COUNTDOWN_MS;
  room.finishOrder = [];
  const plan = planRoles(list);
  room.game = plan.game;
  clearTimeout(room.chaseTimer);
  const slots = {};
  // свободные места в общей комнате (или если в комнате один игрок) занимают боты; они стартуют впереди
  clearBots(room);
  const free = Bots && plan.game === 'race' && (isQuick(room.code) || room.withBots || list.length === 1) ? Math.max(0, Bots.GRID - list.length) : 0;
  if (free) {
    room.bots = Bots.makeBots(free, () => nextId++);
    room.bots.forEach((b, i) => (b.slot = slots[b.id] = i));
    room.field = new Bots.BotField(trackOf(room), room.bots);
    if (room.traffic && plan.game === 'race') room.field.flow = new RaceFlow(trackOf(room), room.startAt);
  }
  list.forEach((p, i) => {
    p.gameRole = plan.roles[p.id];
    p.caught = false;
    p.dist = 0;
    p.budget = 0;
    p.rejects = 0;
    p.lastAt = 0;
    p.run = null;
    p.moved = 0;
    p.racing = true;
    p.finished = false;
    p.place = 0;
    p.time = null;
    slots[p.id] = free + i;
  });
  broadcast(room, { type: 'countdown', startAt: room.startAt, slots, game: room.game, roles: plan.roles, chaseMs: CHASE_MS });
  // таймер заезда: погоня — 2,5 мин (беглец ушёл), гонка — не дольше 10 мин (итоги для тех, кто доехал)
  room.chaseTimer = setTimeout(() => {
    if (room.raceSeq !== seq || room.phase !== 'race') return;
    if (room.game === 'chase') endChase(room, 'escaped');
    else endRace(room);
  }, COUNTDOWN_MS + (room.game === 'chase' ? CHASE_MS : RACE_MAX_MS));
  broadcast(room, lobbyInfo(room));
  setTimeout(() => {
    if (room.phase === 'countdown' && room.raceSeq === seq) {
      room.phase = 'race';
      broadcast(room, lobbyInfo(room));
    }
  }, COUNTDOWN_MS);
}

function checkRaceEnd(room) {
  if (room.phase !== 'race' && room.phase !== 'countdown') return;
  if (room.game === 'chase') {
    const list = joinedPlayers(room).filter((p) => p.racing);
    if (!list.some((p) => p.gameRole === 'cop')) endChase(room, 'escaped');
    else if (!list.some((p) => p.gameRole === 'runner' && !p.caught)) endChase(room, 'caught');
    return;
  }
  const left = joinedPlayers(room).filter((p) => p.racing && !p.finished);
  if (left.length === 0) endRace(room);
}

function endRace(room) {
  if (room.phase === 'results' || room.phase === 'lobby') return;
  clearTimeout(room.graceTimer);
  clearTimeout(room.chaseTimer);
  room.graceTimer = null;
  room.phase = 'results';
  // ботам, которые ещё едут, ставим места по пройденному пути
  if (room.field) {
    const left = [
      ...room.field.rest(lapsOf(room)).map((x) => ({ p: x.b, prog: x.prog, time: Date.now() - room.startAt + Math.max(0, x.left) * 1000 })),
    ].sort((a, b) => a.time - b.time);
    for (const x of left) {
      room.finishOrder.push(x.p.id);
      Object.assign(x.p, { finished: true, time: Math.round(x.time), place: room.finishOrder.length });
    }
  }
  const list = racers(room)
    .filter((p) => p.racing)
    .sort((a, b) => (a.place || 99) - (b.place || 99))
    .map((p) => ({ id: p.id, name: p.name, color: p.color, place: p.place || null, time: p.time }));
  for (const p of racers(room)) if (p.user && p.racing) account.raceReward(p.user, room.code, room.raceSeq, room.map, p.place, p.time); // приз начисляет сервер
  broadcast(room, (room.lastEnd = { type: 'results', list }));
  broadcast(room, lobbyInfo(room));
  scheduleReset(room);
}

function endChase(room, result) {
  if (room.phase === 'results' || room.phase === 'lobby') return;
  clearTimeout(room.chaseTimer);
  room.phase = 'results';
  broadcast(room, (room.lastEnd = { type: 'chaseEnd', result, time: Date.now() - room.startAt }));
  broadcast(room, lobbyInfo(room));
  scheduleReset(room);
}

function scheduleReset(room) {
  const seq = room.raceSeq;
  setTimeout(() => {
    if (room.raceSeq !== seq || !rooms.has(room.code)) return;
    room.phase = 'lobby';
    if (isQuick(room.code)) {
      // в общей комнате карты чередуются
      room.map = MAPS[(MAPS.indexOf(room.map) + 1) % MAPS.length];
      for (const p of room.players) p.state = null;
    }
    for (const p of [...room.players]) if (p.away) drop(p); // не вернулись до конца заезда
    if (!rooms.has(room.code)) return;
    clearBots(room);
    for (const p of room.players) {
      p.ready = false;
      p.racing = false;
      p.finished = false;
      p.place = 0;
      p.time = null;
      p.caught = false;
    }
    broadcast(room, lobbyInfo(room));
  }, RESULTS_MS);
}

function handle(p, m) {
  const room = p.room;
  switch (m.type) {
    case 'join': {
      if (p.joined) return;
      let r;
      if (m.create) {
        // новая комната; с ID — та же комната заново (сервер перезапустился, пока друзья играли)
        const id = isRoomId(m.room) ? m.room : freeRoomId(), isNew = !rooms.has(id);
        r = getRoom(id);
        if (isNew) {
          r.pass = cleanPass(m.pass);
          if (m.map === 'bay' || m.map === 'dushanbe') Object.assign(r, FREE_WORLD, { map: m.map });
          else if (MAPS.includes(m.map)) r.map = m.map;
        }
      } else if (typeof m.room === 'string' && isFree(m.room)) r = freeRoom(m.room.slice(0, 4));
      else if (m.room === undefined || m.room === 'MAIN') r = quickRoom();
      else r = isRoomId(m.room) ? rooms.get(m.room) : null;
      const wrong = !r ? 'noRoom' : r.pass && r.pass !== cleanPass(m.pass) ? (cleanPass(m.pass) ? 'badPass' : 'needPass') : '';
      if (wrong) {
        send(p, { type: wrong });
        // перебор ID и паролей: после нескольких ошибок соединение закрываем
        if (wrong !== 'needPass' && (p.bad = (p.bad || 0) + 1) >= MAX_BAD_PASS) p.ws.close(1008, 'Слишком много попыток');
        return;
      }
      if (joinedPlayers(r).length >= MAX_PLAYERS) {
        send(p, { type: 'full' });
        return;
      }
      p.name = cleanName(m.name);
      p.color = cleanColor(m.color, p.color);
      p.model = typeof m.model === 'string' && /^[a-z0-9-]{1,24}$/.test(m.model) ? m.model : 'sport';
      p.look = cleanLook(m.look);
      p.role = ROLES.includes(m.role) ? m.role : 'race';
      p.user = account.userOf(m.acc);
      p.joined = true;
      p.token = crypto.randomBytes(16).toString('hex'); // по нему игрок вернётся после обрыва связи
      p.room = r;
      r.players.add(p);
      send(p, { type: 'welcome', id: p.id, serverTime: Date.now(), laps: lapsOf(r), room: r.code, map: r.map, pass: r.pass, token: p.token });
      if (account.on && m.acc && !p.user) send(p, { type: 'acc' }); // пропуск устарел (сервер перезапускался) — попросим новый
      broadcast(r, lobbyInfo(r));
      break;
    }
    case 'ping': {
      if (isNum(m.c, 1e15)) send(p, { type: 'pong', c: m.c, s: Date.now() });
      break;
    }
    case 'ready': {
      if (!p.joined || room.phase !== 'lobby') return;
      const t = Date.now();
      if (t - (p.lastReady || 0) < 300) return; // не чаще 3 раз в секунду
      p.lastReady = t;
      p.ready = !!m.value;
      quickStart(room);
      broadcast(room, lobbyInfo(room));
      checkAllReady(room);
      break;
    }
    case 'state': {
      if (!p.joined) return;
      if (!Array.isArray(m.p) || m.p.length !== 3 || !m.p.every((v) => isNum(v, 1e4))) return;
      if (!isNum(m.r, 1e4) || !isNum(m.s, MAX_SPEED_MS) || !isNum(m.prog, 1e7)) return;
      const now = Date.now();
      // проверка скорости во время гонки. Через интернет сообщения часто приходят пачками
      // (после паузы — сразу несколько), поэтому считаем «запас пути» за всё прошедшее время,
      // а не по каждому сообщению отдельно: честный путь засчитывается полностью, телепорт — нет.
      let moved = 0;
      if (room.phase === 'race' && p.racing && p.state && p.lastAt) {
        const dt = Math.max(0, (now - p.lastAt) / 1000);
        p.budget = Math.min(MAX_SPEED_MS * 3, (p.budget || 0) + MAX_SPEED_MS * dt + 2);
        let d = Math.hypot(m.p[0] - p.state.p[0], m.p[2] - p.state.p[2]);
        if (d > p.budget + MAX_JUMP_M) {
          // телепорт — отклоняем; но если игрок «застрял» в отказах полсекунды (сбой связи),
          // принимаем новое место без зачёта пути, чтобы его машина не замерла у остальных
          p.rejects = (p.rejects || 0) + 1;
          if (p.rejects < 10) return;
          p.budget = 0;
          d = 0;
        }
        p.rejects = 0;
        moved = d;
        if (d <= p.budget) {
          p.dist += d;
          p.budget -= d;
        } else p.budget = 0; // возврат на трассу (R) в пройденный путь не идёт
      }
      p.lastAt = now;
      p.sim = m.y === 1; // режим «Симулятор»: по нему боты выбирают правила езды
      const counted = tracks && p.racing && !p.finished && room.game === 'race';
      if (counted) trackRun(p, m.p, moved);
      // время отправки по часам сервера: по нему друзья плавно ведут машину, даже если сообщения пришли неровно
      let ts = isNum(m.t, 1e15) && Math.abs(m.t - now) < 10000 ? Math.round(m.t) : now;
      if (p.state && p.state.t && ts <= p.state.t) ts = p.state.t + 1;
      p.state = { t: ts, p: m.p, r: m.r, s: m.s, prog: counted ? progOf(p) : m.prog, n: m.n ? 1 : 0, b: m.b ? 1 : 0 };
      if (room.phase === 'free' && Array.isArray(m.w) && m.w.length === 4 && m.w.every((v) => isNum(v, 1e4))) p.state.w = m.w; // вышел из машины: где она стоит
      if (room.phase === 'free' && p.user) account.moved(p.user, m.p, m.r, ts, room.map);
      if (Number.isInteger(m.d) && m.d > 0 && m.d < 1024) p.state.d = m.d; // какие детали отлетели
      if (Number.isInteger(m.k) && m.k > 0 && m.k <= 0xffffff) p.state.k = m.k; // вмятины: 8 зон по 3 бита
      if (m.g === 1 || m.g === 2 || m.g === 3) p.state.g = m.g; // поворотники и аварийка
      if (isNum(m.m, 1.01) && m.m > 0) p.state.m = Math.round(m.m * 100) / 100;
      if (counted && p.run >= lapsOf(room) * trackOf(room).N) finish(p);
      break;
    }
    case 'tr': { // поток машин: игрок рассказывает тем, кто рядом, какие машины у него едут; сервер только пересылает
      const now = Date.now();
      if (!p.joined || room.phase !== 'free' || !p.state || now - (p.trAt || 0) < 150 || !Array.isArray(m.c) || m.c.length > 24) return;
      if (!m.c.every((q) => Array.isArray(q) && q.length === 8 && q.every((v) => isNum(v, 1e5)))) return;
      p.trAt = now;
      const s = JSON.stringify({ type: 'tr', id: p.id, c: m.c });
      for (const q of room.players) if (q !== p && q.joined && q.state && Math.hypot(q.state.p[0] - p.state.p[0], q.state.p[2] - p.state.p[2]) < 420 && q.ws?.readyState === 1 && q.ws.bufferedAmount < 65536) q.ws.send(s);
      break;
    }
    case 'rooms': { // список комнат друзей для экрана «Комнаты»
      const list = [...rooms.values()].filter((r) => isRoomId(r.code) && r.players.size).slice(-40).reverse()
        .map((r) => ({ id: r.code, host: hostOf(r)?.name || '', n: joinedPlayers(r).length, lock: !!r.pass, race: r.phase !== 'lobby' && r.phase !== 'free', free: r.phase === 'free' || undefined }));
      send(p, { type: 'rooms', max: MAX_PLAYERS, list });
      break;
    }
    case 'start': // хозяин начинает заезд, не дожидаясь остальных
      if (p.joined && room.phase === 'lobby' && hostOf(room) === p) begin(room);
      break;
    case 'acc':
      if (p.joined && !p.user) p.user = account.userOf(m.ticket);
      break;
    case 'vote':
      if (!p.joined || room.phase !== 'vote' || room.picked || !MAPS.includes(m.value) || p.vote === m.value) return;
      p.vote = m.value;
      broadcast(room, lobbyInfo(room));
      checkVote(room);
      break;
    case 'bots':
      if (!p.joined || room.phase !== 'lobby' || hostOf(room) !== p) return;
      room.withBots = !!m.value;
      broadcast(room, lobbyInfo(room));
      break;
    case 'traffic': // хозяин комнаты включает или выключает машины на трассе
      if (!p.joined || room.phase !== 'lobby' || hostOf(room) !== p) return;
      room.traffic = !!m.value;
      broadcast(room, lobbyInfo(room));
      break;
    case 'role': {
      if (!p.joined || room.phase !== 'lobby' || !ROLES.includes(m.value)) return;
      p.role = m.value;
      if (typeof m.model === 'string' && /^[a-z0-9-]{1,24}$/.test(m.model)) p.model = m.model; // полиция садится в свою машину
      if (p.look) p.look.tune = cleanTune(m.tune);
      broadcast(room, lobbyInfo(room));
      break;
    }
    case 'look': { // перекрасил машину в гараже открытого мира
      const t = Date.now();
      if (!p.joined || room.phase !== 'free' || t - (p.lastLook || 0) < 800) return;
      p.lastLook = t;
      if (typeof m.model === 'string' && /^[a-z0-9-]{1,24}$/.test(m.model)) p.model = m.model;
      p.color = cleanColor(m.color, p.color);
      p.look = cleanLook(m.look);
      broadcast(room, lobbyInfo(room));
      break;
    }
    case 'caught': {
      // беглец сам сообщает, что его зажали; проверяем, что полицейский действительно рядом
      if (room.phase !== 'race' || room.game !== 'chase' || p.gameRole !== 'runner' || p.caught || !p.state) return;
      const near = joinedPlayers(room).some(
        (c) => c.gameRole === 'cop' && c.racing && c.state && Math.hypot(c.state.p[0] - p.state.p[0], c.state.p[2] - p.state.p[2]) < CATCH_DIST_M
      );
      if (!near) return;
      p.caught = true;
      broadcast(room, { type: 'caught', id: p.id });
      checkRaceEnd(room);
      break;
    }
    case 'finish':
      finish(p);
      // игра решила, что это финиш, а сервер — нет: возвращаем игрока в гонку с верным кругом
      if (tracks && room.phase === 'race' && room.game === 'race' && p.racing && !p.finished && p.run !== null) send(p, { type: 'noFinish', prog: progOf(p) });
      break;
    default:
      break;
  }
}

// финиш игрока (сам доехал или его довёз бот, пока не было связи)
function finish(p) {
  const room = p.room;
  if (room.phase !== 'race' || room.game === 'chase' || !p.racing || p.finished) return;
  const time = Date.now() - room.startAt;
  if (time < MIN_RACE_MS) return;
  // проехал все круги; 12 точек — запас на путь, пройденный между двумя сообщениями
  if (tracks ? p.run === null || p.run < lapsOf(room) * trackOf(room).N - 12 : p.dist < TRACK_LEN * 3 * 0.85) return;
  p.finished = true;
  p.time = time;
  room.finishOrder.push(p.id);
  p.place = room.finishOrder.length;
  broadcast(room, { type: 'finished', id: p.id, time, place: p.place });
  broadcast(room, lobbyInfo(room));
  if (!room.graceTimer) room.graceTimer = setTimeout(() => endRace(room), FINISH_GRACE_MS);
  checkRaceEnd(room);
}

wss.on('connection', (ws) => {
  if (players.size >= MAX_CONN) {
    ws.close(1013, 'Сервер заполнен');
    return;
  }
  const id = nextId++;
  let p = {
    ws, id, name: 'Гонщик', color: '#ff2d55', role: 'race', gameRole: 'race', caught: false, joined: false, ready: false, room: null,
    racing: false, finished: false, place: 0, time: null, state: null, alive: true, away: false, run: null, moved: 0, token: '', heard: Date.now(),
  };
  players.set(id, p);

  // ошибка одного соединения (слишком большое или битое сообщение) не должна ронять сервер для всех
  ws.on('error', () => ws.terminate());
  ws.on('pong', () => (p.alive = true));
  let bucket = MSG_PER_SEC, lastFill = Date.now();
  ws.on('message', (raw) => {
    const t = Date.now();
    bucket = Math.min(MSG_PER_SEC, bucket + ((t - lastFill) / 1000) * MSG_PER_SEC);
    lastFill = t;
    if (bucket < 1) return; // слишком часто — сообщение отбрасываем
    bucket -= 1;
    let m;
    try {
      m = JSON.parse(raw);
    } catch {
      return;
    }
    p.heard = t;
    if (m && m.type === 'resume' && !p.joined) {
      const back = resume(ws, m.token);
      if (!back) return send(p, { type: 'resumeFail' });
      players.delete(p.id);
      p = back;
      return;
    }
    if (m && typeof m.type === 'string' && (p.joined || m.type === 'join' || m.type === 'ping' || m.type === 'rooms')) handle(p, m);
  });
  ws.on('close', () => {
    if (p.ws !== ws) return; // игрок уже вернулся с новым соединением
    const room = p.room;
    if (p.joined && room && room.phase === 'free' && p.state) goAway(p);
    else if (p.joined && room && p.racing && !p.finished && !p.caught && (room.phase === 'countdown' || room.phase === 'race')) goAway(p);
    else drop(p);
  });
});

// снимки положения всех машин — каждой комнате свои
setInterval(() => {
  const t = Date.now();
  for (const room of rooms.values()) {
    const list = [];
    if (room.field) {
      const dt = Math.min(0.25, (t - (room.botT || t)) / 1000);
      if (t >= room.startAt) room.field.step(dt, joinedPlayers(room).filter((p) => p.racing && p.state && !p.away).map((p) => Object.assign(p.state, { finished: p.finished, sim: p.sim })), (t - room.startAt) / 1000);
      if (room.phase === 'race')
        for (const b of room.field.done(lapsOf(room))) {
          if (b.finished) continue; // заезд уже закончился на этом же шаге
          if (!b.bot) {
            finish(b);
            continue;
          }
          room.finishOrder.push(b.id);
          Object.assign(b, { finished: true, time: t - room.startAt, place: room.finishOrder.length });
          broadcast(room, { type: 'finished', id: b.id, time: b.time, place: b.place });
        }
      // машина игрока без связи: бот обновляет её место и пройденный путь
      const away = new Map(room.field.cars.filter((c) => !c.b.bot).map((c) => [c.b.id, c]));
      for (const st of room.field.states()) {
        const c = away.get(st.id);
        if (!c) {
          list.push(st);
          continue;
        }
        const { id, ...rest } = st;
        c.b.state = rest;
        c.b.run = rest.prog >= trackOf(room).N ? rest.prog - trackOf(room).N : rest.prog;
        c.b.dist = c.b.dist0 + Math.max(0, c.q - c.q0);
      }
    }
    room.botT = t;
    for (const p of room.players) if (p.joined && p.state) {
      const { hint, finished, ...s } = p.state; // служебные поля ботов игрокам не нужны
      list.push({ id: p.id, ...s });
    }
    if (list.length > 1) broadcast(room, { type: 'snap', t, players: list });
  }
}, 1000 / SNAPSHOT_HZ);

// Бесплатный Render усыпляет сервер через 15 минут без запросов. Чтобы сайт работал всегда,
// сервер сам заходит на свой публичный адрес каждые 10 минут (Render передаёт его в RENDER_EXTERNAL_URL).
const SELF_URL = /^https:\/\/[a-z0-9.-]+$/i.test(process.env.RENDER_EXTERNAL_URL || '') ? process.env.RENDER_EXTERNAL_URL : '';
let lastSelfPing = 0;
if (SELF_URL && typeof fetch === 'function') {
  setInterval(() => {
    fetch(SELF_URL + '/api/ping')
      .then((r) => r.ok && (lastSelfPing = Date.now()))
      .catch(() => {});
  }, 10 * 60 * 1000);
}

// связь «зависла» без закрытия (телефон сменил сеть): не ждём, сразу отдаём руль боту
setInterval(() => {
  const t = Date.now();
  for (const p of players.values())
    if (p.joined && p.racing && !p.finished && !p.away && (p.room.phase === 'race' || p.room.phase === 'countdown') && t - p.heard > SILENT_MS) p.ws.terminate();
}, 1000);

// отключаем «мёртвые» соединения
setInterval(() => {
  for (const p of players.values()) {
    if (p.away) continue;
    if (!p.alive) {
      p.ws.terminate();
      continue;
    }
    p.alive = false;
    p.ws.ping();
  }
}, 10000);

// последнее место в открытом мире — раз в минуту, чтобы не пропало при перезапуске
setInterval(() => {
  for (const p of players.values()) if (p.joined && p.user && !p.away && p.room.phase === 'free') account.savePlace(p.user, p.room.map, p.state);
}, 60000);

server.listen(PORT, '0.0.0.0', () => {
  console.log(`\n  TOJIKISTON RP запущен!\n`);
  console.log(`  На этом компьютере:  http://localhost:${PORT}`);
  for (const list of Object.values(os.networkInterfaces())) {
    for (const a of list || []) {
      if (a.family === 'IPv4' && !a.internal) console.log(`  В локальной сети:    http://${a.address}:${PORT}`);
    }
  }
  console.log('');
});
