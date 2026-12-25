// Диагностика: настоящие числа игры и график времени кадра. Открывается клавишей F3 или кнопкой в настройках.
// Пока панель закрыта, пишется только время кадра — это одно число в кольцевой буфер.
import { tr } from './lang.js';

const N = 3600;
const ft = new Float32Array(N); // мс между кадрами
let n = 0, last = 0, panel = null, text = null, cv = null, shownAt = 0, recAt = 0, recFrom = 0, done = '';
const spent = { phys: 0, draw: 0, phys0: 0, draw0: 0 };

// Время видеокарты: асинхронный таймер, ответ приходит через несколько кадров, поэтому игра его не ждёт.
// Меряем, только пока панель открыта; где браузер таймер не даёт — честно пишем «нет данных».
const gpu = { gl: null, ext: undefined, q: [], on: null, ms: null };
export function gpuBegin(renderer) {
  if (!diagOpen()) return;
  const gl = renderer.getContext();
  if (gpu.gl !== gl || gpu.ext === undefined) Object.assign(gpu, { gl, ext: gl.getExtension('EXT_disjoint_timer_query_webgl2'), q: [], on: null, ms: null });
  if (!gpu.ext || gl.isContextLost()) return;
  while (gpu.q.length && gl.getQueryParameter(gpu.q[0], gl.QUERY_RESULT_AVAILABLE)) {
    const q = gpu.q.shift(), v = gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6;
    if (!gl.getParameter(gpu.ext.GPU_DISJOINT_EXT)) gpu.ms = gpu.ms === null ? v : gpu.ms * 0.9 + v * 0.1;
    gl.deleteQuery(q);
  }
  if (gpu.q.length > 8) return;
  gpu.on = gl.createQuery();
  gl.beginQuery(gpu.ext.TIME_ELAPSED_EXT, gpu.on);
}
export function gpuEnd() {
  if (!gpu.on) return;
  gpu.gl.endQuery(gpu.ext.TIME_ELAPSED_EXT);
  gpu.q.push(gpu.on);
  gpu.on = null;
}
export const diagOpen = () => !!panel && !panel.hidden;
// время куска кадра: mark('phys', () => …) не нужен — передаём готовые миллисекунды
export function spend(kind, ms) { spent[kind] = spent[kind] * 0.95 + ms * 0.05; }
export function frameTick(at = performance.now()) {
  if (last) {
    const d = at - last;
    if (d < 1000) (ft[n % N] = d), n++; // свёрнутая вкладка — не кадр
  }
  last = at;
}
export function stats(count) {
  const k = Math.min(count, n, N);
  if (k < 10) return null;
  const a = Array.from({ length: k }, (_, i) => ft[(n - 1 - i) % N]).sort((p, q) => q - p), sum = a.reduce((s, v) => s + v, 0), worst = a.slice(0, Math.max(1, Math.round(k / 100)));
  return { frames: k, avg: (k * 1000) / sum, low: (worst.length * 1000) / worst.reduce((s, v) => s + v, 0), mid: a[Math.floor(k * 0.5)], p95: a[Math.floor(k * 0.05)], p99: a[Math.floor(k * 0.01)], over50: a.filter((v) => v > 50).length, over100: a.filter((v) => v > 100).length, max: a[0], long: a.filter((v) => v > 33.4).length, sec: sum / 1000 };
}
let info = () => [];
let server = null;
async function askServer() {
  try {
    const t = performance.now(), r = await fetch('/api/status', { cache: 'no-store' });
    server = await r.json();
    server.ms = performance.now() - t;
  } catch {
    server = { lost: true };
  }
}
const base = () => (!server ? '…' : server.lost ? tr('нет связи') : !server.accounts.configured ? tr('не настроена') : server.accounts.database ? tr('отвечает') : tr('не отвечает'));
function lines() {
  const s = stats(600), f = (v, d = 0) => (v === undefined || v === null ? '—' : v.toFixed(d)), rows = [];
  if (s) rows.push([tr('Среднее'), f(s.avg) + ' FPS'], [tr('Худший 1 %'), f(s.low) + ' FPS'], [tr('Время кадра'), `${f(s.mid, 1)} · p95 ${f(s.p95, 1)} · p99 ${f(s.p99, 1)} · max ${f(s.max)} ms`], [tr('Длинные кадры'), `>50 ms: ${s.over50} · >100 ms: ${s.over100}`]);
  rows.push([tr('Видеокарта'), gpu.ms === null ? tr('нет данных') : f(gpu.ms, 1) + ' ms']);
  rows.push([tr('Физика'), f(spent.phys, 2) + ' ms'], [tr('Отрисовка'), f(spent.draw, 2) + ' ms'], ...info(), [tr('База данных'), base()]);
  if (server && !server.lost) rows.push(['Google', server.accounts.google ? tr('отвечает') : tr('не настроена')], [tr('Версия'), `${server.version}${server.build ? ' · ' + server.build : ''}`]);
  if (done) rows.push(['30 s', done]);
  return rows;
}
function draw() {
  const g = cv.getContext('2d'), W = cv.width, H = cv.height, top = 50;
  g.fillStyle = '#101318';
  g.fillRect(0, 0, W, H);
  for (const [ms, c] of [[16.7, '#22c982'], [33.3, '#e4b95d']]) (g.fillStyle = c), g.fillRect(0, H - (ms / top) * H, W, 1);
  for (let i = 0; i < W && i < n; i++) {
    const v = ft[(n - 1 - i + N * 4) % N], h = Math.min(H, (v / top) * H);
    g.fillStyle = v > 33.4 ? '#e74848' : v > 17.5 ? '#e4b95d' : '#bfc7d1';
    g.fillRect(W - 1 - i, H - h, 1, h);
  }
}
export function diagFrame(now = performance.now()) {
  if (recFrom && now - recAt > 30000) {
    const s = stats(n - recFrom);
    if (s) done = `${s.avg.toFixed(0)} FPS · 1% ${s.low.toFixed(0)} · p95 ${s.p95.toFixed(1)} ms · >33 ms: ${s.long}`;
    recFrom = 0;
    shownAt = 0;
  }
  if (!diagOpen() || now - shownAt < 250) return;
  shownAt = now;
  draw();
  text.replaceChildren(...lines().flatMap(([a, b]) => { const x = document.createElement('dt'), y = document.createElement('dd'); x.textContent = a; y.textContent = b; return [x, y]; }));
  if (recFrom) panel.querySelector('[data-a=rec]').textContent = tr`Запись: ${Math.max(0, Math.ceil(30 - (now - recAt) / 1000))} с`;
  else panel.querySelector('[data-a=rec]').textContent = tr('Записать 30 секунд');
}
export function initDiag(rows) { info = rows; }
export function toggleDiag(on = !diagOpen()) {
  if (!panel) {
    panel = document.createElement('div');
    panel.id = 'diag';
    panel.hidden = true;
    const head = document.createElement('b'), bar = document.createElement('div');
    head.textContent = tr('Диагностика');
    cv = Object.assign(document.createElement('canvas'), { width: 260, height: 64 });
    text = document.createElement('dl');
    for (const [a, t] of [['rec', tr('Записать 30 секунд')], ['copy', tr('Скопировать')], ['x', '×']]) { const q = document.createElement('button'); q.type = 'button'; q.dataset.a = a; q.textContent = t; if (a === 'x') q.setAttribute('aria-label', tr('Закрыть')); bar.append(q); }
    bar.onclick = (e) => {
      const a = e.target.dataset.a;
      e.target.blur?.();
      if (a === 'x') toggleDiag(false);
      if (a === 'rec' && !recFrom) (recFrom = n || 1), (recAt = performance.now()), (done = '');
      if (a === 'copy') navigator.clipboard?.writeText(lines().map((r) => r.join(': ')).join('\n')).then(() => (e.target.textContent = tr('Скопировано')), () => {});
    };
    panel.append(head, cv, text, bar);
    document.body.append(panel);
  }
  panel.hidden = !on;
  if (on) (shownAt = 0), askServer();
}
