// Процедурные машины в стиле BMW M (без готовых файлов моделей).
// Кузов — выдавленный боковой профиль с вырезами под колёса, сверху стеклянный «домик».
// Перед машины смотрит в +Z, колёса стоят на земле (y = 0).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { attachLook } from './plates.js';
import { sedanShape, surfX, sideBand } from './carbody.js';

export const BMW_MODELS = {
  'bmw-m5': 'BMW M5 Competition',
  'bmw-m3': 'BMW M3 Competition',
  'bmw-m4': 'BMW M4 Coupe',
  'bmw-m8': 'BMW M8 Gran Coupe',
  'bmw-m2': 'BMW M2',
  'bmw-police': 'BMW M5 Полиция',
  'police-suv': 'Полицейский перехватчик',
};
export const POLICE_MODELS = ['police-suv', 'bmw-police', 'police'];

// Цвета кузова (как на фото M5). env — сила отражений: светлым меньше, чтобы блик не «выжигал» цвет,
// тёмным больше, чтобы грани бампера и арок читались ночью.
export const PAINTS = {
  grey: { name: 'Brooklyn Grey', hex: 0x8d8f8a, metal: 0.35, rough: 0.3, env: 2.0 },
  blue: { name: 'Marina Bay Blue', hex: 0x1d3fa8, metal: 0.7, rough: 0.25, env: 2.4 },
  green: { name: 'Isle of Man Green', hex: 0x0b6e4e, metal: 0.7, rough: 0.25, env: 2.4 },
  red: { name: 'Fire Red', hex: 0xa3111c, metal: 0.5, rough: 0.27, env: 2.2 },
  white: { name: 'Alpine White', hex: 0xd9dbde, metal: 0.05, rough: 0.33, env: 1.4 },
  black: { name: 'Sapphire Black', hex: 0x22252b, metal: 0.8, rough: 0.2, env: 3.4 },
  frozen: { name: 'Frozen Deep Grey', hex: 0x3f4246, metal: 0.3, rough: 0.55, env: 2.2 },
  purple: { name: 'Twilight Purple', hex: 0x4b3554, metal: 0.75, rough: 0.24, env: 2.6 },
};
// мощность для карточки в гараже
export const CAR_SPECS = {
  'bmw-m5': '727 л.с. · полный привод · седан',
  'bmw-m3': '530 л.с. · седан',
  'bmw-m4': '530 л.с. · купе',
  'bmw-m8': '625 л.с. · Gran Coupe',
  'bmw-m2': '480 л.с. · купе',
  'bmw-police': '625 л.с. · патрульный седан',
  'police-suv': '400 л.с. · внедорожник с кенгурятником',
};

// paint — цвет кузова, roof — цвет крыши (null = как кузов), kidney — форма «ноздрей»
const SPECS = {
  'bmw-m5': { L: 4.98, W: 1.97, wb: 2.98, cab: 'sedan', paint: 0xa9aaa4, metal: 0.2, rough: 0.33, roof: 0x070707, rim: 0x2c2e33, caliper: 0xc8102e, kidney: 'wide' },
  'bmw-m3': { L: 4.8, W: 1.92, wb: 2.86, cab: 'sedan', paint: 0x0c5a38, metal: 0.65, rough: 0.28, roof: 0x070707, rim: 0x34363b, caliper: 0xc8102e, kidney: 'tall' },
  'bmw-m4': { L: 4.8, W: 1.92, wb: 2.86, cab: 'coupe', paint: 0xe0b400, metal: 0.45, rough: 0.3, roof: 0x070707, rim: 0x2a2c31, caliper: 0x1d5fd6, kidney: 'tall' },
  'bmw-m8': { L: 5.08, W: 1.95, wb: 3.02, cab: 'gran', paint: 0x163d8f, metal: 0.75, rough: 0.24, roof: null, rim: 0xa7adb3, caliper: 0xc8102e, kidney: 'wide' },
  'bmw-m2': { L: 4.58, W: 1.9, wb: 2.75, cab: 'coupe', paint: 0xdd5a1c, metal: 0.5, rough: 0.3, roof: null, rim: 0x8c9096, caliper: 0x1d5fd6, kidney: 'wide' },
  'bmw-police': { L: 4.98, W: 1.97, wb: 2.98, cab: 'sedan', paint: 0xf1f2f4, metal: 0.3, rough: 0.32, roof: null, rim: 0x2a2a2a, caliper: 0x333333, kidney: 'wide', police: true },
  'police-suv': { L: 5.05, W: 2.0, wb: 3.03, suv: true, paint: 0x0b1222, metal: 0.5, rough: 0.3, rim: 0x1a1a1c, caliper: 0x2b2b2b, police: true },
};

export const BMW_SHARED = new Set();
const keep = (x) => (BMW_SHARED.add(x), x);

