// Свои гладкие машины: форма считается кодом, чужих моделей и марок нет.
// Каждая машина — три сетки: корпус (краска, стекло, детали), огни и колесо; плюс упрощённая для дали.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { sedanShape, sideBand, surfX, loft, stations } from './carbody.js';

// линии кузова: [z спереди назад, y]. top — капот и багажник, cabin — стекло и крыша
const line = (h, a) => a.map(([k, y]) => [k * h, y]);
const SPEC = {
  phantom: { L: 4.6, W: 2.04, wb: 2.72, wing: 'big', lamps: 'slit', tail: 'bar', roof: 1,
    top: [[1, 0.54], [0.95, 0.68], [0.8, 0.84], [0.6, 0.9], [0.4, 0.91], [-0.2, 0.94], [-0.6, 0.98], [-0.95, 0.94], [-1, 0.8]], cabin: [[0.48, 0.88], [0.02, 1.17], [-0.22, 1.18], [-0.86, 0.94]] },
  gepard: { L: 4.45, W: 2.0, wb: 2.64, wing: 'lip', lamps: 'round', tail: 'round', roof: 0,
    top: [[1, 0.55], [0.95, 0.7], [0.8, 0.86], [0.6, 0.9], [0.4, 0.91], [-0.3, 0.95], [-0.6, 0.99], [-0.94, 0.92], [-1, 0.76]], cabin: [[0.42, 0.89], [0.0, 1.25], [-0.2, 1.26], [-0.95, 0.9]] },
  buran: { L: 4.85, W: 2.02, wb: 2.84, wing: 'lip', lamps: 'block', tail: 'triple', roof: 0, stripe: 1,
    top: [[1, 0.7], [0.97, 0.82], [0.85, 0.9], [0.3, 0.98], [-0.5, 1.0], [-0.8, 1.04], [-0.96, 1.02], [-1, 0.86]], cabin: [[0.26, 0.96], [-0.12, 1.36], [-0.38, 1.37], [-0.82, 1.02]] },
  molniya: { L: 4.95, W: 1.98, wb: 2.96, wing: 'lip', lamps: 'slit', tail: 'bar', roof: 1, cab: 'gran' },
  shahin: { L: 4.7, W: 1.98, wb: 2.8, wing: 'big', lamps: 'block', tail: 'round', roof: 1, cab: 'coupe' },
  police: { L: 4.95, W: 1.98, wb: 2.96, wing: 'none', lamps: 'block', tail: 'bar', roof: 0, cab: 'sedan', police: 1 },
};
export const SUPER_IDS = Object.keys(SPEC);

const DARK = 0x0b0d12, GLASS = 0x0d141e, METAL = 0x5d646e, HEAD = 0xf2f8ff, TAIL = 0xff1426;

// приводим сетку к одному виду: положение, нормаль, цвет, доля краски
function put(list, geo, hex, paint = 0, m = null) {
  let g = geo.index ? geo.toNonIndexed() : geo.clone();
  if (m) g.applyMatrix4(m);
  for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
  const n = g.attributes.position.count, c = new THREE.Color(hex), col = new Float32Array(n * 3), p = new Float32Array(n).fill(paint);
  for (let i = 0; i < n; i++) col.set([c.r, c.g, c.b], i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setAttribute('_paint', new THREE.BufferAttribute(p, 1));
  list.push(g);
}
const at = (x, y, z, rx = 0, ry = 0, rz = 0) => new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(x, y, z);
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);

// колесо: шина, обод, спицы; наружная сторона — +X
const R = 0.37;
function wheelGeo() {
  const l = [], X = (g) => g.rotateZ(Math.PI / 2);
  put(l, X(new THREE.CylinderGeometry(R, R, 0.27, 22, 1, true)), 0x0c0c0e);
  put(l, new THREE.RingGeometry(0.28, R, 22).rotateY(Math.PI / 2).translate(0.135, 0, 0), 0x131316);
  put(l, new THREE.CircleGeometry(0.28, 18).rotateY(Math.PI / 2).translate(0.05, 0, 0), 0x08090b);
  put(l, new THREE.RingGeometry(0.245, 0.285, 22).rotateY(Math.PI / 2).translate(0.137, 0, 0), 0xb9c0ca);
  put(l, X(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 8)).translate(0.115, 0, 0), 0xb9c0ca);
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * Math.PI * 2 + (k % 2 ? 0.13 : -0.13);
    put(l, box(0.03, 0.21, 0.032), 0xa4acb8, 0, new THREE.Matrix4().makeRotationX(a).multiply(at(0.12, 0.155, 0)));
  }
  put(l, box(0.05, 0.13, 0.07), 0xd21f2c, 0, at(0.07, 0.17, 0.07));
  return mergeGeometries(l);
}
let wheel = null;

