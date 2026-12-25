// Главное в игре глазами игрока: сервер, гонка с ботами до финиша, комната с паролем, голосование за карту.
// Браузер и база не нужны. node tests/server.mjs (около 80 с: сервер не засчитывает гонку быстрее минуты)
import { startServer, Player, checks, autopilot, sleep, until } from './helpers.mjs';
import { Track } from '../public/js/track.js';

const { ok, scenario, total } = checks();
const srv = await startServer();

async function serverStarts() {
  const get = (path) => fetch(srv.url + path);
  const page = await get('/');
  ok(page.status === 200 && (await page.text()).includes('id="playBtn"'), 'сервер: главная страница открывается');
  const game = await get('/dist/game.js');
  ok(game.status === 200 && (await game.text()).trimEnd().endsWith('//nr-end'), 'сервер: файл игры отдаётся целиком');
  const status = await (await get('/api/status')).json();
  ok(status.ok && status.accounts.configured === false, 'сервер: отвечает о состоянии, настоящая база не подключена', status.version);
  ok((await get('/%2e%2e%2fserver.js')).status === 403, 'сервер: файлы вне папки public закрыты');
}

async function passwordRoom() {
  const host = await Player.connect(srv, 'Хозяин'), friend = await Player.connect(srv, 'Друг'), thief = await Player.connect(srv, 'Чужой');
  const { room } = await host.join({ create: true, pass: 'nitro7' });
  ok(/^\d{6}$/.test(room), 'пароль: комната создана, ID из 6 цифр', room);
  ok((await friend.join({ room })).type === 'needPass', 'пароль: без пароля не пускает');
  ok((await friend.join({ room, pass: 'другой' })).type === 'badPass', 'пароль: с неверным не пускает');
  friend.send('rooms');
  const list = await friend.wait('rooms'), row = list.list.find((r) => r.id === room);
  ok(row?.lock === true && row.n === 1 && !JSON.stringify(list).includes('nitro7'), 'пароль: в списке комнат виден замок, но не сам пароль');
  const hi = await friend.join({ room, pass: 'nitro7' });
  await until('хозяин видит друга', () => host.lobby.players.length === 2);
  ok(hi.type === 'welcome' && hi.room === room, 'пароль: с верным пускает, хозяин видит друга');
  for (let i = 0; i < 6; i++) await thief.join({ room, pass: 'x' + i });
  await until('соединение закрыто', () => thief.closed);
  ok(thief.closed === 1008, 'пароль: после 6 неверных попыток соединение закрыто');
  host.leave();
  await until('друг стал хозяином', () => friend.lobby.host === hi.id);
  ok(friend.lobby.players.length === 1, 'пароль: хозяин ушёл, комната перешла к другу');
  friend.leave();
}

async function mapVote() {
  const all = [];
  for (const name of ['Первый', 'Второй', 'Третий']) all.push(await Player.connect(srv, name));
  const [a, b, c] = all, { room } = await a.join({ create: true });
  await b.join({ room });
  await c.join({ room });
  b.send('start');
  await sleep(300);
  ok(b.lobby.phase === 'lobby', 'карта: начать заезд может только хозяин');
  a.send('start');
  await Promise.all(all.map((p) => p.phase('vote')));
  ok(true, 'карта: хозяин нажал «Начать», голосование открылось у всех');
  a.send('vote', { value: 'нет-такой' });
  a.send('vote', { value: 'day' });
  b.send('vote', { value: 'canyon' });
  await until('два голоса', () => c.lobby.players.filter((p) => p.vote).length === 2);
  const votes = Object.fromEntries(c.lobby.players.map((p) => [p.name, p.vote]));
  ok(!c.lobby.vote.picked && votes['Первый'] === 'day' && votes['Второй'] === 'canyon', 'карта: голоса видны всем, неизвестная карта не принята, ждём третьего');
  c.send('vote', { value: 'canyon' });
  await until('карта выбрана', () => a.lobby.vote?.picked);
  ok(a.lobby.vote.picked === 'canyon', 'карта: победило большинство (2 против 1)', a.lobby.vote.picked);
  const go = await Promise.all(all.map((p) => p.wait('countdown', 8000)));
  ok(all.every((p) => p.lobby.map === 'canyon') && go.every((m) => m.startAt === go[0].startAt), 'карта: отсчёт у всех на выбранной карте, старт в одно время');
  for (const p of all) p.leave();
}

async function botRace() {
  const me = await Player.connect(srv, 'Гонщик');
  await me.join({ create: true });
  me.send('start');
  await me.phase('vote');
  me.send('vote', { value: 'day' });
  const { startAt, slots } = await me.wait('countdown', 8000), bots = me.lobby.players.filter((p) => p.bot);
  ok(bots.length === 5 && new Set(Object.values(slots)).size === 6, 'гонка: на старте 5 ботов и игрок, у каждого своё место');
  // едем по трассе; финиш — чуть позже минуты, быстрее сервер не засчитывает.
  // Место шлём уже на отсчёте, как игра: по нему сервер понимает, что машина ещё перед линией старта
  const track = new Track('day'), at = autopilot(track, 62000);
  const drive = setInterval(() => me.send('state', { p: at(Date.now() - startAt), r: 0, s: 85, prog: 0 }), 60);
  try {
    await me.phase('race', 6000);
    ok(Date.now() >= startAt - 50, 'гонка: началась после отсчёта');
    await sleep(5000);
    const place = (snap, id) => snap.players.find((x) => x.id === id)?.p;
    const snaps = me.got.filter((m) => m.type === 'snap'), first = snaps[0], now = snaps.at(-1);
    const gone = bots.map((b) => Math.hypot(place(now, b.id)[0] - place(first, b.id)[0], place(now, b.id)[2] - place(first, b.id)[2]));
    ok(gone.every((d) => d > 20), 'гонка: все боты поехали', gone.map((d) => d.toFixed(0) + ' м').join(', '));
    me.send('finish');
    await me.wait('noFinish');
    ok(!me.last('finished'), 'гонка: финиш без трёх кругов не засчитан');

    const { list } = await me.wait('results', 75000), my = list.find((x) => x.name === 'Гонщик');
    ok(my.place >= 1 && my.time >= 60000 && my.time < 70000, 'гонка: игрок финишировал', `место ${my.place}, ${(my.time / 1000).toFixed(1)} с`);
    ok(list.map((x) => x.place).join() === '1,2,3,4,5,6' && list.every((x) => x.time > 0), 'гонка: в итогах все шестеро, места с 1 по 6');
  } finally {
    clearInterval(drive);
  }
  const lobby = await me.phase('lobby', 13000);
  ok(lobby.players.length === 1 && !lobby.players[0].ready, 'гонка: после итогов комната снова готова к заезду');
  me.leave();
}

await Promise.all([
  scenario('сервер', serverStarts),
  scenario('пароль', passwordRoom),
  scenario('карта', mapVote),
  scenario('гонка', botRace),
]);
await sleep(300);
ok(srv.exited === undefined && !srv.errors, 'сервер: не упал и не писал ошибок', srv.errors);
process.exit(total());
