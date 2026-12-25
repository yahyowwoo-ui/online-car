import './lang-data.js';
import { tr, lang, setLang, translatePage } from './lang.js';
import * as THREE from 'three';
import { Track, MAPS, MAP_IDS, useRoad } from './track.js';
import { World, THEMES } from './world.js';
import { OpenTrack } from './open.js';
import { OpenWorld } from './openworld.js';
import { loadDushanbe, dushanbe, cityPart } from './dushanbe.js';
import { Free, clockText } from './free.js';
import { setupTone, Eye, GAIN, GOAL } from './tone.js';
import { MOOD, setCarSky, leafCut } from './nature.js';
import { Quality } from './quality.js';
import { clouds } from './clouds.js';
import { Shards, hitDents, levelOf as dentAt, withLevel, repairCost, ZONES, MAX_DENTS } from './damage.js';
import { Cabin } from './cabin.js';
import { Traffic } from './traffic.js';
import { frameTick, diagFrame, initDiag, toggleDiag, spend, gpuBegin, gpuEnd } from './diag.js';
import { carContact, CAR_STATS, PLAIN, figures, chassisOf, inertiaOf, modeOf, MODES } from './drive.js';
import { download, plantWheels,
  createCar, modelsLoaded, animateCar, loading, setTurn, beamLight, setCarDetail, makeLabel, disposeCar, CarPhysics, rideHeight, seat, flightPitch, pieceOf, PARTS, WHEEL_BIT, BOOM, MAX_SPEED, CAR_MODELS, loadModel, loadRest, onModel, hasModel,
  PAINTS, POLICE_MODELS, CAR_SPECS, DEFAULT_MODEL, DEFAULT_PAINT, paintHex,
} from './car.js';
import { gfx, setEnv, mapEnv, studioEnv, resetBake, Studio } from './paint.js';
import { Person, Walker, outfitOf } from './walker.js';
import { TUNE, TUNE_KEYS, COLORS, tuneIds, cleanTune } from './tune.js';
import { cleanPlate, randomPlate, cleanFlag, drawPlate, REGIONS } from './plates.js';
import { Net } from './net.js';
import { Hud, fmtTime } from './hud.js';
import { EngineAudio } from './audio.js';
import { Smoke, SkidMarks, Sparks, SpeedLines, SpeedBlur, ContactShadows, Confetti, Debris, Fire, Air, Rain } from './effects.js';
import { Chase } from './chase.js';
import { Account, levelOf } from './account.js';

const $ = (id) => document.getElementById(id);

// ================= Графика =================
// Контекст WebGL 2 уже создал и проверил загрузчик на этом самом холсте (index.html). Если three.js на нём не поднялся —
// один раз берём новый холст без сглаживания. Не вышло — выходим до любых обработчиков: меню остаётся живым, повтор безопасен.
let canvas, renderer, safeGfx = false;
{
  const B = window.__boot, make = (g) => {
    canvas = g?.canvas || $('game');
    renderer = new THREE.WebGLRenderer({ canvas, context: g?.gl, antialias: !g?.safe, stencil: true, powerPreference: g?.safe ? 'default' : 'high-performance' });
    safeGfx = !!g?.safe;
  };
  try {
    make(window.__gfx);
  } catch (e) {
    try {
      if (!B || safeGfx || window.__gfx?.safe) throw e;
      const cv = B.fresh(), gl = B.attempt(cv, true);
      if (!gl) throw e;
      make({ canvas: cv, gl, safe: true });
    } catch (e2) {
      B?.fail('graphics', e2.message);
      throw e2;
    }
  }
}
window.__nrStarted = true;
// Видеокарта «отвалилась» (память телефона, драйвер): рисование стоит, место в игре сохранено на сервере, ждём возвращения графики.
// Сама страница не перезагружается: при повторных сбоях предлагаем облегчённый режим кнопкой.
let glLost = false, glLosses = [], glTimer = 0;
const glNote = (on, text = '') => {
  const e = $('glNote');
  e.classList.toggle('hidden', !on);
  e.firstElementChild.textContent = text;
  $('glSafe').hidden = !on || glLosses.length < 2;
};
canvas.addEventListener('webglcontextlost', (e) => {
  e.preventDefault();
  glLost = true;
  glLosses = [...glLosses.filter((t) => Date.now() - t < 180000), Date.now()];
  glNote(true, tr('Графика канда шуд, барқарор мешавад…'));
  clearTimeout(glTimer);
  glTimer = setTimeout(() => glLost && (glLosses.push(Date.now()), glNote(true, tr('Графика барнагашт. Режими сабукро санҷ.'))), 9000);
});
canvas.addEventListener('webglcontextrestored', () => {
  clearTimeout(glTimer);
  glLost = false;
  envs.clear(); // отражения рисовались на видеокарте — строим заново
  resetBake();
  clouds.reset();
  sun.shadow.map?.dispose();
  sun.shadow.map = null;
  if (glLosses.length > 1 && qual.cut < 8) (qual.base = 'mid'), (qual.cut = Math.max(qual.cut, 8)), applyQuality(); // второй сбой — сразу легче
  updateEnv();
  glNote(glLosses.length > 1, tr('Графика баргашт. Агар такрор шавад, режими сабукро интихоб кун.'));
});
$('glSafe').onclick = () => {
  window.__boot?.safe(true);
  location.reload();
};
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.setSize(innerWidth, innerHeight);
renderer.debug.checkShaderErrors = false; // проверка шейдеров нужна только при разработке и тормозит старт
setupTone(renderer); // ACES Filmic (tone.js)
const eye = new Eye();
eye.out = MOOD.fogSun.value; // дымка в сторону солнца: без этого она оставалась белой
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xa9dcf8, 260, 1500); // лёгкая дневная дымка
const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.3, 3800);

// одно солнце + мягкий свет неба; живые тени отбрасывают только машины рядом с игроком
const sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(48), THREE.MathUtils.degToRad(215));
const hemi = new THREE.HemisphereLight(0xdcecff, 0xb0ab94, 1.8);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff0d2, 2.8);
sun.castShadow = true;
const SUN0 = sunDir.clone();
let SHADOW_R = 34;
function shadowSize(r) {
  SHADOW_R = r;
  Object.assign(sun.shadow.camera, { left: -r, right: r, top: r, bottom: -r });
  sun.shadow.camera.updateProjectionMatrix();
  shadowBias();
}
// отступ тени — по размеру её точки: иначе на стене под косым солнцем появляются полосы
function shadowBias() {
  sun.shadow.normalBias = Math.max(0.04, (SHADOW_R * 2 * 2.2) / SHADOW_PX);
}
// ближний свет: настоящий прожектор только в открытом мире (на трассах всегда день)
const headLamp = new THREE.SpotLight(0xfff1d6, 0, 110, 0.5, 0.85, 0.55);
headLamp.visible = false;
scene.add(headLamp, headLamp.target);
let SHADOW_PX = 1024;
sun.shadow.mapSize.set(SHADOW_PX, SHADOW_PX);
Object.assign(sun.shadow.camera, { left: -SHADOW_R, right: SHADOW_R, top: SHADOW_R, bottom: -SHADOW_R, near: 1, far: 260 });
sun.shadow.bias = -0.0006;
shadowBias();
sun.shadow.radius = 2.2; // мягкий край тени
scene.add(sun, sun.target);

// Качество: профили, «Авто» и порядок упрощений — в quality.js. Здесь только применяем готовые числа.
const isCoarse = matchMedia('(pointer: coarse)').matches;
let Q = null; // текущие числа профиля
let highQuality = true, ready3d = false; // ready3d — эффекты уже созданы
let carQ = ['low', 'medium', 'high', 'ultra'].includes(localStorage.getItem('nr_carq')) ? localStorage.getItem('nr_carq') : 'auto'; // качество своей машины
const qual = new Quality({ store: localStorage, coarse: isCoarse, safe: safeGfx, onChange: () => applyQuality() });
function applyQuality() {
  Q = qual.now();
  highQuality = !Q.cheap;
  if (smoke) smoke.every = Math.round(2 / Math.max(0.35, Q.fx));
  sun.castShadow = highQuality && Q.sh > 0;
  if (blobs) blobs.detail = Q.ao;
  if (ready3d) shards.limit(Q.bits);
  clouds.set(Q.cl);
  MOOD.rich.value = Q.room;
  if (world) {
    world.setDetail(highQuality && Q.sh > 0);
    world.veg = Q.veg;
    if (world.reach) world.reach = Q.far;
  }
  gfx.low = !highQuality;
  // своя машина: при слабой графике города остаётся подробной, пока хватает кадров
  const cq = carQ !== 'auto' ? carQ : qual.name === 'min' || qual.cut >= 10 ? 'low' : !highQuality ? (isCoarse ? 'medium' : 'high') : 'high';
  gfx.ownLow = cq === 'low';
  gfx.ownHi = cq === 'high' || cq === 'ultra';
  gfx.near = cq === 'ultra' ? Math.max(Q.near, 30) : Q.near;
  if (SHADOW_PX !== Q.px) {
    SHADOW_PX = Math.min(Q.px, renderer.capabilities.maxTextureSize);
    sun.shadow.mapSize.set(SHADOW_PX, SHADOW_PX);
    sun.shadow.map?.dispose();
    sun.shadow.map = null;
    shadowBias();
  }
  renderer.setPixelRatio((Q.pr < 1 ? devicePixelRatio * Q.pr : Math.min(devicePixelRatio, Q.pr)) * Q.scale);
  onResize();
}

function onResize() {
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  if (hud) hud.resize();
}
addEventListener('resize', onResize);

// ================= Мир =================
let mapPick = MAPS[localStorage.getItem('nr_map')] ? localStorage.getItem('nr_map') : 'day'; // карта для офлайна и своей комнаты
const isMap = (id) => id === 'bay' || (id === 'dushanbe' && !!dushanbe()) || !!MAPS[id];
const makeTrack = (id) => (id === 'bay' ? new OpenTrack() : id === 'dushanbe' ? new OpenTrack(dushanbe()) : new Track(id));
const makeWorld = (t) => (t.free ? new OpenWorld(t, scene, sunDir, !!renderer.extensions.has('KHR_parallel_shader_compile')) : new World(t, scene, sunDir));
let track = new Track(mapPick);
useRoad(track);
let world = makeWorld(track);
function applyTheme() {
  const t = THEMES[track.id];
  eye.fog.set(t.fog);
  eye.fogSun = null;
  scene.fog.near = t.fogNear;
  scene.fog.far = t.fogFar;
  hemi.color.set(t.sky);
  hemi.groundColor.set(t.bounce);
  hemi.intensity = t.hemi * GAIN.hemi;
  sun.color.set(t.sun);
  sun.intensity = t.sunPower * GAIN.sun;
  MOOD.sunDir.value.copy(sunDir);
  MOOD.sunCol.value.copy(sun.color).multiplyScalar(t.sunPower / 2.8);
  setCarSky(world.sky().material.uniforms, t.bounce);
  air.set(t.air);
}
// отражения на машинах: небо и земля каждой карты, в гараже — лампы студии
const studio = new Studio(scene), envs = new Map();
let studioOn = false;
function updateEnv() {
  // в открытом мире небо меняется — отражения обновляем каждый игровой час
  const id = studioOn || (track.free && free.near?.type === 'garage') ? 'studio' : track.free ? 'bay' + Math.floor((free.hour || 12) * 1.5) + (free.rain > 0.4 ? 'r' : '') : track.id;
  if (!envs.has(id)) {
    const inn = id === 'studio', s = inn ? null : world.sky(), t = THEMES[track.id];
    s?.position.set(0, 0, 0);
    envs.set(id, (inn ? studioEnv(renderer) : mapEnv(renderer, s, new THREE.Color(t.bounce).multiplyScalar(0.55), new THREE.Color(track.id === 'snow' ? 0x51606e : track.id === 'canyon' ? 0x6b4a33 : 0x2f4a30))));
  }
  const cur = envs.get(id);
  envs.delete(id);
  envs.set(id, cur); // свежая — в конец очереди
  setEnv(cur.texture);
  for (const [k, t] of envs) {
    if (envs.size <= (isTouch ? 2 : 3)) break;
    if (t === cur || k === 'studio') continue;
    t.dispose();
    envs.delete(k);
  }
}
function setStudio(on) {
  if (on === studioOn) return;
  studioOn = on;
  studio.group.visible = on;
  world.group.visible = !on;
  if (on) {
    hemi.color.set(0xffffff);
    hemi.groundColor.set(0x30343a);
    hemi.intensity = 1.25 * GAIN.hemi;
    setCarSky(null);
    sun.color.set(0xffffff);
    sun.intensity = 1.9 * GAIN.sun;
  } else applyTheme();
  updateEnv();
  if (previewCar) showPreview();
}
const rain = new Rain(scene);
const air = new Air(scene); // снег и листья
applyTheme();
// Смена карты: старый мир убираем, новый строим на его месте
function setMap(id) {
  if (!isMap(id) || id === track.id) return;
  stopFoot();
  free.stop();
  traffic?.stop();
  for (const [k, t] of envs) if (k.startsWith('bay')) (t.dispose(), envs.delete(k));
  world.dispose();
  sunDir.copy(SUN0);
  setSunAxes();
  track = makeTrack(id);
  useRoad(track);
  world = makeWorld(track);
  headLamp.visible = !!track.free;
  rain.mesh.visible = false;
  shadowSize(track.free ? 62 : 34);
  applyQuality();
  world.group.visible = !studioOn;
  if (!studioOn) applyTheme(), updateEnv();
  hud.initMap(track);
  chase.track = track;
  skids.clear();
  smoke.clear();
  debris.clear();
  ghostBest = null;
  ghostRec = [];
  bestLap = Infinity;
  const g = track.gridPose(0);
  phys.reset(g.pos, g.yaw);
  phys.proj = track.project(g.pos.x, g.pos.z);
  lastIdx = g.i;
  camYaw = g.yaw;
  for (const r of remotes.values()) {
    r.buf.length = 0;
    r.hint = -1;
    r.shown = false;
  }
  if (!joined) showPreview();
}
translatePage();
for (const b of $('langSeg').children) (b.classList.toggle('on', b.dataset.v === lang)), (b.onclick = () => setLang(b.dataset.v));
// картинки меню ждут, пока скачается машина: на медленном интернете они отбирали у неё скорость
let calmQ = [];
const calm = (f) => (calmQ ? calmQ.push(f) : f());
const hud = new Hud();
hud.initMap(track);
const smoke = new Smoke(scene);
const skids = new SkidMarks(scene);
const sparks = new Sparks(scene);
const debris = new Debris(scene), shards = new Shards(scene), fire = new Fire(scene);
ready3d = true;
scene.add(camera); // полоски скорости привязаны к камере
const speedLines = new SpeedLines(camera);
const speedBlur = new SpeedBlur();
const blobs = new ContactShadows(scene);
const confetti = new Confetti(camera);
// выключено в системе «меньше движения» — по умолчанию без размытия; выбор в настройках важнее
let blurOn = (localStorage.getItem('nr_blur') || (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'off' : 'on')) === 'on';
let wasMini = false, driftPts = 0, driftIdle = 0, crashCd = 0, wasBoosting = false;
let skidDist = 0, smokeAcc = 0, sparkAcc = 0;

// ---- призрак лучшего круга ----
let ghostRec = [], ghostBest = null, ghostCar = null, ghostAcc = 0;
const ghostMat = new THREE.MeshLambertMaterial({ color: 0xbfe4ff, transparent: true, opacity: 0.28, depthWrite: false });
function makeGhost() {
  if (ghostCar) scene.remove(ghostCar.group);
  ghostCar = createCar('#ffffff', myModel, { plate: myLook.plate, flag: 'none' });
  ghostCar.group.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = false;
    o.material = ghostMat;
  });
  ghostCar.group.visible = false;
  scene.add(ghostCar.group);
}
function updateGhost(dt, now) {
  const active = racing && !finished && lap >= 1 && now >= startAt;
  if (active) {
    ghostAcc += dt;
    if (ghostAcc >= 0.05) {
      ghostAcc = 0;
      ghostRec.push([now - lapStart, phys.pos.x, phys.pos.y, phys.pos.z, phys.yaw, phys.pitch]);
    }
  }
  if (!ghostCar) return;
  ghostCar.group.visible = !!(active && ghostBest);
  if (!ghostCar.group.visible) return;
  const t = now - lapStart;
  let i = ghostBest.findIndex((s) => s[0] > t);
  if (i < 0) {
    ghostCar.group.visible = false;
    return;
  }
  const b = ghostBest[i], a = ghostBest[Math.max(0, i - 1)];
  const k = b[0] > a[0] ? (t - a[0]) / (b[0] - a[0]) : 0;
  let dr = b[4] - a[4];
  dr = Math.atan2(Math.sin(dr), Math.cos(dr));
  ghostCar.group.position.set(a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k, a[3] + (b[3] - a[3]) * k);
  ghostCar.group.rotation.set(a[5] + (b[5] - a[5]) * k, a[4] + dr * k, 0, "YXZ");
}
// вызывается при пересечении линии: лучший круг становится призраком
function onLapDone(lapMs) {
  if (lapMs > 0 && lapMs <= bestLap && ghostRec.length > 20) {
    ghostBest = ghostRec;
    if (!ghostCar) makeGhost();
    hud.message(tr`Лучший круг ${fmtTime(lapMs)} — теперь с тобой едет призрак`, 2500);
  }
  ghostRec = [];
}
const engine = new EngineAudio();
const net = new Net();
let traffic = null; // городской поток, создаётся ниже (updateTraffic)
let raceTraffic = false; // в этой комнате на трассе есть попутные машины
// режим погони: бот-полицейский или бот-беглец
let chaseMode = 'race';
const chase = new Chase({
  scene, track, hud, engine, smoke, skids,
  onHit: (v) => {
    shake = Math.max(shake, Math.min(0.9, v / 20));
    engine.burst(v / 30);
  },
  onRestart: () => startChase(),
});
// онлайн-погоня: беглец сообщает серверу о поимке; ближайший соперник для шкалы и камеры
chase.onCaught = () => net.send({ type: 'caught' });
chase.now = () => serverNow();
chase.getOpp = () => {
  let best = null, bd = Infinity;
  for (const [id, r] of remotes) {
    const role = onlineRoles[id];
    if (!r.shown || !role || role === chase.role || caughtIds.has(id)) continue;
    const d = Math.hypot(r.x - phys.pos.x, r.z - phys.pos.z);
    if (d < bd) {
      bd = d;
      best = { x: r.x, y: r.car.group.position.y, z: r.z, m: r.m || 0 };
    }
  }
  return best;
};
let game = 'race', myRole = 'race', onlineRoles = {};
const caughtIds = new Set();
// один в комнате в режиме погони — «Старт» запускает погоню с ботом; пришёл друг — бот уходит
function syncSolo() {
  if (!joined || chaseMode === 'race' || racing || phase !== 'lobby') return;
  const alone = lobbyPlayers.length <= 1;
  if (!alone && chase.active && !chase.online) {
    chase.stop();
    hud.center('');
    hud.message(tr('Друг в комнате!'), 3000);
  }
}
function startChase() {
  const g = track.gridPose(0);
  phys.reset(g.pos, g.yaw);
  phys.nitro = 1;
  phys.proj = track.project(g.pos.x, g.pos.z);
  lastIdx = g.i;
  camYaw = g.yaw;
  skids.clear();
  smoke.clear();
  hud.center('');
  const fug = ['sport', 'coupe', 'hatch', 'sedan', 'jeep'].filter((m) => m !== myModel);
  chase.start(chaseMode, phys, chaseMode === 'runner' ? 'police' : fug[Math.floor(Math.random() * fug.length)]);
}

// комната: MAIN — общая, SOLO — офлайн, 6 цифр — комната друзей (ID выдаёт сервер)
let room = 'MAIN', roomPass = '', hostId = null, roomBots = false;
const niceId = (id) => id.slice(0, 3) + ' ' + id.slice(3);
// старые ссылки ?room= больше не нужны
if (location.search) history.replaceState(null, '', location.pathname);
// игра оборвалась посреди заезда (телефону не хватило памяти) — следующий запуск на простой графике
try {
  const t = Number(localStorage.getItem('nr_live')) || 0;
  if (isCoarse && t && Date.now() - t < 20000 && qual.pick === 'auto') (qual.cut = 10), (window.__nrSafe = true);
  localStorage.removeItem('nr_live');
} catch {}
setInterval(() => { try { if (joined && !document.hidden) localStorage.setItem('nr_live', Date.now()); } catch {} }, 5000);
addEventListener('pagehide', () => { try { localStorage.removeItem('nr_live'); } catch {} });
applyQuality();

