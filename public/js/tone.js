// Цветокоррекция: ACES Filmic и плавная экспозиция — «глаза привыкают» к тоннелю, ночи и гаражу.
// Свет и небо задаются с запасом (GAIN): ACES мягко сворачивает яркое вместо того, чтобы обрезать его в белое.
import * as THREE from 'three';

export const GAIN = { sun: 1.24, hemi: 1.18, sky: 1.0 }; // подобрано по снимкам одних и тех же мест до и после
export const GOAL = { day: 1.0, night: 1.34, rain: 1.02, tunnel: 1.24, dark: 1.75, snow: 0.84, studio: 1.0 };

export function setupTone(renderer) {
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = GOAL.day;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
}
// та же формула, что в three.js: туман подмешивается уже после неё, поэтому его цвет считаем здесь —
// иначе дымка вдали и небо у горизонта были бы разными
const M1 = [0.59719, 0.35458, 0.04823, 0.076, 0.90834, 0.01566, 0.0284, 0.13383, 0.83777], M2 = [1.60475, -0.53108, -0.07367, -0.10208, 1.10813, -0.00605, -0.00327, -0.07276, 1.07602];
const mul = (m, r, g, b) => [m[0] * r + m[1] * g + m[2] * b, m[3] * r + m[4] * g + m[5] * b, m[6] * r + m[7] * g + m[8] * b];
const fit = (v) => (v * (v + 0.0245786) - 0.000090537) / (v * (0.983729 * v + 0.432951) + 0.238081);
export function aces(out, c, exposure) {
  const k = exposure / 0.6, a = mul(M1, c.r * k, c.g * k, c.b * k).map(fit), b = mul(M2, ...a);
  return out.setRGB(...b.map((x) => Math.min(1, Math.max(0, x))), THREE.LinearSRGBColorSpace);
}

// Плавная экспозиция: к темноте привыкаем медленнее, чем к свету; одинаково при любом FPS и без мерцания
export class Eye {
  constructor() {
    this.v = GOAL.day;
    this.fog = new THREE.Color();
    this.fogSun = null; // цвет дымки в сторону солнца
    this.c = new THREE.Color();
  }
  update(renderer, scene, dt, goal) {
    this.v += (goal - this.v) * (1 - Math.exp(-dt * (goal > this.v ? 1.5 : 2.6)));
    if (Math.abs(goal - this.v) < 0.002) this.v = goal;
    renderer.toneMappingExposure = this.v;
    aces(scene.fog.color, this.c.copy(this.fog).multiplyScalar(GAIN.sky), this.v);
    if (this.out) aces(this.out, this.c.copy(this.fogSun || this.fog).multiplyScalar(GAIN.sky), this.v);
  }
  snap(goal) {
    this.v = goal;
  }
}