// ---------- общие материалы ----------
const glass = keep(new THREE.MeshPhysicalMaterial({ color: 0x141b26, metalness: 0.4, roughness: 0.03, clearcoat: 1, envMapIntensity: 3 }));
const gloss = keep(new THREE.MeshStandardMaterial({ color: 0x050505, metalness: 0.6, roughness: 0.22, envMapIntensity: 1.3 }));
const matte = keep(new THREE.MeshStandardMaterial({ color: 0x0d0d0f, metalness: 0.2, roughness: 0.7 }));
const chrome = keep(new THREE.MeshStandardMaterial({ color: 0xdddddd, metalness: 1, roughness: 0.15 }));
const treadTex = (() => {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 32;
  const g = c.getContext('2d');
  g.fillStyle = '#1b1b1b';
  g.fillRect(0, 0, 256, 32);
  g.fillStyle = '#060606';
  for (const y of [7, 16, 25]) g.fillRect(0, y - 1, 256, 2); // продольные канавки
  for (let x = 0; x < 256; x += 8) g.fillRect(x, 0, 2, 6), g.fillRect(x + 4, 26, 2, 6); // ламели по краям
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.repeat.set(6, 1);
  return keep(t);
})();
const tire = keep(new THREE.MeshStandardMaterial({ map: treadTex, roughness: 0.92 }));
const sidewall = keep(new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.8, metalness: 0.05 }));
const rotorMat = keep(new THREE.MeshStandardMaterial({ color: 0x8c9096, metalness: 1, roughness: 0.38 }));
const linerMat = keep(new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.95, side: THREE.DoubleSide }));
const barMat = keep(new THREE.MeshStandardMaterial({ color: 0x111214, metalness: 0.6, roughness: 0.55 }));
const lampGlass = keep(new THREE.MeshPhysicalMaterial({ color: 0x0a0c10, metalness: 0.5, roughness: 0.05, clearcoat: 1 }));
const drl = keep(new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xd6e8ff, emissiveIntensity: 9 }));
const grilleTex = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = '#020202';
  g.fillRect(0, 0, 64, 64);
  g.fillStyle = '#3a3a3a';
  for (let x = 2; x < 64; x += 8) g.fillRect(x, 0, 3, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return keep(t);
})();
const grilleMat = keep(new THREE.MeshStandardMaterial({ map: grilleTex, metalness: 0.5, roughness: 0.35 }));
const flameGeo = keep(new THREE.ConeGeometry(0.09, 0.8, 10).rotateX(-Math.PI / 2).translate(0, 0, -0.4));
const flameMat = keep(new THREE.MeshStandardMaterial({ color: 0x66ccff, emissive: 0x3aa0ff, emissiveIntensity: 8, transparent: true, opacity: 0.85 }));

// ---------- колёса (геометрии общие для всех машин) ----------
const R_TIRE = 0.36;
// шина — открытая трубка (протектор) + кольца-боковины: сплошные торцы закрывали бы диск и спицы
const tireGeo = keep(new THREE.CylinderGeometry(R_TIRE, R_TIRE, 0.27, 32, 1, true).rotateZ(Math.PI / 2));
const sideGeo = keep(mergeGeometries([
  new THREE.RingGeometry(0.285, R_TIRE, 32).rotateY(Math.PI / 2).translate(0.135, 0, 0),
  new THREE.RingGeometry(0.285, R_TIRE, 32).rotateY(-Math.PI / 2).translate(-0.135, 0, 0),
]));
const rimGeo = keep((() => {
  const parts = [];
  parts.push(new THREE.CylinderGeometry(0.29, 0.29, 0.2, 24, 1, true).rotateZ(Math.PI / 2)); // обод
  parts.push(new THREE.CylinderGeometry(0.075, 0.075, 0.06, 12).rotateZ(Math.PI / 2).translate(0.1, 0, 0)); // ступица
  // 5 двойных спиц
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * Math.PI * 2 + (k % 2 ? 0.12 : -0.12);
    const s = new THREE.BoxGeometry(0.03, 0.23, 0.04);
    s.translate(0, 0.165, 0);
    s.rotateX(a);
    s.translate(0.1, 0, 0);
    parts.push(s);
  }
  return mergeGeometries(parts.map((p) => p.toNonIndexed()));
})());
const caliperGeo = keep(new THREE.BoxGeometry(0.06, 0.15, 0.24));
const rotorGeo = keep(new THREE.CylinderGeometry(0.22, 0.22, 0.026, 28).rotateZ(Math.PI / 2));
const hatGeo = keep(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 16).rotateZ(Math.PI / 2));
// внутренняя тёмная ниша колёсной арки — полутруба, чтобы сквозь арку не был виден фон
function archLiner(r, width) {
  return new THREE.CylinderGeometry(r, r, width, 20, 1, true, 0, Math.PI).rotateZ(Math.PI / 2);
}