// ================= Состояние =================
let joined = false, myId = null, timeOffset = 0, laps = 3, phase = 'lobby';
let myName = '', myColor = '#e3262e';
let racing = false, startAt = 0, lap = 0, lastIdx = 0, halfway = false, finished = false;
let myPlace = 0, lapStart = 0, bestLap = Infinity, finishTime = 0, myProg = 0, ready = false;
let lobbyPlayers = [];
// камеры: сзади, сзади подальше, с капота, из салона (салон есть только у подробной машины)
const CAMS = [tr('Камера сзади'), tr('Камера подальше'), tr('Камера с капота'), tr('Камера из салона')];
function nextCam() {
  camMode = (camMode + 1) % (gfx.ownHi ? 4 : 3);
  localStorage.setItem('nr_cam', camMode);
  hud.message(CAMS[camMode], 1100);
}
let lastNum = "", timerAt = 0, stuckT = 0, camMode = Math.min(3, Math.max(0, Number(localStorage.getItem('nr_cam')) | 0)), camYaw = 0, shake = 0, wrongWayT = 0, sendAcc = 0, boardAcc = 0, lastCountdown = '';
const remotes = new Map();
const phys = new CarPhysics();
let myCar = null;
// ---- пешком ----
const walker = new Walker(), stick = { x: 0, y: 0, jump: false };
let hero = null, heroKey = '', boarding = 0, lookAt = 0;
const here = () => (walker.on ? walker.pos : phys.pos); // где игрок: в машине или рядом
const nearCar = () => Math.hypot(walker.pos.x - phys.pos.x, walker.pos.z - phys.pos.z) < 3.4 && Math.abs(walker.pos.y - phys.pos.y) < 2;
const canLeave = () => track.free && joined && !!myCar && !walker.on && !shopOpen && !free.locked && !free.active && dmg.boomT <= 0 && phys.ride.air <= 0 && Math.hypot(phys.vx, phys.vz) < 2.5;
function stopFoot() {
  walker.on = false;
  boarding = 0;
  if (hero) hero.group.visible = false;
  document.body.classList.remove('foot');
}
function leaveCar() {
  if (!canLeave()) return;
  // дверь водителя слева; занято стеной — выходим справа, потом сзади
  const taken = (x, z) => [...remotes.values()].some((r) => { if (!r.shown) return false; const u = x - r.x, v = z - r.z, a = Math.cos(r.yaw), b = Math.sin(r.yaw); return Math.abs(u * a - v * b) < 1.35 && Math.abs(u * b + v * a) < 2.65; }); // рядом чужая машина
  const c = Math.cos(phys.yaw), s = Math.sin(phys.yaw), door = [[1.55, 0.2], [-1.55, 0.2], [0, -3], [0, 3.2]].map(([u, v]) => [phys.pos.x + c * u + s * v, phys.pos.z - s * u + c * v]).find(([x, z]) => track.clear(x, z, 0.36) && !taken(x, z) && Math.abs(track.groundAt(x, z) - phys.pos.y) < 1.2);
  if (!door) return hud.message(tr('Здесь не выйти: мало места'), 1500);
  const key = myColor + myId;
  if (!hero || heroKey !== key) {
    hero?.dispose();
    hero = new Person(outfitOf(myColor, Number(myId) || 0));
    heroKey = key;
    scene.add(hero.group);
  }
  walker.start(...door, phys.yaw, track);
  hero.group.visible = true;
  releaseKeys();
  document.body.classList.add('foot');
}
function takeCar() {
  if (walker.on && !boarding && nearCar()) boarding = 0.001;
}
const footKey = () => (walker.on ? takeCar() : leaveCar());
const footGround = (x, z) => track.groundAt(x, z); // земля под каждой стопой: бордюры и склоны
function updateFoot(dt) {
  const b = $('footBtn'), text = walker.on ? (nearCar() && !boarding ? tr('Сесть в машину') : '') : canLeave() ? tr('Выйти из машины') : '';
  if (b.dataset.t !== text) (b.dataset.t = text), (b.lastElementChild.textContent = text), b.classList.toggle('hidden', !text);
  if (!walker.on) return;
  if (boarding) {
    // шаг к двери и посадка
    boarding += dt;
    const k = 1 - Math.exp(-dt * 9), c = Math.cos(phys.yaw), s = Math.sin(phys.yaw), sd = (walker.pos.x - phys.pos.x) * c - (walker.pos.z - phys.pos.z) * s > 0 ? 1 : -1;
    walker.pos.x += (phys.pos.x + c * sd * 1.15 - walker.pos.x) * k;
    walker.pos.z += (phys.pos.z - s * sd * 1.15 - walker.pos.z) * k;
    walker.yaw = phys.yaw - sd * Math.PI / 2;
    if (boarding > 0.45) (camYaw = phys.yaw), stopFoot();
  } else {
    const off = shopOpen || !!free.view || !$('settings').classList.contains('hidden');
    const x = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0) + stick.x, y = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0) + stick.y;
    const inp = off ? { x: 0, y: 0 } : { x, y, run: keys.ShiftLeft || keys.ShiftRight || Math.hypot(stick.x, stick.y) > 0.86, jump: keys.Space || stick.jump };
    const cars = [{ x: phys.pos.x, z: phys.pos.z, y: phys.pos.y, yaw: phys.yaw }];
    for (const r of remotes.values()) if (r.shown) cars.push({ x: r.x, z: r.z, y: r.car.group.position.y, yaw: r.yaw });
    walker.update(dt, inp, track, cars);
    // камеру давно не трогали — сама плавно заходит за спину
    const d = Math.atan2(Math.sin(walker.yaw - walker.look), Math.cos(walker.yaw - walker.look));
    if (walker.speed > 0.5 && performance.now() - lookAt > 1500 && Math.abs(d) < 2.2) walker.look += d * (1 - Math.exp(-dt * 0.9));
      }
  hero.group.position.copy(walker.pos);
  hero.group.rotation.y = walker.yaw;
  if (boarding) hero.animate(dt, 1.4, false, footGround);
  else hero.animate(dt, walker.speed, walker.air, footGround);
}
// друг вышел из машины: его машина стоит, а сам он идёт
function walkRemote(r, s, last, dt) {
  if (!r.person) (r.person = new Person(outfitOf(r.color, Number(r.id) || 0))), (r.person.group.visible = false), scene.add(r.person.group);
  const p = r.person, g = p.group, was = g.visible, k = was ? 1 - Math.exp(-dt * 10) : 1;
  g.visible = true;
  if (!was && r.car.tag) (r.tagY = r.car.tag.position.y), g.add(r.car.tag), (r.car.tag.position.y = 2.15);
  g.position.x += (s.x - g.position.x) * k;
  g.position.z += (s.z - g.position.z) * k;
  g.position.y += (last.p[1] - g.position.y) * k;
  g.rotation.y += Math.atan2(Math.sin(s.r - g.rotation.y), Math.cos(s.r - g.rotation.y)) * k;
  const far = Math.hypot(g.position.x - camera.position.x, g.position.z - camera.position.z);
  p.detail(far);
  p.animate(dt, Math.min(8, Math.abs(s.s)), last.w[3] > 0, far < 22 && highQuality ? footGround : null);
  const [x, z, yaw] = last.w, y = track.groundAt(x, z);
  Object.assign(r, { x, z, yaw, vx: 0, vz: 0, ground: y });
  r.car.group.position.set(x, y, z);
  r.car.group.rotation.set(0, yaw, 0, 'YXZ');
  setCarDetail(r.car, Math.hypot(x - camera.position.x, z - camera.position.z) * (highQuality ? 1 : 2.2));
  animateCar(r.car, dt, 0, 0, false, false);
  r.car.beams.visible = false;
  if (r.car.tag) r.car.tag.visible = Math.hypot(s.x - camera.position.x, s.z - camera.position.z) < 90;
}
function seatRemote(r) {
  if (!r.person?.group.visible) return;
  r.person.group.visible = false;
  if (r.car.tag) r.car.group.add(r.car.tag), (r.car.tag.position.y = r.tagY);
}
const serverNow = () => Date.now() + timeOffset;

// ================= Управление =================
const keys = {};
addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT') return;
  keys[e.code] = true;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  if (e.repeat || !joined) return;
  if (e.code === 'Enter' && chase.active && !chase.online && chase.state === 'done') chase.restart();
  if (e.code === 'Escape' && free.view) return free.showMap(false);
  if (e.code === 'Escape' && shopOpen) return closeShop();
  if (e.code === 'Escape') openSettings($('settings').classList.contains('hidden')); // выход — кнопкой, чтобы не потерять гонку случайно
  if (e.code === 'KeyR') respawn();
  if (e.code === 'KeyG') footKey();
  if (e.code === 'KeyE' && walker.on) return takeCar();
  if (e.code === 'KeyC' && !walker.on) nextCam();
  if (e.code === 'KeyF') toggleFullscreen();
  if (e.code === 'F3') e.preventDefault(), toggleDiag();
  if (e.code === 'KeyE' && free.on) free.use();
  if (!e.repeat && joined && !walker.on && (e.code === 'KeyX' || e.code === 'KeyZ')) shiftGear(e.code === 'KeyX' ? 1 : -1);
  if (!e.repeat && joined && !walker.on && ['Comma', 'Period', 'KeyJ'].includes(e.code)) turnKey(e.code === 'Comma' ? 1 : e.code === 'Period' ? 2 : 3);
  if (e.code === 'KeyH') hud.message([tr('Фары: сами'), tr('Фары включены'), tr('Фары выключены')][(lampMode = (lampMode + 1) % 3)], 1300);
  if (e.code === 'KeyM' && free.on) free.showMap($('worldMap').classList.contains('hidden'));
  else if (e.code === 'KeyM') hud.message(engine.toggleMute() ? tr('Звук выключен') : tr('Звук включён'), 1500);
  if (e.code === 'KeyQ') {
    setQuality(qual.pick === 'low' ? 'high' : 'low');
    hud.message(qual.pick !== 'low' ? tr('Графика: высокая') : tr('Графика: низкая (быстрее)'), 1500);
  }
});
addEventListener('keyup', (e) => (keys[e.code] = false));
const releaseKeys = () => {
  for (const k in keys) keys[k] = false;
  for (const r of touchButtons) r();
  for (const b of document.querySelectorAll('#touch b.on')) b.classList.remove('on');
};
addEventListener('blur', releaseKeys);
document.addEventListener('visibilitychange', () => {
  releaseKeys();
  clock.getDelta(); // после возврата во вкладку не накапливаем большой шаг времени
});
let autoGo = false, pingMs = 0;
function shiftGear(d) {
  if (phys.manual && phys.shift(d)) engine.burst(0.12);
}
const readInput = () => {
  const inp = {
    up: keys.KeyW || keys.ArrowUp,
    down: keys.KeyS || keys.ArrowDown,
    left: keys.KeyA || keys.ArrowLeft,
    right: keys.KeyD || keys.ArrowRight,
    handbrake: keys.Space,
    nitro: keys.KeyT || keys.ShiftLeft || keys.ShiftRight, // нитро: T (или Shift)
  };
  // автогаз: машина едет сама, тормоз важнее; в лобби — только после первого касания управления
  if (inp.left || inp.right || inp.handbrake || wheelSteer) autoGo = true;
  if (settings.ctl !== 'keys' && settings.gas === 'auto' && !inp.down && !finished && (autoGo || racing || chase.active)) inp.up = true;
  // экранный руль — плавный (аналоговый) поворот; клавиши, если нажаты, важнее
  if (!inp.left && !inp.right && wheelSteer !== 0) inp.steer = wheelSteer;
  return inp;
};

// сенсорные кнопки (телефон/планшет)
const touchButtons = [];
const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
const isPhone = isTouch && matchMedia('(pointer: coarse)').matches;
{
  for (const b of document.querySelectorAll('#touch [data-turn]')) b.addEventListener('pointerdown', (e) => { e.preventDefault(); if (joined && !walker.on) turnKey(Number(b.dataset.turn)); });
  for (const b of document.querySelectorAll('#touch b[data-k]')) {
    const k = b.dataset.k;
    // каждая кнопка помнит свои пальцы: отпустили все — клавиша отпущена
    const fingers = new Set();
    const on = (e) => {
      e.preventDefault();
      fingers.add(e.pointerId);
      keys[k] = true;
      b.classList.add('on');
      if (k === 'KeyR' && joined) respawn();
      if (k === 'KeyC' && joined) nextCam();
      if ((k === 'KeyX' || k === 'KeyZ') && joined) shiftGear(k === 'KeyX' ? 1 : -1);
    };
    const off = (e) => {
      e.preventDefault();
      fingers.delete(e.pointerId);
      if (fingers.size) return;
      keys[k] = false;
      b.classList.remove('on');
    };
    b.addEventListener('pointerdown', on);
    b.addEventListener('pointerup', off);
    b.addEventListener('pointercancel', off);
    b.addEventListener('lostpointercapture', off);
    touchButtons.push(() => {
      fingers.clear();
      keys[k] = false;
      b.classList.remove('on');
    });
  }
  // страховка от «залипания»: на экране не осталось пальцев — отпускаем все кнопки
  const releaseTouch = (e) => {
    if (!e.touches || e.touches.length === 0) for (const r of touchButtons) r();
  };
  document.addEventListener('touchend', releaseTouch, { passive: true });
  document.addEventListener('touchcancel', releaseTouch, { passive: true });
  $('touch').addEventListener('contextmenu', (e) => e.preventDefault());
}
// iPhone: не увеличиваем страницу щипком и двойным тапом во время игры
document.addEventListener('gesturestart', (e) => e.preventDefault());
document.addEventListener('dblclick', (e) => e.preventDefault());

// ================= Настройки: управление, руль, звук, полный экран =================
// ПК — клавиатура. Телефон (Android и iPhone одинаково): игрок сам выбирает «Кнопки» (◀ ▶) или «Руль»
// и сторону экрана для руля/поворотов. Выбор запоминается на устройстве.
const settings = {
  ctl: localStorage.getItem('nr_ctl'),
  side: localStorage.getItem('nr_side') === 'right' ? 'right' : 'left',
  sens: Number(localStorage.getItem('nr_sens')) || 1,
  mode: modeOf(localStorage.getItem('nr_mode') || (localStorage.getItem('nr_help') === 'off' ? 'sport' : 'easy')), // режим езды; раньше была только помощь
  box: localStorage.getItem('nr_box') === 'manual' ? 'manual' : 'auto', // коробка передач
  gas: localStorage.getItem('nr_gas') === 'manual' ? 'manual' : 'auto', // автогаз на телефоне
};
if (!isPhone) settings.ctl = 'keys';
else if (!['buttons', 'wheel'].includes(settings.ctl)) settings.ctl = 'buttons';
settings.sens = Math.min(2, Math.max(0.5, settings.sens));

const WHEEL_MAX = 2.4; // полный поворот руля ≈ 135°
const wheelEl = $('wheel');
let wheelSteer = 0, wheelAng = 0, wheelHeld = null;
const wheelAngle = (e) => {
  const r = wheelEl.getBoundingClientRect();
  return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2));
};
wheelEl.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  try {
    wheelEl.setPointerCapture(e.pointerId);
  } catch {}
  wheelHeld = { id: e.pointerId, last: wheelAngle(e) };
  wheelEl.classList.add('on');
});
wheelEl.addEventListener('pointermove', (e) => {
  if (!wheelHeld || e.pointerId !== wheelHeld.id) return;
  e.preventDefault();
  const a = wheelAngle(e);
  let d = a - wheelHeld.last;
  d = Math.atan2(Math.sin(d), Math.cos(d));
  wheelHeld.last = a;
  wheelAng = Math.max(-WHEEL_MAX, Math.min(WHEEL_MAX, wheelAng + d));
});
const wheelUp = (e) => {
  if (!wheelHeld || e.pointerId !== wheelHeld.id) return;
  wheelHeld = null;
  wheelEl.classList.remove('on');
};
for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) wheelEl.addEventListener(ev, wheelUp);
touchButtons.push(() => {
  wheelHeld = null;
  wheelEl.classList.remove('on');
});
function updateWheel(dt) {
  if (!wheelHeld) wheelAng *= Math.exp(-dt * 9); // отпустили — руль сам возвращается в центр
  if (Math.abs(wheelAng) < 0.002) wheelAng = 0;
  const v = (-wheelAng / WHEEL_MAX) * settings.sens;
  wheelSteer = settings.ctl === 'wheel' && Math.abs(v) > 0.03 ? Math.max(-1, Math.min(1, v)) : 0;
  wheelEl.firstElementChild.style.transform = `rotate(${wheelAng}rad)`;
}

// полный экран: Android и ПК — сразу; iPhone не умеет — там через «На экран Домой»
const fsRoot = document.documentElement;
const canFs = !!(fsRoot.requestFullscreen || fsRoot.webkitRequestFullscreen);
const standalone = matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone === true;
const isFs = () => !!(document.fullscreenElement || document.webkitFullscreenElement) || standalone;
async function toggleFullscreen(silent) {
  try {
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    } else if (canFs) {
      if (fsRoot.requestFullscreen) await fsRoot.requestFullscreen({ navigationUI: 'hide' });
      else fsRoot.webkitRequestFullscreen();
      if (isPhone) await screen.orientation?.lock?.('landscape').catch(() => {});
    } else if (!silent && !standalone) {
      openSettings(true);
    }
  } catch {}
}
$('fsHint').textContent = standalone
  ? tr('Игра открыта во весь экран.')
  : canFs
    ? (isPhone ? '' : tr('Клавиша F — во весь экран и обратно.'))
    : tr('На iPhone: «Поделиться» → «На экран Домой». Запускай игру с этой иконки — она откроется во весь экран, как приложение.');
$('fsBtn2').classList.toggle('hidden', !canFs);

function applyControls() {
  const onScreen = settings.ctl !== 'keys';
  document.body.classList.toggle('touch', onScreen);
  document.body.classList.toggle('autogas', onScreen && settings.gas === 'auto');
  $('gasRow').classList.toggle('hidden', !isPhone);
  for (const b of $('gasSeg').children) b.classList.toggle('on', b.dataset.v === settings.gas);
  document.body.classList.toggle('wheelmode', settings.ctl === 'wheel');
  document.body.classList.toggle('swapped', onScreen && settings.side === 'right');
  $('ctlRow').classList.toggle('hidden', !isPhone);
  $('sideRow').classList.toggle('hidden', !isPhone);
  for (const b of $('sideSeg').children) b.classList.toggle('on', b.dataset.v === settings.side);
  $('touch').classList.toggle('hidden', !onScreen);
  wheelEl.classList.toggle('hidden', settings.ctl !== 'wheel');
  for (const b of $('ctlSeg').children) b.classList.toggle('on', b.dataset.v === settings.ctl);
  phys.sens = settings.ctl === 'wheel' ? 1 : settings.sens; // экранный руль умножает угол сам
  phys.mode = settings.mode;
  phys.help = MODES[settings.mode].help;
  phys.manual = settings.box === 'manual';
  document.body.classList.toggle('manualbox', phys.manual);
  for (const b of $('modeSeg').children) b.classList.toggle('on', b.dataset.v === settings.mode);
  for (const b of $('boxSeg').children) b.classList.toggle('on', b.dataset.v === settings.box);
  $('modeHint').textContent = { easy: tr('Машина помогает держать дорогу и тормозит перед крутым поворотом.'), sport: tr('Без помощи, руль острее.'), drift: tr('Задние колёса легко срываются: газ и руль до упора — занос.'), sim: tr('Настоящие масса, шины и привод. Разгон и тормоза как в жизни, в гонке это труднее.') }[settings.mode];
  $('sens').value = settings.sens;
  $('sensVal').textContent = '×' + settings.sens.toFixed(1);
  for (const b of $('blurSeg').children) b.classList.toggle('on', (b.dataset.v === 'on') === blurOn);
  for (const b of $('gfxSeg').children) b.classList.toggle('on', b.dataset.v === qual.pick);
  for (const b of $('cloudSeg').children) b.classList.toggle('on', b.dataset.v === qual.cloudPick);
  for (const b of $('trafficSeg').children) b.classList.toggle('on', b.dataset.v === trafficPick);
  for (const b of $('fpsSeg').children) b.classList.toggle('on', Number(b.dataset.v) === Number(localStorage.getItem('nr_fps') || 0));
  for (const b of $('sndSeg').children) b.classList.toggle('on', (b.dataset.v === 'off') === !!engine.muted);
}
function openSettings(show) {
  $('settings').classList.toggle('hidden', !show);
  $('exitBtn').classList.toggle('hidden', !joined);
  if (show) applyControls();
}
$('setBtn').onclick = (e) => {
  e.currentTarget.blur();
  openSettings($('settings').classList.contains('hidden'));
};
$('fsBtn2').onclick = (e) => {
  e.currentTarget.blur();
  toggleFullscreen();
};
$('homeSet').onclick = () => openSettings(true);
// выход по кнопке: возвращаться в заезд после перезагрузки не нужно
let leaving = false;
const exitToMenu = () => {
  leaving = true;
  sessionStorage.removeItem('nr_back');
  location.reload();
};
$('exitBtn').onclick = exitToMenu;
$('setClose').onclick = (e) => {
  e.currentTarget.blur();
  openSettings(false);
};
$('ctlSeg').onclick = (e) => {
  const v = e.target.dataset && e.target.dataset.v;
  if (!v || e.target.disabled) return;
  e.target.blur();
  settings.ctl = v;
  localStorage.setItem('nr_ctl', v);
  releaseKeys();
  applyControls();
  onResize();
};
$('sideSeg').onclick = (e) => {
  const v = e.target.dataset && e.target.dataset.v;
  if (!v) return;
  e.target.blur();
  settings.side = v;
  localStorage.setItem('nr_side', v);
  releaseKeys();
  applyControls();
};
$('gasSeg').onclick = (e) => {
  const v = e.target.dataset && e.target.dataset.v;
  if (!v) return;
  e.target.blur();
  settings.gas = v;
  localStorage.setItem('nr_gas', v);
  releaseKeys();
  applyControls();
};
for (const [id, key] of [['modeSeg', 'mode'], ['boxSeg', 'box']]) $(id).onclick = (e) => {
  const v = e.target.dataset && e.target.dataset.v;
  if (!v) return;
  e.target.blur();
  settings[key] = v;
  localStorage.setItem('nr_' + key, v);
  applyControls();
};
$('sens').oninput = (e) => {
  settings.sens = Number(e.target.value);
  localStorage.setItem('nr_sens', String(settings.sens));
  phys.sens = settings.ctl === 'wheel' ? 1 : settings.sens;
  applyControls();
};
function setQuality(v) {
  qual.set(v);
  applyControls();
}
$('cloudSeg').onclick = (e) => {
  const v = e.target.dataset && e.target.dataset.v;
  if (!v) return;
  e.target.blur();
  qual.setClouds(v);
  applyControls();
};
$('blurSeg').onclick = (e) => {
  const v = e.target.dataset && e.target.dataset.v;
  if (!v) return;
  e.target.blur();
  blurOn = v === 'on';
  localStorage.setItem('nr_blur', v);
  applyControls();
};
for (const b of $('carqSeg').children) (b.classList.toggle('on', b.dataset.v === carQ)), (b.onclick = () => {
  carQ = b.dataset.v;
  localStorage.setItem('nr_carq', carQ);
  for (const x of $('carqSeg').children) x.classList.toggle('on', x === b);
  applyQuality();
});
$('gfxSeg').onclick = (e) => {
  const v = e.target.dataset && e.target.dataset.v;
  if (!v) return;
  e.target.blur();
  setQuality(v);
};
$('fpsSeg').onclick = (e) => {
  const v = e.target.dataset?.v;
  if (!v) return;
  e.target.blur();
  fpsCap = Number(v);
  localStorage.setItem('nr_fps', v);
  applyControls();
};
$('sndSeg').onclick = (e) => {
  const v = e.target.dataset && e.target.dataset.v;
  if (!v) return;
  e.target.blur();
  if ((v === 'off') !== !!engine.muted) engine.toggleMute();
  applyControls();
};
applyControls();

