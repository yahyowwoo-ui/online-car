// Пеший персонаж: готовая лепка со скелетом (scripts/bake-person.mjs), движения, столкновения и камера.
// Мелочи — брови, губы, радужка, молния, швы, ткань — рисует шейдер по месту на теле: картинок и загрузок нет.
import * as THREE from 'three';
import { BONES, COUNT, NEAR, FAR, DATA } from './person-data.js';
import { airFog } from './nature.js';

// ---------- модель ----------
const B = Object.fromEntries(BONES.map((b, i) => [b[0], i]));
export const SKIN = [0xc98d68, 0xb57a54, 0xd9a27e], HAIR = [0x1c1512, 0x2e2018, 0x0e0d0f];

let shape = null; // сетка одна на всех; цвета у каждого свои
function bodyShape() {
  if (shape) return shape;
  const s = atob(DATA), raw = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) raw[i] = s.charCodeAt(i);
  let o = 0;
  const take = (T, n) => { const a = new T(raw.buffer.slice(o, o + n * T.BYTES_PER_ELEMENT)); o += n * T.BYTES_PER_ELEMENT; return a; }, q = take(Int16Array, COUNT * 3), pos = new Float32Array(COUNT * 3);
  for (let i = 0; i < pos.length; i++) pos[i] = q[i] / 32000 + (i % 3 === 1 ? 1 : 0);
  // видеокарта любит шаг в 4 байта: тройки байт дополняем
  const wide = (a, A) => { const w = new A(COUNT * 4); for (let i = 0; i < COUNT; i++) for (let k = 0; k < 3; k++) w[i * 4 + k] = a[i * 3 + k]; return w; };
  const nor = wide(take(Int8Array, COUNT * 3), Int8Array), mat = take(Uint8Array, COUNT * 2), si = take(Uint8Array, COUNT * 4), sw = take(Uint8Array, COUNT * 4);
  const m4 = new Uint8Array(COUNT * 4);
  for (let i = 0; i < COUNT; i++) (m4[i * 4] = mat[i * 2] * 20), (m4[i * 4 + 1] = mat[i * 2 + 1]);
  const attrs = { position: new THREE.BufferAttribute(pos, 3), normal: new THREE.BufferAttribute(nor, 4, true), aMat: new THREE.BufferAttribute(m4, 4, true), skinIndex: new THREE.BufferAttribute(si, 4), skinWeight: new THREE.BufferAttribute(sw, 4, true) };
  const make = (idx) => { const g = new THREE.BufferGeometry(); for (const k in attrs) g.setAttribute(k, attrs[k]); g.setIndex(new THREE.BufferAttribute(idx, 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.95, 0), 1.6); return g; };
  return (shape = { near: make(take(Uint16Array, NEAR)), far: make(take(Uint16Array, FAR)) });
}

