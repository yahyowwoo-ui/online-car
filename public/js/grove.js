// Деревья рядом с игроком: настоящий ствол с ветвями и крона из веточек. Дальше их сменяют картинки (nature.js → Leaves).
// Каждая порода — одна сетка на все деревья (InstancedMesh), поэтому роща стоит нескольких вызовов отрисовки.
import * as THREE from 'three';
import { leafCut, MOOD, airFog } from './nature.js';

const rng = (s) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
// где кончаются объёмные и начинаются картинки: центр (x, z) и радиус — общее число для обоих шейдеров
export const groveAt = { value: new THREE.Vector3(0, 0, 0) };

// ---------- веточки и кора: одна картинка 512×512 ----------
// клетки: чинор (платан), тополь, хвоя, кора (слева светлая пятнистая, справа тёмная)
const UV = { plane: [0, 0], poplar: [0.5, 0], pine: [0, 0.5], pale: [0.5, 0.5, 0.25], dark: [0.75, 0.5, 0.25] };
function sprayTexture() {
  const S = 1024, H = S / 2, cv = document.createElement('canvas'), g = cv.getContext('2d'), r = rng(41);
  cv.width = cv.height = S;
  const hsl = (h, s, l) => `hsl(${h} ${s}% ${l}%)`;
  const clip = (x, y, w, h, fn) => { g.save(); g.beginPath(); g.rect(x + 3, y + 3, w - 6, h - 6); g.clip(); g.translate(x, y); fn(); g.restore(); };
  // лист чинора: пять лопастей; у тополя — сердечко
  const leaf = (x, y, s, a, h, sat, l, lobes) => {
    g.save();
    g.translate(x, y);
    g.rotate(a);
    g.fillStyle = hsl(h, sat, l);
    g.beginPath();
    if (lobes) for (let k = 0; k <= 10; k++) { const t = -2.35 + (k / 10) * 4.7, q = (k % 2 ? 0.5 : 1) * s * (1 - Math.abs(t) * 0.12); g[k ? 'lineTo' : 'moveTo'](Math.sin(t) * q, -Math.cos(t) * q); }
    else g.moveTo(0, s * 0.5), g.quadraticCurveTo(s * 0.95, s * 0.1, 0, -s), g.quadraticCurveTo(-s * 0.95, s * 0.1, 0, s * 0.5);
    g.lineTo(0, s * 0.45);
    g.fill();
    g.strokeStyle = hsl(h, sat * 0.8, l * 1.22);
    g.lineWidth = Math.max(1, s * 0.06);
    g.beginPath();
    g.moveTo(0, s * 0.45);
    g.lineTo(0, -s * 0.75);
    g.stroke();
    g.restore();
  };
  // веточка: прутья от середины низа веером, листья на них — сзади темнее, спереди светлее
  const spray = (n, size, lobes, hue) => () => {
    g.strokeStyle = hsl(32, 16, 30);
    for (let k = 0; k < 9; k++) { const a = -1.25 + (k / 8) * 2.5; g.lineWidth = 4; g.beginPath(); g.moveTo(H / 2, H * 0.55); g.quadraticCurveTo(H / 2 + Math.sin(a) * H * 0.2, H * 0.5 - Math.cos(a) * H * 0.2, H / 2 + Math.sin(a * 1.5) * H * 0.4, H * 0.5 - Math.cos(a * 1.5) * H * 0.4); g.stroke(); }
    for (let k = 0; k < n; k++) {
      const front = k / n, a = r() * 6.283, q = Math.sqrt(r()) * H * (0.46 - front * 0.05), x = H / 2 + Math.cos(a) * q, y = H / 2 + Math.sin(a) * q;
      leaf(x, y, size * (0.75 + r() * 0.5), r() * 6.283, hue + r() * 16 - 8, 34 + r() * 14, 19 + front * 15 + r() * 8, lobes);
    }
  };
  clip(0, 0, H, H, spray(230, 27, true, 82));
  clip(H, 0, H, H, spray(330, 19, false, 88));
  clip(0, H, H, H, () => {
    for (let k = 0; k < 26; k++) {
      const a = r() * 6.283, x0 = H / 2, y0 = H / 2, L = H * (0.3 + r() * 0.17), dx = Math.cos(a), dy = Math.sin(a);
      for (let s = 0; s < 60; s++) { const t = s / 60, x = x0 + dx * L * t, y = y0 + dy * L * t; for (const e of [-1, 1]) { const b = a + e * (0.75 + r() * 0.3), n = 26 * (1 - t * 0.6); g.strokeStyle = hsl(118 + r() * 30, 22 + r() * 12, 14 + (k / 26) * 13 + r() * 7); g.lineWidth = 2.4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(b) * n, y + Math.sin(b) * n); g.stroke(); } }
    }
  });
  for (const [x, l, sat] of [[H, 62, 9], [H * 1.5, 30, 17]]) clip(x - 3, H - 3, H / 2 + 6, H + 6, () => {
    g.fillStyle = hsl(36, sat, l);
    g.fillRect(0, 0, H, H);
    for (let k = 0; k < 420; k++) { g.fillStyle = hsl(l > 50 ? 40 + r() * 40 : 28, sat * (0.6 + r()), l * (0.66 + r() * 0.62)); g.globalAlpha = 0.35; g.beginPath(); g.ellipse(r() * H * 0.52, r() * H, l > 50 ? 6 + r() * 16 : 2 + r() * 3, l > 50 ? 8 + r() * 20 : 16 + r() * 34, 0, 0, 6.3); g.fill(); }
    g.globalAlpha = 1;
  });
  // под прозрачным — цвет листвы: по краям не будет чёрной каймы
  const im = g.getImageData(0, 0, S, S), p = im.data;
  for (let i = 0; i < p.length; i += 4) if (p[i + 3] < 10) (p[i] = 74), (p[i + 1] = 92), (p[i + 2] = 46), (p[i + 3] = 0);
  const t = new THREE.DataTexture(new Uint8Array(p.buffer.slice(0)), S, S, THREE.RGBAFormat);
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

