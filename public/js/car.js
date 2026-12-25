// Машины: готовые модели GLB (public/models), перекраска, колёса, дальняя упрощённая версия.
// Ниже — подвеска и аркадная физика.
import { tr } from './lang.js';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { ROAD_HALF, CURB_W } from './track.js';
import { applyDents } from './damage.js';
import { ENGINE, GEARS, cornerSpeed, engineAccel, airDrag, nitroAccel, sideGrip, brakeOf, turboOf, PLAIN, pullAt, chassisOf, MODES, simStep, strike, inertiaOf } from './drive.js';
import { gfx, carMaterial, carUniforms, rimUniforms, wingGeo, neonGeo, neonBar, neonMaterial, CLS } from './paint.js';
import { COLORS, cleanTune } from './tune.js';
import { attachLook, mountsFromBox, PLATE_SHARED } from './plates.js';

export const MAX_SPEED = 68;   // м/с ≈ 245 км/ч (получается из drive.js: мотор против воздуха)

// ---------- список машин и красок ----------
export const CAR_MODELS = { sport: tr('Комета'), coupe: tr('Стрела'), hatch: tr('Искра'), sedan: tr('Барс'), jeep: tr('Памир'), bus: tr('Караван'), police: tr('Патруль') };
export const CAR_SPECS = {
  sport: tr('Спортивная машина'), coupe: tr('Спортивное купе'), hatch: tr('Быстрый хэтчбек'), sedan: tr('Большой седан'),
  jeep: tr('Горный внедорожник'), bus: tr('Весёлый фургон'), police: tr('Полицейский седан с мигалкой'),
};
export const POLICE_MODELS = ['police'];
export const DEFAULT_MODEL = 'coupe';
export const PAINTS = {
  red: { name: tr('Красный'), hex: 0xe3262e },
  orange: { name: tr('Оранжевый'), hex: 0xff8a1e },
  yellow: { name: tr('Жёлтый'), hex: 0xffc91f },
  green: { name: tr('Зелёный'), hex: 0x2fa84f },
  teal: { name: tr('Бирюзовый'), hex: 0x12b5bd },
  blue: { name: tr('Синий'), hex: 0x2464e0 },
  white: { name: tr('Белый'), hex: 0xf4f4f0 },
  black: { name: tr('Чёрный'), hex: 0x2d323d },
};
export const DEFAULT_PAINT = 'red';
export const paintHex = (id) => '#' + (PAINTS[id] || PAINTS[DEFAULT_PAINT]).hex.toString(16).padStart(6, '0');

// ---------- мелкие общие детали ----------
const flameMat = new THREE.MeshBasicMaterial({ color: 0xffb52e });
const sirenGeo = new THREE.CapsuleGeometry(0.075, 0.36, 5, 16).rotateZ(Math.PI / 2).scale(1, 0.85, 1.5);
// свет фар на дороге: веер, который тает вдаль и по краям; виден в тёмных тоннелях
const beamMat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -0.5, polygonOffsetUnits: -2 });
export const beamLight = (night) => (beamMat.opacity = 1 * (0.06 + 0.94 * night)); // днём веер света почти не виден
const beamGeo = (() => {
  const g = new THREE.BufferGeometry(), p = [], c = [], rows = [[2.3, 0.4, 0.1], [6, 1.6, 0.42], [14, 3.2, 0.24], [27, 5.4, 0]];
  for (const s of [-0.62, 0.62])
    for (let i = 0; i < rows.length - 1; i++) {
      const [z0, w0, k0] = rows[i], [z1, w1, k1] = rows[i + 1];
      for (const e of [-1, 1]) {
        const q = [[s, z0, k0], [s + e * w0, z0, 0], [s + e * w1, z1, 0], [s, z0, k0], [s + e * w1, z1, 0], [s, z1, k1]];
        if (e > 0) q.reverse();
        for (const [x, z, k] of q) p.push(x, 0.07, z), c.push(k, k * 0.93, k * 0.72);
      }
    }
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  return g;
})();
beamMat.side = THREE.DoubleSide;
const flameGeo = new THREE.ConeGeometry(0.15, 0.95, 5).rotateX(-Math.PI / 2).translate(0, 0, -0.45);
const SHARED = new Set([flameMat, beamMat, beamGeo, sirenGeo, flameGeo, neonGeo, neonBar, ...PLATE_SHARED]);

// id → { body, wheel, far, R, wheels, size, ranges … }; hi — подробная версия, грузится только когда понадобится
const models = {}, hi = {}, hiWait = {};
const loader = new GLTFLoader();
const phone = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
export const loadLog = []; // что пошло не так при загрузке — для подсказки игроку
// Файл с настоящим ходом загрузки. Сеть «замерла» на STALL мс — обрываем и пробуем снова, вечного ожидания нет.
const STALL = 25000, TRIES = 3; // на слабой сети ответ идёт до 10 секунд — раньше времени не обрываем
// сколько файлов качается сейчас: пока качаем, слабая сеть может молчать дольше обычного
export const loading = { n: 0, busy: () => false };
export async function download(url, onPart) {
  loading.n++;
  try {
    return await fetchFile(url, onPart);
  } finally {
    loading.n--;
  }
}
async function fetchFile(url, onPart) {
  let last;
  for (let k = 0; k < TRIES; k++) {
    const stop = new AbortController();
    let timer = setTimeout(() => stop.abort(), STALL);
    const alive = () => (clearTimeout(timer), (timer = setTimeout(() => stop.abort(), STALL)));
    try {
      const r = await fetch(THREE.DefaultLoadingManager.resolveURL(url), { signal: stop.signal, cache: k ? 'reload' : 'default' });
      if (!r.ok) throw new Error(tr('ответ ') + r.status);
      const total = Number(r.headers.get('X-Raw-Length')) || 0;
      if (!r.body || !r.body.getReader) {
        const buf = await r.arrayBuffer();
        onPart?.(1);
        return buf;
      }
      const rd = r.body.getReader(), parts = [];
      let n = 0;
      for (;;) {
        alive();
        const { done, value } = await rd.read();
        if (done) break;
        parts.push(value);
        n += value.length;
        if (total) onPart?.(Math.min(1, n / total));
      }
      const out = new Uint8Array(n);
      let at = 0;
      for (const q of parts) out.set(q, at), (at += q.length);
      if (total && n !== total) throw new Error(tr('файл пришёл не целиком'));
      return out.buffer;
    } catch (e) {
      last = stop.signal.aborted ? new Error(tr('сеть не отвечает')) : e;
      loadLog.push(`${url}: ${last.message}`);
      if (k < TRIES - 1) await new Promise((r) => setTimeout(r, 500 * 2 ** k));
    } finally {
      clearTimeout(timer);
    }
  }
  throw last;
}
async function readModel(file, keys, onPart) {
  const g = await loader.parseAsync(await download(`/models/${file}.glb`, onPart), ''), m = { ranges: {} };
  g.scene.updateMatrixWorld();
  for (const k of keys) {
    const o = g.scene.getObjectByName(k);
    if (!o?.geometry?.attributes.position || !o.geometry.attributes.color || !o.geometry.index || !o.userData.ranges) throw new Error(tr`${file}: нет детали ${k}`);
    const geo = o.geometry, src = geo.attributes.position, p = new Float32Array(src.count * 3), s = o.scale.x;
    for (let i = 0; i < src.count; i++) (p[i * 3] = src.getX(i) * s), (p[i * 3 + 1] = src.getY(i) * s), (p[i * 3 + 2] = src.getZ(i) * s);
    geo.setAttribute('position', new THREE.BufferAttribute(p, 3)); // в файле координаты сжаты до 16 бит
    geo.computeBoundingBox();
    geo.computeBoundingSphere();
    m[k] = geo;
    m.ranges[k] = o.userData.ranges;
    if (k === 'body') Object.assign(m, { ...o.userData, ranges: m.ranges });
    SHARED.add(geo);
  }
  return m;
}
const waits = {};
let allLoaded = false;
export const onModel = []; // кому сказать, что догрузилась ещё одна машина
// одна машина; повторный вызов ждёт ту же загрузку, а после неудачи пробует заново
export function loadModel(id, onPart) {
  if (models[id]) return Promise.resolve(models[id]);
  return (waits[id] ??= readModel(id, ['body', 'wheel', 'far'], onPart).then(
    (m) => {
      models[id] = m;
      for (const f of onModel) f(id);
      return m;
    },
    (e) => {
      delete waits[id];
      throw e;
    }
  ));
}
// Своя машина нужна, чтобы начать; остальные тянем в фоне: на телефоне по одной, чтобы не забить память и сеть.
export async function loadRest(first) {
  const queue = Object.keys(CAR_MODELS).filter((n) => n !== first);
  const worker = async () => {
    while (queue.length) {
      // связь еле дышит — сначала игра, потом остальные машины (но не дольше 20 с на каждую)
      for (let k = 0; k < 20 && loading.busy(); k++) await new Promise((r) => setTimeout(r, 1000));
      await loadModel(queue.shift()).catch(() => {});
    }
  };
  await Promise.all(Array.from({ length: phone ? 1 : 3 }, worker));
  allLoaded = true;
}
export const hasModel = (id) => !!models[id];
export function loadHi(id) {
  if (!allLoaded) return;
  hiWait[id] ??= readModel(id + '-hi', ['body', 'wheel', 'caliper']).then((m) => (hi[id] = m), () => {}); // не загрузилась — ездим на средней
  return hiWait[id];
}