const PAINT = /* glsl */ `
  int id = int(vMat.x * 12.75 + 0.5);
  vec3 q = vB; float ax = abs(q.x), px = max(1e-5, fwidth(q.y) + fwidth(q.x) + fwidth(q.z)), fine = 1.0 - smoothstep(0.0012, 0.004, px);
  #define EDGE(d) (1.0 - smoothstep(-px * 0.6, px * 0.6, d))
  vec3 tone = uCol[id];
  float gloss = 0.0;
  if (id == 0) {
    float n = pNoise(q * 420.0) - 0.5, front = smoothstep(0.02, 0.05, q.z);
    tone *= 1.0 + n * 0.07 * fine;
    if (q.y > 1.5) {
      tone = mix(tone, tone * vec3(1.1, 0.84, 0.8), front * 0.55 * exp(-pow(length(vec2(ax - 0.042, q.y - 1.643)) / 0.02, 2.0)));                        // румянец
      tone = mix(tone, tone * vec3(1.06, 0.82, 0.78), front * 0.6 * exp(-pow(length(vec2(q.x, q.y - 1.643)) / 0.012, 2.0)));
      float beard = smoothstep(1.632, 1.6, q.y + ax * -0.35 + 0.012) * smoothstep(1.545, 1.572, q.y) * smoothstep(-0.005, 0.03, q.z);
      tone = mix(tone, uCol[2] * 1.6 + tone * 0.35, beard * (0.1 + 0.12 * pNoise(q * 900.0) * fine));                                                    // щетина
      float mouth = length(vec2(ax / 0.0235, (q.y - 1.607 - (0.0225 - ax) * 0.05) / (0.0082 * (1.0 - 0.45 * ax / 0.0235))));
      tone = mix(tone, tone * vec3(0.93, 0.6, 0.57), front * (1.0 - smoothstep(0.8, 1.05, mouth)) * 0.85);                                              // губы
      tone *= 1.0 - 0.62 * front * EDGE(abs(q.y - 1.6072) - 0.0007) * step(ax, 0.0225);
      float bx = (ax - 0.012) / 0.038, by = q.y - (1.6885 + 0.0065 * sin(clamp(bx, 0.0, 1.0) * 2.5) - 0.003 * bx);
      float brow = front * smoothstep(-0.05, 0.08, bx) * (1.0 - smoothstep(0.8, 1.05, bx)) * (1.0 - smoothstep(0.0022, 0.0046, abs(by) * (1.0 + bx * 0.6)));
      tone = mix(tone, uCol[2], brow * (0.86 + 0.2 * (pNoise(vec3(q.x * 900.0, q.y * 260.0, 1.0)) - 0.5)));                                            // брови
      float lash = length(vec2((ax - 0.0312) / 0.0142, (q.y - 1.6675) / 0.0064));
      tone = mix(tone, vec3(0.05, 0.035, 0.03), step(0.06, q.z) * (1.0 - smoothstep(0.98, 1.16, lash)) * (q.y > 1.6675 ? 0.65 : 0.12));                  // ресницы
    } else if (q.y < 0.86) tone = mix(tone, tone * vec3(1.05, 0.86, 0.82), 0.4 * smoothstep(0.84, 0.76, q.y));
    gloss = 0.05;
  } else if (id == 1) {
    vec2 e = vec2(ax - 0.031 + sign(q.x) * uLook * -0.003, q.y - 1.6677); float r = length(e);
    tone = mix(tone, vec3(0.17, 0.085, 0.04) * (0.7 + 60.0 * r), EDGE(r - 0.0067));
    tone = mix(tone, vec3(0.012), max(EDGE(r - 0.0029), EDGE(abs(r - 0.0064) - 0.0004) * 0.6));
    tone *= 1.0 - 0.45 * smoothstep(1.6685, 1.673, q.y);
    tone += vec3(0.9) * EDGE(length(vec2(q.x, q.y) - vec2(sign(q.x) * 0.031 + 0.002, 1.6702)) - 0.0011);
    tone = mix(tone, uCol[0] * 0.82, uBlink); // моргание: глаз закрывает веко
    gloss = 0.25 * (1.0 - uBlink);
  } else if (id == 2) {
    float s = pNoise(vec3(q.x * 420.0 + q.z * 90.0, q.y * 60.0, q.z * 160.0));
    tone *= 0.72 + 0.62 * mix(0.5, s, fine);
    gloss = 0.045 * s;
  } else if (id == 3) {
    float cuff = dot(vec3(ax, q.y, q.z) - vec3(0.331, 0.92, 0.006), vec3(0.2877, -0.9539, 0.0867));
    bool rib = q.y < 0.927 || (cuff > -0.041 && ax > 0.25) || q.y > 1.497;
    if (rib) tone = tone * 0.42 + 0.012;
    float weave = pNoise(q * vec3(900.0, 900.0, 900.0)) - 0.5;
    tone *= 1.0 + weave * 0.16 * fine;
    if (!rib) {
      float chest = step(ax, 0.17), seam = max(EDGE(abs(q.y - 1.36 + ax * 0.12) - 0.0011) * step(q.z, 0.0) , 0.0);                                     // кокетка на спине
      seam = max(seam, EDGE(abs(ax - 0.156 - (1.44 - q.y) * 0.05) - 0.0011) * step(1.33, q.y));                                                          // вшитый рукав
      vec2 pk = vec2(ax - 0.112, q.y - 1.035), ln = normalize(vec2(-0.35, 1.0)); float al = dot(pk, ln), of = abs(dot(pk, vec2(ln.y, -ln.x)));
      float slit = step(0.0, q.z) * chest * step(abs(al), 0.062);
      seam = max(seam, slit * EDGE(abs(of - 0.0065) - 0.0008) * 0.7);
      tone *= 1.0 - 0.5 * seam;
      tone = mix(tone, vec3(0.02), slit * EDGE(of - 0.0022) * 0.85);                                                                                     // карманы
    }
    if (q.z > 0.02 && ax < 0.02 && q.y < 1.357) {
      tone *= 1.0 - 0.45 * EDGE(abs(ax - 0.0115) - 0.0008);
      float teeth = step(0.5, fract(q.y * 190.0));
      tone = mix(tone, mix(vec3(0.33), vec3(0.62) * (0.45 + 0.55 * teeth), fine), EDGE(ax - 0.0036)); gloss = 0.2 * EDGE(ax - 0.0036);                  // молния
    }
  } else if (id == 4) tone *= 1.0 + 0.08 * (pNoise(q * 800.0) - 0.5) * fine;
  else if (id == 5) {
    float tw = sin((q.x + q.z + q.y * 0.7) * 2600.0) * 0.5 + 0.5;
    tone *= 0.93 + 0.13 * mix(0.5, tw, fine) + 0.1 * (pNoise(q * vec3(260.0, 60.0, 260.0)) - 0.5);
    float worn = exp(-pow((q.y - 0.62) / 0.17, 2.0)) * smoothstep(0.02, 0.07, q.z) + 0.6 * exp(-pow((q.y - 0.8) / 0.09, 2.0)) * smoothstep(-0.04, -0.1, q.z);
    tone = mix(tone, tone * 1.5 + 0.018, worn * 0.55);                                                                                                  // потёртости
    float seam = max(EDGE(abs(q.z + 0.004) - 0.0012) * step(0.09, ax), EDGE(abs(q.y - 0.098 - q.z * 0.22) - 0.001));
    seam = max(seam, step(q.z, -0.03) * EDGE(abs(max(abs(ax - 0.075) - 0.043, abs(q.y - 0.872) - 0.05)) - 0.001));                                       // задние карманы
    tone *= 1.0 - 0.38 * seam;
  } else if (id == 6) {
    float lace = step(0.074, q.y) * step(0.02, q.z) * step(abs(ax - 0.108), 0.02);
    tone *= 1.0 + 0.1 * (pNoise(q * 600.0) - 0.5) * fine;
    tone = mix(tone, vec3(0.75), lace * 0.8);
    gloss = 0.07;
  } else tone *= 0.9 + 0.1 * step(0.012, q.y);
  diffuseColor.rgb = tone;
`;
const NOISE = 'float pHash(vec3 p) { p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3)); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }\nfloat pNoise(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(pHash(i), pHash(i + vec3(1, 0, 0)), f.x), mix(pHash(i + vec3(0, 1, 0)), pHash(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(pHash(i + vec3(0, 0, 1)), pHash(i + vec3(1, 0, 1)), f.x), mix(pHash(i + vec3(0, 1, 1)), pHash(i + vec3(1, 1, 1)), f.x), f.y), f.z); }\n';
function bodyMaterial(u) {
  const m = new THREE.MeshLambertMaterial();
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aMat;\nflat varying float vId;\nvarying vec2 vMat;\nvarying vec3 vB;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvB = position;\nvMat = aMat.xy;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vMat;\nvarying vec3 vB;\nuniform vec3 uCol[8];\nuniform float uBlink, uLook;\n' + NOISE)
      .replace('#include <color_fragment>', PAINT)
      // тени в складках и под одеждой; кожа и ткань чуть светлеют по краю, волосы и глаза блестят
      .replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse *= vMat.y;\nreflectedLight.directDiffuse *= mix(1.0, vMat.y, 0.45);\nvec3 eyeDir = normalize(vViewPosition);\nfloat rim = pow(1.0 - clamp(dot(normal, eyeDir), 0.0, 1.0), 3.0);\nreflectedLight.indirectDiffuse += reflectedLight.indirectDiffuse * rim * 0.55;\n#if NUM_DIR_LIGHTS > 0\nreflectedLight.directDiffuse += directionalLights[0].color * gloss * vMat.y * pow(clamp(dot(normal, normalize(directionalLights[0].direction + eyeDir)), 0.0, 1.0), 28.0);\n#endif');
    s.vertexShader = s.vertexShader.replace('flat varying float vId;\n', '');
    airFog(s);
  };
  m.customProgramCacheKey = () => 'person';
  return m;
}

