// Считает высоты всех дорог Душанбе и записывает их в public/maps/dushanbe.json.
// Правила: дорога идёт по рельефу; на перекрёстке все сходятся на одной высоте; соседние проезжие части лежат вровень;
// мост проходит над нижней дорогой с просветом; уклон не круче положенного.
// Запуск: node scripts/bake-dushanbe.mjs (после import-dushanbe.py)
import fs from 'node:fs';
import { loadDushanbe } from '../public/js/dushanbe.js';
import { OpenTrack } from '../public/js/open.js';

const FILE = new URL('../public/maps/dushanbe.json', import.meta.url), D = JSON.parse(fs.readFileSync(FILE, 'utf8'));
delete D.y;
delete D.lift;
const def = await loadDushanbe(D);
let S = null;
const init = OpenTrack.prototype.roadLinks;
OpenTrack.prototype.roadLinks = function () {
  init.call(this);
  this.def.y = solve(this);
};
const T = new OpenTrack({ ...def, fill: () => {} });

function solve(T) {
  const { pts, road, side, N, step, deck } = T, R = (i) => T.roads[road[i]], half = (i) => R(i).half;
  const target = Float64Array.from(pts, (p, i) => (road[i] < 0 ? 0 : def.over(p.x, p.z)));
  // рельеф вдоль дороги сглаживаем
  for (const r of T.roads) for (let q = 0; q < 3; q++) {
    const n = r.to - r.from, w = 12, a = target.slice(r.from, r.to), g = (i) => a[r.loop ? ((i % n) + n) % n : Math.max(0, Math.min(n - 1, i))];
    let s = 0;
    for (let i = -w; i <= w; i++) s += g(i);
    for (let i = 0; i < n; i++) (target[r.from + i] = s / (2 * w + 1)), (s += g(i + w + 1) - g(i - w));
  }
  const cells = new Map(), key = (x, z) => Math.floor(x / 24) * 4096 + Math.floor(z / 24);
  for (let i = 0; i < N; i++) if (road[i] >= 0) { const k = key(pts[i].x, pts[i].z); cells.has(k) ? cells.get(k).push(i) : cells.set(k, [i]); }
  const around = function* (x, z) { for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const j of cells.get(key(x + a * 24, z + b * 24)) || []) yield j; };
  const nodesOf = T.roads.map(() => new Set());
  for (const [k, g] of Object.entries(T.nodes)) for (const i of g) nodesOf[road[i]].add(k);

  // пересечения осей без общего узла: путепровод или пропущенный перекрёсток
  const over = [], extra = [];
  const X = (i, j) => {
    const i2 = step(i, 1), j2 = step(j, 1);
    if (i2 === i || j2 === j) return false;
    const a = pts[i], b = pts[i2], c = pts[j], d = pts[j2], D = (b.x - a.x) * (d.z - c.z) - (b.z - a.z) * (d.x - c.x);
    if (Math.abs(D) < 1e-9) return false;
    const u = ((c.x - a.x) * (d.z - c.z) - (c.z - a.z) * (d.x - c.x)) / D, v = ((c.x - a.x) * (b.z - a.z) - (c.z - a.z) * (b.x - a.x)) / D;
    return u >= 0 && u < 1 && v >= 0 && v < 1;
  };
  for (let i = 0; i < N; i++) {
    if (road[i] < 0) continue;
    for (const j of around(pts[i].x, pts[i].z)) {
      if (road[j] <= road[i] || !X(i, j)) continue;
      if ([...nodesOf[road[i]]].some((k) => nodesOf[road[j]].has(k) && T.nodes[k].some((q) => road[q] === road[i] && Math.hypot(pts[q].x - pts[i].x, pts[q].z - pts[i].z) < 14))) continue;
      const di = near(deck, i), dj = near(deck, j);
      if (di !== dj) over.push(di ? [i, j] : [j, i]);
      else extra.push([i, j]);
    }
  }
  function near(a, i) { for (let d = -5; d <= 5; d++) if (a[step(i, d)]) return true; return false; }
  // просвет: все точки верхней дороги, накрывающие нижнюю, выше неё на 5,6 м
  const clear = [], apart = new Set();
  for (const [u, l] of over) {
    for (let d = -26; d <= 26; d++) {
      const i = step(u, d);
      let best = -1, bd = 1e9;
      for (let e = -26; e <= 26; e++) { const j = step(l, e), q = Math.hypot(pts[j].x - pts[i].x, pts[j].z - pts[i].z); apart.add(i * N + j).add(j * N + i); if (q < bd) (bd = q), (best = j); }
      if (bd < half(i) + half(best) + 4) clear.push([i, best]);
    }
  }
  // соседние полотна одного уровня, которые накрывают друг друга
  const pair = [];
  for (let i = 0; i < N; i++) {
    if (road[i] < 0) continue;
    const best = new Map();
    for (const j of around(pts[i].x, pts[i].z)) {
      // и сама с собой на крутом развороте
      const own = road[j] === road[i];
      if (own && Math.min(Math.abs(i - j), R(i).loop ? R(i).to - R(i).from - Math.abs(i - j) : 1e9) < 6) continue;
      const d = Math.hypot(pts[j].x - pts[i].x, pts[j].z - pts[i].z), q = best.get(road[j]);
      if (d < half(i) + half(j) + 1.5 && (!q || d < q[1])) best.set(road[j], [j, d]);
    }
    for (const [j, d] of best.values()) {
      if (apart.has(i * N + j)) continue;
      // высота соседки ровно напротив: между двумя её точками
      const t = T.tan[j], al = (pts[i].x - pts[j].x) * t.x + (pts[i].z - pts[j].z) * t.z, k = step(j, al > 0 ? 1 : -1), L = Math.hypot(pts[k].x - pts[j].x, pts[k].z - pts[j].z) || 1;
      pair.push([i, j, k, k === j ? 0 : Math.min(1, Math.abs(al) / L), d < half(i) + half(j) ? 1 : 0.5]);
    }
  }
  const groups = [...Object.values(T.nodes).filter((g) => g.length > 1), ...extra];
  const flat = groups.map((g) => {
    const l = new Set();
    for (const i of g) { const w = Math.max(...g.filter((q) => q !== i).map(half), 3) + 2; for (let d = -8; d <= 8; d++) if (Math.abs(d) * 4 <= w) l.add(step(i, d)); }
    return [...l];
  });
  const link = (i) => R(i).one && R(i).half < 3.5, lim = (i) => (link(i) ? 0.095 : R(i).r >= 4 ? 0.065 : R(i).r >= 2 ? 0.08 : 0.12), y = Float64Array.from(target), seg = pts.map((p, i) => (road[i] < 0 ? 1 : Math.hypot(pts[step(i, 1)].x - p.x, pts[step(i, 1)].z - p.z) || 1));
  const ROUNDS = 5000;
  for (let r = 0; r < ROUNDS; r++) {
    const pull = r < 2500 ? 0.03 : r < 4200 ? 0.004 : 0;
    for (let q = 0; q < 2; q++) for (let i = q; i < N; i += 2) if (road[i] >= 0) { const a = step(i, -1), b = step(i, 1), la = a === i ? 1 : seg[a], lb = b === i ? 1 : seg[i], m = a === i ? y[b] : b === i ? y[a] : (y[a] * lb + y[b] * la) / (la + lb); y[i] += (m + (target[i] - m) * pull - y[i]) * 0.9; }
    for (const [i, j, k, f, w] of pair) { const e = (y[j] + (y[k] - y[j]) * f - y[i]) * 0.5 * w; y[i] += e; y[j] -= e * (1 - f); y[k] -= e * f; }
    for (const [u, l] of clear) { const e = y[l] + 5.3 - y[u]; if (e > 0) (y[u] += e * 0.8), (y[l] -= e * 0.2); }
    const clamp = (i) => { const j = step(i, 1); if (j === i) return; const d = y[j] - y[i], o = Math.abs(d) - lim(i) * seg[i]; if (o > 0) (y[j] -= (Math.sign(d) * o) / 2), (y[i] += (Math.sign(d) * o) / 2); };
    if (r % 2) for (let i = 0; i < N; i++) road[i] >= 0 && clamp(i); else for (let i = N - 1; i >= 0; i--) road[i] >= 0 && clamp(i);
    for (const l of flat) { let m = 0; for (const i of l) m += y[i] / l.length; for (const i of l) y[i] = m; }
  }
  // где дорога поднята на мост (не насыпь): плита с опорами
  const lift = new Set();
  for (const [u] of clear) for (let d = -4; d <= 4; d++) lift.add(step(u, d));
  let worst = 0, gap = 1e9, steep = 0;
  for (const [i, j, k, f, w] of pair) if (w === 1) worst = Math.max(worst, Math.abs(y[j] + (y[k] - y[j]) * f - y[i]));
  for (const [u, l] of clear) gap = Math.min(gap, y[u] - y[l]);
  for (let i = 0; i < N; i++) if (road[i] >= 0) steep = Math.max(steep, Math.abs(y[step(i, 1)] - y[i]) / seg[i]);
  if (process.argv.includes('list')) {
    const nm = (i) => `${road[i]}${R(i).br ? 'м' : ''}@${pts[i].x | 0},${pts[i].z | 0}=${y[i].toFixed(1)}(${target[i].toFixed(1)})`;
    const L = pair.filter((q) => q[4] === 1).map(([i, j, k, f, w]) => [Math.abs(y[j] + (y[k] - y[j]) * f - y[i]), i, j, w]).sort((a, b) => b[0] - a[0]);
    const seen = new Set();
    for (const [e, i, j, w] of L) { const q = road[i] + '-' + road[j]; if (seen.has(q) || seen.has(road[j] + '-' + road[i])) continue; seen.add(q); console.log((e * 100).toFixed(0) + 'см', nm(i), nm(j), 'd', Math.hypot(pts[i].x - pts[j].x, pts[i].z - pts[j].z).toFixed(1), half(i), half(j)); if (seen.size > 16) break; }
    const st = []; for (let i = 0; i < N; i++) if (road[i] >= 0) { const q = Math.abs(y[step(i, 1)] - y[i]) / seg[i]; if (q > lim(i) * 1.3) st.push([q, i]); }
    console.log('круче положенного', st.length, st.sort((a, b) => b[0] - a[0]).slice(0, 8).map(([q, i]) => (q * 100).toFixed(0) + '% ' + nm(i) + ' шаг ' + seg[i].toFixed(1)).join(' | '));
    for (const [u, l] of over) console.log('путепровод', nm(u), 'над', nm(l));
  }
  S = { путепроводов: over.length, 'пропущенных узлов': extra.length, 'соседних пар': pair.length, 'худшая ступенька между соседями, см': +(worst * 100).toFixed(1), 'наименьший просвет, м': +gap.toFixed(2), 'самый крутой уклон, %': +(steep * 100).toFixed(1) };
  D.lift = [...lift].sort((a, b) => a - b);
  void side;
  return Float32Array.from(y);
}
console.log(S);
let v = 0;
D.y = Array.from({ length: T.N }, (_, i) => { const c = Math.round(T.pts[i].y * 100), d = c - v; v = c; return d; });
fs.writeFileSync(FILE, JSON.stringify(D));
console.log('записано точек', D.y.length, 'на мостах', D.lift.length, 'размер', Math.round(fs.statSync(FILE).size / 1024), 'КБ');