// хоть одна машина есть? (до этого машину не создать)
export const modelsLoaded = () => Object.keys(models).length > 0;

// ---------- отрывные детали ----------
// Что отлетело, хранит число-маска: детали кузова, колёса (ПЛ, ПП, ЗЛ, ЗП) и взрыв. Оно же идёт друзьям по сети.
export const PARTS = ['front', 'rear', 'mirrorL', 'mirrorR', 'top'];
export const WHEEL_BIT = 32, BOOM = 512;
// Часть сетки: вершины общие, свой только список граней. keep(класс, деталь) — что оставить
const cuts = new Map();
function cut(M, part, key, keep) {
  const full = `${M.uid ??= THREE.MathUtils.generateUUID()}${part}${key}`;
  let g = cuts.get(full);
  if (g) return g;
  const src = M[part], idx = src.index.array, list = M.ranges[part].filter((r) => keep(r[0], r[1]));
  const out = new idx.constructor(list.reduce((n, r) => n + r[3], 0));
  let at = 0;
  for (const r of list) out.set(idx.subarray(r[2], r[2] + r[3]), at), (at += r[3]);
  g = new THREE.BufferGeometry();
  g.setIndex(new THREE.BufferAttribute(out, 1));
  for (const k in src.attributes) g.setAttribute(k, src.attributes[k]);
  g.boundingBox = src.boundingBox;
  g.boundingSphere = src.boundingSphere;
  cuts.set(full, g);
  SHARED.add(g);
  return g;
}
const clear = (c) => c === CLS.glass || c === CLS.lens;
const gone = (mask) => PARTS.filter((k, i) => mask & (1 << i));
const midGeo = (id, mask) => { const off = gone(mask); return cut(models[id], 'body', 'mid' + off, (c, p) => c !== CLS.lens && !off.includes(p)); };
const hiGeo = (id, mask, glass) => { const off = gone(mask); return cut(hi[id], 'body', (glass ? 'glass' : 'solid') + off, (c, p) => clear(c) === glass && p !== 'steer' && !off.includes(p)); };
// отлетевший кусок: форма и его середина в координатах машины
export function pieceOf(car, bit) {
  const M = models[car.model];
  const w = bit >= WHEEL_BIT ? Math.log2(bit / WHEEL_BIT) : -1;
  if (w >= 0) return M.wheels[w] && { geo: models[car.rim].wheel, mat: car.wheelMat, at: M.wheels[w], c: [0, 0, 0], r: M.R };
  const k = PARTS[Math.log2(bit)], c = M.centers[k];
  if (bit === 16 && car.noTop) {
    if (!car.wing) return null; // спойлера нет — отрываться нечему
    const p = car.wing.position.toArray();
    return { geo: car.wing.geometry, mat: car.mat, at: p, c: [0, 0, 0], r: 0.12 };
  }
  return c && { geo: cut(M, 'body', 'only' + k, (cl, p) => p === k && cl !== CLS.lens), mat: car.mat, at: c, c, r: 0.12 };
}

