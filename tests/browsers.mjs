// Одинаковые проверки запуска в разных браузерах. node tests/browsers.mjs <браузер> [порт]
// Нужен playwright (не входит в зависимости игры): PW=папка с node_modules/playwright
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
const pw = createRequire((process.env.PW || 'D:/Claude/tools/pw') + '/x.js')('playwright');
const [name, port = '4010'] = process.argv.slice(2), DIR = process.env.DIR || '.', U = `http://localhost:${port}/`;
const KIND = { chrome: ['chromium', { channel: 'chrome' }], edge: ['chromium', { channel: 'msedge' }], chromium: ['chromium', {}], firefox: ['firefox', {}], webkit: ['webkit', {}] }[name];
const args = KIND[0] === 'chromium' ? ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=d3d11', '--mute-audio'] : [];
const srv = spawn('node', ['server.js'], { cwd: DIR, env: { ...process.env, PORT: port }, stdio: 'ignore' }), sl = (ms) => new Promise((r) => setTimeout(r, ms));
await sl(1500);
const b = await pw[KIND[0]].launch({ ...KIND[1], args, headless: true }), out = [];
const log = (ok, t, x = '') => (out.push(ok), console.log(name.padEnd(9), ok ? 'OK  ' : 'FAIL', t, x));
// ломаем графику по заказу: off — WebGL2 нет совсем, msaa — отказ при сглаживании
const patch = (mode) => `(()=>{window.__mode=${JSON.stringify(mode)};const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,a){if(this.id==='game'&&t==='webgl2'){window.__asks=(window.__asks||[]).concat(a&&a.antialias?'со сглаживанием':'без');if(window.__mode==='off'||(window.__mode==='msaa'&&a&&a.antialias))return null}return g.call(this,t,a)}})()`;
const st = (p) => p.evaluate(() => ({ ready: !!window.__nrReady, loops: window.__nrLoops || 0, err: !document.getElementById('bootErr').classList.contains('hidden'), title: document.getElementById('bootTitle').textContent, diag: document.getElementById('bootDiag').innerText.replace(/\s+/g, ' ').slice(0, 170), menu: getComputedStyle(document.getElementById('menu')).display !== 'none', asks: window.__asks, info: window.__boot?.info, menuErr: document.getElementById('menuErr').textContent }));
const open = async (mode, route, opt = {}) => {
  const c = await b.newContext({ viewport: { width: 1100, height: 620 }, ...opt }), p = await c.newPage(), errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  if (mode) await p.addInitScript(patch(mode));
  if (route) await route(p);
  const t = Date.now();
  await p.goto(U, { waitUntil: 'commit' });
  await p.waitForSelector('#playBtn', { state: 'visible', timeout: 15000 });
  p.menuMs = Date.now() - t;
  return Object.assign(p, { errs, t, ctx: c });
};
const ready = (p, ms = 45000) => p.waitForFunction(() => window.__nrReady || !document.getElementById('bootErr').classList.contains('hidden'), null, { timeout: ms }).catch(() => {});
try {
  let p = await open('', null), s;
  await ready(p);
  s = await st(p);
  log(s.ready && !s.err && s.loops === 1, 'обычный запуск', `меню ${p.menuMs} мс, игра ${Date.now() - p.t} мс, ${b.version()}, ${s.info.gpu || ''}${s.info.safe ? ' облегчённый' : ''} ${s.err ? s.title + ' ' + s.diag : ''}`);
  if (s.ready) {
    await p.fill('#nameInput', 'Санҷиш');
    await p.click('#worldBtn');
    await p.click('#goCity');
    const t = Date.now();
    await p.waitForFunction(() => document.body.classList.contains('free'), null, { timeout: 60000 }).catch(() => {});
    await sl(3500);
    const f = await p.evaluate(() => new Promise((r) => { let n = 0; const t = performance.now(), g = (q) => (n++, q - t > 3000 ? r(Math.round(n / 3)) : requestAnimationFrame(g)); requestAnimationFrame(g); }));
    log(await p.evaluate(() => document.body.classList.contains('free')), 'вход в Душанбе и сервер', `${Date.now() - t - 6500} мс, ${f} к/с`);
    await p.screenshot({ path: `${process.env.SHOT || '.'}/b-${name}.png` });
    const lost = await p.evaluate(async () => { const x = document.getElementById('game').getContext('webgl2').getExtension('WEBGL_lose_context'); if (!x) return 'нет расширения'; x.loseContext(); await new Promise((r) => setTimeout(r, 900)); const a = !document.getElementById('glNote').classList.contains('hidden'); x.restoreContext(); await new Promise((r) => setTimeout(r, 2500)); return a + '/' + document.getElementById('glNote').classList.contains('hidden') + '/' + !document.getElementById('game').getContext('webgl2').isContextLost(); });
    log(lost === 'true/true/true', 'потеря и возврат видеокарты', lost);
    await p.evaluate(() => { Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); });
    await sl(500);
    log((await st(p)).loops === 1 && !p.errs.length, 'один игровой цикл, ошибок скрипта нет', p.errs.slice(0, 2).join(' | '));
  }
  await p.ctx.close();
  p = await open('msaa'); await ready(p); s = await st(p);
  log(s.ready && !s.err && s.loops === 1 && s.asks?.join() === 'со сглаживанием,без', 'отказ со сглаживанием → повтор без него', s.asks?.join(' → ') + ' циклов ' + s.loops);
  await p.ctx.close();
  p = await open('off'); await ready(p); s = await st(p);
  log(!s.ready && s.err && s.menu, 'WebGL2 нет → меню и диагностика', `${s.title} | ${s.diag}`);
  await p.screenshot({ path: `${process.env.SHOT || '.'}/b-${name}-off.png` });
  await p.fill('#nameInput', 'Меню').catch(() => {});
  await p.click('#bootHide'); const closed = !(await st(p)).err; await p.click('#garageBtn'); const again = (await st(p)).err;
  log(closed && again && (await p.inputValue('#nameInput')) === 'Меню', 'меню живое: ник пишется, окно закрывается, кнопка объясняет причину');
  await p.evaluate(() => (window.__mode = '')); await p.click('#bootReload'); await ready(p); await sl(300);
  await p.waitForFunction(() => window.__nrReady, null, { timeout: 30000 }).catch(() => {}); s = await st(p);
  log(s.ready && !s.err && s.loops === 1, 'графика вернулась → «Боз як бор» запускает игру, окно исчезло', 'циклов ' + s.loops);
  await p.ctx.close();
  let n = 0;
  p = await open('', (q) => q.route('**/dist/game.js*', (r) => (++n < 3 ? r.abort() : r.continue()))); await ready(p); s = await st(p);
  log(s.ready && !s.err, 'файл игры не отдался два раза → третий раз удачно', 'запросов ' + n); await p.ctx.close();
  p = await open('', (q) => q.route('**/dist/game.js*', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: 'console.log(1)' }))); await ready(p); s = await st(p);
  log(!s.ready && s.err && /бор нашуд/.test(s.title), 'битый файл игры → ошибка загрузки, а не графики', s.title); await p.ctx.close();
  p = await open('', (q) => q.route('**/*.webp', (r) => r.abort())); await ready(p); await sl(2500); s = await st(p);
  log(s.ready && !s.err, 'не скачались картинки → игра всё равно идёт'); await p.ctx.close();
  p = await open('', (q) => q.route('**/*.glb', (r) => r.abort())); await ready(p); await p.waitForFunction(() => document.querySelector('#menuErr button'), null, { timeout: 40000 }).catch(() => {}); s = await st(p);
  log(s.ready && !s.err && /Мошин бор нашуд/.test(s.menuErr), 'нет машины → своя ошибка с кнопкой', s.menuErr); await p.ctx.close();
} catch (e) { log(false, 'тест прервался', e.message.split('\n')[0]); }
console.log(name, 'ИТОГО', out.filter(Boolean).length, 'из', out.length);
await b.close().catch(() => {});
srv.kill();
process.exit();