// ---------- сетка дерева высотой 1 ----------
function treeGeometry(o) {
  const r = rng(o.seed), P = [], N = [], T = [], C = [], W = [];
  const v = (p, n, u, c, w) => (P.push(...p), N.push(...n), T.push(...u), C.push(c, c, c), W.push(w));
  const [bx, by, bw] = UV[o.bark];
  // ветка: сужающаяся труба по точкам
  const tube = (pts, rad, seg) => {
    for (let k = 0; k < pts.length - 1; k++) for (let i = 0; i < seg; i++) {
      const q = [[k, i], [k, i + 1], [k + 1, i + 1], [k, i], [k + 1, i + 1], [k + 1, i]];
      for (const [a, b] of q) {
        const an = (b / seg) * 6.2832, n = [Math.cos(an), 0.08, -Math.sin(an)], c = pts[a];
        v([c[0] + n[0] * rad[a], c[1], c[2] + n[2] * rad[a]], n, [bx + 0.01 + (b / seg) * (bw - 0.02), by + 0.02 + ((c[1] * 3.1) % 1) * 0.0 + (a / (pts.length - 1)) * 0.46], 0.62 + 0.38 * Math.min(1, c[1] * 3), 0);
      }
    }
  };
  const bend = (r() - 0.5) * 0.05;
  tube(o.stem.map(([, y]) => [bend * y * y * 4, y, bend * y * 2]), o.stem.map(([q]) => q), 7);
  for (let k = 0; k < o.limbs; k++) {
    const a = (k / o.limbs) * 6.28 + r(), y0 = o.fork + r() * 0.08, L = o.reach * (0.7 + r() * 0.4);
    tube([[0, y0, 0], [Math.cos(a) * L * 0.5, y0 + 0.1, Math.sin(a) * L * 0.5], [Math.cos(a) * L, y0 + 0.25, Math.sin(a) * L]], [0.011, 0.007, 0.003], 4);
  }
  // крона: веточки по поверхности и внутри объёма; свет — как у шара, низ и глубина темнее
  const [u0, v0] = UV[o.leaf];
  for (let k = 0; k < o.cards; k++) {
    const t = (k + 0.5) / o.cards, y = 1 - 2 * t, a = k * 2.39996 + r() * 0.5, q = Math.sqrt(Math.max(0, 1 - y * y)), deep = k % 4 === 0 ? 0.45 : 0.78 + r() * 0.2, taper = o.cone ? 0.18 + 0.82 * (1 - (y + 1) / 2) : 1;
    const c = [Math.cos(a) * q * o.rx * deep * taper, o.cy + y * o.ry * (o.cone ? 0.96 : deep), Math.sin(a) * q * o.rx * deep * taper], n = new THREE.Vector3(Math.cos(a) * q, y * 0.7 + 0.35, Math.sin(a) * q).normalize();
    const f = n.clone().add(new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(0.9)).normalize(), e1 = new THREE.Vector3(0, 1, 0).cross(f).normalize(), e2 = f.clone().cross(e1), roll = r() * 6.28, s = o.size * (0.8 + r() * 0.45) * (o.cone ? 0.55 + 0.45 * taper : 1), cs = Math.cos(roll) * s, sn = Math.sin(roll) * s;
    const lit = (0.7 + 0.3 * ((y + 1) / 2)) * (deep < 0.6 ? 0.72 : 1), at = (p, w) => [0, 1, 2].map((i) => c[i] + e1.getComponent(i) * (p * cs - w * sn) + e2.getComponent(i) * (p * sn + w * cs));
    for (const [p, w] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) v(at(p, w), [n.x, n.y, n.z], [u0 + 0.004 + ((p + 1) / 2) * 0.492, v0 + 0.004 + ((w + 1) / 2) * 0.492], lit, 0.35 + c[1]);
  }
  const g = new THREE.BufferGeometry();
  for (const [k, a, n] of [['position', P, 3], ['normal', N, 3], ['uv', T, 2], ['color', C, 3], ['aSway', W, 1]]) g.setAttribute(k, new THREE.Float32BufferAttribute(a, n));
  g.computeBoundingSphere();
  return g;
}
const STEM = (w, top) => [[w * 1.5, -0.03], [w * 1.12, 0.02], [w, 0.12], [w * 0.8, 0.32], [w * 0.4, top]];
// rx, ry — половина ширины и высоты кроны, cy — её середина
const KINDS = {
  round: { seed: 5, bark: 'pale', leaf: 'plane', stem: STEM(0.0185, 0.72), fork: 0.32, limbs: 6, reach: 0.27, rx: 0.37, ry: 0.35, cy: 0.64, cards: 46, size: 0.135 },
  poplar: { seed: 9, bark: 'pale', leaf: 'poplar', stem: STEM(0.014, 0.86), fork: 0.25, limbs: 5, reach: 0.1, rx: 0.13, ry: 0.44, cy: 0.55, cards: 44, size: 0.085 },
  pine: { seed: 13, bark: 'dark', leaf: 'pine', stem: STEM(0.016, 0.95), fork: 0.3, limbs: 0, reach: 0, rx: 0.27, ry: 0.44, cy: 0.54, cards: 54, size: 0.12, cone: true },
};