// машина на стоянке: без анимации; вблизи средняя модель, дальше — простая. Краска общая на цвет
const parkedMat = new Map();
export function parkedCar(id, color) {
  if (!models[id]) return null;
  let m = parkedMat.get(color);
  if (!m || m.isLow !== gfx.low) {
    m?.dispose();
    m = carMaterial(carUniforms(color));
    m.isLow = gfx.low;
    parkedMat.set(color, m);
    SHARED.add(m);
  }
  const M = models[id], lod = new THREE.LOD(), near = new THREE.Group(), body = new THREE.Mesh(midGeo(id, 0), m);
  near.add(body);
  M.wheels.forEach((h, i) => {
    const w = new THREE.Mesh(M.wheel, m);
    w.position.set(...h);
    if (i % 2) w.rotation.y = Math.PI;
    near.add(w);
  });
  body.castShadow = true;
  lod.addLevel(near, 0);
  lod.addLevel(new THREE.Mesh(M.far, m), 38);
  lod.traverse((o) => (o.userData.keep = true)); // сетки общие с игроками — при выгрузке участка не удаляем
  return lod;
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

const V3 = (a) => new THREE.Vector3(...a);
function mounts(M, bb) {
  const m = mountsFromBox(bb);
  if (M.plateF) m.plateF.pos = V3(M.plateF);
  if (M.plateR) {
    m.plateR.pos = V3(M.plateR);
    m.emblem.pos = V3([M.plateR[0], M.plateR[1] + 0.21, M.plateR[2]]);
  }
  if (M.flag) m.flagWave = V3(M.flag);
  return m;
}

const tc = new THREE.Color(), STICK = ['stripes', 'wave', 'flame', 'check', 'atlas', 'two'], GUN = ['sport', 'police', 'jeep'], FIRES = {};
const fireMat = (hex) => {
  const m = new THREE.MeshBasicMaterial({ color: hex });
  SHARED.add(m);
  return m;
};
// куда ставить спойлер: высота, место по длине, ширина
const WING_AT = { sport: [0.86, -2.0, 1.6], coupe: [0.945, -2.08, 1.42], hatch: [1.405, -1.62, 1.2], sedan: [0.945, -2.1, 1.4], police: [0.945, -2.1, 1.4], jeep: [1.78, -1.82, 1.34], bus: [1.88, -1.82, 1.36] };
// Машина. Перед смотрит в +Z, колёса стоят на y = 0. Размер столкновений у всех моделей одинаковый.
export function createCar(color, model, look = {}) {
  // нужная ещё не пришла — временно берём любую готовую; когда догрузится, main.js пересоздаст машину
  const police = model === 'police', id = models[model] ? model : models[DEFAULT_MODEL] ? DEFAULT_MODEL : Object.keys(models)[0], M = models[id];
  const group = new THREE.Group(), body = new THREE.Group(), detail = new THREE.Group();
  group.add(body);
  let paint = police ? 'white' : PAINTS[look.paint] ? look.paint : DEFAULT_PAINT;
  const mk = (geo, mat, shadow) => {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = shadow;
    return m;
  };
  const U = carUniforms(PAINTS[paint].hex);
  const mat = carMaterial(U);
  const shell = mk(midGeo(id, 0), mat, true);
  const far = mk(M.far, mat, false);
  far.visible = false;
  body.add(shell, detail);
  group.add(far);

  const Ur = rimUniforms(U), Uc = rimUniforms(U);
  const four = (geo, m) => {
    const w = new THREE.InstancedMesh(geo, m, 4); // 4 колеса — один вызов отрисовки
    w.castShadow = true;
    w.frustumCulled = false;
    group.add(w);
    return w;
  };
  const ex = M.exhaust;
  const flames = [-1, 1].map((s) => {
    const f = mk(flameGeo, flameMat, false);
    f.position.set(s * ex[0], ex[1], ex[2]);
    f.visible = false;
    return f;
  });
  body.add(...flames);
  const beams = mk(beamGeo, beamMat, false);
  beams.visible = false;
  group.add(beams);

  const car = { group, body, shell, far, detail, wheelMat: carMaterial(Ur), calMat: null, wheels: null, flames, beams, mat, U, rim: id, ride: 0, wheelR: M.R, hubs: M.wheels, seatAt: [0.36, Math.min(M.roof - 0.265, M.gauge ? M.gauge[1] + 0.34 : 9), M.cab - 0.86], hood: M.roof, spin: 0, steerA: 0, model: id, stand: id !== model && !!CAR_MODELS[model], lost: 0, low: gfx.low, lod: 'mid' };
  car.wheels = four(M.wheel, car.wheelMat);
  const shape = () => {
    const h = car.lod === 'hi';
    const cut = car.lost | (car.noTop ? 16 : 0); // свой спойлер снят или заменён
    shell.geometry = h ? hiGeo(id, cut, false) : midGeo(id, cut);
    if (car.glass) car.glass.geometry = hiGeo(id, car.lost | (car.noTop ? 16 : 0), true);
    if (car.wing) car.wing.visible = !(car.lost & 16);
  };
  // подробная версия: прозрачные стёкла, салон, руль, тормозные диски и суппорты
  car.setLod = (lod) => {
    if (lod === 'hi' && !hi[id]) (loadHi(id), (lod = 'mid'));
    const simple = car.own ? gfx.ownLow : gfx.low;
    if (car.low !== simple) {
      car.low = simple;
      for (const [k, u] of [['mat', U], ['wheelMat', Ur], ['calMat', Uc]]) {
        const old = car[k];
        if (!old) continue;
        car[k] = carMaterial(u, false, simple);
        group.traverse((o) => o.material === old && (o.material = car[k]));
        old.dispose();
      }
    }
    if (lod === 'hi' && car.rim !== id && !hi[car.rim] && car.own) loadHi(car.rim);
    if (lod === car.lod) return lod === 'hi' && rims();
    const was = car.lod;
    car.lod = lod;
    if (lod === 'hi' && !car.glass) {
      const H = hi[id];
      car.glass = mk(hiGeo(id, 0, true), carMaterial(U, true), false);
      car.glass.renderOrder = 2;
      car.calMat = carMaterial(Uc, false, car.low);
      car.calipers = four(H.caliper, car.calMat);
      car.steer = new THREE.Group();
      const sw = mk(cut(H, 'body', 'steer', (c, p) => p === 'steer'), car.mat, false);
      car.steer.position.set(...H.steer);
      sw.position.set(...H.steer).negate();
      car.steer.add(sw);
      car.hiModel = H; // по нему салон ставит приборы (cabin.js)
      body.add(car.glass, car.steer);
    }
    if (lod === 'hi' || was === 'hi') {
      const h = lod === 'hi';
      car.glass.visible = car.steer.visible = h;
      if (car.cabin) car.cabin.group.visible = h;
      car.calipers.visible = h;
      rims();
      shape();
      placeWheels(car);
    }
  };
  // чужие диски подгоняем под свой размер и ширину шины
  car.fit = new THREE.Vector3(1, 1, 1);
  function rims() {
    const h = car.lod === 'hi', W = (h && hi[car.rim]) || models[car.rim], g = W.wheel;
    if (car.wheels.geometry === g) return;
    car.wheels.geometry = g;
    const a = M.wheel.boundingBox, b = g.boundingBox, k = (a.max.y - a.min.y) / (b.max.y - b.min.y);
    car.fit.set((a.max.x - a.min.x) / (b.max.x - b.min.x), k, k);
    if (car.calipers && hi[car.rim]) car.calipers.geometry = hi[car.rim].caliper;
    placeWheels(car);
  }
  // ---------- тюнинг (список — в tune.js) ----------
  car.setTune = (v) => {
    const t = cleanTune(v), c = (u, k, mode) => (k ? (tc.setHex(COLORS[k]), u.uRim.value.set(tc.r, tc.g, tc.b, mode)) : u.uRim.value.set(0, 0, 0, 0));
    car.tune = t;
    car.rim = t.rim && models[t.rim] ? t.rim : id;
    c(Ur, t.rimCol, GUN.includes(car.rim) ? 2 : 1);
    c(Uc, t.cal, 3);
    U.uTint.value = { clear: 0.22, dark: 0.95 }[t.tint] ?? 0.62;
    U.uMatte.value = t.fin === 'matte' ? 1 : 0;
    U.uMetal.value = t.fin === 'metal' ? 1 : 0;
    U.uPearl.value = t.fin === 'pearl' ? 1 : 0;
    U.uCarbon.value = t.fin === 'carbon' ? 1 : 0;
    U.uChrome.value = t.fin === 'chrome' ? 1 : 0;
    U.uStick.value = STICK.indexOf(t.st) + 1;
    U.uStickC.value.setHex(COLORS[t.stCol || 'white']);
    car.ride = { low: -0.04, high: 0.07 }[t.ride] || 0;
    for (const f of flames) f.material = t.fire ? (FIRES[t.fire] ??= fireMat(COLORS[t.fire])) : flameMat;
    // спойлер
    car.noTop = !!t.sp;
    if (car.wing) body.remove(car.wing), (car.wing = null);
    if (t.sp && t.sp !== 'none') {
      const [y, z, w] = WING_AT[id];
      const g = wingGeo(t.sp, w);
      SHARED.add(g);
      car.wing = mk(g, car.mat, true);
      car.wing.position.set(0, y, z);
      body.add(car.wing);
    }
    // неон
    if (car.neon) (group.remove(car.neon), car.neon.children[0].material.dispose(), car.neon.children[1].material.dispose(), (car.neon = null));
    if (t.neon) {
      const n = (car.neon = new THREE.Group()), glow = mk(neonGeo, neonMaterial(COLORS[t.neon]), false), bar = new THREE.MeshBasicMaterial({ color: new THREE.Color(COLORS[t.neon]).lerp(tc.setHex(0xffffff), 0.35) });
      glow.position.y = 0.045;
      glow.scale.set(M.size[0] / 2.05, 1, M.size[2] / 4.6);
      n.add(glow);
      for (const s of [-1, 1]) {
        const b = mk(neonBar, bar, false);
        b.position.set(s * M.size[0] * 0.4, M.R * 0.5, 0);
        n.add(b);
      }
      group.add(n);
    }
    shape();
    rims();
    placeWheels(car);
  };
  // вмятины: одно число на машину (damage.js)
  car.dents = 0;
  car.setDents = (k) => {
    if (k === car.dents) return;
    car.dents = k;
    applyDents(U, M.wheels, k);
  };
  car.setLost = (mask) => {
    if (mask === car.lost) return;
    car.lost = mask;
    shape();
    detail.scale.setScalar(mask & 3 ? 1e-4 : 1); // номера улетают вместе с бампером
    U.uChar.value = mask & BOOM ? 1 : 0; // после взрыва — обгоревший кузов
    placeWheels(car);
  };
  const look2 = attachLook({ body: detail }, look, mounts(M, M.body.boundingBox));
  car.flag = look2.flag;
  car.setPlate = look2.setPlate;
  car.setPaint = (p) => {
    if (police || !PAINTS[p]) return;
    paint = p;
    U.uPaint.value.setHex(PAINTS[p].hex);
  };
  if (police)
    car.siren = [0xff2020, 0x1f5cff].map((hex, i) => {
      const l = mk(sirenGeo, new THREE.MeshPhongMaterial({ color: hex, shininess: 90 }), false);
      l.position.set(i ? 0.27 : -0.27, M.roof + 0.09, -0.2);
      l.userData = { on: new THREE.Color(hex), off: new THREE.Color(hex).multiplyScalar(0.06) };
      body.add(l);
      return l;
    });
  car.setTune(look.tune);
  placeWheels(car);
  return car;
}

// Чем дальше машина, тем она проще: рядом — подробная с салоном, дальше — средняя без номера и флага, вдали — одна упрощённая сетка
export function setCarDetail(car, dist) {
  const far = dist > (car.traffic ? 48 : 60); // машин потока много: их раньше заменяем простой моделью
  car.far.visible = far;
  car.body.visible = car.wheels.visible = !far;
  if (car.neon) car.neon.visible = dist < 45 && !(car.lost & BOOM);
  if (car.own) car.setLod(gfx.ownHi && dist < 60 ? 'hi' : 'mid');
  else car.setLod(!gfx.low && !car.traffic && dist < (car.lod === 'hi' ? gfx.near + 2 : gfx.near) ? 'hi' : 'mid');
  car.detail.visible = dist < 16;
  car.shell.castShadow = car.wheels.castShadow = dist < 35;
}

const wm = new THREE.Matrix4(), wq = new THREE.Quaternion(), we = new THREE.Euler(0, 0, 0, 'YXZ'), wp = new THREE.Vector3(), ws = new THREE.Vector3(1, 1, 1);
// Колёса: у каждой машины свои ступицы и радиус из модели. Смотрим, где земля под каждым колесом, и двигаем его в арке.
const hubW = new THREE.Vector3();
export function plantWheels(car, track, ref) {
  const was = track.refY, o = (car.plant ??= [0, 0, 0, 0]);
  car.group.updateMatrixWorld();
  if (ref !== undefined) track.refY = ref;
  for (let i = 0; i < 4; i++) {
    const h = car.hubs[i];
    hubW.set(h[0], h[1] - car.wheelR, h[2]).applyMatrix4(car.group.matrixWorld);
    o[i] = Math.max(-0.13, Math.min(0.13, track.heightAt(hubW.x, hubW.z) - hubW.y));
  }
  track.refY = was;
}
function placeWheels(car) {
  for (let i = 0; i < 4; i++) {
    ws.copy(car.fit).multiplyScalar(car.lost & (WHEEL_BIT << i) ? 0 : 1);
    const h = car.hubs[i], right = i % 2 === 1; // FL, FR, BL, BR; правые колёса — то же колесо, развёрнутое наружу
    we.set(right ? -car.spin : car.spin, (i < 2 ? car.steerA : 0) + (right ? Math.PI : 0), 0);
    car.wheels.setMatrixAt(i, wm.compose(wp.set(h[0], h[1] + (car.plant ? car.plant[i] : 0), h[2]), wq.setFromEuler(we), ws));
    if (!car.calipers) continue;
    we.x = 0; // суппорт поворачивает вместе с колесом, но не крутится
    car.calipers.setMatrixAt(i, wm.compose(wp, wq.setFromEuler(we), ws));
  }
  car.wheels.instanceMatrix.needsUpdate = true;
  if (car.calipers) car.calipers.instanceMatrix.needsUpdate = true;
}

const STEER_AXIS = new THREE.Vector3(0, 0.36, 0.93).normalize();
// поворотники: 0 — нет, 1 — левый, 2 — правый, 3 — аварийка. Фаза по общим часам игры, поэтому у всех мигает одинаково.
// Возвращает, какая сторона горит прямо сейчас, — для стрелок на щитке
export function setTurn(car, sig, now) {
  const t = (now % 720) / 720, on = sig && t < 0.56 ? Math.min(1, 0.12 + t / 0.3) : 0;
  car.U.uTurn.value.set(sig & 1 ? on : 0, sig & 2 ? on : 0);
  return [!!(sig & 1) && on > 0, !!(sig & 2) && on > 0];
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
    // фары, стоп-сигналы и белый задний ход — свечением самих ламп
    const night = car.beams.visible;
    car.U.uLight.value.set(night ? 1 : 0.4, braking ? 1 : night ? 0.35 : 0.08, speed < -0.6 && !car.parked ? 1 : 0);
    if (car.steer) car.steer.quaternion.setFromAxisAngle(STEER_AXIS, -car.steerA * 3.2);
  }
  suspension(car, dt, speed);
  if (car.siren) {
    const on = (performance.now() / 1000) % 0.5 < 0.25 ? 0 : 1;
    car.siren.forEach((l, i) => l.material.emissive.copy(i === on ? l.userData.on : l.userData.off));
  }
}

