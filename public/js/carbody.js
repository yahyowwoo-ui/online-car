// Гладкий кузов машины, построенный «лофтом»: вдоль машины через каждые ~3.5 см
// ставится поперечное сечение-суперэллипс (скруглённый прямоугольник). У сечения меняются
// ширина (скругление углов в плане, расширение над колёсами), высота (капот → крыша → багажник)
// и завал боковины к крыше. Так получаются покатые плечи, «живые» блики на лаке и выразительные
// арки вместо плоских бортов, выдавленных из силуэта.
//
// Геометрия одной модели строится один раз и кэшируется (общая для всех машин этой модели).
import * as THREE from 'three';

// ---------- настройки формы (общие для всех машин) ----------
export const BODY_SHAPE = {
  step: 0.065, // м между сечениями вдоль машины
  segs: 40, // точек в сечении кузова
  nTop: 4.2, // «квадратность» верхней половины сечения (больше — острее плечи)
  nBot: 7, // нижняя половина: почти плоское днище
  tumble: 0.07, // завал боковины к крыше (доля ширины)
  frontCorner: [0.26, 0.36], // скругление передних углов в плане: [по ширине, по длине], м
  rearCorner: [0.17, 0.16],
  flareFront: 0.04, // насколько передние арки выступают над колёсами, м
  flareRear: 0.06, // задние — шире («мускулистые бёдра»)
  cabinWidth: 0.82, // ширина «домика» относительно кузова
  cabinTumble: 0.2,
  roofPhi: 0.95, // граница стекла и крыши в сечении «домика» (меньше — крыша шире)
};

// Высота линии в точке z; pts — [z, y] спереди назад. Смесь линейной и S-образной интерполяции
// сглаживает изломы капота, лобового и заднего стекла.
export function lineY(pts, z) {
  if (z >= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    const [z1, y1] = pts[i];
    if (z >= z1) {
      const [z0, y0] = pts[i - 1];
      const t = (z0 - z) / (z0 - z1 || 1);
      return y0 + (y1 - y0) * (0.45 * t + 0.55 * t * t * (3 - 2 * t));
    }
  }
  return pts[pts.length - 1][1];
}

// Точка сечения по углу phi (−π/2 — низ по центру, 0 — правый борт, π/2 — крыша)
function secPoint(S, phi, out) {
  const c = Math.cos(phi), s = Math.sin(phi);
  const e = 2 / (s >= 0 ? S.nT : S.nB);
  const cx = Math.sign(c) * Math.abs(c) ** e;
  const sy = Math.sign(s) * Math.abs(s) ** e;
  const yc = (S.yb + S.yt) / 2, hh = (S.yt - S.yb) / 2;
  const x = S.hw * cx * (1 - S.tum * Math.max(0, sy));
  let y = yc + hh * sy;
  // колёсная ниша: снаружи (над колесом) низ сечения поднимается до дуги арки
  if (S.yArch && Math.abs(x) > S.xIn && y < S.yArch) y = S.yArch;
  out[0] = x;
  out[1] = y;
}

// Половина ширины сечения на высоте y (для крепления зеркал, ручек, полос ливреи)
export function surfX(S, y) {
  const yc = (S.yb + S.yt) / 2, hh = (S.yt - S.yb) / 2;
  const sy = THREE.MathUtils.clamp((y - yc) / hh, -1, 1);
  const n = sy >= 0 ? S.nT : S.nB;
  const s = Math.abs(sy) ** (n / 2);
  const c = Math.sqrt(Math.max(0, 1 - s * s));
  return S.hw * c ** (2 / n) * (1 - S.tum * Math.max(0, sy));
}

