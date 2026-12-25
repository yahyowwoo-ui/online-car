// Объёмные облака: луч идёт через слой и копит плотность из трёхмерного шума. Рисуются в маленькую картинку,
// соседние кадры складываются, поэтому хватает 14–40 шагов. Небо потом читает готовую картинку.
// Где облако — решает та же карта, по которой на землю ложатся тени (nature.js), поэтому они совпадают.
import * as THREE from 'three';
import { noiseTexture, MOOD, COVER_GLSL } from './nature.js';

export const CLOUD_LEVELS = { off: null, low: { k: 0.2, n: 14, l: 3 }, medium: { k: 0.25, n: 18, l: 4 }, high: { k: 0.33, n: 26, l: 4 }, ultra: { k: 0.5, n: 40, l: 5 } };
const S = 48;

// ---------- шум: R — клубы (Перлин × Вороной), G — мелкая рябь ----------
function* volume(done) {
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const pts = (n) => Float32Array.from({ length: n * n * n * 3 }, rnd), A = pts(4), B = pts(8), C = pts(12), V = Float32Array.from({ length: 512 }, rnd);
  const worley = (P, n, x, y, z) => {
    const fx = (x / S) * n, fy = (y / S) * n, fz = (z / S) * n, X = Math.floor(fx), Y = Math.floor(fy), Z = Math.floor(fz);
    let m = 9;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let c = -1; c <= 1; c++) {
      const q = ((((Z + c + n) % n) * n + ((Y + b + n) % n)) * n + ((X + a + n) % n)) * 3, dx = X + a + P[q] - fx, dy = Y + b + P[q + 1] - fy, dz = Z + c + P[q + 2] - fz;
      m = Math.min(m, dx * dx + dy * dy + dz * dz);
    }
    return 1 - Math.min(1, Math.sqrt(m));
  };
  const value = (x, y, z, n) => {
    const f = [x, y, z].map((v) => (v / S) * n), i = f.map(Math.floor), t = f.map((v, k) => { const u = v - i[k]; return u * u * (3 - 2 * u); }), g = (a, b, c) => V[(((i[2] + c) % n) * 64 + ((i[1] + b) % n) * 8 + ((i[0] + a) % n)) & 511], mix = (a, b, k) => a + (b - a) * k;
    return mix(mix(mix(g(0, 0, 0), g(1, 0, 0), t[0]), mix(g(0, 1, 0), g(1, 1, 0), t[0]), t[1]), mix(mix(g(0, 0, 1), g(1, 0, 1), t[0]), mix(g(0, 1, 1), g(1, 1, 1), t[0]), t[1]), t[2]);
  };
  const d = new Uint8Array(S * S * S * 2);
  for (let z = 0; z < S; z++) {
    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const w1 = worley(A, 4, x, y, z), w2 = worley(B, 8, x, y, z), w3 = worley(C, 12, x, y, z), q = (z * S * S + y * S + x) * 2;
        d[q] = Math.min(255, Math.max(0, w1 * 0.62 + w2 * 0.25 + value(x, y, z, 6) * 0.22) * 235);
        d[q + 1] = Math.min(255, (w2 * 0.45 + w3 * 0.55) * 255);
      }
      if (y % 16 === 15) yield;
    }
  }
  const t = new THREE.Data3DTexture(d, S, S, S);
  t.format = THREE.RGFormat;
  t.minFilter = t.magFilter = THREE.LinearFilter;
  t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping;
  t.unpackAlignment = 1;
  t.needsUpdate = true;
  done(t);
}

