import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { ROAD_HALF, CURB_W, WALL, smoothstep } from './track.js';
import { BMW_MODELS, BMW_SHARED, createBMW, animateSiren } from './bmw.js';
import { attachLook, mountsFromBox, PLATE_SHARED } from './plates.js';

export const MAX_SPEED = 62;   // м/с ≈ 223 км/ч
export const NITRO_SPEED = 80; // м/с ≈ 288 км/ч

// ---------- общие геометрии и материалы ----------
const tireGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.34, 24);
tireGeo.rotateZ(Math.PI / 2);
const rimGeo = new THREE.CylinderGeometry(0.27, 0.27, 0.36, 10);
rimGeo.rotateZ(Math.PI / 2);
const flameGeo = new THREE.ConeGeometry(0.13, 0.9, 10);
flameGeo.rotateX(-Math.PI / 2);
flameGeo.translate(0, 0, -0.45);

const tireMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.92 });
const rimMat = new THREE.MeshStandardMaterial({ color: 0xd8d8d8, metalness: 1, roughness: 0.22 });
const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x0b1018, metalness: 0.3, roughness: 0.04, clearcoat: 1 });
const darkMat = new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.55, metalness: 0.4 });
const headMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff1d6, emissiveIntensity: 5 });
const flameMat = new THREE.MeshStandardMaterial({ color: 0x66ccff, emissive: 0x3aa0ff, emissiveIntensity: 8, transparent: true, opacity: 0.85 });

function box(geo, mat, x, y, z, shadow = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = shadow;
  return m;
}

// ---------- готовые модели Kenney Car Kit (CC0) ----------
export const CAR_MODELS = {
  ...BMW_MODELS,
  'race': 'Болид',
  'race-future': 'Болид будущего',
  'sedan-sports': 'Спорт-седан',
  'hatchback-sports': 'Хот-хэтч',
  'police': 'Полиция',
  'taxi': 'Такси',
  'suv-luxury': 'Внедорожник',
  'kart-oobi': 'Карт',
};
const modelCache = {};
// общие ресурсы, которые нельзя удалять вместе с одной машиной
const SHARED = new Set([tireGeo, rimGeo, flameGeo, tireMat, rimMat, glassMat, darkMat, headMat, flameMat, ...BMW_SHARED, ...PLATE_SHARED]);
export async function loadCarModels() {
  const loader = new GLTFLoader();
  await Promise.all(
    Object.keys(CAR_MODELS).filter((n) => !BMW_MODELS[n]).map((n) =>
      loader
        .loadAsync(`/models/${n}.glb`)
        .then((g) => {
          modelCache[n] = g.scene;
          g.scene.traverse((o) => {
            if (!o.isMesh) return;
            SHARED.add(o.geometry);
            for (const m of [].concat(o.material)) {
              // кузов под лак: меньше «пластика», больше отражений неона
              m.roughness = 0.3;
              m.metalness = 0.35;
              m.envMapIntensity = 1.4;
              SHARED.add(m);
              if (m.map) SHARED.add(m.map);
            }
          });
        })
        .catch(() => {})
    )
  );
}

// Освобождает память видеокарты от машины, которая ушла из игры
export function disposeCar(group, car) {
  if (car && car.flag) car.flag.dispose();
  group.traverse((o) => {
    if (o.geometry && !SHARED.has(o.geometry)) o.geometry.dispose();
    for (const m of [].concat(o.material || [])) {
      if (SHARED.has(m)) continue;
      if (m.map && !SHARED.has(m.map) && !m.map.userData.shared) m.map.dispose();
      m.dispose();
    }
  });
}

