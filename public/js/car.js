// Машины: готовые модели GLB (public/models), перекраска, колёса, дальняя упрощённая версия.
// Ниже — подвеска и аркадная физика.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { ROAD_HALF, CURB_W, WALL, smoothstep } from './track.js';
import { SUPER_IDS, buildSuper } from './supercars.js';
import { attachLook, mountsFromBox, PLATE_SHARED } from './plates.js';

export const MAX_SPEED = 62;   // м/с ≈ 223 км/ч
export const NITRO_SPEED = 80; // м/с ≈ 288 км/ч

// ---------- список машин и красок ----------
export const CAR_MODELS = {
  phantom: 'Фантом', gepard: 'Гепард', buran: 'Буран', molniya: 'Молния', shahin: 'Шаҳин', police: 'Патруль',
  sport: 'Комета', coupe: 'Стрела', hatch: 'Искра', sedan: 'Барс', jeep: 'Памир', bus: 'Караван',
};
export const CAR_SPECS = {
  phantom: 'Гиперкар с антикрылом', gepard: 'Быстрое купе', buran: 'Мощный маслкар', molniya: 'Гранд-турер', shahin: 'Заряженное купе',
  sport: 'Спортивная машина', coupe: 'Спортивное купе', hatch: 'Быстрый хэтчбек', sedan: 'Большой седан',
  jeep: 'Горный внедорожник', bus: 'Весёлый фургон', police: 'Полицейский седан с мигалкой',
};
export const POLICE_MODELS = ['police'];
export const DEFAULT_MODEL = 'phantom';
export const PAINTS = {
  red: { name: 'Красный', hex: 0xe3262e },
  orange: { name: 'Оранжевый', hex: 0xff8a1e },
  yellow: { name: 'Жёлтый', hex: 0xffc91f },
  green: { name: 'Зелёный', hex: 0x2fa84f },
  teal: { name: 'Бирюзовый', hex: 0x12b5bd },
  blue: { name: 'Синий', hex: 0x2464e0 },
  white: { name: 'Белый', hex: 0xf4f4f0 },
  black: { name: 'Чёрный', hex: 0x2d323d },
};
export const DEFAULT_PAINT = 'red';
export const paintHex = (id) => '#' + (PAINTS[id] || PAINTS[DEFAULT_PAINT]).hex.toString(16).padStart(6, '0');

// ---------- общие материалы и мелкие детали ----------
const carMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
// гладкие машины: лак с отражениями (окружение задаёт карта), колёса матовые
const paintMat = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.42, roughness: 0.2, envMapIntensity: 1.25 });
const tireMat = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.2, roughness: 0.6 });
const lampMat = new THREE.MeshBasicMaterial({ vertexColors: true });
const brakeMat = new THREE.MeshBasicMaterial({ color: 0xff2a1c });
const flameMat = new THREE.MeshBasicMaterial({ color: 0xffb52e });
const unitBox = new THREE.BoxGeometry(1, 1, 1);
const flameGeo = new THREE.ConeGeometry(0.15, 0.95, 5).rotateX(-Math.PI / 2).translate(0, 0, -0.45);
const SHARED = new Set([carMat, paintMat, tireMat, lampMat, brakeMat, flameMat, unitBox, flameGeo, ...PLATE_SHARED]);

const models = {}; // id → { body, wheel, far, R, wheels, size }
let loaded = 0;
export async function loadCarModels(onProgress) {
  const loader = new GLTFLoader(), ids = Object.keys(CAR_MODELS).filter((n) => !SUPER_IDS.includes(n));
  for (const n of SUPER_IDS) {
    const m = (models[n] = buildSuper(n));
    for (const k of ['body', 'glow', 'wheel', 'far']) SHARED.add(m[k]);
  }
  await Promise.all(
    ids.map(async (n) => {
      const g = await loader.loadAsync(`/models/${n}.glb`);
      const m = {};
      for (const k of ['body', 'wheel', 'far']) {
        const o = g.scene.getObjectByName(k);
        m[k] = o.geometry;
        if (k === 'body') Object.assign(m, o.userData);
        o.geometry.computeBoundingBox();
        SHARED.add(o.geometry);
      }
      models[n] = m;
      if (onProgress) onProgress(++loaded / ids.length);
    })
  );
}

// Перекрашенная геометрия: вершины общие, свой только цвет. Одинаковые машины одной краски делят её между собой.
const painted = new Map();
function paintGeo(id, part, paint) {
  const key = id + part + paint;
  let g = painted.get(key);
  if (g) return g;
  const src = models[id][part], col = src.attributes.color.clone(), shade = src.attributes._paint;
  const c = new THREE.Color((PAINTS[paint] || PAINTS[DEFAULT_PAINT]).hex);
  for (let i = 0; i < shade.count; i++) {
    const k = shade.getX(i);
    if (k > 0) col.setXYZ(i, c.r * k, c.g * k, c.b * k);
  }
  g = new THREE.BufferGeometry();
  if (src.index) g.setIndex(src.index);
  g.setAttribute('position', src.attributes.position);
  g.setAttribute('color', col);
  if (src.attributes.normal && models[id].smooth) g.setAttribute('normal', src.attributes.normal);
  g.boundingBox = src.boundingBox;
  g.computeBoundingSphere();
  painted.set(key, g);
  SHARED.add(g);
  return g;
}

