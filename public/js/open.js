// Открытый мир «Залив Аврора»: рельеф, сеть дорог, районы, здания, деревья и столкновения.
// Отвечает физике на те же вопросы, что и кольцевая трасса (track.js): где дорога, какая высота, где стена.
// Рисует мир openworld.js; здесь только числа, поэтому файл работает и без браузера.
import { tr } from './lang.js';
import * as THREE from 'three';
import { smoothstep } from './track.js';

export const SIZE = 2100; // мир: от −SIZE до SIZE, метров
export const SEA = 0;
export const CHUNK = 125, CELL = 6.25, GRID = CHUNK / CELL;
const HALF = 8; // условная полуширина для физики: реальная дорога у каждой улицы своя

// виды дорог: полуширина асфальта, полос в каждую сторону, отбойники
export const KINDS = {
  hw: { half: 13.5, lanes: 3, rail: true, v: tr('Шоссе') },
  ave: { half: 11.5, lanes: 3, walk: true },
  st: { half: 7, lanes: 2, walk: true },
  road: { half: 7, lanes: 2, rail: true },
  pass: { half: 6.6, lanes: 1, rail: true },
  dirt: { half: 5.5, lanes: 0, dirt: true },
};

const hash = (x, y) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
export function noise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), u = x - xi, v = y - yi, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
  return (hash(xi, yi) * (1 - a) + hash(xi + 1, yi) * a) * (1 - b) + (hash(xi, yi + 1) * (1 - a) + hash(xi + 1, yi + 1) * a) * b;
}
const fbm = (x, y) => noise(x, y) * 0.55 + noise(x * 2.1 + 7, y * 2.1) * 0.28 + noise(x * 4.3, y * 4.3 + 3) * 0.17;
const ridge = (x, y) => 1 - Math.abs(fbm(x, y) * 2 - 1);
export function seeded(s) {
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const lerp = (a, b, k) => a + (b - a) * k;

// ---------- районы ----------
const GX = [-300, -165, -30, 105, 240, 375, 510, 645, 780], GZ = [130, 265, 400, 535, 670, 805]; // улицы центра
// ровные места: [x0, x1, z0, z1, высота, плавный край]
const FLATS = [
  [-400, 880, 40, 925, 8, 110], // центр города
  [-1390, -430, 430, 800, 12, 120], // аэродром и дрифт-парк
  [930, 1590, 660, 955, 6, 90], // порт
];
// залитые асфальтом площадки: [x, z, полуразмер x, полуразмер z, вид]
export const PADS = [
  { x: -900, z: 500, hx: 450, hz: 26, kind: 'runway' },
  { x: -1000, z: 670, hx: 130, hz: 92, kind: 'drift' },
  { x: -650, z: 590, hx: 90, hz: 46, kind: 'apron' },
  { x: 1240, z: 800, hx: 270, hz: 105, kind: 'port' },
];
// гаражи, куда можно заехать: место и куда смотрят ворота
export const GARAGES = [
  { id: 'center', name: tr('Гараж «Центр»'), x: -97, z: 842, yaw: Math.PI, y: 0 },
  { id: 'port', name: tr('Гараж «Порт»'), x: 972, z: 772, yaw: Math.PI, y: 0 },
  { id: 'aero', name: tr('Гараж «Аэродром»'), x: -470, z: 600, yaw: Math.PI / 2, y: 0 },
];
export const districtOf = (x, z) => {
  if (z > 1040) return tr('Залив Аврора');
  if (x > -390 && x < 870 && z > 60 && z < 900) return tr('Центр');
  if (x > 900 && z > 620) return tr('Порт');
  if (x > -1420 && x < -420 && z > 420 && z < 860) return tr('Аэродром');
  if (x < -850 && z < 420 && z > -560) return tr('Красный каньон');
  if (z < -560) return tr('Чёрный пик');
  if (x > 880) return tr('Изумрудный лес');
  if (z > 860) return tr('Набережная');
  return tr('Пригород');
};

// ---------- дороги: имя в списке точек — общий перекрёсток ----------
const NODES = {
  W0: [-300, 950], W1: [240, 948], W2: [780, 945], A1: [-1080, 1010], C1: [-1810, 60], M1: [-700, -560], N1: [200, -340], M2: [820, -400], F1: [1470, -430], E1: [1830, 120], P1: [1720, 760],
  T1: [520, -1330], D1: [-1000, 860], D0: [-480, 660], K1: [-900, 190], Q1: [900, 735], Q2: [1620, 640], S1: [-640, 330],
};
GX.forEach((x, i) => GZ.forEach((z, j) => (NODES[`c${i}${j}`] = [x, z])));
const line = (f, n) => Array.from({ length: n }, (_, i) => f(i));
const ROADS = [
  { k: 'hw', name: tr('Прибрежное шоссе'), loop: true, pts: ['W0', [-560, 968], [-820, 995], 'A1', [-1340, 985], [-1560, 880], [-1740, 560], 'C1', [-1720, -360], [-1440, -640], [-1060, -650], 'M1', [-330, -430], 'N1', [540, -335], 'M2', [1150, -460], 'F1', [1750, -210], 'E1', [1810, 470], 'P1', [1520, 1000], [1150, 1025], 'W2', [500, 940], 'W1', [-30, 955]] },
  ...GX.map((x, i) => ({ k: i === 4 ? 'ave' : 'st', name: i === 4 ? tr('Проспект Ветра') : tr`${i + 1}-я улица`, pts: line((j) => `c${i}${j}`, 6) })),
  ...GZ.map((z, j) => ({ k: j === 2 ? 'ave' : 'st', name: j === 2 ? tr('Большой проспект') : tr`${j + 1}-я линия`, pts: line((i) => `c${i}${j}`, 9) })),
  { k: 'ave', name: tr('Проспект Ветра'), pts: ['c45', 'W1'] },
  { k: 'st', name: tr('Спуск к морю'), pts: ['c05', 'W0'] },
  { k: 'st', name: tr('Портовый спуск'), pts: ['c85', 'W2'] },
  { k: 'ave', name: tr('Северный проспект'), pts: ['c40', [245, -60], [215, -220], 'N1'] },
  { k: 'road', name: tr('Восточная дорога'), pts: ['c82', [980, 385], [1200, 300], [1430, 250], [1640, 130], 'E1'] },
  { k: 'road', name: tr('Портовая дорога'), pts: ['c84', 'Q1', [1120, 655], [1380, 625], 'Q2', 'P1'] },
  { k: 'road', name: tr('Дорога каньона'), pts: ['C1', [-1590, 90], [-1430, -60], [-1290, -210], [-1130, -120], [-1080, 40], 'K1', [-770, 300], 'S1', [-470, 300], 'c01'] },
  { k: 'dirt', name: tr('Дно каньона'), pts: ['K1', [-1010, -60], [-960, -260], [-1110, -390], [-1330, -400], [-1520, -250], [-1620, -60], 'C1'] },
  { k: 'road', name: tr('Дорога к аэродрому'), pts: ['c04', [-400, 672], 'D0', [-560, 690], [-700, 740], [-840, 800], 'D1', 'A1'] },
  { k: 'st', name: tr('К взлётной полосе'), pts: ['S1', [-560, 430], [-540, 560], 'D0'] },
  { k: 'pass', name: tr('Перевал Чёрный пик'), pts: ['M1', [-790, -740], [-640, -880], [-800, -1010], [-960, -1130], [-820, -1270], [-620, -1230], [-460, -1350], [-280, -1490], [-60, -1560], [170, -1500], [260, -1330], [400, -1230], 'T1', [690, -1240], [650, -1080], [800, -980], [860, -820], [720, -700], [700, -540], 'M2'] },
  { k: 'dirt', name: tr('Лесная тропа'), pts: ['F1', [1480, -680], [1320, -860], [1480, -1080], [1330, -1300], [1100, -1400], [900, -1520], [680, -1460], 'T1'] },
  { k: 'road', name: tr('Лесная дорога'), pts: ['F1', [1280, -230], [1130, -20], [1160, 170], [1200, 300]] },
];

// рельеф без дорог
function base(x, z) {
  const wob = (noise(x * 0.006 + 3, z * 0.006) - 0.5) * 70;
  let y = 7 + (fbm(x * 0.004, z * 0.004) - 0.4) * 16;
  // лесные холмы на востоке
  y += smoothstep(860, 1350, x) * (1 - smoothstep(430, 640, z)) * (8 + fbm(x * 0.0045 + 9, z * 0.0045) * 62);
  // каньон: столовые горы уступами
  const c = smoothstep(-820, -1040, x) * (1 - smoothstep(330, 470, z)) * smoothstep(-640, -520, z);
  if (c > 0) {
    const n = fbm(x * 0.0052 + 31, z * 0.0052 + 11), k = smoothstep(0.42, 0.47, n) * 22 + smoothstep(0.52, 0.56, n) * 26 + smoothstep(0.62, 0.65, n) * 24;
    y += c * (k + 5 + noise(x * 0.03, z * 0.03) * 5);
  }
  // горы на севере
  const m = smoothstep(-590, -1150, z + wob);
  if (m > 0) y += m * (26 + ridge(x * 0.0021 + 4, z * 0.0021) ** 1.6 * lerp(118, 330, smoothstep(-1480, -1950, z)) + ridge(x * 0.0075, z * 0.0075) * 30 * m);
  // край мира: стена гор с запада, востока и севера
  const e = Math.max(smoothstep(SIZE - 230, SIZE + 60, Math.abs(x)), smoothstep(-SIZE + 200, -SIZE - 60, z)) * (1 - smoothstep(700, 1050, z));
  if (e > 0) y += e * (130 + ridge(x * 0.004, z * 0.004) * 190);
  // ровные районы
  for (const [x0, x1, z0, z1, h, w] of FLATS) {
    const d = Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(z0 - z, 0, z - z1));
    if (d < w) y = lerp(h + (noise(x * 0.02, z * 0.02) - 0.5) * 0.3 * smoothstep(0, 30, d), y, smoothstep(0, w, d));
  }
  // море и залив, над которым идёт мост
  const sea = smoothstep(1035, 1210, z + wob * 0.5), bay = 1 - smoothstep(250, 370, Math.hypot(x + 1560, z - 1180) + wob * 0.4);
  const s = Math.max(sea, bay);
  return s > 0 ? lerp(y, -13, s) : y;
}