// ================= Повреждения =================
// Сильные удары ломают машину: отлетают бамперы, зеркала, спойлер. Прочность кончилась — отлетает колесо, и машина взрывается.
// Через две секунды игрок снова на трассе в целой машине.
const HP = { from: 9, perHit: 1.35, heal: 3, healAfter: 4, wheelToBoom: 1.1, boomTime: 1.9 };
// вмятины у каждой машины свои: nr_dents_<машина>. Старая общая запись достаётся той машине, что выбрана сейчас
const dentCarId = () => (chaseMode === 'cop' ? 'police' : myModel);
function savedDents(id = dentCarId()) {
  const old = localStorage.getItem('nr_dents');
  if (old !== null) {
    localStorage.setItem('nr_dents_' + myModel, old);
    localStorage.removeItem('nr_dents');
  }
  return (Number(localStorage.getItem('nr_dents_' + id)) || 0) & MAX_DENTS;
}
const saveDents = (k, id = dentCarId()) => (k ? localStorage.setItem('nr_dents_' + id, String(k)) : localStorage.removeItem('nr_dents_' + id));
const dmg = { dents: 0, hp: 100, mask: 0, cd: 0, calm: 99, wheelT: 0, boomT: 0 };
const roadY = (x, z) => {
  const pr = track.project(x, z);
  return pr.y;
};
// кусок улетает от машины в сторону удара
function throwPiece(car, bit, vx, vz, dx, dz, up = 4) {
  const piece = pieceOf(car, bit);
  if (!piece) return;
  car.group.updateMatrixWorld();
  const r = () => (Math.random() - 0.5) * 4;
  debris.add(piece, car.group.matrixWorld, new THREE.Vector3(vx * 0.65 + dx * 5 + r(), up + Math.random() * 3, vz * 0.65 + dz * 5 + r()), roadY);
}
function boomAt(x, y, z, vx, vz) {
  fire.emit(x, y, z, vx * 0.25, vz * 0.25, 52, 1.25);
  sparks.emit(x, y + 0.4, z, vx * 0.5, vz * 0.5, 30);
  const d = Math.hypot(x - camera.position.x, z - camera.position.z);
  if (d < 120) engine.burst(1.2 - d / 120), engine.burst(1 - d / 130);
  if (d < 60) shake = Math.max(shake, 1.1 - d / 70);
}
// Маска поменялась — показываем это: новые куски летят, починка — машина снова целая
function applyLost(car, mask, x, y, z, vx, vz, dx = 0, dz = 0) {
  const fresh = mask & ~car.lost;
  if (fresh) {
    for (let b = 1; b < BOOM; b <<= 1) if (fresh & b) throwPiece(car, b, vx, vz, dx, dz, fresh & BOOM ? 7 : 3.5);
    if (fresh & BOOM) boomAt(x, y, z, vx, vz);
  }
  car.setLost(mask);
}
const ALL_PARTS = BOOM - 1;
function repair() {
  Object.assign(dmg, { hp: 100, mask: 0, cd: 0, calm: 99, wheelT: 0, boomT: 0 });
  phys.pull = 0;
  if (myCar) myCar.setLost(0), setDents(0);
}
// какая деталь ближе к удару: (dx, dz) — направление от машины к месту удара
function partAt(yaw, dx, dz, force) {
  const f = Math.sin(yaw) * dx + Math.cos(yaw) * dz, s = Math.cos(yaw) * dx - Math.sin(yaw) * dz;
  return (f > 0.55 ? 1 : f < -0.55 ? 2 : s > 0 ? 4 : 8) | (force > 20 ? 16 : 0);
}
// вмятина там, куда ударили; высыпались стёкла или фара — летят осколки
function dentCar(force, dx, dz) {
  if (!myCar) return;
  const f = Math.sin(phys.yaw) * dx + Math.cos(phys.yaw) * dz, s = Math.cos(phys.yaw) * dx - Math.sin(phys.yaw) * dz, was = myCar.dents;
  setDents(hitDents(was, f, s, force));
  splinters(myCar, was, myCar.dents, phys.pos, phys.vx, phys.vz);
}
function setDents(k) {
  dmg.dents = k & MAX_DENTS;
  myCar?.setDents(dmg.dents);
  if (track.free) saveDents(dmg.dents);
}
const paintC = new THREE.Color();
function splinters(car, was, k, p, vx, vz) {
  const sn = Math.sin(car.group.rotation.y), cs = Math.cos(car.group.rotation.y), g = p.y, at = (x, z) => [p.x + sn * z + cs * x, p.z + cs * z - sn * x];
  for (let z = 0; z < 8; z++) {
    const a = dentAt(was, z), b = dentAt(k, z);
    if (b <= a) continue;
    const [x, q] = at([0, 0.75, -0.75, 0, 0.75, -0.75, 0.9, -0.9][z], z < 3 ? 2 : z < 6 ? -2 : 0);
    if (b > 1) shards.burst(x, g + 0.6, q, vx, vz, 1 + (b - a), z % 3 === 0 && z < 6 ? 1 : 2, paintC.copy(car.U.uPaint.value), g);
    if (z % 3 && z < 6 && a < 3 && b >= 3) shards.burst(x, g + 0.65, q, vx, vz, 7, 0, null, g); // фара
    if (z > 5 && a < 4 && b >= 4) shards.burst(x, g + 1.1, q, vx, vz, 12, 0, null, g); // боковое стекло
    if (z === 3 && a < 5 && b >= 5) shards.burst(x, g + 1.1, q, vx, vz, 12, 0, null, g); // заднее стекло
  }
}
function hurt(force, dx, dz) {
  if (dmg.boomT > 0 || dmg.cd > 0 || finished || chase.cine) return;
  if (force < HP.from) return void ((dmg.cd = 0.4), dentCar(force, dx, dz)); // слабое касание — только царапины
  dmg.cd = 0.3;
  dmg.calm = 0;
  dmg.hp = Math.max(0, dmg.hp - (force - HP.from + 3) * HP.perHit);
  let mask = dmg.mask;
  if (force > 11) mask |= partAt(phys.yaw, dx, dz, force);
  if (dmg.hp < 45) mask |= partAt(phys.yaw, -dx, -dz, 0);
  if (dmg.hp <= 0 && !dmg.wheelT) {
    // отлетает ближнее к удару колесо
    const f = Math.sin(phys.yaw) * dx + Math.cos(phys.yaw) * dz, s = Math.cos(phys.yaw) * dx - Math.sin(phys.yaw) * dz;
    mask |= WHEEL_BIT << ((f < 0 ? 2 : 0) + (s < 0 ? 1 : 0));
    dmg.wheelT = HP.wheelToBoom;
    phys.pull = (s < 0 ? -1 : 1) * 0.5;
    hud.message(tr('Колесо отлетело!'), 1200);
  }
  dentCar(force, dx, dz);
  setMask(mask, dx, dz);
}
function setMask(mask, dx = 0, dz = 0) {
  dmg.mask = mask;
  applyLost(myCar, mask, phys.pos.x, phys.pos.y, phys.pos.z, phys.vx, phys.vz, dx, dz);
}
function updateDamage(dt) {
  dmg.cd -= dt;
  dmg.calm += dt;
  if (dmg.wheelT > 0) {
    // без колеса: искры, огонь — и взрыв
    sparks.emit(phys.pos.x, phys.pos.y - 0.4, phys.pos.z, phys.vx * 0.3, phys.vz * 0.3, 1);
    if (Math.random() < dt * 22) fire.emit(phys.pos.x, phys.pos.y + 0.3, phys.pos.z, phys.vx * 0.8, phys.vz * 0.8, 1, 0.6);
    if ((dmg.wheelT -= dt) <= 0) {
      dmg.wheelT = 0;
      dmg.boomT = HP.boomTime;
      setMask(ALL_PARTS | BOOM);
      phys.vx = phys.vz = phys.yawV = 0;
      hud.center(tr('ВЗРЫВ!'), 1200, 'small');
    }
  } else if (dmg.boomT > 0) {
    phys.vx = phys.vz = 0;
    if (Math.random() < dt * 14) fire.emit(phys.pos.x, phys.pos.y + 0.4, phys.pos.z, 0, 0, 1, 0.7);
    if ((dmg.boomT -= dt) <= 0) {
      repair();
      respawn();
    }
  } else if (dmg.calm > HP.healAfter && dmg.hp < 100) {
    dmg.hp = Math.min(100, dmg.hp + HP.heal * dt);
    // прочность восстановилась. В гонке машина снова целая, в городе вмятины остаются до гаража
    if (dmg.hp >= 100) track.free ? setMask(0) : repair();
  }
  const bar = $('hpBar'), w = Math.round(dmg.hp);
  if (bar.dataset.w !== String(w)) {
    bar.dataset.w = w;
    bar.classList.toggle('hidden', w >= 100);
    bar.classList.toggle('low', w < 40);
    bar.firstElementChild.style.width = `${w}%`;
  }
}

// Возврат на трассу: не во время отсчёта, и не в чужую машину (ищем свободное место назад по трассе)
function respawnAt(x, z, text) {
  const g = track.roadPose(x, z, phys.yaw), nitro = phys.nitro;
  phys.reset(g.pos, g.yaw);
  phys.nitro = nitro;
  camYaw = g.yaw;
  driftPts = 0;
  if (text) hud.message(text, 1800);
}
function respawn() {
  if ((racing && serverNow() < startAt) || dmg.boomT > 0) return;
  if (walker.on) stopFoot(); // R пешком — сразу обратно в машину
  if (track.free) return free.locked || respawnAt(phys.pos.x, phys.pos.z);
  const pr = phys.proj || track.project(phys.pos.x, phys.pos.z);
  const N = track.N;
  let i = pr.i;
  for (let tries = 0; tries < 20; tries++) {
    const p = track.pts[i];
    let busy = false;
    for (const r of remotes.values()) if (r.shown && Math.hypot(r.x - p.x, r.z - p.z) < 7) busy = true;
    if (!busy) break;
    i = (i - 4 + N) % N;
  }
  const t = track.tan[i];
  const nitro = phys.nitro;
  phys.reset(track.at(i, 0, 0), Math.atan2(t.x, t.z));
  phys.nitro = nitro;
  camYaw = phys.yaw;
  driftPts = 0;
}

// ================= Меню: ник → гараж → режим =================
// Всё, что выбрал игрок, хранится в localStorage: можно вернуться на любой шаг (или выйти в меню) без потери данных.
const nameInput = $('nameInput');
nameInput.value = localStorage.getItem('nr_name') || '';
const cleanName = (v) => String(v ?? '').replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, 16);
let myLook = (() => {
  try {
    return JSON.parse(localStorage.getItem('nr_look')) || {};
  } catch {
    return {};
  }
})();
myLook = {
  paint: PAINTS[myLook.paint] ? myLook.paint : DEFAULT_PAINT,
  plate: myLook.plate ? cleanPlate(myLook.plate) : randomPlate(),
  flag: cleanFlag(myLook.flag),
};
myColor = paintHex(myLook.paint); // точка на карте и в таблице — цвета машины
const saveLook = () => localStorage.setItem('nr_look', JSON.stringify(myLook));
// тюнинг свой у каждой машины
let tunes = {};
try {
  const t = JSON.parse(localStorage.getItem('nr_tune')) || {};
  for (const id of Object.keys(CAR_MODELS)) tunes[id] = cleanTune(t[id]);
} catch {}
const lookOf = (id) => ({ ...myLook, tune: tunes[id] || {} });

// --- экраны: главный → друзья / гараж ---
let menuScreen = 'home';
function showScreen(n) {
  if (shopOpen && n === 'home') return closeShop();
  menuScreen = n;
  for (const s of document.querySelectorAll('#menu .screen')) s.hidden = s.dataset.screen !== n;
  if (n === 'friends') {
    roomTab('list');
  }
  if (n === 'garage') renderStats(); // видно сразу, даже пока машины догружаются
  if (previewCar) showPreview();
}
for (const b of document.querySelectorAll('#menu .back')) b.onclick = () => showScreen('home');
// ---------- открытый мир ----------
let shopOpen = false, lampMode = 0;
// Поворотники. Клавиши «,» «.» и J. В городе включаются и сами: на малой скорости руль долго повёрнут — значит, поворачиваем.
const turn = { sig: 0, auto: false, hold: 0, straight: 0, went: false };
function turnKey(k) {
  turn.sig = turn.sig === k && !turn.auto ? 0 : k;
  turn.auto = turn.went = false;
}
function updateTurn(dt, steer) {
  const side = steer > 0.5 ? 1 : steer < -0.5 ? 2 : 0, slow = Math.abs(phys.fwd) < 13;
  if (turn.sig === 3) return;
  turn.hold = side && slow && phys.fwd > 1 ? turn.hold + dt : 0;
  if (!turn.sig && track.free && turn.hold > 0.3) (turn.sig = side), (turn.auto = true);
  if (!turn.sig) return;
  if (side === turn.sig) turn.went = true;
  turn.straight = Math.abs(steer) < 0.2 ? turn.straight + dt : 0;
  // повернули и выровняли руль — выключается сам, как в настоящей машине
  if (turn.went && turn.straight > 0.7) (turn.sig = 0), (turn.auto = turn.went = false);
}
// приборы и экран в салоне
function updateCabin(dt, lit) {
  if (myCar.lod !== 'hi' || !myCar.hiModel) return;
  if (!myCar.cabin) (myCar.cabin = new Cabin(myCar.hiModel, phys.chassis.red)), myCar.body.add(myCar.cabin.group);
  const h = track.free ? free.hour : new Date().getHours() + new Date().getMinutes() / 60;
  myCar.cabin.update(dt, {
    kmh: Math.abs(phys.fwd) * 3.6, rpm: THREE.MathUtils.clamp(phys.rpm, 0.12, 1), gear: phys.fwd < -0.6 ? 'R' : Math.abs(phys.fwd) < 0.3 ? 'N' : phys.gear,
    turn: lit, lights: myCar.beams.visible, brake: phys.braking, hp: dmg.hp, night: track.free ? free.night : 0,
    clock: clockText(h), place: track.def?.district ? track.def.district(phys.pos.x, phys.pos.z) : '', map: hud.map,
  }, camMode === 3);
}
const free = new Free({
  scene, hud, phys, addCoins, coins: () => coins, now: () => serverNow(), openShop, inShop: () => shopOpen, respawnAt, at: here, onFoot: () => walker.on,
  drift: () => driftPts, camera: (yaw) => (camYaw = yaw),
  cars: () => [...[...remotes.values()].filter((r) => r.shown).map((r) => ({ x: r.x, z: r.z, color: r.color, name: r.name })), ...(walker.on ? [{ x: phys.pos.x, z: phys.pos.z, color: myColor, name: '' }] : []), { me: true, x: here().x, z: here().z, yaw: walker.on ? walker.yaw : phys.yaw }],
});
function startFree() {
  free.start(track, world);
  traffic?.start(track);
  hud.message(tr('Свободная езда. Карта — клавиша M или мини-карта'), 4500);
}
let moodT = 0, freeDt = 0;
function freeMood(live) {
  free.world = world;
  const L = free.mood(live ? serverNow() : Date.now(), studioOn);
  if (studioOn) return;
  sun.color.copy(L.sun);
  sun.intensity = L.power * GAIN.sun;
  MOOD.sunDir.value.copy(free.sun);
  MOOD.sunCol.value.copy(L.sun).multiplyScalar(L.power / 2.8);
  setCarSky(world.skyMesh.material.uniforms, L.ground);
  hemi.color.copy(L.sky);
  hemi.groundColor.copy(L.ground);
  hemi.intensity = L.hemi * GAIN.hemi;
  eye.fog.copy(L.fog);
  eye.fogSun = L.fogSun;
  scene.fog.near = L.near;
  scene.fog.far = L.far;
  track.grip = 1 - 0.14 * free.wet; // мокрый асфальт скользит и после дождя, пока не высохнет
  if (++moodT % Q.env === 0 || moodT === 1) {
    // тени и отражения не дёргаем каждый кадр
    sunDir.copy(free.sun);
    setSunAxes();
    updateEnv();
  }
}
// тюнинг прямо в гараже на карте
function openShop() {
  shopOpen = true;
  const dents = dmg.dents;
  repair(); // ход, колёса и бамперы — всегда бесплатно; вмятины остаются, их чинят за монеты
  setDents(dents);
  phys.vx = phys.vz = 0;
  Object.assign(garageView, { yaw: 0.75, pitch: 0.2, dist: 6.4, idle: 0, want: null });
  $('menu').classList.remove('hidden');
  document.body.classList.add('shop');
  showScreen('garage');
  $('garTab').querySelector('[data-v=tune]').click();
  if (!dents) hud.message(tr('Машина отремонтирована'), 1800);
}
function closeShop(quiet) {
  shopOpen = false;
  document.body.classList.remove('shop');
  $('menu').classList.add('hidden');
  if (!quiet) for (const s of document.querySelectorAll('#menu .screen')) s.hidden = s.dataset.screen !== 'home';
  menuScreen = 'home';
  setSpec(myModel);
  camYaw = phys.yaw;
  if (free.on) free.coinsText();
  if (!quiet) net.send({ type: 'look', model: myModel, color: myColor, look: lookOf(myModel) });
}
// выбрали другую машину или флаг, не выходя из гаража
function shopCar() {
  if (!myCar) return;
  buildMyCar();
  $('carName').textContent = $('garageCar').textContent = CAR_MODELS[myModel];
  $('carSpec').textContent = CAR_SPECS[myModel] || '';
  renderStats();
  updatePaintName();
  markCar();
  renderTune();
}
$('worldBtn').onclick = () => needName() || showScreen('worlds');
$('goBay').onclick = () => enter('FREE', 'race', false);
$('goCity').onclick = () => enter('DUSH', 'race', false);
$('minimap').addEventListener('click', () => free.on && free.showMap(true));
$('friendsBtn').onclick = () => showScreen('friends');
$('offlineBtn').onclick = () => needName() || showScreen('maps');
$('soloGo').onclick = () => {
  net.use('offline');
  enter('SOLO', 'race', true);
};
// выбор карты: в меню карта сразу видна за окном
const mapButton = (id, small) => {
  const b = document.createElement('button'), t = document.createElement('b');
  b.type = 'button';
  b.dataset.v = id;
  t.textContent = MAPS[id].name;
  if (!small) {
    const img = new Image(320, 160), s = document.createElement('small');
    img.alt = '';
    calm(() => (img.src = (window.__ASSETS || {})[id + '.webp'] || `/maps/${id}.webp`));
    s.textContent = MAPS[id].about;
    b.append(img, t, s);
  } else b.append(t);
  return b;
};
$('mapCards').append(...MAP_IDS.map((id) => mapButton(id)));
const markMap = () => {
  for (const b of $('mapCards').children) b.classList.toggle('sel', b.dataset.v === mapPick);
};
markMap();
$('mapCards').onclick = (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  mapPick = b.dataset.v;
  localStorage.setItem('nr_map', mapPick);
  markMap();
  setMap(mapPick);
};
// ---------- голосование за карту перед заездом в комнате ----------
let voteAt = 0;
for (const id of MAP_IDS) {
  const b = mapButton(id), who = document.createElement('span'), n = document.createElement('i');
  who.className = 'who';
  n.className = 'n';
  b.append(n, who);
  $('voteCards').append(b);
}
$('voteCards').onclick = (e) => {
  const b = e.target.closest('button');
  if (b) net.send({ type: 'vote', value: b.dataset.v });
};
function renderVote(vote) {
  const open = !!vote && joined;
  $('vote').classList.toggle('hidden', !open);
  if (!open) return (voteAt = 0);
  voteAt = vote.picked ? 0 : vote.at;
  const people = lobbyPlayers.filter((p) => !p.bot), mine = people.find((p) => p.id === myId)?.vote;
  for (const b of $('voteCards').children) {
    const id = b.dataset.v, list = people.filter((p) => p.vote === id);
    b.classList.toggle('sel', vote.picked ? id === vote.picked : id === mine);
    b.classList.toggle('off', !!vote.picked && id !== vote.picked);
    b.disabled = !!vote.picked;
    b.querySelector('.n').textContent = list.length || '';
    b.querySelector('.who').textContent = list.map((p) => p.name).join(', ');
  }
  $('voteTitle').textContent = vote.picked ? tr`Едем: ${MAPS[vote.picked].name}` : tr('Голосуем за карту');
  voteTick();
}
function voteTick() {
  const n = lobbyPlayers.filter((p) => !p.bot), left = Math.max(0, Math.ceil((voteAt - serverNow()) / 1000));
  $('voteTime').textContent = voteAt ? tr`${n.filter((p) => p.vote).length} из ${n.length} · ${left} с` : '';
}
setInterval(() => voteAt && voteTick(), 250);
// отдельный файл без сервера: сразу офлайн
if (!net.canOnline) for (const id of ['offlineBtn', 'friendsBtn']) $(id).classList.add('hidden');
$('garageBtn').onclick = () => showScreen('garage');
// ник необязателен: если не введён, придумываем сами
nameInput.addEventListener('input', () => localStorage.setItem('nr_name', cleanName(nameInput.value)));
// ник обязателен, как раньше: Enter в поле — сразу играть
nameInput.addEventListener('keydown', (e) => e.key === 'Enter' && (nameInput.blur(), $('playBtn').click()));
nameInput.addEventListener('input', () => nameInput.classList.remove('need'));
function needName() {
  if (cleanName(nameInput.value)) return false;
  showScreen('home');
  nameInput.classList.add('need');
  $('menuErr').textContent = tr('Напиши свой ник — его увидят друзья');
  nameInput.focus();
  return true;
}
// --- комната друзей: создать свою или войти по ID ---
let joinTab = false, tab = 'list';
function roomTab(v) {
  tab = v;
  const join = (joinTab = v === 'join');
  for (const b of $('roomSeg').children) b.classList.toggle('on', b.dataset.v === v);
  $('roomsBox').hidden = v !== 'list';
  $('roomForm').hidden = $('friendsGo').hidden = v === 'list';
  if (v === 'list') askRooms();
  $('idRow').hidden = !join;
  $('kindRow').hidden = join;
  $('passInput').placeholder = join ? tr('Если есть') : tr('Можно без пароля');
  $('friendsGo').textContent = join ? tr('Войти') : tr('Создать комнату');
  $('roomErr').textContent = '';
}
let roomKind = 'race'; // комната друзей: гонки или открытый мир
$('kindSeg').onclick = (e) => {
  if (!e.target.dataset.v) return;
  roomKind = e.target.dataset.v;
  for (const b of $('kindSeg').children) b.classList.toggle('on', b.dataset.v === roomKind);
};
$('roomSeg').onclick = (e) => e.target.dataset.v && roomTab(e.target.dataset.v);
// список открытых комнат: обновляется сам, пока экран открыт
let roomsBusy = false;
async function askRooms() {
  if (joined || roomsBusy || menuScreen !== 'friends' || tab !== 'list') return;
  net.use('online');
  if (!net.open) {
    roomsBusy = true;
    if (!$('roomsList').children.length) $('roomsHint').textContent = tr('Подключение…');
    try {
      await net.connect();
    } catch {
      $('roomsHint').textContent = tr('Нет связи с сервером. Пробуем ещё раз…');
      return;
    } finally {
      roomsBusy = false;
    }
  }
  net.send({ type: 'rooms' });
}
setInterval(askRooms, 3000);
net.on('rooms', (m) => {
  $('roomsHint').textContent = m.list.length ? '' : tr('Открытых комнат пока нет. Создай свою и скажи друзьям ID.');
  $('roomsList').replaceChildren(
    ...m.list.map((r) => {
      const li = document.createElement('li'), b = document.createElement('button'), id = document.createElement('b'), who = document.createElement('span'), n = document.createElement('i');
      b.type = 'button';
      id.textContent = niceId(r.id);
      who.textContent = r.host + (r.free ? tr(' · открытый мир') : r.race ? tr(' · едут') : '') + (r.lock ? tr(' · пароль') : '');
      n.textContent = `${r.n}/${m.max}`;
      b.append(id, n, who);
      b.disabled = r.n >= m.max;
      b.onclick = () => {
        if (r.lock) {
          roomTab('join');
          $('codeInput').value = niceId(r.id);
          $('passInput').focus();
        } else {
          roomPass = '';
          enter(r.id, 'race', false);
        }
      };
      li.append(b);
      return li;
    })
  );
});
$('codeInput').addEventListener('input', () => {
  const d = $('codeInput').value.replace(/\D/g, '').slice(0, 6);
  $('codeInput').value = d.length > 3 ? niceId(d) : d;
  $('roomErr').textContent = '';
});
for (const id of ['codeInput', 'passInput']) $(id).addEventListener('keydown', (e) => e.key === 'Enter' && ($(id).blur(), $('friendsGo').click()));
function roomFail(text, field) {
  menuBusy(false);
  $('menuErr').textContent = '';
  if (menuScreen !== 'friends') return void ($('menuErr').textContent = text);
  if (tab === 'list') roomTab('join');
  $('roomErr').textContent = text;
  if (field) $(field).focus();
}

