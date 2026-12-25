// Ремонт за монеты: цену считает сервер, повтор не списывает дважды, без денег не проходит. node tests/repair.mjs
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { hitDents, levelOf, repairCost, zoneAt, withLevel } from '../public/js/damage.js';
const { PGlite } = await import(pathToFileURL(createRequire((process.env.PGLITE || 'D:/Claude/tools/pglite') + '/x.js').resolve('@electric-sql/pglite')).href);
const out = [], ok = (c, t, x = '') => (out.push(!!c), console.log(c ? 'OK  ' : 'FAIL', t, x));
// зоны и сила удара
ok(zoneAt(1, 0) === 0 && zoneAt(0.8, 0.6) === 1 && zoneAt(0.8, -0.6) === 2 && zoneAt(-1, 0) === 3 && zoneAt(0, 1) === 6 && zoneAt(0, -1) === 7, 'удар попадает в свою зону');
const soft = hitDents(0, 1, 0, 6), hard = hitDents(0, 1, 0, 30);
ok(levelOf(soft, 0) === 1 && levelOf(soft, 3) === 0, 'слабый удар — одна ступень, противоположная сторона цела');
ok(levelOf(hard, 0) >= 5 && levelOf(hard, 1) > 0 && levelOf(hard, 3) === 0, 'сильный удар мнёт и соседние зоны', hard.toString(8));
let k = 0; for (let i = 0; i < 99; i++) k = hitDents(k, 0, 1, 25);
ok(k <= 0xffffff && levelOf(k, 6) === 7 && k > 0, 'сколько ни бей — не больше предела');
ok(repairCost(0xffffff) === 840 && repairCost(withLevel(0, 5, 3)) === 45, 'цена: 15 монет за ступень, всё — 840');
const db = new PGlite(); await db.exec("create role anon; create role authenticated; create role service_role;");
for (const f of fs.readdirSync('db').filter((x) => x.endsWith('.sql')).sort()) await db.exec(fs.readFileSync('db/' + f, 'utf8'));
const f = async (n, ...a) => Object.values((await db.query(`select ${n}(${a.map((_, i) => '$' + (i + 1)).join()}) as r`, a)).rows[0])[0];
const u = (await f('game_guest', 'a'.repeat(64))).id;
let r = await f('game_repair', u, 'f:1', 90); ok(r.result === 'ok' && Number(r.coins) === 410, 'списано 90 из 500', r.coins);
r = await f('game_repair', u, 'f:1', 90); ok(r.result === 'ok' && Number(r.coins) === 410, 'повтор той же операции не списывает');
r = await f('game_repair', u, 'f:2', 840); ok(r.result === 'poor' && Number(r.coins) === 410, 'не хватает монет — отказ, баланс цел');
r = await f('game_repair', u, 'f:3', -50); ok(r.result === 'bad' && Number(r.coins) === 410, 'отрицательная цена не проходит');
await db.exec('set role anon'); ok(await db.query("select game_repair($1,'x',1)", [u]).then(() => false, () => true), 'игроку напрямую функция закрыта');
console.log('ИТОГО', out.filter(Boolean).length, 'из', out.length); process.exit(out.every(Boolean) ? 0 : 1);
