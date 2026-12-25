// Внешний вид мира: дневная горная дорога из плоских цветных граней (low poly).
// Вся статика собирается в несколько больших сеток с цветом в вершинах: один материал, мало вызовов отрисовки.
import * as THREE from 'three';
import { ROAD_HALF, CURB_W, WALL, smoothstep } from './track.js';
import { KIND, groundMaterial, Leaves, leafMaterial, skyMaterial, waterMaterial } from './nature.js';
import { STONE } from './dushanbe.js';
import { buildCity, Wheel, FACADES, ROUND, PLAZA } from './city.js';

// Единая палитра мира. Меняйте цвета здесь.
const BASE = {
  skyTop: 0x0a6fe0, skyMid: 0x2f9cf4, skyLow: 0xa9dcf8, cloud: 0xffffff,
  road: 0x5c5f66, roadDark: 0x53565d, shoulder: 0x7b7c7e, apron: 0x84878c, pave: 0xd3d2cb, paveDark: 0xc2c2bd, line: 0xffffff, center: 0xf5a800, ink: 0x1c2230,
  red: 0xe0262e, white: 0xf7f4ec, rail: 0xc9d0d6, railDark: 0x8d97a0,
  grass: 0x6fb23c, grassDark: 0x4f9632, grassDry: 0xa3bd4c, verge: 0x84c347, sand: 0xe6cf93, rock: 0x93826f, rockDark: 0x736658, snow: 0xfbfdff, mid: 0x7d9a4a, high: 0x8f97ad, pineTop: 0x348a50,
  water: 0x19c3c6, waterDeep: 0x0c9db4,
  poplar: 0x3f8f2f, poplarLight: 0x5cab35, trunk: 0x7a5233, pine: 0x2c7a45, bush: 0x57a136,
  wallA: 0xf3d58a, wallB: 0xf0b48c, wallC: 0xf6ead0, wallD: 0xe58f6c, roof: 0xb5523a, window: 0x2a7f97, frame: 0x44608c, door: 0x8a5230,
  dome: 0x16a7b5, tile: 0x1d6fb8, green: 0x2f8f4e,
};
// Настроение карт: своя палитра, туман и солнце. Чего нет в списке — берётся из BASE.
export const THEMES = {
  day: { fog: 0xa9dcf8, fogNear: 260, fogFar: 1500, sky: 0xdcecff, bounce: 0xb0ab94, hemi: 1.8, sun: 0xfff0d2, sunPower: 2.8 },
  snow: {
    fog: 0xdfeaf4, fogNear: 160, fogFar: 1250, sky: 0xeaf3ff, bounce: 0xb9c6d8, hemi: 1.95, sun: 0xfff3e0, sunPower: 2.3, air: { color: 0xffffff, size: 0.2, fall: 5, drift: 2 }, dust: 0xffffff,
    pal: {
      skyTop: 0x6fa3d8, skyMid: 0xa9c9e8, skyLow: 0xe6eff7, cloud: 0xf4f8fc,
      road: 0x96a2af, roadDark: 0x8b97a5, shoulder: 0xb8c4d0, apron: 0xc3ced9, pave: 0xe6edf3, paveDark: 0xd5dfe8,
      grass: 0xf1f6fb, grassDark: 0xdde8f2, grassDry: 0xe7eff6, verge: 0xf4f8fc, sand: 0xdce7f0, rock: 0x8d97a6, rockDark: 0x717c8d, snow: 0xffffff, mid: 0xb4c2d2, high: 0xdfe8f1,
      water: 0x9fd4ea, waterDeep: 0x7dbfdc, poplar: 0x3f6f5c, poplarLight: 0xe9f1f7, pine: 0x2f6350, pineTop: 0xf3f8fc, bush: 0xe4edf4, trunk: 0x5d4638,
      roof: 0xf3f8fc, wallA: 0xc9905e, wallB: 0xb06a45, wallC: 0xd8b48a, wallD: 0x9c5a3e,
    },
  },
  drift: {
    fog: 0xf6d3a6, fogNear: 200, fogFar: 1300, sky: 0xffeccd, bounce: 0xa88a62, hemi: 1.8, sun: 0xffdfae, sunPower: 2.8, air: { color: 0xf08a2c, size: 0.24, fall: 1.6, drift: 3 },
    pal: {
      skyTop: 0x4a8fd6, skyMid: 0x9cc4e4, skyLow: 0xfbe3bd, cloud: 0xfff4e2,
      road: 0x55565e, roadDark: 0x4b4c55, grass: 0xb7a23e, grassDark: 0x94893a, grassDry: 0xd2ab48, verge: 0xc7ab46, rock: 0x8f7a68, rockDark: 0x725f50, mid: 0xb0803a, high: 0x9b8a80,
      poplar: 0xe07a22, poplarLight: 0xf0a92e, pine: 0x5d7a35, pineTop: 0x7a8f3c, bush: 0xc9471f, trunk: 0x5d4030,
    },
  },
  peak: {
    fog: 0xc4dcef, fogNear: 240, fogFar: 1700, sky: 0xe0eeff, bounce: 0x9aa3a0, hemi: 1.8, sun: 0xfff2da, sunPower: 2.8,
    pal: {
      skyTop: 0x1f6fd0, skyMid: 0x5fabeb, skyLow: 0xcfe6f6,
      grass: 0x7fa653, grassDark: 0x5f8745, grassDry: 0xa3a873, verge: 0x8cae5c, rock: 0x8b8f98, rockDark: 0x6d727d, mid: 0x7c8a78, high: 0xa7afbb,
      poplar: 0x3a7a43, poplarLight: 0x4f9150, pine: 0x2c6b45, pineTop: 0x3f8657, bush: 0x5d8f45,
    },
  },
  coast: {
    fog: 0xbfe8f6, fogNear: 320, fogFar: 2600, sky: 0xe2f5ff, bounce: 0xc2b48e, hemi: 1.85, sun: 0xfff3d4, sunPower: 2.9,
    pal: {
      skyTop: 0x0f7fe0, skyMid: 0x46b4f4, skyLow: 0xc8eefa,
      grass: 0x8dc04c, grassDark: 0x69a53e, grassDry: 0xd8cf7c, verge: 0xe3d196, sand: 0xf3dfa6, rock: 0xb09a7e, rockDark: 0x907b62, water: 0x18c5cf, waterDeep: 0x0b93bd, mid: 0x8aa85a, high: 0xa3aeb4,
      wallA: 0xffffff, wallB: 0xffd9b8, wallC: 0xf7efe0, wallD: 0xf2a98c, roof: 0xe0734a,
    },
  },
  city: {
    fog: 0xcfe3ee, fogNear: 340, fogFar: 2400, sky: 0xe8f2ff, bounce: 0xb9ae9c, hemi: 1.8, sun: 0xffeccb, sunPower: 2.9,
    pal: {
      skyTop: 0x1a6fce, skyMid: 0x63b2ee, skyLow: 0xe3eff2,
      road: 0x55585f, roadDark: 0x4d5057, pave: 0xd8d4ca, paveDark: 0xcac5ba,
      grass: 0x82b34c, grassDark: 0x69993f, grassDry: 0xb7b56a, verge: 0x84b049, sand: 0xf0dcab, rock: 0xa79a8a, rockDark: 0x8a7d6e, water: 0x1db4cc, waterDeep: 0x0a7fb4, mid: 0x869e62, high: 0xa4adb6,
    },
  },
  bay: {
    fog: 0xcfe3ee, fogNear: 330, fogFar: 1900, sky: 0xe8f2ff, bounce: 0xb0a78f, hemi: 1.8, sun: 0xfff0d2, sunPower: 2.8,
    pal: {
      skyTop: 0x1a6fce, skyMid: 0x63b2ee, skyLow: 0xdcebf2,
      road: 0x55585f, roadDark: 0x4d5057, pave: 0xc9c5bb, paveDark: 0xbab6ac,
      grass: 0x7fae4a, grassDark: 0x5f913c, grassDry: 0xb7b56a, verge: 0x84b049, sand: 0xeed8a4, rock: 0x9a8f86, rockDark: 0x7d736b, water: 0x1db4cc, waterDeep: 0x0a7fb4, mid: 0x869e62, high: 0xa4adb6,
    },
  },
  canyon: {
    fog: 0xffc58f, fogNear: 200, fogFar: 1300, sky: 0xffe3c8, bounce: 0xb8794e, hemi: 1.75, sun: 0xffd9a0, sunPower: 2.9,
    pal: {
      skyTop: 0x3f6fc4, skyMid: 0xf59a5b, skyLow: 0xffd9a0, cloud: 0xffe6cf,
      road: 0x62595a, roadDark: 0x594f51, shoulder: 0x8a7a70, apron: 0xa08a78, pave: 0xdcc3a2, paveDark: 0xccb08c,
      grass: 0xdc9a56, grassDark: 0xc67f42, grassDry: 0xe8b26a, verge: 0xd99a5a, sand: 0xf0c98a, rock: 0xc4603a, rockDark: 0x9d472c, snow: 0xe28a56, mid: 0xd97a48, high: 0x9d472c,
      poplar: 0x4f8a45, poplarLight: 0x6a9d4c, pine: 0x47804a, bush: 0x8d9a4a,
    },
  },
};
THEMES.dushanbe = THEMES.bay;
export const PAL = { ...BASE };

// повторяемая случайность: мир одинаковый у всех игроков
function seeded(s) {
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hash2(x, y) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
// плавный шум 0..1
function noise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), u = x - xi, v = y - yi;
  const a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
  return (hash2(xi, yi) * (1 - a) + hash2(xi + 1, yi) * a) * (1 - b) + (hash2(xi, yi + 1) * (1 - a) + hash2(xi + 1, yi + 1) * a) * b;
}

// Цвет → из чего поверхность (асфальт, трава, скала…). Заполняется для каждой карты
const kinds = new Map();
const NATURAL = ['grass', 'grassDark', 'grassDry', 'verge', 'sand', 'rock', 'rockDark', 'mid', 'high', 'snow', 'road', 'roadDark', 'poplar', 'poplarLight', 'pine', 'pineTop', 'bush'];
export function setPalette(id, city) {
  Object.assign(PAL, BASE, THEMES[id].pal);
  // Душанбе: приглушённая зелень чинар и летняя трава, светлая плитка — без мультяшных цветов
  if (city) Object.assign(PAL, { poplar: 0x5c7a3a, poplarLight: 0x7d9650, trunk: 0x8f8674, pine: 0x3f5f45, bush: 0x67813f, grass: 0x7c9a4e, grassDark: 0x647f43, grassDry: 0xaaa66a, verge: 0x7b9450, pave: 0xbfb9ad, paveDark: 0xb6b0a4 });
  // мультяшные цвета приглушаем: у природы они темнее и спокойнее
  const c = new THREE.Color(), hsl = {}, [sat, lum] = id === 'snow' ? [0.8, 0.97] : id === 'canyon' ? [0.8, 0.88] : [0.66, 0.8];
  for (const k of NATURAL) {
    c.set(PAL[k]).getHSL(hsl, THREE.SRGBColorSpace);
    PAL[k] = c.setHSL(hsl.h, hsl.s * sat, hsl.l * (hsl.l > 0.85 ? 0.97 : lum), THREE.SRGBColorSpace).getHex();
  }
  kinds.clear();
  const soil = id === 'snow' ? KIND.snow : id === 'canyon' ? KIND.sand : KIND.grass, put = (kind, ...names) => names.forEach((n) => kinds.set(PAL[n], kind));
  put(KIND.asphalt, 'road', 'roadDark', 'shoulder', 'apron');
  put(soil, 'grass', 'grassDark', 'grassDry');
  put(id === 'coast' ? KIND.sand : soil, 'verge');
  put(KIND.sand, 'sand');
  if (id === 'city' || id === 'bay') {
    for (const h of FACADES) kinds.set(h, KIND.tower);
    for (const h of ROUND) kinds.set(h, KIND.band);
    for (const h of STONE) kinds.set(h, KIND.tower);
    kinds.set(PLAZA, KIND.sand);
  }
  if (city) put(15, 'pave', 'paveDark');
  put(id === 'canyon' || id === 'snow' ? KIND.rock : KIND.grass, 'mid');
  put(KIND.rock, 'rock', 'rockDark', 'high');
  put(id === 'canyon' ? KIND.rock : KIND.snow, 'snow');
  if (id === 'canyon') for (const h of [0xb9532f, 0xd97a48, 0xc4603a, 0xe89a62, 0xa8492b, 0xd06c40]) kinds.set(h, KIND.rock);
}