export const outfitOf = (color, seed = 0) => ({ shirt: color, pants: [0x2c3a54, 0x33343a, 0x1d222c, 0x4c5a70][seed % 4], shoes: [0x2a2a2e, 0x7a4a2c, 0xc9c9c6][seed % 3], skin: SKIN[seed % 3], hair: HAIR[seed % 3] });

const { sin, cos, min, max, abs, PI } = Math, mix = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => min(b, max(a, v)), ease = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const THIGH = 0.4202, SHIN = 0.4061, ANKLE = 0.085; // длины ноги, м
const _v = new THREE.Vector3(), _q = new THREE.Quaternion();
// Стопа за один шаг. u — доля шага, d — доля опоры, S — путь тела за опору. Пока стопа на земле, она стоит на месте:
// сначала перекат с пятки, потом подъём на носок. Возвращает щиколотку (y, z) и наклон стопы (плюс — носком вниз).
function stride(u, d, S, r, out) {
  const strike = mix(0.32, 0.06, r), off = mix(0.86, 1.0, r), z0 = mix(0.02, -0.1, r);
  const plant = (t) => {
    const z = S * (0.5 - t) + z0, p = t < 0.18 ? -strike * (1 - ease(0, 0.18, t)) : off * ease(0.52, 1.02, t);
    if (p < 0) return [ANKLE * cos(p) - 0.05 * sin(p), z - 0.05 + ANKLE * sin(p) + 0.05 * cos(p), p];
    return [0.03 + 0.055 * cos(p) + 0.125 * sin(p), z + 0.125 + 0.055 * sin(p) - 0.125 * cos(p), p];
  };
  if (u < d) [out.y, out.z, out.p] = plant(u / d);
  else {
    const s = (u - d) / (1 - d), a = plant(1), b = plant(0), m = (-S / d) * (1 - d), s2 = s * s, s3 = s2 * s;
    out.z = (2 * s3 - 3 * s2 + 1) * a[1] + (s3 - 2 * s2 + s) * m * 0.8 + (3 * s2 - 2 * s3) * b[1] + (s3 - s2) * m * 0.55;
    out.y = mix(a[0], b[0], ease(0, 1, s)) + sin(PI * Math.pow(s, 0.8)) * mix(0.03, 0.3, r);
    out.p = mix(a[2] + sin(PI * min(1, s * 2)) * mix(0.1, 0.45, r), b[2], ease(0.15, 0.95, s));
  }
  return out;
}