function createModelCar(color, model, look) {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);
  const src = modelCache[model].clone(true);
  const size = new THREE.Box3().setFromObject(src).getSize(new THREE.Vector3());
  const s = 4.4 / size.z;
  src.scale.setScalar(s);
  src.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
  body.add(src);
  const wheels = [], steer = [];
  for (const n of ['wheel-front-left', 'wheel-front-right', 'wheel-back-left', 'wheel-back-right']) {
    const w = src.getObjectByName(n);
    if (!w) continue;
    w.rotation.order = 'YXZ';
    wheels.push(w);
    if (n.includes('front')) steer.push(w);
  }
  // габариты после масштаба: по ним ставим фары, стоп-сигналы и пламя
  src.updateMatrixWorld(true);
  const bb = new THREE.Box3().setFromObject(src);
  const W = bb.max.x - bb.min.x, H = bb.max.y - bb.min.y;
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x220000, emissive: 0xff1030, emissiveIntensity: 1.2 });
  const glowMat = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: new THREE.Color(color), emissiveIntensity: 2.5 });
  body.add(box(new THREE.BoxGeometry(W * 0.75, 0.04, 4.4 * 0.75), glowMat, 0, bb.min.y + 0.12, 0, false));
  const lampY = bb.min.y + H * 0.42;
  for (const k of [-1, 1]) {
    const tail = box(new THREE.BoxGeometry(W * 0.22, 0.1, 0.06), tailMat, k * W * 0.3, lampY, bb.min.z - 0.01, false);
    const head = box(new THREE.BoxGeometry(W * 0.2, 0.1, 0.06), headMat, k * W * 0.3, lampY, bb.max.z + 0.01, false);
    body.add(tail, head);
  }
  const flames = [];
  for (const k of [-1, 1]) {
    const f = new THREE.Mesh(flameGeo, flameMat);
    f.position.set(k * 0.4, bb.min.y + H * 0.28, bb.min.z - 0.05);
    f.visible = false;
    body.add(f);
    flames.push(f);
  }
  addLightDecals(group, color, bb.max.z);
  // у готовых моделей точек крепления нет — считаем их по габаритам кузова
  const car = { group, body, wheels, steer, flames, tailMat, wheelR: 0.33 };
  return attachLook(car, look, mountsFromBox(bb));
}

