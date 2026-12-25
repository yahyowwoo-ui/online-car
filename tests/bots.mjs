// Боты по правилам режима игрока. node tests/bots.mjs
import { BotField, makeBots } from '../public/js/bots.js';
import { Track } from '../public/js/track.js';
let good = 0, all = 0;
const ok = (n, v, i = '') => (all++, v && good++, console.log(v ? 'OK  ' : 'FAIL', n, i));
const T = new Track('day'), L = T.N * T.seg;
function lap(humans, sim) {
  let n = 0, brake = 0, side = 0;
  const list = makeBots(5, () => 'b' + n++);
  list.forEach((b, i) => (b.slot = i));
  const F = new BotField(T, list);
  F.sim = sim;
  const first = new Map();
  for (let k = 0; k < 6000 && first.size < 5; k++) {
    const was = F.cars.map((c) => c.v);
    F.step(0.05, humans);
    F.cars.forEach((c, i) => {
      brake = Math.max(brake, (was[i] - c.v) / 0.05);
      side = Math.max(side, c.v * c.v * Math.abs(T.curv[((Math.floor(c.q / T.seg) % T.N) + T.N) % T.N]));
      if (c.q >= L && !first.has(c)) first.set(c, F.t);
    });
  }
  return { t: [...first.values()], brake, side, sim: F.sim };
}
const p = T.gridPose(5).pos, man = (sim) => ({ p: [p.x, p.y, p.z], s: 0, prog: 0, sim, finished: false });
const easy = lap([], false), hard = lap([], true);
ok('все боты доезжают круг в обоих режимах', easy.t.length === 5 && hard.t.length === 5);
ok('в «Симуляторе» круг заметно медленнее', hard.t[0] > easy.t[0] * 1.4, `${easy.t[0].toFixed(0)} → ${hard.t[0].toFixed(0)} с`);
ok('в «Симуляторе» перегрузка в повороте не больше 0,75 g', hard.side < 0.75 * 9.81, (hard.side / 9.81).toFixed(2) + ' g');
const F = (h) => { let n = 0; const b = makeBots(1, () => 'x' + n++); b[0].slot = 0; const f = new BotField(T, b); f.step(0.05, h); return f.sim; };
ok('один игрок в «Симуляторе» → правила симулятора', F([man(true)]) === true);
ok('хоть один в другом режиме → обычные правила', F([man(true), man(false)]) === false);
console.log(`ИТОГО ${good} из ${all}`);
process.exit(good === all ? 0 : 1);