// Лофт по станциям zs (спереди назад). closed — замкнутое сечение с торцами;
// иначе открытая полоса phi0..phi1 (крыша, стойки). Нормали направлены наружу.
export function loft(zs, secFn, { segs = 48, phi0 = -Math.PI / 2, phi1 = Math.PI * 1.5, closed = true } = {}) {
  const ring = closed ? segs : segs + 1;
  const pos = [], idx = [], p = [0, 0];
  for (const z of zs) {
    const S = secFn(z);
    for (let j = 0; j < ring; j++) {
      secPoint(S, phi0 + ((phi1 - phi0) * j) / segs, p);
      pos.push(p[0], p[1], z);
    }
  }
  for (let i = 0; i < zs.length - 1; i++) {
    for (let j = 0; j < segs; j++) {
      const a = i * ring + j, b = i * ring + ((j + 1) % ring), c = a + ring, d = b + ring;
      idx.push(a, c, b, b, c, d);
    }
  }
  if (closed) {
    // торцы — отдельные вершины, чтобы нормали борта не «размывались» на бампер
    for (const [i, front] of [[0, true], [zs.length - 1, false]]) {
      const base = pos.length / 3;
      let cx = 0, cy = 0;
      for (let j = 0; j < ring; j++) {
        const k = (i * ring + j) * 3;
        pos.push(pos[k], pos[k + 1], pos[k + 2]);
        cx += pos[k];
        cy += pos[k + 1];
      }
      pos.push(cx / ring, cy / ring, zs[i]);
      const ctr = base + ring;
      for (let j = 0; j < ring; j++) {
        const a = base + j, b = base + ((j + 1) % ring);
        if (front) idx.push(ctr, a, b);
        else idx.push(ctr, b, a);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export function stations(z0, z1, step) {
  const n = Math.max(2, Math.ceil((z0 - z1) / step));
  const zs = [];
  for (let i = 0; i <= n; i++) zs.push(z0 + ((z1 - z0) * i) / n);
  return zs;
}

const cache = new Map();

// Форма кузова по спецификации модели. Возвращает геометрии и функции сечений
// (для точной посадки деталей на поверхность).
export function sedanShape(id, S) {
  if (cache.has(id)) return cache.get(id);
  const B = BODY_SHAPE;
  const { L, W, wb } = S;
  const h = L / 2;
  const zf = wb / 2 + 0.02, zr = -wb / 2;
  const coupe = S.cab !== 'sedan';
  // верхняя линия кузова: бампер → капот → линия окон → крышка багажника
  const top = S.top || [
    [h, 0.66], [h - 0.08, 0.76], [h - 0.26, 0.84], [h * 0.42, 0.95],
    [-h * 0.55, 1.0], [-h * 0.8, 1.03], [-h * 0.95, 1.0], [-h, 0.88],
  ];
  const bottom = [[h, 0.31], [h - 0.28, 0.26], [-h + 0.32, 0.27], [-h, 0.33]];
  const arches = [{ z: zf, y: 0.36, r: 0.45, flare: B.flareFront }, { z: zr, y: 0.36, r: 0.45, flare: B.flareRear }];
  const base = W / 2 - 0.06;
  const [fx, fz] = B.frontCorner, [rx, rz] = B.rearCorner;

  const planHW = (z) => {
    let hw = base;
    const dF = z - (h - fz), dR = -h + rz - z;
    if (dF > 0) hw = base - fx + fx * Math.sqrt(Math.max(0, 1 - (dF / fz) ** 2));
    if (dR > 0) hw = base - rx + rx * Math.sqrt(Math.max(0, 1 - (dR / rz) ** 2));
    for (const a of arches) {
      const t = (z - a.z) / (a.r + 0.3);
      if (Math.abs(t) < 1) hw += a.flare * (1 - t * t) ** 2;
    }
    return hw;
  };
  const xIn = W / 2 - 0.39; // внутренняя граница колеса: дальше от оси — ниша арки
  const bodySec = (z) => {
    let yArch = 0;
    for (const a of arches) {
      const dz = z - a.z;
      if (Math.abs(dz) < a.r) yArch = Math.max(yArch, a.y + Math.sqrt(a.r * a.r - dz * dz));
    }
    return { hw: planHW(z), yb: lineY(bottom, z), yt: lineY(top, z), nT: B.nTop, nB: B.nBot, tum: B.tumble, xIn, yArch };
  };

  // «домик»: лобовое → крыша → заднее стекло (у купе ниже и длиннее)
  const cabin = S.cabin || {
    sedan: [[h * 0.42, 0.95], [-h * 0.02, 1.4], [-h * 0.36, 1.43], [-h * 0.8, 1.03]],
    coupe: [[h * 0.4, 0.95], [-h * 0.06, 1.34], [-h * 0.32, 1.36], [-h * 0.84, 1.02]],
    gran: [[h * 0.42, 0.95], [-h * 0.03, 1.35], [-h * 0.34, 1.37], [-h * 0.86, 1.02]],
  }[S.cab];
  const cabSec = (z, grow = 0) => {
    const b = bodySec(z);
    return {
      hw: planHW(z) * (S.cabW || B.cabinWidth) + grow, yb: b.yt - 0.14, yt: lineY(cabin, z) + grow,
      nT: 2.8, nB: 6, tum: S.cabTum || B.cabinTumble, xIn: 0, yArch: 0,
    };
  };
  const [c0, c1, c2, c3] = cabin;
  const body = loft(stations(h, -h, B.step), bodySec, { segs: B.segs });
  const glassGeo = loft(stations(c0[0], c3[0], B.step), (z) => cabSec(z), { segs: 24 });
  // крыша и стойки — тонкие полосы поверх стекла (на 6 мм выше)
  const RP = B.roofPhi;
  const strip = (za, zb, p0, p1, segs) => loft(stations(za, zb, B.step), (z) => cabSec(z, 0.006), { segs, phi0: p0, phi1: p1, closed: false });
  const roofGeo = strip(c1[0] + 0.1, c2[0] - 0.12, RP, Math.PI - RP, 24);
  const pillars = [];
  for (const sgn of [1, -1]) {
    const pc = sgn > 0 ? RP : Math.PI - RP;
    pillars.push(strip(c0[0] - 0.02, c1[0] + 0.1, pc - 0.07, pc + 0.07, 3)); // A-стойки
    pillars.push(strip(c2[0] - 0.08, c3[0] + 0.05, Math.min(pc - (coupe ? 0.16 : 0.24) * sgn, pc + 0.05 * sgn), Math.max(pc - (coupe ? 0.16 : 0.24) * sgn, pc + 0.05 * sgn), 4)); // C-стойки
  }
  const shape = { h, zf, zr, arches, top, cabin, bodySec, cabSec, body, glassGeo, roofGeo, pillars, topY: (z) => lineY(top, z) };
  cache.set(id, shape);
  return shape;
}

// Полоса на борту между высотами y1..y2 (ливрея полиции, молдинги, пороги): повторяет изгиб кузова
export function sideBand(shape, sx, za, zb, y1, y2, off = 0.004) {
  const zs = stations(za, zb, 0.05);
  const pos = [], idx = [];
  for (const z of zs) {
    const S = shape.bodySec(z);
    for (const y of [y1, y2]) pos.push(sx * (surfX(S, y) + off), y, z);
  }
  for (let i = 0; i < zs.length - 1; i++) {
    const a = i * 2;
    if (sx < 0) idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    else idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