// Свет на асфальте: пятно подсветки днища и конус фар (дешёвая подделка освещения для всех машин)
const decalGeo = new THREE.PlaneGeometry(1, 1);
decalGeo.rotateX(-Math.PI / 2);
const glowTex = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.5, 'rgba(255,255,255,0.35)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
})();
const beamTex = (() => {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 256;
  const g = c.getContext('2d');
  // конус: узкий у машины (низ холста), широкий и тусклый вдали (верх)
  const grd = g.createLinearGradient(0, 256, 0, 0);
  grd.addColorStop(0, 'rgba(255,255,255,0.9)');
  grd.addColorStop(0.4, 'rgba(255,255,255,0.35)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.beginPath();
  g.moveTo(44, 256); g.lineTo(84, 256); g.lineTo(128, 0); g.lineTo(0, 0);
  g.closePath();
  g.fill();
  g.globalCompositeOperation = 'destination-in';
  const side = g.createLinearGradient(0, 0, 128, 0);
  side.addColorStop(0, 'rgba(0,0,0,0)');
  side.addColorStop(0.3, 'rgba(0,0,0,1)');
  side.addColorStop(0.7, 'rgba(0,0,0,1)');
  side.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = side;
  g.fillRect(0, 0, 128, 256);
  return new THREE.CanvasTexture(c);
})();
const beamMat = new THREE.MeshBasicMaterial({
  map: beamTex, color: 0xfff0d8, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false,
  polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6,
});
SHARED.add(decalGeo).add(glowTex).add(beamTex).add(beamMat);

function addLightDecals(group, color, front) {
  const glow = new THREE.Mesh(decalGeo, new THREE.MeshBasicMaterial({
    map: glowTex, color: new THREE.Color(color).multiplyScalar(0.45), transparent: true, blending: THREE.AdditiveBlending,
    depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6,
  }));
  glow.scale.set(3.4, 1, 6.2);
  glow.position.y = 0.06;
  glow.renderOrder = 2;
  const beam = new THREE.Mesh(decalGeo, beamMat);
  beam.scale.set(11, 1, 24);
  beam.position.set(0, 0.07, front + 12);
  beam.renderOrder = 2;
  group.add(glow, beam);
}

// Машина: готовая модель, если загружена, иначе процедурная
export function createCar(color, model, look = {}) {
  if (BMW_MODELS[model]) {
    const car = createBMW(color, model, look);
    addLightDecals(car.group, color, car.front);
    return car;
  }
  if (model && modelCache[model]) return createModelCar(color, model, look);
  return createBoxCar(color, look);
}

// Процедурная модель машины. Перед машины смотрит в +Z.
function createBoxCar(color, look) {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);

  const paint = new THREE.MeshPhysicalMaterial({ color, metalness: 0.55, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.06 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x330000, emissive: 0xff1020, emissiveIntensity: 1.5 });
  const glowMat = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: new THREE.Color(color), emissiveIntensity: 2.5 });

  body.add(box(new RoundedBoxGeometry(2.0, 0.6, 4.5, 4, 0.22), paint, 0, 0.64, 0));
  body.add(box(new RoundedBoxGeometry(1.95, 0.3, 1.5, 3, 0.12), paint, 0, 0.92, 1.35));          // капот
  body.add(box(new RoundedBoxGeometry(1.7, 0.55, 2.1, 4, 0.24), glassMat, 0, 1.13, -0.35));      // кабина
  body.add(box(new RoundedBoxGeometry(1.56, 0.12, 1.5, 2, 0.05), paint, 0, 1.43, -0.45));        // крыша
  body.add(box(new THREE.BoxGeometry(1.95, 0.12, 0.35), darkMat, 0, 0.36, 2.2));                 // сплиттер
  body.add(box(new THREE.BoxGeometry(1.95, 0.08, 0.5), paint, 0, 1.3, -2.05));                    // антикрыло
  for (const s of [-1, 1]) {
    body.add(box(new THREE.BoxGeometry(0.08, 0.4, 0.22), darkMat, s * 0.62, 1.08, -2.02));
    body.add(box(new THREE.BoxGeometry(0.5, 0.14, 0.06), headMat, s * 0.62, 0.74, 2.25, false));
    body.add(box(new THREE.BoxGeometry(0.56, 0.12, 0.06), tailMat, s * 0.6, 0.8, -2.25, false));
  }
  body.add(box(new THREE.BoxGeometry(1.5, 0.04, 3.4), glowMat, 0, 0.24, 0, false));                // подсветка днища

  const flames = [];
  for (const s of [-1, 1]) {
    const f = new THREE.Mesh(flameGeo, flameMat);
    f.position.set(s * 0.45, 0.45, -2.3);
    f.visible = false;
    body.add(f);
    flames.push(f);
  }

  const wheels = [];
  const steer = [];
  for (const [x, z, front] of [[-0.98, 1.45, 1], [0.98, 1.45, 1], [-0.98, -1.4, 0], [0.98, -1.4, 0]]) {
    const pivot = new THREE.Group();
    pivot.position.set(x, 0.4, z);
    const spin = new THREE.Group();
    spin.add(box(tireGeo, tireMat, 0, 0, 0));
    spin.add(box(rimGeo, rimMat, 0, 0, 0, false));
    pivot.add(spin);
    group.add(pivot);
    wheels.push(spin);
    if (front) steer.push(pivot);
  }
  addLightDecals(group, color, 2.25);
  return attachLook({ group, body, wheels, steer, flames, tailMat, wheelR: 0.4 }, look, mountsFromBox(new THREE.Box3(new THREE.Vector3(-1, 0.25, -2.3), new THREE.Vector3(1, 1.5, 2.3))));
}

