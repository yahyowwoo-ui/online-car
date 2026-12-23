// Геометрия трассы: осевая линия, проекция точки на дорогу, стартовая решётка. Внешний вид — в world.js.
import * as THREE from 'three';

// Размеры трассы (метры)
export const ROAD_HALF = 8;   // половина ширины асфальта
export const CURB_W = 1.6;    // ширина поребрика / обочины
export const WALL = 15;       // расстояние от центра до отбойника

// Карты. control — опорные точки замкнутой трассы [x, высота, z];
// tunnel — дорога уходит под землю: [начало спуска, под землёй, конец, выехали]; ramps — трамплины: начало, смещение от середины, ширина, длина, высота
export const MAPS = {
  day: {
    name: 'Горная долина',
    control: [
      [-200, 0, -150], [0, 2, -175], [200, 6, -150], [285, 10, -60], [265, 13, 60],
      [180, 9, 125], [100, 4, 95], [35, 2, 150], [60, 6, 240], [-40, 11, 285],
      [-185, 8, 235], [-265, 4, 120], [-235, 1, 10], [-285, 0, -85],
    ],
    tunnel: { a: 735, in: 782, out: 888, b: 935, depth: 7 },
    ramps: [
      { i: 192, off: -3.7, w: 5.4, len: 11, h: 1.7 },
      { i: 218, off: 3.7, w: 5.4, len: 11, h: 1.7 },
      { i: 966, off: 0, w: 6, len: 10, h: 1.3 },
    ],
  },
  canyon: {
    name: 'Красный каньон',
    control: [
      [-230, 0, -150], [-40, 0, -175], [150, 4, -170], [290, 12, -110], [300, 20, 10], [190, 22, 60],
      [130, 16, 140], [215, 12, 230], [170, 14, 330], [30, 18, 350], [-60, 14, 260], [-50, 8, 140],
      [-150, 5, 70], [-260, 6, 130], [-370, 4, 90], [-390, 1, -30], [-330, 0, -120],
    ],
    tunnel: { a: 1268, in: 1304, out: 1392, b: 1428, depth: 6 },
    ramps: [
      { i: 205, off: 3.7, w: 5.4, len: 11, h: 1.8 },
      { i: 236, off: -3.7, w: 5.4, len: 11, h: 1.8 },
      { i: 798, off: 0, w: 6, len: 10, h: 1.3 },
    ],
  },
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
    const TUNNEL = (this.tunnel = this.map.tunnel);
    const pts = this.map.control.map(([x, y, z]) => new THREE.Vector3(x, y, z));
    this.curve = new THREE.CatmullRomCurve3(pts, true, 'centripetal');
    this.length = this.curve.getLength();
    const N = (this.N = Math.round(this.length / 1.5));
    this.seg = this.length / N;
    this.pts = this.curve.getSpacedPoints(N).slice(0, N);
    if (TUNNEL.depth) for (let i = 0; i < N; i++) this.pts[i].y -= TUNNEL.depth * smoothstep(TUNNEL.a, TUNNEL.in + 8, i) * (1 - smoothstep(TUNNEL.out - 8, TUNNEL.b, i));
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


  // высота трамплина под точкой трассы (0 — ровная дорога)
  rampAt(i, along, off) {
    for (const r of this.map.ramps) {
      const s = (i - r.i) * this.seg + along;
      if (s <= 0 || s >= r.len) continue;
      const side = r.w / 2 - Math.abs(off - r.off);
      if (side <= 0) continue;
      return r.h * (s / r.len) ** 1.25 * Math.min(1, side / 0.5);
    }
    return 0;
  }
  // под землёй ли эта точка трассы
  under(i) {
    return i >= this.tunnel.in && i <= this.tunnel.out && this.tunnel.depth > 0;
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