const colCache = new Map();
function rgb(hex) {
  let c = colCache.get(hex);
  if (!c) colCache.set(hex, (c = new THREE.Color(hex)));
  return c;
}

// Копит цветные треугольники и отдаёт одну сетку.
// Порядок вершин — против часовой стрелки, если смотреть снаружи.
export class Builder {
  constructor() {
    this.p = [];
    this.c = [];
    this.k = [];
    this.f = null; // фасады: место в сетке окон
  }
  // стена с окнами: u — в окнах, v — в этажах; kind — рисунок фасада (nature.js)
  facade(a, q, lo, hi, hex, kind, u0, u1, v0, v1) {
    const n = this.p.length / 3;
    this.quad([a[0], lo, a[1]], [q[0], lo, q[1]], [q[0], hi, q[1]], [a[0], hi, a[1]], hex);
    this.f ??= [];
    this.f.push([n, [u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1]]);
    for (let i = n; i < n + 6; i++) this.k[i] = kind;
  }
  // плоская грань с рисунком в метрах: a → b — нижний край, рисунок растёт от него вверх по скату. pts — 3 или 4 точки
  sheet(pts, hex, kind, k = 1) {
    const [a, b] = pts, u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...u) || 1, n = this.p.length / 3, uv = pts.map((p) => { const d = [p[0] - a[0], p[1] - a[1], p[2] - a[2]], x = (d[0] * u[0] + d[1] * u[1] + d[2] * u[2]) / L; return [x, Math.sqrt(Math.max(0, d[0] ** 2 + d[1] ** 2 + d[2] ** 2 - x * x))]; }), idx = pts.length > 3 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2];
    for (let i = 0; i < idx.length; i += 3) this.tri(pts[idx[i]], pts[idx[i + 1]], pts[idx[i + 2]], hex, k);
    (this.f ??= []).push([n, idx.flatMap((i) => uv[i])]);
    for (let i = n; i < n + idx.length; i++) this.k[i] = kind;
  }
  tri(a, b, c, hex, k = 1) {
    const q = rgb(hex);
    this.p.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
    for (let i = 0; i < 3; i++) this.c.push(q.r * k, q.g * k, q.b * k);
    const s = kinds.get(hex) || 0;
    this.k.push(s, s, s);
  }
  quad(a, b, c, d, hex, k = 1) {
    this.tri(a, b, c, hex, k);
    this.tri(a, c, d, hex, k);
  }
  // природа — гладкая: у общих точек травы, скал и снега усредняем наклон и цвет; дома и дорога остаются чёткими
  soften(g) {
    const P = g.attributes.position.array, N = g.attributes.normal.array, C = g.attributes.color.array, K = this.k, n = K.length, near = new Map();
    const key = (i) => (Math.round(P[i * 3] * 6) + 60000) * 137438953472 + (Math.round(P[i * 3 + 2] * 6) + 60000) * 262144 + Math.round(P[i * 3 + 1] * 6) + 60000;
    const sum = [];
    for (let i = 0; i < n; i++) {
      if (K[i] < 2 || K[i] > 5) continue;
      const k = key(i), q = i * 3;
      let s = near.get(k);
      if (s === undefined) near.set(k, (s = sum.length / 7)), sum.push(0, 0, 0, 0, 0, 0, 0);
      const o = s * 7;
      for (let j = 0; j < 3; j++) (sum[o + j] += N[q + j]), (sum[o + 3 + j] += C[q + j]);
      sum[o + 6]++;
    }
    const nn = N.slice();
    for (let i = 0; i < n; i++) {
      if (K[i] < 2 || K[i] > 5) continue;
      const q = i * 3, o = near.get(key(i)) * 7, L = Math.hypot(sum[o], sum[o + 1], sum[o + 2]) || 1, x = sum[o] / L, y = sum[o + 1] / L, z = sum[o + 2] / L;
      if (x * N[q] + y * N[q + 1] + z * N[q + 2] > 0.45) (nn[q] = x), (nn[q + 1] = y), (nn[q + 2] = z);
      for (let j = 0; j < 3; j++) C[q + j] = C[q + j] * 0.25 + (sum[o + 3 + j] / sum[o + 6]) * 0.75;
    }
    N.set(nn);
  }
  // коробка в местной системе координат f(x, y, z) → мир; дно не рисуем
  box(f, x0, x1, y0, y1, z0, z1, hex, top = hex) {
    const a = f(x0, y0, z0), b = f(x1, y0, z0), c = f(x1, y0, z1), d = f(x0, y0, z1);
    const e = f(x0, y1, z0), g = f(x1, y1, z0), h = f(x1, y1, z1), i = f(x0, y1, z1);
    this.quad(d, c, h, i, hex);
    this.quad(b, a, e, g, hex);
    this.quad(c, b, g, h, hex);
    this.quad(a, d, i, e, hex);
    this.quad(i, h, g, e, top);
  }
  // фигура вращения: rings = [[радиус, высота], …] снизу вверх
  lathe(f, n, rings, hexOf, twist = 0) {
    const pt = (j, i) => {
      const [r, y] = rings[j], a = ((i + (j % 2) * twist) / n) * Math.PI * 2;
      return f(Math.cos(a) * r, y, Math.sin(a) * r);
    };
    for (let j = 0; j < rings.length - 1; j++)
      for (let i = 0; i < n; i++) {
        const a = pt(j, i), b = pt(j, i + 1), c = pt(j + 1, i + 1), d = pt(j + 1, i);
        const hex = typeof hexOf === 'function' ? hexOf(j, i) : hexOf;
        if (rings[j][0] > 0.001) this.tri(a, d, b, hex);
        if (rings[j + 1][0] > 0.001) this.tri(b, d, c, hex);
      }
  }
  mesh(mat) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.computeVertexNormals(); // вершины не общие — нормали плоские
    this.soften(g);
    g.setAttribute('aKind', new THREE.Uint8BufferAttribute(this.k, 1));
    if (this.f) {
      const F = new Float32Array((this.p.length / 3) * 2);
      for (const [n, v] of this.f) F.set(v, n * 2);
      g.setAttribute('aF', new THREE.BufferAttribute(F, 2));
    }
    g.computeBoundingSphere();
    const m = new THREE.Mesh(g, mat);
    m.matrixAutoUpdate = false;
    return m;
  }
}

const CHUNKS = 14; // участки дороги: то, что за камерой, не рисуется
const STEP = 2; // одна грань дороги на 2 точки трассы (3 м)