// Анимация общих деталей (колёса, огонь нитро, стоп-сигналы)
// speed — м/с со знаком; угол поворота колеса = путь / радиус (без «обратного вращения»)
export function animateCar(car, dt, speed, steerAngle, boosting, braking) {
  const spin = (speed / (car.wheelR || 0.4)) * dt;
  for (const w of car.wheels) w.rotation.x = (w.rotation.x + spin) % (Math.PI * 2);
  // плавный выворот передних колёс, не больше ~32°
  const a = Math.max(-0.56, Math.min(0.56, steerAngle));
  for (const p of car.steer) p.rotation.y += (a - p.rotation.y) * Math.min(1, dt * 14);
  if (car.flag) car.flag.update(dt, speed);
  for (const f of car.flames) {
    f.visible = boosting;
    if (boosting) f.scale.set(1, 1, 0.7 + Math.random() * 0.7);
  }
  // стоп-сигналы и задний ход включаются сразу, яркость умеренная (без засвета через bloom)
  car.tailMat.emissiveIntensity = braking ? 5 : 1.2;
  if (car.revMat) car.revMat.emissiveIntensity = speed < -0.4 ? 3 : 0;
  suspension(car, dt, speed);
  if (car.siren) animateSiren(car, performance.now() / 1000);
}

// ---------- подвеска: перенос веса ----------
// Кузов (car.body) качается на пружине относительно колёс: клевок при торможении, приседание при разгоне,
// крен в поворотах. Ускорения считаются по изменению скорости и курса машины, поэтому работает
// одинаково для своей машины, ботов и соперников по сети.
export const SUSPENSION = {
  stiffness: 95, // жёсткость пружины
  damping: 13, // демпфер: меньше — машина дольше раскачивается
  pitchPerAcc: 0.0042, // рад на м/с²
  rollPerAcc: 0.0065,
  maxPitch: 0.055,
  maxRoll: 0.075,
};
function suspension(car, dt, speed) {
  const P = SUSPENSION;
  const st = (car._susp ??= { spd: speed, yaw: car.group.rotation.y, acc: 0, lat: 0, p: 0, pv: 0, r: 0, rv: 0 });
  if (dt <= 0) return;
  let dyaw = car.group.rotation.y - st.yaw;
  dyaw = Math.atan2(Math.sin(dyaw), Math.cos(dyaw));
  const accRaw = (speed - st.spd) / dt;
  const latRaw = speed * (dyaw / dt);
  st.spd = speed;
  st.yaw = car.group.rotation.y;
  // сглаживание: шаги физики и сетевые снапшоты дают «шумное» ускорение
  const k = Math.min(1, dt * 8);
  st.acc += (THREE.MathUtils.clamp(accRaw, -60, 60) - st.acc) * k;
  st.lat += (THREE.MathUtils.clamp(latRaw, -40, 40) - st.lat) * k;
  const pT = THREE.MathUtils.clamp(-st.acc * P.pitchPerAcc, -P.maxPitch * 0.7, P.maxPitch);
  const rT = THREE.MathUtils.clamp(st.lat * P.rollPerAcc, -P.maxRoll, P.maxRoll);
  // пружина с демпфером, мелкими шагами — устойчиво при любом FPS
  let t = Math.min(dt, 0.1);
  while (t > 0) {
    const h = Math.min(t, 1 / 120);
    st.pv += (P.stiffness * (pT - st.p) - P.damping * st.pv) * h;
    st.rv += (P.stiffness * (rT - st.r) - P.damping * st.rv) * h;
    st.p += st.pv * h;
    st.r += st.rv * h;
    t -= h;
  }
  car.body.rotation.x = st.p;
  car.body.rotation.z = st.r;
  car.body.position.y = -Math.abs(st.p) * 0.6; // кузов чуть проседает на пружинах
}