// ---------- подвеска: перенос веса ----------
// Кузов (car.body) качается на пружине относительно колёс: клевок при торможении, приседание при разгоне,
// крен в поворотах. Ускорения считаются по изменению скорости и курса машины, поэтому работает
// одинаково для своей машины, ботов и соперников по сети.
export const SUSPENSION = {
  spring: 95, // жёсткость пружины, 1/с² (на единицу массы)
  bump: 8.5, // амортизатор на сжатии
  rebound: 12.5, // и на отбое: отдаёт медленнее, поэтому машина не прыгает мячиком
  bar: 38, // стабилизатор поперечной устойчивости
  stop: 0.085, // м — дальше пружина упирается в отбойник
  pitchPerAcc: 0.003, // рад на м/с²
  rollPerAcc: 0.0021,
};
// Кузов висит на четырёх пружинах, у каждого колеса своя. Состояние: высота h, клевок p, крен r.
// На кузов действуют разгон, торможение, поворот и толчки колёс; дорога под каждым колесом своя (car.plant).
const CORNERS = [[1.4, 0.8], [1.4, -0.8], [-1.4, 0.8], [-1.4, -0.8]];
function suspension(car, dt, speed) {
  const P = SUSPENSION, K = (car.chassis ??= chassisOf(car.model)), g = car.group, gy = g.position.y;
  const S = (car._susp ??= { spd: speed, yaw: g.rotation.y, acc: 0, lat: 0, y: gy, vy: 0, gp: g.rotation.x, gr: g.rotation.z, h: 0, hv: 0, p: 0, pv: 0, r: 0, rv: 0, w: [0, 0, 0, 0], load: [1, 1, 1, 1] });
  if (dt <= 0) return;
  let dyaw = g.rotation.y - S.yaw;
  dyaw = Math.atan2(Math.sin(dyaw), Math.cos(dyaw));
  const k = Math.min(1, dt * 8);
  // сглаживание: шаги физики и сетевые снимки дают «шумное» ускорение
  S.acc += (THREE.MathUtils.clamp((speed - S.spd) / dt, -60, 60) - S.acc) * k;
  S.lat += (THREE.MathUtils.clamp((speed * dyaw) / dt, -55, 55) - S.lat) * k;
  // кузов по инерции отстаёт от колёс: бордюр и стык дороги сжимают пружины, а не подбрасывают машину
  const dy = gy - S.y, dp = g.rotation.x - S.gp, dr = g.rotation.z - S.gr;
  if (Math.abs(dy) > 1 || Math.abs(dyaw) > 0.6) S.vy = S.h = S.hv = S.p = S.pv = S.r = S.rv = S.acc = S.lat = 0;
  else {
    S.vy += (dy / dt - S.vy) * Math.min(1, dt * 7);
    S.h = THREE.MathUtils.clamp(S.h - (dy - S.vy * dt), -0.11, 0.11);
    S.p = THREE.MathUtils.clamp(S.p - dp * 0.5, -0.09, 0.09);
    S.r = THREE.MathUtils.clamp(S.r - dr * 0.5, -0.12, 0.12);
  }
  Object.assign(S, { y: gy, gp: g.rotation.x, gr: g.rotation.z, spd: speed, yaw: g.rotation.y });
  const ks = P.spring * K.spr, cb = P.bump * K.damp, cr = P.rebound * K.damp, bar = P.bar * K.bar;
  // силы инерции: выше центр масс — сильнее клевок и крен
  const tall = K.h / 0.5, fp = -S.acc * P.pitchPerAcc * tall * P.spring, fr = S.lat * P.rollPerAcc * tall * (P.spring + P.bar);
  for (let t = Math.min(dt, 0.1); t > 1e-6; t -= 1 / 120) {
    const q = Math.min(t, 1 / 120);
    let Fh = 0, Fp = 0, Fr = 0;
    for (let i = 0; i < 4; i++) {
      const [z, x] = CORNERS[i], to = car.plant ? car.plant[i] : 0, was = S.w[i];
      // колесо следует за дорогой почти сразу, кузов — через пружину
      S.w[i] += (to - S.w[i]) * Math.min(1, q * 45);
      const d = S.h - z * S.p + x * S.r - S.w[i], v = S.hv - z * S.pv + x * S.rv - (S.w[i] - was) / q, over = Math.abs(d) - P.stop;
      let f = -ks * d - (v < 0 ? cb : cr) * v;
      if (over > 0) f -= Math.sign(d) * over * ks * 6;
      S.load[i] = Math.max(0, 1 + f / 9.81);
      (Fh += f / 4), (Fp -= (f * z) / (4 * 1.96)), (Fr += (f * x) / (4 * 0.64));
    }
    S.hv += Fh * q;
    S.pv += (Fp + fp) * q;
    S.rv += (Fr + fr - bar * S.r) * q;
    S.h += S.hv * q;
    S.p += S.pv * q;
    S.r += S.rv * q;
  }
  // стоим — кузов неподвижен
  if (Math.abs(speed) < 0.05 && Math.abs(S.hv) + Math.abs(S.pv) + Math.abs(S.rv) < 5e-3 && Math.abs(S.acc) + Math.abs(S.lat) < 0.05) S.hv = S.pv = S.rv = 0;
  car.body.rotation.x = S.p;
  car.body.rotation.z = S.r;
  car.body.position.y = car.ride + S.h;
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
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ toneMapped: false, map: tex, transparent: true, fog: false, depthWrite: false }));
  sprite.scale.set(4.4, 1.1, 1);
  sprite.position.y = 2.9;
  return sprite;
}

// ---------- настройки дрифта (меняйте здесь) ----------
export const DRIFT = {
  boostAfter: 0.55,    // столько секунд заноса нужно для ускорения
  minSpeed: 9, // м/с — медленнее занос не держится
  powerSpeed: 18, // м/с — с этой скорости занос начинается коротким тормозом в повороте
  tapMax: 0.45, // с — тормоз дольше этого — обычное торможение, без заноса
  grip: 7, // обычное сцепление на асфальте (чем больше, тем быстрее гасится боковое скольжение)
  gripOff: 6, // вне дороги
  gripHandbrake: 0.9, // на ручнике
  gripDrift: 1.9, // в заносе с газом — держит угол
  gripDriftLift: 4.2, // в заносе без газа — машина выравнивается
  counterGrip: 1.4, // добавка при контрруле
  maxSlip: 0.95, // рад (~55°) — больше угол не растёт
  exitSlip: 0.1, // рад — меньше этого угла занос заканчивается
  handbrakeYaw: 1.5,
  angle: 0.36, // рад (~21°) — угол заноса, пока руль повёрнут внутрь
  angleSteer: 0.24, // руль в сторону заноса добавляет угол, контрруль — убирает
  angleGas: 0.08, // газ добавляет угол, без газа угол уменьшается
  angleHold: 3.2, // как быстро машина возвращается к нужному углу
  keepYaw: 0.75, // доля обычного поворота руля, которая остаётся в заносе
  carry: 0.32, // доля боковой скорости, переходящая в скорость вперёд
  regain: 3.2, // скорость восстановления сцепления, 1/с
};