// --- цвет кузова: меняется мгновенно, без пересборки машины ---
const paintsEl = $('paints');
for (const [id, p] of Object.entries(PAINTS)) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'swatch' + (id === myLook.paint ? ' sel' : '');
  b.dataset.id = id;
  b.style.background = paintHex(id);
  b.title = p.name;
  b.setAttribute('aria-label', p.name);
  b.onclick = () => {
    myLook.paint = id;
    myColor = paintHex(id);
    saveLook();
    for (const s of paintsEl.children) s.classList.toggle('sel', s === b);
    if (joined && myCar) myCar.setPaint(id);
    if (previewCar && previewCar.setPaint) previewCar.setPaint(id);
    updatePaintName();
  };
  paintsEl.append(b);
}
function updatePaintName() {
  const police = POLICE_MODELS.includes(myModel);
  for (const b of paintsEl.children) b.disabled = police;
  $('paintName').textContent = police ? tr('— полицейская раскраска') : PAINTS[myLook.paint].name;
}

// --- номерной знак: 3D-номер на машине обновляется при каждом нажатии клавиши ---
for (const r of REGIONS) $('plReg').append(new Option(r, r));
const plateCanvas = $('platePreview');
function fillPlateInputs() {
  const p = myLook.plate;
  for (const b of $('plateStyle').children) b.classList.toggle('on', b.dataset.v === p.style);
  $('plateTj').hidden = p.style !== 'tj';
  $('plateCustom').hidden = p.style !== 'custom';
  if (p.style === 'tj') {
    $('plNum').value = p.num;
    $('plSer').value = p.ser;
    $('plReg').value = p.reg;
  } else $('plText').value = p.text;
  drawPlate(plateCanvas, p);
}
function readPlate() {
  const style = $('plateStyle').querySelector('.on')?.dataset.v || 'tj';
  // в поля пропускаем только допустимые символы
  $('plNum').value = $('plNum').value.replace(/\D/g, '').slice(0, 4);
  $('plSer').value = $('plSer').value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 2);
  $('plText').value = $('plText').value.toUpperCase().replace(/[^A-Z0-9А-ЯЁҒӢӮҚҲҶ -]/g, '').slice(0, 9);
  myLook.plate = cleanPlate(
    style === 'tj' ? { style, num: $('plNum').value, ser: $('plSer').value, reg: $('plReg').value } : { style, text: $('plText').value }
  );
  saveLook();
  drawPlate(plateCanvas, myLook.plate);
  if (joined && myCar) myCar.setPlate(myLook.plate);
  if (previewCar && previewCar.setPlate) previewCar.setPlate(myLook.plate);
}
for (const id of ['plNum', 'plSer', 'plText']) $(id).addEventListener('input', readPlate);
$('plReg').onchange = readPlate;
$('plateStyle').onclick = (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.v === myLook.plate.style) return;
  myLook.plate = b.dataset.v === 'tj' ? randomPlate() : { style: 'custom', text: cleanName(nameInput.value).toUpperCase().replace(/[^A-Z0-9А-ЯЁҒӢӮҚҲҶ -]/g, '').slice(0, 9) || 'NITRO' };
  myLook.plate = cleanPlate(myLook.plate);
  fillPlateInputs();
  readPlate();
};
fillPlateInputs();

// --- флаг сзади ---
function fillFlag() {
  for (const b of $('flagSel').children) b.classList.toggle('on', b.dataset.v === myLook.flag);
}
$('flagSel').onclick = (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  myLook.flag = cleanFlag(b.dataset.v);
  saveLook();
  fillFlag();
  showPreview();
};
fillFlag();

// --- модель и режим ---
const MODEL_IDS = Object.keys(CAR_MODELS);
let myModel = CAR_MODELS[localStorage.getItem('nr_model')] ? localStorage.getItem('nr_model') : DEFAULT_MODEL;
let previewCar = null, previewLod = '';
const COLOR_NAMES = { stock: tr('Свой'), white: tr('Белый'), silver: tr('Серебро'), black: tr('Чёрный'), gold: tr('Золото'), bronze: tr('Бронза'), red: tr('Красный'), orange: tr('Оранжевый'), yellow: tr('Жёлтый'), green: tr('Зелёный'), blue: tr('Синий'), cyan: tr('Голубой'), violet: tr('Фиолетовый'), pink: tr('Розовый') };
function showPreview() {
  if (joined) return shopCar();
  if (!modelsLoaded()) return; // гараж открыли раньше, чем загрузилась машина: покажем её после загрузки
  if (!hasModel(myModel)) loadModel(myModel).catch(() => {}); // выбранную качаем вне очереди
  if (previewCar) {
    scene.remove(previewCar.group);
    disposeCar(previewCar.group, previewCar);
  }
  previewCar = createCar(myColor, myModel, lookOf(myModel));
  previewCar.own = true;
  previewCar.parked = true;
  if (studioOn) previewCar.group.rotation.y = 0.35;
  else {
    const g = track.gridPose(0);
    previewCar.group.position.copy(g.pos);
    previewCar.group.rotation.y = g.yaw;
  }
  scene.add(previewCar.group);
  previewLod = '';
  $('carName').textContent = CAR_MODELS[myModel];
  $('carSpec').textContent = CAR_SPECS[myModel] || '';
  $('garageCar').textContent = CAR_MODELS[myModel];
  renderStats();
  updatePaintName();
  markCar();
  renderTune();
}
// ---------- раздел «Тюнинг» ----------
$('garTab').onclick = (e) => {
  const v = e.target.dataset?.v;
  if (!v) return;
  for (const b of $('garTab').children) b.classList.toggle('on', b.dataset.v === v);
  $('garCar').hidden = v !== 'car';
  $('garTune').hidden = v !== 'tune';
  garageView.idle = 99;
};
// откуда лучше видно деталь: [поворот, наклон, расстояние]
const VIEWS = { side: [1.32, 0.1, 5], front: [0.72, 0.2, 6.2], rear: [2.6, 0.2, 5.8] };
const tuneRows = new Map();
for (const k of TUNE_KEYS) {
  const T = TUNE[k], row = document.createElement('div'), val = document.createElement('span'), box = document.createElement('div');
  row.className = 'field';
  val.className = 'val';
  box.className = T.kind === 'color' ? 'swatches' : 'chips';
  box.setAttribute('role', 'group');
  box.setAttribute('aria-label', T.name);
  for (const id of tuneIds(k)) {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.v = id;
    if (T.kind === 'color') {
      b.className = 'swatch' + (id === 'stock' ? ' own' : '');
      if (id !== 'stock') b.style.background = '#' + COLORS[id].toString(16).padStart(6, '0');
      b.setAttribute('aria-label', COLOR_NAMES[id]);
      b.title = COLOR_NAMES[id];
    } else b.textContent = T.list[id];
    b.onclick = () => {
      const t = { ...tunes[myModel], [k]: id };
      // цвет наклейки без наклейки не виден — включаем полосы
      if (k === 'stCol' && !tunes[myModel]?.st) t.st = 'stripes';
      setMyTune(t);
      const [yaw, pitch, dist] = VIEWS[T.look];
      garageView.want = { yaw, pitch, dist };
      garageView.idle = -4;
    };
    box.append(b);
  }
  row.append(T.name + ' ', val, box);
  $('tuneRows').append(row);
  tuneRows.set(k, { val, box });
}
function setMyTune(t) {
  tunes[myModel] = cleanTune(t);
  localStorage.setItem('nr_tune', JSON.stringify(tunes));
  if (joined && myCar) myCar.setTune(tunes[myModel]);
  if (previewCar) {
    previewCar.setTune(tunes[myModel]);
    previewLod = ''; // отражение в полу собираем заново
  }
  renderTune();
}
function renderTune() {
  const t = tunes[myModel] || {};
  for (const [k, { val, box }] of tuneRows) {
    const on = t[k] || tuneIds(k)[0];
    if (TUNE[k].kind === 'color') val.textContent = on === 'stock' ? (k === 'neon' ? tr('Нет') : tr('Свой')) : COLOR_NAMES[on];
    for (const b of box.children) {
      b.classList.toggle(TUNE[k].kind === 'color' ? 'sel' : 'on', b.dataset.v === on);
      b.setAttribute('aria-pressed', b.dataset.v === on);
    }
  }
  $('tuneReset').disabled = !Object.keys(t).length;
}
$('tuneReset').onclick = () => setMyTune({});

// ---------- монеты и прокачка: за гонки дают монеты, на них улучшают машину ----------
const UP_MAX = 5, UP_STEP = 0.012; // каждая ступень +1,2%
let coins = Math.max(0, Math.floor(Number(localStorage.getItem('nr_coins') ?? 500)) || 0);
let ups = {};
try {
  ups = JSON.parse(localStorage.getItem('nr_ups')) || {};
} catch {}
const upOf = (id, k) => Math.min(UP_MAX, Math.max(0, Math.floor(Number(ups[id]?.[k]) || 0)));
const upCost = (lvl) => 150 + lvl * 100;
function setCoins(n) {
  coins = n;
  localStorage.setItem('nr_coins', coins);
}
function addCoins(n, info) {
  setCoins(coins + n);
  if (info) acct.earn(info);
}
function setSpec(id) {
  phys.spec = specOf(id);
  phys.chassis = chassisOf(id);
}
const specOf = (id) => Object.fromEntries(Object.entries({ ...PLAIN, ...CAR_STATS[id] }).map(([k, v]) => [k, v + upOf(id, k) * UP_STEP]));
// что прокачиваем: ключ, название, единица, меньше — лучше
const UPS = [['v', tr('Скорость'), tr('км/ч')], ['a', tr('До 200'), tr('с')], ['t', tr('Турбо'), tr('% тяги')], ['b', tr('Тормоза'), tr('м со 100')], ['g', tr('Руль'), '%'], ['d', tr('Дрифт'), tr('% угла')], ['n', tr('Нитро'), '%']];
const ru = (x) => String(x).replace('.', ',');
// раздел «Таъмири мошин»: по зонам или всё сразу. Не хватает монет — чиним бесплатно, играть можно всегда
function renderFix() {
  const box = $('fixBox'), k = savedDents(), all = repairCost(k);
  box.hidden = !k;
  if (!k) return;
  const row = (name, part, note) => {
    const li = document.createElement('div'), a = document.createElement('span'), bar = document.createElement('i'), b = document.createElement('button'), cost = repairCost(part), free = coins < cost;
    a.textContent = name;
    bar.style.width = note + '%';
    b.type = 'button';
    b.textContent = free ? tr('Бесплатно') : `${cost}`;
    b.setAttribute('aria-label', tr`Починить: ${name}, ${free ? 0 : cost} монет`);
    b.onclick = async () => {
      for (const x of box.querySelectorAll('button')) x.disabled = true;
      if (!free) {
        if (acct.user) {
          const r = await acct.repair(part);
          if (r.result !== 'ok') return hud.message(r.result === 'poor' ? tr('Не хватает монет') : tr('Нет связи с сервером, покупка не прошла'), 3000), renderStats();
        } else addCoins(-cost);
      }
      const now = savedDents() & ~part;
      dmg.dents = now;
      saveDents(now);
      myCar?.setDents(now);
      previewCar?.setDents(now);
      renderStats();
    };
    li.append(a, bar, b);
    return li;
  };
  const zones = ZONES.map((n, z) => [n, k & (7 << (z * 3)), dentAt(k, z)]).filter((q) => q[2]);
  const head = document.createElement('b');
  head.textContent = tr('Ремонт машины');
  box.replaceChildren(head, row(tr('Починить всё'), k, Math.round((all / (8 * 7 * 15)) * 100)), ...(zones.length > 1 ? zones.map(([n, part, l]) => row(n, part, Math.round((l / 7) * 100))) : []));
}
function renderStats() {
  renderFix();
  $('coins').textContent = tr`${coins} монет`;
  $('stats').replaceChildren(
    ...UPS.flatMap(([k, name, unit]) => {
      const dt = document.createElement('dt'), dd = document.createElement('dd'), bar = document.createElement('i'), b = document.createElement('button');
      const lvl = upOf(myModel, k), cost = upCost(lvl);
      dt.textContent = name;
      const now = specOf(myModel), a = figures(now)[k], z = figures({ ...now, [k]: now[k] + UP_STEP })[k], num = document.createElement('small');
      // было → станет: настоящие цифры, а не полоска наугад
      num.textContent = lvl >= UP_MAX ? `${ru(a)} ${unit}` : `${ru(a)} → ${ru(z)} ${unit}`;
      bar.style.width = `${Math.round((lvl / UP_MAX) * 100)}%`;
      dd.append(num);
      dd.append(bar);
      b.type = 'button';
      b.textContent = lvl >= UP_MAX ? tr('макс') : `+ ${cost}`;
      b.disabled = lvl >= UP_MAX || coins < cost;
      b.setAttribute('aria-label', tr`Улучшить: ${name}, ${cost} монет, останется ${coins - cost}`);
      b.title = lvl >= UP_MAX ? tr('Лучше уже некуда') : tr`Ступень ${lvl + 1} из ${UP_MAX}. Останется ${Math.max(0, coins - cost)} монет`;
      b.onclick = async () => {
        if (coins < cost || upOf(myModel, k) !== lvl) return;
        if (acct.user) {
          // деньги и ступень меняет сервер
          const car = myModel;
          for (const x of $('stats').querySelectorAll('button')) x.disabled = true;
          const r = await acct.buy(car, k, lvl);
          if (r.level !== undefined && r.result !== 'notOwned') {
            ups[car] = { ...ups[car], [k]: r.level };
            localStorage.setItem('nr_ups', JSON.stringify(ups));
          }
          if (r.result !== 'ok') hud.message(r.result === 'poor' ? tr('Не хватает монет') : r.result === 'net' ? tr('Нет связи с сервером, покупка не прошла') : tr('Уже изменено на другом устройстве'), 3000);
          setSpec(myModel);
          return renderStats();
        }
        addCoins(-cost);
        ups[myModel] = { ...ups[myModel], [k]: lvl + 1 };
        localStorage.setItem('nr_ups', JSON.stringify(ups));
        setSpec(myModel);
        renderStats();
      };
      return [dt, dd, b];
    })
  );
}
const stepCar = (d) => pickCar(MODEL_IDS[(MODEL_IDS.indexOf(myModel) + d + MODEL_IDS.length) % MODEL_IDS.length]);
const pickCar = (id) => {
  myModel = id;
  localStorage.setItem('nr_model', id);
  showPreview();
};
for (const id of MODEL_IDS) {
  const b = document.createElement('button'), img = new Image(208, 112);
  b.type = 'button';
  b.dataset.id = id;
  b.setAttribute('aria-label', CAR_MODELS[id]);
  img.alt = '';
  img.loading = 'lazy';
  calm(() => (img.src = (window.__ASSETS || {})[id + '.webp'] || `/cars/${id}.webp`));
  b.append(img);
  b.onclick = () => pickCar(id);
  $('cars').append(b);
}
function markCar() {
  for (const b of $('cars').children) {
    const on = b.dataset.id === myModel;
    b.classList.toggle('sel', on);
    b.setAttribute('aria-pressed', on);
    if (on && b.offsetWidth) $('cars').scrollLeft = b.offsetLeft - $('cars').offsetLeft - ($('cars').clientWidth - b.offsetWidth) / 2;
  }
}
$('carPrev').onclick = () => stepCar(-1);
$('carNext').onclick = () => stepCar(1);
let entering = false; // игрок уже нажал «играть»
const menuBusy = (on) => { entering = on; for (const id of ['playBtn', 'friendsGo']) $(id).disabled = on; };
menuBusy(false); // скрипт загрузился — можно жать «Играть»
$('menuErr').textContent = '';
// Машины грузятся, пока игрок вписывает ник: кнопка «Играть» доступна сразу, а ждём машины только если они ещё не готовы
// ---------- загрузка: начать можно, как только готова хотя бы своя машина ----------
let modelsPct = 0, loadFail = false;
const loadText = () => (loadFail ? '' : tr`Загрузка машины ${modelsPct}%`);
let modelsReady = null;
function startLoading() {
  loadFail = false;
  modelsPct = 0;
  const want = myModel;
  modelsReady = loadModel(want, (p) => (modelsPct = Math.round(p * 100)))
    .catch(async (e) => {
      // своя не пришла — пробуем начать на любой другой
      for (const id of [DEFAULT_MODEL, 'hatch', 'sedan']) {
        if (id === want) continue;
        try {
          return await loadModel(id, (p) => (modelsPct = Math.round(p * 100)));
        } catch {}
      }
      throw e;
    })
    .then(() => {
      if (/^(Загрузка|Боркун)/.test($('menuErr').textContent)) $('menuErr').textContent = '';
      showPreview();
      returnAfterReload();
      // дальше по важности: карта Душанбе, картинки меню, остальные машины
      loadDushanbe(null, download).catch(() => {}).finally(() => {
        const q = calmQ || [];
        calmQ = null;
        for (const f of q) f();
        loadRest(want);
      });
    });
  modelsReady.catch((e) => {
    loadFail = true;
    showLoadFail(e);
  });
}
// понятная причина и кнопка вместо вечной загрузки
function showLoadFail(e) {
  const box = $('menuErr'), b = document.createElement('button');
  box.textContent = navigator.onLine === false ? tr('Нет интернета. ') : tr`Машина не загрузилась (${e.message}). `;
  b.type = 'button';
  b.textContent = tr('Ещё раз');
  b.onclick = () => ((box.textContent = ''), startLoading());
  box.append(b);
}
addEventListener('online', () => loadFail && startLoading());
// догрузилась машина, вместо которой стояла другая, — ставим настоящую
onModel.push((id) => {
  if (!joined) return id === myModel && previewCar?.stand && showPreview();
  if (myCar?.stand && (chaseMode === 'cop' ? 'police' : myModel) === id) buildMyCar();
  let again = false;
  for (const [k, r] of [...remotes]) if (r.car.stand && r.model === id) removeRemote(k), (again = true);
  if (again) syncRemotes(lobbyPlayers);
});
startLoading();
showScreen('home');

// --- осмотр машины в гараже: перетаскивание и приближение ---
const garageView = { yaw: 0.7, pitch: 0.16, dist: 6.9, idle: 99, drag: null };
canvas.addEventListener('pointerdown', (e) => {
  if (joined && !shopOpen) return;
  garageView.drag = { x: e.clientX, y: e.clientY, id: e.pointerId };
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove', (e) => {
  const d = garageView.drag;
  if (!d || d.id !== e.pointerId) return;
  garageView.yaw -= (e.clientX - d.x) * 0.008;
  garageView.pitch = Math.max(0.04, Math.min(1.1, garageView.pitch + (e.clientY - d.y) * 0.005));
  d.x = e.clientX;
  d.y = e.clientY;
  garageView.idle = 0;
});
// пешком: провёл пальцем или мышью — камера поворачивается
const looks = new Map();
canvas.addEventListener('pointerdown', (e) => walker.on && looks.set(e.pointerId, [e.clientX, e.clientY]));
addEventListener('pointermove', (e) => {
  const l = looks.get(e.pointerId);
  if (!l || !walker.on) return;
  walker.look -= (e.clientX - l[0]) * 0.0055 * settings.sens;
  walker.tilt = Math.max(-0.25, Math.min(1.1, walker.tilt + (e.clientY - l[1]) * 0.004));
  looks.set(e.pointerId, [e.clientX, e.clientY]);
  lookAt = performance.now();
});
for (const ev of ['pointerup', 'pointercancel']) addEventListener(ev, (e) => looks.delete(e.pointerId));
{
  const el = $('stick'), dot = el.firstElementChild;
  let id = null;
  const set = (x, y) => {
    const L = Math.hypot(x, y), k = L > 1 ? 1 / L : 1;
    (stick.x = x * k), (stick.y = -y * k);
    dot.style.transform = `translate(${x * k * 44}px, ${y * k * 44}px)`;
  };
  const move = (e) => { const r = el.getBoundingClientRect(); set((e.clientX - r.left - r.width / 2) / 48, (e.clientY - r.top - r.height / 2) / 48); };
  el.addEventListener('pointerdown', (e) => { e.preventDefault(); id = e.pointerId; el.setPointerCapture(id); move(e); });
  el.addEventListener('pointermove', (e) => e.pointerId === id && move(e));
  for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(ev, (e) => e.pointerId === id && ((id = null), set(0, 0)));
  touchButtons.push(() => ((id = null), set(0, 0), (stick.jump = false)));
  $('jumpBtn').addEventListener('pointerdown', (e) => { e.preventDefault(); stick.jump = true; });
  for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) $('jumpBtn').addEventListener(ev, () => (stick.jump = false));
  $('footBtn').onclick = () => ($('footBtn').blur(), footKey());
}
const endDrag = () => (garageView.drag = null);
canvas.addEventListener('pointerup', endDrag);
canvas.addEventListener('pointercancel', endDrag);
canvas.addEventListener(
  'wheel',
  (e) => {
    if (joined && !shopOpen) return;
    e.preventDefault();
    garageView.dist = Math.max(4.2, Math.min(13, garageView.dist * (1 + Math.sign(e.deltaY) * 0.1)));
    garageView.idle = 0;
  },
  { passive: false }
);

// быстрая игра — общая комната, «Готов» нажимается сам; к друзьям — комната из ссылки или кода
let autoReady = false;
async function enter(code, mode, quick) {
  if (needName()) return;
  menuBusy(true);
  if (!modelsLoaded()) {
    if (loadFail) startLoading();
    const tick = setInterval(() => ($('menuErr').textContent = loadText()), 150);
    try {
      await modelsReady;
    } catch (e) {
      // без машины в игру не пускаем: причина и кнопка уже на экране
      menuBusy(false);
      clearInterval(tick);
      return showLoadFail(e);
    } finally {
      clearInterval(tick);
    }
    $('menuErr').textContent = '';
  }
  // карта Душанбе — отдельный файл: качаем только тем, кто туда едет
  if ((code === 'DUSH' || (!code && roomKind === 'dushanbe') || /^\d{6}$/.test(code || '')) && !dushanbe()) {
    const show = () => ($('menuErr').textContent = tr`Загрузка города ${Math.round(cityPart() * 100)}%`), tick = setInterval(show, 150);
    show();
    try {
      await loadDushanbe(null, download);
    } catch (e) {
      menuBusy(false);
      $('menuErr').textContent = tr`Карта Душанбе не загрузилась (${e.message}). Нажми ещё раз.`;
      return;
    } finally {
      clearInterval(tick);
    }
    $('menuErr').textContent = '';
  }
  room = code || 'MAIN';
  chaseMode = mode;
  autoReady = quick;
  myName = cleanName(nameInput.value);
  localStorage.setItem('nr_name', myName);
  if (code !== 'SOLO') net.use('online');
  if (code !== 'SOLO') await acct.guest();
  localStorage.setItem('nr_color', myColor);
  saveLook();
  engine.start();
  // полный экран не должен задерживать старт: некоторые браузеры на запрос не отвечают
  if (isPhone && !isFs()) await Promise.race([toggleFullscreen(true), new Promise((r) => setTimeout(r, 800))]);
  const t0 = Date.now();
  const tick = setInterval(() => {
    const s = Math.round((Date.now() - t0) / 1000);
    $('menuErr').textContent = s < 4 ? tr('Подключение…') : tr`Сервер просыпается: ${s} с (бывает до минуты)`;
  }, 250);
  try {
    if (!net.open) await net.connect();
  } catch {
    if (code === 'FREE' || code === 'DUSH') {
      // нет интернета — в открытый мир можно и одному
      net.use('offline');
      net.send({ type: 'join', name: myName, color: myColor, model: myModel, look: lookOf(myModel), room: code });
      return;
    }
    $('menuErr').textContent = tr('Нет связи с сервером. Проверь интернет и нажми ещё раз.');
    menuBusy(false);
    return;
  } finally {
    clearInterval(tick);
  }
  net.send({ type: 'join', name: myName, color: myColor, model: myModel, look: lookOf(myModel), room: code || undefined, map: !code && roomKind !== 'race' ? roomKind : mapPick, create: !code, pass: roomPass, role: chaseMode, acc: acct.ticket });
}
$('playBtn').onclick = () => (needName() ? 0 : net.canOnline ? enter('MAIN', 'race', true) : $('offlineBtn').onclick());
$('friendsGo').onclick = () => {
  const id = $('codeInput').value.replace(/\D/g, '');
  if (joinTab && id.length !== 6) return roomFail(tr('ID — это 6 цифр. Спроси у друга.'), 'codeInput');
  roomPass = $('passInput').value.trim();
  enter(joinTab ? id : null, 'race', false);
};
$('leaveBtn').onclick = exitToMenu;
$('lostBtn').onclick = $('menuBtn').onclick = exitToMenu;
$('againBtn').onclick = () => {
  autoReady = true;
  $('againBtn').disabled = true;
  if (phase === 'lobby') tryAutoReady();
};
function tryAutoReady() {
  if (!autoReady || phase !== 'lobby' || ready || !joined) return;
  autoReady = false;
  net.send({ type: 'ready', value: true });
}

