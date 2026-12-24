// Геометрия трассы: осевая линия, проекция точки на дорогу, стартовая решётка. Внешний вид — в world.js.
import { tr } from './lang.js';
import * as THREE from 'three';

// Размеры трассы (метры)
export let ROAD_HALF = 8;   // половина ширины асфальта
export const CURB_W = 1.6;    // ширина поребрика / обочины
export let WALL = 15;       // расстояние от центра до отбойника
// на больших картах дорога шире; игра зовёт это при смене карты (на сервере ширину берём из самой трассы)
export function useRoad(track) {
  ROAD_HALF = track.half;
  WALL = track.wall;
}

// Карты. control — опорные точки замкнутой трассы [x, высота, z];
// tunnels — дорога уходит под землю: начало спуска, под землёй, конец, выехали; dark — чёрный ход без света, split — развилка со стеной посередине;
// ramps — трамплины: начало, смещение от середины, ширина, длина, высота; pads — полосы, где копится нитро;
// half — половина ширины асфальта; wall — расстояние до отбойника в узких местах (старт, тоннель, город), open — на просторе; grip — сцепление (1 — сухой асфальт); laps — кругов в гонке
export const MAPS = {
  day: {
    name: tr('Горная долина'),
    about: tr('Город, горы, поля, подземка'),
    half: 10, wall: 17, open: 42, city: 205,
    control: [
      [-200, 0, -150], [0, 2, -175], [200, 6, -150], [285, 10, -60], [265, 13, 60],
      [180, 9, 125], [100, 4, 95], [35, 2, 150], [60, 6, 240], [-40, 11, 285],
      [-185, 8, 235], [-265, 4, 120], [-235, 1, 10], [-285, 0, -85],
    ],
    tunnels: [{ a: 735, in: 782, out: 888, b: 935, depth: 7 }],
    ramps: [
      { i: 192, off: -3.7, w: 5.4, len: 11, h: 1.7 },
      { i: 218, off: 3.7, w: 5.4, len: 11, h: 1.7 },
      { i: 966, off: 0, w: 6, len: 10, h: 1.3 },
    ],
  },
  canyon: {
    name: tr('Красный каньон'),
    about: tr('Скалы, арки, пустыня, подземка'),
    half: 10, wall: 17, open: 44, narrow: [120, 640, 1090],
    control: [
      [-230, 0, -150], [-40, 0, -175], [150, 4, -170], [290, 12, -110], [300, 20, 10], [190, 22, 60],
      [130, 16, 140], [215, 12, 230], [170, 14, 330], [30, 18, 350], [-60, 14, 260], [-50, 8, 140],
      [-150, 5, 70], [-260, 6, 130], [-370, 4, 90], [-390, 1, -30], [-330, 0, -120],
    ],
    tunnels: [{ a: 1268, in: 1304, out: 1392, b: 1428, depth: 6 }],
    ramps: [
      { i: 205, off: 3.7, w: 5.4, len: 11, h: 1.8 },
      { i: 236, off: -3.7, w: 5.4, len: 11, h: 1.8 },
      { i: 798, off: 0, w: 6, len: 10, h: 1.3 },
    ],
  },
  snow: {
    name: tr('Снежный перевал'),
    about: tr('Снежные поля, скользко, чёрный ход'),
    half: 12, wall: 19, open: 54, grip: 0.74, laps: 2,
    control: [[-290,0,-215], [-80,4,-240], [120,10,-200], [300,16,-240], [430,22,-120], [390,30,30], [240,34,70], [205,30,200], [340,24,310], [260,18,430], [60,16,400], [-60,22,260], [-180,26,330], [-340,16,300], [-450,8,150], [-370,4,20], [-420,0,-110]],
    tunnels: [
      { a: 1424, in: 1460, out: 1592, b: 1628, depth: 7, dark: true, split: true },
    ],
    ramps: [
      { i: 190, off: -5, w: 6.4, len: 11, h: 1.7 },
      { i: 224, off: 5, w: 6.4, len: 11, h: 1.7 },
      { i: 1096, off: 0, w: 6.4, len: 11, h: 1.3 },
    ],
    pads: [
      { i: 90, off: 0, w: 4.6, len: 36 },
      { i: 1500, off: -5.8, w: 4.6, len: 36 },
      { i: 330, off: 5, w: 4.6, len: 36 },
    ],
  },
  drift: {
    name: tr('Осенний серпантин'),
    about: tr('Дрифт, развороты, чёрный ход'),
    half: 12, wall: 19, open: 46, grip: 0.92, laps: 2,
    control: [[-260,0,-200], [0,2,-220], [240,6,-200], [310,10,-130], [230,14,-60], [0,18,-70], [-130,22,-50], [-160,26,20], [-90,30,85], [80,34,70], [240,38,70], [320,40,140], [250,38,215], [60,32,205], [-100,26,225], [-250,18,190], [-340,10,60], [-350,4,-90]],
    tunnels: [
      { a: 1304, in: 1340, out: 1500, b: 1536, depth: 7, dark: true, split: true },
    ],
    ramps: [
      { i: 150, off: 5, w: 6.4, len: 11, h: 1.7 },
      { i: 560, off: 0, w: 6.4, len: 11, h: 1.3 },
      { i: 930, off: -5, w: 6.4, len: 11, h: 1.5 },
      { i: 1660, off: 5, w: 6.4, len: 11, h: 1.7 },
    ],
    pads: [
      { i: 60, off: 0, w: 4.6, len: 36 },
      { i: 1390, off: 5.8, w: 4.6, len: 36 },
      { i: 1010, off: 0, w: 4.6, len: 36 },
      { i: 1760, off: -4, w: 4.6, len: 36 },
    ],
  },
  peak: {
    name: tr('Горная вершина'),
    about: tr('Подъём, луга, 2 чёрных хода'),
    half: 12, wall: 19, open: 54, laps: 2,
    control: [[-320,0,-260], [-60,8,-300], [200,22,-280], [400,38,-180], [430,52,20], [290,62,110], [110,68,50], [-20,70,150], [60,66,300], [240,58,350], [270,46,490], [70,36,540], [-140,28,450], [-250,22,300], [-420,14,260], [-490,8,60], [-450,2,-140]],
    tunnels: [
      { a: 1400, in: 1436, out: 1560, b: 1596, depth: 7, dark: true, split: true },
      { a: 1960, in: 1994, out: 2090, b: 2124, depth: 6, dark: true },
    ],
    ramps: [
      { i: 190, off: -5, w: 6.4, len: 11, h: 1.7 },
      { i: 226, off: 5, w: 6.4, len: 11, h: 1.7 },
      { i: 1664, off: 0, w: 6.4, len: 11, h: 1.7 },
      { i: 2180, off: -4, w: 6.4, len: 11, h: 1.7 },
    ],
    pads: [
      { i: 420, off: 0, w: 4.6, len: 36 },
      { i: 1480, off: -5.8, w: 4.6, len: 36 },
      { i: 2030, off: 0, w: 4.6, len: 36 },
    ],
  },
  coast: {
    name: tr('Дальний берег'),
    about: tr('Море, скорость, самые большие поля'),
    half: 13, wall: 20, open: 64, laps: 2,
    control: [[-600,0,-300], [-300,2,-380], [0,4,-330], [260,8,-400], [560,10,-340], [700,8,-120], [620,6,80], [420,10,130], [380,14,300], [560,12,460], [420,8,620], [120,6,580], [-60,10,420], [-260,12,470], [-460,8,600], [-680,4,480], [-640,2,240], [-460,4,100], [-560,2,-60], [-720,0,-160]],
    tunnels: [
      { a: 1640, in: 1676, out: 1830, b: 1866, depth: 7, dark: true, split: true },
      { a: 2130, in: 2164, out: 2270, b: 2304, depth: 6, dark: true },
    ],
    ramps: [
      { i: 260, off: -5.5, w: 6.4, len: 11, h: 1.7 },
      { i: 296, off: 5.5, w: 6.4, len: 11, h: 1.7 },
      { i: 800, off: 0, w: 6.4, len: 11, h: 2 },
      { i: 1946, off: 0, w: 6.4, len: 11, h: 1.7 },
      { i: 2430, off: 4, w: 6.4, len: 11, h: 1.7 },
    ],
    pads: [
      { i: 120, off: 0, w: 4.6, len: 36 },
      { i: 620, off: -5, w: 4.6, len: 36 },
      { i: 1740, off: 5.8, w: 4.6, len: 36 },
      { i: 2210, off: 0, w: 4.6, len: 36 },
      { i: 2920, off: 0, w: 4.6, len: 36 },
    ],
  },
};
MAPS.city = {
  name: tr('Город у моря'),
  about: tr('Небоскрёбы, мост над морем, пляж'),
  half: 13, wall: 21, open: 58, laps: 2,
  sea: { x: 150, z: -1130, r: 720 },
  control: [[-420, 3, -330], [-200, 3, -360], [0, 4, -370], [180, 9, -430], [330, 14, -560], [500, 14, -610], [650, 10, -510], [690, 6, -330], [620, 5, -160], [460, 6, -80], [440, 6, 60], [560, 8, 170], [510, 10, 320], [320, 9, 340], [190, 8, 215], [40, 8, 180], [-60, 8, 300], [-220, 7, 350], [-390, 6, 260], [-370, 5, 90], [-480, 4, -20], [-570, 3, -190]],
  bridge: { a: 430, b: 712 }, // дорога идёт по мосту: земля и вода остаются внизу
  streets: [[1010, 1400], [1840, 2230]], // улицы между домами: забор близко
  tunnels: [{ a: 1636, in: 1670, out: 1770, b: 1804, depth: 7, dark: true, split: true }],
  ramps: [
    { i: 230, off: -5.5, w: 6.4, len: 11, h: 1.7 },
    { i: 266, off: 5.5, w: 6.4, len: 11, h: 1.7 },
    { i: 930, off: 0, w: 6.4, len: 11, h: 1.8 },
    { i: 1545, off: 4, w: 6.4, len: 11, h: 1.6 },
    { i: 2400, off: -4, w: 6.4, len: 11, h: 1.8 },
  ],
  pads: [
    { i: 110, off: 0, w: 4.6, len: 36 },
    { i: 470, off: 0, w: 4.6, len: 36 },
    { i: 620, off: 6, w: 4.6, len: 36 },
    { i: 1700, off: -5.8, w: 4.6, len: 36 },
    { i: 2090, off: 0, w: 4.6, len: 36 },
    { i: 2590, off: 0, w: 4.6, len: 36 },
  ],
};
export const MAP_IDS = Object.keys(MAPS);