const KC = 48, key = (x, z) => Math.floor(x / KC) * 4096 + Math.floor(z / KC);

// описание мира «Залив Аврора»; город из настоящих данных — dushanbe.js
export const BAY = { id: 'bay', name: tr('Залив Аврора'), nodes: NODES, roads: ROADS, base, pads: PADS, garages: GARAGES, district: districtOf };

export class OpenTrack {
  constructor(def = BAY) {
    this.def = def;
    this.id = def.id;
    this.base = def.base;
    this.yards = def.pads;
    this.garages = def.garages;
    this.district = def.district;
    this.water = def.sea === false ? -1e4 : SEA;
    this.parks = [];
    this.lots = [];
    this.boxes = [];
    this.cranes = [];
    this.stations = [];
    this.parked = [];
    this.lights = [];
    this.stops = null;
    this.free = true;
    this.map = { name: def.name, laps: 0 };
    this.half = HALF;
    this.wall = this.open = 1e6;
    this.grip = 1;
    this.laps = 0;
    this.tunnels = [];
    this.ramps = [];
    this.pads = [];
    this.seg = 4;
    this.groundY = -14;
    this.cx = this.cz = 0;
    this.bounds = { minX: -SIZE, maxX: SIZE, minZ: -SIZE, maxZ: SIZE };
    this.roads = [];
    this.nodes = {}; // имя → номера точек дорог, которые в нём сходятся
    this.buildRoads();
    this.heights = new Map();
    this.solidGrid = new Map();
    this.buildings = [];
    this.trees = [];
    for (const g of this.garages) g.y = this.groundAt(g.x, g.z);
    if (def.fill) return void (def.fill(this), this.garageWalls());
    this.fillCity();
    this.garageWalls();
    this.fillPort();
    this.fillRoadside();
    this.fillVillages();
    this.fillTrees();
  }