$('readyBtn').onclick = (e) => {
  const host = hostId === myId;
  if (host && lobbyPlayers.length < 2 && chaseMode !== 'race') {
    startChase(); // один: погоня с ботом
    renderLobby();
  } else if (host) net.send({ type: 'start' });
  else net.send({ type: 'ready', value: !ready });
  e.currentTarget.blur();
};

// ================= Сеть =================
const isQuick = (code) => /^MAIN\d*$/.test(code); // общие комнаты быстрой игры
let token = '', lostAt = 0, lapDirty = false;
let keepSolo = false;
const soloChase = () => chase.active && !chase.online;
net.on('welcome', (m) => {
  if (m.map === 'dushanbe' && !dushanbe()) return loadDushanbe(null, download).then(() => net.emit('welcome', m), () => (net.quiet(), menuBusy(false), ($('menuErr').textContent = tr('Нет связи с сервером. Проверь интернет и нажми ещё раз.'))));
  // открытый мир: шейдеры собираем все сразу, параллельно, пока ещё видно меню — вход без зависания
  if (track.id !== m.map && (m.map === 'dushanbe' || m.map === 'bay') && !glLost) {
    setMap(m.map);
    const go = () => { if (go.done) return; go.done = true; const later = net.hold(true); net.emit('welcome', m); net.release(later); };
    net.hold();
    setTimeout(go, 9000);
    // ждём сами: compileAsync из three.js спотыкается, если за это время сменилось качество и материал заменили
    const wait = renderer.compile(scene, camera), poll = () => {
      for (const x of wait) { const q = renderer.properties.get(x).currentProgram; if (!q || q.isReady()) wait.delete(x); }
      wait.size ? setTimeout(poll, 25) : go();
    };
    return void poll();
  }
  setMap(m.map);
  myId = m.id;
  token = m.token || '';
  endRejoin();
  if (keepSolo) {
    // погоня с ботом шла и без связи — просто продолжаем
    keepSolo = false;
    if (m.room) room = m.room;
    timeOffset = m.serverTime - Date.now();
    return;
  }
  roomPass = m.pass || '';
  if (m.room) room = m.room; // общая комната занята гонкой — сервер открыл соседнюю
  autoGo = false;
  timeOffset = m.serverTime - Date.now();
  net.send({ type: 'ping', c: Date.now() });
  laps = m.laps;
  joined = true;
  if (previewCar) {
    scene.remove(previewCar.group);
    disposeCar(previewCar.group, previewCar);
    previewCar = null;
  }
  buildMyCar();
  const g = track.gridPose(Math.floor(Math.random() * 8));
  phys.reset(g.pos, g.yaw);
  lastIdx = g.i;
  camYaw = g.yaw;
  // открытый мир продолжается с последнего места (ближайшая дорога к нему — точка всегда безопасная)
  const back = track.free && acct.user?.place?.map === m.map ? acct.user.place : null;
  if (back && Number.isFinite(back.x) && Number.isFinite(back.z)) respawnAt(back.x, back.z);
  $('menuErr').textContent = '';
  $('menu').classList.add('hidden');
  document.body.classList.add('ingame');
  hud.show(true);
  hud.helpHint();
});

// синхронизация часов с сервером с учётом задержки сети
let bestRtt = Infinity;
setInterval(() => joined && net.send({ type: 'ping', c: Date.now() }), 2000);
// сервер молчит дольше 6 секунд — соединение зависло, переподключаемся
setInterval(() => joined && !net.offline && net.open && Date.now() - net.heard > (loading.n ? 16000 : 6000) && net.drop(), 1000);
loading.busy = () => joined && !net.offline && pingMs > 600;
net.on('pong', (m) => {
  const now = Date.now();
  const rtt = now - m.c;
  if (rtt < 0 || rtt > 5000) return;
  hud.setPing((pingMs = net.offline ? 0 : rtt));
  const off = m.s + rtt / 2 - now;
  // точнее те замеры, где задержка меньше; плавно подстраиваемся
  if (rtt <= bestRtt * 1.5) timeOffset += (off - timeOffset) * 0.3;
  bestRtt = Math.min(bestRtt * 1.05, rtt);
});

let goAt = 0;
net.on('lobby', (m) => {
  setMap(m.map);
  const prev = phase;
  phase = m.phase;
  laps = m.laps;
  startAt = m.startAt;
  if (m.game) game = m.game;
  raceTraffic = !!m.traffic;
  lobbyPlayers = m.players;
  syncRemotes(m.players);
  if (phase === 'lobby') {
    $('results').classList.add('hidden');
    if (prev !== 'lobby') {
      racing = false;
      finished = false;
      if (chase.online) chase.stop();
      caughtIds.clear();
      hud.center('');
    }
  }
  goAt = m.goAt || 0;
  hostId = m.host ?? null;
  roomBots = !!m.bots;
  syncSolo();
  renderLobby();
  renderVote(m.vote);
  tryAutoReady();
  if (phase === 'free' && joined && !free.on) startFree();
});

net.on('countdown', (m) => {
  startAt = m.startAt;
  phase = 'countdown';
  renderVote(null);
  game = m.game || 'race';
  onlineRoles = m.roles || {};
  caughtIds.clear();
  const slot = m.slots[myId];
  if (slot === undefined) return;
  racing = true;
  myRole = onlineRoles[myId] || 'race';
  finished = false;
  lap = 0;
  halfway = false;
  bestLap = Infinity;
  myPlace = 0;
  let g = track.gridPose(slot);
  if (game === 'chase') {
    // беглецы — на стартовой решётке, полиция — в 60 м позади
    const same = Object.keys(onlineRoles).filter((id) => onlineRoles[id] === myRole).map(Number).sort((a, b) => a - b);
    const k = Math.max(0, same.indexOf(myId));
    g = track.gridPose(k);
    if (myRole === 'cop') {
      const N = track.N;
      const i = (((g.i - Math.round(52 / track.seg)) % N) + N) % N;
      const t = track.tan[i];
      g = { pos: track.at(i, k % 2 ? 3.4 : -3.4, 0), yaw: Math.atan2(t.x, t.z), i };
    }
    chase.startOnline(myRole, m.startAt, m.chaseMs || 150000);
  } else if (chase.active) chase.stop();
  lapDirty = false;
  repair();
  debris.clear();
  phys.reset(g.pos, g.yaw);
  phys.nitro = 1;
  lastIdx = g.i;
  camYaw = g.yaw;
  lastCountdown = '';
  skids.clear();
  smoke.clear();
  driftPts = 0;
  shake = 0;
  renderLobby();
});

net.on('snap', (m) => {
  for (const s of m.players) {
    if (s.id === myId) continue;
    const r = remotes.get(s.id);
    if (!r) continue;
    // у машины друга своё время — когда он её отправил. По нему и ведём: ровно, даже если пакеты пришли пачкой
    s.t = s.t || m.t;
    r.seen = m.t;
    r.prog = s.prog;
    r.m = s.m || 0;
    const prev = r.buf[r.buf.length - 1];
    if (prev && s.t <= prev.t) continue; // повтор того же места
    r.buf.push(s);
    if (r.buf.length > 40) r.buf.shift();
    r.prog = s.prog;
    r.m = s.m || 0;
  }
});

// онлайн-погоня: беглеца зажали / погоня закончилась
net.on('caught', (m) => {
  caughtIds.add(m.id);
  if (m.id === myId) chase.endOnline('caught');
  else {
    const r = remotes.get(m.id);
    hud.message(tr`${r ? r.name : tr('Беглец')} задержан!`, 3000);
  }
});
net.on('chaseEnd', (m) => {
  // кто победил: полиция (всех поймали) или беглецы, которых не поймали
  const ids = Object.keys(onlineRoles).map(Number);
  const winners = m.result === 'caught' ? ids.filter((id) => onlineRoles[id] === 'cop') : ids.filter((id) => onlineRoles[id] === 'runner' && !caughtIds.has(id));
  const names = winners.map(nameOf).join(', ');
  const winText = m.result === 'caught' ? tr`Полиция побеждает: ${names}` : `${names} ${winners.length > 1 ? tr('побеждают — ушли от погони!') : tr('побеждает — ушёл от погони!')}`;
  if (chase.online) {
    if (chase.role === 'cop') chase.endOnline(m.result === 'caught' ? 'arrested' : 'lost');
    else chase.endOnline(m.result === 'escaped' ? 'escaped' : 'caught');
  }
  // итоги погони — после замедленного повтора, чтобы не закрывать его
  setTimeout(() => {
    if (phase !== 'results') return;
    $('resTitle').textContent = tr('Итоги погони');
    $('resMe').classList.add('hidden');
    $('againBtn').disabled = false;
    $('resWinner').textContent = names ? winText : '';
    $('resTable').replaceChildren(
      ...ids.map((id) => {
        const tr = document.createElement('tr');
        if (id === myId) tr.className = 'me';
        const a = document.createElement('td');
        a.textContent = winners.includes(id) ? '1' : '';
        const b = document.createElement('td');
        b.textContent = nameOf(id);
        const c = document.createElement('td');
        c.textContent = onlineRoles[id] === 'cop' ? tr('полиция') : caughtIds.has(id) ? tr('пойман') : tr('ушёл');
        tr.append(a, b, c);
        return tr;
      })
    );
    $('results').classList.remove('hidden');
  }, 4600);
});

// ник игрока по id (свой, из машин на трассе или из лобби)
function nameOf(id) {
  if (id === myId) return myName;
  const r = remotes.get(id);
  if (r) return r.name;
  const p = lobbyPlayers.find((x) => x.id === id);
  return p ? p.name : tr('Игрок');
}

// сервер не засчитал финиш: продолжаем с того круга, который насчитал он
net.on('noFinish', (m) => {
  if (!racing || game !== 'race') return;
  finished = false;
  lap = m.prog >= track.N ? Math.min(laps, Math.floor(m.prog / track.N)) : 0;
  halfway = (((m.prog % track.N) + track.N) % track.N) > track.N * 0.4;
  lapDirty = true;
  hud.center(tr`КРУГ ${Math.max(1, lap)} ИЗ ${laps}`, 2000, 'small');
});

net.on('finished', (m) => {
  if (m.id === myId) {
    if (!finished) finishTime = m.time;
    finished = true;
    myPlace = m.place;
    hud.center(m.place === 1 ? tr('ПОБЕДА!') : tr`ФИНИШ! ${m.place} МЕСТО`, 5000, 'small');
    if (m.place <= 3) confetti.burst();
  } else {
    const r = remotes.get(m.id);
    if (r) {
      r.finished = true;
      r.place = m.place;
    }
    if (m.place === 1) hud.center(tr`${nameOf(m.id).toUpperCase()} ПОБЕЖДАЕТ!`, 3500, 'small');
    hud.message(tr`${nameOf(m.id)} финишировал ${m.place}-м — ${fmtTime(m.time)}`);
  }
});

net.on('results', (m) => {
  const table = $('resTable');
  table.replaceChildren(
    ...m.list.map((p) => {
      const tr = document.createElement('tr');
      if (p.id === myId) tr.className = 'me';
      const a = document.createElement('td');
      a.textContent = p.place ?? '—';
      const b = document.createElement('td');
      const dot = document.createElement('span');
      dot.className = 'dot';
      dot.style.background = p.color;
      b.append(dot, document.createTextNode(p.name));
      const c = document.createElement('td');
      c.textContent = p.place ? fmtTime(p.time) : tr('не финишировал');
      tr.append(a, b, c);
      return tr;
    })
  );
  const win = m.list.find((p) => p.place === 1);
  const me = m.list.find((p) => p.id === myId);
  $('resTitle').textContent = tr('Финиш');
  $('resMe').classList.toggle('hidden', !me);
  $('resPos').textContent = (me && me.place) || '—';
  $('resTime').textContent = me && me.place ? fmtTime(me.time) : '—';
  $('resBest').textContent = fmtTime(bestLap);
  // награда за место — один раз за заезд
  if (me && paidFor !== startAt) {
    paidFor = startAt;
    const win = me.place ? [300, 220, 170, 130, 100, 80][me.place - 1] ?? 60 : 30;
    // онлайн приз начисляет сервер и присылает новый баланс; без сети — отправим позже
    if (acct.user && !net.offline) setCoins(coins + win);
    else addCoins(win, { kind: 'solo', n: me.place || 0 });
    $('resCoins').textContent = tr`+${win} (всего ${coins})`;
  }
  $('againBtn').disabled = false;
  hud.hintsDone();
  $('resWinner').textContent = win ? tr`${win.name} побеждает!` : tr('Никто не доехал до финиша');
  $('results').classList.remove('hidden');
  hud.center('');
});

net.on('left', (m) => removeRemote(m.id));
net.on('full', () => {
  roomFail(tr('В комнате уже 14 игроков. Создай свою.'));
});
net.on('noRoom', () => roomFail(tr('Нет комнаты с таким ID. Проверь цифры или создай свою.'), 'codeInput'));
net.on('needPass', () => roomFail(tr('Комната с паролем. Впиши пароль.'), 'passInput'));
net.on('badPass', () => roomFail(tr('Пароль не подходит.'), 'passInput'));

// ID и пароль одной строкой — друг впишет их в «С друзьями» → «Войти»
$('inviteBtn').onclick = async (e) => {
  const btn = e.currentTarget, t = btn.querySelector('span');
  btn.blur();
  const text = `NITRO RUSH: ID ${room}` + (roomPass ? tr`, пароль ${roomPass}` : '');
  try {
    await navigator.clipboard.writeText(text);
    t.textContent = tr('Готово!');
  } catch {
    prompt(tr('Отправь другу:'), text);
  }
  setTimeout(() => (t.textContent = tr('Скопировать')), 2000);
};
// режим и машина: полиция едет на полицейской
function buildMyCar() {
  if (myCar) {
    scene.remove(myCar.group);
    disposeCar(myCar.group, myCar);
  }
  const model = chaseMode === 'cop' ? 'police' : myModel;
  setSpec(model);
  myCar = createCar(myColor, model, lookOf(model));
  // перекрасили — повреждения остаются до гаража; у другой машины свои
  setDents(track.free ? savedDents(model) : 0);
  myCar.own = true;
  scene.add(myCar.group);
}
$('roleSeg').onclick = (e) => {
  const v = e.target.dataset.v;
  if (!v || v === chaseMode) return;
  chaseMode = v;
  buildMyCar();
  net.send({ type: 'role', value: v, model: v === 'cop' ? 'police' : myModel, tune: tunes[v === 'cop' ? 'police' : myModel] });
};
$('trafBtn').onclick = () => net.send({ type: 'traffic', value: !raceTraffic });
$('botsBtn').onclick = () => net.send({ type: 'bots', value: !roomBots });

// ================= Возврат после обрыва связи =================
// 15 секунд пробуем вернуться сами; всё это время на сервере машину ведёт бот
const REJOIN_MS = 15000;
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
let rejoinTimer = null;
function endRejoin() {
  lostAt = 0;
  clearInterval(rejoinTimer);
  $('rejoin').classList.add('hidden');
}
net.on('close', async () => {
  if (!joined) return menuBusy(false); // в меню связь нужна только для списка комнат
  if (!token) return leaveGame();
  if (!lostAt) {
    lostAt = Date.now();
    const show = () => {
      $('rejoin').classList.toggle('hidden', soloChase());
      const left = Math.max(0, Math.ceil((lostAt + REJOIN_MS - Date.now()) / 1000));
      $('rejoinTxt').textContent = tr`Возвращаем ${racing ? tr('в гонку') : tr('в игру')}: ${left} с`;
    };
    show();
    clearInterval(rejoinTimer);
    rejoinTimer = setInterval(show, 250);
  }
  const t0 = lostAt;
  while (lostAt === t0 && (soloChase() || Date.now() - t0 < REJOIN_MS)) {
    try {
      await net.connect(4000);
      return net.send({ type: 'resume', token }); // ответ: resumed или resumeFail
    } catch {}
    await pause(Date.now() - t0 < REJOIN_MS ? 600 : 3000);
  }
  if (lostAt === t0) leaveGame();
});
net.on('resumed', (m) => {
  if (!joined) {
    // страницу обновили посреди заезда: восстанавливаем его и садимся в машину там, где её ведёт бот
    net.emit('welcome', { ...m, token });
    if (m.racing) {
      net.emit('countdown', { ...m, slots: { [m.id]: 0 } });
      finished = true; // чтобы takeBack взял место бота
    }
  }
  endRejoin();
  for (const r of remotes.values()) r.buf.length = 0;
  for (const id of m.caught || []) caughtIds.add(id);
  if (racing && m.racing && game === 'race') {
    if (m.finished) {
      // бот довёз до финиша
      finished = true;
      finishTime = m.time;
      myPlace = m.place;
    } else if (m.state) takeBack(m.state);
  } else if (racing && m.racing && m.state) takeBack(m.state);
  hud.message(tr('Связь вернулась'), 1500);
});
// Обновили страницу во время заезда: ключ возврата живёт в этой вкладке 15 секунд
setInterval(() => {
  if (leaving || !joined) return;
  if (racing && !finished && token) sessionStorage.setItem('nr_back', JSON.stringify({ token, room, pass: roomPass, name: myName, model: myModel, color: myColor, mode: chaseMode, t: Date.now() }));
  else sessionStorage.removeItem('nr_back');
}, 1000);
async function returnAfterReload() {
  let b = null;
  try {
    b = JSON.parse(sessionStorage.getItem('nr_back'));
  } catch {}
  if (!b || !b.token || Date.now() - b.t > REJOIN_MS) return;
  menuBusy(true);
  $('menuErr').textContent = tr('Возвращаем в гонку…');
  roomPass = b.pass || '';
  ({ token, room, name: myName, color: myColor, mode: chaseMode } = b);
  if (CAR_MODELS[b.model]) myModel = b.model;
  try {
    await net.connect(8000);
    net.send({ type: 'resume', token });
  } catch {
    $('menuErr').textContent = '';
    menuBusy(false);
  }
  // звук браузер разрешает только после касания
  for (const ev of ['pointerdown', 'keydown']) addEventListener(ev, () => engine.start(), { once: true });
}

// рядом с местом, куда довёз бот, — продолжаем со своего; далеко — садимся в машину там, где бот
function takeBack(s) {
  if (!finished && Math.hypot(s.p[0] - phys.pos.x, s.p[2] - phys.pos.z) < 60) return;
  const N = track.N, nitro = phys.nitro;
  phys.reset(new THREE.Vector3(...s.p), s.r);
  phys.nitro = nitro;
  phys.vx = Math.sin(s.r) * s.s;
  phys.vz = Math.cos(s.r) * s.s;
  phys.proj = track.project(s.p[0], s.p[2]);
  lastIdx = phys.proj.i;
  camYaw = s.r;
  finished = false;
  if (game !== 'race') return;
  lap = s.prog >= N ? Math.min(laps, Math.floor(s.prog / N)) : 0;
  halfway = lastIdx > N * 0.4;
  lapDirty = true; // часть круга ехал бот — в лучший круг не идёт
  ghostRec = [];
}
// не успели вернуться (или сервер перезапустился): заходим в ту же комнату заново
net.on('resumeFail', () => {
  token = '';
  if (!joined) {
    // после перезагрузки страницы заезд уже закончился — остаёмся в меню
    sessionStorage.removeItem('nr_back');
    $('menuErr').textContent = '';
    menuBusy(false);
    return net.quiet();
  }
  keepSolo = soloChase();
  for (const id of [...remotes.keys()]) removeRemote(id);
  racing = finished = false;
  if (chase.active && !keepSolo) chase.stop();
  hud.setStartLights(-1);
  hud.center('');
  phase = 'lobby';
  net.send({ type: 'join', name: myName, color: myColor, model: myModel, look: lookOf(myModel), room, create: /^\d{6}$/.test(room), pass: roomPass, role: chaseMode, acc: acct.ticket });
});
net.on('away', (m) => {
  if (m.id !== myId) hud.message(m.on ? tr`${nameOf(m.id)}: пропала связь, едет бот` : tr`${nameOf(m.id)} снова в игре`, 2500);
});

function leaveGame() {
  stopFoot();
  endRejoin();
  joined = false;
  document.body.classList.remove('ingame');
  engine.silence();
  hud.show(false);
  $('lobbyPanel').classList.add('hidden');
  $('results').classList.add('hidden');
  for (const id of [...remotes.keys()]) removeRemote(id);
  if (myCar) {
    scene.remove(myCar.group);
    myCar = null;
  }
  free.stop();
  if (shopOpen) closeShop(true);
  headLamp.intensity = 0;
  racing = false;
  chase.stop();
  if (ghostCar) ghostCar.group.visible = false;
  hud.setStartLights(-1);
  hud.center('');
  skids.clear();
  smoke.clear();
  showPreview();
  $('menu').classList.remove('hidden');
  $('lost').classList.remove('hidden');
}

function syncRemotes(list) {
  const lookKey = (p) => JSON.stringify([p.model, p.look]);
  const ids = new Set();
  for (const p of list) {
    if (p.id === myId) continue;
    ids.add(p.id);
    let r = remotes.get(p.id);
    if (r && r.lookKey !== lookKey(p)) (removeRemote(p.id), (r = null)); // сел в другую машину
    if (!r) {
      const car = createCar(p.color, p.model, p.look || {});
      car.tag = makeLabel(p.name, p.color);
      car.group.add(car.tag);
      car.group.visible = false;
      scene.add(car.group);
      r = { lookKey: lookKey(p), car, buf: [], hint: -1, name: p.name, color: p.color, model: p.model, bot: !!p.bot, prog: -1e9, x: 0, z: 0, yaw: 0, shown: false, id: p.id };
      remotes.set(p.id, r);
    }
    r.racing = p.racing;
    r.finished = p.finished;
    r.place = p.place;
  }
  for (const id of [...remotes.keys()]) if (!ids.has(id)) removeRemote(id);
}