// Табличка с ником над машиной
export function makeLabel(text, color) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const g = c.getContext('2d');
  g.font = 'bold 56px "Segoe UI", Arial, sans-serif';
  const w = Math.min(500, g.measureText(text).width + 70);
  const x = (512 - w) / 2;
  g.fillStyle = 'rgba(8,10,16,0.72)';
  g.beginPath();
  g.roundRect(x, 20, w, 88, 22);
  g.fill();
  g.fillStyle = color;
  g.fillRect(x + 16, 44, 12, 40);
  g.fillStyle = '#fff';
  g.textBaseline = 'middle';
  g.fillText(text, x + 42, 66, w - 56);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, fog: false, depthWrite: false }));
  sprite.scale.set(4.4, 1.1, 1);
  sprite.position.y = 2.9;
  return sprite;
}

// ---------- настройки дрифта (меняйте здесь) ----------
export const DRIFT = {
  minSpeed: 9, // м/с — медленнее занос не держится
  powerSpeed: 18, // м/с — с этой скорости занос можно начать «финтом»: тормоз с рулём → газ
  grip: 7, // обычное сцепление на асфальте (чем больше, тем быстрее гасится боковое скольжение)
  gripOff: 3.5, // вне дороги
  gripHandbrake: 0.9, // на ручнике
  gripDrift: 1.9, // в заносе с газом — держит угол
  gripDriftLift: 4.2, // в заносе без газа — машина выравнивается
  counterGrip: 1.4, // добавка при контрруле
  maxSlip: 0.95, // рад (~55°) — больше угол не растёт
  exitSlip: 0.1, // рад — меньше этого угла занос заканчивается
  handbrakeYaw: 1.5,
  angle: 0.36, // рад (~21°) — угол заноса при нейтральном руле
  angleSteer: 0.24, // руль в сторону заноса добавляет угол, контрруль — убирает
  angleGas: 0.08, // газ добавляет угол, без газа угол уменьшается
  angleHold: 3.2, // как быстро машина возвращается к нужному углу
  keepYaw: 0.75, // доля обычного поворота руля, которая остаётся в заносе
  carry: 0.32, // доля боковой скорости, переходящая в скорость вперёд
  regain: 3.2, // скорость восстановления сцепления, 1/с
};

// ---------- аркадная физика ----------
export class CarPhysics {
  constructor() {
    this.pos = new THREE.Vector3();
    this.yaw = 0;
    this.vx = 0;
    this.vz = 0;
    this.fwd = 0;
    this.lat = 0;
    this.steer = 0;
    this.nitro = 1;
    this.nitroLock = false;
    this.hint = -1;
    this.pitch = 0;
    this.onRoad = true;
    this.boosting = false;
    this.braking = false;
    this.drifting = false;
    this.wallHit = 0;
    this.proj = null;
    this.driftMode = false;
    this.driftT = 0;
    this.grip = DRIFT.grip;
  }

  reset(pos, yaw) {
    this.pos.copy(pos);
    this.yaw = yaw;
    this.vx = this.vz = this.fwd = this.lat = this.steer = 0;
    this.hint = -1;
    this.driftMode = false;
    this.grip = DRIFT.grip;
  }