const FRAG = `
precision highp sampler3D;
uniform sampler2D uN, uOld; uniform sampler3D uV; uniform mat4 uInv, uPrev; uniform vec3 uEye, uSun, uSunC, uTop, uLow; uniform vec2 uWind; uniform float uCover, uDark, uFrame, uKeep; uniform int uSteps, uLight;
varying vec2 vUv;
const float R = 420000.0, LO = 1500.0;
float HI() { return LO + mix(1050.0, 2100.0, uCover); }
${COVER_GLSL}
float cover(vec2 p) { return coverAt(uN, p + uWind, uCover); }
float dens(vec3 p, float h, bool fine) {
  // у кучевого облака ровное дно, а верх тем выше, чем ближе к его середине — получается купол, а не столб
  float m = cover(p.xz), c = m * smoothstep(0.0, 0.07, h) * smoothstep(m * 0.95 + 0.06, m * 0.30, h);
  if (c < 0.02) return 0.0;
  vec3 q = vec3(p.x + uWind.x, p.y, p.z + uWind.y);
  float n = texture(uV, q * 0.00042).r, d = clamp((c - (1.0 - n) * 0.62) / 0.5, 0.0, 1.0);
  if (fine && d > 0.0) d = clamp(d - texture(uV, q * 0.0021 + 0.13).g * 0.34 * (1.0 - d * 0.7), 0.0, 1.0);
  return d;
}
float hit(float y, float h) { return -R * y + sqrt(R * R * y * y + 2.0 * R * h + h * h); }
void main() {
  vec4 a = uInv * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  vec3 d = normalize(a.xyz / a.w);
  vec4 now = vec4(0.0);
  if (d.y > 0.012) {
    float hi = HI(), t0 = hit(d.y, LO), t1 = hit(d.y, hi), len = min(t1 - t0, 9000.0), st = len / float(uSteps), T = 1.0;
    float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))) + uFrame * 0.61803399), t = t0 + st * j;
    float mu = dot(d, uSun), ph = mix((1.0 - 0.49) / pow(1.0 + 0.49 - 1.4 * mu, 1.5), (1.0 - 0.04) / pow(1.0 + 0.04 + 0.4 * mu, 1.5), 0.55) * 0.62;
    vec3 L = vec3(0.0);
    float far = 0.0, wsum = 0.0;
    for (int i = 0; i < 48; i++) {
      if (i >= uSteps || T < 0.03) break;
      vec3 p = uEye + d * t;
      float h = clamp((t * d.y + t * t / (2.0 * R) - LO) / (hi - LO), 0.0, 1.0), e = dens(p, h, true);
      if (e > 0.0) {
        // сколько солнца дошло сюда сквозь облако
        float o = 0.0, s = 85.0;
        for (int k = 0; k < 5; k++) { if (k >= uLight) break; p += uSun * s; o += dens(p, clamp(h + uSun.y * s / (hi - LO) * float(k + 1), 0.0, 1.0), false) * s; s *= 1.75; }
        float ext = mix(0.0042, 0.0075, uDark), beer = exp(-o * ext) + 0.32 * exp(-o * ext * 0.22), powder = 1.0 - 0.55 * exp(-e * 5.0);
        vec3 c = uSunC * beer * powder * ph * 1.55 + mix(uLow * 0.55, mix(uLow, uTop, 0.35) * 1.15 + 0.10 * uLow, h) * mix(0.72, 0.4, uDark);
        float al = 1.0 - exp(-e * st * ext * 1.9);
        L += c * al * T; far += t * al * T; wsum += al * T;
        T *= 1.0 - al;
      }
      t += st;
    }
    float al = 1.0 - T;
    // дальние облака тонут в дымке горизонта
    float hz = exp(-(wsum > 0.0 ? far / wsum : t0) / 21000.0) * smoothstep(0.012, 0.07, d.y);
    now = vec4(L * hz, al * hz);
  }
  vec4 q = uPrev * vec4(d * 1000.0, 1.0);
  vec2 uv = q.xy / q.w * 0.5 + 0.5;
  float keep = q.w > 0.0 && all(greaterThan(uv, vec2(0.0))) && all(lessThan(uv, vec2(1.0))) ? uKeep : 0.0;
  gl_FragColor = mix(now, texture2D(uOld, uv), keep);
}`;

