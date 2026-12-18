import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { Track, NEON, WALL } from './track.js';
import { createCar, animateCar, makeLabel, disposeCar, CarPhysics, MAX_SPEED, CAR_MODELS, loadCarModels } from './car.js';
import { BMW_MODELS, PAINTS, POLICE_MODELS, CAR_SPECS } from './bmw.js';
import { cleanPlate, randomPlate, cleanFlag, drawPlate, REGIONS } from './plates.js';
import { Net } from './net.js';
import { Hud, fmtTime } from './hud.js';
import { EngineAudio } from './audio.js';
import { Smoke, SkidMarks, Sparks, Rain, addNightSky } from './effects.js';
import { Chase } from './chase.js';
import { Industry } from './industry.js';

const COLORS = ['#ff2bd6', '#00e5ff', '#fcee0a', '#ff7a1a', '#39ff88', '#7a5cff', '#ff2a4d', '#f2f2f7'];
const $ = (id) => document.getElementById(id);

// ================= Графика =================
const canvas = $('game');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
// ночная дымка: фиолетовая, повороты видны с 90 м, город растворяется к 1300 м
scene.fog = new THREE.Fog(0x170c26, 90, 1300);
scene.background = new THREE.Color(0x05030a);
const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.1, 6000);

// направление на луну (свет и тени), совпадает с луной на небе
const sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(62), THREE.MathUtils.degToRad(35));

// отражения неона на кузове и мокром асфальте: окружение из светящихся панелей
const pmrem = new THREE.PMREMGenerator(renderer);
const envScene = new THREE.Scene();
envScene.background = new THREE.Color(0x07040e);
const envPanel = (col, k, x, y, z, w, h) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(k), side: THREE.DoubleSide }));
  m.position.set(x, y, z);
  m.lookAt(0, 0, 0);
  envScene.add(m);
};
envPanel(NEON.pink, 2.2, -30, 6, 10, 14, 5);
envPanel(NEON.cyan, 2.2, 30, 5, -12, 16, 5);
envPanel(NEON.yellow, 1.4, 8, 9, 32, 10, 3);
envPanel(0xff7a1a, 1.2, -14, 4, -30, 12, 4);
envPanel(0x3a2a7a, 0.8, 0, 40, 0, 80, 80); // небо
envPanel(0xfff4e8, 0.9, 0, 3, 36, 40, 6); // ряд уличных фонарей
envPanel(0xdfe8ff, 0.7, 0, 3, -36, 40, 6);
envPanel(0x1a1030, 0.6, 0, -20, 0, 80, 80); // мокрая земля
scene.environment = pmrem.fromScene(envScene, 0.02).texture;
scene.environmentIntensity = 1;

// свет: тусклое небо + холодная луна с тенями
scene.add(new THREE.HemisphereLight(0x6a5cff, 0x0b0612, 0.55));
const sun = new THREE.DirectionalLight(0x9db4ff, 1.1);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -70, right: 70, top: 70, bottom: -70, near: 1, far: 500 });
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.03;
scene.add(sun, sun.target);

// фары своей машины — настоящий прожектор, плюс подсветка днища
const headlight = new THREE.SpotLight(0xfff0dc, 320, 110, 0.48, 0.5, 1.2);
headlight.position.set(0, 0.9, 1.6);
headlight.target.position.set(0, 0, 25);
const underLight = new THREE.PointLight(0xffffff, 4, 4.5, 1.8);
// мягкий «студийный» свет над своей машиной: кузов читается даже ночью
const carFill = new THREE.PointLight(0xffffff, 55, 16, 1.3);
// контровой свет: холодный, светит навстречу камере и обрисовывает крышу, стойки и края кузова,
// чтобы тёмная машина не сливалась с ночью в чёрное пятно
const rimLight = new THREE.PointLight(0xa9c8ff, 70, 13, 1.5);
rimLight.position.set(0, 3.4, 5.5);
// «софтбокс» гаража: висит над камерой и подсвечивает борт, на который смотрит игрок (только в меню)
const garageKey = new THREE.PointLight(0xfff1e2, 0, 16, 1.3);
scene.add(garageKey);
const garageRim = new THREE.PointLight(0xa9c8ff, 0, 14, 1.4);
scene.add(garageRim);
carFill.position.set(0, 4.5, -2.5);
underLight.position.set(0, 0.35, 0);

