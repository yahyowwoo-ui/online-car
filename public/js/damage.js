// Повреждения кузова. Всё состояние машины — одно целое число: 8 зон по 3 бита (0 — цело, 7 — смято).
// Его хватает и шейдеру (вмятины, царапины, трещины, фары), и сети: вершины по проводу не ходят.
import * as THREE from 'three';
import { tr } from './lang.js';

export const ZONES = [tr('Передний бампер'), tr('Левая фара и крыло'), tr('Правая фара и крыло'), tr('Задний бампер'), tr('Левый фонарь и крыло'), tr('Правый фонарь и крыло'), tr('Левые двери'), tr('Правые двери')];
export const MAX_DENTS = 0xffffff;
export const levelOf = (k, z) => (k >> (z * 3)) & 7;
export const withLevel = (k, z, v) => (k & ~(7 << (z * 3))) | (Math.max(0, Math.min(7, v)) << (z * 3));
export const PRICE = 15; // монет за одну ступень повреждения; та же цена в server → account.js
export const repairCost = (k) => { let s = 0; for (let z = 0; z < 8; z++) s += levelOf(k, z) * PRICE; return s; };

// куда пришёлся удар: f — вперёд, s — влево (местные оси машины, единичный вектор)
export function zoneAt(f, s) {
  if (Math.abs(f) > 0.5) { const c = Math.abs(s) < 0.34 ? 0 : s > 0 ? 1 : 2; return (f > 0 ? 0 : 3) + c; }
  return s > 0 ? 6 : 7;
}
// сила удара в м/с: до 9 — только вскользь, 30 — смято до предела. Соседним зонам достаётся меньше
export function hitDents(k, f, s, force) {
  const z = zoneAt(f, s), add = Math.max(1, Math.round((force - 7) / 4.2));
  k = withLevel(k, z, levelOf(k, z) + add);
  const side = add > 2 ? (z < 6 ? (z % 3 ? [z - (z % 3)] : [z + 1, z + 2]) : []) : [];
  for (const q of side) k = withLevel(k, q, Math.max(levelOf(k, q), Math.floor(add / 2)));
  return k;
}

// ---------- шейдер ----------
export const dentUniforms = () => ({ uDent: { value: Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, 0, 0)) }, uGlassB: { value: new THREE.Vector4(0, 0, 0, 0) }, uLampB: { value: new THREE.Vector4(0, 0, 0, 0) } });
// центры зон по ступицам этой машины
export function applyDents(U, hubs, k) {
  const fz = hubs[0][2] + 0.72, rz = hubs[2][2] - 0.68, w = Math.abs(hubs[0][0]) + 0.13, y = 0.58, at = [[0, y, fz], [w * 0.82, y + 0.08, fz - 0.2], [-w * 0.82, y + 0.08, fz - 0.2], [0, y + 0.06, rz], [w * 0.82, y + 0.12, rz + 0.18], [-w * 0.82, y + 0.12, rz + 0.18], [w, y + 0.12, 0.05], [-w, y + 0.12, 0.05]];
  at.forEach((p, z) => U.uDent.value[z].set(p[0], p[1], p[2], (levelOf(k, z) / 7) * (z < 6 ? 0.27 : 0.17)));
  const L = (z) => levelOf(k, z), front = Math.max(L(0) - 2, L(1) - 3, L(2) - 3, 0), rear = Math.max(L(3) - 3, L(4) - 4, L(5) - 4, 0);
  U.uGlassB.value.set(Math.min(1, front / 4), rear > 1 ? 1 : 0, L(6) >= 4 ? 1 : 0, L(7) >= 4 ? 1 : 0); // лобовое трескается, но держится; боковые и заднее высыпаются
  U.uLampB.value.set(L(1) >= 3 ? 1 : 0, L(2) >= 3 ? 1 : 0, L(4) >= 3 ? 1 : 0, L(5) >= 3 ? 1 : 0);
}
export const DENT_VERT_HEAD = 'uniform vec4 uDent[8];\nvarying float vDent;\n';
export const DENT_VERT = `
  vDent = 0.0;
  for (int i = 0; i < 8; i++) {
    vec4 q = uDent[i];
    if (q.w <= 0.0) continue;
    // металл мнётся внутрь: у бамперов вдоль машины, у дверей поперёк; к краям вмятина плавно сходит на нет
    float r = i < 6 ? 0.78 : 0.95, f = 1.0 - smoothstep(0.0, r, length((position - q.xyz) * vec3(1.0, 0.85, 1.0)));
    if (f <= 0.0) continue;
    float fold = 0.72 + 0.28 * sin(position.x * 17.0 + position.y * 23.0) * sin(position.z * 19.0 + position.y * 9.0);
    vec3 in3 = i < 6 ? normalize(vec3(-sign(q.x) * (abs(q.x) > 0.1 ? 0.45 : 0.0), 0.10, -sign(q.z))) : vec3(-sign(q.x), 0.0, 0.0);
    transformed += in3 * q.w * f * fold;
    vDent = max(vDent, f * q.w * 4.0);
  }`;
