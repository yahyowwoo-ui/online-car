import * as THREE from 'three';
import { Track, WALL, MAPS, cleanMap } from './track.js';
import { World } from './world.js';
import { City, makeEnv } from './city.js';
import { PowerFx, Trails, ICONS } from './powerfx.js';
import { POWERS, SLOTS } from './powers.js';
import {
  createCar, animateCar, setCarDetail, makeLabel, disposeCar, CarPhysics, MAX_SPEED, CAR_MODELS, loadCarModels,
  PAINTS, POLICE_MODELS, CAR_SPECS, DEFAULT_MODEL, DEFAULT_PAINT, paintHex,
} from './car.js';
import { cleanPlate, randomPlate, cleanFlag, drawPlate, REGIONS } from './plates.js';
import { Net } from './net.js';
import { Hud, fmtTime } from './hud.js';
import { EngineAudio } from './audio.js';
import { Smoke, SkidMarks, Sparks, SpeedLines, SpeedBlur } from './effects.js';
import { Chase } from './chase.js';

const $ = (id) => document.getElementById(id);

// ================= Графика =================
const canvas = $('game');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, stencil: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.NoToneMapping; // чистые насыщенные цвета палитры
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xa9dcf8, 260, 1500); // лёгкая дневная дымка
const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.3, 3200);

// одно солнце + мягкий свет неба; живые тени отбрасывают только машины рядом с игроком
const sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(48), THREE.MathUtils.degToRad(215));
const hemi = new THREE.HemisphereLight(0xdcecff, 0xb0ab94, 1.8);
scene.add(hemi);
// в городе — один живой свет: ближайший фонарь, он «пробегает» по кузову
const lampLight = new THREE.PointLight(0xffb45a, 0, 30, 1.2);
scene.add(lampLight);
const sun = new THREE.DirectionalLight(0xfff0d2, 2.8);
sun.castShadow = true;
const SHADOW_R = 34, SHADOW_PX = 1024;
sun.shadow.mapSize.set(SHADOW_PX, SHADOW_PX);
Object.assign(sun.shadow.camera, { left: -SHADOW_R, right: SHADOW_R, top: SHADOW_R, bottom: -SHADOW_R, near: 1, far: 260 });
sun.shadow.bias = -0.0006;
sun.shadow.normalBias = 0.04;
scene.add(sun, sun.target);

// Графика одинаковая на ПК, Android и iPhone: те же эффекты, тени, свечение и дождь.
// Если устройство не тянет, снижается только чёткость (разрешение), а не эффекты — картинка та же.
let quality = ['low', 'high'].includes(localStorage.getItem('nr_gfx')) ? localStorage.getItem('nr_gfx') : 'auto';
let autoLow = false; // «Авто» само выключило тени и часть дыма: устройство не тянет
let highQuality = quality !== 'low';
let dynScale = 1;
function applyQuality() {
  highQuality = quality !== 'low' && !(quality === 'auto' && autoLow);
  if (smoke) smoke.every = highQuality ? 2 : 5;
  sun.castShadow = highQuality;
  const pr = (quality === 'low' ? 1 : Math.min(devicePixelRatio, 1.5)) * dynScale;
  renderer.setPixelRatio(pr);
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
// выбранная карта запоминается; в чужой комнате карту задаёт тот, кто её создал
let selMap = localStorage.getItem('nr_map') ? cleanMap(localStorage.getItem('nr_map')) : 'city';
const track = new Track(selMap);
const worlds = {};
let world = null, mapId = '';
const hud = new Hud();
const smoke = new Smoke(scene);
const skids = new SkidMarks(scene);
const sparks = new Sparks(scene);
const powerFx = new PowerFx(track, scene, sparks);
const trails = new Trails(scene);
scene.add(camera); // полоски скорости привязаны к камере
const speedLines = new SpeedLines(camera);
const speedBlur = new SpeedBlur();
// выключено в системе «меньше движения» — по умолчанию без размытия; выбор в настройках важнее
let blurOn = (localStorage.getItem('nr_blur') || (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'off' : 'on')) === 'on';
let driftPts = 0, driftIdle = 0, crashCd = 0, wasBoosting = false;
let skidDist = 0, smokeAcc = 0, sparkAcc = 0;

// ---- карта: трасса, мир, свет, небо, отражения ----
const LOOK = {
  city: { fog: [0x141a38, 70, 620], hemi: [0x7f96d8, 0x2a2233, 1.5], sun: [0x9fb6ff, 1.1], smoke: 0.1, bloom: 0.85 },
  day: { fog: [0xa9dcf8, 260, 1500], hemi: [0xdcecff, 0xb0ab94, 1.8], sun: [0xfff0d2, 2.8], smoke: 0.34, bloom: 0 },
};
function setMap(id) {
  if (id === mapId) return;
  mapId = id;
  if (track.map !== id) track.load(id);
  if (!worlds[id]) {
    const g = new THREE.Group();
    worlds[id] = { group: g, env: makeEnv(renderer, id === 'city'), world: id === 'city' ? new City(track, g) : new World(track, g, sunDir) };
    scene.add(g);
  }
  for (const k in worlds) worlds[k].group.visible = k === id;
  world = worlds[id].world;
  scene.environment = worlds[id].env;
  const L = LOOK[id];
  scene.fog.color.set(L.fog[0]);
  scene.fog.near = L.fog[1];
  scene.fog.far = L.fog[2];
  hemi.color.set(L.hemi[0]);
  hemi.groundColor.set(L.hemi[1]);
  hemi.intensity = L.hemi[2];
  sun.color.set(L.sun[0]);
  sun.intensity = L.sun[1];
  smoke.mesh.material.emissiveIntensity = L.smoke;
  lampLight.intensity = 0;
  hud.initMap(track);
  powerFx.load();
  powerFx.group.visible = false;
  ghostBest = null;
  ghostRec = [];
  document.body.dataset.map = id;
}

// ---- призрак лучшего круга ----
let ghostRec = [], ghostBest = null, ghostCar = null, ghostAcc = 0;
function makeGhost() {
  if (ghostCar) scene.remove(ghostCar.group);
  ghostCar = createCar('#ffffff', myModel, { plate: myLook.plate, flag: 'none' });
  ghostCar.group.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = false;
    o.material = o.material.clone();
    o.material.transparent = true;
    o.material.opacity = 0.3;
    o.material.depthWrite = false;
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
    hud.message(`Лучший круг ${fmtTime(lapMs)} — теперь с тобой едет призрак`, 2500);
  }
  ghostRec = [];
}
setMap(selMap);
// вывески перерисовываем, когда загрузится шрифт
document.fonts.load('800 20px NR', 'Дa').then(() => Object.values(worlds).forEach((w) => w.world.redraw && w.world.redraw()), () => {});
const engine = new EngineAudio();
const net = new Net();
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
// один в комнате в режиме погони — играем с ботом; пришёл друг — бот уходит, ждём «Готов»
function syncSolo() {
  if (!joined || chaseMode === 'race' || racing || phase !== 'lobby') return;
  const alone = lobbyPlayers.length <= 1;
  if (alone && !chase.active) startChase();
  else if (!alone && chase.active && !chase.online) {
    chase.stop();
    hud.center('');
    hud.message('Друг в комнате! Нажмите оба «Готов» — начнётся погоня друг с другом', 6000);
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
  const fug = ['phantom', 'gepard', 'buran', 'molniya', 'shahin'].filter((m) => m !== myModel);
  chase.start(chaseMode, phys, chaseMode === 'runner' ? 'police' : fug[Math.floor(Math.random() * fug.length)]);
}

// комната: друзья с одинаковой ссылкой ?room=КОД попадают вместе
const cleanRoom = (v) => String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
let room = cleanRoom(new URLSearchParams(location.search).get('room'));
if (room.length < 3) room = 'MAIN';
// пришли по ссылке друга — главная кнопка сразу ведёт в его комнату
const viaLink = room !== 'MAIN';
const newRoom = () => Math.random().toString(36).slice(2, 7).toUpperCase().replace(/[^A-Z0-9]/g, 'X').padEnd(5, '7');

// ссылка-приглашение: на этом компьютере подставляем адрес в локальной сети
// постоянный адрес игры в интернете (Render)
const ONLINE_SITE = 'https://online-car.onrender.com';
async function inviteLink() {
  let origin = location.origin;
  // сервер запущен через туннель (npm run online) — даём интернет-адрес; иначе с localhost — адрес в Wi-Fi сети
  if (/^(localhost|127\.0\.0\.1|\[::1\]|(\d+\.){3}\d+)$/.test(location.hostname)) {
    try {
      const r = await (await fetch('/api/lan')).json();
      if (r.public) origin = r.public;
      else if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) && r.ips && r.ips.length)
        origin = `${location.protocol}//${r.ips[0]}:${location.port || r.port}`;
    } catch {}
  }
  return `${origin}/?room=${room}`;
}
applyQuality();

