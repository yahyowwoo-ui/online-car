// Сравнивает настоящую нарисованную поверхность Душанбе (треугольники участков) с высотой, по которой едет машина.
// node tests/surface.mjs [часть частей]
import fs from 'node:fs';
import * as THREE from 'three';
import { loadDushanbe } from '../public/js/dushanbe.js';
import { OpenTrack, CHUNK } from '../public/js/open.js';
import { OpenWorld } from '../public/js/openworld.js';
import { setPalette } from '../public/js/world.js';
const [part, parts] = process.argv.length > 3 ? process.argv.slice(2).map(Number) : [0, 1];
// MAP=bay — та же проверка для «Залива Аврора»
const T = process.env.MAP === 'bay' ? new OpenTrack() : new OpenTrack(await loadDushanbe(JSON.parse(fs.readFileSync('public/maps/dushanbe.json', 'utf8'))));
setPalette('bay');
const W = Object.create(OpenWorld.prototype);
Object.assign(W, { track: T, mat: new THREE.MeshBasicMaterial(), lampMat: new THREE.Material(), bulbMat: new THREE.PointsMaterial(), lamps: [0, 1, 2, 3].map(() => new THREE.PointsMaterial()), group: new THREE.Group(), chunks: new Map(), sectors: new Map(), inSector: new Map(), high: true, reach: 1 });
W.kindOf = () => 0;
OpenWorld.prototype.bySector.call(W);
// верхние треугольники участка, разложенные по клеткам 4 м
const cache = new Map(), C = 4;
function tris(ci, cj) {
  const id = ci + ',' + cj;
  if (cache.has(id)) return cache.get(id);
  W.finish(W.addChunk(ci, cj)); // участок строится порциями — здесь сразу целиком
  const g = W.chunks.get(id).g, m = new Map();
  W.chunks.delete(id);
  W.group.clear();
  g.children.forEach((o, n) => {
    if (!o.isMesh || o.material === W.lampMat) return;
    const p = o.geometry.attributes.position.array;
    for (let i = 0; i < p.length; i += 9) {
      const ax = p[i], az = p[i + 2], bx = p[i + 3], bz = p[i + 5], cx = p[i + 6], cz = p[i + 8], D = (bx - ax) * (cz - az) - (bz - az) * (cx - ax);
      if (Math.abs(D) < 1e-6) continue;
      const u = [bx - ax, p[i + 4] - p[i + 1], bz - az], v = [cx - ax, p[i + 7] - p[i + 1], cz - az], ny = u[2] * v[0] - u[0] * v[2], L = Math.hypot(u[1] * v[2] - u[2] * v[1], ny, u[0] * v[1] - u[1] * v[0]);
      if (ny / L < 0.6) continue;
      const t = [ax, p[i + 1], az, bx, p[i + 4], bz, cx, p[i + 7], cz, D, n === 0 ? 0 : 1];
      for (let a = Math.floor(Math.min(ax, bx, cx) / C); a <= Math.floor(Math.max(ax, bx, cx) / C); a++) for (let b = Math.floor(Math.min(az, bz, cz) / C); b <= Math.floor(Math.max(az, bz, cz) / C); b++) { const k = a * 65536 + b; let l = m.get(k); if (!l) m.set(k, (l = [])); l.push(t); }
    }
  });
  g.traverse((o) => o.geometry?.dispose());
  if (cache.size > 40) cache.delete(cache.keys().next().value);
  cache.set(id, m);
  return m;
}
// самая верхняя нарисованная поверхность не выше ref + 1.6 (выше — лавки, навесы, мосты)
export function seen(x, z, ref) {
  let best = -1e9, kind = 0;
  const k = Math.floor(x / C) * 65536 + Math.floor(z / C), ci = Math.floor(x / CHUNK), cj = Math.floor(z / CHUNK);
  const near = new Set();
  for (const u of [-18, 0, 18]) for (const v of [-18, 0, 18]) near.add(Math.floor((x + u) / CHUNK) + ',' + Math.floor((z + v) / CHUNK));
  void ci, cj;
  for (const [a, b] of [...near].map((q) => q.split(',').map(Number)))
    for (const t of tris(a, b).get(k) || []) {
      const [ax, ay, az, bx, by, bz, cx, cy, cz, D] = t, v = ((x - ax) * (cz - az) - (z - az) * (cx - ax)) / D, w = ((bx - ax) * (z - az) - (bz - az) * (x - ax)) / D;
      if (v < -2e-3 || w < -2e-3 || v + w > 1.002) continue; // швы между кусками: допуск около миллиметров
      const y = ay + (by - ay) * v + (cy - ay) * w;
      if (y < ref + 1.6 && y > best) (best = y), (kind = t[10]);
    }
  return { y: best, kind };
}
export { T };
if (process.argv[1].endsWith('surface.mjs')) {
  const res = { асфальт: [0, 0, 0, 0, ''], бордюр_обочина: [0, 0, 0, 0, ''], тротуар: [0, 0, 0, 0, ''] }, worst = [];
  const probe = (x, z, key, name) => {
    const g = T.groundAt(x, z), s = seen(x, z, g);
    if (s.y < -1e8) return;
    const d = s.y - g, r = res[key];
    r[0]++;
    if (d > 0.02) r[1]++;
    if (d < -0.02) r[2]++;
    if (Math.abs(d) > Math.abs(r[3])) (r[3] = d), (r[4] = `${name} ${x.toFixed(1)},${z.toFixed(1)}`);
    if (key === 'асфальт' && Math.abs(d) > 0.05) worst.push([d, s.kind ? 'дорога' : 'земля', name, x | 0, z | 0]);
  };
  if (part === 0 && T.def.city) { const x = -591.01679, z = -586.59034, g = T.groundAt(x, z), s = seen(x, z, g); console.log('ПРОБЛЕМНОЕ МЕСТО: физика', g.toFixed(3), 'видно', s.y.toFixed(3), 'погружение', ((s.y - g) * 100).toFixed(1) + ' см', s.kind ? 'дорога' : 'земля'); }
  T.roads.forEach((R, q) => {
    if (q % parts !== part) return;
    for (let i = R.from; i < R.to - 1; i++) for (const f of [0, 0.5]) {
      const a = T.pts[i], b = T.pts[i + 1], sd = T.side[i], x = a.x + (b.x - a.x) * f, z = a.z + (b.z - a.z) * f, at = (o, k) => probe(x + sd.x * o, z + sd.z * o, k, R.name || '№' + q);
      for (const u of [0, 0.25, 0.5, 0.75, 0.97]) for (const s of u ? [-1, 1] : [1]) at(u * R.half * s, 'асфальт');
      for (const s of [-1, 1]) at(s * (R.half + 0.7), 'бордюр_обочина'), at(s * (R.half + 3), 'тротуар');
    }
  });
  // появление и гаражи: от улицы через ворота до задней стены
  if (part === 0) {
    let bad = 0, max = 0, n = 0;
    const y0 = (x, z) => { const g = T.groundAt(x, z), s = seen(x, z, g); n++; if (Math.abs(s.y - g) > 0.02) bad++; if (Math.abs(s.y - g) > Math.abs(max)) max = s.y - g; return g; };
    for (let k = 0; k < 14; k++) { const g = T.gridPose(k).pos; y0(g.x, g.z); }
    for (const g of T.garages) { const c = Math.cos(g.yaw), s = Math.sin(g.yaw); let last = null, step = 0; for (let v = 24; v > -8; v -= 0.5) for (const u of [-3, 0, 3]) { const y = y0(g.x + u * c + v * s, g.z - u * s + v * c); if (u === 0) { if (last !== null) step = Math.max(step, Math.abs(y - last)); last = y; } } console.log(g.name, 'самая высокая ступенька на въезде', (step * 100).toFixed(0), 'см'); }
    console.log('появление и гаражи: точек', n, 'с ошибкой >2 см', bad, 'худшее', (max * 100).toFixed(1), 'см (пол гаража рисуется отдельно и здесь не виден)');
  }
  for (const [k, r] of Object.entries(res)) console.log(k, 'точек', r[0], '| ниже видимого >2 см:', r[1], '| выше >2 см:', r[2], '| худшее', (r[3] * 100).toFixed(0) + ' см', r[4]);
  worst.sort((a, b) => Math.abs(b[0]) - Math.abs(a[0]));
  console.log('примеры', worst.slice(0, 6).map((w) => `${(w[0] * 100).toFixed(0)}см ${w.slice(1).join(' ')}`).join(' | '));
}