function removeRemote(id) {
  const r = remotes.get(id);
  if (!r) return;
  scene.remove(r.car.group);
  disposeCar(r.car.group, r.car);
  const gone = remotes.get(id);
  if (gone?.person) gone.person.dispose();
  remotes.delete(id);
}

function renderLobby() {
  const friends = /^\d{6}$/.test(room) && !net.offline, inRoom = friends && phase === 'lobby', host = hostId === myId;
  const carImg = (id) => (window.__ASSETS || {})[id + '.webp'] || `/cars/${id}.webp`;
  $('lobbyList').replaceChildren(
    ...lobbyPlayers.map((p) => {
      const li = document.createElement('li');
      if (p.id === myId) li.className = 'me';
      let pic;
      if (inRoom) {
        pic = new Image(208, 112);
        pic.alt = '';
        pic.src = carImg(CAR_MODELS[p.model] ? p.model : DEFAULT_MODEL);
      } else {
        pic = document.createElement('span');
        pic.className = 'dot';
      }
      if (inRoom) pic.style.borderBottom = `4px solid ${p.color}`;
      else pic.style.background = p.color;
      const name = document.createElement('span');
      name.className = 'lname';
      name.textContent = p.name + (p.id === myId ? tr(' (ты)') : '');
      const st = document.createElement('span');
      st.className = 'st';
      const roleTxt = { cop: tr('полиция'), runner: tr('убегает') };
      if (phase === 'lobby') {
        const isHost = p.id === hostId;
        st.textContent = (isHost ? tr('хозяин') : p.ready ? tr('готов') : tr('ждёт')) + (game === 'chase' || (inRoom && roleTxt[p.role]) ? ` · ${roleTxt[p.role] || tr('любая роль')}` : '');
        if (p.ready || isHost) st.classList.add('ok');
      } else if (!p.racing) st.textContent = tr('зритель');
      else st.textContent = game === 'chase' ? roleTxt[onlineRoles[p.id]] || tr('в погоне') : tr('в гонке');
      li.append(pic, name, st);
      return li;
    })
  );
  const me = lobbyPlayers.find((p) => p.id === myId);
  ready = !!(me && me.ready);
  const btn = $('readyBtn');
  btn.textContent = friends && host ? tr('Старт') : ready ? tr('Отменить') : tr('Готов');
  btn.classList.toggle('on', ready);
  btn.disabled = phase !== 'lobby';
  $('lobbyTitle').textContent = room === 'SOLO' ? tr('Офлайн') : friends ? tr('Комната друзей') : tr('Общая комната');
  $('lobbyCount').textContent = friends ? tr`${lobbyPlayers.filter((p) => !p.bot).length} из 14` : '';
  $('roomId').textContent = friends ? niceId(room) : '';
  $('roomPass').textContent = roomPass || tr('нет');
  for (const b of $('roleSeg').children) b.classList.toggle('on', b.dataset.v === chaseMode);
  $('botsBtn').textContent = tr`Боты: ${roomBots ? tr('да') : tr('нет')}`;
  $('botsBtn').setAttribute('aria-pressed', roomBots);
  $('botsBtn').classList.toggle('hidden', !host || lobbyPlayers.length < 2 || game === 'chase');
  $('trafBtn').textContent = tr`Машины на трассе: ${raceTraffic ? tr('да') : tr('нет')}`;
  $('trafBtn').setAttribute('aria-pressed', raceTraffic);
  $('trafBtn').classList.toggle('hidden', !host || game === 'chase');
  lobbyHint();
  const soloBot = chase.active && !chase.online;
  const lobbyOpen = joined && phase !== 'free' && !racing && phase !== 'results' && phase !== 'vote' && !soloBot;
  $('lobbyPanel').classList.toggle('hidden', !lobbyOpen);
  $('lobbyPanel').classList.toggle('room', inRoom);
  document.body.classList.toggle('lobbyOpen', lobbyOpen);
  document.body.classList.toggle('roomOpen', lobbyOpen && inRoom);
}

function lobbyHint() {
  const s = Math.ceil((goAt - serverNow()) / 1000);
  $('lobbyHint').textContent =
    phase !== 'lobby' ? tr('Идёт заезд. Следующий — сразу после него, пока можно кататься.')
      : goAt && s > 0 ? tr`Старт через ${s} с`
        : hostId === null ? tr('Старт, когда все нажмут «Готов». Пока можно кататься.')
          : hostId !== myId ? tr('Нажми «Готов». Заезд начнёт хозяин или сам, когда готовы все.')
            : lobbyPlayers.length > 1 ? tr`Готовы: ${lobbyPlayers.filter((p) => p.ready && p.id !== myId).length} из ${lobbyPlayers.length - 1}. Можно начать сразу.`
              : chaseMode === 'race' ? tr('Скажи другу ID. Начнёшь один — поедешь с ботами. Карту выбирают голосованием.') : tr('Скажи другу ID. Начнёшь один — погоня будет с ботом.');
}
setInterval(() => goAt && phase === 'lobby' && lobbyHint(), 250);

// ================= Игровой цикл =================
const NO_INPUT = { handbrake: true };
const PHYS_DT = 1 / 120;
function rampFire(x, y, z, yaw) {
  const s = Math.cos(yaw) * 3, c = -Math.sin(yaw) * 3;
  for (const e of [-1, 1]) for (let k = 0; k < 7; k++) fire.emit(x + s * e, y - 0.6 + k * 0.5, z + c * e, 0, 0, 1, 0.75);
}
let wasAir = false, sprayAcc = 0;
let physAcc = 0, airT = 0, paidFor = 0;
const tmpV = new THREE.Vector3();

// Физика идёт шагами по 1/120 с, а кадр попадает между ними. Рисуем машину и камеру между двумя последними шагами,
// иначе на экранах 75, 90 и 144 Гц машина мелко дрожит.
const seen = { pos: new THREE.Vector3(), yaw: 0, pitch: 0, roll: 0 }, last = { pos: new THREE.Vector3(), yaw: 0, pitch: 0, roll: 0 };
function savePose() {
  last.pos.copy(phys.pos);
  (last.yaw = phys.yaw), (last.pitch = phys.pitch), (last.roll = phys.roll);
}
function viewPose(k) {
  if (last.pos.distanceToSquared(phys.pos) > 4) savePose(); // переставили машину — не тянем её через карту
  seen.pos.lerpVectors(last.pos, phys.pos, k);
  for (const a of ['yaw', 'pitch', 'roll']) seen[a] = last[a] + (Math.abs(phys[a] - last[a]) > 1 ? phys[a] - last[a] : (phys[a] - last[a]) * k);
}

function updateLocal(dt, now) {
  const locked = (racing && now < startAt) || shopOpen || free.locked || !!free.view || chase.lockPlayer || walker.on || dmg.boomT > 0 || phase === 'vote' || document.body.classList.contains('roomOpen');
  const inp = locked ? NO_INPUT : { ...readInput(), draft: computeDraft() };
  // фиксированный шаг физики: скорость машины не зависит от FPS
  physAcc += dt;
  let steps = 0, hitMax = 0, scrape = null, land = 0;
  while (physAcc >= PHYS_DT && steps < 30) {
    savePose();
    phys.update(PHYS_DT, inp, track);
    if (track.moved?.size) track.tickParked(PHYS_DT, phys.pos.x, phys.pos.z);
    hitMax = Math.max(hitMax, phys.wallHit);
    land = Math.max(land, phys.land);
    if (phys.ride.air > 0) airT = phys.ride.air;
    scrape = phys.scrape || scrape;
    physAcc -= PHYS_DT;
    steps++;
  }
  if (steps === 30) physAcc = 0;
  if (track.moved) for (const b of track.moved) if (b.dirty) (b.dirty = false), b.mesh?.position.set(b.x, b.y + 0.02, b.z), b.mesh?.rotation.set(b.pitch, b.yaw, b.roll, 'YXZ');
  phys.wallHit = hitMax; // удары между шагами не теряются
  phys.scrape = scrape;
  if (!phys.proj) phys.proj = track.project(phys.pos.x, phys.pos.z);
  if (dmg.boomT <= 0) collideRemotes(dt, now, !!inp.up);
  if (phys.wallHit > 5 && phys.scrape) {
    const dx = phys.scrape.x - phys.pos.x, dz = phys.scrape.z - phys.pos.z, d = Math.hypot(dx, dz) || 1;
    hurt(phys.wallHit, dx / d, dz / d);
  }
  updateDamage(dt);
  // оторвались от трамплина: огонь с двух сторон
  if (phys.ride.air > 0 && !wasAir && phys.ride.vy > 2) rampFire(phys.pos.x, phys.pos.y, phys.pos.z, phys.yaw);
  wasAir = phys.ride.air > 0;
  const dark = track.under(phys.proj.i)?.dark;
  const lights = track.free ? lampMode !== 2 && (lampMode === 1 || free.night > 0.35 || free.rain > 0.5 || free.fog > 0.35) : !!dark;
  myCar.beams.visible = lights && dmg.boomT <= 0;
  if (track.free) {
    // прожектор светит туда, куда смотрит нос
    const sx = Math.sin(phys.yaw), cx = Math.cos(phys.yaw);
    myCar.beams.scale.setScalar(1e-3); // вместо нарисованного веера — настоящий свет
    headLamp.intensity = myCar.beams.visible ? 46 * (0.035 + 0.965 * (free.night || 0)) : 0; // днём в туман и дождь фары едва подсвечивают: полная сила рассчитана на ночь
    headLamp.position.set(phys.pos.x + sx * 1.9, phys.pos.y + 3.4, phys.pos.z + cx * 1.9);
    headLamp.target.position.set(phys.pos.x + sx * 30, phys.pos.y - 0.6 - Math.sin(phys.pitch) * 28, phys.pos.z + cx * 30);
    if (free.on) {
      // выше 120 кадров/с бывают кадры без шага физики: их время копим, а не теряем
      freeDt += dt;
      if (steps) free.update(freeDt, now), (freeDt = 0);
      free.drawArrows(phys.pos);
    }
  }
  // на снегу из-под колёс летит снежная пыль, на полосе нитро — голубые искры
  if (track.id === 'snow' && !dark && phys.ride.air <= 0 && Math.abs(phys.fwd) > 14) {
    sprayAcc += dt * Math.min(16, Math.abs(phys.fwd) * 0.3);
    while (sprayAcc >= 1) {
      sprayAcc -= 1;
      const s = Math.random() > 0.5 ? 0.9 : -0.9, h = phys.yaw;
      smoke.emit(phys.pos.x - Math.sin(h) * 1.7 + Math.cos(h) * s, phys.pos.y, phys.pos.z - Math.cos(h) * 1.7 - Math.sin(h) * s, phys.vx * 0.7, phys.vz * 0.7, 0xffffff);
    }
  }
  // мокрая дорога: водяная пыль из-под задних колёс, чем быстрее, тем больше
  if (track.free && free.wet > 0.3 && phys.onRoad && phys.ride.air <= 0 && Math.abs(phys.fwd) > 11) {
    sprayAcc += dt * Math.min(22, Math.abs(phys.fwd) * 0.42) * free.wet;
    while (sprayAcc >= 1) {
      sprayAcc -= 1;
      const s = Math.random() > 0.5 ? 0.85 : -0.85, h = phys.yaw;
      smoke.emit(phys.pos.x - Math.sin(h) * 2 + Math.cos(h) * s, phys.pos.y - 0.1, phys.pos.z - Math.cos(h) * 2 - Math.sin(h) * s, phys.vx * 3.2, phys.vz * 3.2, free.night > 0.5 ? 0x49535f : 0xb4c0c8);
    }
  }
  if (track.padAt(phys.proj.i, phys.proj.along, phys.proj.off) && phys.ride.air <= 0) sparks.emit(phys.pos.x, phys.pos.y - 0.3, phys.pos.z, phys.vx, phys.vz, 1);
  // приземлились после прыжка
  if (land > 3 && airT > 0.25) {
    const m = Math.round(airT * Math.hypot(phys.vx, phys.vz));
    shake = Math.max(shake, Math.min(0.5, land / 32));
    engine.burst(land / 40);
    for (let k = 0; k < 6; k++) smoke.emit(phys.pos.x, phys.pos.y, phys.pos.z, phys.vx * 0.5, phys.vz * 0.5);
    if (m > 12) {
      phys.nitro = Math.min(1, phys.nitro + 0.12);
      hud.message(tr`Прыжок ${m} м — нитро!`, 1500);
    }
    airT = 0;
  }

  // визуал машины
  const g = myCar.group;
  viewPose(Math.min(1, physAcc / PHYS_DT));
  g.position.copy(seen.pos);
  g.rotation.set(seen.pitch, seen.yaw, seen.roll, 'YXZ');
  if (track.free && phys.ride.air <= 0) plantWheels(myCar, track, seen.pos.y);
  else myCar.plant = null;
  // крен, клевок и приседание считает подвеска в animateCar (car.js → SUSPENSION)
  setCarDetail(myCar, 0);
  animateCar(myCar, dt, phys.fwd, phys.steer * 0.45, phys.boosting, phys.braking || locked);
  updateTurn(dt, phys.steer);
  updateCabin(dt, setTurn(myCar, turn.sig, now));
  if (turn.shown !== turn.sig) for (const b of document.querySelectorAll('#touch [data-turn]')) b.classList.toggle('on', !!((turn.shown = turn.sig) & Number(b.dataset.turn)));

  // дым и пыль
  const hx = Math.sin(phys.yaw), hz = Math.cos(phys.yaw), rx = Math.cos(phys.yaw), rz = -Math.sin(phys.yaw);
  const launch = settings.mode === 'sim' ? phys.spin > 0.25 && phys.fwd > 0.5 : inp.up && !locked && phys.fwd > 0.5 && phys.fwd < 9; // пробуксовка на старте
  const skidding = phys.drifting || launch || (inp.handbrake && Math.abs(phys.fwd) > 8);
  // частицы по времени и пройденному пути — одинаково при любом FPS
  const spd = Math.hypot(phys.vx, phys.vz);
  const dusty = !phys.onRoad && Math.abs(phys.fwd) > 8;
  const wheel = (s, back = 0) => [
    phys.pos.x - hx * 1.4 + rx * s * 0.95 - (phys.vx / (spd || 1)) * back,
    phys.pos.z - hz * 1.4 + rz * s * 0.95 - (phys.vz / (spd || 1)) * back,
  ];
  if (skidding || dusty) {
    smokeAcc += dt * (skidding ? 30 : 14);
    while (smokeAcc >= 1) {
      smokeAcc -= 1;
      for (const s of [-1, 1]) {
        const [wx, wz] = wheel(s);
        smoke.emit(wx, phys.pos.y, wz, phys.vx, phys.vz, phys.onRoad || world.paved(phys.proj.i) ? 0xffffff : THEMES[track.id].dust || 0xe0c88a);
      }
    }
  } else smokeAcc = 0;
  if (skidding && phys.onRoad) {
    skidDist += spd * dt;
    const yawV = Math.atan2(phys.vx, phys.vz);
    while (skidDist >= 0.5) {
      skidDist -= 0.5;
      for (const s of [-1, 1]) {
        const [wx, wz] = wheel(s, skidDist);
        skids.add(wx, phys.pos.y, wz, yawV);
      }
    }
  } else skidDist = 0;
  crashCd -= dt;
  if (phys.wallHit > 6) {
    // лёгкое касание почти не трясёт, сильный удар — заметно, но коротко
    shake = Math.max(shake, Math.min(0.8, (phys.wallHit - 5) / 22));
    if (crashCd <= 0) {
      engine.burst(phys.wallHit / 30);
      if (phys.scrape) sparks.emit(phys.scrape.x, phys.scrape.y, phys.scrape.z, phys.vx, phys.vz, 16);
      crashCd = 0.3;
    }
  }
  if (phys.boosting && !wasBoosting) {
    engine.burst(1, 'nitro');
    // рывок: искры и дым из выхлопа, камеру чуть дёргает
    shake = Math.max(shake, 0.18);
    for (const s of [-0.4, 0.4]) {
      const ex = phys.pos.x - hx * 2.3 + rx * s, ez = phys.pos.z - hz * 2.3 + rz * s;
      sparks.emit(ex, phys.pos.y + 0.35, ez, -phys.vx * 0.3, -phys.vz * 0.3, 10);
      smoke.emit(ex, phys.pos.y, ez, -phys.vx * 0.2, -phys.vz * 0.2);
    }
  }
  // ускорение после дрифта — короткая вспышка надписи
  if (phys.miniT > 0 && !wasMini) hud.message(tr('Ускорение!'), 900);
  wasMini = phys.miniT > 0;
  document.body.classList.toggle('boosting', phys.boosting);
  wasBoosting = phys.boosting;
  updateGhost(dt, now);
  if (phys.scrape && Math.abs(phys.fwd) > 5) {
    sparkAcc += dt * 50;
    const n = Math.floor(sparkAcc);
    sparkAcc -= n;
    if (n) sparks.emit(phys.scrape.x, phys.scrape.y, phys.scrape.z, phys.vx, phys.vz, n);
  } else sparkAcc = 0;
  // тряска на поребриках
  if (phys.onCurb && Math.abs(phys.fwd) > 5) myCar.body.position.y += (Math.random() - 0.5) * 0.06;

  // очки дрифта: в конце заноса дают нитро
  if (phys.drifting && phys.onRoad) {
    driftPts += Math.abs(phys.lat) * Math.abs(phys.fwd) * dt * 0.5;
    driftIdle = 0;
  } else if (driftPts > 0) {
    driftIdle += dt;
    if (phys.wallHit > 3) {
      driftPts = 0;
      hud.message(tr('Дрифт сорван ударом'), 1200);
    } else if (driftIdle > 0.7) {
      if (driftPts > 50) {
        if (track.free) free.drifted(driftPts);
        phys.nitro = Math.min(1, phys.nitro + Math.min(0.35, driftPts / 3000));
      }
      driftPts = 0;
    }
  }
  hud.setDrift(driftPts > 30 ? driftPts : 0, phys.charge >= 0.55 || phys.miniT > 0);

  // круги и прогресс
  const N = track.N;
  const idx = phys.proj.i;
  if (racing && game === 'race' && !finished && now >= startAt) {
    const d = idx - lastIdx;
    if (d < -N / 2) {
      if (lap === 0 || halfway) {
        lap++;
        halfway = false;
        if (lap >= 2) {
          const lt = now - lapStart;
          if (!lapDirty) {
            if (lt < bestLap) bestLap = lt;
            onLapDone(lt);
          } else ghostRec = [];
          lapDirty = false;
        } else ghostRec = [];
        lapStart = now;
        if (lap > laps) {
          finished = true;
          finishTime = now - startAt;
          net.send({ type: 'finish' });
          hud.center(tr('ФИНИШ!'), 2500, 'small');
        } else if (lap === laps) hud.center(tr('ПОСЛЕДНИЙ КРУГ'), 2000, 'small');
        else if (lap > 1) hud.center(tr`КРУГ ${lap}`, 1500, 'small');
      }
    } else if (d > N / 2 && lap > 0) {
      lap--;
      halfway = true;
    }
    if (Math.abs(idx - N / 2) < N * 0.1) halfway = true;
  }
  lastIdx = idx;
  myProg = lap * N + (lap === 0 && idx > N / 2 ? idx - N : idx);

  // неверное направление
  const dirDot = (hx * phys.proj.t.x + hz * phys.proj.t.z) * phys.fwd;
  wrongWayT = !track.free && dirDot < -5 ? wrongWayT + dt : 0;
  stuckT = racing && game === 'race' && !finished && now > startAt + 1500 && inp.up && Math.abs(phys.fwd) < 2 ? stuckT + dt : 0;
  if (racing && game === 'race' && !finished && (stuckT > 2 || wrongWayT > 2.5)) {
    stuckT = wrongWayT = 0;
    respawn();
    hud.message(tr('Вернули на дорогу'), 1500);
  }

  // звук
  const v = Math.abs(phys.fwd);
  const gear = phys.gear;
  const rpm = THREE.MathUtils.clamp(phys.rpm, 0.12, 1); // доля красной зоны, считает коробка в car.js
  engine.update({
    rpm, red: phys.chassis.red, gear, speed: v, throttle: inp.up && !locked && phys.shiftT <= 0 ? 1 : 0, boost: phys.boosting, brake: phys.braking,
    skid: skidding && phys.onRoad ? Math.min(1, v / 20) : 0, curb: phys.onCurb && v > 5, offroad: dusty, rain: track.free ? free.rain : 0, wet: track.free ? free.wet : 0,
  });

  // интерфейс
  hud.setSpeed(v * 3.6, phys.nitro, phys.boosting, phys.nitroLock);
  hud.setTurbo(phys.spec.t > 1 ? phys.boost : -1);
  hud.setEngine(rpm, phys.fwd < -0.6 ? 'R' : v < 0.3 && !inp.up ? 'N' : gear, phys.manual && rpm > 0.93);
  const raceVisible = racing && game === 'race';
  const timeMs = finished ? finishTime : Math.max(0, now - startAt);
  boardAcc += dt;
  if (boardAcc > 0.25) {
    boardAcc = 0;
    const standings = computeStandings();
    const myPos = standings.findIndex((s) => s.me) + 1;
    hud.setRace(raceVisible, myPos || 1, standings.length || 1, Math.min(Math.max(lap, 1), laps), laps, timeMs);
  } else if (raceVisible && performance.now() - timerAt > 60) {
    timerAt = performance.now();
    $('timer').textContent = fmtTime(timeMs);
  }


  // стартовые огни
  if (racing && now < startAt + 1000) {
    const left = startAt - now;
    const lit = left > 0 ? Math.min(5, Math.floor((4000 - left) / 700) + 1) : 5;
    hud.setStartLights(lit, left <= 0);
    const txt = left > 0 ? `L${lit}` : 'GO!';
    if (txt !== lastCountdown) {
      lastCountdown = txt;
      engine.beep(left > 0 ? 440 : 880, left > 0 ? 0.18 : 0.6);
      if (left <= 0) hud.center('GO!', 900);
    }
    // крупные 3 · 2 · 1 в последние секунды
    const num = left > 0 && left <= 3000 ? String(Math.ceil(left / 1000)) : '';
    if (num && num !== lastNum) {
      lastNum = num;
      hud.center(num, 950, 'count');
    }
  } else if (lastCountdown === 'GO!') {
    hud.setStartLights(-1);
    lastCountdown = '';
  } else if (wrongWayT > 1.2 && !finished) {
    if (lastCountdown !== 'WRONG') hud.center(tr('НЕВЕРНОЕ НАПРАВЛЕНИЕ'), 0, 'warn');
    lastCountdown = 'WRONG';
  } else if (lastCountdown === 'WRONG') {
    hud.center('');
    lastCountdown = '';
  }

  // отправка состояния (20 раз в секунду)
  sendAcc += dt;
  if (sendAcc >= 0.05) {
    sendAcc = 0;
    const r2 = (x) => Math.round(x * 100) / 100;
    const q = here(), w = walker.on;
    net.send({
      type: 'state',
      t: Math.round(serverNow()),
      p: [r2(q.x), r2(q.y), r2(q.z)],
      r: Math.round((w ? walker.yaw : phys.yaw) * 1000) / 1000,
      s: r2(w ? walker.speed : phys.fwd),
      w: w ? [r2(phys.pos.x), r2(phys.pos.z), Math.round(Math.atan2(Math.sin(phys.yaw), Math.cos(phys.yaw)) * 1000) / 1000, walker.air ? 1 : 0] : undefined,
      prog: myProg,
      n: phys.boosting ? 1 : 0,
      b: phys.braking ? 1 : 0,
      d: dmg.mask || undefined,
      k: dmg.dents || undefined,
      y: settings.mode === 'sim' ? 1 : undefined,
      g: turn.sig || undefined,
      m: chase.online && chase.role === 'runner' && chase.meter > 0 ? Math.round(chase.meter * 100) / 100 : undefined,
    });
  }
}