export function smoothstep(a, b, x) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

export class Track {
  constructor(mapId = 'day') {
    this.id = MAPS[mapId] ? mapId : 'day';
    this.map = MAPS[this.id];
    this.tunnels = this.map.tunnels;
    this.ramps = this.map.ramps.slice();
    this.pads = (this.map.pads || []).slice();
    this.open = this.map.open || this.map.wall || 15;
    this.half = this.map.half || 8;
    this.wall = this.map.wall || 15;
    this.grip = this.map.grip || 1;
    this.laps = this.map.laps || 3;
    const pts = this.map.control.map(([x, y, z]) => new THREE.Vector3(x, y, z));
    this.curve = new THREE.CatmullRomCurve3(pts, true, 'centripetal');
    this.length = this.curve.getLength();
    const N = (this.N = Math.round(this.length / 1.5));
    this.seg = this.length / N;
    this.pts = this.curve.getSpacedPoints(N).slice(0, N);
    for (const T of this.tunnels) for (let i = T.a; i <= T.b; i++) this.pts[i].y -= T.depth * smoothstep(T.a, T.in + 8, i) * (1 - smoothstep(T.out - 8, T.b, i));
    this.tan = [];
    this.side = [];
    for (let i = 0; i < N; i++) {
      const a = this.pts[(i - 1 + N) % N];
      const b = this.pts[(i + 1) % N];
      const t = new THREE.Vector3(b.x - a.x, 0, b.z - a.z).normalize();
      this.tan.push(t);
      this.side.push(new THREE.Vector3(t.z, 0, -t.x));
    }
    // кривизна (1/радиус, знак: >0 — поворот налево) и «насколько это поворот» 0..1
    const yawOf = (t) => Math.atan2(t.x, t.z);
    this.curv = [];
    for (let i = 0; i < N; i++) {
      const a = yawOf(this.tan[(i + 3) % N]) - yawOf(this.tan[(i - 3 + N) % N]);
      this.curv.push(Math.atan2(Math.sin(a), Math.cos(a)) / (6 * this.seg));
    }
    this.corner = this.curv.map((_, i) => {
      let m = 0;
      for (let k = -14; k <= 14; k++) m = Math.max(m, Math.abs(this.curv[(i + k + N) % N]));
      return smoothstep(1 / 110, 1 / 55, m);
    });

    this.edges = [this.room(1), this.room(-1)];
    this.fields();
    this.reach = (this.open + 10) ** 2;

    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity, minY = Infinity;
    for (const p of this.pts) {
      minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x);
      minZ = Math.min(minZ, p.z); maxZ = Math.max(maxZ, p.z);
      minY = Math.min(minY, p.y);
    }
    this.bounds = { minX, maxX, minZ, maxZ };
    this.cx = (minX + maxX) / 2;
    this.cz = (minZ + maxZ) / 2;
    this.groundY = minY - 0.6;
  }

  // Простор: насколько далеко отбойник с одной стороны дороги (sd = 1 или -1) в каждой точке.
  // Сужается у старта, тоннелей и города, внутри крутых поворотов и там, где рядом другой участок трассы.
  room(sd) {
    const { N, pts, side, curv, map, wall, open } = this, e = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      let w = open;
      if (i < 24 || i > N - 36 || i < (map.city || 0)) w = wall;
      if (this.tunnels.some((t) => i > t.in - 24 && i < t.out + 24)) w = wall;
      if ((map.streets || []).some(([a, b]) => i > a && i < b) || this.onBridge(i, 12)) w = wall;
      if ((map.narrow || []).some((k) => Math.abs(i - k) < 16)) w = wall;
      if (curv[i] * sd > 1e-4) w = Math.min(w, 0.78 / (curv[i] * sd) - 3);
      if (w > wall)
        for (let j = 0; j < N; j += 3) {
          if (Math.min(Math.abs(i - j), N - Math.abs(i - j)) < 40) continue;
          const dx = pts[j].x - pts[i].x, dz = pts[j].z - pts[i].z, d = Math.hypot(dx, dz);
          if (d < open * 2 + 24 && (dx * side[i].x + dz * side[i].z) * sd > d * 0.35) w = Math.min(w, d / 2 - 10);
        }
      e[i] = Math.max(wall, w);
    }
    // забор отходит плавно
    const step = this.seg * 0.32;
    for (let k = 1; k < 2 * N; k++) e[k % N] = Math.min(e[k % N], e[(k - 1) % N] + step);
    for (let k = 2 * N; k > 0; k--) e[k % N] = Math.min(e[k % N], e[(k + 1) % N] + step);
    return e;
  }
  // расстояние до отбойника в точке i с той стороны, куда смотрит знак off
  edgeAt(i, off, along = 0) {
    const e = this.edges[off < 0 ? 1 : 0], n = e[(i + (along < 0 ? -1 : 1) + this.N) % this.N];
    return e[i] + (n - e[i]) * Math.min(1, Math.abs(along) / this.seg);
  }
  // на полях — свои трамплины и полосы нитро
  fields() {
    for (let i = 60, k = 0; i < this.N - 60; i += 70, k++) {
      const sd = k % 2 ? 1 : -1, w = Math.min(this.edgeAt(i, sd), this.edgeAt(i + 12, sd));
      if (w < this.half + 20) continue;
      const off = sd * (this.half + (w - this.half) * (0.42 + ((k * 7) % 5) * 0.05));
      if (k % 3 === 2) this.pads.push({ i, off, w: 6, len: 36 });
      else this.ramps.push({ i, off, w: 7.5, len: 12, h: 1.6 + ((k * 3) % 4) * 0.25 });
    }
    this.ramps.sort((a, b) => a.i - b.i);
  }

  // Точка на трассе: индекс i, смещение off от осевой, подъём dy
  at(i, off, dy = 0) {
    const p = this.pts[i], s = this.side[i];
    return new THREE.Vector3(p.x + s.x * off, p.y + dy, p.z + s.z * off);
  }


  // Трамплин рядом с точкой: r — сам трамплин, s — сколько метров от его начала, d — насколько в стороне от его середины
  rampNear(i, along, off, before = 0, after = 0, side = 0) {
    for (const r of this.ramps) {
      const s = (i - r.i) * this.seg + along;
      if (s > -before && s < r.len + after && Math.abs(off - r.off) < r.w / 2 + side) return { r, s, d: off - r.off };
    }
    return null;
  }
  // высота его поверхности; за краем продолжаем наклон — пока задние колёса ещё на трамплине
  rampH(r, s) {
    if (s <= 0) return 0;
    return s <= r.len ? r.h * (s / r.len) ** 1.25 : r.h * (1 + (1.25 * (s - r.len)) / r.len);
  }
  rampAt(i, along, off) {
    const n = this.rampNear(i, along, off);
    return n ? this.rampH(n.r, n.s) : 0;
  }
  // на мосту ли эта точка (pad — с запасом в обе стороны)
  onBridge(i, pad = 0) {
    const b = this.map.bridge;
    return !!b && i >= b.a - pad && i <= b.b + pad;
  }
  // под землёй ли эта точка трассы
  under(i) {
    return this.tunnels.find((t) => i >= t.in && i <= t.out);
  }
  // стена посередине чёрного хода: половина её толщины в точке i (0 — стены нет); нос клином, чтобы не биться в лоб
  splitAt(i) {
    const t = this.under(i);
    return t && t.split ? 1 * Math.max(0, Math.min(1, (i - t.in - 10) / 9, (t.out - 10 - i) / 9)) : 0;
  }
  // скоро развилка: боты заранее выбирают сторону
  splitAhead(i) {
    return this.tunnels.some((t) => t.split && i > t.in - 45 && i < t.out - 6);
  }
  // полоса нитро
  padAt(i, along, off) {
    return this.pads.some((p) => {
      const s = (i - p.i) * this.seg + along;
      return s > 0 && s < p.len && Math.abs(off - p.off) < p.w / 2;
    });
  }

  // Поребрик есть только в поворотах (на прямых — гладкая обочина)
  isCurb(i) {
    return this.corner[i] > 0.3;
  }

  // Проекция точки (x,z) на трассу. hint — индекс с прошлого кадра для быстрого поиска.
  project(x, z, hint = -1) {
    const N = this.N;
    let best = 0, bd = Infinity;
    if (hint >= 0) {
      for (let k = -30; k <= 30; k++) {
        const i = (hint + k + N) % N;
        const p = this.pts[i];
        const d = (p.x - x) ** 2 + (p.z - z) ** 2;
        if (d < bd) { bd = d; best = i; }
      }
    }
    if (hint < 0 || bd > this.reach) {
      ({ best, bd } = this.nearestGlobal(x, z));
    }
    const p = this.pts[best], t = this.tan[best], s = this.side[best];
    const dx = x - p.x, dz = z - p.z;
    const along = dx * t.x + dz * t.z;
    const off = dx * s.x + dz * s.z;
    const nxt = this.pts[(best + 1) % N], prv = this.pts[(best - 1 + N) % N];
    const slope = (nxt.y - prv.y) / (2 * this.seg);
    return { i: best, off, along, y: p.y + slope * along, slope, t, s };
  }

  nearestGlobal(x, z) {
    const N = this.N;
    let best = 0, bd = Infinity;
    for (let i = 0; i < N; i += 4) {
      const p = this.pts[i];
      const d = (p.x - x) ** 2 + (p.z - z) ** 2;
      if (d < bd) { bd = d; best = i; }
    }
    const c = best;
    for (let k = -4; k <= 4; k++) {
      const i = (c + k + N) % N;
      const p = this.pts[i];
      const d = (p.x - x) ** 2 + (p.z - z) ** 2;
      if (d < bd) { bd = d; best = i; }
    }
    return { best, bd };
  }

  // Место на стартовой решётке (за линией старта)
  gridPose(slot) {
    const row = Math.floor(slot / 2), col = slot % 2;
    const back = 8 + row * 9;
    const i = (((-Math.round(back / this.seg)) % this.N) + this.N) % this.N;
    const t = this.tan[i];
    return { pos: this.at(i, col ? 3.4 : -3.4, 0), yaw: Math.atan2(t.x, t.z), i };
  }

  // Участки трассы, где выполняется условие (для поребриков и шевронов)
  ranges(test) {
    const N = this.N, out = [];
    let start = -1;
    for (let k = 0; k <= N; k++) {
      const ok = k < N && test(k);
      if (ok && start < 0) start = k;
      if (!ok && start >= 0) {
        out.push([start, k - start]);
        start = -1;
      }
    }
    return out;
  }
}