export function buildSuper(id) {
  const S = { cab: 'coupe', ...SPEC[id] }, h = S.L / 2, W = S.W;
  if (S.top) S.top = line(h, S.top);
  if (Array.isArray(S.cabin)) S.cabin = line(h, S.cabin);
  const sh = sedanShape(id, S), body = [], glow = [];
  const side = (z, y) => surfX(sh.bodySec(z), y), [c0, c1, c2, c3] = sh.cabin;

  put(body, sh.body, 0xffffff, 1);
  put(body, sh.glassGeo, GLASS);
  put(body, sh.roofGeo, S.roof ? DARK : 0xffffff, S.roof ? 0 : 1);
  for (const p of sh.pillars) put(body, p, S.roof ? DARK : 0xffffff, S.roof ? 0 : 1);
  for (const a of sh.arches) put(body, new THREE.CylinderGeometry(a.r - 0.01, a.r - 0.01, W - 0.25, 12, 1, true, 0, Math.PI).rotateZ(Math.PI / 2).scale(1, 1, 1), 0x050506, 0, at(0, a.y, a.z));

  for (const s of [-1, 1]) {
    // пороги, зеркала, воздухозаборники в бортах
    put(body, sideBand(sh, s, sh.zf - 0.52, sh.zr + 0.52, 0.27, 0.4, 0.008), DARK);
    const mz = c0[0] - 0.62, my = sh.topY(mz) + 0.1, mx = surfX(sh.cabSec(mz), my);
    put(body, box(0.16, 0.025, 0.05), DARK, 0, at(s * (mx + 0.05), my - 0.02, mz));
    put(body, new THREE.SphereGeometry(0.1, 10, 6).scale(1.1, 0.55, 0.7), 0xffffff, 1, at(s * (mx + 0.17), my, mz));
    put(body, sideBand(sh, s, sh.zr + 1.0, sh.zr + 0.58, 0.55, 0.78, 0.006), DARK);
    // вертикальные заборники по краям переднего бампера
    put(body, box(0.3, 0.16, 0.1), DARK, 0, at(s * 0.62, 0.42, h - 0.06, 0, s * 0.28));

    // фары
    const lz = h - 0.2, ly = sh.topY(lz) - 0.1, lx = s * 0.63;
    put(body, box(0.44, 0.13, 0.12), DARK, 0, at(lx, ly, lz + 0.02, -0.2, s * 0.42));
    if (S.lamps === 'round') for (const q of [-0.1, 0.1]) put(glow, new THREE.CircleGeometry(0.055, 12), HEAD, 0, at(lx + q * s, ly, lz + 0.1 - q * 0.45, -0.2, s * 0.42));
    else if (S.lamps === 'slit') put(glow, box(0.42, 0.035, 0.05), HEAD, 0, at(lx, ly + 0.03, lz + 0.07, -0.2, s * 0.42));
    else for (const q of [-0.11, 0.11]) put(glow, box(0.14, 0.07, 0.05), HEAD, 0, at(lx + q * s, ly, lz + 0.07 - q * 0.45, -0.2, s * 0.42));
    if (S.lamps !== 'slit') put(glow, box(0.4, 0.018, 0.05), HEAD, 0, at(lx, ly - 0.065, lz + 0.07, -0.2, s * 0.42));

    // задние фонари
    const ty = sh.topY(-h * 0.97) - 0.16;
    put(body, box(0.66, 0.17, 0.05), DARK, 0, at(s * 0.5, ty, -h - 0.005));
    if (S.tail === 'round') for (const q of [0.36, 0.62]) put(glow, new THREE.TorusGeometry(0.055, 0.016, 6, 16), TAIL, 0, at(s * q, ty, -h - 0.04));
    else if (S.tail === 'triple') for (const q of [0.28, 0.46, 0.64]) put(glow, box(0.1, 0.1, 0.03), TAIL, 0, at(s * q, ty, -h - 0.035));
    else put(glow, box(0.62, 0.03, 0.03), TAIL, 0, at(s * 0.48, ty + 0.03, -h - 0.035));
    // трубы
    put(body, new THREE.CylinderGeometry(0.06, 0.06, 0.14, 10, 1, true).rotateX(Math.PI / 2), METAL, 0, at(s * 0.4, 0.34, -h - 0.02));
    put(body, new THREE.CircleGeometry(0.055, 10).rotateY(Math.PI), 0x020203, 0, at(s * 0.4, 0.34, -h - 0.03));
  }
  if (S.tail === 'bar') put(glow, box(0.4, 0.022, 0.03), TAIL, 0, at(0, sh.topY(-h * 0.97) - 0.13, -h - 0.03));
  // нижняя решётка, губа, диффузор
  put(body, box(0.82, 0.17, 0.08), DARK, 0, at(0, 0.42, h - 0.015));
  put(body, box(W * 0.66, 0.03, 0.16), DARK, 0, at(0, 0.28, h - 0.05));
  put(body, box(W * 0.74, 0.17, 0.24), DARK, 0, at(0, 0.34, -h + 0.08));
  for (const q of [-0.22, 0, 0.22]) put(body, box(0.022, 0.12, 0.3), METAL, 0, at(q, 0.29, -h + 0.02));
  // жабры на крышке
  if (S.wing === 'big') {
    const z = -h * 0.9, y = sh.topY(z);
    for (const s of [-1, 1]) {
      put(body, box(0.035, 0.24, 0.16), DARK, 0, at(s * 0.55, y + 0.1, z));
      put(body, box(0.03, 0.17, 0.36), DARK, 0, at(s * (W / 2 - 0.1), y + 0.22, z - 0.04));
    }
    put(body, box(W - 0.2, 0.035, 0.32), DARK, 0, at(0, y + 0.23, z - 0.04, 0.1));
  } else if (S.wing === 'lip') put(body, box(W * 0.7, 0.035, 0.16), S.roof ? DARK : 0xffffff, S.roof ? 0 : 1, at(0, sh.topY(-h * 0.95) + 0.03, -h * 0.94, 0.2));
  // полосы через капот и крышку
  if (S.stripe) {
    const pos = [], idx = [];
    const strip = (x, za, zb, yf) => {
      const zs = stations(za, zb, 0.12), b = pos.length / 3;
      for (const z of zs) pos.push(x - 0.11, yf(z, x - 0.11), z, x + 0.11, yf(z, x + 0.11), z);
      for (let i = 0; i < zs.length - 1; i++) { const a = b + i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    };
    const yb = (z, x) => { const q = sh.bodySec(z), hh = (q.yt - q.yb) / 2; return (q.yt + q.yb) / 2 + hh * (1 - (Math.abs(x) / q.hw) ** q.nT) ** (1 / q.nT) + 0.008; };
    const yc = (z, x) => { const q = sh.cabSec(z, 0.012), hh = (q.yt - q.yb) / 2; return (q.yt + q.yb) / 2 + hh * Math.max(0, 1 - (Math.abs(x) / q.hw) ** q.nT) ** (1 / q.nT) + 0.004; };
    for (const x of [-0.17, 0.17]) {
      strip(x, h - 0.1, c0[0] - 0.02, yb);
      strip(x, c1[0] + 0.08, c2[0] - 0.1, yc);
      strip(x, c3[0] + 0.02, -h + 0.06, yb);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    put(body, g, 0xf2f2f2);
  }
  if (S.police) {
    for (const s of [-1, 1]) {
      put(body, sideBand(sh, s, h - 0.35, -h + 0.3, 0.52, 0.72, 0.005), 0x0b2fbf);
      put(body, sideBand(sh, s, h - 0.35, -h + 0.3, 0.47, 0.51, 0.005), 0xffd400);
    }
    put(body, box(1.15, 0.05, 0.3), DARK, 0, at(0, (c1[1] + c2[1]) / 2 + 0.03, (c1[0] + c2[0]) / 2));
  }

  wheel = wheel || wheelGeo();
  const wx = W / 2 - 0.17, wheels = [[wx, R, sh.zf], [-wx, R, sh.zf], [wx, R, sh.zr], [-wx, R, sh.zr]];
  // дальняя машина: тот же силуэт из крупных граней
  const far = [];
  put(far, loft(stations(h, -h, 0.42), sh.bodySec, { segs: 12 }), 0xffffff, 1);
  put(far, loft(stations(c0[0], c3[0], 0.45), (z) => sh.cabSec(z), { segs: 10 }), GLASS);
  for (const [x, y, z] of wheels) put(far, new THREE.CylinderGeometry(R, R, 0.26, 8).rotateZ(Math.PI / 2), 0x0c0c0e, 0, at(x, y, z));
  for (const s of [-1, 1]) {
    put(far, box(0.5, 0.06, 0.04), TAIL, 0, at(s * 0.5, sh.topY(-h * 0.97) - 0.15, -h - 0.03));
    put(far, box(0.36, 0.06, 0.04), HEAD, 0, at(s * 0.6, sh.topY(h - 0.16) - 0.07, h - 0.02));
  }
  const m = { body: mergeGeometries(body), glow: mergeGeometries(glow), wheel, far: mergeGeometries(far), R, wheels, smooth: true, flag: [-W / 2 + 0.42, sh.topY(-h * 0.93) - 0.02, -h * 0.93], roofY: (c1[1] + c2[1]) / 2 + 0.08, roofZ: (c1[0] + c2[0]) / 2 };
  for (const g of [m.body, m.glow, m.far, m.wheel]) g.computeBoundingBox();
  return m;
}
