// Семь машин едут по улицам Душанбе; каждое колесо (настоящая ступица и радиус из модели) сравнивается с нарисованной поверхностью.
// node tests/wheels.mjs часть частей
import fs from 'node:fs';
import * as THREE from 'three';
import { T, seen } from './surface.mjs';
import { CarPhysics, plantWheels } from '../public/js/car.js';
import { useRoad } from '../public/js/track.js';
useRoad(T);
const [part, parts] = process.argv.slice(2).map(Number), IDS = ['sport', 'coupe', 'sedan', 'hatch', 'jeep', 'bus', 'police'];
const model = (id) => { const b = fs.readFileSync(`public/models/${id}.glb`), j = JSON.parse(b.slice(20, 20 + b.readUInt32LE(12))), e = j.nodes.find((n) => n.name === 'body').extras; return { group: new THREE.Group(), hubs: e.wheels, wheelR: e.R }; };
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), p = new THREE.Vector3(), t0 = Date.now();
const bridges = new Set(T.roads.map((R, k) => (T.lift, [...Array(R.to - R.from).keys()].some((i) => T.bridge[R.from + i]) ? k : -1)));
const all = T.roads.map((_, k) => k).filter((k) => T.roads[k].to - T.roads[k].from > 20 );
const S = Object.fromEntries(IDS.map((id) => [id, { n: 0, deep: 0, fly: 0, max: 0, maxFlat: 0, where: '' }]));
let km = 0, stuck = [], jump = 0;
all.forEach((k, q) => {
  if (q % parts !== part || Date.now() - t0 > 62000) return;
  const R = T.roads[k], car = model(IDS[q % 7]), r = S[IDS[q % 7]], B = new CarPhysics(), dir = 1, off = R.one ? R.half * (q % 3 - 1) * 0.55 : -R.half * 0.5;
  let i = R.from + 1, y0 = null, still = 0;
  const a = T.at(i, off), t = T.tan[i];
  T.refY = undefined;
  B.reset(a, Math.atan2(t.x, t.z));
  for (let f = 0; f < 120 * 60; f++) {
    let best = 1e9, c = i;
    for (let u = 0; u < 10; u++) { const j = T.step(i, u), z = T.at(j, off), e = Math.hypot(z.x - B.pos.x, z.z - B.pos.z); if (e < best) (best = e), (c = j); }
    i = c;
    if (R.to - i < 5) break;
    const g = T.at(T.step(i, 2 + Math.floor(B.fwd / 7)), off), an = wrap(Math.atan2(g.x - B.pos.x, g.z - B.pos.z) - B.yaw);
    let cv = 0;
    for (let u = 1; u < 9; u++) cv = Math.max(cv, Math.abs(T.curv[T.step(i, u)]));
    const want = Math.min(20, Math.sqrt(9 / Math.max(cv, 0.01)));
    B.update(1 / 120, { up: B.fwd < want, down: B.fwd > want + 2, steer: Math.max(-1, Math.min(1, an * 2.2)) }, T);
    if (y0 !== null) jump = Math.max(jump, Math.abs(B.pos.y - y0));
    y0 = B.pos.y;
    still = B.fwd < 0.4 && f > 300 ? still + 1 : 0;
    if (still > 200) { stuck.push(`${R.name || k} ${B.pos.x | 0},${B.pos.z | 0}`); break; }
    if (f % 6) continue;
    km += (B.fwd * 6) / 120 / 1000;
    car.group.position.copy(B.pos);
    car.group.rotation.set(B.pitch, B.yaw, B.roll, 'YXZ');
    plantWheels(car, T, B.pos.y);
    const flat = Math.abs(B.pitch) < 0.03 && Math.abs(B.roll) < 0.015 && !T.crossR[i];
    for (let w = 0; w < 4; w++) {
      const h = car.hubs[w];
      p.set(h[0], h[1] - car.wheelR + car.plant[w], h[2]).applyMatrix4(car.group.matrixWorld);
      const s = seen(p.x, p.z, B.pos.y), d = s.y - p.y;
      if (s.y < -1e8) continue;
      r.n++;
      if (d > 0.02) r.deep++;
      if (d < -0.02) r.fly++;
      if (Math.abs(d) > Math.abs(r.max)) (r.max = d), (r.where = `${R.name || k} ${p.x | 0},${p.z | 0}`);
      if (flat && Math.abs(d) > Math.abs(r.maxFlat)) r.maxFlat = d;
    }
  }
});
const f = (v) => (v * 100).toFixed(1);
for (const [id, r] of Object.entries(S)) if (r.n) console.log(id.padEnd(7), 'колёс проверено', r.n, '| в асфальте >2 см', r.deep, '| в воздухе >2 см', r.fly, '| худшее', f(r.max), 'см', r.where, '| на ровном', f(r.maxFlat), 'см');
console.log('проехали', km.toFixed(1), 'км; скачок высоты за шаг', f(jump), 'см; застряли', stuck.length, stuck.slice(0, 4).join(' | '), (Date.now() - t0) / 1000 | 0, 'с');
