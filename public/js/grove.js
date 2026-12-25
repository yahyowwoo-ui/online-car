// Деревья рядом с игроком: настоящий ствол с ветвями и крона из веточек. Дальше их сменяют картинки (nature.js → Leaves).
// Каждая порода — одна сетка на все деревья (InstancedMesh), поэтому роща стоит нескольких вызовов отрисовки.
import * as THREE from 'three';
import { leafCut, MOOD, airFog, CELL } from './nature.js';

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
  // веточка: прутья от середины веером, мелкие листья — сзади темнее, спереди светлее; край рваный, не круглый
  const spray = (n, size, lobes, hue) => () => {
    g.strokeStyle = hsl(32, 16, 26);
    for (let k = 0; k < 13; k++) { const a = (k / 13) * 6.283 + r() * 0.3, q = H * (0.3 + r() * 0.14); g.lineWidth = 3; g.beginPath(); g.moveTo(H / 2, H / 2); g.quadraticCurveTo(H / 2 + Math.sin(a) * q * 0.5, H / 2 - Math.cos(a) * q * 0.5, H / 2 + Math.sin(a + 0.25) * q, H / 2 - Math.cos(a + 0.25) * q); g.stroke(); }
    const e = [r() * 6, r() * 6, r() * 6];
    for (let k = 0; k < n; k++) {
      const front = k / n, a = r() * 6.283, edge = 0.4 + 0.035 * Math.sin(a * 3 + e[0]) + 0.03 * Math.sin(a * 5 + e[1]) + 0.02 * Math.sin(a * 9 + e[2]), q = Math.pow(r(), 0.62) * H * (edge - front * 0.04);
      leaf(H / 2 + Math.cos(a) * q, H / 2 + Math.sin(a) * q, size * (0.7 + r() * 0.55), a + 1.57 + (r() - 0.5) * 2.4, hue + r() * 18 - 9, 30 + r() * 16, 15 + front * 17 + r() * 8, lobes);
    }
  };
  clip(0, 0, H, H, spray(520, 21, true, 88));
  clip(H, 0, H, H, spray(620, 15, false, 92));
  // лапа ели: растёт слева направо, веточки в стороны, хвоя густая
  clip(0, H, H, H, () => {
    const twig = (x, y, a, L, k) => {
      g.strokeStyle = hsl(28, 22, 20);
      g.lineWidth = k ? 2.5 : 6;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L);
      g.stroke();
      for (let s = 0, n = L / 2.6; s < n; s++) { const t = s / n, w = (k ? 17 : 22) * (1 - t * 0.45); for (const e of [-1, 1]) { const b = a + e * (0.6 + r() * 0.5), X = x + Math.cos(a) * L * t, Y = y + Math.sin(a) * L * t; g.strokeStyle = hsl(122 + r() * 34, 20 + r() * 14, 13 + t * 9 + r() * 11); g.lineWidth = 2.2; g.beginPath(); g.moveTo(X, Y); g.lineTo(X + Math.cos(b) * w, Y + Math.sin(b) * w); g.stroke(); } }
    };
    for (let s = 0; s < 15; s++) { const t = s / 15, L = H * 0.42 * Math.pow(1 - t, 0.75) * (0.45 + 0.55 * Math.min(1, t * 5)) + 14; for (const e of [-1, 1]) twig(H * (0.03 + t * 0.85), H / 2, e * (1.02 - t * 0.35 + r() * 0.12), L * (0.88 + r() * 0.2), 1); }
    twig(0, H / 2, 0, H * 0.95, 0);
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
// Крона собрана из шапок листвы на концах ветвей, а не из одного шара: видны просветы и тени между ними.
// cards — плоские описания веточек, из них же рисуются дальние картинки (farPictures).
function treeGeometry(o) {
  const r = rng(o.seed), P = [], N = [], T = [], C = [], W = [], cards = [], wood = [], V3 = THREE.Vector3;
  const v = (p, n, u, c, w) => (P.push(...p), N.push(...n), T.push(...u), C.push(c, c, c), W.push(w));
  const [bx, by, bw] = UV[o.bark];
  // ветка: сужающаяся труба по точкам; root — корневые наплывы у земли
  const tube = (pts, rad, seg, root = 0) => {
    wood.push([pts, rad]);
    const at = (k, i) => {
      const an = (i / seg) * 6.2832, q = rad[k] * (1 + root * Math.max(0, 1 - k) * (0.35 + 0.65 * Math.max(0, Math.cos(an * 3 + 1)))), n = [Math.cos(an), 0.1, -Math.sin(an)];
      return [[pts[k][0] + n[0] * q, pts[k][1], pts[k][2] + n[2] * q], n, [bx + 0.01 + (i / seg) * (bw - 0.02), by + 0.02 + (k % 2) * 0.44], (root ? 1 : 0.72) * ((k ? 0.62 : 0.45) + 0.36 * Math.min(1, pts[k][1] * 4) * (1 - 0.45 * Math.min(1, Math.max(0, pts[k][1] - o.fork) * 3))), root ? 0 : 0.3];
    };
    for (let k = 0; k < pts.length - 1; k++) for (let i = 0; i < seg; i++) for (const [a, b] of [[k, i], [k, i + 1], [k + 1, i + 1], [k, i], [k + 1, i + 1], [k + 1, i]]) v(...at(a, b));
  };
  // веточка: лист из двух половин, согнутый по середине, чтобы не выглядеть плоским
  const [u0, v0] = UV[o.leaf], uv = (p, w) => [u0 + 0.004 + ((p + 1) / 2) * 0.492, v0 + 0.004 + ((w + 1) / 2) * 0.492];
  const card = (c, e1, e2, f, bend, nor, lit) => {
    const pt = (p, w) => new V3().copy(c).addScaledVector(e1, p).addScaledVector(e2, w).addScaledVector(f, -bend * Math.abs(p));
    cards.push({ c, e1, e2, lit: lit(0, 0), z: c.z });
    for (const [a, b] of [[-1, 0], [0, 1]]) for (const [p, w] of [[a, -1], [b, -1], [b, 1], [a, -1], [b, 1], [a, 1]]) { const q = pt(p, w); v([q.x, q.y, q.z], nor(q).toArray(), uv(p, w), lit(p, w), 0.35 + q.y); }
  };
  const bendX = (r() - 0.5) * 0.06, bendZ = (r() - 0.5) * 0.05, stem = (y) => [bendX * Math.sin(y * 5), y, bendZ * Math.sin(y * 4)];
  tube(o.stem.map(([, y]) => stem(y)), o.stem.map(([q]) => q), 9, 0.9);
  const up = new V3(0, 1, 0);
  if (o.cone) {
    // ель: ярусы лап, нижние длинные и свисают, верхние короткие и смотрят вверх
    for (let k = 0; k < o.tiers; k++) {
      const t = k / (o.tiers - 1), y = 0.13 + Math.pow(t, 0.92) * 0.83, L = o.rx * Math.pow(1 - t, 0.8) + 0.028, n = Math.round(8 - t * 3);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 6.283 + k * 0.9 + r() * 0.35, len = L * (0.82 + r() * 0.32), dip = 0.36 - t * 0.75 + r() * 0.12, d = new V3(Math.cos(a) * Math.cos(dip), -Math.sin(dip), Math.sin(a) * Math.cos(dip)), side = new V3().crossVectors(up, d).normalize().applyAxisAngle(d, (i % 2 ? 0.62 : -0.62) + r() * 0.3), f = new V3().crossVectors(d, side).normalize(), w = len * 0.44 + 0.012;
        if (f.y < 0) f.negate();
        const S = stem(y), nor = new V3(Math.cos(a) * 0.75, 0.62, Math.sin(a) * 0.75).normalize();
        card(new V3(...S).addScaledVector(d, len * 0.5), d.clone().multiplyScalar(len * 0.5), side.clone().multiplyScalar(w), f, len * 0.09, () => nor, (p) => (0.5 + 0.25 * (p + 1)) * (0.74 + 0.3 * t));
      }
    }
    // макушка
    for (const a of [0.4, 1.97]) card(new V3(...stem(0.955)), new V3(0, 0.05, 0), new V3(Math.cos(a) * 0.024, 0, Math.sin(a) * 0.024), new V3(1, 0, 0), 0, () => up, () => 1);
  } else {
    const mid = new V3(0, o.cy, 0);
    for (let k = 0; k < o.lobes; k++) {
      const t = (k + 0.5) / o.lobes, y = 1 - 1.86 * t, a = k * 2.39996 + 0.7, q = Math.sqrt(Math.max(0, 1 - y * y)), R = o.lobe * (0.86 + r() * 0.32), dir = new V3(Math.cos(a) * q, y, Math.sin(a) * q);
      const c = new V3(dir.x * (o.rx - R * 0.92), o.cy + y * (o.ry - R * 0.9), dir.z * (o.rx - R * 0.92));
      // сук к этой шапке
      const y0 = Math.min(c.y - 0.05, o.fork + (c.y - o.fork) * 0.35 * r() + 0.02), S = stem(Math.max(o.fork * 0.92, y0)), m = [S[0] * 0.5 + c.x * 0.5, S[1] * 0.42 + c.y * 0.58, S[2] * 0.5 + c.z * 0.5];
      tube([S, m, [c.x, c.y, c.z]], [0.0105, 0.0065, 0.002], 4);
      for (let i = 0; i < o.cards; i++) {
        const h = 1 - (2 * (i + 0.5)) / o.cards, b = i * 2.39996 + k * 1.7, w = Math.sqrt(1 - h * h), n = new V3(Math.cos(b) * w, h, Math.sin(b) * w);
        if (n.dot(dir) < -0.45) continue; // внутрь кроны не смотрим
        const f = n.clone().add(new V3(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(0.8)).normalize(), e1 = new V3().crossVectors(Math.abs(f.y) > 0.95 ? new V3(1, 0, 0) : up, f).normalize().applyAxisAngle(f, r() * 6.28), e2 = new V3().crossVectors(f, e1), s = o.size * (0.82 + r() * 0.4), at = c.clone().addScaledVector(n, R * (0.62 + r() * 0.2));
        // низ шапки и глубина кроны темнее: солнце туда не доходит
        const deep = Math.min(1, at.clone().sub(mid).divide(new V3(o.rx, o.ry, o.rx)).length()), lit = 0.2 + 0.84 * (0.56 + 0.44 * deep) * (0.8 + 0.2 * n.y) * (0.82 + 0.18 * ((at.y - o.cy) / o.ry));
        card(at, e1.multiplyScalar(s), e2.multiplyScalar(s), f, s * 0.38, (p) => p.clone().sub(c).normalize().multiplyScalar(0.75).add(p.clone().sub(mid).normalize().multiplyScalar(0.6)).addScaledVector(up, 0.3).normalize(), () => lit);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  for (const [k, a, n] of [['position', P, 3], ['normal', N, 3], ['uv', T, 2], ['color', C, 3], ['aSway', W, 1]]) g.setAttribute(k, new THREE.Float32BufferAttribute(a, n));
  g.computeBoundingSphere();
  g.userData = { cards, wood };
  return g;
}
const STEM = (w, top) => [[w * 1.7, -0.03], [w * 1.12, 0.035], [w, 0.12], [w * 0.92, 0.22], [w * 0.8, 0.34], [w * 0.62, 0.5], [w * 0.3, top]];
// rx, ry — половина ширины и высоты кроны, cy — её середина, lobe — радиус одной шапки листвы
const KINDS = {
  round: { seed: 5, bark: 'pale', leaf: 'plane', stem: STEM(0.0185, 0.74), fork: 0.27, rx: 0.4, ry: 0.36, cy: 0.63, lobes: 15, lobe: 0.16, cards: 13, size: 0.088 },
  poplar: { seed: 9, bark: 'pale', leaf: 'poplar', stem: STEM(0.014, 0.9), fork: 0.16, rx: 0.155, ry: 0.44, cy: 0.55, lobes: 14, lobe: 0.092, cards: 11, size: 0.062 },
  pine: { seed: 13, bark: 'dark', leaf: 'pine', stem: STEM(0.016, 0.95), fork: 0.9, rx: 0.27, cone: true, tiers: 17 },
};
// Дальние деревья — картинки тех же самых моделей: при подъезде форма не меняется.
// tex — общая картинка листвы (nature.js), CELL — где в ней чья клетка
function farPictures(tex, spray, geo, CELL) {
  const S = spray.image.width, src = document.createElement('canvas'), W = tex.image.width, data = tex.image.data;
  src.width = src.height = S;
  src.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(spray.image.data), S, S), 0, 0);
  for (const k in KINDS) {
    const [cx, cy, cw, ch] = CELL[k], [u, w0] = UV[KINDS[k].leaf], wide = { round: 0.8, poplar: 0.36, pine: 0.56 }[k], c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true });
    c.width = cw;
    c.height = ch;
    // одна веточка в восьми яркостях
    const Q = 96, tones = Array.from({ length: 8 }, (_, i) => { const t = document.createElement('canvas'), q = t.getContext('2d'), a = 0.3 + i * 0.1; t.width = t.height = Q; q.drawImage(src, u * S, w0 * S, S / 2, S / 2, 0, 0, Q, Q); q.globalCompositeOperation = 'source-atop'; q.fillStyle = `rgba(8,12,4,${Math.max(0, 1 - a)})`; q.fillRect(0, 0, Q, Q); return t; });
    const X = (x) => cw / 2 + (x / wide) * (cw - 6), Y = (y) => ch - 2 - y * (ch - 5), { cards, wood } = geo[k].userData;
    const stems = wood.map(([pts, rad]) => ({ z: pts[pts.length - 1][2] - 0.02, pts, rad }));
    for (const q of [...cards, ...stems].sort((a, b) => a.z - b.z)) {
      if (q.pts) {
        for (let i = 0; i < q.pts.length - 1; i++) { g.strokeStyle = KINDS[k].bark === 'pale' ? '#8a8474' : '#4a3a2c'; g.lineCap = 'round'; g.lineWidth = Math.max(1, ((q.rad[i] + q.rad[i + 1]) / wide) * cw); g.beginPath(); g.moveTo(X(q.pts[i][0]), Y(q.pts[i][1])); g.lineTo(X(q.pts[i + 1][0]), Y(q.pts[i + 1][1])); g.stroke(); }
        continue;
      }
      const kx = (cw - 6) / wide, ky = ch - 5, i = Math.max(0, Math.min(7, Math.round((q.lit * (0.86 + 0.2 * (q.z / 0.4)) - 0.3) * 10)));
      g.setTransform((q.e1.x * kx * 2) / Q, (-q.e1.y * ky * 2) / Q, (q.e2.x * kx * 2) / Q, (-q.e2.y * ky * 2) / Q, X(q.c.x - q.e1.x - q.e2.x), Y(q.c.y - q.e1.y - q.e2.y));
      g.drawImage(tones[i], 0, 0);
      g.setTransform(1, 0, 0, 1, 0, 0);
    }
    const im = g.getImageData(0, 0, cw, ch).data;
    for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
      const a = (y * cw + x) * 4, b = ((cy + y) * W + cx + x) * 4, on = im[a + 3] > 90;
      for (let i = 0; i < 3; i++) data[b + i] = on ? im[a + i] : [62, 76, 40][i];
      data[b + 3] = on ? 255 : im[a + 3] * 0.5;
    }
  }
  tex.needsUpdate = true;
}