export const DENT_FRAG_HEAD = `uniform vec4 uGlassB, uLampB;
varying float vDent;
float dh(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float dn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(dh(i), dh(i + vec2(1.0, 0.0)), f.x), mix(dh(i + vec2(0.0, 1.0)), dh(i + 1.0), f.x), f.y); }
// трещины многослойного стекла: лучи от места удара и ломаные кольца между ними
float crack(vec2 p, float lv) {
  float l = length(p), a = atan(p.y, p.x) / 6.2831853 * 13.0 + dn(p * 9.0) * 0.55, s = floor(a), w = max(fwidth(l), 0.0015);
  float ray = 1.0 - smoothstep(0.0, 0.0006 + w * 0.7, abs(fract(a) - 0.5) * l * 0.48 - 0.0003), rr = l * 7.0 + dh(vec2(s, 3.0)) * 0.9, ring = 1.0 - smoothstep(0.0, 0.008 + w * 5.0, abs(fract(rr) - 0.5) - 0.004);
  return max(ray * step(l, 0.16 + 0.75 * lv * (0.6 + 0.4 * dh(vec2(s, 1.0)))), 0.8 * ring * step(l, 0.08 + 0.32 * lv) * step(0.35, dh(vec2(s, floor(rr))))) + (1.0 - smoothstep(0.02, 0.05 + 0.05 * lv, l)) * 0.8;
}
`;
// царапины: содранный лак, под ним грунт и металл
export const DENT_COLOR = `
  float scr = 0.0;
  if (vDent > 0.02) {
    vec2 q = abs(vObj.x) > 0.66 ? vObj.zy : vObj.xy;
    float a = dn(q * vec2(4.0, 150.0) + 3.0) * 0.55 + dn(q * vec2(17.0, 420.0)) * 0.25 + dn(q * 7.0 + 5.0) * 0.2, b = dn(q * 60.0);
    scr = smoothstep(0.70 - vDent * 0.17, 0.76 - vDent * 0.13, a) * clamp(vDent * 2.4, 0.0, 1.0);
    if (cls <= 1) {
      diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.38, 0.38, 0.37), vec3(0.16, 0.155, 0.15), b), scr * 0.8);
      diffuseColor.rgb *= 1.0 - 0.22 * clamp(vDent, 0.0, 1.0) * dn(q * 9.0);
    }
  }
  float dead = cls == 6 || cls == 8 || cls == 7 ? (vObj.z > 0.0 ? (vObj.x > 0.0 ? uLampB.x : uLampB.y) : (vObj.x > 0.0 ? uLampB.z : uLampB.w)) : 0.0;
  if (dead > 0.5) diffuseColor.rgb = mix(diffuseColor.rgb * 0.25, vec3(0.05), step(0.5, dn(vObj.xy * 40.0)));`;

