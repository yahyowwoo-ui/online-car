// Награды открытого мира: сервер платит только за то, что видел сам. node tests/proof.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs';
import { table } from '../scripts/bake-missions.mjs';
const { seen, check, fresh, TABLE } = createRequire(import.meta.url)('../proof.js');
let good = 0, all = 0;
const ok = (n, v, i = '') => (all++, v && good++, console.log(v ? 'OK  ' : 'FAIL', n, i));
ok('missions.json совпадает с игрой', JSON.stringify(await table()) === JSON.stringify(TABLE), 'иначе: node scripts/bake-missions.mjs');
// едем по прямой от a к b со скоростью kmh; jitter — сообщения приходят пачками; slide — угол заноса
function ride(x, map, a, b, kmh, t, { jitter = 0, slide = 0 } = {}) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), v = kmh / 3.6, n = Math.ceil((L / v) * 20), yaw = Math.atan2(b[0] - a[0], b[1] - a[1]) + slide;
  let arrive = t;
  for (let k = 0; k <= n; k++) {
    const own = t + k * 50;
    arrive = jitter ? t + Math.ceil((k * 50) / jitter) * jitter : own;
    seen(x, map, [a[0] + ((b[0] - a[0]) * k) / n, 0, a[1] + ((b[1] - a[1]) * k) / n], yaw, own, arrive);
  }
  return arrive;
}
const T0 = 1e12, s1 = TABLE.bay.events.s1, [sx, sz] = s1.at;
let x = fresh(), t;
ok('радар без поездки: отказ', check(x, 's1', 190, T0) === null);
t = ride(x, 'bay', [sx, sz - 300], [sx, sz + 30], 195, T0);
ok('честный радар 195 км/ч: три звезды', check(x, 's1', 195, t)?.stars === 3, JSON.stringify(check(x, 's1', 195, t)));
x = fresh(); t = ride(x, 'bay', [sx, sz - 300], [sx, sz + 30], 192, T0, { jitter: 250 });
ok('честный радар при рывках связи', check(x, 's1', 192, t)?.stars === 3, JSON.stringify(check(x, 's1', 192, t)));
x = fresh(); t = ride(x, 'bay', [sx, sz - 300], [sx, sz + 30], 90, T0);
ok('ехал 90, прислал 400: три звезды не дают', (check(x, 's1', 400, t)?.stars ?? 9) <= 1, JSON.stringify(check(x, 's1', 400, t)));
ok('старый проезд не годится', check(x, 's1', 90, t + 40e3) === null);
const g = TABLE.bay.events.g1;
x = fresh(); t = ride(x, 'bay', g.at, g.to, 130, T0);
ok('драг за 11,1 с: честно', check(x, 'g1', 11.4, t)?.stars === 2, JSON.stringify(check({ ...x, done: { ...x.done }, from: { ...x.from } }, 'g1', 11.4, t)));
x = fresh(); t = ride(x, 'bay', g.at, g.to, 130, T0);
ok('драг: прислал 3 секунды — отказ', check(x, 'g1', 3, t) === null);
x = fresh(); ride(x, 'bay', g.at, g.at, 100, T0); seen(x, 'bay', g.at.length ? [g.at[0], 0, g.at[1]] : 0, 0, T0, T0); seen(x, 'bay', [g.to[0], 0, g.to[1]], 0, T0 + 100, T0 + 100);
ok('телепорт к финишу — отказ', check(x, 'g1', 11, T0 + 200) === null);
const d = TABLE.bay.events.d4;
x = fresh(); t = ride(x, 'bay', d.at, d.to, 80, T0);
ok('дрифт без заноса: звёзд нет', check(x, 'd4', 1500, t)?.stars === 0);
x = fresh(); t = ride(x, 'bay', d.at, d.to, 80, T0, { slide: 0.5 });
const sum = Math.round(x.slip); x.done.d4 && ok('дрифт с заносом оплачен', check(x, 'd4', sum, t)?.stars > 0, sum + ' очков');
const [q] = TABLE.dushanbe.shards;
x = fresh(); ok('осколок издалека: отказ', check(x, 'shard0', 0, T0) === null);
seen(x, 'dushanbe', [q[0] + 2, 0, q[1]], 0, T0, T0); ok('осколок рядом: засчитан', check(x, 'shard0', 0, T0 + 500)?.stars === 1);
const src = fs.readFileSync('account.js', 'utf8'); ok('сервер не берёт число звёзд из браузера', !/m\.stars/.test(src));
console.log(`ИТОГО ${good} из ${all}`);
process.exit(good === all ? 0 : 1);