// колесо: шина (протектор + боковины), диск со спицами, вращающийся тормозной диск;
// суппорт — на поворотном кулаке и не крутится вместе с колесом
function buildWheel(sx, front, z, wx, R, rimMat, caliperMat, group, wheels, steer) {
  const k = R / R_TIRE;
  const pivot = new THREE.Group();
  pivot.position.set(sx * wx, R, z);
  const spin = new THREE.Group();
  const inner = new THREE.Group();
  inner.add(mesh(tireGeo, tire), mesh(sideGeo, sidewall), mesh(rimGeo, rimMat, 0, 0, 0, false));
  inner.add(mesh(rotorGeo, rotorMat, -0.05, 0, 0, false), mesh(hatGeo, rotorMat, -0.02, 0, 0, false));
  inner.scale.setScalar(k);
  if (sx < 0) inner.rotation.y = Math.PI; // спицы всегда снаружи
  spin.add(inner);
  pivot.add(spin);
  pivot.add(mesh(caliperGeo, caliperMat, -sx * 0.01 * k, 0.12 * k, front ? -0.08 : 0.08, false));
  group.add(pivot);
  wheels.push(spin);
  if (front) steer.push(pivot);
}
const exhaustGeo = keep(new THREE.CylinderGeometry(0.05, 0.05, 0.16, 14, 1, true).rotateX(Math.PI / 2));
const exhaustInGeo = keep(new THREE.CircleGeometry(0.045, 14).rotateY(Math.PI)); // тёмное нутро трубы
// линзы фар: выпуклое стекло + хромированное кольцо
const lensGeo = keep(new THREE.SphereGeometry(0.04, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2));
const lensRingGeo = keep(new THREE.TorusGeometry(0.043, 0.007, 6, 18));
const lensMat = keep(new THREE.MeshPhysicalMaterial({ color: 0xffffff, emissive: 0xeaf2ff, emissiveIntensity: 2.2, roughness: 0.05, clearcoat: 1 }));
// карбон: саржевое плетение 2×2 под лаком
const carbonTex = keep((() => {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
    const v = ((x + y) >> 1) % 2 ? 34 : 18;
    const gr = g.createLinearGradient(x * 8, y * 8, x * 8 + 8, y * 8 + 8);
    gr.addColorStop(0, 'rgb(' + v + ',' + v + ',' + (v + 4) + ')');
    gr.addColorStop(1, 'rgb(' + (v - 8) + ',' + (v - 8) + ',' + (v - 5) + ')');
    g.fillStyle = gr;
    g.fillRect(x * 8, y * 8, 8, 8);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(6, 2);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
})());
const carbon = keep(new THREE.MeshPhysicalMaterial({ map: carbonTex, metalness: 0.3, roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.4 }));

function mesh(geo, mat, x = 0, y = 0, z = 0, shadow = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = shadow;
  m.receiveShadow = shadow;
  return m;
}

// Боковой профиль, выдавленный на ширину кузова. pts — верхний контур спереди назад,
// низ строится автоматически с арками колёс.
function extrudeProfile(pts, arches, width, bevel) {
  const s = new THREE.Shape();
  s.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) s.lineTo(pts[i][0], pts[i][1]);
  if (arches) {
    const yb = pts[pts.length - 1][1];
    for (const a of arches) {
      s.lineTo(a.z - a.r, yb);
      s.absarc(a.z, a.y, a.r, Math.PI, 0, true);
      s.lineTo(a.z + a.r, yb);
    }
  }
  s.closePath();
  const depth = Math.max(0.05, width - bevel * 2);
  const g = new THREE.ExtrudeGeometry(s, {
    // bevelOffset = −bevel: фаска скругляет края внутрь, контур кузова остаётся точно по размерам чертежа
    depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 3, curveSegments: 12,
  });
  g.rotateY(-Math.PI / 2); // профиль (z, y) → машина, выдавливание → поперёк
  g.translate(depth / 2, 0, 0);
  g.computeVertexNormals();
  return g;
}

// наклонная «стойка» между двумя точками профиля
function strut(a, b, x, thick, mat) {
  const len = Math.hypot(a[0] - b[0], a[1] - b[1]);
  const m = mesh(new THREE.BoxGeometry(thick, 0.07, len), mat, x, (a[1] + b[1]) / 2, (a[0] + b[0]) / 2);
  m.rotation.x = Math.atan2(a[1] - b[1], a[0] - b[0]) * -1;
  return m;
}