// Слипстрим: едем прямо за другой машиной — меньше сопротивление воздуха
function computeDraft() {
  const hx = Math.sin(phys.yaw), hz = Math.cos(phys.yaw);
  let best = 0;
  if (Math.abs(phys.fwd) < 20) return 0;
  for (const r of remotes.values()) {
    if (!r.shown) continue;
    const dx = r.x - phys.pos.x, dz = r.z - phys.pos.z;
    const d = Math.hypot(dx, dz);
    if (d < 3 || d > 24) continue;
    const ahead = (dx * hx + dz * hz) / d;
    const same = Math.cos(r.yaw - phys.yaw);
    if (ahead > 0.96 && same > 0.9) best = Math.max(best, 1 - d / 24);
  }
  return best;
}

// места в гонке по id — для подписей на карте («1 YAHYO», «2 ALI»)
let placeById = new Map();
function computeStandings() {
  const list = [];
  if (racing) list.push({ id: myId, name: myName, color: myColor, prog: myProg, place: myPlace, me: true });
  for (const [id, r] of remotes) if (r.racing) list.push({ id, name: r.name, color: r.color, prog: r.prog, place: r.place || 0 });
  list.sort((a, b) => (a.place && b.place ? a.place - b.place : a.place ? -1 : b.place ? 1 : b.prog - a.prog));
  placeById = game === 'race' && (racing || phase === 'race') ? new Map(list.map((p, i) => [p.id, i + 1])) : new Map();
  return list;
}

// Столкновения с другими машинами. Чужая машина нарисована там же, где считается удар, — «зацепиться за воздух» нельзя.
// Борт о борт — скользим рядом, скорость вперёд не теряется; сзади — толкаем.
function collideRemotes(dt, now, gas) {
  for (const r of [...remotes.values(), ...traffic.shown]) {
    if (!r.shown && !r.car) continue;
    const flow = !!r.car.traffic;
    const c = now < (r.ghostTill || 0) || Math.abs(phys.pos.y - r.car.group.position.y) > 1.3 ? null : carContact({ x: phys.pos.x, z: phys.pos.z, yaw: phys.yaw }, r);
    if (!c) {
      r.touchT = Math.max(0, (r.touchT || 0) - dt * 2);
      continue;
    }
    const { nx, nz, depth } = c;
    // расталкиваемся плавно, одинаково при любом FPS
    const p = Math.min(depth, 0.9) * (1 - Math.exp(-dt * 22));
    phys.pos.x += nx * p;
    phys.pos.z += nz * p;
    const hx = Math.sin(phys.yaw), hz = Math.cos(phys.yaw);
    const face = hx * nx + hz * nz; // −1 — она прямо перед носом, 0 — сбоку, 1 — сзади
    const side = Math.abs(face) < 0.7;
    const vn = (phys.vx - r.vx) * nx + (phys.vz - r.vz) * nz;
    const kick = Math.min(0.3, p * 0.5 + Math.max(0, -vn) * 0.012);
    r.bx = THREE.MathUtils.clamp((r.bx || 0) - nx * kick, -0.45, 0.45);
    r.bz = THREE.MathUtils.clamp((r.bz || 0) - nz * kick, -0.45, 0.45);
    if (vn < 1) {
      // гасим сближение и чуть расходимся
      const j = vn < 0 ? -vn * (side ? 0.9 : 0.6) : 0;
      const away = side ? (1 - Math.max(0, vn)) * Math.min(1, dt * 12) : 0;
      phys.vx += nx * (j + away);
      phys.vz += nz * (j + away);
      // удар в край кузова закручивает: в корму сбоку — разворот
      if (vn < -2) phys.twist((((c.z - phys.pos.z) * nx - (c.x - phys.pos.x) * nz) * j) / inertiaOf(phys.chassis));
    }
    const turn = Math.sign(hz * nx - hx * nz) || 1; // куда крутить руль, чтобы отвернуть от неё
    if (side && face < 0) phys.yaw += turn * Math.min(1, -face * 4) * 1.3 * dt;
    else if (face <= -0.7 && gas) {
      // упёрлись в корму: соскальзываем в ту сторону, где до края ближе
      phys.vx += hz * turn * 9 * dt;
      phys.vz -= hx * turn * 9 * dt;
    }
    // стоим, упёршись друг в друга, — на полторы секунды машины проходят насквозь
    r.touchT = (r.touchT || 0) + dt;
    if (r.touchT > 0.8 && gas && Math.hypot(phys.vx, phys.vz) < 10) {
      r.ghostTill = now + 1500;
      r.touchT = 0;
    }
    // искры там, где машины соприкоснулись
    if (flow && -vn > 2.5 && now > (r.hitAt || 0)) (r.hitAt = now + 350), traffic.hit(r, -vn, nx, nz);
    if (-vn > 4) sparks.emit(phys.pos.x - nx * 1.05, phys.pos.y + 0.5, phys.pos.z - nz * 1.05, phys.vx * 0.5, phys.vz * 0.5, Math.min(14, Math.round(-vn)));
    if (-vn > HP.from) {
      hurt(-vn * 0.8, -nx, -nz);
      // боту тоже достаётся: у него детали отлетают только на твоём экране
      if (r.bot && -vn > 10 && now > (r.hurtAt || 0)) {
        r.hurtAt = now + 400;
        r.botLost = (r.botLost || 0) | partAt(r.yaw, nx, nz, -vn);
        r.botDents = hitDents(r.botDents || 0, Math.sin(r.yaw) * nx + Math.cos(r.yaw) * nz, Math.cos(r.yaw) * nx - Math.sin(r.yaw) * nz, -vn);
        r.fixAt = now + 12000;
      }
    }
    if (-vn > 9) {
      shake = Math.max(shake, Math.min(0.45, -vn / 40));
      if (crashCd <= 0) {
        engine.burst(-vn / 35);
        crashCd = 0.35;
      }
    }
  }
}

// Где машина друга сейчас: последнее известное место плюс путь, который она проехала, пока шло сообщение
const MAX_AHEAD = 0.5;
function predictRemote(r, now) {
  const b = r.buf, c = b[b.length - 1];
  let a = c;
  for (let i = b.length - 2; i >= 0 && c.t - a.t < 90; i--) a = b[i];
  const span = (c.t - a.t) / 1000, ahead = Math.min(MAX_AHEAD, Math.max(0, (now - c.t) / 1000));
  const out = { x: c.p[0], y: c.p[1], z: c.p[2], r: c.r, s: c.s, n: c.n, b: c.b, vx: 0, vz: 0 };
  if (span < 0.02 || span > 1) return out;
  let vx = (c.p[0] - a.p[0]) / span, vz = (c.p[2] - a.p[2]) / span;
  if (Math.hypot(vx, vz) > 130) return out; // вернулся на трассу (R) — это не скорость
  const w = THREE.MathUtils.clamp(Math.atan2(Math.sin(c.r - a.r), Math.cos(c.r - a.r)) / span, -2, 2);
  // в повороте путь — дуга: поворачиваем скорость на середину пройденного угла
  const turn = w * (span + ahead) * 0.5, cs = Math.cos(turn), sn = Math.sin(turn);
  [vx, vz] = [vx * cs + vz * sn, vz * cs - vx * sn];
  out.x += vx * ahead;
  out.z += vz * ahead;
  out.r += w * ahead;
  if (now - c.t < 900) (out.vx = vx), (out.vz = vz);
  return out;
}

// ---------- городской поток ----------
traffic = new Traffic(scene);
const TRAFFIC = { off: 0, few: 0.5, auto: 1, many: 1.6 };
let trafficPick = TRAFFIC[localStorage.getItem('nr_traffic')] !== undefined ? localStorage.getItem('nr_traffic') : 'auto';
traffic.level = TRAFFIC[trafficPick];
const eyeT = { x: 0, z: 0, hx: 0, hz: 1, v: 0 };
function updateTraffic(dt, now) {
  const q = here();
  camera.getWorldDirection(tmpV);
  const L = Math.hypot(tmpV.x, tmpV.z) || 1;
  Object.assign(eyeT, { x: q.x, z: q.z, hx: tmpV.x / L, hz: tmpV.z / L, v: Math.abs(phys.fwd) });
  const others = [{ x: phys.pos.x, y: phys.pos.y, z: phys.pos.z, vx: phys.vx, vz: phys.vz }], near = [];
  if (walker.on) others.push({ x: q.x, y: q.y, z: q.z, r: 0.5 });
  for (const b of track.moved || []) others.push(b); // сдвинутую с обочины машину поток объезжает
  for (const [id, r] of remotes) if (r.shown) others.push({ x: r.x, y: r.car.group.position.y, z: r.z, vx: r.vx, vz: r.vz }), r.bot || near.push({ id, x: r.x, z: r.z });
  // днём машин больше, ночью меньше; во время заезда на время — вдвое меньше
  const h = free.hour, busy = h > 7 && h < 20 ? 1 : h > 5.5 && h < 22.5 ? 0.7 : 0.4, o = { eye: eyeT, others, near, me: myId, cam: camera.position, want: Q.cars * busy * (free.active ? 0.5 : 1), lights: free.night > 0.35 || free.rain > 0.5 || free.fog > 0.35 };
  traffic.update(dt, now, o);
  const m = net.offline ? null : traffic.pack(now, o);
  if (m) net.send({ type: 'tr', c: m });
}
net.on('tr', (m) => traffic.take(m.id, m.c, serverNow()));
$('trafficSeg').onclick = (e) => {
  const v = e.target.dataset && e.target.dataset.v;
  if (!v) return;
  e.target.blur();
  localStorage.setItem('nr_traffic', (trafficPick = v));
  traffic.level = TRAFFIC[v];
  applyControls();
};
function updateRemotes(dt, now) {
  beamLight(track.free ? free.night || 0 : 1);
  for (const r of remotes.values()) {
    const last = r.buf[r.buf.length - 1];
    const s = last && now - (r.seen || last.t) < 3000 ? predictRemote(r, now) : null;
    const wasShown = r.shown;
    r.shown = !!s;
    r.car.group.visible = r.shown;
    if (!s) {
      seatRemote(r);
      continue;
    }
    if (last.w) {
      walkRemote(r, s, last, dt);
      continue;
    }
    seatRemote(r);
    r.vx = s.vx;
    r.vz = s.vz;
    // едем со скоростью друга, а ошибку предсказания убираем плавно; телепорт — только при большом разрыве (возврат R)
    const gap = Math.hypot(s.x - (r.x ?? s.x), s.z - (r.z ?? s.z));
    if (!wasShown || r.x === undefined || gap > 30) {
      r.x = s.x;
      r.z = s.z;
      r.yaw = s.r;
    } else {
      const k = 1 - Math.exp(-dt * 9), go = now - last.t < MAX_AHEAD * 1000 ? dt : 0;
      r.x += r.vx * go;
      r.z += r.vz * go;
      r.x += (s.x - r.x) * k;
      r.z += (s.z - r.z) * k;
      let dy = s.r - r.yaw;
      dy = Math.atan2(Math.sin(dy), Math.cos(dy));
      r.yaw += dy * (1 - Math.exp(-dt * 14));
    }
    s.x = r.x;
    s.z = r.z;
    s.r = r.yaw;
    const ownRef = track.refY;
    if (track.free) track.refY = s.y; // высота друга: он может быть на мосту, а мы под ним
    const pr = track.project(s.x, s.z, r.hint);
    r.hint = pr.i;
    r.ride ??= {};
    const st = seat(track, s.x, s.z, s.r, r.hint, pr);
    rideHeight(r.ride, st.ground + st.ramp, st.ramp, Math.min(dt, 0.05), track.free);
    const fly = r.ride.air > 0, tilt = fly ? -Math.atan2(r.ride.vy, Math.max(10, Math.abs(s.s))) : st.pitch;
    const pitch = (r.pitch = (r.pitch ?? tilt) + (tilt - (r.pitch ?? tilt)) * (fly ? Math.min(1, dt * 5) : st.ramp > 0 ? 1 : Math.min(1, dt * 25)));
    if (fly) r.pitch = flightPitch(r.pitch, r.ride.y - st.ground);
    r.bx = (r.bx || 0) * Math.exp(-dt * 4);
    r.bz = (r.bz || 0) * Math.exp(-dt * 4);
    // высота — с дороги прямо под колёсами: машина не уходит в землю и не висит
    r.ground = st.ground;
    s.y = r.ride.y;
    r.car.group.position.set(s.x + r.bx, s.y, s.z + r.bz);
    r.roll = (r.roll || 0) + ((fly ? 0 : st.roll) - (r.roll || 0)) * Math.min(1, dt * 12);
    r.car.group.rotation.set(fly ? r.pitch : pitch, s.r, r.roll, 'YXZ');
    const camD = Math.hypot(s.x - camera.position.x, s.z - camera.position.z);
    if (track.free && !fly && camD < 45) plantWheels(r.car, track, s.y);
    else r.car.plant = null;
    track.refY = ownRef;
    setCarDetail(r.car, camD * (highQuality ? 1 : 2.2));
    if (r.car.tag) r.car.tag.visible = camD > 11 && camD < 140; // вплотную ник закрывал бы полэкрана
    animateCar(r.car, dt, s.s, 0, !!s.n, !!s.b);
    setTurn(r.car, last.g || 0, now);
    r.car.beams.visible = camD < 120 && (track.free ? free.night > 0.35 || free.rain > 0.5 || free.fog > 0.35 : !!track.under(pr.i)?.dark);
    if (fly && !r.wasFly && r.ride.vy > 2 && camD < 90) rampFire(s.x, s.y, s.z, s.r);
    r.wasFly = fly;
    if (r.botLost && now > r.fixAt) r.botLost = r.botDents = 0;
    const lost = last.d || r.botLost || 0;
    const dk = last.k || (r.bot ? r.botDents || 0 : 0);
    if (dk !== r.car.dents) {
      if (dk && camD < 60) splinters(r.car, r.car.dents, dk, s, r.vx || 0, r.vz || 0);
      r.car.setDents(dk);
    }
    if (lost !== r.car.lost) applyLost(r.car, lost, s.x, s.y, s.z, r.vx, r.vz);
    if (r.prevYaw !== undefined && dt > 0) {
      let dr = s.r - r.prevYaw;
      dr = Math.atan2(Math.sin(dr), Math.cos(dr));
      if (Math.abs(dr / dt) > 0.9 && Math.abs(s.s) > 12) {
        r.smokeAcc = (r.smokeAcc || 0) + dt * 24;
        while (r.smokeAcc >= 1) {
          r.smokeAcc -= 1;
          smoke.emit(s.x - Math.sin(s.r) * 1.4, s.y, s.z - Math.cos(s.r) * 1.4, 0, 0);
        }
      }
    }
    r.prevYaw = s.r;
  }
}

// дом между камерой и машиной: камеру придвигаем ближе
function clearView(p) {
  for (let k = 1; k <= 8; k++) {
    const u = k / 8, x = p.x + (tmpV.x - p.x) * u, z = p.z + (tmpV.z - p.z) * u;
    if (track.clear(x, z, 0.35) || track.garageNear(x, z)) continue;
    const q = Math.max(0.3, u - 0.16);
    tmpV.x = p.x + (tmpV.x - p.x) * q;
    tmpV.z = p.z + (tmpV.z - p.z) * q;
    return;
  }
}
let camInto = 0;
let boostFx = 0, camPull = 0, camRoll = 0, camSpd = 0;
function updateCamera(dt) {
  if (shopOpen) {
    const v = garageView, p = phys.pos;
    v.idle += dt;
    if (v.want) {
      const q = 1 - Math.exp(-dt * 5), d = Math.atan2(Math.sin(v.want.yaw - v.yaw), Math.cos(v.want.yaw - v.yaw));
      v.yaw += d * q;
      v.pitch += (v.want.pitch - v.pitch) * q;
      v.dist += (v.want.dist - v.dist) * q;
      if (Math.abs(d) < 0.01 || v.drag) v.want = null;
    } else if (v.idle > 5 && !v.drag) v.yaw += dt * 0.2;
    const a = phys.yaw + v.yaw, r = Math.min(8, v.dist), hr = Math.cos(v.pitch) * r, box = document.querySelector('#menu .screen:not([hidden])'), wide = innerWidth > innerHeight, pw = box && wide ? box.getBoundingClientRect().right / innerWidth : 0;
    camera.position.set(p.x + Math.sin(a) * hr, p.y + 0.6 + Math.sin(v.pitch) * r, p.z + Math.cos(a) * hr);
    if (camera.fov !== 50 || camera.near !== 0.3) (camera.fov = 50), (camera.near = 0.3), camera.updateProjectionMatrix();
    const side = -pw * Math.tan((camera.fov * Math.PI) / 360) * (innerWidth / innerHeight) * r;
    camera.lookAt(p.x + Math.cos(a) * side, p.y + 0.6 - (wide ? 0 : r * 0.16), p.z - Math.sin(a) * side);
    snapShadow(p);
    return;
  }
  if (chase.cine) {
    const c = chase.cine;
    tmpV.set(c.pos.x + Math.sin(c.a) * c.r, c.pos.y + 3.2, c.pos.z + Math.cos(c.a) * c.r);
    const pc = track.project(tmpV.x, tmpV.z, phys.hint);
    const lim = track.edgeAt(pc.i, pc.off) + 4;
    if (Math.abs(pc.off) > lim) {
      const k = Math.sign(pc.off) * (Math.abs(pc.off) - lim);
      tmpV.x -= pc.s.x * k;
      tmpV.z -= pc.s.z * k;
    }
    camera.position.lerp(tmpV, 1 - Math.exp(-dt * 4));
    camera.lookAt(c.pos.x, c.pos.y + 0.8, c.pos.z);
    camera.fov += (55 - camera.fov) * Math.min(1, dt * 3);
    camera.updateProjectionMatrix();
    snapShadow(c.pos);
    return;
  }
  if (walker.on) {
    walker.camera(tmpV, (x, z) => track.clear(x, z, 0.2) || track.garageNear(x, z));
    tmpV.y = Math.max(tmpV.y, track.groundAt(tmpV.x, tmpV.z) + 0.35);
    camera.position.lerp(tmpV, 1 - Math.exp(-dt * 20));
    camera.lookAt(walker.pos.x, walker.pos.y + 1.5, walker.pos.z);
    if (camera.near !== 0.12) camera.near = 0.12;
    camera.fov += (60 - camera.fov) * Math.min(1, dt * 5);
    camera.updateProjectionMatrix();
    snapShadow(walker.pos);
    return;
  }
  const p = seen.pos;
  // в заносе камера смотрит больше туда, куда машина летит, — видно её борт
  const slide = Math.abs(phys.fwd) > 8 ? THREE.MathUtils.clamp(Math.atan2(phys.lat, Math.abs(phys.fwd)), -0.7, 0.7) : 0;
  let dy = seen.yaw + slide * 0.45 - camYaw;
  dy = Math.atan2(Math.sin(dy), Math.cos(dy));
  camYaw += dy * (1 - Math.exp(-dt * 5));
  const sp = Math.min(1.3, Math.abs(phys.fwd) / MAX_SPEED);
  const hx = Math.sin(phys.yaw), hz = Math.cos(phys.yaw);
  const inside = camMode === 3 && myCar.lod === 'hi' && dmg.boomT <= 0;
  if (camera.near !== (inside ? 0.09 : 0.3)) camera.near = inside ? 0.09 : 0.3;
  document.body.classList.toggle('cabin', inside);
  if (camMode < 2 || dmg.boomT > 0) {
    // разгон и нитро — машина чуть убегает от камеры, торможение — камера наезжает
    const acc = dt > 0 ? THREE.MathUtils.clamp((phys.fwd - camSpd) / dt, -40, 32) : 0;
    camSpd = phys.fwd;
    camPull += (acc * (acc > 0 ? 0.034 : 0.022) - camPull) * (1 - Math.exp(-dt * 3.5));
    const dist = (camMode ? 8.4 : 5.5) + sp * 0.9 + camPull, height = (camMode ? 2.9 : 1.9) + sp * 0.12;
    tmpV.set(p.x - Math.sin(camYaw) * dist, p.y + height, p.z - Math.cos(camYaw) * dist);
    // камера не уходит за отбойник и не проваливается под дорогу
    if (track.free) clearView(p);
    const pc = track.project(tmpV.x, tmpV.z, phys.hint);
    const lim = track.edgeAt(pc.i, pc.off) - 0.8;
    if (Math.abs(pc.off) > lim) {
      const k = Math.sign(pc.off) * (Math.abs(pc.off) - lim);
      tmpV.x -= pc.s.x * k;
      tmpV.z -= pc.s.z * k;
    }
    // и не проходит сквозь стену развилки
    const half = track.splitAt(pc.i), side = Math.sign(phys.proj?.off) || 1;
    if (half > 0 && pc.off * side < half + 0.6) {
      const k = side * (half + 0.6) - pc.off;
      tmpV.x += pc.s.x * k;
      tmpV.z += pc.s.z * k;
    }
    tmpV.y = Math.max(tmpV.y, pc.y + track.rampAt(pc.i, pc.along, pc.off) + 1.2);
    camera.position.lerp(tmpV, 1 - Math.exp(-dt * 17));
    const lx = Math.sin(seen.yaw + slide * 0.5), lz = Math.cos(seen.yaw + slide * 0.5);
    // взгляд чуть уходит туда, куда поворачиваем: впереди видно дорогу, а не обочину
    const into = Math.abs(phys.fwd) > 4 ? THREE.MathUtils.clamp(phys.yawV * 0.55, -0.85, 0.85) : 0;
    camInto += (into - camInto) * (1 - Math.exp(-dt * 3.2));
    camera.lookAt(p.x + lx * 5 + lz * camInto, p.y + 1.1, p.z + lz * 5 - lx * camInto);
    // лёгкий наклон горизонта в повороте
    camRoll += (THREE.MathUtils.clamp(-phys.yawV * phys.fwd * 0.0008, -0.035, 0.035) - camRoll) * (1 - Math.exp(-dt * 4));
    camera.rotateZ(camRoll);
  } else {
    // камера закреплена на кузове: кренится и клюёт вместе с ним
    myCar.group.updateMatrixWorld();
    const s = myCar.seatAt;
    if (inside) tmpV.set(...s);
    else tmpV.set(0, myCar.hood * 0.87, s[2] + 1.15);
    myCar.body.localToWorld(tmpV);
    camera.position.copy(tmpV);
    tmpV.set(inside ? s[0] * 0.6 : 0, inside ? s[1] - 2.6 : myCar.hood * 0.87 - 1.2, s[2] + 21);
    camera.lookAt(myCar.body.localToWorld(tmpV));
    camera.rotateZ(-myCar.body.rotation.z * 0.6);
  }
  if (shake > 0.01) {
    // тряска по времени, а не по кадрам: одинаковая при 30 и 144 FPS
    const tt = performance.now() / 1000;
    camera.position.x += Math.sin(tt * 47.3) * Math.sin(tt * 13.1) * shake * 0.35;
    camera.position.y += Math.sin(tt * 39.7 + 1.3) * shake * 0.3;
    shake *= Math.exp(-dt * 7);
  } else shake = 0;
  const boostK = (boostFx += ((phys.boosting ? 1 : 0) - boostFx) * Math.min(1, dt * 5));
  const fov = camMode > 1 ? Math.min(82, 70 + sp * 6 + boostK * 4) : 62 + sp * sp * 13 + boostK * 9;
  camera.fov += (fov - camera.fov) * Math.min(1, dt * 4);
  camera.updateProjectionMatrix();
  snapShadow(p);
}

