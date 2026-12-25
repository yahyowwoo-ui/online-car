// Поток на гоночных трассах: одинаков у всех, машины не сталкиваются, старт свободен, боты объезжают. node tests/raceflow.mjs
import { Track, MAPS } from '../public/js/track.js';
import { RaceFlow } from '../public/js/raceflow.js';
import { BotField, makeBots } from '../public/js/bots.js';
let good = 0, all = 0;
const ok = (n, v, i = '') => (all++, v && good++, console.log(v ? 'OK  ' : 'FAIL', n, i));
const SEED = 1766670000123;
for (const id of Object.keys(MAPS).filter((k) => !MAPS[k].free)) {
  const T = new Track(id), A = new RaceFlow(T, SEED), B = new RaceFlow(T, SEED), L = T.N * T.seg;
  A.set(0);
  const nearStart = Math.min(...A.cars.map((c) => Math.min(c.q, L - c.q)));
  let same = 0, min = 1e9, out = 0, ramp = 0, wall = 0, jump = 0;
  const last = new Map();
  for (let k = 0; k < 20 * 240; k++) {
    const t = k / 20;
    A.set(t);
    if (k % 7 === 0) { B.set(t); for (let q = 0; q < A.cars.length; q++) same = Math.max(same, Math.hypot(A.cars[q].x - B.cars[q].x, A.cars[q].z - B.cars[q].z)); }
    for (const c of A.cars) {
      const p = last.get(c.id);
      if (p) jump = Math.max(jump, Math.hypot(c.x - p[0], c.z - p[1]) * 20);
      last.set(c.id, [c.x, c.z]);
      if (Math.abs(c.off) > T.half - 1) out++;
      for (const r of T.ramps) { const d = c.q - r.i * T.seg; if (d > -2 && d < r.len + 2 && Math.abs(c.off - r.off) < r.w / 2 + 0.9) ramp++; }
      const w = T.splitAt(c.i); if (w && Math.abs(c.off) < w + 1) wall++;
    }
    if (k % 5 === 0) for (const c of A.cars) for (const q of A.cars) if (q.id > c.id && Math.abs(q.y - c.y) < 2.5) min = Math.min(min, Math.hypot(c.x - q.x, c.z - q.z));
  }
  ok(`${id}: ${A.cars.length} машин, у всех одинаково, старт свободен`, same < 1e-6 && nearStart > 60, `до старта ${nearStart.toFixed(0)} м`);
  ok(`${id}: не сталкиваются, едут по асфальту, мимо трамплинов и стен`, min > 3 && !out && !ramp && !wall && jump < 34, `ближе всего ${min.toFixed(1)} м, наибольшая скорость ${(jump * 3.6).toFixed(0)} км/ч, вне ${out}, трамплин ${ramp}, стена ${wall}`);
  // боты
  const lap = (flow) => {
    let n = 0, hit = 0, all = 0;
    const list = makeBots(5, () => 'b' + n++); list.forEach((b, i) => (b.slot = i));
    const F = new BotField(T, list); if (flow) F.flow = new RaceFlow(T, SEED);
    const done = new Map();
    for (let k = 0; k < 20 * 400 && done.size < 5; k++) {
      F.step(0.05, [], k * 0.05);
      for (const c of F.cars) {
        if (c.q >= L && !done.has(c)) done.set(c, k * 0.05);
        if (flow) for (const q of F.flow.cars) { all++; let d = ((c.q % L) + L) % L - q.q; d -= Math.round(d / L) * L; if (Math.abs(d) < 4.2 && Math.abs(c.off - q.off) < 1.7) hit++; }
      }
    }
    return { t: [...done.values()], hit, all };
  };
  const p = lap(false), f = lap(true);
  ok(`${id}: боты доезжают и объезжают поток`, f.t.length === 5 && f.hit < f.all * 0.002, `круг ${p.t[0].toFixed(0)} → ${f.t[0].toFixed(0)} с, касаний ${f.hit} из ${f.all}`);
}
console.log(`ИТОГО ${good} из ${all}`);
process.exit(good === all ? 0 : 1);