// Освобождает память видеокарты от машины, которая ушла из игры
export function disposeCar(group, car) {
  if (car && car.flag) car.flag.dispose();
  group.traverse((o) => {
    if (o.isInstancedMesh) o.dispose();
    if (o.geometry && !SHARED.has(o.geometry)) o.geometry.dispose();
    for (const m of [].concat(o.material || [])) {
      if (SHARED.has(m)) continue;
      if (m.map && !m.map.userData.shared) m.map.dispose();
      m.dispose();
    }
  });
}

// Машина. Перед смотрит в +Z, колёса стоят на y = 0. Размер столкновений у всех моделей одинаковый.
export function createCar(color, model, look = {}) {
  const police = model === 'police', id = models[model] ? model : DEFAULT_MODEL, M = models[id];
  const group = new THREE.Group(), body = new THREE.Group(), detail = new THREE.Group();
  group.add(body);
  let paint = police ? 'white' : PAINTS[look.paint] ? look.paint : DEFAULT_PAINT;
  const mk = (geo, mat, shadow) => {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = shadow;
    return m;
  };
  const smooth = !!M.smooth;
  const shell = mk(paintGeo(id, 'body', paint), smooth ? paintMat : carMat, true);
  const far = mk(paintGeo(id, 'far', paint), smooth ? paintMat : carMat, false);
  if (M.glow) body.add(mk(M.glow, lampMat, false));
  far.visible = false;
  body.add(shell, detail);
  group.add(far);

  const wheels = new THREE.InstancedMesh(M.wheel, smooth ? tireMat : carMat, 4); // 4 колеса — один вызов отрисовки
  wheels.castShadow = true;
  wheels.frustumCulled = false;
  group.add(wheels);

  const bb = M.body.boundingBox, W = bb.max.x - bb.min.x, H = bb.max.y - bb.min.y;
  const brake = new THREE.Group();
  for (const s of [-1, 1]) {
    const b = mk(unitBox, brakeMat, false);
    b.scale.set(W * (smooth ? 0.13 : 0.17), smooth ? 0.05 : 0.08, 0.05);
    b.position.set(s * W * 0.29, smooth ? 0.72 : bb.min.y + H * 0.5, bb.min.z + (smooth ? 0.02 : -0.01));
    brake.add(b);
  }
  brake.visible = false;
  const flames = [-1, 1].map((s) => {
    const f = mk(flameGeo, flameMat, false);
    f.position.set(s * 0.4, bb.min.y + 0.18, bb.min.z);
    f.visible = false;
    return f;
  });
  body.add(brake, ...flames);

  const car = { group, body, shell, far, detail, wheels, brake, flames, wheelR: M.R, hubs: M.wheels, spin: 0, steerA: 0 };
  const mounts = mountsFromBox(bb);
  if (M.flag) mounts.flagWave.set(...M.flag);
  const look2 = attachLook({ body: detail }, look, mounts);
  car.flag = look2.flag;
  car.setPlate = look2.setPlate;
  car.setPaint = (p) => {
    if (police || !PAINTS[p]) return;
    paint = p;
    shell.geometry = paintGeo(id, 'body', p);
    far.geometry = paintGeo(id, 'far', p);
  };
  if (police) {
    // мигалка поверх маячков модели: ищем, где у крыши самая высокая точка
    const P = M.body.attributes.position;
    let z = 0, n = 0;
    for (let i = 0; i < P.count; i++) if (P.getY(i) > bb.max.y - 0.04) (z += P.getZ(i)), n++;
    z = M.smooth ? M.roofZ : z / (n || 1);
    car.siren = [0xff2a2a, 0x2a6bff].map((hex, i) => {
      const l = mk(unitBox, new THREE.MeshBasicMaterial({ color: hex }), false);
      l.scale.set(0.46, 0.15, 0.34);
      l.position.set(i ? 0.25 : -0.25, (M.smooth ? M.roofY : bb.max.y) - 0.03, z);
      l.userData = { on: new THREE.Color(hex), off: new THREE.Color(hex).multiplyScalar(0.25) };
      body.add(l);
      return l;
    });
  }
  placeWheels(car);
  return car;
}

// Чем дальше машина, тем она проще: рядом — всё, дальше — без номера и флага, вдали — одна упрощённая сетка
export function setCarDetail(car, dist) {
  const far = dist > 55;
  car.far.visible = far;
  car.body.visible = car.wheels.visible = !far;
  car.detail.visible = dist < 13;
  car.shell.castShadow = car.wheels.castShadow = dist < 35;
}