export class Person {
  constructor(outfit) {
    this.group = new THREE.Group();
    this.bones = BONES.map(([n]) => Object.assign(new THREE.Bone(), { name: n }));
    BONES.forEach(([, p, x, y, z], i) => {
      const q = p < 0 ? [0, 0, 0] : BONES[p].slice(2);
      this.bones[i].position.set(x - q[0], y - q[1], z - q[2]);
      if (p >= 0) this.bones[p].add(this.bones[i]);
    });
    this.u = { uCol: { value: Array.from({ length: 8 }, () => new THREE.Color()) }, uBlink: { value: 0 }, uLook: { value: 0 } };
    this.mat = bodyMaterial(this.u);
    this.mesh = new THREE.SkinnedMesh(bodyShape().near, this.mat);
    this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
    this.mesh.add(this.bones[0]);
    this.group.add(this.mesh);
    this.mesh.updateMatrixWorld(true);
    this.mesh.bind(new THREE.Skeleton(this.bones));
    this.dress(outfit);
    this.w = this.r = this.j = this.lean = this.acc = 0; // доли: ходьба, бег, прыжок; наклоны в повороте и при разгоне
    this.ph = 0.3; // фаза шага, в шагах
    this.sq = this.sv = 0; // присед после прыжка: глубина и скорость
    this.t = Math.random() * 9;
    this.blinkAt = 2;
    this.sp = 0;
    this.vy = 0;
    this.feet = [0, 1].map(() => ({ y: ANKLE, z: 0, p: 0, g: 0, k: 0 }));
  }
  dress(o) {
    [o.skin, 0xcfc8bf, o.hair, o.shirt, 0xd8d5cd, o.pants, o.shoes, 0xd9d6cf].forEach((c, i) => this.u.uCol.value[i].set(c));
  }
  // простая сетка для тех, кто далеко
  detail(dist) {
    const g = dist > 22 ? shape.far : shape.near;
    if (this.mesh.geometry !== g) this.mesh.geometry = g;
    this.mesh.castShadow = dist < 45;
  }
  // speed — м/с, air — в воздухе, ground(x, z) — высота земли в точке мира (без неё земля считается ровной)
  animate(dt, speed, air, ground) {
    if (dt <= 0) return;
    const to = (k, v, q = 9) => (this[k] += (v - this[k]) * (1 - Math.exp(-dt * q))), b = this.bones, G = this.group;
    to('w', min(1, speed / 0.9), speed > 0.1 ? 10 : 7);
    to('r', ease(2.2, 4.2, speed), 8);
    to('j', air ? 1 : 0, air ? 9 : 16);
    // наклон в повороте и при разгоне или остановке
    const turn = this.yaw0 === undefined ? 0 : Math.atan2(sin(G.rotation.y - this.yaw0), cos(G.rotation.y - this.yaw0)) / dt;
    this.yaw0 = G.rotation.y;
    to('lean', clamp(turn * speed * 0.012, -0.2, 0.2), 7);
    to('acc', clamp(((speed - this.sp) / dt) * 0.022, -0.16, 0.16), 8);
    this.sp = speed;
    // приземление: колени гасят удар
    if (air) this.vy = min(0, this.vy - 13.5 * dt);
    else if (this.vy < 0) (this.sv += min(2.4, -this.vy * 0.42)), (this.vy = 0);
    this.sv += (-this.sq * 190 - this.sv * 21) * dt;
    this.sq = clamp(this.sq + this.sv * dt, -0.02, 0.26);
    this.t += dt;
    if (this.t > this.blinkAt + 0.13) this.blinkAt = this.t + 1.6 + Math.random() * 3.5;
    this.u.uBlink.value = this.t > this.blinkAt ? 1 : 0;

    const { w, r, j, t } = this, L = 0.6 + 0.55 * speed, d = mix(0.62, 0.34, r), g = w * (1 - j);
    this.ph = (this.ph + (dt * speed) / L) % 1; // шаг ровно по пройденному пути: ноги не скользят
    const u = this.ph, a = 2 * PI * (u - d / 2), s1 = cos(a), bob = cos(2 * a), idle = 1 - w, br = sin(t * 1.65), sway = sin(t * 0.52) * idle;
    // стопы: шаг, стойка и прыжок
    const c = cos(G.rotation.y), s = sin(G.rotation.y), F = this.feet;
    let low = 0;
    for (let i = 0; i < 2; i++) {
      const f = F[i], sd = i ? -1 : 1;
      stride((u + i * 0.5) % 1, d, L * d, r, f);
      f.x = sd * mix(0.105, mix(0.075, 0.045, r), w);
      f.y = mix(ANKLE, f.y, w);
      f.z = mix(-0.02 + sd * 0.035, f.z, w);
      f.p *= w;
      f.x = mix(f.x, sd * 0.1, j);
      f.y = mix(f.y, i ? 0.2 : 0.34, j);
      f.z = mix(f.z, i ? -0.2 : 0.16, j);
      f.p = mix(f.p, i ? 0.7 : 0.25, j);
      // земля под этой стопой: ступенька, бордюр, склон
      let y = 0, k = 0;
      if (ground && !air) {
        const at = (z) => clamp(ground(G.position.x + c * f.x + s * z, G.position.z - s * f.x + c * z) - G.position.y, -0.32, 0.32), z0 = at(f.z - 0.05), z1 = at(f.z + 0.12);
        (y = max(z0, z1 - 0.05)), (k = abs(z1 - z0) < 0.1 ? -Math.atan2(z1 - z0, 0.17) : 0);
      }
      const e = 1 - Math.exp(-dt * 18);
      f.g += (y - f.g) * e;
      f.k += (k - f.k) * e;
      low = min(low, f.g);
    }
    // таз: при ходьбе выше всего на опорной ноге, при беге — в полёте
    const H = b[B.hips], hy = 0.94 - 0.004 - mix(0.024, 0.07, r) * w + bob * mix(0.02, -0.036, r) * g + low - this.sq - 0.05 * j;
    H.position.set((s1 * mix(0.022, 0.012, r) * g) + sway * 0.018, hy, -this.sq * 0.35 + 0.01 * w);
    H.rotation.set(mix(0.03, 0.13, r) * g + this.acc * 0.6 + this.sq * 0.9, -sin(a) * mix(0.09, 0.16, r) * g, -s1 * mix(0.045, 0.06, r) * g - this.lean + sway * 0.02);
    b[B.spine].rotation.set(mix(0.01, 0.07, r) * g + this.acc * 0.5 + this.sq * 1.1 + 0.08 * j, sin(a) * mix(0.09, 0.17, r) * g, s1 * mix(0.03, 0.04, r) * g - sway * 0.025);
    b[B.chest].rotation.set(br * 0.012 * (1 + r) + mix(-0.015, 0.03, r) * w, sin(a) * mix(0.09, 0.2, r) * g, s1 * 0.015 * g);
    const look = sin(t * 0.37) * sin(t * 0.13 + 1) * 0.55 * idle, tip = H.rotation.x + b[B.spine].rotation.x;
    b[B.neck].rotation.set(-tip * 0.45, look * 0.4 - sin(a) * 0.05 * g, this.lean * 0.4);
    b[B.head].rotation.set(-tip * 0.45 + 0.02 - br * 0.008, look * 0.6 - sin(a) * 0.06 * g, this.lean * 0.4);
    this.u.uLook.value = sin(t * 0.37 + 0.25) * idle;
    H.updateMatrix();
    _q.copy(H.quaternion).invert();
    for (let i = 0; i < 2; i++) {
      const f = F[i], sd = i ? -1 : 1, S = i ? 'R' : 'L', leg = b[B['leg' + S]], shin = b[B['shin' + S]], foot = b[B['foot' + S]], toe = b[B['toe' + S]];
      // нога двумя костями дотягивается до щиколотки
      _v.set(f.x, f.y + f.g * (1 - j), f.z).sub(H.position).applyQuaternion(_q).sub(leg.position);
      const D = clamp(_v.length(), 0.3, THIGH + SHIN - 0.0008), knee = PI - Math.acos(clamp((THIGH * THIGH + SHIN * SHIN - D * D) / (2 * THIGH * SHIN), -1, 1)), up = Math.acos(clamp((THIGH * THIGH + D * D - SHIN * SHIN) / (2 * THIGH * D), -1, 1));
      const lx = Math.atan2(-_v.z, -_v.y) - up + 0.019, kx = knee - 0.088;
      leg.rotation.set(lx, 0, Math.atan2(_v.x - sd * 0.015, Math.hypot(_v.y, _v.z)));
      shin.rotation.x = kx;
      foot.rotation.set(clamp(f.p + f.k * (1 - j) - lx - kx - H.rotation.x, -0.9, 1.1), 0, -leg.rotation.z - H.rotation.z);
      toe.rotation.x = -clamp(f.p, 0, 0.8) * 0.85 * (1 - j);
      // рука — навстречу своей ноге
      const q = cos(a + i * PI), sw = -sin(a + i * PI), arm = b[B['arm' + S]], fore = b[B['fore' + S]], hnd = b[B['hand' + S]], back = max(0, sw), fr = max(0, -sw);
      arm.rotation.set(-sw * -mix(0.42, 0.78, r) * g + mix(0.04, 0.12, r) * w + br * 0.012 * idle - 0.35 * j - this.sq * 1.4, 0, sd * (-0.225 + mix(0, 0.1, r) * w + 0.62 * j + this.sq * 0.8 + br * 0.006));
      fore.rotation.set(-(0.16 + mix(0.12, 1.32, r) * w + fr * mix(0.3, 0.35, r) * g - back * 0.12 * r * g + 0.5 * j + this.sq), 0, sd * mix(0, -0.32, r) * w);
      hnd.rotation.set(-0.05 - 0.1 * r * w + q * 0.05 * g, 0, sd * 0.06);
    }
  }
  dispose() {
    this.group.removeFromParent();
    this.mesh.skeleton.dispose();
    this.mat.dispose();
  }
}