export function createBMW(color, id, look = {}) {
  const S = SPECS[id] || SPECS['bmw-m5'];
  if (S.suv) return createInterceptor(color, S, look);
  const { L, W } = S;
  const h = L / 2, wb = S.wb;
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);

  const paint = makePaint(S, S.police ? null : look.paint);
  const roofMat = S.roof != null ? gloss : paint;
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x2a0004, emissive: 0xff1030, emissiveIntensity: 1.2 });
  const revMat = new THREE.MeshStandardMaterial({ color: 0x1c1c1e, emissive: 0xffffff, emissiveIntensity: 0 });
  const caliperMat = new THREE.MeshStandardMaterial({ color: S.caliper, roughness: 0.4, metalness: 0.3 });
  const rimMat = new THREE.MeshStandardMaterial({ color: S.rim, metalness: 0.85, roughness: 0.28 });

  // ---------- кузов: гладкий лофт из сечений (carbody.js), общий для всех машин этой модели ----------
  const zf = wb / 2 + 0.02, zr = -wb / 2;
  const coupe = S.cab !== 'sedan';
  const shape = sedanShape(id in SPECS ? id : 'bmw-m5', S);
  for (const g of [shape.body, shape.glassGeo, shape.roofGeo, ...shape.pillars]) BMW_SHARED.add(g);
  body.add(mesh(shape.body, paint));
  for (const a of shape.arches) body.add(mesh(archLiner(a.r - 0.01, W - 0.2), linerMat, 0, a.y, a.z, false));
  // x поверхности борта на высоте y в точке z — по нему садятся зеркала, ручки, полосы
  const sideX = (z, y) => surfX(shape.bodySec(z), y);

  // ---------- «домик»: тонированное стекло, крыша (у M3/M5 — чёрная), стойки ----------
  body.add(mesh(shape.glassGeo, glass));
  body.add(mesh(shape.roofGeo, roofMat));
  for (const p of shape.pillars) body.add(mesh(p, gloss, 0, 0, 0, false));
  const [c0, c1, c2, c3] = shape.cabin;
  for (const sx of [-1, 1]) {
    // средняя стойка: идёт по завалу стекла от линии окон к крыше
    const bz = coupe ? -h * 0.3 : -h * 0.17;
    const cs = shape.cabSec(bz, 0.006);
    const y0 = shape.topY(bz) + 0.02, y1 = cs.yt - 0.09;
    const x0 = surfX(cs, y0), x1 = surfX(cs, y1);
    const bp = mesh(new THREE.BoxGeometry(0.03, Math.hypot(y1 - y0, x1 - x0), 0.09), gloss, sx * (x0 + x1) / 2, (y0 + y1) / 2, bz, false);
    bp.rotation.z = sx * Math.atan2(x0 - x1, y1 - y0);
    body.add(bp);
    // хромированный молдинг окон по линии плеча
    body.add(mesh(sideBand(shape, sx, c0[0] - 0.05, c3[0] + 0.12, shape.topY(0) - 0.035, shape.topY(0) - 0.015, 0.002), chrome, 0, 0, 0, false));
    // зеркала на тонкой ножке у основания лобового стекла
    const mz = h * 0.33, my = shape.topY(mz) + 0.07, mx = sideX(mz, shape.topY(mz) - 0.03);
    const mirror = new THREE.Group();
    mirror.position.set(sx * (mx + 0.08), my, mz);
    mirror.add(mesh(new THREE.SphereGeometry(0.1, 16, 10).scale(1, 0.55, 0.75), roofMat, sx * 0.05, 0.03, 0));
    mirror.add(mesh(new THREE.BoxGeometry(0.12, 0.03, 0.05), gloss, -sx * 0.03, -0.03, 0, false));
    body.add(mirror);
    // пороги под дверями (матовый чёрный пластик)
    const midZ = (zf + zr) / 2;
    body.add(mesh(sideBand(shape, sx, zf - 0.5, zr + 0.5, 0.27, 0.36, 0.006), matte, 0, 0, midZ * 0, false));
    // ручки дверей — вровень с бортом
    const handles = coupe ? [-h * 0.1] : [h * 0.05, -h * 0.4];
    for (const hz of handles) body.add(mesh(new THREE.BoxGeometry(0.025, 0.028, 0.17), chrome, sx * (sideX(hz, 0.88) + 0.004), 0.88, hz, false));
    // жабры за передними колёсами
    const gz = zf - 0.62;
    body.add(mesh(new THREE.BoxGeometry(0.02, 0.07, 0.2), gloss, sx * sideX(gz, 0.7), 0.7, gz, false));
  }

  // ---------- перед: «ноздри», линзованные фары с ДХО, воздухозаборники, сплиттер ----------
  const fz = h + 0.005;
  const kid = S.kidney === 'tall' ? { w: 0.2, h: 0.32, y: 0.5 } : { w: 0.27, h: 0.17, y: 0.56 };
  for (const sx of [-1, 1]) {
    const frame = mesh(new THREE.BoxGeometry(kid.w + 0.035, kid.h + 0.035, 0.08), S.police ? chrome : gloss, sx * (kid.w / 2 + 0.035), kid.y, fz - 0.03, false);
    body.add(frame);
    body.add(mesh(new THREE.BoxGeometry(kid.w, kid.h, 0.06), grilleMat, sx * (kid.w / 2 + 0.035), kid.y, fz - 0.005, false));
    // фара: дымчатое стекло вдоль угла кузова, внутри — две линзы и светодиодная «бровь»
    const lamp = new THREE.Group();
    const lz = h - 0.13;
    lamp.position.set(sx * 0.57, shape.topY(lz) - 0.085, lz);
    lamp.rotation.y = sx * 0.34;
    lamp.rotation.x = -0.18;
    lamp.add(mesh(new THREE.BoxGeometry(0.46, 0.1, 0.12), lampGlass, 0, 0, 0, false));
    for (const lx of [-0.08, 0.08]) {
      lamp.add(mesh(lensGeo, lensMat, sx * lx, -0.005, 0.045, false));
      lamp.add(mesh(lensRingGeo, chrome, sx * lx, -0.005, 0.04, false));
    }
    lamp.add(mesh(new THREE.BoxGeometry(0.4, 0.018, 0.03), drl, 0, 0.038, 0.05, false));
    lamp.add(mesh(new THREE.BoxGeometry(0.018, 0.07, 0.03), drl, sx * 0.19, 0.005, 0.05, false));
    body.add(lamp);
    // нижние воздухозаборники по краям бампера и вертикальные «шторки» у колёс
    body.add(mesh(new THREE.BoxGeometry(0.2, 0.15, 0.06), grilleMat, sx * 0.58, 0.4, h - 0.012, false));
    body.add(mesh(new THREE.BoxGeometry(0.23, 0.18, 0.05), gloss, sx * 0.58, 0.4, h - 0.025, false));
  }
  body.add(mesh(new THREE.BoxGeometry(0.56, 0.09, 0.06), grilleMat, 0, 0.35, h - 0.005, false));
  body.add(mesh(new THREE.BoxGeometry(W - 0.46, 0.025, 0.12), carbon, 0, 0.27, h - 0.05));          // карбоновый сплиттер

  // ---------- зад: фонари L-формы, лип-спойлер, карбоновый диффузор, 4 трубы ----------
  const rz = -h - 0.005;
  for (const sx of [-1, 1]) {
    const tx = sx * 0.48;
    // фонарь: дымчатый корпус, внутри светящаяся L-образная полоса
    body.add(mesh(new THREE.BoxGeometry(0.56, 0.13, 0.04), lampGlass, tx + sx * 0.02, 0.775, rz + 0.012, false));
    body.add(mesh(new THREE.BoxGeometry(0.5, 0.035, 0.05), tailMat, tx + sx * 0.02, 0.81, rz + 0.016, false));
    body.add(mesh(new THREE.BoxGeometry(0.035, 0.1, 0.05), tailMat, tx + sx * 0.255, 0.77, rz + 0.016, false));
    body.add(mesh(new THREE.BoxGeometry(0.28, 0.03, 0.052), revMat, tx - sx * 0.05, 0.75, rz + 0.02, false)); // задний ход
    // фонарь заходит на крыло: полоса, повторяющая изгиб кузова за углом
    body.add(mesh(sideBand(shape, sx, -h + 0.26, -h + 0.03, 0.72, 0.83, 0.003), lampGlass, 0, 0, 0, false));
    body.add(mesh(sideBand(shape, sx, -h + 0.24, -h + 0.04, 0.795, 0.82, 0.005), tailMat, 0, 0, 0, false));
    for (const ex of [0.36, 0.52]) {
      body.add(mesh(exhaustGeo, chrome, sx * ex, 0.35, rz - 0.04, false));
      body.add(mesh(exhaustInGeo, matte, sx * ex, 0.35, rz - 0.06, false));
    }
  }
  body.add(mesh(new THREE.BoxGeometry(W * 0.72, 0.14, 0.3), carbon, 0, 0.33, rz + 0.1));            // диффузор
  for (const fx2 of [-0.2, 0, 0.2]) body.add(mesh(new THREE.BoxGeometry(0.02, 0.1, 0.28), carbon, fx2, 0.27, rz + 0.08, false));
  const spZ = -h * 0.955;
  body.add(mesh(new THREE.BoxGeometry(W * 0.62, 0.025, 0.12), carbon, 0, shape.topY(spZ) + 0.012, spZ, false)); // лип-спойлер
  // подсветка днища цветом игрока: узкая и неяркая, без «круга» на асфальте
  const glowMat = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: new THREE.Color(color), emissiveIntensity: 1.4 });
  body.add(mesh(new THREE.BoxGeometry(W * 0.55, 0.02, L * 0.6), glowMat, 0, 0.24, 0, false));

  const flames = [];
  for (const sx of [-1, 1]) {
    const f = new THREE.Mesh(flameGeo, flameMat);
    f.position.set(sx * 0.44, 0.35, rz - 0.1);
    f.visible = false;
    body.add(f);
    flames.push(f);
  }

  // ---------- колёса ----------
  const wheels = [], steer = [];
  const wx = W / 2 - 0.2;
  for (const [z, front] of [[zf, true], [zr, false]]) {
    for (const sx of [-1, 1]) buildWheel(sx, front, z, wx, R_TIRE, rimMat, caliperMat, group, wheels, steer);
  }

  const car = { group, body, wheels, steer, flames, tailMat, revMat, front: h, wheelR: R_TIRE, paint };
  car.setPaint = (id) => applyPaint(paint, S.police ? null : id, S);
  // точки крепления номеров и флага: номер — в нижнем воздухозаборнике и на заднем бампере,
  // флагшток — на крышке багажника слева (не перекрывает фонари), эмблема — между фонарями
  const tz = -h * 0.975, ty = shape.topY(tz) - 0.012;
  const slope = (shape.topY(tz + 0.03) - shape.topY(tz - 0.03)) / 0.06;
  // флагшток — на крышке багажника слева: высота поверхности в этой точке по сечению
  const fwz = -h * 0.86, fsec = shape.bodySec(fwz), fwx = W / 2 - 0.3;
  const fyc = (fsec.yb + fsec.yt) / 2, fhh = (fsec.yt - fsec.yb) / 2;
  const fwy = fyc + fhh * Math.pow(Math.max(0, 1 - Math.pow(fwx / fsec.hw, fsec.nT)), 1 / fsec.nT);
  attachLook(car, look, {
    plateF: { pos: new THREE.Vector3(0, 0.37, h + 0.048) },
    plateR: { pos: new THREE.Vector3(0, 0.6, -h - 0.03) },
    flagWave: new THREE.Vector3(-fwx, fwy - 0.01, fwz),
    emblem: { pos: new THREE.Vector3(0, ty, tz - 0.022), normal: new THREE.Vector3(0, 1, -slope).normalize() },
  });

  // ---------- полиция: ливрея и мигалка ----------
  if (S.police) {
    const blue = new THREE.MeshStandardMaterial({ color: 0x0b2fbf, metalness: 0.4, roughness: 0.35 });
    const yellow = new THREE.MeshStandardMaterial({ color: 0xffd400, emissive: 0x332a00, roughness: 0.4 });
    const word = policeDecal();
    for (const sx of [-1, 1]) {
      body.add(mesh(sideBand(shape, sx, h - 0.3, -h + 0.25, 0.55, 0.7, 0.003), blue, 0, 0, 0, false));
      body.add(mesh(sideBand(shape, sx, h - 0.3, -h + 0.25, 0.5, 0.54, 0.003), yellow, 0, 0, 0, false));
      const d = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.3), word);
      d.position.set(sx * (sideX(-0.2, 0.78) + 0.012), 0.78, -0.2);
      d.rotation.y = sx * Math.PI / 2;
      body.add(d);
    }
    const roofY = (c1[1] + c2[1]) / 2 + 0.06;
    const roofZ = (c1[0] + c2[0]) / 2;
    body.add(mesh(new THREE.BoxGeometry(1.2, 0.06, 0.3), gloss, 0, roofY, roofZ));
    const red = new THREE.MeshStandardMaterial({ color: 0x220000, emissive: 0xff1030, emissiveIntensity: 0.4 });
    const blu = new THREE.MeshStandardMaterial({ color: 0x000022, emissive: 0x1a4dff, emissiveIntensity: 0.4 });
    body.add(mesh(new THREE.BoxGeometry(0.56, 0.1, 0.26), red, -0.3, roofY + 0.08, roofZ, false));
    body.add(mesh(new THREE.BoxGeometry(0.56, 0.1, 0.26), blu, 0.3, roofY + 0.08, roofZ, false));
    // вспышки над мигалкой (спрайты дешевле настоящих ламп)
    const flashR = flashSprite(0xff2040), flashB = flashSprite(0x2a5bff);
    flashR.position.set(-0.4, roofY + 0.15, roofZ);
    flashB.position.set(0.4, roofY + 0.15, roofZ);
    body.add(flashR, flashB);
    car.siren = { red, blu, flashR, flashB, on: true };
  }
  return car;
}