export class Grove {
  constructor(trees, time) {
    this.cells = new Map();
    this.kinds = {};
    this.group = new THREE.Group();
    this.R = 0;
    for (const t of trees) {
      if (!KINDS[t.kind]) continue;
      const k = Math.floor(t.x / 40) + ',' + Math.floor(t.z / 40);
      (this.cells.get(k) ?? this.cells.set(k, []).get(k)).push(t);
    }
    this.map = sprayTexture();
    this.mat = new THREE.MeshLambertMaterial({ map: this.map, vertexColors: true, alphaTest: 0.36, side: THREE.DoubleSide });
    this.mat.onBeforeCompile = (s) => {
      s.uniforms.uT = time;
      s.uniforms.uCut = leafCut;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;\nattribute float aSway;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat ph = instanceMatrix[3].x * 0.13 + instanceMatrix[3].z * 0.17 + position.y * 5.0;\ntransformed.x += sin(uT * 1.5 + ph) * aSway * 0.012;\ntransformed.z += cos(uT * 1.2 + ph * 1.3) * aSway * 0.009;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uCut;')
        .replace('#include <map_fragment>', 'if (vViewPosition.z < uCut) { vec2 q = mod(gl_FragCoord.xy, 4.0); float d = fract(dot(floor(q), vec2(0.4375, 0.8125)) + 0.03); if (smoothstep(uCut * 0.7, uCut, vViewPosition.z) * 0.9 + 0.1 < d) discard; }\n#include <map_fragment>')
        .replace('#include <normal_fragment_begin>', 'float faceDirection = 1.0;\nvec3 normal = normalize(vNormal);\nvec3 nonPerturbedNormal = normal;')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * uSunC * 0.075;')
        .replace('uniform float uCut;', 'uniform float uCut;\nuniform vec3 uSunC;'); // свет сквозь листья: тень кроны не чёрная
      s.uniforms.uSunC = MOOD.sunCol;
      airFog(s);
    };
    this.depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.map, alphaTest: 0.36, side: THREE.DoubleSide });
    for (const k in KINDS) {
      const m = new THREE.InstancedMesh(treeGeometry(KINDS[k]), this.mat, 260);
      m.count = 0;
      // тень считаем только для ближних: дальше 45 м от игрока она почти не видна
      m.castShadow = true;
      m.onBeforeShadow = () => { m.userData.all = m.count; m.count = Math.min(m.count, m.userData.near || 0); };
      m.onAfterShadow = () => { m.count = m.userData.all; };
      m.receiveShadow = true;
      m.frustumCulled = false;
      m.customDepthMaterial = this.depth;
      this.kinds[k] = m;
      this.group.add(m);
    }
    this.m = new THREE.Matrix4();
    this.q = new THREE.Quaternion();
    this.up = new THREE.Vector3(0, 1, 0);
    this.s = new THREE.Vector3();
    this.p = new THREE.Vector3();
    this.tint = new THREE.Color();
  }
  // R — до какого расстояния деревья объёмные; пересчёт, только когда игрок отъехал на 7 м
  update(x, z, R) {
    if (R === this.R && Math.hypot(x - this.x, z - this.z) < 7) return;
    Object.assign(this, { x, z, R });
    const n = { round: 0, poplar: 0, pine: 0 }, cast = { round: 0, poplar: 0, pine: 0 };
    let real = R;
    if (R) {
      const c = Math.ceil(R / 40), a = Math.floor(x / 40), b = Math.floor(z / 40), near = [];
      for (let i = -c; i <= c; i++) for (let j = -c; j <= c; j++) for (const t of this.cells.get(a + i + ',' + (b + j)) || []) { const d = Math.hypot(t.x - x, t.z - z); if (d < R) near.push([d, t]); }
      near.sort((p, q) => p[0] - q[0]);
      for (const [d, t] of near) {
        const M = this.kinds[t.kind];
        // мест не хватило: дальше этого расстояния пусть остаются картинки
        if (n[t.kind] >= 260) { real = Math.min(real, d); break; }
        if (d < 45) cast[t.kind]++;
        const H = t.h * 1.25 + 0.35, w = H * (0.92 + (t.q % 1) * 0.22);
        this.m.compose(this.p.set(t.x, t.y - 0.1, t.z), this.q.setFromAxisAngle(this.up, t.q), this.s.set(w, H, w));
        M.setMatrixAt(n[t.kind], this.m);
        const k = 0.86 + (t.sh - 0.78) * 0.9;
        M.setColorAt(n[t.kind]++, this.tint.setRGB(k * (0.94 + ((t.q * 7) % 1) * 0.14), k, k * 0.96));
      }
    }
    for (const k in this.kinds) { const M = this.kinds[k]; M.count = n[k]; M.userData.near = cast[k]; M.visible = n[k] > 0; M.instanceMatrix.needsUpdate = true; if (M.instanceColor) M.instanceColor.needsUpdate = true; }
    groveAt.value.set(x, z, real);
  }
  dispose() {
    for (const k in this.kinds) this.kinds[k].geometry.dispose(), this.kinds[k].dispose();
    this.map.dispose();
    this.mat.dispose();
    this.depth.dispose();
    groveAt.value.set(0, 0, 0);
  }
}