  update(dt, input, track) {
    const hx = Math.sin(this.yaw), hz = Math.cos(this.yaw);
    const rx = Math.cos(this.yaw), rz = -Math.sin(this.yaw);
    let fwd = this.vx * hx + this.vz * hz;
    let lat = this.vx * rx + this.vz * rz;

    const pr0 = track.project(this.pos.x, this.pos.z, this.hint);
    this.hint = pr0.i;
    this.onRoad = Math.abs(pr0.off) < ROAD_HALF + CURB_W;

    // нитро
    if (this.nitro <= 0.001) this.nitroLock = true;
    else if (this.nitro >= 0.15) this.nitroLock = false;
    this.boosting = !!(input.nitro && input.up && !this.nitroLock && fwd > 2);
    if (this.boosting) this.nitro = Math.max(0, this.nitro - 0.33 * dt);
    else this.nitro = Math.min(1, this.nitro + (this.drifting ? 0.14 : 0.05) * dt);

    const absOff0 = Math.abs(pr0.off);
    this.onCurb = absOff0 > ROAD_HALF && absOff0 < ROAD_HALF + CURB_W && track.isCurb(pr0.i);
    const draft = input.draft || 0; // слипстрим за другой машиной
    const top = ((this.boosting ? NITRO_SPEED : MAX_SPEED) + draft * 7) * (this.onRoad ? 1 : 0.6);
    let a = 0;
    if (input.up) a += ((this.boosting ? 38 : 24) + draft * 6) * Math.max(0.08, 1 - Math.max(0, fwd) / top);
    if (this.onCurb) fwd -= fwd * 0.12 * dt;
    if (input.down) a -= fwd > 1 ? 45 : fwd > -14 ? 15 : 0;
    this.braking = !!(input.down && fwd > 1);
    fwd += a * dt;
    const drag = (this.onRoad ? 0.015 : 0.3) + (input.up || input.down ? 0 : 0.3) + (input.handbrake ? 0.8 : 0);
    fwd -= fwd * drag * dt;
    if (fwd > top) fwd -= (fwd - top) * 1.5 * dt;

    // руль
    // руль: кнопки (−1/0/1) или плавное значение у бота
    const target = input.steer !== undefined ? input.steer : (input.left ? 1 : 0) - (input.right ? 1 : 0);
    this.steer += (target - this.steer) * Math.min(1, dt * 8);
    const low = Math.min(1, Math.abs(fwd) / 8);
    const high = 1 - 0.5 * Math.min(1, Math.abs(fwd) / MAX_SPEED);
    let yawRate = this.steer * 2.3 * low * high * (fwd < 0 ? -1 : 1);
    // ---- управляемый дрифт ----
    // вход: ручник на скорости или резкий руль с газом на большой скорости (перегазовка);
    // в заносе задняя ось держит меньше, газ поддерживает угол, контрруль и сброс газа выравнивают машину
    const D = DRIFT;
    const spd = Math.abs(fwd);
    const slip = Math.atan2(Math.abs(lat), Math.max(1, spd)); // угол скольжения, рад
    // «финт»: короткое торможение с рулём, затем газ — тоже срывает машину в занос
    if (input.down && Math.abs(this.steer) > 0.6 && spd > D.powerSpeed) this.feint = 0.5;
    else this.feint = Math.max(0, (this.feint || 0) - dt);
    const sSigned0 = Math.atan2(-lat, Math.max(1, spd));
    if (!this.driftMode && spd > D.minSpeed && (input.handbrake || (this.feint > 0 && input.up && !input.down))) {
      this.driftMode = true;
      this.driftDir = Math.sign(sSigned0 || this.steer) || 1; // сторона заноса фиксируется при входе
    }
    if (this.driftMode && input.handbrake && Math.abs(sSigned0) > 0.05) this.driftDir = Math.sign(sSigned0);
    if (this.driftMode && (spd < D.minSpeed - 2 || (sSigned0 * this.driftDir < D.exitSlip && !input.handbrake && this.driftT > 0.3))) this.driftMode = false;
    this.driftT = this.driftMode ? this.driftT + dt : 0;
    const slideSign = Math.sign(lat) || 1;
    const counter = this.driftMode && this.steer * slideSign > 0.15; // руль в сторону заноса = контрруль
    if (input.handbrake) yawRate *= D.handbrakeYaw;
    else if (this.driftMode) {
      // угол заноса держится сам: руль в сторону заноса — угол больше, нейтраль — средний,
      // контрруль — машина выравнивается. Газ добавляет угол, сброс газа — убирает.
      const dir = this.driftDir; // +1 — занос влево
      const sSigned = Math.atan2(-lat, Math.max(1, Math.abs(fwd)));
      const want = dir * Math.max(0, D.angle + D.angleSteer * this.steer * dir + (input.up ? D.angleGas : -D.angleGas));
      yawRate = yawRate * D.keepYaw + (want - sSigned) * D.angleHold;
    }
    let gripT = this.onRoad ? D.grip : D.gripOff;
    if (input.handbrake) gripT = D.gripHandbrake;
    else if (this.driftMode) gripT = input.up ? D.gripDrift : D.gripDriftLift;
    if (counter) gripT += D.counterGrip;
    if (slip > D.maxSlip) gripT += (slip - D.maxSlip) * 14; // не даём развернуться волчком
    // сцепление меняется плавно — выход из заноса без рывка
    this.grip += (gripT - this.grip) * Math.min(1, dt * (gripT > this.grip ? D.regain : 12));
    const lat0 = Math.abs(lat);
    lat *= Math.exp(-this.grip * dt);
    // в заносе часть бокового скольжения переходит в скорость вперёд — машина не «вязнет»
    if (this.driftMode && input.up && fwd > 0 && !input.handbrake) fwd += (lat0 - Math.abs(lat)) * D.carry;

    // скорость собираем в старых осях, поворот применяем после — так появляется занос
    this.vx = hx * fwd + rx * lat;
    this.vz = hz * fwd + rz * lat;
    this.yaw += yawRate * dt;
    this.pos.x += this.vx * dt;
    this.pos.z += this.vz * dt;
    this.fwd = fwd;
    this.lat = lat;
    this.drifting = this.driftMode && Math.abs(lat) > 3 && Math.abs(fwd) > 9; // очки, дым и следы — только в настоящем заносе

    // отбойники
    const pr = track.project(this.pos.x, this.pos.z, this.hint);
    this.hint = pr.i;
    const lim = WALL - 1.1;
    this.wallHit = 0;
    this.scrape = null;
    if (Math.abs(pr.off) > lim) {
      this.scrape = { x: this.pos.x + pr.s.x * Math.sign(pr.off) * 1.0, z: this.pos.z + pr.s.z * Math.sign(pr.off) * 1.0, y: pr.y };
      const sgn = Math.sign(pr.off);
      const push = Math.abs(pr.off) - lim;
      const nx = pr.s.x * sgn, nz = pr.s.z * sgn;
      this.pos.x -= nx * push;
      this.pos.z -= nz * push;
      const vn = this.vx * nx + this.vz * nz;
      if (vn > 0) {
        this.vx -= nx * vn * 1.3;
        this.vz -= nz * vn * 1.3;
        this.vx *= 0.93;
        this.vz *= 0.93;
        this.wallHit = vn;
      }
    }

    // нос и корма: машина длинная, её нельзя считать точкой
    for (const k of [1.6, -1.6]) {
      const ex = this.pos.x + Math.sin(this.yaw) * k, ez = this.pos.z + Math.cos(this.yaw) * k;
      const pe = track.project(ex, ez, this.hint);
      const lim2 = WALL - 0.55;
      if (Math.abs(pe.off) <= lim2) continue;
      const sgn = Math.sign(pe.off);
      const nx = pe.s.x * sgn, nz = pe.s.z * sgn;
      const push = Math.abs(pe.off) - lim2;
      this.pos.x -= nx * push;
      this.pos.z -= nz * push;
      const vn = this.vx * nx + this.vz * nz;
      if (vn > 0) {
        // скользим вдоль стены, а не прилипаем: гасим только нормальную составляющую
        this.vx -= nx * vn * 1.2;
        this.vz -= nz * vn * 1.2;
        this.wallHit = Math.max(this.wallHit, vn);
      }
      if (!this.scrape) this.scrape = { x: ex + nx * 0.4, z: ez + nz * 0.4, y: pe.y };
    }

    // высота и наклон по рельефу дороги
    this.pos.y = pr.y - 0.3 * smoothstep(ROAD_HALF + CURB_W, ROAD_HALF + CURB_W + 1.5, Math.abs(pr.off));
    const hdot = Math.sin(this.yaw) * pr.t.x + Math.cos(this.yaw) * pr.t.z;
    this.pitch = -Math.atan(pr.slope * hdot);
    this.proj = pr;
  }
}