// ---------- лакокрасочное покрытие ----------
function applyPaint(mat, paintId, S) {
  const P = paintId && PAINTS[paintId];
  mat.color.set(P ? P.hex : S.paint);
  mat.metalness = P ? P.metal : S.metal;
  mat.roughness = P ? P.rough : S.rough;
  mat.envMapIntensity = P ? P.env : 2.2;
}
function makePaint(S, paintId) {
  // два слоя: металлик-база (metalness/roughness) + прозрачный лак (clearcoat)
  const m = new THREE.MeshPhysicalMaterial({ clearcoat: 1, clearcoatRoughness: 0.035 });
  applyPaint(m, paintId, S);
  return m;
}

// надпись на кузове (ливрея)
function textDecal(text, color, w, h, size, italic = true) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = Math.round((1024 * h) / w);
  const g = c.getContext('2d');
  g.font = `${italic ? 'italic ' : ''}900 ${size}px "Bahnschrift", "Segoe UI", Arial, sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = color;
  g.fillText(text, 512, c.height / 2 + 4, 1000);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.35, metalness: 0.1, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })
  );
  return m;
}

// ---------- полицейский перехватчик: внедорожник с кенгурятником ----------
function createInterceptor(color, S, look) {
  const { L, W, wb } = S;
  const h = L / 2;
  const R = 0.4; // колёса крупнее, чем у седанов
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);
  const paint = makePaint(S, null);
  const white = new THREE.MeshPhysicalMaterial({ color: 0xe9ebee, metalness: 0.05, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.4 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x2a0004, emissive: 0xff1030, emissiveIntensity: 1.2 });
  const caliperMat = new THREE.MeshStandardMaterial({ color: S.caliper, roughness: 0.5, metalness: 0.4 });
  const rimMat = new THREE.MeshStandardMaterial({ color: S.rim, metalness: 0.7, roughness: 0.4 });

  const zf = wb / 2 + 0.02, zr = -wb / 2;
  const low = [
    [h, 0.45], [h + 0.03, 0.75], [h - 0.02, 1.02], [h - 0.25, 1.1],
    [h * 0.36, 1.18], [-h * 0.9, 1.2], [-h * 0.98, 1.18], [-h - 0.02, 0.9], [-h, 0.45],
  ];
  const arches = [{ z: zr, y: R + 0.01, r: 0.52 }, { z: zf, y: R + 0.01, r: 0.52 }];
  body.add(mesh(extrudeProfile(low, arches, W - 0.12, 0.06), paint));
  for (const a of arches) body.add(mesh(archLiner(a.r - 0.01, W - 0.16), linerMat, 0, a.y, a.z, false));
  // пластиковые расширители арок
  for (const a of arches) for (const sx of [-1, 1]) {
    const flare = mesh(new THREE.TorusGeometry(a.r + 0.02, 0.045, 6, 20, Math.PI), matte, sx * (W / 2 - 0.02), a.y, a.z, false);
    flare.rotation.y = Math.PI / 2;
    body.add(flare);
  }

  const cabin = [[h * 0.36, 1.18], [h * 0.05, 1.74], [-h * 0.86, 1.76], [-h * 0.97, 1.22]];
  const gw = W - 0.26;
  body.add(mesh(extrudeProfile(cabin, null, gw, 0.05), glass));
  const [c0, c1, c2, c3] = cabin;
  const roofLen = c1[0] - c2[0] + 0.1;
  const roofY = (c1[1] + c2[1]) / 2 + 0.02;
  const roofZ = (c1[0] + c2[0]) / 2;
  const roof = mesh(new THREE.BoxGeometry(gw + 0.02, 0.06, roofLen), paint, 0, roofY, roofZ);
  roof.rotation.x = Math.atan2(c1[1] - c2[1], c1[0] - c2[0]) * -1;
  body.add(roof);
  for (const sx of [-1, 1]) {
    const x = sx * (gw / 2 + 0.03);
    body.add(strut(c0, c1, x, 0.07, paint), strut(c2, c3, x, 0.07, paint), strut(c1, c2, x, 0.07, paint));
    for (const bz of [-h * 0.12, -h * 0.55]) body.add(mesh(new THREE.BoxGeometry(0.05, 0.52, 0.1), gloss, x, 1.47, bz));
    body.add(mesh(new THREE.BoxGeometry(0.06, 0.05, roofLen - 0.3), barMat, sx * (gw / 2 - 0.12), roofY + 0.06, roofZ)); // рейлинги
    // белые двери с надписями POLICE / INTERCEPTOR
    const doorZ = (zf - 0.56 + zr + 0.56) / 2, doorL = zf - zr - 1.12;
    body.add(mesh(new THREE.BoxGeometry(0.012, 0.55, doorL), white, sx * (W / 2 - 0.056), 0.89, doorZ, false));
    const word = textDecal('POLICE', '#0b1a4a', 1.5, 0.34, 230);
    word.position.set(sx * (W / 2 - 0.047), 0.97, doorZ);
    word.rotation.y = sx * Math.PI / 2;
    const sub = textDecal('INTERCEPTOR', '#0b1a4a', 1.2, 0.12, 120, false);
    sub.position.set(sx * (W / 2 - 0.047), 0.74, doorZ);
    sub.rotation.y = sx * Math.PI / 2;
    const unit = textDecal('TJ-07', '#ffffff', 0.5, 0.14, 150, false);
    unit.position.set(sx * (W / 2 - 0.058), 1.05, zr - 0.05);
    unit.rotation.y = sx * Math.PI / 2;
    body.add(word, sub, unit);
    // зеркала со стробоскопами, пороги-подножки, ручки
    body.add(mesh(new THREE.BoxGeometry(0.24, 0.15, 0.15), gloss, sx * (W / 2 + 0.08), 1.3, h * 0.3));
    body.add(mesh(new THREE.BoxGeometry(0.08, 0.08, 0.6), barMat, sx * (W / 2 - 0.1), 1.24, h * 0.36)); // ножка зеркала
    body.add(mesh(new THREE.BoxGeometry(0.16, 0.05, wb - 1.25), barMat, sx * (W / 2 - 0.02), 0.5, (zf + zr) / 2));
    for (const hz of [h * 0.02, -h * 0.42]) body.add(mesh(new THREE.BoxGeometry(0.03, 0.035, 0.18), gloss, sx * (W / 2 - 0.05), 1.1, hz, false));
  }
  // антенны и поисковый прожектор у левой стойки
  for (const ax of [-0.35, 0.35]) body.add(mesh(new THREE.CylinderGeometry(0.006, 0.01, 0.38, 5), barMat, ax, roofY + 0.2, c2[0] + 0.25, false));
  const spot = mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.12, 12), chrome, -(gw / 2 + 0.1), 1.36, h * 0.28, false);
  spot.rotation.x = Math.PI / 2;
  body.add(spot);

  // ---------- перед: решётка, фары, кенгурятник ----------
  const red = new THREE.MeshStandardMaterial({ color: 0x220000, emissive: 0xff1030, emissiveIntensity: 0.4 });
  const blu = new THREE.MeshStandardMaterial({ color: 0x000022, emissive: 0x1a4dff, emissiveIntensity: 0.4 });
  body.add(mesh(new THREE.BoxGeometry(1.0, 0.32, 0.05), grilleMat, 0, 0.86, h + 0.01, false));
  body.add(mesh(new THREE.BoxGeometry(1.06, 0.38, 0.04), barMat, 0, 0.86, h - 0.01, false));
  for (const sx of [-1, 1]) {
    const hx = sx * (W / 2 - 0.28);
    body.add(mesh(new THREE.BoxGeometry(0.44, 0.14, 0.12), lampGlass, hx, 0.98, h - 0.04, false));
    body.add(mesh(new THREE.BoxGeometry(0.4, 0.03, 0.04), drl, hx, 1.03, h + 0.01, false));
    body.add(mesh(new THREE.BoxGeometry(0.12, 0.08, 0.04), drl, hx - sx * 0.08, 0.96, h + 0.01, false));
    body.add(mesh(new THREE.BoxGeometry(0.06, 0.04, 0.03), sx < 0 ? red : blu, sx * 0.3, 0.8, h + 0.04, false)); // стробы в решётке
    body.add(mesh(new THREE.BoxGeometry(0.03, 0.05, 0.08), sx < 0 ? red : blu, sx * (W / 2 + 0.2), 1.3, h * 0.3 + 0.03, false)); // в зеркалах
  }
  body.add(mesh(new THREE.BoxGeometry(W - 0.25, 0.14, 0.12), barMat, 0, 0.52, h + 0.01)); // нижняя юбка
  // кенгурятник (силовой бампер-отбойник)
  const bz = h + 0.17;
  for (const sx of [-1, 1]) {
    body.add(mesh(new THREE.BoxGeometry(0.065, 0.66, 0.065), barMat, sx * 0.36, 0.73, bz));
    body.add(mesh(new THREE.BoxGeometry(0.05, 0.05, 0.2), barMat, sx * 0.36, 0.62, h + 0.06));
    body.add(mesh(new THREE.BoxGeometry(0.05, 0.05, 0.22), barMat, sx * 0.36, 0.95, h + 0.05));
  }
  body.add(mesh(new THREE.BoxGeometry(0.9, 0.065, 0.065), barMat, 0, 1.04, bz));
  body.add(mesh(new THREE.BoxGeometry(0.78, 0.05, 0.05), barMat, 0, 0.77, bz));
  body.add(mesh(new THREE.BoxGeometry(1.1, 0.17, 0.09), barMat, 0, 0.46, bz - 0.03));
  body.add(mesh(new THREE.BoxGeometry(0.09, 0.05, 0.04), red, -0.2, 1.04, bz + 0.04, false));
  body.add(mesh(new THREE.BoxGeometry(0.09, 0.05, 0.04), blu, 0.2, 1.04, bz + 0.04, false));

  // ---------- зад: вертикальные фонари, выхлоп ----------
  const rz = -h - 0.02;
  for (const sx of [-1, 1]) {
    body.add(mesh(new THREE.BoxGeometry(0.11, 0.34, 0.05), tailMat, sx * (W / 2 - 0.1), 1.05, rz + 0.01, false));
    body.add(mesh(new THREE.BoxGeometry(0.16, 0.05, 0.04), tailMat, sx * (W / 2 - 0.2), 0.56, rz, false));
    body.add(mesh(exhaustGeo, chrome, sx * 0.55, 0.42, rz - 0.03, false));
    body.add(mesh(new THREE.BoxGeometry(0.06, 0.04, 0.04), sx < 0 ? red : blu, sx * 0.5, 1.2, rz + 0.06, false)); // стробы у стекла
  }
  body.add(mesh(new THREE.BoxGeometry(W - 0.3, 0.18, 0.12), barMat, 0, 0.5, rz + 0.04)); // защита бампера
  const back = textDecal('POLICE', '#ffffff', 0.72, 0.14, 230);
  back.position.set(0, 0.86, rz - 0.012);
  back.rotation.y = Math.PI;
  body.add(back);

  const flames = [];
  for (const sx of [-1, 1]) {
    const f = new THREE.Mesh(flameGeo, flameMat);
    f.position.set(sx * 0.55, 0.42, rz - 0.1);
    f.visible = false;
    body.add(f);
    flames.push(f);
  }

  // ---------- мигалка на крыше: сегменты красный/синий ----------
  const ly = roofY + 0.07;
  body.add(mesh(new THREE.BoxGeometry(1.5, 0.06, 0.34), barMat, 0, ly, roofZ + 0.35));
  for (let i = 0; i < 6; i++) {
    const x = -0.625 + i * 0.25;
    body.add(mesh(new THREE.BoxGeometry(0.23, 0.09, 0.28), x < 0 ? red : blu, x, ly + 0.07, roofZ + 0.35, false));
  }
  const flashR = flashSprite(0xff2040), flashB = flashSprite(0x2a5bff);
  flashR.position.set(-0.55, ly + 0.2, roofZ + 0.35);
  flashB.position.set(0.55, ly + 0.2, roofZ + 0.35);
  body.add(flashR, flashB);
  const glowMat = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: new THREE.Color(color), emissiveIntensity: 2.2 });
  body.add(mesh(new THREE.BoxGeometry(W * 0.7, 0.03, L * 0.65), glowMat, 0, 0.3, 0, false));

  const wheels = [], steer = [];
  for (const [z, front] of [[zf, true], [zr, false]]) for (const sx of [-1, 1]) buildWheel(sx, front, z, W / 2 - 0.22, R, rimMat, caliperMat, group, wheels, steer);

  const car = { group, body, wheels, steer, flames, tailMat, front: h, wheelR: R, paint, siren: { red, blu, flashR, flashB, on: true } };
  car.setPaint = () => {};
  attachLook(car, look, {
    plateF: { pos: new THREE.Vector3(0, 0.61, bz + 0.04) },
    plateR: { pos: new THREE.Vector3(0, 0.7, -h - 0.05) },
    flagWave: new THREE.Vector3(-(gw / 2 - 0.18), roofY + 0.03, -h * 0.76),
    emblem: { pos: new THREE.Vector3(0, 1.1, -h + 0.01), normal: new THREE.Vector3(0, 0.0705, -0.28).normalize() },
  });
  return car;
}

function policeDecal() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 104;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 512, 104);
  g.font = 'italic 900 84px "Bahnschrift", "Segoe UI", Arial, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#0b2fbf';
  g.fillText('ПОЛИЦИЯ', 256, 56);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.4, polygonOffset: true, polygonOffsetFactor: -2 });
}

const flashTex = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.25, 'rgba(255,255,255,0.6)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  return keep(new THREE.CanvasTexture(c));
})();
function flashSprite(col) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: flashTex, color: new THREE.Color(col).multiplyScalar(3), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  s.scale.setScalar(2.6);
  return s;
}

// мигалка: двойные вспышки красным и синим по очереди
export function animateSiren(car, t) {
  const s = car.siren;
  if (!s) return;
  const on = s.on;
  const ph = (t * 2.2) % 1;
  const blink = (a) => (on && ((ph > a && ph < a + 0.1) || (ph > a + 0.17 && ph < a + 0.27)) ? 1 : 0);
  const r = blink(0), b = blink(0.5);
  s.red.emissiveIntensity = 0.4 + r * 14;
  s.blu.emissiveIntensity = 0.4 + b * 14;
  s.flashR.visible = !!r;
  s.flashB.visible = !!b;
}
