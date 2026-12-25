// Правила денег и аккаунтов на настоящем SQL: node tests/db.mjs
import { openDb } from './pglocal.mjs';

const db = await openDb(), out = [];
const f = async (fn, ...a) => {
  const list = a.map((_, i) => '$' + (i + 1)).join(', ');
  return (await db.query('select public.' + fn + '(' + list + ') as v', a)).rows[0].v;
};
const ok = (c, t, x = '') => {
  out.push(!!c);
  console.log(c ? 'OK  ' : 'FAIL', t, x);
};
const bad = (p) => p.then(() => false, () => true);
const h = (c) => c.repeat(64);

const g = await f('game_guest', h('a')), u = g.id;
ok(g.coins === 500 && g.cars.length === 7 && !g.google && Number(g.number) >= 100001, 'гость создан: 500 монет, 7 машин, номер', g.number);
let r = await f('game_buy_upgrade', u, 'b1', 'sport', 'v', 0);
ok(r.coins === 350 && r.level === 1 && r.result === 'ok', 'улучшение куплено за 150');
r = await f('game_buy_upgrade', u, 'b1', 'sport', 'v', 0);
ok(r.coins === 350 && r.level === 1 && r.result === 'ok', 'та же покупка повторно: деньги не списаны');
r = await f('game_buy_upgrade', u, 'b2', 'sport', 'v', 0);
ok(r.result === 'changed' && r.coins === 350, 'второе устройство со старой ступенью: отказ');
await f('game_buy_upgrade', u, 'b3', 'sport', 'v', 1);
r = await f('game_buy_upgrade', u, 'b4', 'sport', 'v', 2);
ok(r.result === 'poor' && r.coins === 100, 'не хватает монет: отказ', r.coins);
ok(await bad(f('game_money', u, 'x', 'hack', -1000)), 'прямое списание в минус отклонено');
ok(await bad(db.query('update wallets set balance = -5')), 'таблица сама не принимает минус');
r = await f('game_race', u, 'race:1', 'race:day', 300, 90000);
ok(r.coins === 400, 'приз за гонку');
r = await f('game_race', u, 'race:1', 'race:day', 300, 80000);
ok(r.coins === 400, 'тот же приз второй раз не начислен');
r = await f('game_mission', u, 's1', 2, 160, false, 'm1', 0);
ok(r.paid === 450, 'две звезды: 150 + 300');
r = await f('game_mission', u, 's1', 3, 200, false, 'm2', 120);
ok(r.paid === 720, 'третья звезда 600 и повтор 120, старые звёзды не оплачены', r.paid);
let sum = 0;
for (let i = 0; i < 30; i++) sum += (await f('game_earn', u, 'k' + i, 'km', 50, 1000)).paid;
ok(sum === 1000, 'дневной предел чистых километров', sum);
let last;
for (let i = 0; i < 40; i++) last = await f('game_mission', u, 'shard' + i, 1, 0, false, 'z' + i, 0);
ok(last.paid === 3100, 'все 40 осколков: 100 и бонус 3000');

await db.query("insert into vehicle_catalog values ('testcar', 2000)");
ok((await f('game_buy_upgrade', u, 'b9', 'testcar', 'v', 0)).result === 'notOwned', 'чужую машину улучшить нельзя');
const c0 = (await f('game_state', u)).coins;
r = await f('game_buy_car', u, 'c1', 'testcar');
ok(r.result === 'ok' && r.coins === c0 - 2000, 'платная машина куплена');
r = await f('game_buy_car', u, 'c2', 'testcar');
ok(r.coins === c0 - 2000, 'вторая покупка той же машины не списывает');

r = await f('game_google', 'sub1', h('b'), h('a'));
ok(r.how === 'linked' && r.id === u, 'Google привязан к гостю, прогресс на месте');
ok((await f('game_session', h('a'))) === null, 'старый гостевой ключ погашен');
r = await f('game_google', 'sub1', h('c'), null);
ok(r.how === 'known' && r.id === u && r.coins === c0 - 2000 && r.best.s1.n === 3, 'вход с другого устройства: тот же прогресс');
const g2 = await f('game_guest', h('d'));
r = await f('game_google', 'sub1', h('e'), h('d'));
ok(r.id === u && (await f('game_session', h('d'))).id === g2.id, 'гость второго устройства не потерян');
await f('game_logout', h('c'));
ok((await f('game_session', h('c'))) === null && (await f('game_session', h('b'))).id === u, 'выход закрывает только это устройство');

const old = { coins: 99999999, ups: { sport: { v: 9, a: 2, zz: 3 } }, missions: { s1: { v: 200, n: 3 }, shard5: { v: 0, n: 1 } } };
r = await f('game_import', g2.id, old);
ok(r.coins === 50000 && r.ups.sport.v === 5 && r.ups.sport.a === 2 && !r.ups.sport.zz && Number(r.xp) === 0, 'перенос: потолок 50 000, ступени не выше 5');
r = await f('game_import', g2.id, { coins: 1 });
ok(r.coins === 50000, 'второй перенос ничего не меняет');
r = await f('game_mission', g2.id, 's1', 3, 210, false, 'q', 0);
ok(r.paid === 0, 'за перенесённые звёзды второй раз не платим');

const save = { name: 'Рустам', car: 'jeep', settings: { sens: 1.2 }, tunes: { jeep: { neon: 'red' }, none: {} }, place: { map: 'dushanbe', x: 1, z: 2, yaw: 0 }, coins: 1e9 };
await f('game_save', g2.id, save);
r = await f('game_state', g2.id);
ok(r.name === 'Рустам' && r.car === 'jeep' && r.tunes.jeep.neon === 'red' && r.settings.sens === 1.2 && r.coins === 50000, 'вид и настройки сохранены, деньги так не меняются');
const same = await db.query('select bool_and(w.balance = t.s) as ok from wallets w join (select user_id, sum(amount) s from transactions group by 1) t using (user_id)');
ok(same.rows[0].ok, 'баланс каждого равен сумме журнала');

for (const role of ['anon', 'authenticated']) {
  await db.exec('set role ' + role);
  const shut = (await bad(db.query('select * from wallets'))) && (await bad(f('game_money', u, 'h', 'hack', 1000))) && (await bad(f('game_state', u)));
  await db.exec('reset role');
  ok(shut, role + ': закрыты и таблицы, и функции');
}
await db.exec('set role service_role');
ok((await f('game_guest', h('f'))).coins === 500, 'service_role работает');
await db.exec('reset role');

console.log('ИТОГО', out.filter(Boolean).length, 'из', out.length);
process.exit(out.every(Boolean) ? 0 : 1);
