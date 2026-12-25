// Одна и та же машина, те же нажатия, разная частота кадров. Физика идёт шагом 1/120 с, поэтому путь должен совпасть. node tests/fps.mjs
import fs from 'node:fs';
import * as THREE from 'three';
import { CarPhysics } from '../public/js/car.js';
import { OpenTrack } from '../public/js/open.js';
import { loadDushanbe } from '../public/js/dushanbe.js';
import { useRoad } from '../public/js/track.js';
const T = new OpenTrack(await loadDushanbe(JSON.parse(fs.readFileSync('public/maps/dushanbe.json', 'utf8')))); useRoad(T);
const DT = 1 / 120, R = [...T.roads].filter((r) => r.r >= 4 && r.one).sort((a, b) => b.to - b.from - (a.to - a.from))[0], i0 = R.from + 20, a = T.at(i0, 0), t = T.tan[i0];
const wrap = (q) => Math.atan2(Math.sin(q), Math.cos(q));
// водитель смотрит на дорогу раз в кадр, как настоящий игрок: разгон, перестроения, торможение, снова разгон
const run = (fps) => {
  const B = new CarPhysics();
  T.refY = undefined;
  B.reset(a, Math.atan2(t.x, t.z));
  let acc = 0, time = 0, i = i0, top = 0, hit = 0, frame = 0;
  while (++frame <= 25 * fps) {
    const dt = 1 / fps;
    time = frame / fps;
    let best = 1e9;
    for (let u = 0, c = i; u < 40; u++) { const j = T.step(c, u), d = Math.hypot(T.pts[j].x - B.pos.x, T.pts[j].z - B.pos.z); if (d < best) (best = d), (i = j); }
    const off = Math.floor(time / 4) % 2 ? 2 : -2, g = T.at(T.step(i, 3 + Math.floor(B.fwd / 6)), off), an = wrap(Math.atan2(g.x - B.pos.x, g.z - B.pos.z) - B.yaw), brake = time > 12 && time < 14;
    acc += dt;
    while (acc >= DT - 1e-9) {
      B.update(DT, { up: !brake && B.fwd < 34, down: brake, steer: Math.max(-1, Math.min(1, an * 2)) }, T);
      acc -= DT;
      top = Math.max(top, B.fwd);
      hit = Math.max(hit, B.wallHit || 0);
    }
  }
  return { x: B.pos.x, z: B.pos.z, m: (i - i0) * 4, v: top * 3.6, end: B.fwd * 3.6, hit };
};
const base = run(60);
let bad = 0;
for (const fps of [30, 60, 90, 120]) {
  const r = run(fps), d = Math.hypot(r.x - base.x, r.z - base.z), k = (d / base.m) * 100;
  if (k > 1 || r.hit > 1) bad++;
  console.log(String(fps).padStart(3), 'к/с: проехал', r.m, 'м, разница с 60 к/с', d.toFixed(2), 'м (' + k.toFixed(2) + '%), скорость до', r.v.toFixed(1) + ', в конце', r.end.toFixed(1), 'км/ч', r.hit > 1 ? 'УДАР' : '');
}
console.log(bad ? 'FAIL' : 'OK', 'физика не зависит от частоты кадров (допуск 1%)');
process.exit(bad ? 1 : 0);
