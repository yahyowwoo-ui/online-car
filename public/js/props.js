// Мелочи улиц рядом с игроком: скамейки, урны, клумбы, столбики. Каждый вид — одна сетка на все предметы (InstancedMesh).
// Место, поворот и цвет зависят только от точки дороги, поэтому у всех игроков город одинаковый.
import * as THREE from 'three';
import { Builder } from './world.js';
import { airFog } from './nature.js';

const rnd = (a, b = 0) => { const s = Math.sin(a * 91.3 + b * 47.7 + 11.1) * 43758.5453; return s - Math.floor(s); };
const id = (x, y, z) => [x, y, z];
function models() {
  const out = {}, make = (k, fn) => { const b = new Builder(); fn(b); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(b.c, 3)); g.computeVertexNormals(); g.computeBoundingSphere(); out[k] = g; };
  make('bench', (b) => {
    for (const x of [-0.72, 0.72]) { b.box(id, x - 0.04, x + 0.04, 0, 0.42, -0.22, -0.16, 0x2b3036); b.box(id, x - 0.04, x + 0.04, 0, 0.42, 0.16, 0.22, 0x2b3036); b.box(id, x - 0.04, x + 0.04, 0.38, 0.43, -0.22, 0.22, 0x2b3036); b.box(id, x - 0.035, x + 0.035, 0.42, 0.88, -0.25, -0.2, 0x2b3036); }
    for (let k = 0; k < 4; k++) b.box(id, -0.95, 0.95, 0.43, 0.47, -0.19 + k * 0.105, -0.11 + k * 0.105, k % 2 ? 0x9a6a3e : 0x8c5f37);
    for (let k = 0; k < 3; k++) b.box(id, -0.95, 0.95, 0.55 + k * 0.12, 0.64 + k * 0.12, -0.2, -0.17, k % 2 ? 0x9a6a3e : 0x8c5f37);
  });
  make('bin', (b) => { b.lathe(id, 10, [[0.17, 0.08], [0.21, 0.62], [0.22, 0.66], [0.19, 0.66], [0.17, 0.5], [0, 0.48]], 0x37505a); b.lathe(id, 10, [[0.12, 0], [0.12, 0.08]], 0x2b3036); b.box(id, -0.03, 0.03, 0.66, 0.92, -0.2, -0.16, 0x2b3036); b.lathe((x, y, z) => [x, y + 0.92, z - 0.02], 10, [[0.24, 0], [0.2, 0.05], [0, 0.07]], 0x37505a); });
  make('bed', (b) => {
    b.box(id, -1.1, 1.1, 0, 0.36, -0.45, 0.45, 0xcfc8b8, 0x5a4632);
    b.box(id, -1.16, 1.16, 0.32, 0.38, -0.51, 0.51, 0xe2dccd, 0x5a4632);
    b.box(id, -1.02, 1.02, 0.36, 0.41, -0.37, 0.37, 0x4c6b34);
    for (let k = 0; k < 34; k++) { const x = -0.95 + 1.9 * rnd(k, 1), z = -0.32 + 0.64 * rnd(k, 2), h = 0.46 + 0.16 * rnd(k, 3), c = [0xd23b3b, 0xf2c230, 0xf4efe6, 0xc04a8c][k % 4]; b.lathe((u, y, v) => [x + u, y, z + v], 5, [[0.012, 0.4], [0.05, h - 0.03], [0.062, h], [0, h + 0.025]], (j) => (j ? c : 0x55752f)); }
  });
  make('post', (b) => b.lathe(id, 8, [[0.09, 0], [0.075, 0.1], [0.06, 0.12], [0.06, 0.72], [0.085, 0.75], [0.085, 0.8], [0, 0.86]], (j) => (j === 3 ? 0xd9d4c6 : 0x2f3a40)));
  return out;
}
const MAX = { bench: 90, bin: 90, bed: 70, post: 160 };

export class Props {
  constructor(track) {
    this.group = new THREE.Group();
    this.cells = new Map();
    const T = track, put = (kind, x, y, z, yaw, c) => { const k = Math.floor(x / 40) + ',' + Math.floor(z / 40); (this.cells.get(k) ?? this.cells.set(k, []).get(k)).push({ kind, x, y, z, yaw, c }); };
    for (const R of T.roads) {
      if (!R.walk || R.half < 3.4) continue;
      for (let i = R.from + 3; i < R.to - 3; i++) {
        if (T.crossR[i] || T.bridge[i]) continue;
        for (const s of [-1, 1]) {
          const r = rnd(i, s), p = T.pts[i], d = T.side[i], t = T.tan[i], at = (o, u = 0) => [p.x + d.x * s * (R.half + o) + t.x * u, p.z + d.z * s * (R.half + o) + t.z * u], face = Math.atan2(-d.x * s, -d.z * s);
          const kind = r < 0.055 ? 'bench' : r < 0.085 ? 'bed' : r > 0.985 && R.r >= 3 ? 'post' : null;
          if (!kind || T.walkSide(i, s) !== 2) continue;
          const [x, z] = at(kind === 'post' ? 0.55 : 4.7);
          if (kind !== 'post' && !T.clear(x, z, 1)) continue;
          const y = p.y + 0.16;
          if (kind === 'post') for (let u = -1.6; u < 1.7; u += 1.6) { const q = at(0.55, u); put('post', q[0], y, q[1], 0, 1); }
          else put(kind, x, y, z, face, 0.9 + 0.2 * rnd(i, 5));
          if (kind === 'bench') { const q = at(4.7, 1.45); put('bin', q[0], y, q[1], face, 1); }
        }
      }
    }
    this.mat = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.mat.onBeforeCompile = airFog;
    const g = models();
    this.kinds = {};
    for (const k in g) { const m = new THREE.InstancedMesh(g[k], this.mat, MAX[k]); m.count = 0; m.frustumCulled = false; m.castShadow = m.receiveShadow = true; this.kinds[k] = m; this.group.add(m); }
    this.m = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.up = new THREE.Vector3(0, 1, 0); this.p = new THREE.Vector3(); this.s = new THREE.Vector3(1, 1, 1); this.c = new THREE.Color();
  }
  // пересчёт только когда игрок отъехал на 9 м или сменилось качество
  update(x, z, R) {
    if (R === this.R && Math.hypot(x - this.x, z - this.z) < 9) return;
    Object.assign(this, { x, z, R });
    const n = Object.fromEntries(Object.keys(MAX).map((k) => [k, 0])), c = Math.ceil(R / 40), a = Math.floor(x / 40), b = Math.floor(z / 40);
    for (let i = -c; i <= c; i++) for (let j = -c; j <= c; j++) for (const o of this.cells.get(a + i + ',' + (b + j)) || []) {
      if (n[o.kind] >= MAX[o.kind] || Math.hypot(o.x - x, o.z - z) > R) continue;
      const M = this.kinds[o.kind];
      M.setMatrixAt(n[o.kind], this.m.compose(this.p.set(o.x, o.y, o.z), this.q.setFromAxisAngle(this.up, o.yaw), this.s));
      M.setColorAt(n[o.kind]++, this.c.setScalar(o.c));
    }
    for (const k in this.kinds) { const M = this.kinds[k]; M.count = n[k]; M.visible = n[k] > 0; M.instanceMatrix.needsUpdate = true; if (M.instanceColor) M.instanceColor.needsUpdate = true; }
  }
  dispose() { for (const k in this.kinds) this.kinds[k].geometry.dispose(), this.kinds[k].dispose(); this.mat.dispose(); }
}