// ---------- движение ----------
const RAD = 0.32, WALK = 1.7, RUN = 5.4, JUMP = 4.6, G = 13.5, STEP = 0.55;
export class Walker {
  constructor() {
    this.on = false;
    this.pos = new THREE.Vector3();
    this.yaw = this.look = this.speed = this.vy = 0;
    this.tilt = 0.22; // наклон камеры
    this.air = false;
    this.acc = 0;
  }
  start(x, z, yaw, track) {
    this.on = true;
    this.pos.set(x, track.groundAt(x, z), z);
    this.yaw = this.look = yaw;
    this.speed = this.vy = this.vx = this.vz = 0;
    this.air = false;
  }
  // боксы машин: [{ x, z, yaw }]
  update(dt, inp, track, cars) {
    this.acc = Math.min(0.25, this.acc + dt);
    while (this.acc >= 1 / 120) (this.acc -= 1 / 120), this.step(1 / 120, inp, track, cars);
  }
  step(dt, inp, track, cars) {
    track.refY = this.pos.y;
    // ходим относительно камеры
    let f = inp.y, s = inp.x, L = Math.hypot(f, s);
    if (L > 1) (f /= L), (s /= L), (L = 1);
    const want = L < 0.08 ? 0 : inp.run ? RUN * L : WALK * Math.max(0.5, L);
    if (want) {
      const to = this.look + Math.atan2(-s, f), d = Math.atan2(Math.sin(to - this.yaw), Math.cos(to - this.yaw));
      const q = 12 - 6 * Math.min(1, this.speed / RUN); // на бегу резко не развернуться
      this.yaw += Math.max(-9 * dt, Math.min(9 * dt, d * (1 - Math.exp(-dt * q))));
    }
    // в гору медленнее, под гору чуть быстрее; разгон и остановка — с постоянной силой, как у живого человека
    const hill = this.air || this.speed < 0.3 ? 0 : (track.groundAt(this.pos.x + Math.sin(this.yaw) * 0.5, this.pos.z + Math.cos(this.yaw) * 0.5) - this.pos.y) / 0.5;
    const goal = want * Math.max(0.55, Math.min(1.08, 1 - hill * 0.7)), dv = goal - this.speed, force = this.air ? 1.2 : dv > 0 ? 7.5 - this.speed * 0.6 : 11;
    this.speed += Math.max(-force * dt, Math.min(force * dt, dv));
    if (this.speed < 0.02 && !want) this.speed = 0;
    this.stiff = Math.max(0, (this.stiff || 0) - dt);
    if (inp.jump && !this.air && !this.stiff) (this.vy = JUMP), (this.air = true);
    const p = this.pos, x0 = p.x, z0 = p.z;
    p.x += Math.sin(this.yaw) * this.speed * dt;
    p.z += Math.cos(this.yaw) * this.speed * dt;
    // стены и столбы: выходим наружу по кратчайшему пути, вдоль стены скользим
    for (let k = 0; k < 3; k++) if (!this.push(track, cars)) break;
    let g = track.groundAt(p.x, p.z);
    // слишком круто или вода по пояс — не пускаем
    const run = Math.hypot(p.x - x0, p.z - z0);
    if ((!this.air && run > 1e-5 && g - p.y > Math.max(STEP * 0.35, run * 1.9)) || g < (track.water ?? 0) - 0.9 || Math.max(Math.abs(p.x), Math.abs(p.z)) > (track.size ?? 2100) - 45) {
      p.x = x0;
      p.z = z0;
      this.speed *= 0.6;
      g = track.groundAt(x0, z0);
    }
    if (this.air) {
      this.vy -= G * dt;
      p.y += this.vy * dt;
      if (p.y <= g) {
        if (this.vy < -7) (this.speed *= 0.35), (this.stiff = 0.35); // с высоты: присел и погасил ход
        (p.y = g), (this.vy = 0), (this.air = false);
      }
    } else if (p.y - g > STEP) (this.air = true), (this.vy = 0);
    else p.y += (g - p.y) * (1 - Math.exp(-dt * 25));
  }
  push(track, cars) {
    const p = this.pos;
    let hit = false;
    const box = (o, hx, hz, c, s) => {
      const dx = p.x - o.x, dz = p.z - o.z, u = dx * c - dz * s, v = dx * s + dz * c, a = hx + RAD - Math.abs(u), b = hz + RAD - Math.abs(v);
      if (a <= 0 || b <= 0) return;
      hit = true;
      if (a < b) (p.x += Math.sign(u || 1) * a * c), (p.z -= Math.sign(u || 1) * a * s);
      else (p.x += Math.sign(v || 1) * b * s), (p.z += Math.sign(v || 1) * b * c);
    };
    for (const o of track.solidsAt(p.x, p.z)) {
      if (o.off) continue;
      if (!o.r) { box(o, o.hx, o.hz, o.c, o.s); continue; }
      const dx = p.x - o.x, dz = p.z - o.z, d = Math.hypot(dx, dz), q = o.r + RAD - d;
      if (q > 0) (hit = true), (p.x += (d > 1e-4 ? dx / d : 1) * q), (p.z += (d > 1e-4 ? dz / d : 0) * q);
    }
    for (const c of cars) if (Math.abs((c.y ?? p.y) - p.y) < 1.4) box(c, 0.95, 2.25, Math.cos(c.yaw), Math.sin(c.yaw));
    return hit;
  }
  // где камера: позади и выше, ближе у стены
  camera(out, clear) {
    const h = 1.52, d = 3.5, cy = Math.cos(this.tilt);
    let k = 1;
    for (let i = 1; i <= 10; i++) {
      const q = i / 10;
      if (!clear(this.pos.x - Math.sin(this.look) * cy * d * q, this.pos.z - Math.cos(this.look) * cy * d * q)) { k = Math.max(0.16, q - 0.14); break; }
    }
    this.pull = (this.pull ?? 1) + (k - (this.pull ?? 1)) * (k < (this.pull ?? 1) ? 0.5 : 0.08);
    return out.set(this.pos.x - Math.sin(this.look) * cy * d * this.pull, this.pos.y + h + Math.sin(this.tilt) * d * this.pull, this.pos.z - Math.cos(this.look) * cy * d * this.pull);
  }
}
