// Геометрия трассы: осевая линия, проекция точки на дорогу, стартовая решётка. Внешний вид — в world.js.
import * as THREE from 'three';

// Размеры трассы (метры)
export const ROAD_HALF = 8;   // половина ширины асфальта
export const CURB_W = 1.6;    // ширина поребрика / обочины
export const WALL = 15;       // расстояние от центра до отбойника

// Опорные точки замкнутых трасс: [x, высота, z]
export const MAPS = {
  city: { name: 'Ночной город', powers: true },
  day: { name: 'Горная дорога', powers: false },
};
export const cleanMap = (v) => (v === 'day' || v === 'city' ? v : 'day');
const CITY = [
  [-130, 0, -205], [0, 0, -207], [120, 0, -203], [215, 2, -185], [272, 6, -115], [282, 9, -10], [258, 8, 85], [185, 3, 128],
  [95, 0, 108], [40, 0, 40], [-32, 0, 18], [-82, 0, 78], [-92, 0, 170], [-150, 0, 232], [-240, 0, 222], [-296, 0, 150],
  [-306, 0, 40], [-306, 0, -80], [-270, 0, -175], [-205, 0, -204],
];
const CONTROL = [
  [-200, 0, -150], [0, 2, -175], [200, 6, -150], [285, 10, -60], [265, 13, 60],
  [180, 9, 125], [100, 4, 95], [35, 2, 150], [60, 6, 240], [-40, 11, 285],
  [-185, 8, 235], [-265, 4, 120], [-235, 1, 10], [-285, 0, -85],
];

export function smoothstep(a, b, x) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

export class Track {
  constructor(map = 'day') {
    this.load(map);
  }

  // сменить карту на месте: все, кто держит эту трассу, сразу едут по новой
  load(map) {
    this.map = map;
    this.botLine = null;
    const pts = (map === 'city' ? CITY : CONTROL).map(([x, y, z]) => new THREE.Vector3(x, y, z));
    this.curve = new THREE.CatmullRomCurve3(pts, true, 'centripetal');
    this.length = this.curve.getLength();
    const N = (this.N = Math.round(this.length / 1.5));
    this.seg = this.length / N;
    this.pts = this.curve.getSpacedPoints(N).slice(0, N);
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

  // Точка на трассе: индекс i, смещение off от осевой, подъём dy
  at(i, off, dy = 0) {
    const p = this.pts[i], s = this.side[i];
    return new THREE.Vector3(p.x + s.x * off, p.y + dy, p.z + s.z * off);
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
    if (hint < 0 || bd > 900) {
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