// ================= Состояние =================
let joined = false, myId = null, timeOffset = 0, laps = 3, phase = 'lobby';
let myName = '', myColor = '#e3262e';
let racing = false, startAt = 0, lap = 0, lastIdx = 0, halfway = false, finished = false;
let myPlace = 0, lapStart = 0, bestLap = Infinity, finishTime = 0, myProg = 0, ready = false;
let lobbyPlayers = [];
let timerAt = 0, stuckT = 0, camMode = 0, camYaw = 0, shake = 0, wrongWayT = 0, sendAcc = 0, boardAcc = 0, lastCountdown = '';
const remotes = new Map();
const phys = new CarPhysics();
let myCar = null;
const serverNow = () => Date.now() + timeOffset;

// ================= Управление =================
const keys = {};
addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT') return;
  keys[e.code] = true;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  if (e.repeat || !joined) return;
  if (e.code === 'Enter' && chase.active && !chase.online && chase.state === 'done') chase.restart();
  if (e.code === 'Escape') openSettings($('settings').classList.contains('hidden')); // выход — кнопкой, чтобы не потерять гонку случайно
  if (e.code === 'KeyE') usePower();
  if (e.code === 'KeyR') respawn();
  if (e.code === 'KeyC') camMode ^= 1;
  if (e.code === 'KeyF') toggleFullscreen();
  if (e.code === 'KeyM') hud.message(engine.toggleMute() ? 'Звук выключен' : 'Звук включён', 1500);
  if (e.code === 'KeyQ') {
    setQuality(quality === 'low' ? 'high' : 'low');
    hud.message(quality !== 'low' ? 'Графика: высокая' : 'Графика: низкая (быстрее)', 1500);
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
let autoGo = false;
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
  for (const b of document.querySelectorAll('#touch b')) {
    const k = b.dataset.k;
    // каждая кнопка помнит свои пальцы: отпустили все — клавиша отпущена
    const fingers = new Set();
    const on = (e) => {
      e.preventDefault();
      fingers.add(e.pointerId);
      keys[k] = true;
      b.classList.add('on');
      if (k === 'KeyE' && joined) usePower();
      if (k === 'KeyR' && joined) respawn();
      if (k === 'KeyC' && joined) camMode ^= 1;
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
  ? 'Игра открыта во весь экран.'
  : canFs
    ? (isPhone ? '' : 'Клавиша F — во весь экран и обратно.')
    : 'На iPhone: «Поделиться» → «На экран Домой». Запускай игру с этой иконки — она откроется во весь экран, как приложение.';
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
  $('sensRow').classList.toggle('hidden', settings.ctl !== 'wheel');
  $('sens').value = settings.sens;
  $('sensVal').textContent = '×' + settings.sens.toFixed(1);
  for (const b of $('blurSeg').children) b.classList.toggle('on', (b.dataset.v === 'on') === blurOn);
  for (const b of $('gfxSeg').children) b.classList.toggle('on', b.dataset.v === quality);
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
$('sens').oninput = (e) => {
  settings.sens = Number(e.target.value);
  localStorage.setItem('nr_sens', String(settings.sens));
  applyControls();
};
function setQuality(v) {
  quality = v;
  autoLow = false;
  localStorage.setItem('nr_gfx', v);
  applyQuality();
  applyControls();
}
$('blurSeg').onclick = (e) => {
  const v = e.target.dataset && e.target.dataset.v;
  if (!v) return;
  e.target.blur();
  blurOn = v === 'on';
  localStorage.setItem('nr_blur', v);
  applyControls();
};
$('gfxSeg').onclick = (e) => {
  const v = e.target.dataset && e.target.dataset.v;
  if (!v) return;
  e.target.blur();
  setQuality(v);
};
$('sndSeg').onclick = (e) => {
  const v = e.target.dataset && e.target.dataset.v;
  if (!v) return;
  e.target.blur();
  if ((v === 'off') !== !!engine.muted) engine.toggleMute();
  applyControls();
};
applyControls();

// Возврат на трассу: не во время отсчёта, и не в чужую машину (ищем свободное место назад по трассе)
function respawn() {
  if (racing && serverNow() < startAt) return;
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

// --- экраны: главный → друзья / гараж ---
let menuScreen = 'home';
function showScreen(n) {
  menuScreen = n;
  for (const s of document.querySelectorAll('#menu .screen')) s.hidden = s.dataset.screen !== n;
  $('mapPick').classList.toggle('hidden', n !== 'home' || viaLink);
  if (n === 'friends') {
    if (isQuick(room)) room = newRoom();
    $('codeInput').value = room;
  }
  if (previewCar) showPreview();
}
for (const b of document.querySelectorAll('#menu .back')) b.onclick = () => showScreen('home');
$('friendsBtn').onclick = () => showScreen('friends');
$('garageBtn').onclick = () => showScreen('garage');
if (net.offline) $('friendsBtn').classList.add('hidden');
if (viaLink) $('playTxt').textContent = 'К друзьям';
// ник необязателен: если не введён, придумываем сами
const DEFAULT_NICK = 'Гонщик ' + (10 + Math.floor(Math.random() * 90));
nameInput.placeholder = DEFAULT_NICK;
nameInput.addEventListener('input', () => localStorage.setItem('nr_name', cleanName(nameInput.value)));
nameInput.addEventListener('keydown', (e) => e.key === 'Enter' && nameInput.blur());
$('codeInput').addEventListener('input', () => {
  $('codeInput').value = room = cleanRoom($('codeInput').value);
  $('friendsGo').disabled = room.length < 3;
});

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
    if (previewCar && previewCar.setPaint) previewCar.setPaint(id);
    updatePaintName();
  };
  paintsEl.append(b);
}
function updatePaintName() {
  const police = POLICE_MODELS.includes(previewModel());
  for (const b of paintsEl.children) b.disabled = police;
  $('paintName').textContent = police ? '— полицейская раскраска' : PAINTS[myLook.paint].name;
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
  $('plText').value = $('plText').value.toUpperCase().replace(/[^A-Z0-9А-ЯЁ -]/g, '').slice(0, 9);
  myLook.plate = cleanPlate(
    style === 'tj' ? { style, num: $('plNum').value, ser: $('plSer').value, reg: $('plReg').value } : { style, text: $('plText').value }
  );
  saveLook();
  drawPlate(plateCanvas, myLook.plate);
  if (previewCar && previewCar.setPlate) previewCar.setPlate(myLook.plate);
}
for (const id of ['plNum', 'plSer', 'plText']) $(id).addEventListener('input', readPlate);
$('plReg').onchange = readPlate;
$('plateStyle').onclick = (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.v === myLook.plate.style) return;
  myLook.plate = b.dataset.v === 'tj' ? randomPlate() : { style: 'custom', text: cleanName(nameInput.value).toUpperCase().replace(/[^A-Z0-9А-ЯЁ -]/g, '').slice(0, 9) || 'NITRO' };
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
let friendMode = ['race', 'runner', 'cop'].includes(localStorage.getItem('nr_mode')) ? localStorage.getItem('nr_mode') : 'race';
// в роли полиции — выбранная полицейская машина, иначе перехватчик
const previewModel = () => (menuScreen === 'friends' && friendMode === 'cop' ? 'police' : myModel);
function updateModeHint() {
  for (const b of $('modeSeg').children) b.classList.toggle('on', b.dataset.v === friendMode);
  $('modeHint').textContent = {
    race: '3 круга. Старт, когда все нажмут «Готов».',
    runner: 'Продержись 2,5 минуты. Если друга нет — за тобой едет бот.',
    cop: 'Держись рядом с беглецом. Если друга нет — убегает бот.',
  }[friendMode];
}

let previewCar = null;
function showPreview() {
  if (previewCar) {
    scene.remove(previewCar.group);
    disposeCar(previewCar.group, previewCar);
  }
  previewCar = createCar(myColor, previewModel(), myLook);
  const g = track.gridPose(0);
  previewCar.group.position.copy(g.pos);
  previewCar.group.rotation.y = g.yaw;
  scene.add(previewCar.group);
  $('carName').textContent = CAR_MODELS[myModel];
  $('carSpec').textContent = CAR_SPECS[myModel] || '';
  updatePaintName();
  updateModeHint();
}
const stepCar = (d) => {
  myModel = MODEL_IDS[(MODEL_IDS.indexOf(myModel) + d + MODEL_IDS.length) % MODEL_IDS.length];
  localStorage.setItem('nr_model', myModel);
  showPreview();
};
$('carPrev').onclick = () => stepCar(-1);
$('carNext').onclick = () => stepCar(1);
$('modeSeg').onclick = (e) => {
  const v = e.target.dataset.v;
  if (!v) return;
  friendMode = v;
  localStorage.setItem('nr_mode', v);
  showPreview();
};
$('copyBtn').onclick = async () => {
  const link = await inviteLink();
  const t = $('copyBtn').querySelector('span');
  try {
    await navigator.clipboard.writeText(link);
    t.textContent = 'Скопирована';
  } catch {
    prompt('Скопируй ссылку:', link);
  }
  setTimeout(() => (t.textContent = 'Ссылка'), 2500);
};
const menuBusy = (on) => { for (const id of ['playBtn', 'friendsGo']) $(id).disabled = on; };
menuBusy(true);
$('menuErr').textContent = 'Загрузка 0%';
loadCarModels((p) => ($('menuErr').textContent = `Загрузка ${Math.round(p * 100)}%`)).then(() => {
  menuBusy(false);
  $('menuErr').textContent = '';
  showPreview();
  returnAfterReload();
}, () => {
  $('menuErr').textContent = 'Машины не загрузились. Проверь интернет и обнови страницу.';
});
showScreen('home');

// --- осмотр машины в гараже: перетаскивание и приближение ---
const garageView = { yaw: 0.7, pitch: 0.16, dist: 6.2, idle: 99, drag: null };
canvas.addEventListener('pointerdown', (e) => {
  if (joined) return;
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
const endDrag = () => (garageView.drag = null);
canvas.addEventListener('pointerup', endDrag);
canvas.addEventListener('pointercancel', endDrag);
canvas.addEventListener(
  'wheel',
  (e) => {
    if (joined) return;
    e.preventDefault();
    garageView.dist = Math.max(4.2, Math.min(13, garageView.dist * (1 + Math.sign(e.deltaY) * 0.1)));
    garageView.idle = 0;
  },
  { passive: false }
);

// быстрая игра — общая комната, «Готов» нажимается сам; к друзьям — комната из ссылки или кода
let autoReady = false;
async function enter(code, mode, quick) {
  menuBusy(true);
  room = code;
  chaseMode = mode;
  autoReady = quick;
  if (mode === 'cop') myModel = 'police';
  myName = cleanName(nameInput.value) || DEFAULT_NICK;
  localStorage.setItem('nr_color', myColor);
  saveLook();
  engine.start();
  // полный экран не должен задерживать старт: некоторые браузеры на запрос не отвечают
  if (isPhone && !isFs()) await Promise.race([toggleFullscreen(true), new Promise((r) => setTimeout(r, 800))]);
  const t0 = Date.now();
  const tick = setInterval(() => {
    const s = Math.round((Date.now() - t0) / 1000);
    $('menuErr').textContent = s < 4 ? 'Подключение…' : `Сервер просыпается: ${s} с (бывает до минуты)`;
  }, 250);
  try {
    await net.connect();
  } catch {
    $('menuErr').textContent = 'Нет связи с сервером. Проверь интернет и нажми ещё раз.';
    menuBusy(false);
    return;
  } finally {
    clearInterval(tick);
  }
  history.replaceState(null, '', isQuick(room) ? location.pathname : `?room=${room}`);
  net.send({ type: 'join', name: myName, color: myColor, model: myModel, look: myLook, room, role: chaseMode, map: selMap });
}
$('playBtn').onclick = () => (viaLink ? enter(room, friendMode, false) : enter(selMap === 'city' ? 'MAIN' : 'DAY', 'race', true));
function pickMap(id) {
  selMap = id;
  localStorage.setItem('nr_map', id);
  setMap(id);
  if (previewCar) showPreview();
  for (const b of document.querySelectorAll('[data-map-id]')) b.classList.toggle('on', b.dataset.mapId === id);
}
for (const b of document.querySelectorAll('[data-map-id]')) b.onclick = () => pickMap(b.dataset.mapId);
for (const b of document.querySelectorAll('[data-map-id]')) b.classList.toggle('on', b.dataset.mapId === selMap);
if (viaLink) $('mapPick').classList.add('hidden');
$('friendsGo').onclick = () => enter(room, friendMode, false);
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
  net.send({ type: 'ready', value: !ready });
  e.currentTarget.blur();
};

// ================= Сеть =================
const isQuick = (code) => /^(MAIN|DAY)\d*$/.test(code); // общие комнаты быстрой игры
let token = '', lostAt = 0, lapDirty = false;
let keepSolo = false;
const soloChase = () => chase.active && !chase.online;
net.on('welcome', (m) => {
  if (m.map) setMap(cleanMap(m.map));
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
  if (myCar) {
    scene.remove(myCar.group);
    disposeCar(myCar.group, myCar);
  }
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
  myCar = createCar(myColor, myModel, myLook);
  scene.add(myCar.group);
  const g = track.gridPose(Math.floor(Math.random() * 8));
  phys.reset(g.pos, g.yaw);
  lastIdx = g.i;
  camYaw = g.yaw;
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
setInterval(() => joined && !net.offline && net.open && Date.now() - net.heard > 6000 && net.drop(), 1000);
net.on('pong', (m) => {
  const now = Date.now();
  const rtt = now - m.c;
  if (rtt < 0 || rtt > 5000) return;
  const off = m.s + rtt / 2 - now;
  // точнее те замеры, где задержка меньше; плавно подстраиваемся
  if (rtt <= bestRtt * 1.5) timeOffset += (off - timeOffset) * 0.3;
  bestRtt = Math.min(bestRtt * 1.05, rtt);
});

let goAt = 0;
net.on('lobby', (m) => {
  if (m.map) setMap(cleanMap(m.map));
  const prev = phase;
  phase = m.phase;
  laps = m.laps;
  startAt = m.startAt;
  if (m.game) game = m.game;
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
  syncSolo();
  renderLobby();
  tryAutoReady();
});

net.on('countdown', (m) => {
  startAt = m.startAt;
  phase = 'countdown';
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
  resetPowers(!!m.powers);
  lapDirty = false;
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
    s.t = m.t;
    r.seen = m.t;
    r.prog = s.prog;
    r.m = s.m || 0;
    // у игрока с плохим интернетом новые данные приходят пачками: сервер повторяет старое место.
    // Повторы не берём, а промежуток между настоящими обновлениями запоминаем — под него подстроится задержка показа.
    const prev = r.buf[r.buf.length - 1];
    if (prev && prev.p[0] === s.p[0] && prev.p[2] === s.p[2] && prev.r === s.r && m.t - prev.t < 1500) continue;
    if (prev) {
      const gap = Math.min(700, m.t - prev.t);
      r.late = r.late === undefined || gap > r.late ? gap : r.late + (gap - r.late) * 0.03;
    }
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
    hud.message(`${r ? r.name : 'Беглец'} задержан!`, 3000);
  }
});
net.on('chaseEnd', (m) => {
  // кто победил: полиция (всех поймали) или беглецы, которых не поймали
  const ids = Object.keys(onlineRoles).map(Number);
  const winners = m.result === 'caught' ? ids.filter((id) => onlineRoles[id] === 'cop') : ids.filter((id) => onlineRoles[id] === 'runner' && !caughtIds.has(id));
  const names = winners.map(nameOf).join(', ');
  const winText = m.result === 'caught' ? `Полиция побеждает: ${names}` : `${names} ${winners.length > 1 ? 'побеждают — ушли от погони!' : 'побеждает — ушёл от погони!'}`;
  if (chase.online) {
    if (chase.role === 'cop') chase.endOnline(m.result === 'caught' ? 'arrested' : 'lost');
    else chase.endOnline(m.result === 'escaped' ? 'escaped' : 'caught');
  }
  // итоги погони — после замедленного повтора, чтобы не закрывать его
  setTimeout(() => {
    if (phase !== 'results') return;
    $('resTitle').textContent = 'Итоги погони';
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
        c.textContent = onlineRoles[id] === 'cop' ? 'полиция' : caughtIds.has(id) ? 'пойман' : 'ушёл';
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
  return p ? p.name : 'Игрок';
}

// сервер не засчитал финиш: продолжаем с того круга, который насчитал он
net.on('noFinish', (m) => {
  if (!racing || game !== 'race') return;
  finished = false;
  lap = m.prog >= track.N ? Math.min(laps, Math.floor(m.prog / track.N)) : 0;
  halfway = (((m.prog % track.N) + track.N) % track.N) > track.N * 0.4;
  lapDirty = true;
  hud.center(`КРУГ ${Math.max(1, lap)} ИЗ ${laps}`, 2000, 'small');
});

net.on('finished', (m) => {
  if (m.id === myId) {
    if (!finished) finishTime = m.time;
    finished = true;
    myPlace = m.place;
    hud.center(m.place === 1 ? 'ПОБЕДА!' : `ФИНИШ! ${m.place} МЕСТО`, 5000, 'small');
  } else {
    const r = remotes.get(m.id);
    if (r) {
      r.finished = true;
      r.place = m.place;
    }
    if (m.place === 1) hud.center(`${nameOf(m.id).toUpperCase()} ПОБЕЖДАЕТ!`, 3500, 'small');
    hud.message(`${nameOf(m.id)} финишировал ${m.place}-м — ${fmtTime(m.time)}`);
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
      c.textContent = p.place ? fmtTime(p.time) : 'не финишировал';
      tr.append(a, b, c);
      return tr;
    })
  );
  const win = m.list.find((p) => p.place === 1);
  const me = m.list.find((p) => p.id === myId);
  $('resTitle').textContent = 'Финиш';
  $('resMe').classList.toggle('hidden', !me);
  $('resPos').textContent = (me && me.place) || '—';
  $('resTime').textContent = me && me.place ? fmtTime(me.time) : '—';
  $('resBest').textContent = fmtTime(bestLap);
  $('againBtn').disabled = false;
  hud.hintsDone();
  $('resWinner').textContent = win ? `${win.name} побеждает!` : 'Никто не доехал до финиша';
  $('results').classList.remove('hidden');
  hud.center('');
});

net.on('left', (m) => removeRemote(m.id));
net.on('full', () => {
  $('menuErr').textContent = 'В комнате уже 12 игроков. Создай свою: «Играть с друзьями».';
  menuBusy(false);
});

$('inviteBtn').onclick = async (e) => {
  e.currentTarget.blur();
  const link = await inviteLink();
  let copied = false;
  try {
    await navigator.clipboard.writeText(link);
    copied = true;
  } catch {}
  const local = /^(\d+\.){3}\d+$/.test(new URL(link).hostname);
  hud.message(
    (copied ? 'Ссылка скопирована: ' : 'Ссылка: ') + link + (local ? ' — работает только в той же Wi-Fi сети. Для игры через интернет открой ' + ONLINE_SITE : ''),
    9000
  );
};
if (net.offline) $('inviteBtn').classList.add('hidden');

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
  if (!joined || !token) return leaveGame();
  if (!lostAt) {
    lostAt = Date.now();
    const show = () => {
      $('rejoin').classList.toggle('hidden', soloChase());
      const left = Math.max(0, Math.ceil((lostAt + REJOIN_MS - Date.now()) / 1000));
      $('rejoinTxt').textContent = `Возвращаем ${racing ? 'в гонку' : 'в игру'}: ${left} с`;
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
  hud.message('Связь вернулась', 1500);
});
// Обновили страницу во время заезда: ключ возврата живёт в этой вкладке 15 секунд
setInterval(() => {
  if (leaving || !joined) return;
  if (racing && !finished && token) sessionStorage.setItem('nr_back', JSON.stringify({ token, room, name: myName, model: myModel, color: myColor, mode: chaseMode, t: Date.now() }));
  else sessionStorage.removeItem('nr_back');
}, 1000);
async function returnAfterReload() {
  let b = null;
  try {
    b = JSON.parse(sessionStorage.getItem('nr_back'));
  } catch {}
  if (!b || !b.token || Date.now() - b.t > REJOIN_MS) return;
  menuBusy(true);
  $('menuErr').textContent = 'Возвращаем в гонку…';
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
  net.send({ type: 'join', name: myName, color: myColor, model: myModel, look: myLook, room, role: chaseMode, map: mapId });
});
net.on('away', (m) => {
  if (m.id !== myId) hud.message(m.on ? `${nameOf(m.id)}: пропала связь, едет бот` : `${nameOf(m.id)} снова в игре`, 2500);
});

function leaveGame() {
  endRejoin();
  joined = false;
  document.body.classList.remove('ingame');
  engine.silence();
  hud.show(false);
  $('lobbyPanel').classList.add('hidden');
  $('results').classList.add('hidden');
  resetPowers(false);
  for (const id of [...remotes.keys()]) removeRemote(id);
  if (myCar) {
    scene.remove(myCar.group);
    myCar = null;
  }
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
  const ids = new Set();
  for (const p of list) {
    if (p.id === myId) continue;
    ids.add(p.id);
    let r = remotes.get(p.id);
    if (!r) {
      const car = createCar(p.color, p.model, p.look || {});
      car.group.add(makeLabel(p.name, p.color));
      car.group.visible = false;
      scene.add(car.group);
      r = { car, buf: [], hint: -1, name: p.name, color: p.color, prog: -1e9, x: 0, z: 0, yaw: 0, shown: false };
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
  remotes.delete(id);
}

function renderLobby() {
  const list = $('lobbyList');
  list.replaceChildren(
    ...lobbyPlayers.map((p) => {
      const li = document.createElement('li');
      if (p.id === myId) li.className = 'me';
      const dot = document.createElement('span');
      dot.className = 'dot';
      dot.style.background = p.color;
      const name = document.createElement('span');
      name.className = 'lname';
      name.textContent = p.name + (p.id === myId ? ' (ты)' : '');
      const st = document.createElement('span');
      st.className = 'st';
      const roleTxt = { cop: 'полиция', runner: 'убегает' };
      if (phase === 'lobby') {
        st.textContent = (p.ready ? 'готов' : 'ждёт') + (game === 'chase' ? ` · ${roleTxt[p.role] || 'любая роль'}` : '');
        if (p.ready) st.classList.add('ok');
      } else if (!p.racing) st.textContent = 'зритель';
      else st.textContent = game === 'chase' ? roleTxt[onlineRoles[p.id]] || 'в погоне' : 'в гонке';
      li.append(dot, name, st);
      return li;
    })
  );
  const me = lobbyPlayers.find((p) => p.id === myId);
  ready = !!(me && me.ready);
  const btn = $('readyBtn');
  btn.textContent = ready ? 'Отменить' : 'Готов';
  $('lobbyTitle').textContent = isQuick(room) ? 'Общая комната' : `Комната ${room}`;
  btn.classList.toggle('on', ready);
  btn.disabled = phase !== 'lobby';
  lobbyHint();
  const soloBot = chase.active && !chase.online;
  const lobbyOpen = joined && !racing && phase !== 'results' && !soloBot;
  $('lobbyPanel').classList.toggle('hidden', !lobbyOpen);
  document.body.classList.toggle('lobbyOpen', lobbyOpen);
}

function lobbyHint() {
  const s = Math.ceil((goAt - serverNow()) / 1000);
  $('lobbyHint').textContent =
    phase !== 'lobby' ? 'Идёт заезд. Следующий — сразу после него, пока можно кататься.'
      : goAt && s > 0 ? `Старт через ${s} с`
        : 'Старт, когда все нажмут «Готов». Пока можно кататься.';
}
setInterval(() => goAt && phase === 'lobby' && lobbyHint(), 250);

// ================= Игровой цикл =================
const NO_INPUT = { handbrake: true };
const PHYS_DT = 1 / 120;
let physAcc = 0;
const tmpV = new THREE.Vector3();

function updateLocal(dt, now) {
  const locked = (racing && now < startAt) || chase.lockPlayer || performance.now() < stunTill;
  const inp = locked ? NO_INPUT : { ...readInput(), draft: computeDraft() };
  // фиксированный шаг физики: скорость машины не зависит от FPS
  physAcc += dt;
  let steps = 0, hitMax = 0, scrape = null;
  while (physAcc >= PHYS_DT && steps < 30) {
    phys.update(PHYS_DT, inp, track);
    hitMax = Math.max(hitMax, phys.wallHit);
    scrape = phys.scrape || scrape;
    physAcc -= PHYS_DT;
    steps++;
  }
  if (steps === 30) physAcc = 0;
  phys.wallHit = hitMax; // удары между шагами не теряются
  phys.scrape = scrape;
  if (!phys.proj) phys.proj = track.project(phys.pos.x, phys.pos.z);
  collideRemotes();

  // визуал машины
  const g = myCar.group;
  g.position.copy(phys.pos);
  g.rotation.set(phys.pitch, phys.yaw, 0, 'YXZ');
  // крен, клевок и приседание считает подвеска в animateCar (car.js → SUSPENSION)
  animateCar(myCar, dt, phys.fwd, phys.steer * 0.45, phys.boosting, phys.braking || locked);

  wobble(myCar, hitAt);
  if (wreckTill && performance.now() > wreckTill) {
    wreckTill = 0;
    respawn();
  }

  // дым и пыль
  const hx = Math.sin(phys.yaw), hz = Math.cos(phys.yaw), rx = Math.cos(phys.yaw), rz = -Math.sin(phys.yaw);
  const skidding = phys.drifting || (inp.handbrake && Math.abs(phys.fwd) > 8);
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
        smoke.emit(wx, phys.pos.y, wz, phys.vx, phys.vz, phys.onRoad || world.paved(phys.proj.i) ? 0xffffff : 0xe0c88a);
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
  if (phys.boosting && !wasBoosting) engine.burst(1, 'nitro');
  wasBoosting = phys.boosting;
  updateGhost(dt, now);
  if (phys.scrape && Math.abs(phys.fwd) > 5) {
    sparkAcc += dt * 50;
    const n = Math.floor(sparkAcc);
    sparkAcc -= n;
    if (n) sparks.emit(phys.scrape.x, phys.scrape.y, phys.scrape.z, phys.vx, phys.vz, n);
  } else sparkAcc = 0;
  // тряска на поребриках
  myCar.body.position.y = phys.onCurb && Math.abs(phys.fwd) > 5 ? (Math.random() - 0.5) * 0.06 : 0;

  // очки дрифта: в конце заноса дают нитро
  if (phys.drifting && phys.onRoad) {
    driftPts += Math.abs(phys.lat) * Math.abs(phys.fwd) * dt * 0.5;
    driftIdle = 0;
  } else if (driftPts > 0) {
    driftIdle += dt;
    if (phys.wallHit > 3) {
      driftPts = 0;
      hud.message('Дрифт сорван ударом', 1200);
    } else if (driftIdle > 0.7) {
      if (driftPts > 50) {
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
          hud.center('ФИНИШ!', 2500, 'small');
        } else if (lap === laps) hud.center('ПОСЛЕДНИЙ КРУГ', 2000, 'small');
        else if (lap > 1) hud.center(`КРУГ ${lap}`, 1500, 'small');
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
  wrongWayT = dirDot < -5 ? wrongWayT + dt : 0;
  stuckT = racing && game === 'race' && !finished && now > startAt + 1500 && inp.up && Math.abs(phys.fwd) < 2 ? stuckT + dt : 0;
  if (racing && game === 'race' && !finished && (stuckT > 2 || wrongWayT > 2.5)) {
    stuckT = wrongWayT = 0;
    respawn();
    hud.message('Вернули на дорогу', 1500);
  }

  // звук
  const v = Math.abs(phys.fwd);
  const gears = [0, 12, 22, 32, 43, 54, 82];
  let gear = 1;
  while (gear < 6 && v > gears[gear]) gear++;
  const rpm = 0.25 + 0.75 * THREE.MathUtils.clamp((v - gears[gear - 1]) / (gears[gear] - gears[gear - 1]), 0, 1);
  engine.update({
    rpm, gear, speed: v, throttle: inp.up && !locked ? 1 : 0, boost: phys.boosting, brake: phys.braking,
    skid: skidding && phys.onRoad ? Math.min(1, v / 20) : 0, curb: phys.onCurb && v > 5, offroad: dusty,
  });

  // интерфейс
  hud.setSpeed(v * 3.6, phys.nitro, phys.boosting, phys.nitroLock);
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
  } else if (lastCountdown === 'GO!') {
    hud.setStartLights(-1);
    lastCountdown = '';
  } else if (wrongWayT > 1.2 && !finished) {
    if (lastCountdown !== 'WRONG') hud.center('НЕВЕРНОЕ НАПРАВЛЕНИЕ', 0, 'warn');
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
    net.send({
      type: 'state',
      p: [r2(phys.pos.x), r2(phys.pos.y), r2(phys.pos.z)],
      r: Math.round(phys.yaw * 1000) / 1000,
      s: r2(phys.fwd),
      prog: myProg,
      n: phys.boosting ? 1 : 0,
      b: phys.braking ? 1 : 0,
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

// столкновения с другими машинами (каждая машина — два круга)
function collideRemotes() {
  const R = 1.05, minD = R * 2;
  const hx = Math.sin(phys.yaw), hz = Math.cos(phys.yaw);
  for (const r of remotes.values()) {
    if (!r.shown) continue;
    const ox = Math.sin(r.yaw), oz = Math.cos(r.yaw);
    for (const a of [1.25, -1.25]) {
      for (const b of [1.25, -1.25]) {
        const ax = phys.pos.x + hx * a, az = phys.pos.z + hz * a;
        const bx = r.x + ox * b, bz = r.z + oz * b;
        const dx = ax - bx, dz = az - bz;
        const d2 = dx * dx + dz * dz;
        if (d2 >= minD * minD || d2 < 1e-6) continue;
        const d = Math.sqrt(d2), nx = dx / d, nz = dz / d;
        const push = minD - d;
        phys.pos.x += nx * push * 0.6;
        phys.pos.z += nz * push * 0.6;
        const vn = phys.vx * nx + phys.vz * nz;
        const kick = Math.min(0.5, push * 0.4 + Math.max(0, -vn) * 0.02);
        r.bx = THREE.MathUtils.clamp((r.bx || 0) - nx * kick, -0.7, 0.7);
        r.bz = THREE.MathUtils.clamp((r.bz || 0) - nz * kick, -0.7, 0.7);
        if (vn < 0) {
          phys.vx -= nx * vn * 1.2;
          phys.vz -= nz * vn * 1.2;
          if (-vn > 6) {
            shake = Math.min(1, -vn / 25);
            if (crashCd <= 0) {
              engine.burst(-vn / 30);
              crashCd = 0.3;
            }
          }
        }
      }
    }
  }
}

function sampleRemote(r, t) {
  const b = r.buf;
  if (!b.length) return null;
  while (b.length > 2 && b[1].t <= t) b.shift();
  const a = b[0], c = b[1];
  const pack = (s) => ({ x: s.p[0], y: s.p[1], z: s.p[2], r: s.r, s: s.s, n: s.n, b: s.b });
  if (!c || t <= a.t) return pack(a);
  if (t >= c.t) {
    // данные задержались: продолжаем движение по последней скорости (до 0,35 с), а не замираем
    const e = pack(c), span = (c.t - a.t) / 1000, ahead = Math.min(0.35, (t - c.t) / 1000);
    if (span > 0.005) {
      e.x += ((c.p[0] - a.p[0]) / span) * ahead;
      e.z += ((c.p[2] - a.p[2]) / span) * ahead;
    }
    return e;
  }
  const k = (t - a.t) / (c.t - a.t);
  let dr = c.r - a.r;
  dr = Math.atan2(Math.sin(dr), Math.cos(dr));
  return {
    x: a.p[0] + (c.p[0] - a.p[0]) * k,
    y: a.p[1] + (c.p[1] - a.p[1]) * k,
    z: a.p[2] + (c.p[2] - a.p[2]) * k,
    r: a.r + dr * k,
    s: a.s + (c.s - a.s) * k,
    n: c.n,
    b: c.b,
  };
}

function updateRemotes(dt, now) {
  for (const r of remotes.values()) {
    const last = r.buf[r.buf.length - 1];
    // задержка показа подстраивается под качество связи игрока (от 0,12 до 0,6 с)
    const renderT = now - Math.max(120, Math.min(700, (r.late || 0) + 60));
    const s = last && now - (r.seen || last.t) < 3000 ? sampleRemote(r, renderT) : null;
    const wasShown = r.shown;
    r.shown = !!s;
    r.car.group.visible = r.shown;
    if (!s) continue;
    // плавно догоняем новое место; телепорт только при большом разрыве (возврат на трассу R)
    const gap = Math.hypot(s.x - (r.x ?? s.x), s.z - (r.z ?? s.z));
    if (!wasShown || r.x === undefined || gap > 30) {
      r.x = s.x;
      r.z = s.z;
      r.yaw = s.r;
    } else {
      const k = 1 - Math.exp(-dt * 14);
      r.x += (s.x - r.x) * k;
      r.z += (s.z - r.z) * k;
      let dy = s.r - r.yaw;
      dy = Math.atan2(Math.sin(dy), Math.cos(dy));
      r.yaw += dy * k;
    }
    r.spd = s.s;
    s.x = r.x;
    s.z = r.z;
    s.r = r.yaw;
    const pr = track.project(s.x, s.z, r.hint);
    r.hint = pr.i;
    const pitch = -Math.atan(pr.slope * (Math.sin(s.r) * pr.t.x + Math.cos(s.r) * pr.t.z));
    r.bx = (r.bx || 0) * Math.exp(-dt * 4);
    r.bz = (r.bz || 0) * Math.exp(-dt * 4);
    r.car.group.position.set(s.x + r.bx, s.y, s.z + r.bz);
    r.car.group.rotation.set(pitch, s.r, 0, 'YXZ');
    setCarDetail(r.car, Math.hypot(s.x - camera.position.x, s.z - camera.position.z) * (highQuality ? 1 : 2.2));
    animateCar(r.car, dt, s.s, 0, !!s.n, !!s.b);
    wobble(r.car, r.hitAt || 0);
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

let boostFx = 0;
function updateCamera(dt) {
  if (chase.cine) {
    const c = chase.cine;
    tmpV.set(c.pos.x + Math.sin(c.a) * c.r, c.pos.y + 3.2, c.pos.z + Math.cos(c.a) * c.r);
    const pc = track.project(tmpV.x, tmpV.z, phys.hint);
    const lim = WALL + 4;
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
  const p = phys.pos;
  let dy = phys.yaw - camYaw;
  dy = Math.atan2(Math.sin(dy), Math.cos(dy));
  camYaw += dy * (1 - Math.exp(-dt * 5));
  const sp = Math.min(1.3, Math.abs(phys.fwd) / MAX_SPEED);
  const hx = Math.sin(phys.yaw), hz = Math.cos(phys.yaw);
  if (camMode === 0) {
    const dist = 5.7 + sp * 1.2, height = 1.95 + sp * 0.3;
    tmpV.set(p.x - Math.sin(camYaw) * dist, p.y + height, p.z - Math.cos(camYaw) * dist);
    // камера не уходит за отбойник и не проваливается под дорогу
    const pc = track.project(tmpV.x, tmpV.z, phys.hint);
    const lim = WALL - 0.8;
    if (Math.abs(pc.off) > lim) {
      const k = Math.sign(pc.off) * (Math.abs(pc.off) - lim);
      tmpV.x -= pc.s.x * k;
      tmpV.z -= pc.s.z * k;
    }
    tmpV.y = Math.max(tmpV.y, pc.y + 1.2);
    camera.position.lerp(tmpV, 1 - Math.exp(-dt * 12));
    camera.lookAt(p.x + hx * 5, p.y + 1.1, p.z + hz * 5);
  } else {
    camera.position.set(p.x + hx * 0.4, p.y + 1.45, p.z + hz * 0.4);
    camera.lookAt(p.x + hx * 20, p.y + 1.0, p.z + hz * 20);
  }
  if (shake > 0.01) {
    // тряска по времени, а не по кадрам: одинаковая при 30 и 144 FPS
    const tt = performance.now() / 1000;
    camera.position.x += Math.sin(tt * 47.3) * Math.sin(tt * 13.1) * shake * 0.35;
    camera.position.y += Math.sin(tt * 39.7 + 1.3) * shake * 0.3;
    shake *= Math.exp(-dt * 7);
  } else shake = 0;
  const boostK = (boostFx += ((phys.boosting ? 1 : 0) - boostFx) * Math.min(1, dt * 5));
  const fov = camMode ? Math.min(80, 72 + sp * 6 + boostK * 4) : 65 + sp * 10 + boostK * 7;
  camera.fov += (fov - camera.fov) * Math.min(1, dt * 4);
  camera.updateProjectionMatrix();
  snapShadow(p);
}

// Тень следует за машиной шагами в один тексель — края теней не дрожат
const lz = sunDir.clone().negate();
const lx = new THREE.Vector3(0, 1, 0).cross(lz).normalize();
const ly = lz.clone().cross(lx);
const shadowCenter = new THREE.Vector3();
function snapShadow(p) {
  const texel = (SHADOW_R * 2) / SHADOW_PX;
  const x = Math.round(p.dot(lx) / texel) * texel, y = Math.round(p.dot(ly) / texel) * texel, z = p.dot(lz);
  shadowCenter.copy(lx).multiplyScalar(x).addScaledVector(ly, y).addScaledVector(lz, z);
  sun.target.position.copy(shadowCenter);
  sun.position.copy(shadowCenter).addScaledVector(sunDir, 120);
}

function updateMenuCamera(dt) {
  // гараж: камера облетает машину сама, пока игрок не тянет её мышью/пальцем
  const v = garageView;
  v.idle += dt;
  if (v.idle > 4 && !v.drag) v.yaw += dt * 0.22;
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
let lowTry = 0, perfT = 0, perfN = 0, perfMs0 = 0, perfStuck = 0;
function adaptResolution(dt) {
  if (!joined || document.hidden) return;
  perfT += dt;
  perfN++;
  if (perfT < 2) return;
  const ms = (perfT / perfN) * 1000;
  perfT = 0;
  perfN = 0;
  // проверяем, помогло ли выключение теней; нет (например, экономия заряда держит 30 кадров) — возвращаем
  if (lowTry) {
    if (ms > lowTry * 0.9 && ms < 37) {
      autoLow = false;
      perfStuck = ms;
      applyQuality();
    }
    lowTry = 0;
    return;
  }
  // меньше 27 кадров — сразу выключаем тени, свечение и блики, не пробуя по шагам
  if (quality === 'auto' && !autoLow && ms > 37) {
    autoLow = true;
    applyQuality();
    return;
  }
  let next = dynScale;
  // Экономия заряда держит 30 кадров, а слабый процессор не разгрузить чёткостью: если два шага вниз
  // не ускорили игру, возвращаем чёткую картинку и больше её не мылим (пока не станет заметно хуже).
  if (dynScale === 1) perfMs0 = ms;
  if (perfStuck && ms < perfStuck * 1.4) return;
  perfStuck = 0;
  if (dynScale < 0.85 && ms > 24 && ms > perfMs0 * 0.92) {
    if (quality === 'auto' && !autoLow) {
      autoLow = true;
      lowTry = ms;
      dynScale = 1;
      applyQuality();
      return;
    }
    perfStuck = ms;
    next = 1;
  } else if (ms > 24 && dynScale > 0.55) next = Math.max(0.55, dynScale - 0.1);
  else if (ms < 18 && dynScale < 1) next = Math.min(1, dynScale + 0.05);
  if (next !== dynScale) {
    dynScale = next;
    applyQuality();
  }
}

// ================= Силы =================
let powersOn = false, items = [], hp = 100, stunTill = 0, wreckTill = 0, hitAt = 0;
function showPowers() {
  $('powers').classList.toggle('hidden', !powersOn);
  document.body.classList.toggle('powersOn', powersOn);
  for (let i = 0; i < SLOTS; i++) {
    const id = items[i], el = $('powers').children[i];
    el.innerHTML = id ? `<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="${ICONS[id]}"/></svg>` : '';
    el.style.color = id ? '#' + POWERS[id].color.toString(16).padStart(6, '0') : '';
    el.classList.toggle('full', !!id);
  }
  const b = document.querySelector('#touch .pw');
  b.firstElementChild.innerHTML = items[0] ? `<path fill-rule="evenodd" d="${ICONS[items[0]]}"/>` : '';
  b.style.color = $('powers').children[0].style.color;
  b.classList.toggle('lock', !items[0]);
  $('hpFill').style.width = hp + '%';
  $('hpBar').classList.toggle('low', hp <= 35);
}
function resetPowers(on) {
  powersOn = on;
  items = [];
  hp = 100;
  stunTill = wreckTill = hitAt = 0;
  powerFx.reset();
  powerFx.group.visible = on;
  showPowers();
}
function usePower() {
  if (powersOn && items.length && performance.now() > stunTill) net.send({ type: 'use' });
}
// машину мотает после попадания (только на вид, курс не меняется)
function wobble(car, at) {
  const t = (performance.now() - at) / 1000;
  car.body.rotation.y = at && t < 1 ? Math.sin(t * 13) * 0.55 * (1 - t) : 0;
}
const placeOf = (id) => {
  if (id === myId) return { x: phys.pos.x, y: phys.pos.y, z: phys.pos.z };
  const r = remotes.get(id);
  return r && r.shown ? { x: r.x, y: r.car.group.position.y, z: r.z } : null;
};
net.on('fx', (m) => {
  if (!powersOn) return;
  powerFx.event(m, placeOf);
  const me = m.id === myId, now = performance.now();
  if (m.k === 'hit') {
    const r = remotes.get(m.id);
    if (r) r.hitAt = now;
    if (m.by === myId && !me) hud.message(`${nameOf(m.id)}: ${m.wreck ? 'разбит!' : 'попадание!'}`, 1400);
  }
  if (m.k === 'use' && m.to === myId) {
    hud.message('Осторожно: летит удар! Спасёт щит', 1200);
    engine.beep(980, 0.12);
  }
  if (!me) return;
  if (m.items) items = m.items;
  if (m.hp !== undefined) hp = m.hp;
  if (m.k === 'pick') engine.beep(720, 0.08);
  else if (m.k === 'use') {
    if (m.power === 'boost') phys.rushT = 2.2;
    engine.burst(0.6, 'nitro');
  } else if (m.k === 'block') {
    hud.message('Щит отбил удар', 1200);
    engine.beep(520, 0.15);
  } else if (m.k === 'hit') {
    hitAt = now;
    shake = 1;
    engine.burst(0.9);
    const s = track.side[phys.proj ? phys.proj.i : 0];
    if (m.kind === 'wave') {
      phys.vx += s.x * m.side * 7;
      phys.vz += s.z * m.side * 7;
    } else {
      phys.vx *= 0.5;
      phys.vz *= 0.5;
      stunTill = now + 350;
    }
    if (m.wreck) {
      phys.vx *= 0.2;
      phys.vz *= 0.2;
      stunTill = wreckTill = now + m.ms;
      hud.center('РАЗБИТ!', 1500, 'small');
    }
  }
  showPowers();
});

// город: блики, ближайший фонарь, следы огней
let lampNow = null;
const trailList = [];
function updateCity(dt, t) {
  if (mapId !== 'city') {
    trails.mesh.visible = false;
    return;
  }
  const p = joined ? phys.pos : world.startPos, near = phys.proj && joined ? phys.proj.y : p.y;
  world.update(t, camera, near, highQuality);
  let best = null, bd = 900;
  for (const l of world.lamps) {
    if (!l.pool && !l.in) continue;
    const d = (l.x - p.x) ** 2 + (l.z - p.z) ** 2;
    if (d < bd) (bd = d), (best = l);
  }
  lampNow = highQuality ? best : null;
  if (lampNow) {
    lampLight.position.set(lampNow.x, lampNow.y + lampNow.h - 1, lampNow.z);
    lampLight.color.set(lampNow.c);
    lampLight.intensity = 42 * Math.max(0, 1 - Math.sqrt(bd) / 26);
  } else lampLight.intensity = 0;
  trails.mesh.visible = highQuality && joined;
  if (!trails.mesh.visible) return;
  trailList.length = 0;
  trailList.push({ id: 'me', x: phys.pos.x, y: phys.pos.y, z: phys.pos.z, yaw: phys.yaw, v: phys.fwd });
  for (const [id, r] of remotes) if (r.shown) trailList.push({ id, x: r.x, y: r.car.group.position.y, z: r.z, yaw: r.yaw, v: r.spd || 0 });
  trails.update(dt, trailList);
}

const clock = new THREE.Clock();
renderer.info.autoReset = false;
function frame() {
  requestAnimationFrame(frame);
  // подвисание (телефон, вкладка): шаг не больше 1/15 с — машина не «прыгает» вперёд, а на миг замедляется
  const dt = Math.min(clock.getDelta(), 1 / 15);
  adaptResolution(dt);
  updateWheel(dt);
  const now = serverNow();
  const ts = chase.active ? chase.timeScale : 1;
  if (joined && myCar) {
    updateLocal(dt * ts, now);
    chase.update(dt, phys);
    updateCamera(dt);
  } else {
    updateMenuCamera(dt);
  }
  updateRemotes(dt, now);
  smoke.update(dt * ts);
  sparks.update(dt * ts);
  speedLines.update(dt, joined ? Math.abs(phys.fwd) : 0, phys.boosting);
  if (joined) {
    const cars = [];
    const label = (id, name) => (placeById.has(id) ? `${placeById.get(id)} ${name}` : name);
    for (const [id, r] of remotes) if (r.shown) cars.push({ x: r.x, z: r.z, color: r.color, name: label(id, r.name) });
    const bot = chase.mapDot();
    if (bot) cars.push(bot);
    if (myCar) cars.push({ x: phys.pos.x, z: phys.pos.z, color: myColor, me: true, yaw: phys.yaw, name: label(myId, myName) });
    hud.drawMap(cars);
  }
  powerFx.update(dt * ts, placeOf, camera);
  updateCity(dt, performance.now() / 1000);
  renderer.info.reset();
  renderer.render(scene, camera);
  // на низкой графике (и когда «Авто» её включило) размытия нет
  const fast = Math.min(1, Math.max(0, (Math.abs(phys.fwd) - 34) / 28));
  if (highQuality) speedBlur.render(renderer, dt, blurOn && joined && !chase.cine ? fast * 0.6 + (phys.boosting ? 0.4 : 0) : 0, LOOK[mapId].bloom);
}
frame();
window.__nrReady = true; // игра запустилась — экран ошибки больше не нужен