export class Clouds {
  constructor() {
    this.level = 'off';
    this.on = false;
    this.failed = false;
    this.frame = 0;
    this.out = { value: null };
    this.res = { value: new THREE.Vector2(1, 1) };
    this.flag = { value: 0 };
  }
  set(level) {
    if (!CLOUD_LEVELS[level] || this.failed) level = 'off';
    if (level === this.level) return;
    this.level = level;
    this.frame = 0;
    if (level === 'off') this.flag.value = 0;
  }
  prepare() {
    this.scene = new THREE.Scene();
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.mat = new THREE.ShaderMaterial({
      depthTest: false, depthWrite: false, toneMapped: false,
      uniforms: { uN: { value: noiseTexture() }, uV: { value: this.vol }, uOld: { value: null }, uInv: { value: new THREE.Matrix4() }, uPrev: { value: new THREE.Matrix4() }, uEye: { value: new THREE.Vector3() }, uSun: MOOD.sunDir, uSunC: { value: new THREE.Color() }, uTop: MOOD.top, uLow: MOOD.low, uWind: MOOD.wind, uCover: MOOD.cover, uDark: { value: 0 }, uFrame: { value: 0 }, uKeep: { value: 0 }, uSteps: { value: 16 }, uLight: { value: 4 } },
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: FRAG,
    });
    this.scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mat));
    this.rt = [0, 1].map(() => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false, magFilter: THREE.LinearFilter, minFilter: THREE.LinearFilter }));
    this.m = new THREE.Matrix4();
    this.last = new THREE.Matrix4();
    this.size = new THREE.Vector2();
    this.dir = new THREE.Vector3();
    this.lastDir = new THREE.Vector3();
  }
  // перед отрисовкой мира; visible — видно ли небо вообще
  render(renderer, camera, dark, visible) {
    this.flag.value = 0;
    const L = CLOUD_LEVELS[this.level];
    if (!L || !visible || this.failed) return;
    if (!this.vol) {
      // шум готовится порциями в первые секунды, пока видны обычные облака
      this.job ??= volume((t) => (this.vol = t));
      const t0 = performance.now();
      while (performance.now() - t0 < 3 && !this.vol) this.job.next();
      return;
    }
    if (!this.mat) this.prepare();
    const U = this.mat.uniforms;
    renderer.getDrawingBufferSize(this.size);
    this.res.value.copy(this.size);
    const w = Math.max(16, Math.round(this.size.x * L.k)), h = Math.max(16, Math.round(this.size.y * L.k));
    if (this.rt[0].width !== w || this.rt[0].height !== h) this.rt.forEach((r) => r.setSize(w, h)), (this.frame = 0);
    camera.updateMatrixWorld();
    // облака бесконечно далеко: важен только поворот камеры, поэтому прошлый кадр переносится точно
    this.m.copy(camera.matrixWorld).setPosition(0, 0, 0).invert().premultiply(camera.projectionMatrix);
    U.uInv.value.copy(this.m).invert();
    camera.getWorldDirection(this.dir);
    if (this.dir.dot(this.lastDir) < 0.9) this.frame = 0; // резкий поворот: старые кадры не годятся
    this.lastDir.copy(this.dir);
    U.uPrev.value.copy(this.last);
    this.last.copy(this.m);
    const a = this.rt[this.frame % 2], b = this.rt[(this.frame + 1) % 2];
    U.uOld.value = b.texture;
    U.uKeep.value = this.frame > 1 ? 0.9 : 0;
    U.uFrame.value = this.frame % 64;
    U.uSteps.value = L.n;
    U.uLight.value = L.l;
    U.uDark.value = dark;
    U.uEye.value.copy(camera.position);
    U.uSunC.value.copy(MOOD.sunCol.value).multiplyScalar(1.25);
    const was = renderer.getRenderTarget(), info = renderer.info.autoReset, onError = renderer.debug.onShaderError, check = renderer.debug.checkShaderErrors;
    if (!this.tried) (renderer.debug.checkShaderErrors = true), (renderer.debug.onShaderError = () => (this.failed = true));
    renderer.setRenderTarget(a);
    renderer.render(this.scene, this.cam);
    renderer.setRenderTarget(was);
    if (!this.tried) (this.tried = true), (renderer.debug.onShaderError = onError), (renderer.debug.checkShaderErrors = check);
    void info;
    if (this.failed) return; // шейдер не собрался — остаются обычные облака
    this.out.value = a.texture;
    this.flag.value = 1;
    this.frame++;
  }
  // видеокарта перезапустилась: всё собираем заново
  reset() {
    (this.mat = null), (this.tried = false), (this.frame = 0), (this.flag.value = 0);
    if (this.vol) this.vol.needsUpdate = true;
  }
}
export const clouds = new Clouds();