  // ---------- сеть дорог ----------
  buildRoads() {
    const pts = (this.pts = []), tan = (this.tan = []), road = (this.road = []), node = (this.nodeAt = []);
    const G = [];
    const NODES = this.def.nodes;
    for (const R of this.def.roads) {
      const ctrl = R.pts.map((p) => (typeof p === 'string' ? NODES[p] : p)), straight = R.k === 'st' && R.pts.every((p) => /^c\d\d$/.test(p)) || (R.k === 'ave' && /^c/.test(R.pts[0]) && R.pts.length > 4);
      const cu = new THREE.CatmullRomCurve3(ctrl.map(([x, z]) => new THREE.Vector3(x, 0, z)), !!R.loop, 'centripetal');
      const spans = R.loop ? ctrl.length : ctrl.length - 1, from = pts.length, id = this.roads.length;
      for (let s = 0; s < spans; s++) {
        const a = ctrl[s], b = ctrl[(s + 1) % ctrl.length], n = Math.max(3, Math.round((Math.hypot(b[0] - a[0], b[1] - a[1]) * (straight ? 1 : 1.04)) / 4));
        for (let k = 0; k < n; k++) {
          const p = straight ? new THREE.Vector3(lerp(a[0], b[0], k / n), 0, lerp(a[1], b[1], k / n)) : cu.getPoint((s + k / n) / spans);
          if (k === 0 && typeof R.pts[s] === 'string') (this.nodes[R.pts[s]] ??= []).push(pts.length), (node[pts.length] = R.pts[s]);
          pts.push(p);
          road.push(id);
        }
      }
      if (!R.loop) {
        const e = ctrl[ctrl.length - 1], nm = R.pts[R.pts.length - 1];
        if (typeof nm === 'string') (this.nodes[nm] ??= []).push(pts.length), (node[pts.length] = nm);
        pts.push(new THREE.Vector3(e[0], 0, e[1]));
        road.push(id);
      }
      this.roads.push({ ...KINDS[R.k], ...(R.half && { half: R.half, lanes: R.lanes, one: R.one, r: R.r }), k: R.k, name: R.name, loop: !!R.loop, from, to: pts.length });
      // пустой промежуток между дорогами: помощник не должен заглядывать в чужую улицу
      for (let k = 0; k < (this.def.gap || 40); k++) pts.push(pts[pts.length - 1].clone()), road.push(-1);
      G.push([from, this.roads[id].to]);
    }
    const N = (this.N = pts.length);
    const step = (i, d) => {
      const R = this.roads[road[i]], n = R.to - R.from;
      if (R.loop) return R.from + ((i - R.from + d + n * 4) % n);
      return Math.max(R.from, Math.min(R.to - 1, i + d));
    };
    this.step = step;
    this.side = [];
    this.curv = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      if (road[i] < 0) { tan.push(tan[i - 1]); this.side.push(this.side[i - 1]); continue; }
      const a = pts[step(i, -1)], b = pts[step(i, 1)], t = new THREE.Vector3(b.x - a.x, 0, b.z - a.z).normalize();
      tan.push(t);
      this.side.push(new THREE.Vector3(t.z, 0, -t.x));
    }
    this.corner = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      if (road[i] < 0) continue;
      const a = tan[step(i, -2)], b = tan[step(i, 2)], d = Math.atan2(b.x, b.z) - Math.atan2(a.x, a.z);
      this.curv[i] = Math.atan2(Math.sin(d), Math.cos(d)) / 16;
    }
    // высоты: дорога повторяет рельеф, но плавно; общий перекрёсток — одна высота на всех
    const T = pts.map((p, i) => (road[i] < 0 ? 0 : this.def.over ? this.def.over(p.x, p.z) : Math.max(this.base(p.x, p.z), SEA + 5.5)));
    // сначала сглаживаем рельеф вдоль каждой дороги, потом сводим перекрёстки
    const wide = { hw: 34, pass: 16, dirt: 13, road: 18, ave: 10, st: 10 };
    for (const R of this.roads)
      for (let pass = 0; pass < 3; pass++) {
        const n = R.to - R.from, w = wide[R.k], src = T.slice(R.from, R.to), g = (i) => src[R.loop ? ((i % n) + n) % n : Math.max(0, Math.min(n - 1, i))];
        let sum = 0;
        for (let i = -w; i <= w; i++) sum += g(i);
        for (let i = 0; i < n; i++) (T[R.from + i] = sum / (2 * w + 1)), (sum += g(i + w + 1) - g(i - w));
      }
    const y = Float32Array.from(T), groups = Object.values(this.nodes).filter((g) => g.length > 1);
    const steep = { hw: 0.07, pass: 0.115, dirt: 0.13, road: 0.09, ave: 0.05, st: 0.06 };
    const flat = groups.map((g) => {
      // у перекрёстка дорога ровная: полосы сходятся без ступеньки
      const w = Math.max(...g.map((i) => this.roads[road[i]].half)) + 6, l = new Set();
      for (const i of g) for (let d = -8; d <= 8; d++) if (Math.abs(d) * 4 < w) l.add(step(i, d));
      return [...l];
    });
    const join = () => {
      for (const l of flat) {
        let m = 0;
        for (const i of l) m += y[i] / l.length;
        for (const i of l) y[i] = m;
      }
    };
    const relax = (pull) => {
      for (let q = 0; q < 2; q++) for (let i = q; i < N; i += 2) if (road[i] >= 0) y[i] = lerp((y[step(i, -1)] + y[step(i, 1)]) / 2, T[i], pull);
    };
    const clamp = (i, j) => {
      const lim = steep[this.roads[road[i]].k] * Math.hypot(pts[i].x - pts[j].x, pts[i].z - pts[j].z), d = y[i] - y[j], over = Math.abs(d) - lim;
      if (over > 0) (y[i] -= (Math.sign(d) * over) / 2), (y[j] += (Math.sign(d) * over) / 2);
    };
    for (let r = 0; r < 120; r++) relax(0.02), join();
    // круче положенного дорога не бывает
    for (let r = 0; r < (this.def.passes || 700); r++) {
      if (r % 2) { for (let i = 0; i < N; i++) if (road[i] >= 0 && step(i, 1) !== i) clamp(step(i, 1), i); }
      else for (let i = N - 1; i >= 0; i--) if (road[i] >= 0 && step(i, 1) !== i) clamp(step(i, 1), i);
      join();
    }
    for (let r = 0; r < 14; r++) relax(0), join();
    for (let i = 0; i < N; i++) if (road[i] >= 0) pts[i].y = y[i]; else pts[i].y = pts[i - 1].y;
    // мост: под дорогой глубоко
    this.bridge = pts.map((p, i) => road[i] >= 0 && (this.def.under ? this.def.under(p.x, p.z) : this.base(p.x, p.z) < SEA + 1));
    // перекрёстки: чем ближе, тем сильнее (помощник и разметка там выключены)
    this.crossR = new Float32Array(N);
    for (const [nm, g] of Object.entries(this.nodes)) {
      if (g.length < 2) continue;
      for (const i of g) {
        const others = g.filter((j) => j !== i).map((j) => this.roads[road[j]].half), w = Math.max(...others) + 3;
        for (let d = -12; d <= 12; d++) {
          const j = step(i, d);
          if (Math.abs(d) * 4 < w) this.crossR[j] = Math.max(this.crossR[j], 1);
          else if (Math.abs(d) * 4 < w + 14) this.crossR[j] = Math.max(this.crossR[j], 0.5);
        }
      }
    }
    this.near = new Map();
    for (let i = 0; i < N; i++) {
      if (road[i] < 0) continue;
      const k = key(pts[i].x, pts[i].z);
      let l = this.near.get(k);
      if (!l) this.near.set(k, (l = []));
      l.push(i);
    }
    this.rail = pts.map((_, i) => road[i] >= 0 && !!this.roads[road[i]].rail && !this.crossR[i]);
  }

  // ближайшая точка дороги: { i, d } — d расстояние до оси; широкой дороге отдаём предпочтение
  nearest(x, z) {
    const cx = Math.floor(x / KC), cz = Math.floor(z / KC);
    let best = -1, bs = 1e9, bd = 1e9;
    for (let a = -1; a <= 1; a++)
      for (let b = -1; b <= 1; b++) {
        const l = this.near.get((cx + a) * 4096 + cz + b);
        if (!l) continue;
        for (const i of l) {
          const p = this.pts[i], d2 = (p.x - x) ** 2 + (p.z - z) ** 2;
          if (d2 > 5600) continue;
          const d = Math.sqrt(d2), s = d - this.roads[this.road[i]].half;
          if (s < bs) (bs = s), (best = i), (bd = d);
        }
      }
    return best < 0 ? null : { i: best, d: bd };
  }
  // полная проекция на дорогу рядом (или null, если дороги рядом нет)
  // quick — машина едет по той же дороге: сначала ищем возле прошлой точки, это в десять раз дешевле
  onto(x, z, quick = false) {
    let n = null;
    if (quick && this.hot !== undefined) {
      let i = this.hot, d2 = (this.pts[i].x - x) ** 2 + (this.pts[i].z - z) ** 2;
      for (let k = 0; k < 12; k++) {
        const a = this.step(i, 1), b = this.step(i, -1), da = (this.pts[a].x - x) ** 2 + (this.pts[a].z - z) ** 2, db = (this.pts[b].x - x) ** 2 + (this.pts[b].z - z) ** 2;
        if (da < d2) (i = a), (d2 = da);
        else if (db < d2) (i = b), (d2 = db);
        else break;
      }
      if (!this.crossR[i] && d2 < this.roads[this.road[i]].half ** 2) n = { i, d: Math.sqrt(d2) };
    }
    n ??= this.nearest(x, z);
    if (n && quick) this.hot = n.i;
    if (!n) return null;
    const p = this.pts[n.i], t = this.tan[n.i], s = this.side[n.i], dx = x - p.x, dz = z - p.z;
    const along = dx * t.x + dz * t.z, off = dx * s.x + dz * s.z, R = this.roads[this.road[n.i]];
    const a = this.pts[this.step(n.i, -1)], b = this.pts[this.step(n.i, 1)], L = Math.hypot(b.x - a.x, b.z - a.z) || 1, slope = (b.y - a.y) / L;
    return { i: n.i, off, along, y: p.y + slope * along, slope, t, s, R, d: Math.hypot(off, Math.max(0, Math.abs(along) - 4)) };
  }

  // рельеф с учётом дорог (в узлах сетки): у дороги земля подходит к ней вплотную
  terrain(x, z) {
    const n = this.onto(x, z), far = this.base(x, z);
    if (!n) return far;
    const h = n.R.half, k = smoothstep(h + 7, h + 41, n.d);
    if (this.bridge[n.i]) return far;
    return lerp(n.y - 0.32, far, k);
  }
  grid(cx, cz) {
    const k = cx * 4096 + cz;
    let g = this.heights.get(k);
    if (g) return g;
    if (this.heights.size > 420) for (const q of this.heights.keys()) { this.heights.delete(q); if (this.heights.size < 330) break; }
    g = new Float32Array((GRID + 1) ** 2);
    for (let j = 0; j <= GRID; j++) for (let i = 0; i <= GRID; i++) g[j * (GRID + 1) + i] = this.terrain(cx * CHUNK + i * CELL, cz * CHUNK + j * CELL);
    this.heights.set(k, g);
    return g;
  }
  // высота земли ровно такая, как нарисована: по треугольникам сетки
  soil(x, z) {
    const cx = Math.floor(x / CHUNK), cz = Math.floor(z / CHUNK), g = this.grid(cx, cz), u = (x - cx * CHUNK) / CELL, v = (z - cz * CHUNK) / CELL;
    const i = Math.min(GRID - 1, Math.floor(u)), j = Math.min(GRID - 1, Math.floor(v)), a = u - i, b = v - j, W = GRID + 1, o = j * W + i;
    const p = g[o], q = g[o + 1], r = g[o + W], s = g[o + W + 1];
    return a + b < 1 ? p + (q - p) * a + (r - p) * b : s + (r - s) * (1 - a) + (q - s) * (1 - b);
  }
  groundAt(x, z, n = this.onto(x, z)) {
    if (n) {
      const h = n.R.half + 1.2;
      if (n.d < h) return n.y;
      if (this.bridge[n.i]) return n.d < h + 1.6 ? n.y : this.soil(x, z);
      if (n.d < h + 3.6) return lerp(n.y, this.soil(x, z), (n.d - h) / 3.6);
    }
    return this.soil(x, z) + (this.padHere(x, z) ? 0.04 : 0);
  }
  padHere(x, z) {
    return this.yards.find((p) => Math.abs(x - p.x) < p.hx && Math.abs(z - p.z) < p.hz);
  }
  surface(x, z) {
    const n = this.onto(x, z);
    if (n && n.d < n.R.half + 1) return n.R.dirt ? 'dirt' : 'road';
    if (this.padHere(x, z)) return 'road';
    if (this.def.surface) return this.def.surface(x, z);
    if (z > 985 || (x < -1000 && z > 900)) return 'sand';
    return x < -850 && z < 420 ? 'sand' : z < -900 && this.soil(x, z) > 165 ? 'snow' : 'grass';
  }

  // ---------- то, что спрашивает физика ----------
  project(x, z, hint = 0) {
    const n = this.onto(x, z, true), y = this.groundAt(x, z, n), pad = this.padHere(x, z);
    if (!n) return { i: Math.max(0, hint), off: pad ? 0 : HALF + 60, along: 0, y, slope: 0, t: this.tan[Math.max(0, hint)], s: this.side[Math.max(0, hint)], cross: true, wild: true };
    const h = n.R.half, a = Math.abs(n.d), off = a < h ? (n.off / h) * HALF : Math.sign(n.off || 1) * (HALF + a - h);
    return { i: n.i, off: pad && a > h ? 0 : off, along: Math.abs(n.along) < 4 ? n.along : 0, y, slope: n.slope, t: n.t, s: n.s, cross: this.crossR[n.i] > 0 || !!pad, wild: a > h + 30, dirt: !!n.R.dirt };
  }
  // в открытом мире едем в обе стороны: «вперёд по дороге» — туда, куда смотрит машина
  face(p, yaw) {
    p.dir = 1;
    if (p.t.x * Math.sin(yaw) + p.t.z * Math.cos(yaw) < 0) {
      p.t = p.t.clone().negate();
      p.s = p.s.clone().negate();
      p.off = -p.off;
      p.dir = -1;
    }
    return p;
  }
  edgeAt() { return 1e6; }
  rampNear() { return null; }
  rampH() { return 0; }
  rampAt() { return 0; }
  under() { return null; }
  splitAt() { return 0; }
  splitAhead() { return false; }
  padAt() { return false; }
  isCurb() { return false; }
  ranges() { return []; }
  at(i, off, dy = 0) {
    const p = this.pts[i], s = this.side[i];
    return new THREE.Vector3(p.x + s.x * off, p.y + dy, p.z + s.z * off);
  }
  nearestGlobal(x, z) {
    const n = this.nearest(x, z);
    if (n) return { best: n.i, bd: n.d * n.d };
    let best = 0, bd = Infinity;
    for (let i = 0; i < this.N; i += 3) {
      if (this.road[i] < 0) continue;
      const p = this.pts[i], d = (p.x - x) ** 2 + (p.z - z) ** 2;
      if (d < bd) (bd = d), (best = i);
    }
    return { best, bd };
  }
  garageNear(x, z) {
    return this.garages.some((g) => Math.hypot(g.x - x, g.z - z) < 16);
  }
  // начало: улица у гаража в центре
  gridPose(slot = 0) {
    if (this.def.city) {
      // улица у первого гаража: машины в ряд, лицом по ходу
      const g = this.garages[0] || { x: 0, z: 0 }, c = this.nearestGlobal(g.x, g.z).best, R = this.roads[this.road[c]], i = Math.max(R.from + 1, Math.min(R.to - 2, c - 6 - Math.floor(slot / 2) * 3)), t = this.tan[i], q = this.at(i, R.one && slot % 2 ? 2 : -2);
      return { pos: new THREE.Vector3(q.x, this.groundAt(q.x, q.z), q.z), yaw: Math.atan2(t.x, t.z), i };
    }
    const x = -260 + (slot % 8) * 14, z = slot % 2 ? 801.5 : 808.5, i = this.nearest(x, z).i, east = slot % 2 === 0;
    return { pos: new THREE.Vector3(x, this.groundAt(x, z), z), yaw: east ? Math.PI / 2 : Math.PI / 2, i };
  }
  // место на дороге рядом: справа по ходу
  roadPose(x, z, yaw = 0) {
    const i = this.nearestGlobal(x, z).best, t = this.tan[i], fw = t.x * Math.sin(yaw) + t.z * Math.cos(yaw) >= 0 ? 1 : -1, R = this.roads[this.road[i]];
    // на односторонней — только по ходу движения
    const d = R.one ? 1 : fw;
    return { pos: this.at(i, R.one ? 0 : -d * Math.min(R.half * 0.5, 4.5)), yaw: Math.atan2(t.x * d, t.z * d), i };
  }

  // ---------- твёрдые предметы ----------
  solid(o) {
    const r = o.r || Math.hypot(o.hx, o.hz);
    for (let x = Math.floor((o.x - r) / KC); x <= Math.floor((o.x + r) / KC); x++)
      for (let z = Math.floor((o.z - r) / KC); z <= Math.floor((o.z + r) / KC); z++) {
        const k = x * 4096 + z;
        let l = this.solidGrid.get(k);
        if (!l) this.solidGrid.set(k, (l = []));
        l.push(o);
      }
    return o;
  }
  box(x, z, hx, hz, yaw = 0, h = 50) {
    return this.solid({ x, z, hx, hz, c: Math.cos(yaw), s: Math.sin(yaw), h });
  }
  // все предметы рядом с точкой (для пешехода)
  solidsAt(x, z, m = 0.5) {
    const k = key(x - m, z - m), l = key(x + m, z + m);
    if (k === l) return this.solidGrid.get(k) || [];
    const out = new Set();
    for (const q of new Set([k, l, key(x - m, z + m), key(x + m, z - m)])) for (const o of this.solidGrid.get(q) || []) out.add(o);
    return out;
  }
  clear(x, z, r) {
    for (const o of this.solidGrid.get(key(x, z)) || []) {
      const dx = x - o.x, dz = z - o.z;
      if (o.r ? dx * dx + dz * dz < (o.r + r) ** 2 : Math.abs(dx * o.c - dz * o.s) < o.hx + r && Math.abs(dx * o.s + dz * o.c) < o.hz + r) return false;
    }
    return true;
  }
  // во что упёрлась машина: список { nx, nz — куда нельзя, push — на сколько выйти, x, z — место удара }
  hitCar(x, z, yaw, y) {
    const out = [], sn = Math.sin(yaw), cs = Math.cos(yaw), A = 2.32, B = 0.97, seen = new Set();
    const pts = [[A, B], [A, -B], [-A, B], [-A, -B], [A, 0], [-A, 0], [0, B], [0, -B]].map(([a, b]) => [x + sn * a + cs * b, z + cs * a - sn * b]);
    for (const k of new Set([key(x, z), ...pts.slice(0, 4).map((p) => key(p[0], p[1]))]))
      for (const o of this.solidGrid.get(k) || []) {
        if (seen.has(o)) continue;
        seen.add(o);
        if (o.off) continue;
        if (o.r) {
          // столб или ствол против прямоугольника машины
          const dx = o.x - x, dz = o.z - z, a = dx * sn + dz * cs, b = dx * cs - dz * sn, qa = Math.max(-A, Math.min(A, a)), qb = Math.max(-B, Math.min(B, b));
          let ea = a - qa, eb = b - qb, d = Math.hypot(ea, eb);
          if (d >= o.r) continue;
          let push = o.r - d;
          if (d < 1e-4) {
            const pa = A - Math.abs(a), pb = B - Math.abs(b);
            if (pa < pb) (ea = Math.sign(a) || 1), (eb = 0), (push = pa + o.r);
            else (ea = 0), (eb = Math.sign(b) || 1), (push = pb + o.r);
            d = 1;
          }
          out.push({ nx: (ea * sn + eb * cs) / d, nz: (ea * cs - eb * sn) / d, push, x: o.x, z: o.z });
          continue;
        }
        if (Math.hypot(o.x - x, o.z - z) > Math.hypot(o.hx, o.hz) + 2.6) continue;
        let deep = null;
        for (const [px, pz] of pts) {
          const dx = px - o.x, dz = pz - o.z, u = dx * o.c - dz * o.s, v = dx * o.s + dz * o.c, pu = o.hx - Math.abs(u), pv = o.hz - Math.abs(v);
          if (pu <= 0 || pv <= 0) continue;
          const p = Math.min(pu, pv);
          if (!deep || p > deep.push) {
            const su = Math.sign(u) || 1, sv = Math.sign(v) || 1;
            deep = pu < pv ? { nx: -su * o.c, nz: su * o.s, push: p, x: px, z: pz } : { nx: -sv * o.s, nz: -sv * o.c, push: p, x: px, z: pz };
          }
        }
        // угол дома между точками машины
        if (!deep)
          for (const [eu, ev] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
            const cx = o.x + eu * o.hx * o.c + ev * o.hz * o.s, cz = o.z - eu * o.hx * o.s + ev * o.hz * o.c, dx = cx - x, dz = cz - z, a = dx * sn + dz * cs, b = dx * cs - dz * sn;
            if (Math.abs(a) >= A || Math.abs(b) >= B) continue;
            const pa = A - Math.abs(a), pb = B - Math.abs(b), sa = Math.sign(a) || 1, sb = Math.sign(b) || 1;
            deep = pa < pb ? { nx: sa * sn, nz: sa * cs, push: pa, x: cx, z: cz } : { nx: sb * cs, nz: -sb * sn, push: pb, x: cx, z: cz };
            break;
          }
        if (deep) out.push(deep);
      }
    // отбойники вдоль шоссе и горных дорог
    let rail = null;
    for (const [px, pz] of pts.slice(0, 4)) {
      const n = this.onto(px, pz, true);
      if (!n || !this.rail[n.i] || Math.abs(n.along) > 4) continue;
      const e = n.R.half + 1.9, a = Math.abs(n.off), sg = Math.sign(n.off) || 1;
      const c = (x - this.pts[n.i].x) * n.s.x + (z - this.pts[n.i].z) * n.s.z; // центр машины: с какой мы стороны
      const inside = Math.abs(c) < e, push = inside ? a - e + 0.08 : e + 0.35 - a;
      if (push > 0 && push < 2.6 && (inside || a > e - 2.4) && (!rail || push > rail.push)) rail = { nx: n.s.x * sg * (inside ? 1 : -1), nz: n.s.z * sg * (inside ? 1 : -1), push, x: px, z: pz };
    }
    if (rail) out.push(rail);
    // слишком крутой склон и край мира
    for (const [px, pz] of pts.slice(4, 6)) {
      const h = this.groundAt(px, pz, this.onto(px, pz, true));
      if (h - y > 2.1) {
        const gx = this.soil(px + 2, pz) - this.soil(px - 2, pz), gz = this.soil(px, pz + 2) - this.soil(px, pz - 2), L = Math.hypot(gx, gz) || 1;
        out.push({ nx: gx / L, nz: gz / L, push: 0.25, x: px, z: pz });
      }
    }
    const lim = SIZE - 40;
    if (Math.abs(x) > lim) out.push({ nx: Math.sign(x), nz: 0, push: Math.abs(x) - lim, x, z });
    if (Math.abs(z) > lim) out.push({ nx: 0, nz: Math.sign(z), push: Math.abs(z) - lim, x, z });
    return out;
  }

  // ---------- что где стоит ----------
  build(x, z, w, d, H, yaw, o = {}) {
    const b = { x, z, w, d, H, yaw, y: Math.min(this.groundAt(x, z), this.groundAt(x + w / 2, z + d / 2), this.groundAt(x - w / 2, z - d / 2)), id: this.buildings.length, ...o };
    this.buildings.push(b);
    this.box(x, z, w / 2 + (o.fat || 0.1), d / 2 + (o.fat || 0.1), yaw, H);
    return b;
  }
  fillCity() {
    const r = seeded(77);
    this.parks = [];
    this.lots = [];
    for (let i = 0; i < GX.length - 1; i++)
      for (let j = 0; j < GZ.length - 1; j++) {
        const hx = (k) => (k === 4 ? 11.5 : 7), hz = (k) => (k === 2 ? 11.5 : 7);
        const x0 = GX[i] + hx(i) + 5.5, x1 = GX[i + 1] - hx(i + 1) - 5.5, z0 = GZ[j] + hz(j) + 5.5, z1 = GZ[j + 1] - hz(j + 1) - 5.5, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
        const core = 1 - Math.min(1, Math.hypot(cx - 240, (cz - 400) * 1.2) / 520), t = r();
        if ((i === 2 && j === 1) || (i === 6 && j === 3)) { this.parks.push({ x0, x1, z0, z1, cx, cz }); continue; }
        if ((i === 1 && j === 3) || (i === 5 && j === 0)) { this.lots.push({ x0, x1, z0, z1, cx, cz }); continue; }
        // дома по краям квартала, лицом к улице; внутри двор
        const sides = [[x0, z0, 1, 0, x1 - x0, Math.PI], [x0, z1, 1, 0, x1 - x0, 0], [x0, z0, 0, 1, z1 - z0, -Math.PI / 2], [x1, z0, 0, 1, z1 - z0, Math.PI / 2]];
        for (const [sx, sz, ux, uz, L, yaw] of sides) {
          let q = ux ? 0 : 25;
          const end = ux ? L : L - 25;
          while (end - q > 13) {
            const w = Math.min(end - q, 17 + r() * 15), d = 17 + r() * 6;
            const W = end - q - w < 13 ? end - q : w;
            const mid = q + W / 2, nx = Math.sin(yaw), nz = Math.cos(yaw);
            const H = 11 + r() * 13 + core ** 1.4 * (30 + r() * 105) * (r() > 0.25 ? 1 : 0.4);
            this.build(sx + ux * mid - nx * (d / 2 + 0.4), sz + uz * mid - nz * (d / 2 + 0.4), W - 0.6, d, H, yaw, { shop: true, kind: r(), hue: Math.floor(r() * 8) });
            q += W;
          }
        }
      }
    // набережная: гостиницы между последней улицей и шоссе
    for (let x = 30; x < 760; x += 46) {
      if (Math.abs(x - 240) < 40) continue;
      this.build(x, 872, 30 + r() * 8, 20, 18 + r() * 34, 0, { shop: true, kind: 0.9, hue: 6, balcony: true });
    }
    for (const x of [-250, -190]) this.build(x, 870, 34, 22, 14 + r() * 8, 0, { shop: true, kind: 0.9, hue: 6 });
    // высотки пригорода за северной улицей
    for (let x = -280; x < 780; x += 62) if (Math.abs(x - 240) > 45 && r() > 0.2) this.build(x + r() * 10, 84 - r() * 8, 24 + r() * 10, 18, 14 + r() * 24, 0, { shop: false, kind: r(), hue: Math.floor(r() * 8) });
  }
  garageWalls() {
    // стены гаража твёрдые, спереди ворота 9 м; крышу и начинку рисует openworld.js
    for (const g of this.garages) {
      const c = Math.cos(g.yaw), s = Math.sin(g.yaw), at = (u, v) => [g.x + u * c + v * s, g.z - u * s + v * c];
      for (const [u, v, hx, hz] of [[-13, 0, 0.35, 10], [13, 0, 0.35, 10], [0, -10, 13.3, 0.35], [-9, 10, 4.3, 0.35], [9, 10, 4.3, 0.35]]) this.box(...at(u, v), hx, hz, g.yaw, 7);
      for (const [u, v] of [[-10.5, -6], [10.5, -6]]) this.box(...at(u, v), 1.6, 2.4, g.yaw, 2);
      this.solid({ x: g.x, z: g.z, r: 17, off: true, garage: g }); // занято: деревья не растут
    }
  }
  fillPort() {
    const r = seeded(5);
    this.boxes = [];
    // ряды контейнеров с проездами
    for (let a = 0; a < 5; a++)
      for (let b = 0; b < 3; b++) {
        const x = 1035 + a * 88, z = 735 + b * 62;
        if (r() < 0.12) continue;
        const n = 2 + Math.floor(r() * 3);
        for (let k = 0; k < n; k++) {
          const h = 1 + Math.floor(r() * 3);
          this.boxes.push({ x: x + k * 12.6, z, h, c: Array.from({ length: h * 2 }, () => Math.floor(r() * 6)) });
        }
        this.box(x + ((n - 1) * 12.6) / 2, z, n * 6.3 - 0.2, 2.6, 0, 8);
      }
    for (const [x, z, w, d] of [[985, 860, 40, 60], [1545, 870, 46, 40], [1545, 760, 46, 34]]) this.build(x, z, w, d, 11, 0, { hangar: true });
    this.cranes = [1080, 1200, 1320, 1440].map((x) => ({ x, z: 922 }));
    for (const c of this.cranes) for (const u of [-7, 7]) for (const v of [-6, 6]) this.solid({ x: c.x + u, z: c.z + v, r: 0.9 });
    // аэродром: ангары и вышка
    for (let k = 0; k < 4; k++) this.build(-1210 + k * 62, 556, 44, 30, 12, Math.PI, { hangar: true });
    this.tower = { x: -760, z: 560 };
    this.solid({ x: -760, z: 560, r: 5 });
  }
  // заправки, стоянки с машинами, остановки
  fillRoadside() {
    const r = seeded(404);
    this.stations = [];
    const spots = [[-560, 968, 1], [1150, -460, -1], [-1720, -360, 1], [1640, 130, -1]];
    for (const [x, z, s] of spots) {
      const i = this.nearestGlobal(x, z).best, R = this.roads[this.road[i]], sd = this.side[i], t = this.tan[i];
      // сторона, где ровнее и суше
      const at = (q) => [this.pts[i].x + sd.x * q * (R.half + 21), this.pts[i].z + sd.z * q * (R.half + 21)], ok = (q) => { const [a, b] = at(q); return this.soil(a, b) > 2.5 && Math.abs(this.soil(a, b) - this.pts[i].y) < 2.2 && this.roomFor(a, b, 10); };
      const q = ok(s) ? s : ok(-s) ? -s : 0;
      if (!q) continue;
      const [a, b] = at(q), yaw = Math.atan2(-sd.x * q, -sd.z * q), g = { x: a, z: b, yaw, y: this.groundAt(a, b) }, c = Math.cos(yaw), n = Math.sin(yaw), P = (u, v) => [a + u * c + v * n, b - u * n + v * c];
      this.stations.push(g);
      this.solid({ x: a, z: b, r: 27, off: true }); // деревья и дома сюда не ставим
      for (let k = 0; k < this.N; k++) if (this.rail[k] && Math.hypot(this.pts[k].x - a, this.pts[k].z - b) < 47) this.rail[k] = false; // въезд с дороги
      for (const u of [-5, 5]) this.box(...P(u, 0), 0.6, 1.6, yaw, 2);
      for (const u of [-9, 9]) this.solid({ x: P(u, 0)[0], z: P(u, 0)[1], r: 0.35 });
      this.box(...P(0, -11), 8, 3.2, yaw, 4);
    }
    // машины на стоянках
    this.parked = [];
    const ids = ['coupe', 'hatch', 'sedan', 'jeep', 'bus', 'sport'], put = (x, z, yaw) => {
      this.parked.push({ x, z, yaw, y: this.groundAt(x, z), id: ids[Math.floor(r() * 6)], c: Math.floor(r() * 6) });
      this.box(x, z, 1, 2.3, yaw, 2);
    };
    for (const p of this.lots) for (let x = p.x0 + 29.5; x < p.x1 - 28; x += 3) for (const [z, y] of [[p.z0 + 29.8, 0], [p.z1 - 29.8, Math.PI]]) if (r() < 0.42) put(x, z, y);
    for (let k = 0; k < 7; k++) if (r() < 0.75) put(-690 + k * 7, 560, 0);
    for (const g of this.garages) for (const u of [-17, -20.5]) { const c = Math.cos(g.yaw), n = Math.sin(g.yaw), x = g.x + u * c + 4 * n, z = g.z - u * n + 4 * c; if (this.clear(x, z, 2.4) && !(this.onto(x, z)?.d < this.onto(x, z)?.R.half + 3)) put(x, z, g.yaw); }
    // светофоры на перекрёстках проспектов
    this.lights = Object.entries(this.nodes).filter(([, g]) => g.length > 1 && g.every((i) => this.roads[this.road[i]].walk) && g.some((i) => this.roads[this.road[i]].k === 'ave')).map(([, g]) => g);
  }
  fillVillages() {
    const r = seeded(31);
    // домики вдоль дорог за городом
    for (const R of this.roads) {
      if (!['road', 'dirt'].includes(R.k)) continue;
      for (let i = R.from + 12; i < R.to - 12; i += 6) {
        const p = this.pts[i];
        if (noise(p.x * 0.007 + 4, p.z * 0.007) < 0.56 || r() < 0.35 || this.crossR[i] || Math.abs(this.curv[i]) > 0.02) continue;
        const sd = r() > 0.5 ? 1 : -1, off = sd * (R.half + 13 + r() * 9), x = p.x + this.side[i].x * off, z = p.z + this.side[i].z * off, w = 9 + r() * 4, d = 8 + r() * 2;
        if (!this.roomFor(x, z, 9) || x < -1500) continue;
        this.build(x, z, w, d, 7, Math.atan2(-this.side[i].x * sd, -this.side[i].z * sd), { house: true, fl: r() > 0.5 ? 2 : 1, hue: Math.floor(r() * 4), gable: r() > 0.2 });
      }
    }
  }
  // свободно ли место: не дорога, не площадка, не вода, не чужой дом, не круча
  roomFor(x, z, r) {
    const n = this.onto(x, z);
    if (n && n.d < n.R.half + r + 3.4) return false;
    if (this.yards.some((p) => Math.abs(x - p.x) < p.hx + r + 2 && Math.abs(z - p.z) < p.hz + r + 2)) return false;
    if (!this.clear(x, z, r)) return false;
    const h = this.soil(x, z);
    return h > this.water + 1.6 && Math.abs(this.soil(x + r, z) - h) + Math.abs(this.soil(x, z + r) - h) < r * 1.1;
  }
  fillTrees() {
    const r = seeded(909), add = (x, z, kind, h) => {
      const solid = kind !== 'bush';
      this.trees.push({ x, z, y: this.soil(x, z), kind, h, q: r() * 6.28, sh: 0.8 + r() * 0.32 });
      if (solid) this.solid({ x, z, r: kind === 'palm' ? 0.28 : 0.4 });
    };
    // лес и горы: густота по шуму
    for (let x = -SIZE + 60; x < SIZE - 40; x += 13)
      for (let z = -SIZE + 60; z < 1060; z += 13) {
        const X = x + (r() - 0.5) * 11, Z = z + (r() - 0.5) * 11, city = X > -400 && X < 880 && Z > 50 && Z < 925, canyon = X < -840 && Z < 440 && Z > -590;
        if (city) continue;
        const forest = smoothstep(860, 1080, X) * (1 - smoothstep(420, 640, Z)), mount = smoothstep(-560, -760, Z), n = noise(X * 0.012, Z * 0.012);
        const dens = canyon ? 0.045 : Math.max(0.05, forest * 0.62, mount * 0.34) * smoothstep(0.24, 0.55, n) * 1.35;
        if (r() > dens) continue;
        if (!this.roomFor(X, Z, 1.2)) continue;
        const h = this.soil(X, Z);
        if (h > 175) continue;
        const shore = Z > 940;
        add(X, Z, canyon ? (r() < 0.6 ? 'cactus' : 'bush') : shore ? 'palm' : mount > 0.4 ? (r() < 0.9 ? 'pine' : 'bush') : forest > 0.3 ? (r() < 0.5 ? 'pine' : r() < 0.75 ? 'round' : r() < 0.5 ? 'poplar' : 'bush') : r() < 0.55 ? 'round' : r() < 0.6 ? 'poplar' : 'bush', 6 + r() * 7);
      }
    // пальмы вдоль набережной и деревья на улицах
    const R0 = this.roads[0];
    for (let i = R0.from; i < R0.to; i += 5) {
      const p = this.pts[i];
      if (p.z < 900 || this.bridge[i] || this.crossR[i]) continue;
      for (const s of [-1, 1]) {
        const x = p.x + this.side[i].x * s * 18.5, z = p.z + this.side[i].z * s * 18.5;
        if (this.clear(x, z, 1.5) && this.soil(x, z) > 1.5 && !this.padHere(x, z)) add(x, z, 'palm', 8 + r() * 3);
      }
    }
    for (const R of this.roads)
      if (R.walk && R.name !== tr('Северный проспект'))
        for (let i = R.from + 3; i < R.to - 2; i += 5) {
          if (this.crossR[i]) continue;
          for (const s of [-1, 1]) {
            const x = this.pts[i].x + this.side[i].x * s * (R.half + 3.2), z = this.pts[i].z + this.side[i].z * s * (R.half + 3.2);
            if (r() < 0.8 && this.clear(x, z, 0.4) && !this.garages.some((g) => Math.hypot(g.x - x, g.z - z) < 38)) add(x, z, R.k === 'ave' ? 'palm' : 'round', 5 + r() * 2);
          }
        }
    for (const k of this.parks) for (let q = 0; q < 46; q++) {
      const x = lerp(k.x0 + 3, k.x1 - 3, r()), z = lerp(k.z0 + 3, k.z1 - 3, r());
      if (Math.hypot(x - k.cx, z - k.cz) > 17 && this.clear(x, z, 2.5)) add(x, z, r() < 0.5 ? 'round' : r() < 0.6 ? 'poplar' : 'bush', 6 + r() * 4);
    }
    for (const k of this.parks) this.solid({ x: k.cx, z: k.cz, r: 8 }); // фонтан
  }

  // ---------- кратчайший путь по дорогам ----------
  route(x0, z0, x1, z1) {
    const A = this.nearestGlobal(x0, z0).best, Z = this.nearestGlobal(x1, z1).best, dist = new Map([[A, 0]]), prev = new Map(), heap = [[0, A]], done = new Set();
    const push = (d, i, from) => {
      if (d < (dist.get(i) ?? 1e9)) {
        dist.set(i, d);
        prev.set(i, from);
        heap.push([d, i]);
        for (let c = heap.length - 1; c > 0; ) { const p = (c - 1) >> 1; if (heap[p][0] <= heap[c][0]) break; [heap[p], heap[c]] = [heap[c], heap[p]]; c = p; }
      }
    };
    while (heap.length) {
      const [d, i] = heap[0], last = heap.pop();
      if (heap.length) { heap[0] = last; for (let p = 0; ; ) { let c = p * 2 + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[p][0] <= heap[c][0]) break; [heap[p], heap[c]] = [heap[c], heap[p]]; p = c; } }
      if (done.has(i)) continue;
      done.add(i);
      if (i === Z) break;
      const w = 4 * ({ hw: 0.8, ave: 0.92, dirt: 1.5 }[this.roads[this.road[i]].k] || 1);
      for (const s of [-1, 1]) { const j = this.step(i, s); if (j !== i) push(d + w, j, i); }
      if (this.nodeAt[i]) for (const j of this.nodes[this.nodeAt[i]]) if (j !== i) push(d + 0.5, j, i);
    }
    const out = [];
    for (let i = Z; i !== undefined; i = prev.get(i)) out.push(i);
    return out.reverse();
  }
}
