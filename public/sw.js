// Кэш игры. Версию подставляет сервер: новая сборка — новый кэш, старый удаляется целиком и не смешивается с новым.
const CACHE = 'tj-__VERSION__';
const CORE = ['/', '/style.css', '/dist/game.js', '/manifest.json', '/icons/192.png', '/maps/dushanbe.json', '/models/coupe.glb',
  '/fonts/montserrat-latin-800-normal.woff2', '/fonts/montserrat-latin-800-italic.woff2', '/fonts/montserrat-cyrillic-800-normal.woff2',
  '/fonts/montserrat-cyrillic-800-italic.woff2', '/fonts/montserrat-cyrillic-ext-800-normal.woff2', '/fonts/montserrat-cyrillic-ext-800-italic.woff2'];
addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE.map((u) => new Request(u, { cache: 'no-cache' }))))));
addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('tj-') && n !== CACHE).map((n) => caches.delete(n)))).then(() => clients.claim())));
// обновляемся, только когда игрок сам нажал кнопку в меню
addEventListener('message', (e) => e.data === 'update' && skipWaiting());
addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url);
  // ответы сервера об игроках и всё чужое мимо кэша
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/') || u.pathname === '/sw.js') return;
  const key = r.mode === 'navigate' ? '/' : u.pathname;
  // повторная попытка загрузчика: берём из сети и заменяем испорченную копию
  if (u.searchParams.has('r')) return e.respondWith(fetch(r).then(async (f) => (f.ok && (await (await caches.open(CACHE)).put(key, f.clone()).catch(() => {})), f)));
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const hit = await c.match(key);
    if (hit) return hit;
    const f = await fetch(r);
    if (f.ok && f.type === 'basic' && r.mode !== 'navigate' && !r.headers.has('range')) c.put(key, f.clone()).catch(() => {}); // место кончилось — просто не запоминаем
    return f;
  }));
});