const wm = new THREE.Matrix4(), wq = new THREE.Quaternion(), we = new THREE.Euler(0, 0, 0, 'YXZ'), wp = new THREE.Vector3(), ws = new THREE.Vector3(1, 1, 1);
function placeWheels(car) {
  for (let i = 0; i < 4; i++) {
    const h = car.hubs[i], right = i % 2 === 1; // FL, FR, BL, BR; правые колёса — то же колесо, развёрнутое наружу
    we.set(right ? -car.spin : car.spin, (i < 2 ? car.steerA : 0) + (right ? Math.PI : 0), 0);
    car.wheels.setMatrixAt(i, wm.compose(wp.set(h[0], h[1], h[2]), wq.setFromEuler(we), ws));
  }
  car.wheels.instanceMatrix.needsUpdate = true;
}

// Анимация общих деталей (колёса, огонь нитро, стоп-сигналы)
// speed — м/с со знаком; угол поворота колеса = путь / радиус
export function animateCar(car, dt, speed, steerAngle, boosting, braking) {
  if (car.body.visible) {
    car.spin = (car.spin + (speed / car.wheelR) * dt) % (Math.PI * 2);
    const a = Math.max(-0.56, Math.min(0.56, steerAngle)); // плавный выворот, не больше ~32°
    car.steerA += (a - car.steerA) * Math.min(1, dt * 14);
    placeWheels(car);
    if (car.flag && car.detail.visible) car.flag.update(dt, speed);
    for (const f of car.flames) {
      f.visible = boosting;
      if (boosting) f.scale.set(1, 1, 0.7 + Math.random() * 0.7);
    }
    car.brake.visible = !!braking;
  }
  suspension(car, dt, speed);
  if (car.siren) {
    const on = (performance.now() / 1000) % 0.5 < 0.25 ? 0 : 1;
    car.siren.forEach((l, i) => l.material.color.copy(i === on ? l.userData.on : l.userData.off));
  }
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
  boostAfter: 0.55,    // столько секунд заноса нужно для ускорения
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
    this.charge = 0; // секунд в заносе: накопил — при отпускании получил ускорение
    this.miniT = 0;  // сколько ещё длится это ускорение
    this.grip = DRIFT.grip;
  }

  reset(pos, yaw) {
    this.pos.copy(pos);
    this.yaw = yaw;
    this.vx = this.vz = this.fwd = this.lat = this.steer = 0;
    this.hint = -1;
    this.driftMode = false;
    this.charge = this.miniT = this.rushT = 0;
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
    const useNitro = !!(input.nitro && input.up && !this.nitroLock && fwd > 2);
    this.miniT = input.down ? 0 : Math.max(0, this.miniT - dt);
    this.rushT = Math.max(0, (this.rushT || 0) - dt); // сила «Ускорение»
    this.boosting = useNitro || this.miniT > 0 || this.rushT > 0;
    if (useNitro) this.nitro = Math.max(0, this.nitro - 0.33 * dt);
    else this.nitro = Math.min(1, this.nitro + (this.drifting ? 0.14 : 0.05) * dt);

    const absOff0 = Math.abs(pr0.off);
    this.onCurb = absOff0 > ROAD_HALF && absOff0 < ROAD_HALF + CURB_W && track.isCurb(pr0.i);
    const draft = input.draft || 0; // слипстрим за другой машиной
    const top = ((this.rushT > 0 ? NITRO_SPEED + 4 : useNitro ? NITRO_SPEED : this.miniT > 0 ? MAX_SPEED + 9 : MAX_SPEED) + draft * 7) * (this.onRoad ? 1 : 0.6);
    let a = 0;
    if (input.up) a += ((this.boosting ? 38 : 24) + draft * 6) * Math.max(0.08, 1 - Math.max(0, fwd) / top);
    if (this.miniT > 0 && fwd < top) a += 13;
    if (this.rushT > 0 && input.up && fwd < top) a += 24;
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

    // держал занос — отпустил кнопку или выровнял машину — короткое ускорение
    if (this.drifting && this.onRoad) this.charge = Math.min(2, this.charge + dt);
    if (this.charge > 0 && !input.handbrake && ((this.heldBrake && this.charge >= DRIFT.boostAfter) || !this.driftMode)) {
      if (this.charge >= DRIFT.boostAfter && input.up) this.miniT = 0.6 + this.charge * 0.4;
      this.charge = 0;
    }
    this.heldBrake = !!input.handbrake;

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

    if (this.wallHit > 3) this.charge = this.miniT = 0; // удар в стену срывает дрифт

    // высота и наклон по рельефу дороги
    this.pos.y = pr.y - 0.3 * smoothstep(ROAD_HALF + CURB_W, ROAD_HALF + CURB_W + 1.5, Math.abs(pr.off));
    const hdot = Math.sin(this.yaw) * pr.t.x + Math.cos(this.yaw) * pr.t.z;
    this.pitch = -Math.atan(pr.slope * hdot);
    this.proj = pr;
  }
}
