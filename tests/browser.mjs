// Та же гонка, но в настоящей игре: меню, комната с паролем, голосование, заезд и таблица итогов в браузере.
// node tests/browser.mjs (около 90 с). Нужен playwright (не входит в зависимости игры): PW=папка с node_modules/playwright
import { startServer, Player, checks, autopilot, until } from './helpers.mjs';
import { findPlaywright, launch } from './playwright.mjs';
import { Track } from '../public/js/track.js';

const pw = findPlaywright();
if (!pw) {
  console.log('Не найден playwright: укажите PW=папка с node_modules/playwright');
  process.exit(1);
}
const { ok, scenario, total } = checks();
const srv = await startServer(), browser = await launch(pw);
const page = await browser.newPage({ viewport: { width: 900, height: 500 } }), errors = [];
page.on('pageerror', (e) => errors.push(e.message));
const shown = (css, ms = 30000) => page.waitForSelector(css, { state: 'visible', timeout: ms });

await scenario('игра в браузере', async () => {
  await page.goto(srv.url);
  await page.waitForFunction(() => window.__nrReady, null, { timeout: 90000 });
  ok(true, 'браузер: игра загрузилась');

  const friend = await Player.connect(srv, 'Друг'), { room } = await friend.join({ create: true, pass: 'nitro7' });
  await page.fill('#nameInput', 'Гонщик');
  await page.click('#friendsBtn');
  await page.click('#roomSeg [data-v=join]');
  await page.fill('#codeInput', room);
  await page.fill('#passInput', 'другой');
  await page.click('#friendsGo');
  const why = await until('сообщение о пароле', () => page.innerText('#roomErr'), 30000);
  ok(!(await page.isVisible('#lobbyPanel')) && friend.lobby.players.length === 1, 'браузер: с неверным паролем не пускает и объясняет почему', why);
  friend.leave();

  await page.click('#roomSeg [data-v=new]');
  await page.fill('#passInput', 'nitro7');
  await page.click('#friendsGo');
  await shown('#lobbyPanel');
  ok(/^\d{6}$/.test((await page.innerText('#roomId')).replace(/\D/g, '')) && (await page.innerText('#roomPass')) === 'nitro7', 'браузер: комната создана, видны ID и пароль');

  await page.click('#readyBtn');
  await shown('#voteCards [data-v=day]');
  ok(true, 'браузер: открылось голосование за карту');
  // дальше место машины серверу шлёт автопилот, а не игра: иначе пришлось бы по-настоящему проехать три круга
  const track = new Track('day'), at = autopilot(track, 62000);
  const path = Array.from({ length: 6300 }, (_, i) => at(i * 10)); // место на каждые 10 мс
  await page.evaluate((path) => {
    const send = WebSocket.prototype.send;
    let startAt = 0, ws = null;
    WebSocket.prototype.send = function (text) {
      if (ws !== this) {
        ws = this;
        ws.addEventListener('message', (e) => {
          const m = JSON.parse(e.data);
          if (m.type === 'countdown') startAt = m.startAt;
        });
      }
      const type = JSON.parse(text).type;
      if (type !== 'state' && type !== 'finish') send.call(this, text);
    };
    setInterval(() => {
      if (!startAt) return;
      const i = Math.min(path.length - 1, Math.max(0, Math.floor((Date.now() - startAt) / 10)));
      send.call(ws, JSON.stringify({ type: 'state', p: path[i], r: 0, s: 85, prog: 0 }));
    }, 60);
  }, path);
  await page.click('#voteCards [data-v=day]');
  await page.waitForFunction(() => document.getElementById('vote').classList.contains('hidden'), null, { timeout: 15000 });
  await page.keyboard.down('KeyW');
  const speed = await until('машина поехала', async () => { const v = parseInt(await page.innerText('#speed'), 10); return v > 20 && v; }, 30000);
  ok(true, 'браузер: заезд начался, машина едет от клавиши газа', speed + ' км/ч');
  await page.keyboard.up('KeyW');

  await shown('#results', 90000);
  const rows = await page.$$eval('#resTable tr', (list) => list.map((r) => ({ me: r.className === 'me', cells: [...r.cells].map((c) => c.textContent) })));
  const my = rows.find((r) => r.me);
  ok(rows.length === 6 && rows.every((r, i) => r.cells[0] === String(i + 1)) && my?.cells[1] === 'Гонщик', 'браузер: таблица итогов, 6 мест, есть строка игрока', my?.cells.join(' '));
});
ok(!errors.length, 'браузер: ошибок скрипта нет', errors.slice(0, 3).join(' | '));
await browser.close();
process.exit(total());