// ---------- руль и вес машины ----------
export const HANDLING = {
  steerIn: 9,   // как быстро руль доходит до упора на малой скорости, 1/с
  steerInFast: 5.5, // то же на максимальной — на скорости машина не дёргается
  steerBack: 10,   // возврат руля в центр
  yawMax: 2.2,    // рад/с — предел поворота на малой скорости
  inertia: 13,     // инерция кузова: меньше — машина «тяжелее» входит в поворот
  scrub: 0.16,    // сколько скорости съедает поворот на пределе шин
  returnAngle: 0.26, // рад — под таким углом машина возвращается с обочины на дорогу
  returnPull: 2.6, // сила этой помощи
  align: 0.9,     // руль отпущен — машина сама выравнивается вдоль дороги
};

// ---------- аркадная физика ----------
const FALL = 24; // м/с² — сила тяжести в прыжке (аркадная: летим красиво, но недолго)
// Высота машины над дорогой: едет по трамплину, взлетает с его края, падает и приземляется.
// o — объект с полями y, vy, air (свой у игрока и у каждой машины на экране). Возвращает силу удара о землю.
export function rideHeight(o, ground, ramp, dt, free = false) {
  if (o.y === undefined || Math.abs(o.y - ground) > 14) {
    Object.assign(o, { y: ground, vy: 0, air: 0, ramp: 0 });
    return 0;
  }
  let land = 0;
  // в городе и открытом мире: съехал с высокого края — падает, а не прилипает вниз
  if (free && !(o.air > 0) && ground < o.y - 0.45) (o.air = 1e-3), (o.vy = Math.min(3, o.vy || 0));
  if (o.air > 0 || (o.ramp > 0.25 && ground < o.y - 0.12)) {
    o.air += dt;
    o.vy -= FALL * dt;
    o.y += o.vy * dt;
    if (o.y <= ground) {
      land = Math.max(0, -o.vy);
      Object.assign(o, { y: ground, vy: 0, air: 0 });
    }
  } else {
    // скорость подъёма запоминаем: с ней машина и взлетит
    const v = (ground - o.y) / Math.max(dt, 1e-3);
    if (free) o.vy = Math.max(-6, Math.min(6, v)) * 0.2 + (o.vy || 0) * 0.8;
    else o.vy = ramp > 0 ? o.vy + (Math.min(14, Math.max(0, v)) - o.vy) * Math.min(1, dt * 40) : 0;
    o.y = ground;
  }
  o.ramp = ramp;
  return land;
}

// Как машина стоит на дороге: высота и наклон — по передним и задним колёсам, поэтому они не проваливаются в трамплин
const AXLE = 1.4, TRACK = 0.8;
export function seat(track, x, z, yaw, hint, pr) {
  const sn = Math.sin(yaw), cs = Math.cos(yaw);
  if (track.free) {
    // каждое колесо стоит на своей точке; кузов — плоскость по всем четырём
    const at = (a, b) => track.heightAt(x + sn * a + cs * b, z + cs * a - sn * b), fl = at(AXLE, TRACK), fr = at(AXLE, -TRACK), bl = at(-AXLE, TRACK), br = at(-AXLE, -TRACK);
    // одно колесо над ямой или кромкой не должно ронять всю машину: крайнее значение берём с малым весом
    const h = [fl, fr, bl, br], mid = (fl + fr + bl + br) / 4, w = h.map((v) => 1 / (1 + Math.max(0, mid - v - 0.12) * 14)), s = w[0] + w[1] + w[2] + w[3];
    const y = (fl * w[0] + fr * w[1] + bl * w[2] + br * w[3]) / s;
    return { ground: y, ramp: 0, pitch: -Math.atan2((fl + fr - bl - br) / 2, AXLE * 2), roll: Math.max(-0.35, Math.min(0.35, Math.atan2((fl + bl - fr - br) / 2, TRACK * 2))) };
  }
  const low = (p) => p.y - 0.02 * Math.min(1, Math.max(0, Math.abs(p.off) - ROAD_HALF)); // обочина и поле вровень с дорогой
  const F = track.project(x + sn * AXLE, z + cs * AXLE, hint), B = track.project(x - sn * AXLE, z - cs * AXLE, hint);
  let hf = low(F), hb = low(B), ramp = 0;
  const n = track.rampNear(pr.i, pr.along, pr.off, AXLE, AXLE);
  if (n) {
    const at = (p) => (p.i - n.r.i) * track.seg + p.along, a = at(F), b = at(B);
    if (Math.min(a, b) < n.r.len) {
      const up = track.rampH(n.r, a), dn = track.rampH(n.r, b);
      hf += up;
      hb += dn;
      ramp = (up + dn) / 2;
    }
  }
  return { ground: (hf + hb) / 2 - ramp, ramp, roll: 0, pitch: -Math.atan2(hf - hb, AXLE * 2) };
}