export class World {
  constructor(track, scene, sunDir) {
    this.track = track;
    this.sunDir = sunDir;
    this.canyon = track.id === 'canyon';
    this.home = track.id === 'day'; // долина с базаром и медресе; остальные карты — своя природа
    // большим картам — больше земли, горы и небо дальше
    const b = track.bounds, half = Math.max(b.maxX - b.minX, b.maxZ - b.minZ) / 2;
    this.big = Math.max(1, (half + 87) / 372);
    this.half = half;
    this.group = new THREE.Group(); // весь мир одним узлом: при смене карты убираем целиком
    setPalette(track.id);
    this.time = { value: 0 };
    this.leaves = Array.from({ length: CHUNKS }, () => new Leaves());
    this.rnd = seeded(20261218);
    this.mat = groundMaterial(sunDir);
    this.chunks = Array.from({ length: CHUNKS }, () => new Builder());
    this.shade = new Builder();
    this.groundY = Math.min(...track.pts.map((p) => p.y)) - 0.6;
    this.city = track.id === 'city';
    this.lake = this.city ? { ...track.map.sea, y: this.groundY - 1.2 } : !this.home ? (track.id === 'coast' ? { x: 0, z: -1130, r: 690, y: this.groundY - 1.2 } : { x: 1e5, z: 1e5, r: 1, y: this.groundY - 1.2 }) : { x: -72, z: 2, r: 92, y: this.groundY - 1.2 };
    this.taken = []; // занятые места: [x, z, радиус]

    this.road();
    this.rails();
    this.signs();
    this.ramps();
    this.pads();
    for (const t of track.tunnels) this.tunnel(t);
    this.start();
    this.lamps();
    this.skidArt();
    if (this.canyon) {
      this.cliffs();
      this.arches();
      this.desert();
    } else if (this.city) {
      buildCity(this);
      this.forest();
    } else if (!this.home) {
      this.hamlets();
      this.boulders();
      this.forest();
    } else {
      this.bazaar();
      this.village();
      this.madrasa();
      this.rocks();
      this.trees();
    }

    const near = [...this.chunks.map((b) => b.mesh(this.mat)), this.ground()];
    for (const m of near) m.receiveShadow = true;
    this.group.add(...near, this.mountains(), this.sky());
    this.meadow();
    if (this.lake.r > 1) this.group.add(this.water());
    if (this.city) this.group.add((this.wheel = new Wheel(this)).group);
    this.group.add((this.sky2 = this.balloons()));
    // «запечённые» тени деревьев и домов: лежат на дороге, в реальном времени не считаются
    const sh = this.shade.mesh(
      new THREE.MeshBasicMaterial({
        color: 0x14203c, transparent: true, opacity: 0.36, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
        // там, где тени перекрываются, темнее не становится
        stencilWrite: true, stencilFunc: THREE.EqualStencilFunc, stencilRef: 0, stencilZPass: THREE.IncrementStencilOp,
      })
    );
    sh.renderOrder = 1;
    this.group.add(sh);
    scene.add(this.group);
    this.chunks = this.shade = null;
  }
  // каждый кадр: волны и блики на воде, шары плавают в небе
  update(dt) {
    this.t = (this.t || 0) + dt;
    this.time.value = this.t;
    if (this.wheel) this.wheel.update(this.t);
    this.sky2.position.y = Math.sin(this.t * 0.35) * 5;
    this.sky2.updateMatrix();
  }
  // слабому устройству — без травы вдоль дороги
  setDetail(high) {
    this.turf.visible = high;
  }
  // трава и кустики на поле рядом с дорогой
  meadow() {
    const r = seeded(4242), { N } = this.track, id = this.track.id, turf = Array.from({ length: CHUNKS }, () => new Leaves());
    const many = Math.min(1.6, (id === 'canyon' ? 1300 : id === 'snow' ? 1100 : 5200) / (2 * N));
    for (let i = 0; i < N; i++)
      for (const s of [-1, 1])
        for (let q = many; q > 0; q--) {
          if (r() > q || this.track.under(i)) continue;
          const w = this.e(i, s), from = ROAD_HALF + CURB_W + 1.2;
          if (this.paved(i) && w < WALL + 5) continue;
          if (this.city && s > 0 && i > 40 && i < 434) continue; // на пляже трава не растёт
          const off = s * (from + r() ** 1.7 * Math.min(34, w + 9 - from)), p = this.v(i, off), a = Math.abs(off);
          if (a > w - 1.2 && a < w + 1.2) continue;
          if (this.track.ramps.some((t) => i > t.i - 14 && i < t.i + 14 && Math.abs(off - t.off) < t.w / 2 + 1.5) || this.track.pads.some((t) => i > t.i - 3 && i < t.i + 28 && Math.abs(off - t.off) < t.w)) continue;
          const y = p[1] - (a > w ? 0.5 + Math.max(0, (a - w - 4.5) / 7.5) * 5 : 0.06), h = 0.35 + r() * 0.55;
          turf[Math.floor((i / N) * CHUNKS)].add(id === 'canyon' || id === 'snow' || r() < 0.3 ? 'dry' : 'grass', p[0], y, p[2], h * 2.6, h, 2, r() * 3.14, 0.8 + r() * 0.35);
        }
    const mat = leafMaterial(PAL, id, this.time);
    this.turf = new THREE.Group();
    for (const t of turf) if (t.p.length) this.turf.add(t.mesh(mat));
    this.group.add(this.turf);
    for (const t of this.leaves) if (t.p.length) this.group.add(t.mesh(mat));
    this.leaves = null;
  }
  balloons() {
    const b = new Builder(), r = this.rnd, { cx, cz, N } = this.track, sets = [[0xe0262e, 0xf7f4ec], [0xffc61a, 0x2464e0], [0x12b5bd, 0xf7f4ec], [0xf08a1c, 0x7c2f7a], [0x2fa84f, 0xffc61a]];
    for (let k = 0; k < 7; k++) {
      const p = this.v(Math.floor((k / 7) * N), (r() > 0.5 ? 1 : -1) * (70 + r() * 90)), y = p[1] + 48 + r() * 55, R = 8 + r() * 5, [a, c] = sets[k % 5];
      const f = (x, h, z) => [p[0] + x, y + h, p[2] + z];
      b.lathe(f, 12, [[R * 0.22, -R * 1.25], [R * 0.6, -R * 0.75], [R * 0.95, -R * 0.1], [R, R * 0.35], [R * 0.78, R * 0.85], [R * 0.35, R * 1.12], [0, R * 1.18]], (j, i) => (i % 2 ? a : c));
      b.box(f, -1.1, 1.1, -R * 1.25 - 4.4, -R * 1.25 - 2.6, -1.1, 1.1, 0x8a5c30, 0x5d4030);
      for (const x of [-1, 1]) for (const z of [-1, 1]) b.box(f, x - 0.05, x + 0.05, -R * 1.25 - 2.6, -R * 1.25, z - 0.05, z + 0.05, 0x5d4030);
    }
    return b.mesh(this.mat);
  }
  // смена карты: убираем мир и освобождаем память видеокарты
  dispose() {
    this.group.removeFromParent();
    this.group.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.isInstancedMesh) o.dispose();
      if (o.material) o.material.dispose();
    });
  }

  // ---------- каньон: слоистые скалы стеной вдоль дороги ----------
  cliffs() {
    const { N, pts } = this.track, bands = [0xb9532f, 0xd97a48, 0xc4603a, 0xe89a62, 0xa8492b, 0xd06c40], S = 4;
    for (const sd of [-1, 1]) {
      // высота стены в каждой точке: шум, проходы между скалами, и не лезем на соседний участок дороги
      const H = [];
      for (let i = 0; i < N; i += S) {
        const p = this.v(i, sd * (this.e(i, sd) + 43));
        let near = 1e9;
        for (let j = 0; j < N; j += 4) if (Math.min(Math.abs(i - j), N - Math.abs(i - j)) > 45) near = Math.min(near, (pts[j].x - p[0]) ** 2 + (pts[j].z - p[2]) ** 2);
        const open = smoothstep(0.34, 0.5, noise(i * 0.021 + sd * 9, 3.3)), room = smoothstep(26, 44, Math.sqrt(near)), town = i < 40 || i > N - 40 ? 0 : 1;
        const inner = smoothstep(1 / 40, 1 / 70, Math.max(0, this.track.curv[i] * sd)); // внутри крутого поворота места нет
        const tun = this.track.under(i + 14) || this.track.under(i - 14) ? 0 : 1;
        H.push((14 + noise(i * 0.05, sd * 5) * 26) * open * room * town * inner * tun);
      }
      const n = H.length;
      const smooth = H.map((_, k) => (H[(k - 1 + n) % n] + H[k] * 2 + H[(k + 1) % n]) / 4);
      // профиль уступами: [доля высоты, отступ от дороги]
      const prof = [[0, 0], [0.3, 1.6], [0.34, 4.2], [0.66, 5.6], [0.7, 8.6], [1, 10], [1.02, 20], [0.4, 34], [-0.1, 40]];
      for (let k = 0; k < n; k++) {
        const i = k * S, j = i + S > N ? N : i + S, h0 = smooth[k], h1 = smooth[(k + 1) % n], b = this.chunk(i);
        if (h0 < 2.5 && h1 < 2.5) continue;
        const P = (q, a, h) => this.v(q, sd * (this.e(q, sd) + 4.5 + prof[a][1] + (hash2(q % N, a * 3 + sd) - 0.5) * 2.2), -1.5 + prof[a][0] * h);
        for (let a = 0; a < prof.length - 1; a++) {
          const A = P(i, a, h0), B = P(j, a, h1), C = P(j, a + 1, h1), D = P(i, a + 1, h0), flat = a === 1 || a === 3 || a > 4;
          const hex = flat ? PAL.grass : bands[(a + Math.floor(h0 / 7)) % bands.length], m = 0.92 + hash2(k, a) * 0.16;
          if (sd > 0) b.quad(A, B, C, D, hex, m);
          else b.quad(A, D, C, B, hex, m);
        }
        const c = P(i, 2, h0);
        this.taken.push([c[0], c[2], 13]);
      }
    }
  }
  // каменные арки над дорогой
  arches() {
    for (const i of [120, 640, 1090]) {
      const f = this.frame(i, 0.0001), b = this.chunk(i), n = 12, R = WALL + 5;
      const ring = (k, r, x) => {
        const a = (k / n) * Math.PI, w = 0.9 + hash2(k, i) * 0.25;
        return f(x * w, Math.sin(a) * (r - 4) * 0.92 - 1, Math.cos(a) * r);
      };
      for (let k = 0; k < n; k++) {
        const hex = k % 2 ? PAL.rock : 0xd97a48, r1 = R + 5 + hash2(k, i) * 1.5, r2 = R + 5 + hash2(k + 1, i) * 1.5, w = 3.4;
        b.quad(ring(k, R, -w), ring(k + 1, R, -w), ring(k + 1, r2, -w), ring(k, r1, -w), hex);
        b.quad(ring(k, r1, w), ring(k + 1, r2, w), ring(k + 1, R, w), ring(k, R, w), hex);
        b.quad(ring(k, r1, -w), ring(k + 1, r2, -w), ring(k + 1, r2, w), ring(k, r1, w), PAL.grass);
        b.quad(ring(k, R, w), ring(k + 1, R, w), ring(k + 1, R, -w), ring(k, R, -w), PAL.rockDark);
      }
      for (const s of [-1, 1]) {
        const c = f(0, 0, s * (R + 2));
        this.taken.push([c[0], c[2], 7]);
      }
    }
  }
  // кактусы, сухие кусты, камни и столовые горы вдали
  desert() {
    const r = this.rnd, { N, cx, cz } = this.track;
    for (let i = 0; i < N; i += 4)
      for (const s of [-1, 1]) {
        if (r() > 0.6) continue;
        const off = s * (this.e(i, s) + 3 + r() * r() * 60), [x, , z] = this.v(i, off), kind = r();
        if (!this.free(x, z, 1, 1)) continue;
        this.taken.push([x, z, 1.2]);
        const y = this.height(x, z), b = this.chunk(i), q = r() * 6.28, cq = Math.cos(q), sq = Math.sin(q);
        const f = (a, h, e) => [x + a * cq - e * sq, y + h, z + a * sq + e * cq];
        if (kind < 0.45) {
          // кактус: ствол и две руки
          const h = 2.6 + r() * 3, g = 0x3f8a4c, d = 0x347641, col = (j, k) => (k % 2 ? g : d);
          b.lathe(f, 6, [[0.42, -0.5], [0.46, h * 0.8], [0.3, h * 0.96], [0, h]], col);
          for (const e of [-1, 1]) {
            if (r() > 0.75) continue;
            const hh = h * (0.35 + r() * 0.2), up = h * (0.25 + r() * 0.15);
            b.box((u, v, w) => f(u, v, w), Math.min(0, e * 1.15), Math.max(0, e * 1.15), hh - 0.22, hh + 0.22, -0.22, 0.22, g);
            b.lathe((u, v, w) => f(u + e * 1.05, v, w), 6, [[0.27, hh - 0.2], [0.29, hh + up], [0, hh + up + 0.3]], col);
          }
          this.shadowTree(x, z, 0.5, h);
        } else if (kind < 0.75) {
          const s2 = 0.5 + r() * 0.8;
          b.lathe(f, 6, [[s2 * 0.7, -0.3], [s2 * 1.1, s2 * 0.5], [0, s2]], (j, k) => (k % 2 ? PAL.bush : 0xa88a48), 0.5);
        } else {
          const R = 0.8 + r() * 2.4;
          b.lathe(f, 6, [[R, -0.6], [R * 0.9, R * 0.5], [R * 0.4, R * 1.05], [0, R * 1.1]], (j, k) => ((j + k) % 2 ? PAL.rock : PAL.rockDark), 0.5);
        }
      }
    // столовые горы
    const b = this.chunk(0), bands = [PAL.rockDark, 0xd06c40, PAL.rock, 0xe89a62, 0xb9532f];
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * 6.283 + r() * 0.3, d = 420 + r() * 260, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d, R = 34 + r() * 46, H = 60 + r() * 80, y = this.groundY + 8;
      const g = (u, h, e) => {
        const m = 0.85 + noise(u * 0.06 + k, e * 0.06) * 0.35;
        return [x + u * m, y + h, z + e * m];
      };
      b.lathe(g, 9, [[R * 1.7, -30], [R * 1.25, H * 0.3], [R, H * 0.36], [R * 0.96, H * 0.6], [R * 0.9, H * 0.64], [R * 0.86, H], [0, H * 1.01]], (j, q) => (j > 4 ? PAL.grass : bands[(j + (q % 2)) % 5]));
    }
  }

  newBuilder() {
    return new Builder();
  }
  chunk(i) {
    const N = this.track.N;
    return this.chunks[Math.floor(((((i % N) + N) % N) / N) * CHUNKS)];
  }
  // где отбойник: sd — сторона дороги
  e(i, sd) {
    const N = this.track.N;
    return this.track.edgeAt(((Math.round(i) % N) + N) % N, sd);
  }
  v(i, off, dy = 0) {
    const N = this.track.N, k = ((i % N) + N) % N, p = this.track.pts[k], s = this.track.side[k];
    return [p.x + s.x * off, p.y + dy, p.z + s.z * off];
  }
  // местная система координат у дороги: x — вдоль дороги, z — лицом к ней, y — вверх
  frame(i, off, dy = 0, turn = 0) {
    const N = this.track.N, k = ((i % N) + N) % N;
    const o = this.v(k, off, dy), s = this.track.side[k], sg = -Math.sign(off) || 1;
    const c = Math.cos(turn), n = Math.sin(turn), ax = s.x * sg, az = s.z * sg;
    const zx = ax * c + az * n, zz = az * c - ax * n;
    return (x, y, z) => [o[0] + zz * x + zx * z, o[1] + y, o[2] - zx * x + zz * z];
  }
  free(x, z, r, pad = 3) {
    const near = this.track.nearestGlobal(x, z);
    const pr = this.track.project(x, z, near.best);
    if (Math.sqrt(near.bd) < this.e(pr.i, pr.off) + pad + r) return false;
    for (const T of this.track.tunnels) if (near.best > T.in - 10 && near.best < T.out + 10 && near.bd < (WALL + 47) ** 2) return false; // над тоннелем — холм
    return this.taken.every(([a, b, q]) => (a - x) ** 2 + (b - z) ** 2 > (q + r) ** 2);
  }
  // город и крутые повороты: вместо травы у дороги — широкий асфальт и светлый тротуар
  paved(i) {
    const t = this.track, N = t.N, k = ((i % N) + N) % N;
    if (t.map.streets && (t.onBridge(k, 14) || t.map.streets.some(([a, b]) => k > a && k < b))) return true;
    if (k > N - 34 || k < (this.home ? 196 : 40)) return true;
    for (let d = -24; d <= 24; d += 8) if (t.corner[(k + d + N) % N] > 0.3) return true;
    return false;
  }
  curb(i) {
    const N = this.track.N;
    return this.track.isCurb(((i % N) + N) % N);
  }

  // ---------- дорога: разметка, поребрики и обочина — грани одной ленты, без наложений ----------
  road() {
    const { N } = this.track, E = ROAD_HALF, K = ROAD_HALF + CURB_W;
    // границы полос поперёк дороги
    const S = K + 2.6, L = E / 2, mid = [-K, -E, -E + 0.35, -E + 0.7, -L - 0.25, -L, -0.42, -0.16, 0.16, 0.42, L, L + 0.25, E - 0.7, E - 0.35, E, K];
    // от обочины до забора — поле; дальше склон. Считается от того, где в этой точке стоит отбойник
    const field = (i, sd) => {
      const w = this.e(i, sd);
      return [S, S + (w - S) * 0.33, S + (w - S) * 0.67, w + 0.6, w + 4.5, w + 12].map((o) => o * sd);
    };
    const line = (i) => [...field(i, -1).reverse(), ...mid, ...field(i, 1)];
    const deep = [-5.5, -0.5, -0.3, -0.02, -0.02, -0.02], F = deep.length, C = F * 2 + mid.length;
    const dy = (c, i) => {
      if (c < F) return deep[c];
      if (c >= C - F) return deep[C - 1 - c];
      if (c === F || c === C - F - 1) return this.curb(i) ? 0.1 : -0.02; // поребрик чуть приподнят наружу
      return 0;
    };
    const paint = (o, seg, i, c) => {
      const a = Math.abs(o), out = Math.min(c, C - 2 - c); // 0 — дальний склон, 1 — за забором, 2…4 — поле, 5 — обочина
      if (out < 2) return [this.city && o > 0 && i > 46 && i < 428 ? PAL.sand : out ? PAL.grass : PAL.grassDark, 0.94 + hash2(seg, Math.sign(o) * 3) * 0.12];
      if (out < F) {
        const under = this.track.under(i), tight = this.e(i, o) < WALL + 5;
        if (under || (tight && this.paved(i))) return out === 5 ? [PAL.apron, 1] : [seg % 2 ? PAL.pave : PAL.paveDark, 1];
        if (this.city && o > 0 && i > 46 && i < 428) return out === 5 ? [PAL.apron, 1] : out === 4 ? [seg % 2 ? PAL.pave : PAL.paveDark, 1] : [PAL.sand, 1]; // набережная и пляж
        if (out === 5) return [PAL.verge, 0.95 + hash2(seg, Math.sign(o)) * 0.1];
        // поле пятнами: трава, сухая трава, тропинки
        const n = noise(i * 0.045 + o * 0.03, o * 0.06 + 5);
        return [n > 0.64 ? PAL.grassDry : n > 0.36 || this.track.id === 'coast' ? PAL.grass : PAL.verge, 0.93 + hash2(seg, c) * 0.1];
      }
      if (a > E) return this.curb(i) ? [seg % 2 ? PAL.red : PAL.white, 1] : [PAL.shoulder, 1];
      if (a > E - 0.7 && a < E - 0.35) return [PAL.line, 1];
      if (a > L && a < L + 0.25) return [seg % 4 < 2 ? PAL.line : PAL.road, 1];
      if (a > 0.16 && a < 0.42) return [PAL.center, 1];
      return [a > 1 && a < L - 0.1 ? PAL.road : PAL.roadDark, 1];
    };
    const M = Math.floor(N / STEP);
    for (let s = 0; s < M; s++) {
      const i0 = s * STEP, i1 = s === M - 1 ? N : i0 + STEP, b = this.chunk(i0), under = this.track.under(i0);
      const p0 = line(i0), p1 = line(i1 % N);
      for (let c = 0; c < C - 1; c++) {
        const [hex, k0] = paint((p0[c] + p0[c + 1]) / 2, s, i0, c);
        if (under && (c < 3 || c > C - 5)) continue;
        if ((c < 2 || c > C - 4) && this.track.onBridge(i0) && this.track.onBridge(i1)) continue; // у моста нет насыпи
        const k = under ? k0 * (under.dark ? 0.24 : 0.5) : k0; // под землёй темнее
        b.quad(this.v(i0, p0[c], dy(c, i0)), this.v(i1, p1[c], dy(c, i1)), this.v(i1, p1[c + 1], dy(c + 1, i1)), this.v(i0, p0[c + 1], dy(c + 1, i0)), hex, k);
      }
    }
  }

  // ---------- отбойники: гнутый профиль и столбики ----------
  rails() {
    const { N } = this.track;
    const prof = [[0.14, 0.42], [-0.04, 0.6], [0.06, 0.72], [-0.04, 0.84], [0.14, 1.02]];
    for (const sd of [-1, 1]) {
      for (let i = 0; i < N; i += STEP) {
        const j = Math.min(N, i + STEP), b = this.chunk(i), o = sd * this.e(i, sd), o2 = sd * this.e(j % N, sd);
        // красно-белые секции в поворотах — издалека видно, куда уходит дорога
        const hex = this.curb(i) ? (Math.floor(i / (STEP * 2)) % 2 ? PAL.red : PAL.white) : PAL.rail;
        const face = (a0, h0, a1, h1, front, col, k) => {
          const A = this.v(i, o + sd * a0, h0), B = this.v(j, o2 + sd * a0, h0), C = this.v(j, o2 + sd * a1, h1), D = this.v(i, o + sd * a1, h1);
          if (sd > 0 === front) b.quad(A, B, C, D, col, k);
          else b.quad(A, D, C, B, col, k);
        };
        for (let k = 0; k < prof.length - 1; k++) face(...prof[k], ...prof[k + 1], true, hex, k % 2 ? 0.8 : 1);
        face(0.15, 0.4, 0.15, 1.03, false, PAL.railDark, 1);
        if (i % (STEP * 2) === 0) b.box(this.frame(i, o + sd * 0.25), -0.08, 0.08, -0.6, 0.95, -0.08, 0.08, PAL.railDark);
      }
    }
  }

  // ---------- трамплины: полосатый въезд, борта и стрелки ----------
  ramps() {
    for (const r of this.track.ramps) {
      const t = this.track, b = this.chunk(r.i), n = 8;
      const P = (s, x, h) => {
        const q = r.i + s / t.seg, i = Math.floor(q), u = q - i, A = this.v(i, r.off + x, h), B = this.v(i + 1, r.off + x, h);
        return A.map((a, k) => a + (B[k] - a) * u);
      };
      const H = (s) => 0.03 + r.h * (s / r.len) ** 1.25, w = r.w / 2;
      for (let k = 0; k < n; k++) {
        const s0 = (k / n) * r.len, s1 = ((k + 1) / n) * r.len, hex = k % 2 ? PAL.center : PAL.ink;
        b.quad(P(s0, -w, H(s0)), P(s1, -w, H(s1)), P(s1, w, H(s1)), P(s0, w, H(s0)), k === n - 1 ? PAL.red : hex);
        b.quad(P(s0, w, -0.1), P(s0, w, H(s0)), P(s1, w, H(s1)), P(s1, w, -0.1), PAL.red, 0.9);
        b.quad(P(s0, -w, H(s0)), P(s0, -w, -0.1), P(s1, -w, -0.1), P(s1, -w, H(s1)), PAL.red, 0.9);
      }
      const e = r.len;
      b.quad(P(e, w, -0.1), P(e, w, H(e)), P(e, -w, H(e)), P(e, -w, -0.1), PAL.railDark);
      // белые стрелки перед въездом
      for (const s of [-20, -13, -6])
        for (const d of [-1, 1]) {
          const a = P(s, 0, 0.04), c = P(s + 1.6, 0, 0.04), q = P(s - 1.8, d * w * 0.6, 0.04), z = P(s - 0.2, d * w * 0.6, 0.04);
          if (d > 0) b.quad(a, c, z, q, PAL.white);
          else b.quad(q, z, c, a, PAL.white);
        }
    }
  }

  // ---------- подземный тоннель: портал, бетонный свод, светящиеся полосы и холм сверху ----------
  tunnel(T) {
    const { in: A, out: B } = T, dim = T.dark ? 0.34 : 1, W = WALL + 0.75, S = 3;
    // свод изнутри: [смещение, высота]
    const arch = [[W, -0.6], [W, 4.2], [W * 0.86, 6.4], [W * 0.55, 7.8], [0, 8.4], [-W * 0.55, 7.8], [-W * 0.86, 6.4], [-W, 4.2], [-W, -0.6]];
    // холм снаружи: от земли у дороги до вершины над сводом
    const hill = [[WALL + 43, -9], [WALL + 25, 0.5], [WALL + 12, 6.5], [WALL, 10.6], [0, 11.8], [-WALL, 10.6], [-WALL - 12, 6.5], [-WALL - 25, 0.5], [-WALL - 43, -9]];
    const strip = (b, i, j, prof, k, hex, m, inside) => {
      const [o0, h0] = prof[k], [o1, h1] = prof[k + 1];
      const a = this.v(i, o0, h0), c = this.v(j, o0, h0), d = this.v(j, o1, h1), e = this.v(i, o1, h1);
      if (inside) b.quad(a, c, d, e, hex, m);
      else b.quad(a, e, d, c, hex, m);
    };
    for (let i = A; i < B; i += S) {
      const j = Math.min(B, i + S), b = this.chunk(i), seg = (i - A) / S;
      for (let k = 0; k < arch.length - 1; k++) strip(b, i, j, arch, k, seg % 4 === 0 ? 0x8d949f : 0x5d6675, (k > 1 && k < 6 ? 0.75 : 0.9) * dim, true);
      for (const s of [-1, 1]) {
        // неоновые полосы на стенах и лампы на потолке
        const glow = s > 0 ? 0xffc61a : 0x27d3ff;
        const p = [[s * (W - 0.08), 1.5], [s * (W - 0.08), 1.8]];
        if (s < 0) p.reverse();
        strip(b, i, j, p, 0, glow, 2.2, true);
        if (!T.dark && seg % 2 === 0) {
          const q = [[s * 4.2 + 0.5, 7.85], [s * 4.2 - 0.5, 7.85]];
          strip(b, i, j, q, 0, PAL.white, 2.4, true);
        }
      }
      for (let k = 0; k < hill.length - 1; k++) strip(b, i, j, hill, k, PAL.grass, 0.93 + hash2(seg, k) * 0.09, false);
    }
    if (T.split) this.divider(T);
    // торцы: стена портала вокруг свода и склон холма до земли
    for (const [i, face] of [[A, false], [B, true]]) {
      const b = this.chunk(i === A ? A : B - 1);
      const lift = (o) => {
        // верх стены — линия холма над этим местом
        for (let k = 0; k < hill.length - 1; k++) if (o <= hill[k][0] && o >= hill[k + 1][0]) return hill[k + 1][1] + ((hill[k][1] - hill[k + 1][1]) * (o - hill[k + 1][0])) / (hill[k][0] - hill[k + 1][0]);
        return -9;
      };
      const wall = (o0, l0, o1, l1, hex) => {
        const q = [this.v(i, o0, l0), this.v(i, o0, lift(o0) + 0.5), this.v(i, o1, lift(o1) + 0.5), this.v(i, o1, l1)];
        if (!face) q.reverse();
        b.quad(...q, hex);
      };
      for (let k = 0; k < arch.length - 1; k++) if (arch[k][0] !== arch[k + 1][0]) wall(arch[k][0], arch[k][1], arch[k + 1][0], arch[k + 1][1], 0xb9aa95);
      for (const s of [-1, 1]) {
        const e = [W, WALL + 6, WALL + 12, WALL + 25, WALL + 43].map((x) => x * s);
        for (let k = 0; k < e.length - 1; k++) {
          const [x, y] = s > 0 ? [e[k + 1], e[k]] : [e[k], e[k + 1]];
          wall(x, -14, y, -14, k ? PAL.rock : 0xb9aa95);
        }
        // красно-белая рамка у въезда
        for (let k = 0; k < 6; k++) {
          const y0 = -0.4 + k * 0.8, q = [this.v(i, s * (W - 0.02), y0), this.v(i, s * (W - 0.02), y0 + 0.8), this.v(i, s * (W + 0.7), y0 + 0.8), this.v(i, s * (W + 0.7), y0)];
          const t = this.track.tan[i], d = face ? 0.06 : -0.06;
          for (const p of q) (p[0] += t.x * d), (p[2] += t.z * d);
          if ((s > 0) === face) q.reverse();
          b.quad(...q, k % 2 ? PAL.white : PAL.red);
        }
      }
    }
  }

  // стена посередине чёрного хода: два прохода, слева и справа, со светящимися полосами
  divider(T) {
    const S = 2, H = 7.9;
    for (let i = T.in + 10; i < T.out - 10; i += S) {
      const j = Math.min(T.out - 10, i + S), b = this.chunk(i), w0 = Math.max(0.05, this.track.splitAt(i)), w1 = Math.max(0.05, this.track.splitAt(j)), k = (i - T.in - 10) / S;
      for (const s of [-1, 1]) {
        const face = (y0, y1, hex, m, e = 0) => {
          const q = [this.v(i, s * (w0 + e), y0), this.v(j, s * (w1 + e), y0), this.v(j, s * (w1 + e), y1), this.v(i, s * (w0 + e), y1)];
          if (s > 0) q.reverse();
          b.quad(...q, hex, m);
        };
        const nose = k < 5 || j > T.out - 20;
        face(-0.2, H, nose ? (k % 2 ? PAL.center : PAL.ink) : 0x5d6675, nose ? 1.6 : 0.3);
        face(1.3, 1.6, s > 0 ? 0xff4fa0 : 0x55f08a, 2.2, 0.04);
      }
    }
  }

  // ---------- полосы нитро: светящиеся шевроны на асфальте ----------
  pads() {
    for (const r of this.track.pads) {
      const t = this.track, w = r.w / 2;
      const P = (s, x) => {
        const q = r.i + s / t.seg, i = Math.floor(q), u = q - i, A = this.v(i, r.off + x, 0.04), B = this.v(i + 1, r.off + x, 0.04);
        return A.map((a, k) => a + (B[k] - a) * u);
      };
      for (let s = 0; s + 3 <= r.len; s += 3) {
        const b = this.chunk(r.i + Math.floor(s / t.seg));
        b.quad(P(s, 0), P(s + 1.5, 0), P(s, w), P(s - 1.5, w), 0x27d3ff, 1.7);
        b.quad(P(s - 1.5, -w), P(s, -w), P(s + 1.5, 0), P(s, 0), 0x27d3ff, 1.7);
      }
    }
  }

  // ---------- природа больших карт ----------
  // домики группами у прямых участков
  hamlets() {
    const r = this.rnd, { N, corner } = this.track, walls = [PAL.wallA, PAL.wallB, PAL.wallC, PAL.wallD];
    for (let i = 50, n = 0; i < N - 60; i += 13 + Math.floor(r() * 5)) {
      if (noise(i * 0.008, 7) < 0.55 || corner[i] > 0.4) continue;
      const sd = n++ % 2 ? 1 : -1;
      this.house(i, sd * (this.e(i, sd) + 13 + r() * 9), 8 + r() * 4, 7 + r() * 2, r() > 0.5 ? 2 : 1, walls[n % 4], { gable: r() > 0.2, turn: (r() - 0.5) * 0.4 });
    }
  }
  boulders() {
    const r = this.rnd, rocky = this.track.id === 'peak' ? 0.75 : 0.35;
    for (let i = 0; i < this.track.N; i += 7)
      for (const s of [-1, 1]) {
        if (r() > rocky) continue;
        const R = (this.track.id === 'peak' ? 2.5 : 1.4) + r() * r() * 7, p = this.v(i, s * (this.e(i, s) + 5 + R + r() * 16)), x = p[0], z = p[2];
        if (!this.free(x, z, R * 1.15, 1.5) || Math.hypot(x - this.lake.x, z - this.lake.z) < this.lake.r + 6) continue;
        this.taken.push([x, z, R * 0.8]);
        const y = this.height(x, z) - R * 0.2, q = r() * 9, h = R * (0.9 + r() * 1.1);
        const g = (a, hh, e) => {
          const k = 0.82 + noise(a * 0.9 + q, e * 0.9 + hh) * 0.4;
          return [x + a * k, y + hh, z + e * k];
        };
        this.chunk(i).lathe(g, 7, [[R, -3], [R * 0.95, h * 0.35], [R * 0.7, h * 0.75], [R * 0.3, h], [0, h * 1.02]], (j, k) => (j > 1 ? PAL.grass : (j + k) % 2 ? PAL.rock : PAL.rockDark), 0.5);
      }
  }
  forest() {
    const r = this.rnd, id = this.track.id, N = this.track.N;
    const kind = { city: () => (r() < 0.5 ? 'palm' : r() < 0.75 ? 'round' : 'bush'), snow: () => (r() < 0.86 ? 'pine' : 'bush'), drift: () => (r() < 0.45 ? 'round' : r() < 0.6 ? 'poplar' : r() < 0.5 ? 'pine' : 'bush'), peak: () => (r() < 0.8 ? 'pine' : 'bush'), coast: () => (r() < 0.62 ? 'palm' : r() < 0.4 ? 'round' : 'bush') }[id];
    // деревья рощами: где-то густой лес, где-то открытый вид
    for (let i = 0; i < N; i += 2)
      for (const s of [-1, 1]) {
        const grove = smoothstep(0.32, 0.62, noise(i * 0.016 + s * 7, 2.5));
        if (r() > (id === 'coast' || id === 'city' ? 0.12 + grove * 0.5 : 0.2 + grove * 0.75)) continue;
        this.tree(i, s * (this.e(i, s) + 3.6 + r() * r() * 74), kind(), 6 + r() * 7);
      }
  }

  // ---------- большие щиты со стрелками перед крутыми поворотами ----------
  signs() {
    const t = this.track;
    for (const [a, n] of t.ranges((i) => t.corner[i] > 0.3)) {
      let m = 0;
      for (let i = a; i < a + n; i++) if (Math.abs(t.curv[i]) > Math.abs(m)) m = t.curv[i];
      const left = m > 0, out = left ? -1 : 1;
      for (let k = 0; k < 5; k++) this.arrow(a - 2 + k * 8, out * (this.e(a - 2 + k * 8, out) + 2.6), left);
      for (const sd of [-1, 1]) this.arrow(a - 34, sd * (this.e(a - 34, sd) + 2.2), left); // заранее, с обеих сторон
      // жёлто-белые бочки за отбойником на входе в поворот
      for (let k = 0; k < 4; k++) {
        const f = this.frame(a - 14 + k * 2, out * (this.e(a - 14 + k * 2, out) + 1.1), -0.3);
        this.chunk(a).lathe(f, 8, [[0.55, 0], [0.6, 0.45], [0.6, 0.85], [0.55, 1.3], [0, 1.32]], (j) => (j === 1 ? PAL.white : PAL.center));
      }
    }
  }
  arrow(i, off, left) {
    const N = this.track.N, k = ((i % N) + N) % N, t = this.track.tan[k], s = this.track.side[k];
    const o = this.v(k, off, -0.3), b = this.chunk(i);
    // щит смотрит навстречу машине и чуть к дороге; x — вправо для водителя
    let nx = -t.x - s.x * Math.sign(off) * 0.35, nz = -t.z - s.z * Math.sign(off) * 0.35;
    const L = Math.hypot(nx, nz);
    nx /= L;
    nz /= L;
    const f = (x, y, z) => [o[0] + nz * x + nx * z, o[1] + y, o[2] - nx * x + nz * z];
    const W = 2.1, y0 = 1.7, y1 = 5;
    this.taken.push([o[0], o[2], 2.2]);
    for (const x of [-W * 0.72, W * 0.72]) b.box(f, x - 0.11, x + 0.11, -0.8, y1 - 0.2, -0.32, -0.12, PAL.railDark);
    b.box(f, -W, W, y0, y1, -0.1, 0.06, 0x9aa4ad);
    b.quad(f(-W + 0.1, y0 + 0.1, 0.09), f(W - 0.1, y0 + 0.1, 0.09), f(W - 0.1, y1 - 0.1, 0.09), f(-W + 0.1, y1 - 0.1, 0.09), PAL.white, 2);
    // изогнутая стрелка: ножка, дуга, наконечник
    const q = left ? -1 : 1, cy = y0 + 0.45;
    const P = (x, y) => f(x * q, cy + y, 0.14);
    const T = (a, c, d, e) => (q > 0 ? b.quad(a, c, d, e, PAL.red, 1.4) : b.quad(e, d, c, a, PAL.red, 1.4));
    T(P(-1.4, 0), P(-0.75, 0), P(-0.75, 0.7), P(-1.4, 0.7));
    const cx = 0.05, yy = 0.7, ro = 1.45, ri = 0.8;
    for (let e = 0; e < 4; e++) {
      const a0 = Math.PI - (e * Math.PI) / 8, a1 = Math.PI - ((e + 1) * Math.PI) / 8;
      const c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
      T(P(cx + ro * c0, yy + ro * s0), P(cx + ri * c0, yy + ri * s0), P(cx + ri * c1, yy + ri * s1), P(cx + ro * c1, yy + ro * s1));
    }
    T(P(cx, yy + ri), P(cx + 0.45, yy + ri), P(cx + 0.45, yy + ro), P(cx, yy + ro));
    const h0 = P(cx + 0.45, yy + ri - 0.4), h1 = P(cx + 1.4, yy + (ri + ro) / 2), h2 = P(cx + 0.45, yy + ro + 0.4);
    if (q > 0) b.tri(h0, h1, h2, PAL.red, 1.4);
    else b.tri(h2, h1, h0, PAL.red, 1.4);
    const R = (x, h) => this.drop(o[0] + nz * x, o[2] - nx * x, h);
    this.shadowPoly([R(-W, y0), R(W, y0), R(W, y1), R(-W, y1)]);
  }

  // ---------- фонари вдоль дороги ----------
  lamps() {
    const H = 8.4;
    for (let i = 8, k = 0; i < this.track.N - 6; i += 22, k++) {
      if (this.track.under(i)) continue;
      const sd = k % 2 ? 1 : -1;
      if (this.e(i, sd) > WALL + 7) continue; // на просторе фонари у забора дорогу не освещают
      const b = this.chunk(i), f = this.frame(i, sd * (this.e(i, sd) + 0.9), -0.3), c = f(0, 0, 0);
      this.taken.push([c[0], c[2], 0.5]);
      b.lathe(f, 5, [[0.16, -0.6], [0.09, H]], PAL.railDark);
      b.box(f, -0.07, 0.07, H - 0.12, H, 0, 2.6, PAL.railDark);
      b.box(f, -0.16, 0.16, H - 0.3, H - 0.1, 2, 3.1, PAL.white);
    }
  }
  // ---------- чёрные следы шин в поворотах и на старте: тем же слоем, что и тени ----------
  skidArt() {
    const t = this.track, r = this.rnd, N = t.N;
    const line = (i0, n, off) => {
      for (const w of [-0.82, 0.82])
        for (let k = 0; k < n; k += 2) {
          const a = i0 + k, b = i0 + k + 2, e = (q) => 0.14 * Math.min(1, q / 8, (n - q) / 8) + 0.02;
          const P = (i, o) => this.v(i, o, 0.05);
          const o0 = off(k / n) + w, o1 = off((k + 2) / n) + w;
          this.shadowPoly([P(a, o0 - e(k)), P(b, o1 - e(k + 2)), P(b, o1 + e(k + 2)), P(a, o0 + e(k))]);
        }
    };
    for (const [a, n] of t.ranges((i) => t.corner[i] > 0.3)) {
      let m = 0;
      for (let i = a; i < a + n; i++) if (Math.abs(t.curv[i]) > Math.abs(m)) m = t.curv[i];
      const inn = Math.sign(m);
      for (let q = 0; q < 3; q++) {
        const o0 = -inn * (2 + r() * 4.5), o1 = inn * (1 + r() * 5), o2 = -inn * (1 + r() * 5), st = Math.floor(r() * 26);
        line(a - 22 + st, 44 + Math.floor(r() * 26), (u) => (u < 0.5 ? o0 + (o1 - o0) * smoothstep(0, 0.5, u) : o1 + (o2 - o1) * smoothstep(0.5, 1, u)));
      }
    }
    for (let q = 0; q < 6; q++) line(N - 34 + q * 6, 14 + Math.floor(r() * 10), () => (q % 2 ? 3.4 : -3.4));
  }

  // ---------- старт: клетка на асфальте и красная арка ----------
  start() {
    const b = this.chunk(0), n = 14, w = (ROAD_HALF * 2 - 1.4) / n, t = this.track.tan[0];
    const A = (q, off) => {
      const p = this.v(0, off, 0.03);
      return [p[0] + t.x * q * w, p[1], p[2] + t.z * q * w];
    };
    for (let r = 0; r < 3; r++)
      for (let c = 0; c < n; c++) {
        const o = -ROAD_HALF + 0.7 + c * w;
        b.quad(A(r, o), A(r + 1, o), A(r + 1, o + w), A(r, o + w), (r + c) % 2 ? PAL.ink : PAL.white);
      }
    const f = this.frame(1, 0.0001), H = 7.4, X = WALL + 1.4; // x вдоль дороги, z поперёк
    for (const s of [-1, 1]) {
      b.box(f, -0.9, 0.9, -0.5, H + 2, s * X - 0.7, s * X + 0.7, PAL.red);
      b.box(f, -1.2, 1.2, -0.5, 1.2, s * X - 1, s * X + 1, PAL.white);
    }
    b.box(f, -0.7, 0.7, H, H + 2, -X, X, PAL.red);
    for (const x of [-0.75, 0.75])
      for (let c = 0; c < 20; c++)
        for (let r = 0; r < 2; r++) {
          const z0 = -7 + c * 0.7, y = H + 0.3 + r * 0.7, hex = (c + r) % 2 ? PAL.ink : PAL.white;
          const q = [f(x, y, z0), f(x, y, z0 + 0.7), f(x, y + 0.7, z0 + 0.7), f(x, y + 0.7, z0)];
          if (x > 0) q.reverse();
          b.quad(...q, hex);
        }
    for (const s of [-1, 1]) this.flag(b, f, 0, H + 2, s * (X - 0.2), s > 0 ? PAL.center : PAL.dome);
    for (const s of [-9, -5, 5, 9]) this.flag(b, f, 0, H + 2, s, PAL.white);
    this.startPos = new THREE.Vector3(...this.v(0, 0));
  }
  flag(b, f, x, y, z, hex) {
    b.box(f, x - 0.06, x + 0.06, y, y + 2.6, z - 0.06, z + 0.06, PAL.railDark);
    const a = f(x, y + 2.6, z), c = f(x, y + 1.5, z), d = f(x - 0.4, y + 2.1, z + 1.9);
    b.tri(a, c, d, hex);
    b.tri(d, c, a, hex);
  }

  // дом: стены, окна, дверь, крыша. w — вдоль дороги, d — в глубину, fl — этажей
  house(i, off, w, d, fl, hex, o = {}) {
    const b = this.chunk(i), f = this.frame(i, off, -0.5, o.turn || 0), c = f(0, 0, 0);
    const fh = 3.1, H = fl * fh + 0.5, x = w / 2, z = d / 2;
    if (!this.free(c[0], c[2], Math.max(x, z) * 0.9, 1)) return;
    this.taken.push([c[0], c[2], Math.hypot(x, z) * 0.8]);
    b.box(f, -x, x, -4, H, -z, z, hex);
    b.box(f, -x - 0.08, x + 0.08, -4, 0.9, -z - 0.08, z + 0.08, 0xb9aa95);
    if (o.gable) {
      const e = 0.5, hh = H + d * 0.28, y = H - 0.05;
      const A = f(-x - e, y, z + e), B = f(x + e, y, z + e), C = f(x + e, y, -z - e), D = f(-x - e, y, -z - e), E = f(-x - e, hh, 0), F = f(x + e, hh, 0);
      b.quad(A, B, F, E, o.roof || PAL.roof);
      b.quad(C, D, E, F, o.roof || PAL.roof);
      b.tri(B, C, F, hex);
      b.tri(D, A, E, hex);
      b.quad(B, A, D, C, 0x8a6a50);
    } else b.box(f, -x - 0.35, x + 0.35, H, H + 0.45, -z - 0.35, z + 0.35, o.roof || PAL.frame, 0xcfc6b4);
    const win = (P, u, y, W, hh, col) => {
      const R = (g, e, q) => b.quad(P(u - W / 2 - g, y - g, e), P(u + W / 2 + g, y - g, e), P(u + W / 2 + g, y + hh + g, e), P(u - W / 2 - g, y + hh + g, e), q);
      R(0.16, 0.06, PAL.frame);
      R(0, 0.12, col);
    };
    const sides = [[(u, y, e) => f(u, y, z + e), w], [(u, y, e) => f(x + e, y, -u), d], [(u, y, e) => f(-x - e, y, u), d]];
    sides.forEach(([P, L], s) => {
      const n = Math.max(1, Math.floor(L / 3));
      for (let k = 0; k < n; k++)
        for (let r = 0; r < fl; r++) {
          const u = (k - (n - 1) / 2) * (L / n);
          if (s === 0 && r === 0 && k === n >> 1) win(P, u, 0.95, 1.4, 1.9, PAL.door);
          else win(P, u, 1.35 + r * fh, 1.2, 1.4, hash2(k + i, r) > 0.8 ? 0x8fd6e0 : PAL.window);
        }
    });
    this.shadowBox(f, x, z, H);
  }

  // торговый ряд: столбы, полосатый навес, ящики с фруктами
  stall(i, off, hex) {
    const b = this.chunk(i), f = this.frame(i, off, -0.4), c = f(0, 0, 0);
    if (!this.free(c[0], c[2], 1.2, 0.6)) return;
    this.taken.push([c[0], c[2], 2.6]);
    const x = 2.6, z = 1.6;
    for (const a of [-x, x]) for (const e of [-z, z]) b.box(f, a - 0.07, a + 0.07, -1, e > 0 ? 2.5 : 3.2, e - 0.07, e + 0.07, PAL.trunk);
    const n = 8, w = (x * 2 + 0.6) / n;
    for (let k = 0; k < n; k++) {
      const u = -x - 0.3 + k * w, q = k % 2 ? PAL.white : hex;
      const A = f(u, 2.45, z + 0.6), B = f(u + w, 2.45, z + 0.6), C = f(u + w, 3.3, -z - 0.2), D = f(u, 3.3, -z - 0.2);
      b.quad(A, B, C, D, q);
      b.quad(D, C, B, A, q, 0.6);
      b.quad(f(u, 2.1, z + 0.62), f(u + w, 2.1, z + 0.62), B, A, q);
    }
    b.box(f, -x, x, -1, 1, 0.3, z, 0xb98248, 0x8a5c30);
    const fruit = [0xf08a1c, PAL.red, 0xf4cf1f, 0x6bb52e, 0x7c2f7a];
    for (let k = 0; k < 5; k++) {
      const u = -x + 0.55 + k * 1.02;
      b.lathe((a, y, e) => f(u + a, 1 + y, 0.95 + e), 6, [[0.46, 0], [0.34, 0.25], [0, 0.42]], fruit[(k + i) % 5]);
    }
    this.shadowBox(f, x, z, 2.9);
  }

  // ---------- базар вдоль стартовой прямой ----------
  bazaar() {
    const walls = [PAL.wallA, PAL.wallB, PAL.wallC, PAL.wallD], aw = [PAL.red, PAL.dome, PAL.center, PAL.green], r = this.rnd;
    this.taken.push([...this.madrasaAt(), 27]); // место для портала держим свободным
    for (const sd of [-1, 1]) {
      const q = sd > 0 ? 1 : 0;
      for (let i = 14, k = 0; i < 190; i += 9, k++)
        this.house(i, sd * (WALL + 12), 11 + r() * 2, 9, 1 + Math.floor(r() * 3), walls[(k + q * 2) % 4], { gable: r() > 0.6, roof: r() > 0.5 ? PAL.roof : PAL.frame });
      for (let i = 20, j = 0; i < 180; i += 6, j++) if (j % 4 !== 3) this.stall(i, sd * (WALL + 3.2), aw[(j + q) % 4]);
    }
    // гирлянды флажков над дорогой
    const cols = [PAL.red, PAL.center, PAL.white, PAL.dome, PAL.green];
    for (const i of [34, 62, 90, 118, 146]) {
      const b = this.chunk(i), n = 22, X = WALL + 1, f = this.frame(i, 0.0001);
      for (const s of [-1, 1]) b.box(f, -0.12, 0.12, -0.8, 8, s * X - 0.12, s * X + 0.12, PAL.trunk);
      const at = (k) => {
        const u = (k / n) * 2 - 1;
        return [u * X, 6.3 + u * u * 1.6];
      };
      for (let k = 0; k < n; k++) {
        const [z0, y0] = at(k), [z1, y1] = at(k + 1);
        const A = f(0, y0, z0), B = f(0, y1, z1), C = f(0, (y0 + y1) / 2 - 1, (z0 + z1) / 2);
        b.tri(A, C, B, cols[k % 5]);
        b.tri(B, C, A, cols[k % 5]);
      }
    }
  }

  // ---------- кишлак у серии поворотов ----------
  village() {
    const walls = [PAL.wallC, PAL.wallA, PAL.wallD, PAL.wallB], r = this.rnd;
    for (const [a, e, st] of [[405, 490, 15], [520, 600, 16], [700, 800, 19], [980, 1060, 18]])
      for (let i = a, k = 0; i < e; i += st, k++)
        for (const sd of [-1, 1]) {
          if (r() > 0.78) continue;
          this.house(i + Math.floor(r() * 5), sd * (this.e(i, sd) + 11 + r() * 7), 8 + r() * 4, 7 + r() * 2, r() > 0.45 ? 2 : 1, walls[(k + (sd > 0 ? 1 : 0)) % 4], { gable: r() > 0.3, turn: (r() - 0.5) * 0.3 });
        }
  }

  // ---------- портал с бирюзовым куполом и минаретами на берегу озера ----------
  madrasaAt() {
    const p = this.v(150, -(WALL + 34));
    return [p[0], p[2]];
  }
  madrasa() {
    const b = this.chunk(150), f = this.frame(150, -(WALL + 34), -1.2);
    const wall = 0xf0d9a6, top = 0xd9c08c, deep = 0x12507e;
    b.box(f, -21, 21, -5, 9, -9, 7, wall, top);
    b.box(f, -21.3, 21.3, 8.6, 9.8, -9.3, 7.3, PAL.tile, top);
    b.box(f, -8, 8, -5, 18, -5, 8.5, wall, top);
    b.box(f, -8.3, 8.3, 17, 18.6, -5.3, 8.8, PAL.tile, top);
    // стрельчатая арка
    const arch = (cx, w, h, z, hex) => {
      const q = [[-w, 0], [w, 0], [w, h * 0.55], [w * 0.8, h * 0.76], [w * 0.4, h * 0.92], [0, h], [-w * 0.4, h * 0.92], [-w * 0.8, h * 0.76], [-w, h * 0.55]].map(([x, y]) => f(cx + x, y, z));
      for (let k = 1; k < q.length - 1; k++) b.tri(q[0], q[k], q[k + 1], hex);
    };
    b.quad(f(-6.8, 0, 8.6), f(6.8, 0, 8.6), f(6.8, 16, 8.6), f(-6.8, 16, 8.6), PAL.tile);
    arch(0, 5.6, 14.6, 8.72, PAL.center);
    arch(0, 5.1, 14, 8.84, deep);
    arch(0, 2, 5, 8.96, PAL.door);
    for (const x of [-17, -12.5, 12.5, 17]) {
      arch(x, 1.75, 6.8, 7.12, PAL.tile);
      arch(x, 1.4, 6.2, 7.24, deep);
    }
    const dome = (x, z, y, R) => {
      const g = (a, h, e) => f(x + a, y + h, z + e);
      b.lathe(g, 12, [[R * 0.92, -2], [R * 0.92, 1.4]], (j, k) => (k % 2 ? PAL.tile : wall));
      b.lathe(g, 12, [[R, 1.4], [R * 1.08, 3], [R * 0.98, R * 0.75 + 1], [R * 0.66, R * 1.1 + 1], [R * 0.25, R * 1.36 + 1], [0, R * 1.5 + 1]], (j, k) => (k % 2 ? PAL.dome : 0x1fb9c4));
      b.lathe(g, 4, [[0.16, R * 1.45 + 1], [0.05, R * 1.5 + 4]], PAL.center);
    };
    dome(0, -3, 19.5, 6.4);
    dome(-15, -1, 10.5, 3.6);
    dome(15, -1, 10.5, 3.6);
    for (const x of [-24, 24]) {
      const g = (a, h, e) => f(x + a, h, 4 + e);
      b.lathe(g, 8, [[2.1, -5], [1.7, 10], [1.5, 23]], (j, k) => ((j + k) % 2 ? wall : 0xe3c488));
      b.lathe(g, 8, [[1.5, 23], [2.2, 24], [2.2, 25], [1.4, 25.2], [1.4, 27.4]], (j) => (j < 3 ? PAL.tile : wall));
      b.lathe(g, 8, [[1.7, 27.4], [1.3, 29.2], [0, 31]], PAL.dome);
    }
  }

  // ---------- скалы у дороги ----------
  rocks() {
    const t = this.track, r = this.rnd;
    const put = (i, off, R) => {
      const p = this.v(i, off), x = p[0], z = p[2];
      if (!this.free(x, z, R * 1.15, 1.5)) return;
      this.taken.push([x, z, R * 0.8]);
      const y = p[1] - 1.5 - R * 0.15, q = r() * 9, h = R * (0.9 + r() * 0.9);
      const g = (a, hh, e) => {
        const k = 0.82 + noise(a * 0.9 + q, e * 0.9 + hh) * 0.4;
        return [x + a * k, y + hh, z + e * k];
      };
      this.chunk(i).lathe(g, 7, [[R, -3], [R * 0.95, h * 0.35], [R * 0.7, h * 0.75], [R * 0.3, h], [0, h * 1.02]], (j, k) => (j > 1 ? PAL.grass : (j + k) % 2 ? PAL.rock : PAL.rockDark), 0.5);
    };
    for (const [a, b] of [[215, 390], [600, 700], [820, 960], [1070, 1150]])
      for (let i = a; i < b; i += 5) if (r() > 0.25) put(i, this.e(i, 1) + 8 + r() * 5, 4 + r() * 5);
    for (let i = 0; i < t.N; i += 23) {
      const sd = r() > 0.5 ? 1 : -1;
      put(i, sd * (this.e(i, sd) + 8 + r() * 14), 1.6 + r() * 2);
    }
  }

  // ---------- деревья ----------
  trees() {
    const r = this.rnd;
    // аллеи тополей вдоль дороги
    for (const [a, b, sides] of [[195, 400, [-1]], [400, 490, [1, -1]], [560, 660, [1]], [700, 960, [-1, 1]], [1070, 1185, [1, -1]]])
      for (let i = a; i < b; i += 7) for (const s of sides) if (r() > 0.12) this.tree(i, s * (this.e(i, s) + 3.6 + r() * 1.2), 'poplar', 9 + r() * 5);
    for (let i = 0; i < this.track.N; i += 5)
      for (const s of [-1, 1]) {
        if (r() > 0.55) continue;
        const k = r();
        this.tree(i, s * (this.e(i, s) + 5 + r() * r() * 70), k < 0.35 ? 'pine' : k < 0.6 ? 'poplar' : k < 0.8 ? 'round' : 'bush', 5 + r() * 5);
      }
  }
  tree(i, off, kind, h) {
    const [x, , z] = this.v(i, off), r = this.rnd, L = this.lake;
    if (!this.free(x, z, kind === 'bush' ? 0.8 : 1.1, 1.2)) return;
    if (Math.hypot(x - L.x, z - L.z) < L.r + 14) return;
    this.taken.push([x, z, 1]);
    const y = this.height(x, z), q = r() * 6.28;
    const at = this.leaves[Math.floor(((((i % this.track.N) + this.track.N) % this.track.N) / this.track.N) * CHUNKS)], sh = 0.82 + r() * 0.3;
    if (kind === 'bush') {
      const s = 1.5 + r() * 1.8;
      at.add('bush', x, y - 0.2, z, s * 1.7, s * 1.15, 2, q, sh);
      return;
    }
    // высота и ширина дерева; картинка — из атласа nature.js
    const H = h * 1.25, [cell, k] = { poplar: ['poplar', 0.36], pine: ['pine', 0.56], palm: ['palm', 0.98], round: ['round', 0.8] }[kind];
    const sink = Math.sqrt(this.track.nearestGlobal(x, z).bd) > this.e(i, off) + 11 ? 1.3 : 0.3; // на склоне корни глубже — дерево не висит
    at.add(cell, x, y - sink, z, H * k * (0.9 + r() * 0.25), H + sink, 3, q, sh);
    const w = H * k * 0.34;
    h = H;
    this.shadowTree(x, z, w, h);
  }

  // ---------- запечённые тени ----------
  // точка на высоте h отбрасывает тень в сторону от солнца; результат кладём на дорогу или обочину
  drop(x, z, h) {
    const s = this.sunDir, k = h / s.y, px = x - s.x * k, pz = z - s.z * k;
    const pr = this.track.project(px, pz), a = Math.abs(pr.off);
    if (a > this.e(pr.i, pr.off) + 4) return null;
    return [px, pr.y + 0.07, pz];
  }
  shadowPoly(list) {
    if (list.some((p) => !p)) return; // тень не у дороги — её не видно
    const c = [0, 0, 0];
    for (const p of list) p.forEach((v, i) => (c[i] += v / list.length));
    for (let k = 0; k < list.length; k++) {
      const a = list[k], b = list[(k + 1) % list.length];
      const up = (a[2] - c[2]) * (b[0] - c[0]) - (a[0] - c[0]) * (b[2] - c[2]) > 0;
      if (up) this.shade.tri(c, a, b, 0xffffff);
      else this.shade.tri(c, b, a, 0xffffff);
    }
  }
  shadowTree(x, z, w, h) {
    const s = this.sunDir, L = Math.hypot(s.x, s.z), nx = (-s.z / L) * w, nz = (s.x / L) * w;
    // куски вдоль тени: длинная тень повторяет уклон дороги
    const prof = [[0.12, 0.45], [0.3, 1], [0.52, 1.02], [0.78, 0.7], [1, 0.05]];
    const pt = ([hh, k], q) => this.drop(x + nx * k * q, z + nz * k * q, h * hh);
    for (let k = 0; k < prof.length - 1; k++) this.shadowPoly([pt(prof[k], 1), pt(prof[k + 1], 1), pt(prof[k + 1], -1), pt(prof[k], -1)]);
  }
  shadowBox(f, x, z, H) {
    // тень от трёх стен, полосами по высоте
    for (const [a, b] of [[[-x, z], [x, z]], [[x, z], [x, -z]], [[-x, -z], [-x, z]]])
      for (let k = 0, K = Math.max(5, Math.ceil(H / 8)); k < K; k++)
        for (let m = 0; m < 3; m++) {
          const pt = (u, h) => {
            const p = f(a[0] + (b[0] - a[0]) * u, 0, a[1] + (b[1] - a[1]) * u);
            return this.drop(p[0], p[2], h);
          };
          const u0 = m / 3, u1 = (m + 1) / 3, h0 = (H * k) / K, h1 = (H * (k + 1)) / K;
          this.shadowPoly([pt(u0, h0), pt(u1, h0), pt(u1, h1), pt(u0, h1)]);
        }
  }

  // ---------- земля ----------
  inside(x, z) {
    const P = this.track.pts;
    let c = false;
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
      const a = P[i], b = P[j];
      if (a.z > z !== b.z > z && x < ((b.x - a.x) * (z - a.z)) / (b.z - a.z) + a.x) c = !c;
    }
    return c;
  }
  terrain(x, z) {
    const { best, bd } = this.track.nearestGlobal(x, z), d = Math.sqrt(bd), L = this.lake;
    let far = this.groundY + noise(x * 0.02, z * 0.02) * 5;
    if (!this.inside(x, z)) far += smoothstep(50, 330, d) * (46 + noise(x * 0.011 + 5, z * 0.011) * 60);
    const ld = Math.hypot(x - L.x, z - L.z) - (L.r + (noise(x * 0.03, z * 0.03) - 0.5) * 34);
    const sh = smoothstep(-6, 45, ld);
    far = far * sh + (L.y + 1.6) * (1 - sh) - (1 - smoothstep(-14, 8, ld)) * 6;
    // холмы и овраги помельче — чтобы склоны не были ровными
    far += (noise(x * 0.045 + 9, z * 0.045) - 0.5) * 9 * sh + (noise(x * 0.11, z * 0.11 + 4) - 0.5) * 3.4 * sh;
    const w = this.e(best, this.track.project(x, z, best).off), k = smoothstep(w + 14, w + 50, d);
    const B = this.track.map.bridge, br = B ? smoothstep(0, 16, best - B.a) * smoothstep(0, 16, B.b - best) : 0; // под мостом — вода
    const kk = k + (1 - k) * br;
    return (this.track.pts[best].y - 3.2) * (1 - kk) + far * kk;
  }
  // высота, на которой стоят деревья: лента обочины у дороги или рельеф
  height(x, z) {
    const pr = this.track.project(x, z), a = Math.abs(pr.off), w = this.e(pr.i, pr.off);
    const rib = a > w + 12 || this.track.onBridge(pr.i) ? -99 : pr.y - (a < w + 4.5 ? 0.45 : 0.5 + ((a - w - 4.5) / 7.5) * 5);
    return Math.max(rib, this.terrain(x, z) - 0.5);
  }
  ground() {
    const b = new Builder(), X = this.big > 1.05 ? 96 : 76, S = Math.max(864 / X, ((this.half + 200) * 2) / X), ox = this.track.cx - (X * S) / 2, oz = this.track.cz - (X * S) / 2, P = [], L = this.lake;
    for (let j = 0; j <= X; j++)
      for (let i = 0; i <= X; i++) {
        const x = ox + i * S + (hash2(i, j) - 0.5) * S * 0.5, z = oz + j * S + (hash2(j, i + 7) - 0.5) * S * 0.5;
        P.push([x, this.terrain(x, z), z]);
      }
    const face = (a, c, d) => {
      const y = (a[1] + c[1] + d[1]) / 3, x = (a[0] + c[0] + d[0]) / 3, z = (a[2] + c[2] + d[2]) / 3;
      const steep = Math.max(a[1], c[1], d[1]) - Math.min(a[1], c[1], d[1]), n = noise(x * 0.025 + 3, z * 0.025);
      let hex = n > 0.66 ? PAL.grassDry : n > 0.42 ? PAL.grass : PAL.grassDark;
      if (Math.hypot(x - L.x, z - L.z) < L.r + (this.city ? 95 : 40) && y < L.y + (this.city ? 5 : 2)) hex = PAL.sand;
      else if (this.city && !this.inside(x, z) && Math.hypot(x - L.x, z - L.z) < L.r + 190 && x < 260) hex = PAL.sand; // пляж
      else if (this.city && this.inside(x, z) && noise(x * 0.012 + 40, z * 0.012) > 0.34) hex = PLAZA; // дворы и площади между домами
      else if (steep > (S * 13) / 18) hex = noise(x * 0.012, z * 0.012 + 9) > 0.5 ? PAL.rock : PAL.rockDark;
      b.tri(a, c, d, hex);
    };
    for (let j = 0; j < X; j++)
      for (let i = 0; i < X; i++) {
        const o = j * (X + 1) + i, a = P[o], c = P[o + 1], d = P[o + X + 2], e = P[o + X + 1];
        if ((i + j) % 2) face(a, e, c), face(c, e, d);
        else face(a, e, d), face(a, d, c);
      }
    return b.mesh(this.mat);
  }
  water() {
    const b = new Builder(), L = this.lake, n = 26, rings = [0, 0.35, 0.62, 0.84, 1];
    const p = (j, i) => {
      const a = ((i % n) / n) * 6.2832 + (j % 2) * 0.12, r = rings[j] * (L.r + 26);
      return [L.x + Math.cos(a) * r, L.y, L.z + Math.sin(a) * r];
    };
    for (let j = 0; j < rings.length - 1; j++)
      for (let i = 0; i < n; i++) {
        const c = (k) => (hash2(i + k * 31, j) > 0.5 ? PAL.water : j < 2 ? PAL.waterDeep : 0x2bd2cf);
        b.tri(p(j, i), p(j + 1, i + 1), p(j + 1, i), c(0));
        if (j) b.tri(p(j, i), p(j, i + 1), p(j + 1, i + 1), c(1));
      }
    if (this.city) {
      // открытое море за заливом
      const y = L.y - 0.25, X = 2600, Z = -940, q = 8;
      for (let i = 0; i < q; i++)
        for (let j = 0; j < 4; j++) {
          const x0 = -X + (i / q) * 2 * X, x1 = x0 + (2 * X) / q, z0 = Z - j * 450, z1 = z0 - 450;
          b.quad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], j > 1 ? PAL.water : PAL.waterDeep);
        }
    }
    const m = b.mesh(waterMaterial(PAL, this.sunDir, this.time));
    m.renderOrder = -5;
    return m;
  }

  // ---------- кольцо гор; главная вершина видна почти со всей трассы ----------
  mountains() {
    const b = new Builder(), n = 168, M = 15, { cx, cz } = this.track;
    // профиль хребта от подножия до обратной стороны и гребни из шума
    const R = [372, 450, 550, 670, 820, 1000], base = [-60, 66, 132, 176, 96, -20], mul = [0, 0.22, 0.62, 1, 0.3, 0];
    const peaks = [[-0.1, 0.24, 290], [0.9, 0.12, 120], [1.75, 0.16, 190], [2.6, 0.13, 130], [3.6, 0.17, 210], [4.5, 0.12, 120], [5.4, 0.14, 160]];
    const along = (list, t) => {
      const q = Math.min(4.999, t * 5), k = Math.floor(q), u = q - k;
      return list[k] + (list[k + 1] - list[k]) * u;
    };
    const ridge = (x, y) => 1 - Math.abs(noise(x, y) * 2 - 1), W = 40;
    const pt = (j, i) => {
      const t = j / M, k = i % n, a = ((k + (j % 2) * 0.5) / n) * 6.2832, r = along(R, t) * this.big * (0.985 + hash2(k, j) * 0.03), m = along(mul, t);
      // шум по кругу без шва: берём его в точке на окружности
      const u = Math.cos(a) * W + 90, v = Math.sin(a) * W + 90, f = r * 0.012;
      let h = along(base, t) * (0.5 + noise(u * 0.32, v * 0.32 + t * 2) * 0.95);
      for (const [pa, w, ph] of peaks) h += ph * m * Math.max(0, 1 - Math.abs(Math.atan2(Math.sin(a - pa), Math.cos(a - pa))) / w) ** 1.15;
      const rough = Math.sin(Math.min(1, t * 1.25) * Math.PI) * (26 + h * 0.3);
      h += (ridge(u * 0.55 + f, v * 0.55) - 0.6) * rough + (ridge(u * 1.3, v * 1.3 + f) - 0.55) * rough * 0.42;
      if (this.city) {
        // со стороны моря гор нет — вода до горизонта
        const q = Math.abs(Math.atan2(Math.sin(a + 1.45), Math.cos(a + 1.45))), k = smoothstep(0.72, 1.12, q);
        h = h * k - 60 * (1 - k);
      }
      return [cx + Math.cos(a) * r, this.groundY + h, cz + Math.sin(a) * r];
    };
    const face = (a, c, d) => {
      const y = (a[1] + c[1] + d[1]) / 3 + (noise(a[0] * 0.02, c[2] * 0.02) - 0.5) * 70;
      const ux = c[0] - a[0], uy = c[1] - a[1], uz = c[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, flat = Math.abs(ny) / (Math.hypot(nx, ny, nz) || 1);
      // снег держится на пологих местах, крутые стены — голая скала, внизу лес и трава
      const hex = y > 190 && flat > 0.42 ? PAL.snow : y > 150 || flat < 0.5 ? (y > 120 ? PAL.high : PAL.rock) : y > 95 ? PAL.rock : y > 55 ? PAL.mid : PAL.grassDark;
      b.tri(a, c, d, hex);
    };
    for (let j = 0; j < M; j++)
      for (let i = 0; i < n; i++) {
        const a = pt(j, i), c = pt(j, i + 1), d = pt(j + 1, i + 1), e = pt(j + 1, i);
        if (j % 2) face(a, c, d), face(a, d, e);
        else face(a, c, e), face(c, d, e);
      }
    return b.mesh(this.mat);
  }

  sky() {
    const id = this.track.id;
    const m = new THREE.Mesh(new THREE.SphereGeometry(2700, 32, 18), skyMaterial(PAL, this.sunDir, this.time, { cover: { city: 0.4, day: 0.5, canyon: 0.42, snow: 0.72, drift: 0.55, peak: 0.6, coast: 0.45 }[id], warm: id === 'canyon' || id === 'drift' ? 1 : 0 }));
    m.position.set(this.track.cx, 0, this.track.cz);
    m.renderOrder = -10;
    m.frustumCulled = false;
    return m;
  }
}