// Тень следует за машиной шагами в один тексель — края теней не дрожат
const lz = new THREE.Vector3(), lx = new THREE.Vector3(), ly = new THREE.Vector3();
function setSunAxes() {
  lz.copy(sunDir).negate();
  lx.set(0, 1, 0).cross(lz).normalize();
  ly.copy(lz).cross(lx);
}
setSunAxes();
const shadowCenter = new THREE.Vector3();
function snapShadow(p) {
  const texel = (SHADOW_R * 2) / SHADOW_PX;
  const x = Math.round(p.dot(lx) / texel) * texel, y = Math.round(p.dot(ly) / texel) * texel, z = p.dot(lz);
  shadowCenter.copy(lx).multiplyScalar(x).addScaledVector(ly, y).addScaledVector(lz, z);
  sun.target.position.copy(shadowCenter);
  sun.position.copy(shadowCenter).addScaledVector(sunDir, 120);
}

function updateMenuCamera(dt) {
  setStudio(menuScreen !== 'maps'); // при выборе карты видна сама карта, в остальных меню — гараж
  if (previewCar) {
    setCarDetail(previewCar, 0);
    if (previewLod !== previewCar.lod + studioOn + gfx.low) {
      previewLod = previewCar.lod + studioOn + gfx.low;
      studio.mirror(studioOn && highQuality ? previewCar : null);
    }
  }
  // гараж: камера облетает машину сама, пока игрок не тянет её мышью/пальцем
  const v = garageView;
  v.idle += dt;
  if (v.idle > 4 && !v.drag) v.yaw += dt * 0.22;
  if (v.want) {
    // плавно поворачиваемся к детали, которую меняют
    const q = 1 - Math.exp(-dt * 5), d = Math.atan2(Math.sin(v.want.yaw - v.yaw), Math.cos(v.want.yaw - v.yaw));
    v.yaw += d * q;
    v.pitch += (v.want.pitch - v.pitch) * q;
    v.dist += (v.want.dist - v.dist) * q;
    if (Math.abs(d) < 0.01 || v.drag) v.want = null;
  }
  const portrait = innerWidth < innerHeight;
  const c = previewCar ? previewCar.group.position : world.startPos;
  const yaw0 = previewCar ? previewCar.group.rotation.y : 0;
  // в узком окне отодвигаем камеру, чтобы машина целиком помещалась рядом с меню
  const aspect = innerWidth / innerHeight;
  const r = v.dist * (portrait ? 1.35 : Math.max(1, 1.75 / aspect));
  const a = yaw0 + v.yaw;
  const hr = Math.cos(v.pitch) * r;
  camera.position.set(c.x + Math.sin(a) * hr, c.y + 0.55 + Math.sin(v.pitch) * r, c.z + Math.cos(a) * hr);
  // меню слева (или снизу на телефоне) — сдвигаем точку взгляда, чтобы машина была на свободной части экрана
  const box = document.querySelector('#menu .screen:not([hidden])');
  const pw = box && !portrait ? box.getBoundingClientRect().right / innerWidth : 0;
  const sideX = pw * Math.tan((camera.fov * Math.PI) / 360) * aspect * r;
  tmpV.set(Math.cos(a), 0, -Math.sin(a)).multiplyScalar(-sideX);
  camera.lookAt(c.x + tmpV.x, c.y + 0.6 - (portrait ? r * 0.16 : 0), c.z + tmpV.z);
  if (camera.fov !== 45) {
    camera.fov = 45;
    camera.updateProjectionMatrix();
  }
  if (previewCar) animateCar(previewCar, dt, 0, 0, false, false);
  snapShadow(c);
}

// средний кадр дольше ~24 мс (меньше ~40 FPS) — чуть снижаем разрешение; запас есть — возвращаем
function adaptResolution(dt) {
  if (joined && !document.hidden) qual.tick(dt, fpsCap);
}

// ================= Окна: фокус =================
// Открылось окно — фокус в нём и Tab ходит только по его кнопкам; закрылось — возвращается туда, где был.
// Фокус ставим на само окно, а не на кнопку: зажатый Пробел или Enter ничего случайно не нажмёт.
{
  const wins = [...document.querySelectorAll('.overlay.dim')], back = new Map();
  const top = () => wins.filter((w) => !w.classList.contains('hidden')).pop();
  for (const w of wins) {
    const card = w.querySelector('.card'), title = card.querySelector('h2');
    card.tabIndex = -1;
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-modal', 'true');
    if (title) card.setAttribute('aria-label', title.textContent);
    let was = !w.classList.contains('hidden');
    new MutationObserver(() => {
      const on = !w.classList.contains('hidden');
      if (on === was) return;
      was = on;
      if (on) {
        back.set(w, document.activeElement);
        card.focus({ preventScroll: true });
      } else {
        const b = back.get(w);
        if (b && b.isConnected && b.offsetParent && b !== document.body) b.focus({ preventScroll: true });
        else if (w.contains(document.activeElement)) document.activeElement.blur();
      }
    }).observe(w, { attributes: true, attributeFilter: ['class'] });
  }
  addEventListener('keydown', (e) => {
    const w = e.code === 'Tab' && top();
    if (!w) return;
    const list = [...w.querySelectorAll('button, input, select, a[href]')].filter((x) => !x.disabled && x.offsetParent);
    if (!list.length) return e.preventDefault();
    const i = list.indexOf(document.activeElement);
    if (i < 0 || (e.shiftKey ? i === 0 : i === list.length - 1)) {
      e.preventDefault();
      list[e.shiftKey ? list.length - 1 : 0].focus();
    }
  });
}

// куда стремится экспозиция: гараж, день и ночь, дождь, тоннель
function lightGoal() {
  if (studioOn || shopOpen || (track.free && free.near?.type === 'garage')) return GOAL.studio;
  if (track.free) return GOAL.day + (GOAL.night - GOAL.day) * (free.night || 0) + (GOAL.rain - GOAL.day) * (free.rain || 0) * (1 - (free.night || 0));
  const T = joined && phys.proj && track.under(phys.proj.i);
  return T ? (T.dark ? GOAL.dark : GOAL.tunnel) : track.id === 'snow' ? GOAL.snow : GOAL.day;
}
const blobList = [];
const clock = new THREE.Clock();
let fpsCap = [30, 60].includes(Number(localStorage.getItem('nr_fps'))) ? Number(localStorage.getItem('nr_fps')) : 0, capAt = 0;
let loopOn = false; // игровой цикл один на страницу
initDiag(() => {
  const R = renderer.info, s = renderer.getDrawingBufferSize(new THREE.Vector2()), mem = performance.memory;
  return [
    [tr('Вызовов отрисовки'), drawn.calls], [tr('Треугольников'), Math.round(drawn.tris / 1000) + 'k'], [tr('Текстур'), `${R.memory.textures} · geo ${R.memory.geometries}`],
    [tr('Участков'), world.chunks ? `${world.chunks.size} · ${tr('в очереди')} ${world.pending || 0}` : '—'], [tr('Машин рядом'), [...remotes.values()].filter((r) => r.shown).length],
    ...(mem ? [[tr('Память'), Math.round(mem.usedJSHeapSize / 1048576) + ' MB']] : []), [tr('Пинг'), pingMs ? Math.round(pingMs) + ' ms' : '—'],
    [tr('Качество'), `${qual.label} · ×${Q.scale.toFixed(2)}`], ...(qual.cut ? [[tr('Упрощено'), qual.why]] : []), [tr('Облака'), clouds.failed ? '✕' : clouds.level], [tr('Экран'), `${s.x}×${s.y}`],
  ];
});
$('diagBtn').onclick = () => (openSettings(false), toggleDiag(true));
const drawn = { calls: 0, tris: 0 };
function frame(at = 0) {
  requestAnimationFrame(frame);
  if (fpsCap) {
    // экономия заряда: лишние кадры пропускаем, физика идёт своим шагом
    if (at - capAt < 1000 / fpsCap - 2) return;
    capAt = at;
  }
  // подвисание (телефон, вкладка): шаг не больше 1/15 с — машина не «прыгает» вперёд, а на миг замедляется
  const dt = Math.min(clock.getDelta(), 1 / 15), t0 = performance.now();
  frameTick(t0);
  adaptResolution(dt);
  updateWheel(dt);
  const now = serverNow();
  const ts = chase.active ? chase.timeScale : 1;
  if (glLost) return;
  if (joined && myCar) {
    setStudio(false);
    updateLocal(dt * ts, now);
    spend('phys', performance.now() - t0);
    updateFoot(dt);
    chase.update(dt, phys);
    updateCamera(dt);
  } else {
    updateMenuCamera(dt);
  }
  updateRemotes(dt, now);
  if (traffic.flow && joined && myCar) updateTraffic(dt, now);
  else if (!track.free) {
    // поток на гоночной трассе: включён в комнате и идёт заезд
    const on = joined && raceTraffic && game === 'race' && !chase.active && startAt && (phase === 'countdown' || phase === 'race' || phase === 'results' && traffic.race);
    traffic.setRace(track, on ? startAt : null);
    if (traffic.race) traffic.updateRace(dt, now, camera.position);
  }
  smoke.update(dt * ts);
  sparks.update(dt * ts);
  debris.update(dt * ts);
  shards.update(dt * ts, track.free ? 1 - 0.75 * (free.night || 0) : 1);
  if (track.free) {
    const spot = joined && myCar ? here() : previewCar ? previewCar.group.position : world.startPos;
    freeMood(joined);
    rain.update(dt, camera.position, studioOn || !joined ? 0 : free.rain, joined ? phys.vx : 0, joined ? phys.vz : 0);
    world.clock = serverNow();
    world.eye = camera.position;
    leafCut.value = shopOpen ? 0 : walker.on ? camera.position.distanceTo(walker.pos) - 0.8 : camMode < 2 ? camera.position.distanceTo(phys.pos) - 1 : 0;
    world.update(dt, spot.x, spot.z, joined ? phys.vx : 0, joined ? phys.vz : 0);
  } else world.update(dt * ts);
  air.pts.visible = !!air.cfg && !track.free && !studioOn && !(joined && phys.proj && track.under(phys.proj.i)); // под землёй ни снега, ни листьев
  air.update(dt * ts, camera.position, !highQuality);
  fire.update(dt * ts);
  confetti.update(dt);
  if (joined) {
    blobList.length = 0;
    if (myCar) blobList.push({ x: seen.pos.x, y: phys.ride.air > 0 ? phys.ground ?? seen.pos.y : seen.pos.y, z: seen.pos.z, yaw: seen.yaw, pitch: seen.pitch, roll: seen.roll, lift: phys.ride.air > 0 ? seen.pos.y - (phys.ground ?? seen.pos.y) : 0, hubs: myCar.hubs });
    for (const r of remotes.values()) if (r.shown) { const g = r.car.group; blobList.push({ x: r.x, y: r.ground ?? g.position.y, z: r.z, yaw: r.yaw, pitch: g.rotation.x, roll: g.rotation.z, lift: Math.max(0, g.position.y - (r.ground ?? g.position.y)), hubs: r.car.hubs }); }
    const bot = chase.car && chase.car.group.visible ? chase.car.group.position : null;
    if (bot) blobList.push({ x: bot.x, y: bot.y, z: bot.z, yaw: chase.car.group.rotation.y });
  } else if (previewCar) blobList.length = 0, blobList.push({ x: previewCar.group.position.x, y: previewCar.group.position.y, z: previewCar.group.position.z, yaw: previewCar.group.rotation.y });
  if (joined) for (const c of traffic.shown) if (blobList.length < 22 && Math.hypot(c.x - camera.position.x, c.z - camera.position.z) < 55) blobList.push({ x: c.x, y: c.y, z: c.z, yaw: c.yaw, pitch: c.pitch || 0 });
  blobs.update(blobList, track.free ? free.night || 0 : 0);
  speedLines.update(dt, joined ? Math.abs(phys.fwd) : 0, phys.boosting);
  if (joined) {
    const cars = [];
    const label = (id, name) => (placeById.has(id) ? `${placeById.get(id)} ${name}` : name);
    for (const [id, r] of remotes) if (r.shown) cars.push({ x: r.x, z: r.z, color: r.color, name: label(id, r.name) });
    const bot = chase.mapDot();
    if (bot) cars.push(bot);
    if (myCar) cars.push({ x: here().x, z: here().z, color: myColor, me: true, yaw: walker.on ? walker.yaw : phys.yaw, name: label(myId, myName) });
    if (walker.on) cars.push({ x: phys.pos.x, z: phys.pos.z, color: myColor, name: '' });
    if (free.on) hud.freeMap(() => free.minimap($('minimap'), cars));
    else hud.drawMap(cars);
    if (free.view) free.drawMap();
  }
  eye.update(renderer, scene, dt, lightGoal());
  if (track.free && !studioOn) {
    const u = world.skyMesh.material.uniforms;
    clouds.render(renderer, camera, free.dark || 0, free.near?.type !== 'garage' && free.fog < 0.7);
    (u.uCl.value = clouds.out.value), (u.uClK.value = clouds.flag.value), u.uRes.value.copy(clouds.res.value);
  }
  const t1 = performance.now();
  gpuBegin(renderer);
  renderer.render(scene, camera);
  gpuEnd();
  spend('draw', performance.now() - t1);
  (drawn.calls = renderer.info.render.calls), (drawn.tris = renderer.info.render.triangles);
  diagFrame(t1);
  // на низкой графике (и когда «Авто» её включило) размытия нет
  const fast = Math.min(1, Math.max(0, (Math.abs(phys.fwd) - 34) / 28));
  if (blurOn && highQuality && joined) speedBlur.render(renderer, dt, chase.cine ? 0 : fast * 0.6 + (phys.boosting ? 0.4 : 0));
}
if (!loopOn) (loopOn = true), (window.__nrLoops = (window.__nrLoops || 0) + 1), frame();
window.__nrReady = true; // игра запустилась — загрузчик убирает и полосу, и окно ошибки
window.__boot?.ready();
if (safeGfx) hud.message(tr('Графика дар режими сабук кор мекунад'), 5000);

// ---------- аккаунт ----------
const SETS = ['side', 'sens', 'gas', 'mode', 'box', 'fps', 'blur']; // настройки, которые переезжают на другое устройство
const acct = new Account({
  coins: (n) => {
    setCoins(n);
    if (menuScreen === 'garage') renderStats();
    if (free.on) free.coinsText();
  },
  local: () => ({ coins, ups, best: free.save.best, found: free.save.found }),
  snapshot: () => ({ name: cleanName(nameInput.value) || undefined, car: myModel, look: myLook, tunes, settings: Object.fromEntries(SETS.map((k) => [k, localStorage.getItem('nr_' + k)]).filter((x) => x[1])) }),
  // keepLook — вид и настройки этого браузера новее, берём с сервера только деньги и достижения
  apply: (u, keepLook) => {
    if (!acct.ops.some((x) => x.u === u.id)) setCoins(u.coins);
    ups = u.ups;
    localStorage.setItem('nr_ups', JSON.stringify(ups));
    Object.assign(free.save, { best: u.best, found: u.found });
    localStorage.setItem('nr_free', JSON.stringify(free.save));
    setSpec(myModel);
    if (menuScreen === 'garage') renderStats();
    if (free.on) free.coinsText();
    if (keepLook || joined) return;
    const want = { nr_name: u.name, nr_model: CAR_MODELS[u.car] ? u.car : null, nr_look: u.look?.paint ? JSON.stringify(u.look) : null, nr_tune: Object.keys(u.tunes).length ? JSON.stringify(u.tunes) : null };
    for (const k of SETS) if (u.settings[k]) want['nr_' + k] = u.settings[k];
    const same = (a, b) => a === b || (a && b && /^\{/.test(a) && canon(JSON.parse(a)) === canon(JSON.parse(b)));
    let diff = false;
    for (const [k, v] of Object.entries(want)) if (v && !same(localStorage.getItem(k), v)) (diff = true), localStorage.setItem(k, v);
    // меню собрано из прежних значений: один раз открываем его заново с новыми
    if (diff && !sessionStorage.getItem('nr_applied') && !entering) {
      sessionStorage.setItem('nr_applied', '1');
      location.reload();
    }
  },
  changed: () => renderProfile(),
});
// одинаковые данные с другим порядком ключей и пустыми полями — это не изменение
function canon(o) {
  if (!o || typeof o !== 'object') return JSON.stringify(o);
  return '{' + Object.keys(o).sort().map((k) => [k, canon(o[k])]).filter((x) => x[1] !== '{}').map((x) => x.join(':')).join(',') + '}';
}
net.on('wallet', (m) => acct.wallet(m));
net.on('acc', async () => {
  await acct.load();
  if (acct.ticket) net.send({ type: 'acc', ticket: acct.ticket });
});
function renderProfile() {
  if (!globalThis.__nrAcctReady) return; // вызов из конструктора — acct ещё не создан
  $('profileBtn').hidden = !acct.on;
  if (!acct.on) return;
  const u = acct.user, L = levelOf(u?.xp || 0);
  $('profileSub').textContent = u ? tr`Уровень ${L.level}` : tr('Войти или играть гостем');
  $('pfWho').textContent = !u ? tr('Ты ещё не вошёл') : u.google ? tr`Аккаунт Google, ID ${u.number}` : tr`Гость, ID ${u.number}`;
  $('pfLevel').textContent = u ? tr`Уровень ${L.level}` : '';
  $('pfBar').style.width = `${Math.round(L.part * 100)}%`;
  $('pfCoins').textContent = u ? tr`${coins} монет` : '';
  $('pfStars').textContent = u ? tr`Звёзды: ${Object.values(free.save.best).reduce((s, b) => s + (b.n || 0), 0)}, осколки: ${free.save.found.length} из 40` : '';
  $('pfStats').hidden = !u;
  $('pfGuest').hidden = !!u;
  $('pfGo').hidden = !u?.place;
  $('pfOut').hidden = !u?.google;
  $('pfGoogleBox').hidden = !acct.google;
  $('pfHint').textContent = u?.stale ? tr('База сейчас не отвечает. Награды сохраняются здесь и отправятся позже.')
    : !u ? tr('Гость сохраняется только в этом браузере. С Google прогресс откроется на любом устройстве.')
    : u.google ? tr('Прогресс откроется на любом устройстве, где ты войдёшь.')
    : acct.google ? tr('Войди через Google, чтобы открыть этот прогресс на другом устройстве. Монеты и машины останутся.')
    : tr('Прогресс хранится на сервере и открывается в этом браузере.');
  $('pfGoogleText').textContent = u?.google ? tr('Сменить аккаунт') : tr('Войти через Google');
}
// кнопку рисует сам Google; его скрипт загружаем только на этом экране
let gsi = null;
async function googleButton() {
  if (!acct.google) return;
  if (!acct.nonce) await acct.load();
  $('pfErr').textContent = '';
  try {
    await (gsi ??= new Promise((ok, no) => {
      const s = document.createElement('script');
      s.src = 'https://accounts.google.com/gsi/client';
      s.async = true;
      s.onload = ok;
      s.onerror = () => (s.remove(), (gsi = null), no(new Error('gsi')));
      document.head.append(s);
    }));
    google.accounts.id.initialize({ client_id: acct.google, nonce: acct.nonce, auto_select: false, callback: async (r) => {
      $('pfErr').textContent = tr('Входим…');
      sessionStorage.removeItem('nr_applied');
      const how = await acct.signIn(r.credential);
      if (how === 'google') return void ($('pfErr').textContent = tr('Google не подтвердил вход. Попробуй ещё раз.'), acct.load().then(googleButton));
      if (how === 'net') return void ($('pfErr').textContent = tr('Нет связи с сервером. Попробуй ещё раз.'));
      $('pfErr').textContent = how === 'linked' ? tr('Готово: прогресс гостя привязан к Google') : tr('Готово: открыт твой аккаунт');
      renderProfile();
    } });
    $('pfGoogle').replaceChildren();
    google.accounts.id.renderButton($('pfGoogle'), { theme: 'filled_black', size: 'large', shape: 'pill', text: 'signin_with' });
  } catch {
    $('pfErr').textContent = tr('Вход Google не загрузился. Можно играть гостем.');
  }
}
globalThis.__nrAcctReady = true;
renderProfile();
$('profileBtn').onclick = () => {
  showScreen('profile');
  renderProfile();
  googleButton();
};
$('pfGuest').onclick = async () => {
  $('pfGuest').disabled = true;
  await acct.guest();
  $('pfGuest').disabled = false;
  $('pfErr').textContent = acct.user ? '' : tr('Нет связи с сервером. Попробуй ещё раз.');
  renderProfile();
};
$('pfGo').onclick = () => {
  showScreen('home');
  $(acct.user?.place?.map === 'bay' ? 'goBay' : 'goCity').click();
};
$('pfOut').onclick = async () => {
  $('pfErr').textContent = tr('Выходим…');
  if (!(await acct.signOut())) return void ($('pfErr').textContent = tr('Нет связи с сервером. Попробуй ещё раз.'));
  sessionStorage.removeItem('nr_applied');
  globalThis.google?.accounts?.id?.disableAutoSelect();
  // прогресс аккаунта остаётся на сервере; браузер возвращается к тому, что было в нём до входа
  const old = (() => { try { return JSON.parse(localStorage.getItem('nr_backup')); } catch { return null; } })();
  for (const k of ['nr_coins', 'nr_ups', 'nr_free', 'nr_tune', 'nr_backup', 'nr_dirty']) localStorage.removeItem(k);
  if (old) {
    localStorage.setItem('nr_coins', old.coins);
    localStorage.setItem('nr_ups', JSON.stringify(old.ups || {}));
    localStorage.setItem('nr_free', JSON.stringify({ best: old.best || {}, found: old.found || [] }));
  }
  location.reload();
};

// ---------- приложение: кэш и обновления ----------
// Регистрируем позже, чтобы установка кэша не отбирала сеть у первой загрузки. На своём компьютере кэш выключен (localStorage nr_sw=1 — включить).
if ('serviceWorker' in navigator && !window.__INLINE && (location.protocol === 'https:' || localStorage.getItem('nr_sw') === '1'))
  setTimeout(async () => {
    try {
      const reg = await navigator.serviceWorker.register('/sw.js'), had = !!navigator.serviceWorker.controller, offer = () => had && reg.waiting && ($('updBtn').hidden = false);
      offer();
      reg.addEventListener('updatefound', () => reg.installing?.addEventListener('statechange', offer));
      let once = false;
      $('updBtn').onclick = () => {
        navigator.serviceWorker.addEventListener('controllerchange', () => once || ((once = true), location.reload()));
        reg.waiting?.postMessage('update');
      };
    } catch {}
  }, localStorage.getItem('nr_sw') === '1' ? 200 : 9000);