// у самой земли нос не опускаем ниже колёс
export const flightPitch = (p, h) => {
  const lim = Math.asin(Math.min(0.5, Math.max(0, h / AXLE)));
  return Math.max(-lim, Math.min(lim, p));
};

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
    this.roll = 0; // наклон вбок вместе с дорогой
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
    this.yawV = 0; // скорость поворота кузова
    this.knock = 0; // добавка к ней после удара
    this.ride = {}; // прыжок: высота, скорость падения, сколько в воздухе
    this.land = 0;
    this.pull = 0; // без колеса машину тянет в сторону
    this.help = false; // помощь в управлении: держит дорогу, притормаживает перед крутым поворотом
    this.sens = 1; // чувствительность руля из настроек: 0,5…2
    this.spec = PLAIN; // характер машины (drive.js → CAR_STATS)
    this.gear = 1;
    this.shiftT = 0;
    this.brakeT = 0;
    this.kick = 0;
    this.boost = 0; // давление турбины 0…1
    this.mode = 'easy'; // режим езды (drive.js → MODES)
    this.chassis = chassisOf(DEFAULT_MODEL);
    this.manual = false; // ручная коробка: gearUp / gearDown
    this.rpm = 0.12; // доля красной зоны
    this.spin = 0; // пробуксовка ведущих колёс 0…1
    this.sim = { u: 0, w: 0, r: 0, ax: 0, ay: 0, steer: 0 };
  }
  // на сколько передач можно вверх и вниз — только в ручной коробке; двигатель не перекрутить
  shift(d) {
    const g = this.gear + d;
    if (!this.manual || g < 1 || g > 6 || (d < 0 && Math.abs(this.fwd) > GEARS[g] * 1.03)) return false;
    this.gear = g;
    this.shiftT = ENGINE.shift;
    return true;
  }

  reset(pos, yaw) {
    this.pos.copy(pos);
    this.yaw = yaw;
    this.vx = this.vz = this.fwd = this.lat = this.steer = 0;
    this.hint = -1;
    this.ride = {};
    this.roll = 0;
    this.driftMode = false;
    this.charge = this.miniT = 0;
    this.yawV = this.knock = this.shiftT = this.brakeT = this.kick = this.feint = this.driftT = 0;
    this.gear = 1;
    this.rpm = 0.12;
    this.spin = 0;
    Object.assign(this.sim, { u: 0, w: 0, r: 0, ax: 0, ay: 0 });
    this.grip = DRIFT.grip;
  }

  update(dt, input, track) {
    const flying = this.ride.air > 0;
    if (flying) input = { steer: 0.25 * (input.steer ?? (input.left ? 1 : 0) - (input.right ? 1 : 0)), nitro: input.nitro }; // в воздухе колёса не держат
    const hx = Math.sin(this.yaw), hz = Math.cos(this.yaw);
    const rx = Math.cos(this.yaw), rz = -Math.sin(this.yaw);
    let fwd = this.vx * hx + this.vz * hz;
    let lat = this.vx * rx + this.vz * rz;

    if (track.free) track.refY = this.ride.y === undefined ? this.pos.y + 0.6 : this.pos.y; // уровень: под мостом мы или на нём
    const pr0 = track.project(this.pos.x, this.pos.z, this.hint);
    if (track.free) track.face(pr0, this.yaw);
    this.hint = pr0.i;
    this.onRoad = Math.abs(pr0.off) < ROAD_HALF + CURB_W;

    // открытый мир: в гору тяжелее, под гору легче
    if (track.free && !flying && Math.abs(fwd) > 0.5) fwd += 9 * Math.sin(this.pitch) * dt;

    // нитро
    if (this.nitro <= 0.001) this.nitroLock = true;
    else if (this.nitro >= 0.15) this.nitroLock = false;
    const useNitro = !!(input.nitro && !input.down && !this.nitroLock && fwd > 1);
    this.miniT = input.down ? 0 : Math.max(0, this.miniT - dt);
    this.boosting = useNitro || this.miniT > 0;
    const draft = input.draft || 0; // слипстрим за другой машиной
    if (useNitro) this.nitro = Math.max(0, this.nitro - 0.3 * dt);
    else this.nitro = Math.min(1, this.nitro + ((this.drifting ? 0.14 : 0.05) + draft * 0.08) * dt);
    // включил нитро — короткий сильный толчок
    if (useNitro && !this.wasNitro) this.kick = 0.35;
    this.wasNitro = useNitro;
    this.kick = Math.max(0, this.kick - dt);

    if (track.padAt(pr0.i, pr0.along, pr0.off)) this.nitro = Math.min(1, this.nitro + 1.6 * dt); // полоса нитро
    const absOff0 = Math.abs(pr0.off);
    this.onCurb = absOff0 > ROAD_HALF && absOff0 < ROAD_HALF + CURB_W && track.isCurb(pr0.i);

    // коробка: на переключении тяга на миг пропадает
    const v0 = Math.max(0, fwd);
    // без газа коробка переходит вверх раньше: мотор не воет на ровном ходу
    if (!this.manual) {
      if (this.gear < 6 && v0 > GEARS[this.gear] * (input.up || this.gear < 2 ? 1 : 0.82)) {
        this.gear++;
        if (input.up) this.shiftT = ENGINE.shift;
      } else if (this.gear > 1 && v0 < GEARS[this.gear - 1] * (input.up ? 1 : 0.82) - 2.5) this.gear--;
    }
    // обороты связаны со скоростью и передачей; на месте сцепление проскальзывает
    const turns = fwd < 0 ? -fwd / GEARS[1] : v0 / GEARS[this.gear], slipR = input.up ? Math.max(0, 0.42 - turns) * (v0 < GEARS[1] ? 1 : 0.35) : 0, wantR = Math.min(1.02, Math.max(0.12, turns + slipR + this.spin * 0.18));
    this.rpm += (wantR - this.rpm) * Math.min(1, dt * (this.shiftT > 0 ? 16 : 24));
    const cut = this.manual && turns >= 1 ? 0 : 1; // отсечка: на пределе передачи мотор не тянет
    this.shiftT = Math.max(0, this.shiftT - dt);

    const S = this.spec, M = MODES[this.mode] || MODES.easy;
    if (this.mode === 'sim' && !flying) return this.simulate(dt, input, track, pr0, fwd, lat, { useNitro, draft, cut, S });
    this.spin = 0;
    // турбина: давление растёт на газу и с оборотами, при сбросе газа и переключении уходит
    const rev = Math.min(1, Math.max(0, (v0 - GEARS[this.gear - 1]) / (GEARS[this.gear] - GEARS[this.gear - 1])));
    const want = input.up && !input.down && S.t > 1 ? 0.35 + 0.65 * rev : 0;
    this.boost += (want - this.boost) * Math.min(1, dt * (want > this.boost ? 1.6 : 5));
    if (this.shiftT > 0) this.boost *= 1 - Math.min(1, dt * 4);
    let a = -Math.sign(fwd) * airDrag(fwd) * (S.a / S.v ** 3) * (1 - draft * 0.35);
    if (input.up || useNitro) {
      a += Math.min(ENGINE.launch, (ENGINE.power * pullAt(Math.max(this.rpm, v0 < GEARS[1] ? 0.7 : 0))) / Math.max(1, v0)) * S.a * (1 + turboOf(S) * this.boost) * (this.shiftT > 0 && !useNitro ? 0.2 : 1) * (input.up || useNitro ? cut || (useNitro ? 0.5 : 0) : 0) + draft * 2;
      if (fwd < 0) a += 20; // катимся назад — газ сначала останавливает
    }
    if (useNitro) a += nitroAccel(v0) * S.n * (this.kick > 0 ? 1.5 : 1);
    if (this.miniT > 0) a += nitroAccel(v0 + 8) * 0.9;
    if (input.down) a -= fwd > 1 ? brakeOf(S) : fwd > -14 ? 15 : 0;
    this.braking = !!(input.down && fwd > 1);
    fwd += a * dt;
    const drag = (this.onRoad ? 0 : 0.13) + (this.onCurb ? 0.1 : 0) + (input.up || input.down || useNitro || flying ? 0 : 0.07 + 0.14 * this.rpm) + (input.handbrake ? 0.75 : 0);
    fwd -= fwd * drag * dt;
    if (!input.up && !input.down && !useNitro && !flying) fwd -= Math.sign(fwd) * Math.min(Math.abs(fwd), 0.5 * dt); // сопротивление качению

    // руль: кнопки (−1/0/1) или плавное значение у бота и на экране телефона
    const H = HANDLING;
    const target = input.steer !== undefined ? input.steer : (input.left ? 1 : 0) - (input.right ? 1 : 0);
    const fast = Math.min(1, Math.abs(fwd) / MAX_SPEED);
    const turning = Math.abs(target) > Math.abs(this.steer) && target * this.steer >= 0;
    const rate = turning ? H.steerIn + (H.steerInFast - H.steerIn) * fast : H.steerBack;
    this.steer += (target - this.steer) * Math.min(1, dt * rate * this.sens * M.turn * (this.driftMode ? 1.5 : 1));
    const low = Math.max(this.onRoad || Math.abs(fwd) < 0.8 ? 0 : 0.45, Math.min(1, Math.abs(fwd) / 8)); // на обочине руль слушается и на малой скорости
    // быстрее, чем держат шины, повернуть нельзя: на скорости дуга шире, перед крутым поворотом надо тормозить или дрифтовать
    const hold = sideGrip(Math.abs(fwd)) * S.g * M.grip * track.grip * (this.onRoad ? 1 : 0.9) * (this.help ? 1.3 : 1);
    const gain = this.sens < 1 ? 0.5 + 0.5 * this.sens : 1 + (this.sens - 1) * 0.18;
    let yawRate = this.steer * gain * Math.min(H.yawMax * low, hold / Math.max(1, Math.abs(fwd))) * (fwd < 0 ? -1 : 1);
    // ---- управляемый дрифт ----
    // вход: ручник на скорости или резкий руль с газом на большой скорости (перегазовка);
    // в заносе задняя ось держит меньше, газ поддерживает угол, контрруль и сброс газа выравнивают машину
    const D = DRIFT;
    const spd = Math.abs(fwd);
    const slip = Math.atan2(Math.abs(lat), Math.max(1, spd)); // угол скольжения, рад
    // короткое нажатие тормоза в повороте срывает задние колёса в занос; долгое — просто тормозит
    this.feint = Math.max(0, (this.feint || 0) - dt);
    if (input.down) this.brakeT += dt;
    else {
      if (this.brakeT > 0 && this.brakeT < D.tapMax && Math.abs(this.steer) > 0.45 && spd > D.powerSpeed) this.feint = 0.3;
      this.brakeT = 0;
    }
    const sSigned0 = Math.atan2(-lat, Math.max(1, spd));
    if (!this.driftMode && spd > D.minSpeed && (input.handbrake || (this.feint > 0 && input.up && !input.down) || (this.mode === 'drift' && input.up && Math.abs(this.steer) > 0.75 && spd > 14 && spd < 45))) {
      this.driftMode = true;
      this.driftDir = Math.sign(Math.abs(this.steer) > 0.2 ? this.steer : sSigned0) || 1; // сторона заноса фиксируется при входе
    }
    if (this.driftMode && input.handbrake && Math.abs(sSigned0) > 0.05) this.driftDir = Math.sign(sSigned0);
    if (this.driftMode && (spd < D.minSpeed - 2 || (sSigned0 * this.driftDir < D.exitSlip && !input.handbrake && this.driftT > 0.3))) this.driftMode = false;
    this.driftT = this.driftMode ? this.driftT + dt : 0;
    const slideSign = Math.sign(lat) || 1;
    const counter = this.driftMode && this.steer * slideSign > 0.15; // руль в сторону заноса = контрруль
    if (input.handbrake) yawRate *= D.handbrakeYaw;
    else if (this.driftMode) {
      // угол заноса держится сам: руль в сторону заноса держит угол,
      // отпущенный руль и контрруль — машина выравнивается. Газ добавляет угол, сброс газа — убирает.
      const dir = this.driftDir; // +1 — занос влево
      const sSigned = Math.atan2(-lat, Math.max(1, Math.abs(fwd)));
      // руль отпущен — угол уходит к нулю, занос заканчивается сам
      const into = Math.min(1, Math.max(0, this.steer * dir * 2.5));
      const want = dir * Math.max(0, (D.angle * M.slide * (1 + ((S.d ?? 1) - 1) * 3) + (input.up ? D.angleGas : -D.angleGas)) * into + D.angleSteer * this.steer * dir);
      yawRate = yawRate * D.keepYaw + (want - sSigned) * D.angleHold;
    }
    let gripT = (this.onRoad ? D.grip : D.gripOff) * track.grip;
    if (input.handbrake) gripT = D.gripHandbrake;
    else if (this.driftMode) gripT = (input.up ? D.gripDrift : D.gripDriftLift) / M.slide;
    if (counter) gripT += D.counterGrip;
    if (slip > D.maxSlip) gripT += (slip - D.maxSlip) * 14; // не даём развернуться волчком
    // сцепление меняется плавно — выход из заноса без рывка
    this.grip += (gripT - this.grip) * Math.min(1, dt * (gripT > this.grip ? D.regain : 12));
    const lat0 = Math.abs(lat);
    // шины тянут вбок не сильнее своего предела (в заносе предел выше — он нужен, чтобы дрифт заправлял в поворот)
    const pull = Math.min(lat0 * (1 - Math.exp(-this.grip * dt)), hold * (this.driftMode ? 1.5 : 1.15) * dt);
    lat -= Math.sign(lat) * pull;
    // поворот на пределе шин съедает скорость
    if (!this.driftMode && spd > 12) fwd -= fwd * H.scrub * Math.min(1, (pull / dt / hold) ** 2) * dt;
    // в заносе часть бокового скольжения переходит в скорость вперёд — машина не «вязнет»
    if (this.driftMode && input.up && fwd > 0 && !input.handbrake) fwd += (lat0 - Math.abs(lat)) * D.carry;

    // скорость собираем в старых осях, поворот применяем после — так появляется занос
    this.vx = hx * fwd + rx * lat;
    this.vz = hz * fwd + rz * lat;
    if (this.help && !this.driftMode && !flying && this.onRoad && fwd > 8 && !pr0.cross) {
      let da = Math.atan2(pr0.t.x, pr0.t.z) - this.yaw;
      da = Math.atan2(Math.sin(da), Math.cos(da));
      if (Math.abs(da) < 0.9) {
        // машина сама поворачивает вместе с дорогой; руль — чтобы перестроиться. Рулишь — помощь слабее
        const N = track.N, dir = pr0.dir || 1, near = track.curv[(pr0.i + dir * Math.round((fwd * 0.12) / track.seg) + N) % N] * dir;
        const free = 1 - Math.min(1, Math.abs(this.steer)) * 0.55;
        yawRate += near * fwd * (0.55 + 0.45 * free) + da * 2.4 * free;
        // у края асфальта мягко возвращаем к середине
        const edge = Math.abs(pr0.off) - (ROAD_HALF - 2.5);
        if (edge > 0 && target === 0) yawRate -= Math.sign(pr0.off) * Math.min(0.35, edge * 0.12);
        const cap = (hold * 1.15) / Math.max(8, fwd);
        yawRate = Math.max(-Math.max(cap, 0.4), Math.min(Math.max(cap, 0.4), yawRate));
      }
      // впереди крутой поворот, а скорость велика — сама притормаживает
      let c = 0;
      for (let k = 4; k < (fwd * 1.05) / track.seg; k += 3) c = Math.max(c, Math.abs(track.curv[(pr0.i + k * (pr0.dir || 1) + track.N) % track.N]));
      const safe = cornerSpeed(c, track.grip * S.g * 1.3) * 0.97;
      if (fwd > safe && !input.handbrake) fwd -= Math.min(20, (fwd - safe) * 4) * dt;
    } else if (!this.driftMode && target === 0 && !flying && this.onRoad && fwd > 10 && !pr0.cross) {
      let da = Math.atan2(pr0.t.x, pr0.t.z) - this.yaw;
      da = Math.atan2(Math.sin(da), Math.cos(da));
      if (Math.abs(da) < 0.35) yawRate += da * H.align * Math.min(1, fwd / 30);
    }
    // в поле можно кататься свободно; отпустил руль — машина сама возвращается к дороге
    if (!track.free && !this.onRoad && !this.driftMode && !flying && fwd > 1 && target === 0) {
      let da = Math.atan2(pr0.t.x, pr0.t.z) - Math.sign(pr0.off) * H.returnAngle - this.yaw;
      da = Math.atan2(Math.sin(da), Math.cos(da));
      if (Math.abs(da) < 1.7) yawRate += Math.max(-0.6, Math.min(0.6, da)) * H.returnPull;
    }
    // у кузова есть вес: поворот набирается и гаснет не мгновенно
    if (this.pull && !flying) yawRate += this.pull * Math.min(1, fwd / 20);
    this.yawV += (yawRate - this.yawV) * Math.min(1, dt * H.inertia);
    this.yaw += (this.yawV + this.knock) * dt;
    this.knock *= Math.exp(-dt * (flying ? 0.4 : 4));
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

    this.settle(track, dt);
  }

  // Режим «Симулятор»: те же мотор, коробка и турбина, но движение считают четыре шины (drive.js → simStep)
  simulate(dt, input, track, pr0, fwd, lat, { useNitro, draft, cut, S }) {
    const K = this.chassis, q = this.sim, v0 = Math.max(0, fwd), rev = Math.min(1, Math.max(0, this.rpm));
    const want = input.up && !input.down && S.t > 1 ? 0.25 + 0.75 * rev : 0;
    this.boost += (want - this.boost) * Math.min(1, dt * (want > this.boost ? 0.9 + rev * 1.6 : 5));
    const target = input.steer !== undefined ? input.steer : (input.left ? 1 : 0) - (input.right ? 1 : 0), fast = Math.min(1, Math.abs(fwd) / 60);
    this.steer += (target - this.steer) * Math.min(1, dt * (6.5 - 3.2 * fast) * this.sens);
    // мощность настоящая: киловатты машины × прокачка; на передаче её меняют обороты
    const kw = K.kw * S.a * (1 + turboOf(S) * this.boost) * pullAt(Math.max(this.rpm, v0 < GEARS[1] ? 0.6 : 0)) * 0.86;
    let thrust = 0;
    if (input.up) thrust = fwd < -0.5 ? 6 : Math.min(9.5, (kw * 1000) / K.m / Math.max(3, v0)) * (this.shiftT > 0 ? 0.1 : 1) * cut;
    if (useNitro) thrust += 5 * S.n;
    // лёгкая система стабилизации: корма поехала — тяга убирается, но не до нуля; на ручнике и в контрруле не мешает
    const loose = Math.abs(q.beta || 0) - 0.13;
    if (loose > 0 && thrust > 0 && !input.handbrake && this.steer * lat <= 0.5) thrust *= Math.max(0.12, 1 - loose * 7);
    const back = input.down && fwd < 1;
    if (back) thrust = fwd > -11 ? -4 : 0;
    this.braking = !!(input.down && fwd > 1);
    // бездорожье держит хуже; полный привод 4WD теряет меньше
    const ground = this.onRoad ? 1 : K.drv === '4WD' ? 0.78 : 0.6;
    Object.assign(q, { u: fwd, w: lat, r: this.yawV, steer: this.steer });
    for (let n = 0; n < 2; n++) simStep(q, dt / 2, { c: K, grip: S.g * track.grip ** 2 * ground, thrust, brake: this.braking ? 13.5 * (1 + ((S.b ?? 1) - 1) * 2) : fwd < -1 && input.up ? 8 : 0, hand: !!input.handbrake, assist: false, drag: K.air * (S.a / S.v ** 3) * (1 - draft * 0.35), engine: input.up || back ? 0 : 0.35 + 1.1 * this.rpm, slope: track.free && Math.abs(fwd) > 0.3 ? 9.81 * Math.sin(this.pitch) : 0 });
    this.spin = q.spin;
    const hx = Math.sin(this.yaw), hz = Math.cos(this.yaw), rx = Math.cos(this.yaw), rz = -Math.sin(this.yaw);
    this.vx = hx * q.u + rx * q.w;
    this.vz = hz * q.u + rz * q.w;
    this.yawV = q.r + (this.pull ? this.pull * Math.min(1, q.u / 20) * dt * 4 : 0);
    this.yaw += this.yawV * dt;
    this.pos.x += this.vx * dt;
    this.pos.z += this.vz * dt;
    this.fwd = q.u;
    this.lat = q.w;
    this.driftMode = false;
    this.charge = this.miniT = 0;
    this.heldBrake = !!input.handbrake;
    this.drifting = Math.abs(q.beta) > 0.2 && Math.abs(q.u) > 9;
    this.driftDir = -Math.sign(q.w) || 1;
    this.settle(track, dt);
  }

  // стены, посадка на дорогу и наклон — общие для всех режимов
  settle(track, dt) {
    // отбойники
    const pr = track.project(this.pos.x, this.pos.z, this.hint);
    this.hint = pr.i;
    const lim = track.edgeAt(pr.i, pr.off, pr.along) - 1.1;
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
        // удар под углом: отскок и потеря скорости тем больше, чем прямее удар; вскользь — почти без потерь
        this.vx -= nx * vn * 1.25;
        this.vz -= nz * vn * 1.25;
        const keep = 1 - Math.min(0.35, Math.max(0, vn - 4) * 0.014);
        this.vx *= keep;
        this.vz *= keep;
        this.wallHit = vn;
      }
    }

    // развилка в чёрном ходе: стена посередине
    const half = track.splitAt(pr.i);
    if (half > 0 && Math.abs(pr.off) < half + 1.15) {
      const sg = Math.sign(pr.off) || 1, nx = -pr.s.x * sg, nz = -pr.s.z * sg, push = half + 1.15 - Math.abs(pr.off);
      this.pos.x -= nx * push;
      this.pos.z -= nz * push;
      const vn = this.vx * nx + this.vz * nz;
      this.scrape = { x: this.pos.x + nx, z: this.pos.z + nz, y: pr.y };
      if (vn > 0) {
        this.vx -= nx * vn * 1.25;
        this.vz -= nz * vn * 1.25;
        this.wallHit = Math.max(this.wallHit, vn);
      }
    }

    // нос и корма: машина длинная, её нельзя считать точкой
    this.sides(track);
    if (this.wallHit > 3) this.charge = this.miniT = 0; // удар в стену срывает дрифт
    if (this.scrape && this.fwd > 0.5) {
      // трёмся о стену: теряем немного скорости, нос отводит вдоль дороги — машина не прилипает
      this.vx -= this.vx * 0.25 * dt;
      this.vz -= this.vz * 0.25 * dt;
      let da = Math.atan2(pr.t.x, pr.t.z) - this.yaw;
      da = Math.atan2(Math.sin(da), Math.cos(da));
      if (Math.abs(da) < 1.55 && !track.free) this.yaw += da * Math.min(1, dt * 4);
    }

    // высота и наклон по рельефу дороги
    const pr2 = track.project(this.pos.x, this.pos.z, this.hint), st = seat(track, this.pos.x, this.pos.z, this.yaw, this.hint, pr2);
    this.ground = st.ground;
    this.land = rideHeight(this.ride, st.ground + st.ramp, st.ramp, dt, track.free);
    this.pos.y = this.ride.y;
    // на земле нос точно по дороге, в полёте — вслед за движением
    const air = this.ride.air > 0, tilt = air ? -Math.atan2(this.ride.vy, Math.max(10, Math.abs(this.fwd))) : st.pitch;
    this.pitch += (tilt - this.pitch) * (air ? Math.min(1, dt * 5) : st.ramp > 0 ? 1 : Math.min(1, dt * 30));
    if (air) this.pitch = flightPitch(this.pitch, this.pos.y - st.ground);
    this.roll += ((air ? 0 : st.roll) - this.roll) * Math.min(1, dt * (air ? 2 : 30));
    this.proj = pr2;
  }

  // удар о твёрдое: n — куда нельзя, push — на сколько выйти; скользим вдоль, а не прилипаем
  block(nx, nz, push, x, y, z) {
    this.pos.x -= nx * push;
    this.pos.z -= nz * push;
    const vn = this.vx * nx + this.vz * nz;
    if (vn > 0) {
      this.vx -= nx * vn * 1.2;
      this.vz -= nz * vn * 1.2;
      this.wallHit = Math.max(this.wallHit, vn);
    }
    this.scrape ||= { x, y, z };
  }
  // удар в открытом мире: приходится в точку кузова, поэтому закручивает машину; стоящая машина отлетает
  crash(h, track) {
    const push = Math.min(1.2, h.push), K = this.chassis, me = { x: this.pos.x, z: this.pos.z, vx: this.vx, vz: this.vz, w: this.yawV + this.knock, m: K.m, i: inertiaOf(K) };
    const hit = strike(me, h.body, h);
    this.pos.x -= h.nx * push;
    this.pos.z -= h.nz * push;
    this.vx = me.vx;
    this.vz = me.vz;
    this.twist(me.w - this.yawV - this.knock);
    this.wallHit = Math.max(this.wallHit, hit);
    this.scrape ||= { x: h.x, y: this.pos.y, z: h.z };
    if (hit > 0.2 && h.body) track.moved?.add(h.body);
  }
  // кузов закрутило ударом. В «Симуляторе» это гасят сами шины, в остальных режимах — быстрее и мягче
  twist(w) {
    if (this.mode === 'sim') this.yawV = Math.max(-5, Math.min(5, this.yawV + w));
    else this.knock = Math.max(-3.2, Math.min(3.2, this.knock + w * (this.mode === 'easy' ? 0.5 : 0.8)));
  }
  // Твёрдые края по четырём углам кузова: отбойники, стена развилки, бока и задняя стенка трамплинов
  sides(track) {
    if (track.free) {
      for (let round = 0; round < 2; round++) {
        const list = track.hitCar(this.pos.x, this.pos.z, this.yaw, this.pos.y);
        if (!list.length) return;
        for (const h of list) this.crash(h, track);
      }
      return;
    }
    for (let round = 0; round < 2; round++) {
      const sn = Math.sin(this.yaw), cs = Math.cos(this.yaw), me = track.project(this.pos.x, this.pos.z, this.hint), sg = Math.sign(me.off) || 1;
      let wall = null, mid = null;
      for (const a of [2.32, -2.32])
        for (const b of [0.97, -0.97]) {
          const x = this.pos.x + sn * a + cs * b, z = this.pos.z + cs * a - sn * b, p = track.project(x, z, this.hint);
          const over = Math.abs(p.off) - (track.edgeAt(p.i, p.off, p.along) - 0.08);
          if (over > 0 && (!wall || over > wall.over)) wall = { over, p, x, z };
          const half = track.splitAt(p.i), into = half + 0.06 - sg * p.off;
          if (half > 0 && into > 0 && (!mid || into > mid.over)) mid = { over: into, p, x, z };
        }
      if (wall) {
        const s = Math.sign(wall.p.off);
        this.block(wall.p.s.x * s, wall.p.s.z * s, wall.over, wall.x, wall.p.y, wall.z);
      }
      if (mid) this.block(-mid.p.s.x * sg, -mid.p.s.z * sg, Math.min(mid.over, 0.6), mid.x, mid.p.y, mid.z);
      if (!wall && !mid) break;
    }
    if (this.ride.air > 0) return;
    const p = track.project(this.pos.x, this.pos.z, this.hint), n = track.rampNear(p.i, p.along, p.off, 2.3, 2.4, 1.05);
    if (!n) return;
    const { r, s, d } = n, onIt = this.ride.ramp > 0.02, edge = r.w / 2;
    // самое высокое место трамплина под кузовом
    const h = track.rampH(r, Math.min(r.len, s + 2.3)), k = Math.sign(d) || 1;
    if (!onIt && s > r.len - 0.5 && Math.abs(d) < edge + 0.9) {
      // подъехали с обратной стороны — там стенка
      const push = r.len + 2.4 - s;
      if (push > 0) this.block(-p.t.x, -p.t.z, Math.min(push, 0.8), this.pos.x, p.y, this.pos.z);
    } else if (h > 0.1 && s < r.len + 2) {
      if (Math.abs(d) > edge - (onIt ? 0 : 0.3)) {
        const push = edge + 1.05 - Math.abs(d);
        if (push > 0) this.block(-p.s.x * k, -p.s.z * k, push, this.pos.x - p.s.x * k, p.y, this.pos.z - p.s.z * k);
      } else if (Math.abs(d) > edge - 0.98) {
        // едем по краю — колёса держим на трамплине
        const push = Math.abs(d) - (edge - 0.98);
        this.pos.x -= p.s.x * k * push;
        this.pos.z -= p.s.z * k * push;
      }
    }
  }
}