// пост-обработка: свечение неона + киберпанк-фильтр (аберрация, радиальный блюр, цвет, виньетка)
const composer = new EffectComposer(
  renderer,
  new THREE.WebGLRenderTarget(innerWidth, innerHeight, { type: THREE.HalfFloatType, samples: 4 })
);
composer.setPixelRatio(renderer.getPixelRatio());
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.85, 0.5, 0.92);
composer.addPass(bloom);
const cyber = new ShaderPass({
  uniforms: {
    tDiffuse: { value: null },
    uSpeed: { value: 0 },
    uBoost: { value: 0 },
    uHit: { value: 0 },
    uTime: { value: 0 },
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float uSpeed, uBoost, uHit, uTime; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
    void main(){
      vec2 c = vUv - 0.5;
      float r = length(c);
      float edge = smoothstep(0.18, 0.75, r);
      // радиальный блюр скорости: только по краям, центр дороги остаётся чётким
      float blur = (uSpeed * uSpeed * 0.022 + uBoost * 0.025) * edge;
      vec3 col = vec3(0.0);
      for (int i = 0; i < 6; i++) col += texture2D(tDiffuse, vUv - c * blur * float(i) / 5.0).rgb;
      col /= 6.0;
      // хроматическая аберрация: слабая, растёт с нитро и ударом
      float ca = (0.0012 + uBoost * 0.004 + uHit * 0.008) * edge;
      col.r = mix(col.r, texture2D(tDiffuse, vUv + c * ca).r, 0.85);
      col.b = mix(col.b, texture2D(tDiffuse, vUv - c * ca).b, 0.85);
      // цвет: холодные тени, тёплые света
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(col * vec3(0.92, 0.95, 1.12), col * vec3(1.06, 1.0, 0.94), smoothstep(0.15, 0.8, l));
      // виньетка, сильнее на скорости и с нитро
      col *= 1.0 - smoothstep(0.45, 1.05, r) * (0.42 + uSpeed * 0.18 + uBoost * 0.2);
      // мелкое зерно
      col += (hash(vUv * 900.0 + uTime) - 0.5) * 0.012;
      gl_FragColor = vec4(col, 1.0);
    }`,
});
composer.addPass(cyber);
composer.addPass(new OutputPass());

// Графика одинаковая на ПК, Android и iPhone: те же эффекты, тени, свечение и дождь.
// Если устройство не тянет, снижается только чёткость (разрешение), а не эффекты — картинка та же.
let highQuality = true;
let dynScale = 1;
function applyQuality() {
  sun.castShadow = highQuality;
  const pr = (highQuality ? Math.min(devicePixelRatio, 1.5) : 1) * dynScale;
  renderer.setPixelRatio(pr);
  composer.setPixelRatio(pr);
  if (rain) rain.mesh.visible = highQuality;
  onResize();
}

function onResize() {
  renderer.setSize(innerWidth, innerHeight);
  composer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  if (smoke) smoke.setViewport(innerHeight * renderer.getPixelRatio());
  if (typeof industry !== 'undefined') industry.setViewport(innerHeight * renderer.getPixelRatio());
  if (hud) hud.resize();
}
addEventListener('resize', onResize);

// ================= Мир =================
const track = new Track();
track.build(scene, renderer);
const industry = new Industry(track, scene);
addNightSky(scene, track.cx, track.cz);
const hud = new Hud();
hud.initMap(track);
const smoke = new Smoke(scene);
const skids = new SkidMarks(scene);
const sparks = new Sparks(scene);
const rain = new Rain(scene);
let driftPts = 0, driftIdle = 0, crashCd = 0, wasBoosting = false, hitFx = 0;
let skidDist = 0, smokeAcc = 0, sparkAcc = 0;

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
    hud.message(`Лучший круг ${fmtTime(lapMs)} — теперь с вами едет призрак`, 2500);
  }
  ghostRec = [];
}
const engine = new EngineAudio();
const net = new Net();
// режим погони: бот-полицейский или бот-беглец
let chaseMode = 'race';
const chase = new Chase({
  scene, track, hud, engine, smoke, skids,
  onHit: (v) => {
    shake = Math.max(shake, Math.min(0.9, v / 20));
    hitFx = Math.max(hitFx, Math.min(1, v / 20));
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
    hud.message('Друг в комнате! Оба нажмите «Готов» — начнётся погоня друг с другом', 6000);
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
  const fug = ['bmw-m3', 'bmw-m4', 'bmw-m8', 'bmw-m2'].filter((m) => m !== myModel);
  chase.start(chaseMode, phys, chaseMode === 'runner' ? 'police-suv' : fug[Math.floor(Math.random() * fug.length)]);
}

// комната: друзья с одинаковой ссылкой ?room=КОД попадают вместе
const cleanRoom = (v) => String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
let room = cleanRoom(new URLSearchParams(location.search).get('room'));
if (room.length < 3) room = 'MAIN';
function showRoom() {
  const el = $('roomLine');
  if (net.offline) return el.classList.add('hidden');
  el.replaceChildren(document.createTextNode(room === 'MAIN' ? 'Комната: общая' : `Комната: ${room}`));
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'ghost';
  b.textContent = 'Своя комната';
  b.title = 'Создать отдельную комнату и звать друзей по ссылке';
  b.onclick = () => {
    room = Math.random().toString(36).slice(2, 7).toUpperCase().replace(/[^A-Z0-9]/g, 'X').padEnd(5, '7');
    history.replaceState(null, '', `?room=${room}`);
    showRoom();
  };
  el.append(b);
}
showRoom();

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
let myName = '', myColor = localStorage.getItem('nr_color') || COLORS[0];
if (!COLORS.includes(myColor)) myColor = COLORS[0];
let racing = false, startAt = 0, lap = 0, lastIdx = 0, halfway = false, finished = false;
let myPlace = 0, lapStart = 0, bestLap = Infinity, finishTime = 0, myProg = 0, ready = false;
let lobbyPlayers = [];
let camMode = 0, camYaw = 0, shake = 0, wrongWayT = 0, sendAcc = 0, boardAcc = 0, lastCountdown = '';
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
  if (e.code === 'Escape') location.reload();
  if (e.code === 'KeyR') respawn();
  if (e.code === 'KeyC') camMode ^= 1;
  if (e.code === 'KeyF') toggleFullscreen();
  if (e.code === 'KeyM') hud.message(engine.toggleMute() ? 'Звук выключен' : 'Звук включён', 1500);
  if (e.code === 'KeyQ') {
    highQuality = !highQuality;
    applyQuality();
    hud.message(highQuality ? 'Графика: высокая' : 'Графика: низкая (быстрее)', 1500);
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
const readInput = () => {
  const inp = {
    up: keys.KeyW || keys.ArrowUp,
    down: keys.KeyS || keys.ArrowDown,
    left: keys.KeyA || keys.ArrowLeft,
    right: keys.KeyD || keys.ArrowRight,
    handbrake: keys.Space,
    nitro: keys.KeyT || keys.ShiftLeft || keys.ShiftRight, // нитро: T (или Shift)
  };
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
    ? 'Клавиша F или кнопка справа вверху — во весь экран и обратно.'
    : 'На iPhone: «Поделиться» → «На экран Домой». Запускайте игру с этой иконки — она откроется во весь экран, как приложение.';
$('fsBtn2').classList.toggle('hidden', !canFs);
$('fsBtn').classList.toggle('hidden', standalone);

function applyControls() {
  const onScreen = settings.ctl !== 'keys';
  document.body.classList.toggle('touch', onScreen);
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
  for (const b of $('sndSeg').children) b.classList.toggle('on', (b.dataset.v === 'off') === !!engine.muted);
}
function openSettings(show) {
  $('settings').classList.toggle('hidden', !show);
  if (show) applyControls();
}
$('setBtn').onclick = (e) => {
  e.currentTarget.blur();
  openSettings($('settings').classList.contains('hidden'));
};
$('fsBtn').onclick = (e) => {
  e.currentTarget.blur();
  toggleFullscreen();
};
$('fsBtn2').onclick = (e) => {
  e.currentTarget.blur();
  toggleFullscreen();
};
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
$('sens').oninput = (e) => {
  settings.sens = Number(e.target.value);
  localStorage.setItem('nr_sens', String(settings.sens));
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
  paint: PAINTS[myLook.paint] ? myLook.paint : 'grey',
  plate: myLook.plate ? cleanPlate(myLook.plate) : randomPlate(),
  flag: cleanFlag(myLook.flag),
};
const saveLook = () => localStorage.setItem('nr_look', JSON.stringify(myLook));

// --- шаги ---
let step = 0;
function goStep(n) {
  if (n > 0 && !cleanName(nameInput.value)) {
    $('menuErr').textContent = 'Введите ник — хотя бы один символ';
    n = 0;
    nameInput.focus();
  } else if (!$('playBtn').dataset.busy) $('menuErr').textContent = '';
  step = n;
  for (const s of document.querySelectorAll('#menu .step')) s.hidden = Number(s.dataset.step) !== n;
  for (const b of document.querySelectorAll('#steps button')) b.classList.toggle('on', Number(b.dataset.go) === n);
  if (n === 2) updateModeHint();
}
$('steps').onclick = (e) => {
  const b = e.target.closest('button');
  if (b) goStep(Number(b.dataset.go));
};
$('toGarage').onclick = () => goStep(1);
$('backName').onclick = () => goStep(0);
$('toMode').onclick = () => goStep(2);
$('backGarage').onclick = () => goStep(1);
nameInput.addEventListener('input', () => {
  if (cleanName(nameInput.value)) $('menuErr').textContent = '';
});
nameInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') goStep(1);
});

// --- неоновая подсветка (цвет игрока на карте и в таблице) ---
const colorsEl = $('colors');
for (const c of COLORS) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'swatch' + (c === myColor ? ' sel' : '');
  b.style.background = c;
  b.title = c;
  b.setAttribute('aria-label', 'Подсветка ' + c);
  b.onclick = () => {
    myColor = c;
    for (const s of colorsEl.children) s.classList.toggle('sel', s === b);
    showPreview();
  };
  colorsEl.append(b);
}

// --- цвет кузова: меняется мгновенно, без пересборки машины ---
const paintsEl = $('paints');
for (const [id, p] of Object.entries(PAINTS)) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'swatch' + (id === myLook.paint ? ' sel' : '');
  b.dataset.id = id;
  b.style.background = `linear-gradient(135deg, #${new THREE.Color(p.hex).offsetHSL(0, 0, 0.18).getHexString()}, #${p.hex.toString(16).padStart(6, '0')} 55%, #000)`;
  b.title = p.name;
  b.setAttribute('aria-label', p.name);
  b.onclick = () => {
    myLook.paint = id;
    saveLook();
    for (const s of paintsEl.children) s.classList.toggle('sel', s === b);
    if (previewCar && previewCar.setPaint) previewCar.setPaint(id);
    updatePaintName();
  };
  paintsEl.append(b);
}
function updatePaintName() {
  const police = POLICE_MODELS.includes(previewModel());
  const bmw = !!BMW_MODELS[previewModel()];
  for (const b of paintsEl.children) b.disabled = police || !bmw;
  $('paintName').textContent = police ? '— полицейская ливрея' : bmw ? PAINTS[myLook.paint].name : '— у этой модели свой цвет';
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
const modelSelect = $('modelSelect');
for (const [id, label] of Object.entries(CAR_MODELS)) modelSelect.append(new Option(label, id));
modelSelect.value = CAR_MODELS[localStorage.getItem('nr_model')] ? localStorage.getItem('nr_model') : 'bmw-m5';
let myModel = modelSelect.value;
if (['race', 'runner', 'cop'].includes(localStorage.getItem('nr_mode'))) $('modeSelect').value = localStorage.getItem('nr_mode');
// в роли полиции — выбранная полицейская машина, иначе перехватчик
function previewModel() {
  const m = modelSelect.value;
  if ($('modeSelect').value === 'cop' && !POLICE_MODELS.includes(m)) return 'police-suv';
  return m;
}
function updateModeHint() {
  const mode = $('modeSelect').value;
  const car = CAR_MODELS[previewModel()];
  $('modeHint').textContent =
    mode === 'race'
      ? 'Онлайн-заезд на 3 круга. Друзья заходят по вашей ссылке-приглашению.'
      : mode === 'runner'
        ? `Вы на ${car}. Одни — убегаете от бота-полицейского, с другом по ссылке — от друга. Продержитесь 2,5 минуты.`
        : `Вы за рулём: ${car}. Одни — ловите бота, с другом по ссылке — друга. Держитесь рядом, пока не заполнится шкала задержания.`;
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
  $('carSpec').textContent = CAR_SPECS[previewModel()] || '';
  updatePaintName();
  updateModeHint();
}
// в режиме «я полиция» в списке видна именно та машина, на которой поедете (только полицейские)
function syncCopModel() {
  if ($('modeSelect').value === 'cop' && !POLICE_MODELS.includes(modelSelect.value)) modelSelect.value = 'police-suv';
}
modelSelect.onchange = () => {
  if ($('modeSelect').value === 'cop' && !POLICE_MODELS.includes(modelSelect.value)) {
    $('menuErr').textContent = 'В режиме «полиция» — только полицейские машины';
    syncCopModel();
  } else {
    $('menuErr').textContent = '';
    localStorage.setItem('nr_model', modelSelect.value);
  }
  showPreview();
};
$('modeSelect').onchange = () => {
  localStorage.setItem('nr_mode', $('modeSelect').value);
  syncCopModel();
  showPreview();
};
syncCopModel();
$('playBtn').disabled = true;
$('menuErr').textContent = 'Загрузка моделей…';
loadCarModels().then(() => {
  $('playBtn').disabled = false;
  $('menuErr').textContent = '';
  showPreview();
});
goStep(cleanName(nameInput.value) ? 1 : 0);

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

$('playBtn').onclick = async () => {
  const name = cleanName(nameInput.value);
  if (!name) return goStep(0);
  chaseMode = $('modeSelect').value;
  myModel = previewModel();
  myName = name;
  localStorage.setItem('nr_name', myName);
  localStorage.setItem('nr_color', myColor);
  localStorage.setItem('nr_mode', chaseMode);
  saveLook();
  const btn = $('playBtn');
  btn.disabled = true;
  btn.dataset.busy = '1';
  $('menuErr').textContent = 'Подключение…';
  engine.start();
  if (isPhone && !isFs()) await toggleFullscreen(true);
  try {
    await net.connect();
  } catch {
    $('menuErr').textContent = 'Не удалось подключиться к серверу. Проверьте интернет и нажмите «Играть» ещё раз (первый запуск сайта может занять до минуты).';
    btn.disabled = false;
    delete btn.dataset.busy;
    return;
  }
  // все режимы — в комнату из ссылки: один в комнате — погоня с ботом, с другом — друг против друга
  net.send({ type: 'join', name: myName, color: myColor, model: myModel, look: myLook, room, role: chaseMode });
};

$('readyBtn').onclick = (e) => {
  net.send({ type: 'ready', value: !ready });
  e.currentTarget.blur();
};

// ================= Сеть =================
net.on('welcome', (m) => {
  garageKey.intensity = 0;
  garageRim.intensity = 0;
  myId = m.id;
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
  myCar.group.add(headlight, headlight.target, underLight, carFill, rimLight);
  underLight.color.set(myColor);
  scene.add(myCar.group);
  const g = track.gridPose(Math.floor(Math.random() * 8));
  phys.reset(g.pos, g.yaw);
  lastIdx = g.i;
  camYaw = g.yaw;
  $('menu').classList.add('hidden');
  document.body.classList.add('ingame');
  hud.show(true);
  hud.helpHint();
  if (chaseMode === 'race') hud.message('Добро пожаловать! Катайтесь, пока ждёте старта', 4000);
});

// синхронизация часов с сервером с учётом задержки сети
let bestRtt = Infinity;
setInterval(() => joined && net.send({ type: 'ping', c: Date.now() }), 5000);
net.on('pong', (m) => {
  const now = Date.now();
  const rtt = now - m.c;
  if (rtt < 0 || rtt > 5000) return;
  const off = m.s + rtt / 2 - now;
  // точнее те замеры, где задержка меньше; плавно подстраиваемся
  if (rtt <= bestRtt * 1.5) timeOffset += (off - timeOffset) * 0.3;
  bestRtt = Math.min(bestRtt * 1.05, rtt);
});

net.on('lobby', (m) => {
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
  syncSolo();
  renderLobby();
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
  const winText = m.result === 'caught' ? `🏆 Полиция побеждает: ${names}` : `🏆 ${names} ${winners.length > 1 ? 'побеждают — ушли от погони!' : 'побеждает — ушёл от погони!'}`;
  if (chase.online) {
    if (chase.role === 'cop') chase.endOnline(m.result === 'caught' ? 'arrested' : 'lost');
    else chase.endOnline(m.result === 'escaped' ? 'escaped' : 'caught');
  }
  // итоги погони — после замедленного повтора, чтобы не закрывать его
  setTimeout(() => {
    if (phase !== 'results') return;
    $('resTitle').textContent = 'Итоги погони';
    $('resWinner').textContent = names ? winText : '';
    $('resTable').replaceChildren(
      ...ids.map((id) => {
        const tr = document.createElement('tr');
        if (id === myId) tr.className = 'me';
        const a = document.createElement('td');
        a.textContent = winners.includes(id) ? '🏆' : '';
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

net.on('finished', (m) => {
  if (m.id === myId) {
    myPlace = m.place;
    hud.center(m.place === 1 ? 'ВЫ ПОБЕДИЛИ!' : `ФИНИШ! ${m.place} МЕСТО`, 5000, 'small');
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
  $('resTitle').textContent = 'Результаты гонки';
  $('resWinner').textContent = win ? `🏆 ${win.name} побеждает!` : 'Никто не доехал до финиша';
  $('results').classList.remove('hidden');
  hud.center('');
});

net.on('left', (m) => removeRemote(m.id));
net.on('full', () => {
  $('menuErr').textContent = 'В этой комнате уже 12 игроков';
  $('playBtn').disabled = false;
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
    (copied ? 'Ссылка скопирована: ' : 'Ссылка: ') + link + (local ? ' — работает только в той же Wi-Fi сети. Для игры через интернет откройте ' + ONLINE_SITE : ''),
    9000
  );
};
if (net.offline) $('inviteBtn').classList.add('hidden');

net.on('close', () => {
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
  racing = false;
  chase.stop();
  if (ghostCar) ghostCar.group.visible = false;
  hud.setStartLights(-1);
  hud.center('');
  skids.clear();
  smoke.clear();
  showPreview();
  $('menu').classList.remove('hidden');
  $('menuErr').textContent = 'Соединение с сервером потеряно.';
  const btn = $('playBtn');
  btn.textContent = 'Переподключиться';
  btn.disabled = false;
  btn.onclick = () => location.reload();
});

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
      name.textContent = p.name + (p.id === myId ? ' (вы)' : '');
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
  btn.textContent = ready ? 'Готов ✓ (отменить)' : 'Готов';
  btn.classList.toggle('on', ready);
  btn.disabled = phase !== 'lobby';
  $('lobbyHint').textContent =
    phase !== 'lobby'
      ? 'Идёт заезд — вы попадёте в следующий. Пока можно кататься.'
      : game === 'chase'
        ? 'Погоня: беглецу нужно продержаться 2,5 мин, полиции — прижать его. Старт, когда все нажмут «Готов».'
        : `Гонка на ${laps} круга. Старт, когда все нажмут «Готов». Пока можно кататься по трассе.`;
  const soloBot = chase.active && !chase.online;
  const lobbyOpen = joined && !racing && phase !== 'results' && !soloBot;
  $('lobbyPanel').classList.toggle('hidden', !lobbyOpen);
  document.body.classList.toggle('lobbyOpen', lobbyOpen);
}

// ================= Игровой цикл =================
const NO_INPUT = { handbrake: true };
const PHYS_DT = 1 / 120;
let physAcc = 0;
const tmpV = new THREE.Vector3();

function updateLocal(dt, now) {
  const locked = (racing && now < startAt) || chase.lockPlayer;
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
        smoke.emit(wx, phys.pos.y, wz, phys.vx, phys.vz, phys.onRoad ? 0xb9b4c8 : 0x6a5f55);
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
      hitFx = Math.max(hitFx, Math.min(1, phys.wallHit / 20));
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
        hud.message(`Дрифт +${Math.round(driftPts)} — нитро пополнено`, 1500);
      }
      driftPts = 0;
    }
  }
  hud.setDrift(driftPts > 30 ? driftPts : 0);
  hud.setDraft(inp.draft > 0.15);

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
          if (lt < bestLap) bestLap = lt;
          onLapDone(lt);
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
  hud.setSpeed(v * 3.6, phys.fwd < -0.5 ? 'R' : v < 0.5 ? 'N' : gear, phys.nitro, phys.boosting, phys.nitroLock);
  const raceVisible = racing && game === 'race';
  const timeMs = finished ? finishTime : Math.max(0, now - startAt);
  boardAcc += dt;
  if (boardAcc > 0.25) {
    boardAcc = 0;
    const standings = computeStandings();
    const myPos = standings.findIndex((s) => s.me) + 1;
    hud.setRace(raceVisible, myPos || 1, standings.length || 1, Math.min(Math.max(lap, 1), laps), laps, timeMs, bestLap);
    hud.setBoard(raceVisible || (phase === 'race' && game === 'race') ? standings : []);
  } else if (raceVisible) {
    $('timer').textContent = fmtTime(timeMs);
  }

  hud.drawGauge(v / 80, rpm, phys.boosting);
  // эффекты скорости в пост-обработке
  const U = cyber.uniforms;
  U.uSpeed.value += (Math.min(1, v / MAX_SPEED) - U.uSpeed.value) * Math.min(1, dt * 4);
  U.uBoost.value += ((phys.boosting ? 1 : 0) - U.uBoost.value) * Math.min(1, dt * 5);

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
    s.x = r.x;
    s.z = r.z;
    s.r = r.yaw;
    const pr = track.project(s.x, s.z, r.hint);
    r.hint = pr.i;
    const pitch = -Math.atan(pr.slope * (Math.sin(s.r) * pr.t.x + Math.cos(s.r) * pr.t.z));
    r.car.group.position.set(s.x, s.y, s.z);
    r.car.group.rotation.set(pitch, s.r, 0, 'YXZ');
    animateCar(r.car, dt, s.s, 0, !!s.n, !!s.b);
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
    const dist = 7.5 + sp * 2.5, height = 2.7 + sp * 0.6;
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
  const boostK = cyber.uniforms.uBoost.value;
  const fov = camMode ? Math.min(80, 72 + sp * 6 + boostK * 4) : 68 + sp * 14 + boostK * 8;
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
  const texel = 140 / 2048;
  const x = Math.round(p.dot(lx) / texel) * texel, y = Math.round(p.dot(ly) / texel) * texel, z = p.dot(lz);
  shadowCenter.copy(lx).multiplyScalar(x).addScaledVector(ly, y).addScaledVector(lz, z);
  sun.target.position.copy(shadowCenter);
  sun.position.copy(shadowCenter).addScaledVector(sunDir, 200);
}

function updateMenuCamera(dt) {
  // гараж: камера облетает машину сама, пока игрок не тянет её мышью/пальцем
  const v = garageView;
  v.idle += dt;
  if (v.idle > 4 && !v.drag) v.yaw += dt * 0.22;
  const portrait = innerWidth < innerHeight;
  const c = previewCar ? previewCar.group.position : track.startGroup.position;
  const yaw0 = previewCar ? previewCar.group.rotation.y : 0;
  // в узком окне отодвигаем камеру, чтобы машина целиком помещалась рядом с меню
  const aspect = innerWidth / innerHeight;
  const r = v.dist * (portrait ? 1.35 : Math.max(1, 1.75 / aspect));
  const a = yaw0 + v.yaw;
  const hr = Math.cos(v.pitch) * r;
  camera.position.set(c.x + Math.sin(a) * hr, c.y + 0.55 + Math.sin(v.pitch) * r, c.z + Math.cos(a) * hr);
  // меню слева (или снизу на телефоне) — сдвигаем точку взгляда, чтобы машина была на свободной части экрана
  const sideX = portrait ? 0 : Math.min(1.6, r * 0.2);
  tmpV.set(Math.cos(a), 0, -Math.sin(a)).multiplyScalar(-sideX);
  camera.lookAt(c.x + tmpV.x, c.y + 0.6 - (portrait ? r * 0.16 : 0), c.z + tmpV.z);
  if (camera.fov !== 45) {
    camera.fov = 45;
    camera.updateProjectionMatrix();
  }
  if (previewCar) animateCar(previewCar, dt, 0, 0, false, false);
  garageKey.intensity = joined ? 0 : 45;
  garageKey.position.set(camera.position.x, camera.position.y + 2.5, camera.position.z);
  // контровой свет гаража — с противоположной от камеры стороны машины
  garageRim.intensity = joined ? 0 : 80;
  garageRim.position.set(c.x - Math.sin(a) * 4.5, c.y + 3.2, c.z - Math.cos(a) * 4.5);
  // фары машины-витрины освещают асфальт
  if (previewCar && headlight.parent !== previewCar.group) previewCar.group.add(headlight, headlight.target, carFill);
  snapShadow(c);
}

// средний кадр дольше ~24 мс (меньше ~40 FPS) — чуть снижаем разрешение; запас есть — возвращаем
let perfT = 0, perfN = 0;
function adaptResolution(dt) {
  if (!joined || document.hidden) return;
  perfT += dt;
  perfN++;
  if (perfT < 2) return;
  const ms = (perfT / perfN) * 1000;
  perfT = 0;
  perfN = 0;
  let next = dynScale;
  if (ms > 24 && dynScale > 0.55) next = Math.max(0.55, dynScale - 0.1);
  else if (ms < 18 && dynScale < 1) next = Math.min(1, dynScale + 0.05);
  if (next !== dynScale) {
    dynScale = next;
    applyQuality();
  }
}

const clock = new THREE.Clock();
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
  rain.update(dt, camera);
  industry.update(dt, camera);
  cyber.uniforms.uTime.value = (cyber.uniforms.uTime.value + dt) % 100;
  cyber.uniforms.uHit.value = hitFx;
  hitFx *= Math.exp(-dt * 5);
  if (joined) {
    const cars = [];
    const label = (id, name) => (placeById.has(id) ? `${placeById.get(id)} ${name}` : name);
    for (const [id, r] of remotes) if (r.shown) cars.push({ x: r.x, z: r.z, color: r.color, name: label(id, r.name) });
    const bot = chase.mapDot();
    if (bot) cars.push(bot);
    if (myCar) cars.push({ x: phys.pos.x, z: phys.pos.z, color: myColor, me: true, yaw: phys.yaw, name: label(myId, myName) });
    hud.drawMap(cars);
  }
  if (highQuality) composer.render();
  else renderer.render(scene, camera);
}
frame();
window.__nrReady = true; // игра запустилась — экран ошибки больше не нужен