// ---------- осколки: куски диаграммы Вороного, подготовленные заранее ----------
function voronoi() {
  let sd = 11;
  const r = () => ((sd = (sd * 16807) % 2147483647) - 1) / 2147483646, P = Array.from({ length: 16 }, (_, i) => [((i % 4) + 0.15 + r() * 0.7) / 4, (Math.floor(i / 4) + 0.15 + r() * 0.7) / 4]), out = [];
  for (const p of P) {
    let c = [[0, 0], [1, 0], [1, 1], [0, 1]];
    for (const q of P) {
      if (q === p) continue;
      // отрезаем всё, что ближе к соседней точке
      const nx = q[0] - p[0], ny = q[1] - p[1], d = (q[0] ** 2 + q[1] ** 2 - p[0] ** 2 - p[1] ** 2) / 2, o = [];
      c.forEach((a, i) => { const b = c[(i + 1) % c.length], u = a[0] * nx + a[1] * ny - d, v = b[0] * nx + b[1] * ny - d; if (u <= 0) o.push(a); if (u * v < 0) { const t = u / (u - v); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } });
      c = o;
    }
    const mx = c.reduce((s, a) => s + a[0], 0) / c.length, my = c.reduce((s, a) => s + a[1], 0) / c.length;
    if (c.length > 3) out.push(c.map((a) => [(a[0] - mx) * 4, (a[1] - my) * 4]));
  }
  return out;
}
const MAX = 64, SIDES = 8;
export class Shards {
  constructor(scene) {
    const shapes = voronoi().slice(0, 8), g = new THREE.BufferGeometry(), idx = [], pos = [];
    for (let i = 0; i < SIDES; i++) pos.push(i, 0, 0);
    for (let i = 1; i < SIDES - 1; i++) idx.push(0, i, i + 1, 0, i + 1, i);
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    this.kind = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 2), 2).setUsage(THREE.DynamicDrawUsage); // форма, вид: 0 стекло, 1 пластик, 2 краска
    g.setAttribute('aKind', this.kind);
    const pts = [];
    for (let s = 0; s < 8; s++) for (let i = 0; i < SIDES; i++) { const c = shapes[s % shapes.length], a = c[Math.min(i, c.length - 1)]; pts.push(new THREE.Vector2(a[0], a[1])); }
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false,
      uniforms: { uP: { value: pts }, uLit: { value: 1 } },
      vertexShader: `uniform vec2 uP[64]; attribute vec2 aKind; attribute vec3 aTint; varying vec3 vC; varying float vA; varying vec3 vN, vV;
void main() { int i = int(aKind.x + 0.5) * 8 + int(position.x + 0.5); vec2 q = uP[i]; vec4 p = modelViewMatrix * instanceMatrix * vec4(q, 0.0, 1.0); vN = normalize((modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 1.0, 0.0)).xyz); vV = normalize(-p.xyz); vC = aTint; vA = aKind.y < 0.5 ? 0.42 : 1.0; gl_Position = projectionMatrix * p; }`,
      fragmentShader: `uniform float uLit; varying vec3 vC; varying float vA; varying vec3 vN, vV;
void main() { float f = abs(dot(normalize(vN), vV)), s = pow(1.0 - f, 2.0) + pow(f, 40.0); gl_FragColor = vec4(vC * uLit * (0.55 + 0.45 * f) + s * uLit * (vA < 0.9 ? 0.8 : 0.15), min(1.0, vA + s * 0.5)); }`,
    });
    this.tint = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 3), 3).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('aTint', this.tint);
    this.mesh = new THREE.InstancedMesh(g, this.mat, MAX);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 4;
    this.mesh.count = 0;
    this.parts = Array.from({ length: MAX }, () => ({ p: new THREE.Vector3(), v: new THREE.Vector3(), q: new THREE.Quaternion(), w: new THREE.Vector3(), s: 0, life: 9, y: 0 }));
    this.next = 0;
    this.max = 32;
    this.m = new THREE.Matrix4();
    this.dq = new THREE.Quaternion();
    this.sv = new THREE.Vector3();
    this.zero = new THREE.Matrix4().makeScale(0, 0, 0);
    scene.add(this.mesh);
  }
  limit(n) {
    this.max = Math.min(MAX, n);
    if (this.next >= this.max) this.next = 0;
    for (let i = this.max; i < MAX; i++) this.parts[i].life = 9;
  }
  // n осколков из точки (x, y, z); ground — высота дороги там, col — цвет краски
  burst(x, y, z, vx, vz, n, kind, col, ground) {
    for (let k = 0; k < n && this.max; k++) {
      const i = this.next++ % this.max, a = this.parts[i], r = () => Math.random() - 0.5;
      a.p.set(x + r() * 0.5, y + r() * 0.25, z + r() * 0.5);
      a.v.set(vx * 0.5 + r() * 6, 1.6 + Math.random() * 3.2, vz * 0.5 + r() * 6);
      a.w.set(r() * 22, r() * 22, r() * 22);
      a.q.set(r(), r(), r(), r()).normalize();
      a.s = (kind ? 0.055 : 0.032) * (0.6 + Math.random() * 1.1);
      a.life = 0;
      a.y = ground;
      this.kind.setXY(i, Math.floor(Math.random() * 8), kind);
      if (kind === 2) this.tint.setXYZ(i, col.r, col.g, col.b);
      else if (kind) this.tint.setXYZ(i, 0.03, 0.03, 0.035);
      else this.tint.setXYZ(i, 0.45, 0.58, 0.6);
      this.next %= this.max;
    }
    this.kind.needsUpdate = this.tint.needsUpdate = true;
    this.mesh.count = this.max;
  }
  update(dt, light = 1) {
    if (!this.mesh.count) return;
    let any = false;
    this.mat.uniforms.uLit.value = light;
    for (let i = 0; i < this.mesh.count; i++) {
      const a = this.parts[i];
      if ((a.life += dt) > 2.6) { this.mesh.setMatrixAt(i, this.zero); continue; }
      any = true;
      a.v.y -= 16 * dt;
      a.p.addScaledVector(a.v, dt);
      if (a.p.y < a.y + 0.02) { a.p.y = a.y + 0.02; a.v.y = a.v.y < -1 ? -a.v.y * 0.3 : 0; a.v.x *= 0.7; a.v.z *= 0.7; a.w.multiplyScalar(0.55); }
      const w = a.w.length();
      if (w > 0.05) a.q.premultiply(this.dq.setFromAxisAngle(this.sv.copy(a.w).multiplyScalar(1 / w), w * dt));
      this.mesh.setMatrixAt(i, this.m.compose(a.p, a.q, this.sv.setScalar(a.s * (a.life > 2.1 ? (2.6 - a.life) * 2 : 1))));
    }
    this.mesh.instanceMatrix.needsUpdate = true;
    if (!any) this.mesh.count = 0;
  }
}
