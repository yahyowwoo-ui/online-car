// Атмосфера: рассеяние Рэлея и Ми с озоном, посчитанное лучами на процессоре в маленькую таблицу.
// Шейдеру неба остаётся одно чтение текстуры, поэтому это работает и на слабых телефонах.
// Из той же таблицы берутся цвет дымки, горизонта и отражений — они всегда совпадают с небом.
import * as THREE from 'three';

const W = 32, H = 28, RG = 6371, RT = 6451, EYE = 0.82; // километры; Душанбе стоит на высоте около 800 м
const BR = [0.0058, 0.0135, 0.0331], BO = [0.00065, 0.00188, 0.000085], SUN = 21;
const clamp01 = (x) => Math.min(1, Math.max(0, x));

// солнце над Душанбе: широта 38,57°, склонение +15° (конец апреля или август) — день около 13,7 часа
const LAT = (38.57 * Math.PI) / 180, DEC = (15 * Math.PI) / 180;
export function sunAt(out, hour, shift = 0) {
  const a = ((hour + shift - 12.55) * 15 * Math.PI) / 180, up = Math.sin(LAT) * Math.sin(DEC) + Math.cos(LAT) * Math.cos(DEC) * Math.cos(a), north = Math.cos(LAT) * Math.sin(DEC) - Math.sin(LAT) * Math.cos(DEC) * Math.cos(a);
  return out.set(-Math.cos(DEC) * Math.sin(a), up, -north).normalize(); // x — восток, z — юг
}

// путь луча до границы атмосферы от высоты r под косинусом mu
const exit = (r, mu) => -r * mu + Math.sqrt(Math.max(0, r * r * (mu * mu - 1) + RT * RT));
const ozone = (h) => Math.max(0, 1 - Math.abs(h - 25) / 15);

export class Atmosphere {
  constructor() {
    this.data = new Uint16Array(W * H * 4);
    this.tex = new THREE.DataTexture(this.data, W, H, THREE.RGBAFormat, THREE.HalfFloatType);
    this.tex.magFilter = this.tex.minFilter = THREE.LinearFilter;
    this.tex.needsUpdate = true;
    this.raw = new Float32Array(W * H * 3);
    this.key = '';
    this.sunY = 0;
  }
  // сколько солнечного света дошло до высоты h, если солнце под косинусом mu; за краем Земли — ноль
  sunlight(out, h, mu, mie) {
    const r = RG + h, low = -Math.sqrt(Math.max(0, 1 - (RG / r) ** 2)), vis = clamp01((mu - low + 0.012) / 0.024);
    if (vis <= 0) return (out[0] = out[1] = out[2] = 0), out;
    const L = exit(r, mu), n = 10;
    let dr = 0, dm = 0, dz = 0;
    for (let k = 0; k < n; k++) {
      const a = ((k + 0.5) / n) ** 2 * L, w = (((k + 1) / n) ** 2 - (k / n) ** 2) * L, q = Math.max(0, Math.sqrt(r * r + a * a + 2 * r * a * mu) - RG);
      (dr += Math.exp(-q / 8) * w), (dm += Math.exp(-q / 1.2) * w), (dz += ozone(q) * w);
    }
    for (let c = 0; c < 3; c++) out[c] = vis * Math.exp(-(BR[c] * dr + mie * 1.11 * dm + BO[c] * dz));
    return out;
  }
  // haze — запылённость: 1 чистый воздух, 3 летняя дымка. Считает порциями: вызывайте, пока не вернёт true
  *build(sunY, haze) {
    const mie = 0.0042 * haze, T = [0, 0, 0], sunS = Math.sqrt(Math.max(0, 1 - sunY * sunY)), r0 = RG + EYE, out = new Float32Array(W * H * 3), g = 0.78;
    for (let j = 0; j < H; j++) {
      const y = (j / (H - 1)) ** 2 + 0.004, s = Math.sqrt(1 - Math.min(1, y * y)); // у горизонта строк больше
      for (let i = 0; i < W; i++) {
        const cs = clamp01(1) * (s * sunS * Math.cos((i / (W - 1)) * Math.PI) + y * sunY), pr = 0.0597 * (1 + cs * cs), pm = (0.1194 * (1 - g * g) * (1 + cs * cs)) / ((2 + g * g) * Math.max(1e-4, 1 + g * g - 2 * g * cs) ** 1.5), L = exit(r0, y), n = 14;
        let or = 0, om = 0, oz = 0;
        const sum = [0, 0, 0];
        for (let k = 0; k < n; k++) {
          const a = ((k + 0.5) / n) ** 2 * L, w = (((k + 1) / n) ** 2 - (k / n) ** 2) * L, r = Math.sqrt(r0 * r0 + a * a + 2 * r0 * a * y), h = Math.max(0, r - RG), dr = Math.exp(-h / 8) * w, dm = Math.exp(-h / 1.2) * w;
          (or += dr), (om += dm), (oz += ozone(h) * w);
          this.sunlight(T, h, (r0 * sunY + a * cs) / r, mie);
          for (let c = 0; c < 3; c++) {
            const see = Math.exp(-(BR[c] * or + mie * 1.11 * om + BO[c] * oz)), all = BR[c] * dr + mie * dm;
            // второе слагаемое — свет, рассеянный много раз: без него небо напротив солнца было бы слишком тёмным
            sum[c] += see * (T[c] * (BR[c] * dr * pr + mie * dm * pm) + (T[c] * 0.6 + 0.4 * T[1]) * all * 0.034);
          }
        }
        for (let c = 0; c < 3; c++) out[(j * W + i) * 3 + c] = sum[c] * SUN;
      }
      yield;
    }
    this.raw = out;
    for (let q = 0; q < W * H; q++) { for (let c = 0; c < 3; c++) this.data[q * 4 + c] = THREE.DataUtils.toHalfFloat(Math.min(60, out[q * 3 + c])); this.data[q * 4 + 3] = THREE.DataUtils.toHalfFloat(1); }
    this.tex.needsUpdate = true;
    this.sunY = sunY;
    this.ready = true;
  }
  // раз в кадр: солнце сдвинулось заметно — пересчитываем понемногу
  update(sunY, haze, all) {
    const key = Math.round(sunY * 140) + '|' + Math.round(haze * 6);
    if (key !== this.key && (!this.job || all)) (this.key = key), (this.job = this.build(Math.max(-0.35, sunY), haze));
    if (!this.job) return false;
    const n = all || !this.ready ? 999 : 3;
    for (let k = 0; k < n; k++) if (this.job.next().done) return (this.job = null), true;
    return false;
  }
  // цвет неба: az — угол от солнца (0…1 = 0…180°), y — синус высоты
  at(out, az, y) {
    const i = Math.round(clamp01(az) * (W - 1)), j = Math.round(Math.sqrt(clamp01(y)) * (H - 1)), q = (j * W + i) * 3;
    return out.setRGB(this.raw[q], this.raw[q + 1], this.raw[q + 2], THREE.LinearSRGBColorSpace);
  }
}
// чтение таблицы в шейдере неба; d — взгляд, s — солнце
export const ATMO_GLSL = `
vec3 atmoAt(sampler2D t, vec3 d, vec3 s) {
  vec2 a = normalize(d.xz + 1e-5), b = normalize(s.xz + 1e-5);
  float az = acos(clamp(dot(a, b), -1.0, 1.0)) / 3.14159265, v = sqrt(clamp(d.y, 0.0, 1.0));
  return texture2D(t, vec2((az * 31.0 + 0.5) / 32.0, (v * 27.0 + 0.5) / 28.0)).rgb;
}`;