export class Grove {
  constructor(trees, time, far) {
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
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;\nattribute float aSway;\nvarying float vLeaf;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLeaf = aSway;\nfloat ph = instanceMatrix[3].x * 0.13 + instanceMatrix[3].z * 0.17 + position.y * 5.0;\ntransformed.x += sin(uT * 1.5 + ph) * aSway * 0.012;\ntransformed.z += cos(uT * 1.2 + ph * 1.3) * aSway * 0.009;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uCut;')
        .replace('#include <map_fragment>', 'if (vViewPosition.z < uCut) { vec2 q = mod(gl_FragCoord.xy, 4.0); float d = fract(dot(floor(q), vec2(0.4375, 0.8125)) + 0.03); if (smoothstep(uCut * 0.7, uCut, vViewPosition.z) * 0.9 + 0.1 < d) discard; }\n#include <map_fragment>')
        // веточка, повёрнутая к нам ребром, превращается в полоску — такие растворяем
        .replace('#include <alphatest_fragment>', 'vec3 cardN = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))); float edgeOn = abs(dot(cardN, normalize(vViewPosition)));\nif (vLeaf > 0.32) { diffuseColor.a *= smoothstep(0.1, 0.34, edgeOn + diffuseColor.a * 0.05); diffuseColor.rgb *= vec3(1.22, 1.2, 1.1); }\n#include <alphatest_fragment>')
        .replace('#include <normal_fragment_begin>', 'float faceDirection = 1.0;\nvec3 normal = normalize(vNormal);\nvec3 nonPerturbedNormal = normal;')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nif (vLeaf > 0.32) totalEmissiveRadiance += diffuseColor.rgb * uSunC * (0.17 + 0.3 * pow(max(0.0, dot(-normalize(vViewPosition), normalize((viewMatrix * vec4(uSunD, 0.0)).xyz))), 4.0)) * vec3(1.05, 1.0, 0.6);')
        .replace('uniform float uCut;', 'uniform float uCut;\nuniform vec3 uSunC, uSunD;\nvarying float vLeaf;'); // свет сквозь листья: тень кроны не чёрная
      s.uniforms.uSunC = MOOD.sunCol;
      s.uniforms.uSunD = MOOD.sunDir;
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
    if (far) farPictures(far, this.map, Object.fromEntries(Object.entries(this.kinds).map(([k, m]) => [k, m.geometry])), CELL);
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
