// Свободная езда в открытом мире: время суток и погода, испытания, GPS, карта, гаражи, награды.
import { tr } from './lang.js';
import * as THREE from 'three';
import { MOOD } from './nature.js';
import { Atmosphere, sunAt } from './atmo.js';
import { SIZE } from './open.js';
import { fmtTime } from './hud.js';

const $ = (id) => document.getElementById(id);
const mixN = (a, b, k) => a + (b - a) * k;
const step = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// ---------- сутки: ключевые часы ----------
const DAY_MS = 16 * 60000; // игровые сутки — 16 минут, у всех игроков одинаково (по часам сервера)
const KEYS = [
  // час, верх, середина и низ неба, облака, солнце, сила, небо-земля для рассеянного света, его сила, ночь
  [0, 0x040814, 0x0a1428, 0x17233d, 0x1c2740, 0xa9bdf0, 1.0, 0x6d7ea8, 0x383b46, 2.1, 1],
  [5, 0x060c1e, 0x14203c, 0x33405f, 0x2a3552, 0xa9bdf0, 0.8, 0x6d7ea8, 0x383b46, 2.0, 1],
  [6.2, 0x2a4a86, 0xc98672, 0xffc190, 0xf0b49a, 0xffb070, 1.1, 0xc9aeb4, 0x5d5148, 1.15, 0.45],
  [7.4, 0x2f79c8, 0x8fbfe6, 0xffe2bd, 0xfff0dc, 0xffd9a8, 2.3, 0xe9e4ea, 0x9c907c, 1.6, 0],
  [10, 0x1a6fce, 0x63b2ee, 0xdcebf2, 0xffffff, 0xfff0d2, 2.8, 0xe8f2ff, 0xb0a78f, 1.8, 0],
  [15.5, 0x1a6fce, 0x63b2ee, 0xdcebf2, 0xffffff, 0xfff0d2, 2.8, 0xe8f2ff, 0xb0a78f, 1.8, 0],
  [18, 0x2f66b8, 0xb9b4c8, 0xffd9a0, 0xffe6cf, 0xffcc92, 2.5, 0xf3e2dc, 0xa8927c, 1.75, 0.05],
  [19.2, 0x27407e, 0xe0724a, 0xffa861, 0xe99a78, 0xffa568, 1.5, 0xc4a8ac, 0x7c706e, 2.05, 0.5],
  [20.2, 0x0e1836, 0x4a3a5c, 0x8a5a5c, 0x4c4460, 0xa9bdf0, 0.4, 0x7a80a4, 0x464650, 2.25, 0.9],
  [21.4, 0x050b1a, 0x0c1730, 0x1b2947, 0x222e4a, 0xa9bdf0, 0.9, 0x6d7ea8, 0x383b46, 2.05, 1],
  [24, 0x040814, 0x0a1428, 0x17233d, 0x1c2740, 0xa9bdf0, 1.0, 0x6d7ea8, 0x383b46, 2.1, 1],
];
const cA = new THREE.Color(), cB = new THREE.Color();
const blend = (out, a, b, k) => out.copy(cA.setHex(a)).lerp(cB.setHex(b), k);
// день длиннее ночи
export const hourAt = (now) => { const f = (((now % DAY_MS) + DAY_MS) % DAY_MS) / DAY_MS, h = f < 0.74 ? 6 + (f / 0.74) * 13.8 : 19.8 + ((f - 0.74) / 0.26) * 10.2; return h % 24; };
const rnd = (n) => { const s = Math.sin(n * 91.7 + 3.1) * 43758.5; return s - Math.floor(s); };
const cloudy = (now, F) => F.forceRain === undefined && skyAt(now, F.hour).cloud > 0.45;
export function rainAt(now) {
  // погода меняется каждые 4 минуты, переход плавный
  const s = now / 240000, i = Math.floor(s), f = s - i, on = (k) => (rnd(k % 100000) > 0.7 ? 0.55 + rnd((k % 100000) + 0.5) * 0.45 : 0);
  return mixN(on(i - 1), on(i), step(0, 0.12, f));
}

// Туман и облака: та же сетка по 4 минуты. Погода считается от часов сервера, поэтому у всех игроков одинаковая.
export function skyAt(now, hour) {
  const s = now / 240000, i = Math.floor(s), f = step(0, 0.2, s - i), q = (k) => rnd((k % 100000) + 0.25);
  const cloud = mixN(q(i - 1), q(i), f), morning = hour > 4.5 && hour < 9.5 ? 0.45 : 0.1; // туман чаще утром
  const mist = (k) => (rnd((k % 100000) + 0.75) < morning ? 0.55 + 0.45 * q(k) : 0);
  return { cloud: cloud * cloud, fog: mixN(mist(i - 1), mist(i), f) };
}
// Насколько мокрая дорога: намокает за полминуты дождя, сохнет две с половиной минуты после него
export function wetAt(now) {
  let w = 0;
  for (let k = 0; k <= 15; k++) w = Math.max(w, rainAt(now - k * 10000) * (k < 1 ? 0.35 : k < 2 ? 0.7 : k < 3 ? 1 : 1 - (k - 3) / 12));
  return w;
}

// ---------- испытания ----------
// speed — радар на дороге, drift — участок заноса, sprint — заезд на время, drag — разгон по прямой
const EVENTS = [
  { id: 's1', type: 'speed', name: tr('Радар «Большой проспект»'), at: [560, 400], goal: [110, 150, 190] },
  { id: 's2', type: 'speed', name: tr('Радар «Мост»'), at: [-1480, 935], goal: [150, 190, 225] },
  { id: 's3', type: 'speed', name: tr('Радар «Западное шоссе»'), at: [-1800, 200], goal: [160, 200, 235] },
  { id: 's4', type: 'speed', name: tr('Радар «Северное шоссе»'), at: [560, -335], goal: [160, 200, 235] },
  { id: 's5', type: 'speed', name: tr('Радар «Набережная»'), at: [500, 940], goal: [140, 180, 220] },
  { id: 's6', type: 'speed', name: tr('Радар «Лес»'), at: [1150, -20], goal: [100, 130, 160] },
  { id: 's7', type: 'speed', name: tr('Радар «Полоса»'), at: [-560, 500], goal: [150, 185, 215] },
  { id: 'd1', type: 'drift', name: tr('Дрифт «Шпильки пика»'), from: [-640, -880], to: [-820, -1270], goal: [350, 900, 1800] },
  { id: 'd2', type: 'drift', name: tr('Дрифт «Вершина»'), from: [170, -1500], to: [690, -1240], goal: [350, 900, 1800] },
  { id: 'd3', type: 'drift', name: tr('Дрифт «Спуск»'), from: [650, -1080], to: [700, -540], goal: [350, 900, 1800] },
  { id: 'd4', type: 'drift', name: tr('Дрифт «Каньон»'), from: [-1430, -60], to: [-1080, 40], goal: [250, 700, 1400] },
  { id: 'd5', type: 'drift', name: tr('Дрифт «Портовый»'), from: [900, 735], to: [1620, 640], goal: [250, 700, 1400] },
  { id: 'r1', type: 'sprint', name: tr('Городской спринт'), from: [-240, 805], to: [720, 130], via: [[240, 805], [240, 400]] },
  { id: 'r2', type: 'sprint', name: tr('Подъём на пик'), from: [-700, -560], to: [520, -1330] },
  { id: 'r3', type: 'sprint', name: tr('Вдоль океана'), from: [700, 942], to: [-1740, 560], via: [[-300, 950]] },
  { id: 'r4', type: 'sprint', name: tr('Лесная тропа'), from: [1470, -430], to: [520, -1330], via: [[1330, -1300]] },
  { id: 'r5', type: 'sprint', name: tr('Дно каньона'), from: [-900, 190], to: [-1810, 60], via: [[-1110, -390]] },
  { id: 'r6', type: 'sprint', name: tr('Большое кольцо'), from: [240, 948], to: [-30, 955], via: [[780, 945], [1830, 120], [200, -340], [-1810, 60], [-1080, 1010]] },
  { id: 'g1', type: 'drag', name: tr('Драг 402 м'), from: [-1300, 500], to: [-898, 500] },
];
// испытания Душанбе: на длинных прямых — радары, по проспектам — заезды
function cityEvents(T) {
  const L = [...T.roads].filter((R) => R.name && R.r >= 3).sort((a, b) => b.to - b.from - (a.to - a.from)), out = [], used = new Set();
  for (const R of L) {
    if (used.has(R.name) || out.length > 9) continue;
    used.add(R.name);
    const m = (R.from + R.to) >> 1, p = T.pts[m], a = T.pts[R.from + 4], b = T.pts[R.to - 5], n = out.length;
    if (n < 4) out.push({ id: 'ts' + n, type: 'speed', name: `${tr('Радар')} «${R.name}»`, at: [p.x, p.z], goal: [80, 110, 140] });
    else if (R.to - R.from > 90) out.push({ id: 'tr' + n, type: 'sprint', name: R.name, from: [a.x, a.z], to: [b.x, b.z] });
  }
  return out;
}
const COLORS = { speed: 0xff4d5e, drift: 0xb86bff, sprint: 0x35d07f, drag: 0xff9a2e, garage: 0xffc61a, shard: 0x36d6ff };
const LETTER = { speed: tr('Р'), drift: tr('Д'), sprint: tr('З'), drag: '4' };
const STAR_COINS = [150, 300, 600]; // за каждую новую звезду
const stars = (n) => '★'.repeat(n) + '☆'.repeat(3 - n);

export class Free {
  // api: { scene, hud, phys, addCoins, coins, openShop, inShop, remotes, engine, respawnAt }
  constructor(api) {
    this.api = api;
    this.on = false;
    this.sun = new THREE.Vector3(0, 1, 0);
    this.light = { sun: new THREE.Color(), sky: new THREE.Color(), ground: new THREE.Color(), fog: new THREE.Color(), fogSun: new THREE.Color(), power: 1, hemi: 1 };
    try {
      this.save = JSON.parse(localStorage.getItem('nr_free')) || {};
    } catch {
      this.save = {};
    }
    this.save.best ||= {};
    this.save.found ||= [];
    this.save.km ||= 0;
    this.headAuto = true;
    this.view = null; // открытая карта: { x, z, k }
    this.bindMap();
    $('freeBtn').onclick = () => this.use();
    $('mapClose').onclick = () => this.showMap(false);
  }

  start(track, world) {
    this.stop();
    Object.assign(this, { on: true, track, world, active: null, target: null, path: null, clean: 0, hitT: 0, district: '', hold: 0, near: null, driftBank: 0, last: null });
    $('freeHud').classList.remove('hidden');
    document.body.classList.add('free');
    this.events = (track.def.city ? cityEvents(track) : EVENTS).map((e) => {
      const p = (q) => { const i = track.nearestGlobal(...q).best; return i; };
      const o = { ...e };
      if (e.at) (o.i = p(e.at)), (o.pos = track.pts[o.i]);
      else {
        o.pos = track.pts[p(e.from)].clone();
        if (e.type === 'drag') (o.pos.set(e.from[0], 0, e.from[1]), (o.end = new THREE.Vector3(e.to[0], 0, e.to[1])));
        else {
          const stops = [e.from, ...(e.via || []), e.to];
          o.route = [];
          for (let k = 0; k < stops.length - 1; k++) o.route.push(...track.route(...stops[k], ...stops[k + 1]).slice(k ? 1 : 0));
          o.end = track.pts[o.route[o.route.length - 1]];
          o.len = o.route.length * 4;
          if (e.type === 'sprint') {
            // время на медаль считаем по самой трассе: в поворотах медленнее
            let t = 0;
            for (const i of o.route) t += 4 / Math.min(e.id === 'r1' ? 34 : 52, Math.sqrt(27 / Math.max(0.0096, Math.abs(track.curv[i]))) * (track.roads[track.road[i]]?.dirt ? 0.8 : 1));
            o.goal = [t * 1.75, t * 1.42, t * 1.2].map((x) => Math.round(x));
          }
        }
        if (e.type === 'drag') o.goal = [13.5, 12, 11];
      }
      o.pos.y ||= track.groundAt(o.pos.x, o.pos.z);
      return o;
    });
    // светящиеся осколки: разбросаны по дорогам, каждый — монеты один раз
    this.shards = [];
    for (let k = 0; k < 40; k++) {
      let i = Math.floor(rnd(k * 3.7 + 1) * track.N);
      while (track.road[i] < 0 || track.crossR[i]) i = (i + 7) % track.N;
      const off = (rnd(k * 5.1) - 0.5) * 2 * (track.roads[track.road[i]].half - 2), p = track.at(i, off, 1.1);
      this.shards.push({ k, p });
    }
    this.buildMarks();
    this.buildMapImage();
    this.route(null);
    this.coinsText();
  }
  stop() {
    if (!this.on) return;
    this.on = false;
    this.showMap(false);
    $('freeHud').classList.add('hidden');
    $('freeBtn').classList.add('hidden');
    $('evBox').classList.add('hidden');
    document.body.classList.remove('free');
    this.marks.removeFromParent();
    this.marks.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); if (o.isInstancedMesh) o.dispose(); });
  }

  // ---------- столбы света над испытаниями, осколки и стрелки маршрута ----------
  buildMarks() {
    const g = (this.marks = new THREE.Group()), pil = new THREE.CylinderGeometry(4.2, 4.2, 26, 28, 1, true).translate(0, 13, 0), a = pil.attributes.position, col = new Float32Array(a.count * 4);
    for (let i = 0; i < a.count; i++) col.set([1, 1, 1, a.getY(i) > 13 ? 0 : 0.42], i * 4);
    pil.setAttribute('color', new THREE.BufferAttribute(col, 4));
    for (const e of [...this.events, ...this.track.garages.map((x) => ({ type: 'garage', pos: new THREE.Vector3(x.x + Math.sin(x.yaw) * 17, x.y, x.z + Math.cos(x.yaw) * 17) }))]) {
      if (e.type === 'speed') {
        // радар: стойка с камерой у обочины и линия поперёк дороги
        const R = this.track.roads[this.track.road[e.i]], w = R.half, m = new THREE.Mesh(new THREE.PlaneGeometry(w * 2, 1.4).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ toneMapped: false, color: COLORS.speed, transparent: true, opacity: 0.75, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 }));
        const t = this.track.tan[e.i];
        m.position.copy(e.pos).y += 0.06;
        m.rotation.y = Math.atan2(t.x, t.z);
        const cam = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.9, 0.7), new THREE.MeshLambertMaterial({ color: 0x20252b, emissive: 0x661018 }));
        cam.position.copy(this.track.at(e.i, w + 2.8, 3.4));
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 4.4, 8), new THREE.MeshLambertMaterial({ color: 0x8d97a0 }));
        pole.position.copy(this.track.at(e.i, w + 2.8, 1.2));
        g.add(m, cam, pole);
        continue;
      }
      const m = new THREE.Mesh(pil, new THREE.MeshBasicMaterial({ toneMapped: false, color: COLORS[e.type], vertexColors: true, transparent: true, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
      m.position.copy(e.pos);
      e.mark = m;
      if (e.type === 'garage') m.scale.set(0.55, 0.8, 0.55);
      g.add(m);
    }
    this.shardMesh = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.75), new THREE.MeshBasicMaterial({ toneMapped: false, color: COLORS.shard, transparent: true, opacity: 0.9 }), this.shards.length);
    this.shardMesh.frustumCulled = false;
    // стрелки GPS лежат на дороге перед машиной
    const s = new THREE.Shape();
    s.moveTo(0, 1.5); s.lineTo(1.7, -0.2); s.lineTo(1.7, -1.3); s.lineTo(0, 0.4); s.lineTo(-1.7, -1.3); s.lineTo(-1.7, -0.2);
    this.arrows = new THREE.InstancedMesh(new THREE.ShapeGeometry(s).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ toneMapped: false, color: 0x46c8ff, transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -7 }), 26);
    this.arrows.frustumCulled = false;
    this.arrows.count = 0;
    g.add(this.shardMesh, this.arrows);
    this.finishMark = new THREE.Mesh(pil, new THREE.MeshBasicMaterial({ toneMapped: false, color: 0xffffff, vertexColors: true, transparent: true, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    this.finishMark.visible = false;
    this.finishMark.scale.set(2.2, 1.6, 2.2);
    g.add(this.finishMark);
    this.api.scene.add(g);
  }

  static hour = hourAt;
  // ---------- время и погода ----------
  // возвращает настройки света; небо, окна и мокрый асфальт меняет сам
  mood(now, rainOff) {
    const h = (this.hour = hourAt(now + (this.shift || 0))), k = Math.max(0, KEYS.findIndex((q, i) => i < KEYS.length - 1 && h >= q[0] && h < KEYS[i + 1][0])), a = KEYS[k], b = KEYS[k + 1], t = (h - a[0]) / (b[0] - a[0]), L = this.light;
    const rain = (this.rain = rainOff ? 0 : this.forceRain ?? rainAt(now)), S = skyAt(now, h), fog = (this.fog = rainOff ? 0 : this.forceFog ?? S.fog * (1 - rain)), cloud = this.forceRain === undefined ? S.cloud : 0, grey = Math.max(rain * 0.75, fog * 0.5, cloud * 0.4);
    if (!(Math.abs(now - this.wetT) < 500)) (this.wetT = now), (this.wetGoal = this.forceWet ?? (this.forceRain !== undefined ? this.forceRain : wetAt(now)));
    this.wet = rainOff ? 0 : (this.wet ?? this.wetGoal) + (this.wetGoal - (this.wet ?? this.wetGoal)) * 0.02;
    blend(L.sun, a[5], b[5], t);
    L.power = mixN(a[6], b[6], t) * (1 - grey * 0.75);
    blend(L.sky, a[7], b[7], t);
    blend(L.ground, a[8], b[8], t);
    L.hemi = mixN(a[9], b[9], t) * (1 - grey * 0.18);
    const night = (this.night = mixN(a[10], b[10], t));
    MOOD.night.value = Math.max(night, grey * 0.35);
    MOOD.wet.value = this.wet;
    // настоящий путь солнца над Душанбе; после заката его сменяет луна с другой стороны неба
    this.air ??= new Atmosphere();
    this.sunT ??= new THREE.Vector3();
    sunAt(this.sunT, h);
    const up = this.sunT.y > -0.035;
    if (up) this.sun.copy(this.sunT);
    else sunAt(this.sun, h, 11.4), (this.sun.y = Math.max(0.28, this.sun.y));
    this.sun.y = Math.max(0.07, this.sun.y);
    this.sun.normalize();
    L.power = mixN(a[6], b[6], t) * (1 - grey * 0.75) * (up ? step(-0.03, 0.1, this.sunT.y) : step(0.035, 0.16, -this.sunT.y));
    this.air.update(this.sunT.y, 1.1 + cloud * 0.8 + rain * 1.4 + fog * 2);
    const u = this.world.skyMesh.material.uniforms, dull = night > 0.6 ? 0x141a28 : 0x9aa6b2;
    for (const [n, i] of [['uTop', 1], ['uMid', 2], ['uLow', 3], ['uCloud', 4]]) blend(u[n].value, a[i], b[i], t).lerp(cA.setHex(dull), grey * 0.8);
    u.uSun.value.copy(this.sun);
    u.uCover.value = mixN(mixN(0.36, 0.86, cloud), 1, Math.max(rain, fog * 0.7));
    u.uStars.value = night * (1 - grey) * (1 - Math.min(1, fog * 1.5));
    u.uWarm.value = h > 17 && h < 20 ? 1 : 0;
    // пока солнце над горизонтом, цвет неба даёт расчёт рассеяния; ночью — палитра с луной и звёздами
    const day2 = this.air.ready ? step(-0.2, -0.02, this.sunT.y) : 0, K = day2 * (1 - grey * 0.75) * (1 - fog * 0.8), A = this.air;
    u.uAtm.value = A.tex;
    u.uAtmK.value = K;
    u.uSunT.value.copy(this.sunT);
    u.uCity.value = night * (this.track?.def?.city ? 1 : 0.4) * (1 - fog);
    if (K > 0) u.uTop.value.lerp(A.at(cA, 0.5, 0.9), K), u.uMid.value.lerp(A.at(cA, 0.5, 0.3), K), u.uLow.value.lerp(A.at(cA, 0.55, 0.012), K);
    const gold = step(0.34, 0.03, this.sunT.y) * step(-0.16, -0.01, this.sunT.y) * K;
    if (gold > 0) u.uLow.value.lerp(cA.copy(u.uLow.value).multiply(cB.setRGB(1.38, 0.8, 0.68)), gold * 0.8); // тот же оттенок у дымки и отражений
    if (fog > 0.01) u.uTop.value.lerp(cA.setHex(0xaab8c4).multiplyScalar(mixN(1, 0.05, night)), fog * 0.6);
    L.fogSun.copy(u.uLow.value).lerp(A.at(cA, 0.04, 0.012), K * 0.85);
    MOOD.hour.value = h;
    MOOD.cover.value = mixN(mixN(0.3, 0.68, cloud), 1, Math.min(1, rain * 1.5));
    MOOD.wind.value.set(((now % 86400000) / 1000) * 7, ((now % 86400000) / 1000) * 3.2);
    MOOD.shade.value = this.shadeOn === false ? 0 : 0.42 * step(0.05, 0.3, this.sunT.y) * (1 - rain * 0.8) * (1 - fog);
    this.dark = grey;
    L.fog.copy(u.uLow.value).lerp(u.uMid.value, 0.35);
    MOOD.sky.value.copy(u.uLow.value).lerp(u.uMid.value, 0.5);
    const w = this.world.water.material.uniforms;
    this.water0 ??= { uDeep: w.uDeep.value.clone(), uShal: w.uShal.value.clone() };
    const dim = mixN(1, 0.1, night) * (1 - grey * 0.4);
    w.uDeep.value.copy(this.water0.uDeep).multiplyScalar(dim);
    w.uShal.value.copy(this.water0.uShal).multiplyScalar(dim);
    w.uSky.value.copy(u.uMid.value);
    w.uLow.value.copy(u.uLow.value);
    w.uSun.value.copy(this.sun);
    // дальность: в дождь видно хуже
    L.near = mixN(mixN(330, 140, rain), 6, fog);
    L.far = mixN(mixN(1900, 1100, rain), mixN(520, 240, fog), Math.min(1, fog * 1.4));
    if (fog > 0.01) L.fogSun.lerp(cB.setHex(0xd6d2c8).multiplyScalar(mixN(1, 0.09, night)), fog * 0.8), L.fog.lerp(cA.setHex(0xc9d0d4).multiplyScalar(mixN(1, 0.09, night)), fog * 0.8), u.uLow.value.lerp(cA, fog * 0.9), u.uMid.value.lerp(cA, fog * 0.7);
    return L;
  }

  // ---------- каждый кадр ----------
  update(dt, now, inp) {
    const { phys, hud } = this.api, p = this.api.at(), v = Math.hypot(phys.vx, phys.vz), T = this.track;
    // район и часы
    this.slow = (this.slow || 0) + dt;
    if (this.slow > 0.25) {
      this.slow = 0;
      let d = T.district(p.x, p.z);
      if (T.def.city) {
        // в городе показываем улицу, по которой едешь
        const o = T.nearest(p.x, p.z), R = o && T.roads[T.road[o.i]];
        if (R?.name && o.d < R.half + 2) d = R.name;
        if (d !== this.maybe) (this.maybe = d), (this.maybeT = 0);
        if ((this.maybeT += 0.25) < 1) d = this.district || d; // перекрёсток проехали — не мигаем чужим названием
      }
      if (d !== this.district) (this.district = d), hud.message(d, 2200);
      const h = this.hour, mm = Math.floor((h % 1) * 60);
      $('fhClock').textContent = `${String(Math.floor(h)).padStart(2, '0')}:${String(mm - (mm % 5)).padStart(2, '0')}`;
      $('fhWeather').textContent = this.rain > 0.72 ? tr('Ливень') : this.rain > 0.2 ? tr('Дождь') : this.fog > 0.3 ? tr('Туман') : this.night > 0.6 ? tr('Ночь') : this.wet > 0.25 ? tr('После дождя') : cloudy(now, this) ? tr('Облачно') : tr('Ясно');
      if (this.target) this.guide(p);
    }
    // пешком: ни наград за езду, ни испытаний
    if (this.api.onFoot()) return (this.near = null), (this.last = null), this.ask('');
    if (this.api.drift() < (this.paid || 0)) this.paid = 0; // занос сорвался ударом
    // утонул — возвращаем на дорогу
    if (p.y < -1.1) return this.api.respawnAt(p.x, p.z, tr('Машину достали из воды'));
    this.reward(dt, v);
    this.near = null;
    let ask = '';
    // гараж
    for (const g of this.world.garages) {
      const [u, w] = g.into(p.x, p.z);
      if (Math.abs(u) < 5 && w > -8 && w < 7) {
        this.near = { type: 'garage', g };
        if (v < 3) ask = tr('Тюнинг и ремонт');
      }
    }
    // заправка: остановись под навесом — полный баллон нитро
    for (const g of T.stations) if (Math.hypot(g.x - p.x, g.z - p.z) < 11) {
      if (v < 6 && phys.nitro < 0.97) (phys.nitro = 1), hud.message(tr('Нитро заправлено'), 1600);
      else if (v >= 6) ask = '';
    }
    // испытания
    const E = this.active;
    if (E) this.run(E, dt, now, p, v);
    else
      for (const e of this.events) {
        if (e.type === 'speed') {
          const s = this.last ? (p.x - e.pos.x) * T.tan[e.i].x + (p.z - e.pos.z) * T.tan[e.i].z : 0, s0 = this.last ? (this.last.x - e.pos.x) * T.tan[e.i].x + (this.last.z - e.pos.z) * T.tan[e.i].z : 0;
          if (s * s0 < 0 && Math.abs(s - s0) < 12 && Math.hypot(p.x - e.pos.x, p.z - e.pos.z) < 18) this.radar(e, v * 3.6);
          continue;
        }
        const d = Math.hypot(p.x - e.pos.x, p.z - e.pos.z);
        e.mark.visible = d > 7; // внутри столба он только мешает смотреть
        if (e.type === 'drift') {
          if (d < 11 && v > 7 && now > (e.wait || 0)) this.begin(e, now);
        } else if (d < 6.5) {
          this.near = e;
          if (v < 3) ask = tr`${e.name}: старт`;
        }
      }
    // осколки
    this.spin = (this.spin || 0) + dt;
    let k = 0;
    const m = (this.m4 ??= new THREE.Matrix4()), q = (this.q ??= new THREE.Quaternion()), one = (this.one ??= new THREE.Vector3(1, 1, 1)), up = (this.up ??= new THREE.Vector3(0, 1, 0)), pv = (this.pv ??= new THREE.Vector3());
    q.setFromAxisAngle(up, this.spin * 1.6);
    for (const s of this.shards) {
      if (this.save.found.includes(s.k)) continue;
      if (Math.hypot(s.p.x - p.x, s.p.z - p.z) < 2.6 && Math.abs(s.p.y - p.y) < 3) {
        this.save.found.push(s.k);
        const n = this.save.found.length;
        this.pay(100, tr`Осколок ${n} из ${this.shards.length}`, { kind: 'mission', id: 'shard' + s.k });
        if (n === this.shards.length) this.pay(3000, tr('Все осколки найдены!'), null);
        continue;
      }
      pv.copy(s.p).y += Math.sin(this.spin * 2 + s.k) * 0.15;
      this.shardMesh.setMatrixAt(k++, m.compose(pv, q, one));
    }
    this.shardMesh.count = k;
    this.shardMesh.instanceMatrix.needsUpdate = true;
    this.last = { x: p.x, z: p.z };
    this.ask(this.api.inShop() ? '' : ask);
  }
  ask(t) {
    const b = $('freeBtn');
    if (b.dataset.t === t) return;
    b.dataset.t = t;
    b.querySelector('span').textContent = t;
    b.classList.toggle('hidden', !t);
  }
  use() {
    if (!this.on || this.api.inShop()) return;
    if (this.active && this.active.type !== 'drift') return this.end(false, tr('Заезд отменён'));
    if (Math.hypot(this.api.phys.vx, this.api.phys.vz) > 4 || !this.near) return;
    if (this.near.type === 'garage') return this.api.openShop(this.near.g);
    this.begin(this.near, this.api.now());
  }

  // ---------- награды ----------
  // info — что произошло: по нему сервер сам решает, сколько начислить
  pay(n, why, info) {
    this.api.addCoins(n, info);
    localStorage.setItem('nr_free', JSON.stringify(this.save));
    this.api.hud.message(tr`${why}: +${n} монет`, 2200);
    this.coinsText();
  }
  coinsText() {
    $('fhCoins').textContent = this.api.coins();
  }
  reward(dt) {
    // путь — по настоящему перемещению машины; телепорт (возврат на дорогу, старт заезда) не считается
    const { phys } = this.api, q = phys.pos, go = this.at ? Math.hypot(q.x - this.at.x, q.z - this.at.z) : 0;
    this.at = { x: q.x, z: q.z };
    if (go > 100 * dt + 1.5 || dt <= 0) return;
    const v = go / dt;
    // километр без ударов — монеты
    if (phys.wallHit > 5) this.clean = 0;
    if (v > 6) {
      this.clean += go;
      this.save.km += go / 1000;
      if (this.clean > 1000) (this.clean -= 1000), this.pay(50, tr('Чистый километр'), { kind: 'km' });
    }
  }
  // занос закончился: очки → монеты
  // paid — часть заноса, за которую уже заплатило испытание (или начатая до него): второй раз не платим
  drifted(pts) {
    if (!this.on) return;
    pts = Math.max(0, pts - (this.paid || 0));
    this.paid = 0;
    if (this.active?.type === 'drift') return void (this.active.pts += pts);
    const c = Math.min(400, Math.floor(pts / 20));
    if (c >= 10) this.pay(c, tr`Дрифт ${Math.round(pts)}`, { kind: 'drift', n: c });
  }
  result(e, value, better, text) {
    const n = e.goal.filter((g) => (better > 0 ? value >= g : value <= g)).length, was = this.save.best[e.id], best = was === undefined ? true : better > 0 ? value > was.v : value < was.v, had = was?.n || 0;
    const t = this.api.now(), again = t - (e.lastPay || 0) > 45000; // кататься туда-сюда через радар ради монет нельзя
    if (again) e.lastPay = t;
    let coins = n && again ? 40 * n : 0; // повтор тоже приносит немного
    for (let k = had; k < n; k++) coins += STAR_COINS[k];
    if (best) this.save.best[e.id] = { v: value, n: Math.max(n, had) };
    if (coins) this.pay(coins, e.name, { kind: 'mission', id: e.id, stars: n, v: value });
    this.api.hud.center(`${stars(n)}\n${text}`, 3200, 'small');
    if (best && was) this.api.hud.message(tr('Новый рекорд!'), 2000);
    localStorage.setItem('nr_free', JSON.stringify(this.save));
  }
  radar(e, kmh) {
    this.result(e, Math.round(kmh), 1, tr`${Math.round(kmh)} км/ч`);
  }

  // ---------- заезд ----------
  begin(e, now) {
    this.active = e;
    e.mark.visible = false;
    e.pts = 0;
    this.paid = this.api.drift(); // занос, начатый до испытания, в его счёт не идёт
    e.t0 = e.type === 'drift' ? now : now + 3000;
    e.k = 0;
    e.off = 0;
    e.hitsAt = 0;
    $('evBox').classList.remove('hidden');
    $('evName').textContent = e.name;
    this.finishMark.visible = true;
    this.finishMark.position.copy(e.end);
    if (e.type !== 'drag') this.route(e.route, true);
    if (e.type === 'drift') this.api.hud.message(tr('Дрифтуй до белого столба!'), 2200);
    if (e.type !== 'drift') {
      const T = this.track, P = this.api.phys, a = e.type === 'drag' ? new THREE.Vector3(1, 0, 0) : T.pts[e.route[4]].clone().sub(T.pts[e.route[0]]);
      P.reset(e.pos, Math.atan2(a.x, a.z));
      this.api.camera(P.yaw);
    }
  }
  // машина стоит, пока идёт отсчёт
  get locked() {
    return this.on && this.active && this.active.type !== 'drift' && this.api.now() < this.active.t0;
  }
  run(e, dt, now, p, v) {
    const { hud } = this.api, left = e.t0 - now;
    if (left > 0) {
      const n = String(Math.ceil(left / 1000));
      if (this.count !== n) hud.center((this.count = n), 900);
      $('evInfo').textContent = tr('На старт…');
      return;
    }
    if (this.count) (this.count = ''), hud.center(tr('ВПЕРЁД!'), 700);
    const t = (now - e.t0) / 1000, d = Math.hypot(p.x - e.end.x, p.z - e.end.z);
    if (e.type === 'drift') {
      const live = e.pts + Math.max(0, this.api.drift() - (this.paid || 0));
      $('evInfo').textContent = tr`${Math.round(live)} очков · до финиша ${Math.round(d)} м`;
      e.off = v < 2 ? e.off + dt : 0;
      if (d < 13) {
        this.end(true);
        this.paid = this.api.drift();
        return this.result(e, Math.round(live), 1, tr`${Math.round(live)} очков`);
      }
      if (e.off > 5 || t > 150) this.end(false, tr('Дрифт-участок покинут'));
      return;
    }
    // срезать нельзя: идём по маршруту точка за точкой
    if (e.route) {
      const T = this.track;
      for (let k = e.k; k < Math.min(e.route.length, e.k + 24); k++) { const q = T.pts[e.route[k]]; if (Math.hypot(q.x - p.x, q.z - p.z) < 24) e.k = k; }
      const q = T.pts[e.route[e.k]];
      e.off = Math.hypot(q.x - p.x, q.z - p.z) > 70 ? e.off + dt : 0;
      if (e.off > 6) return this.end(false, tr('Маршрут потерян'));
    }
    $('evInfo').textContent = `${fmtTime(t * 1000)} · ${e.goal.map((g, i) => `${3 - (2 - i)}★ ${fmtTime(g * 1000).replace(/\.000$/, '')}`).join('  ')}`;
    const done = e.type === 'drag' ? p.x >= e.end.x && Math.abs(p.z - e.end.z) < 26 : d < 16 && e.k > e.route.length - 14;
    if (done) {
      this.end(true);
      this.result(e, Math.round(t * 1000) / 1000, -1, fmtTime(t * 1000));
    } else if (t > (e.len ? e.len / 6 : 60)) this.end(false, tr('Время вышло'));
  }
  end(ok, text) {
    const e = this.active;
    this.active = null;
    e.wait = this.api.now() + 9000;
    this.finishMark.visible = false;
    $('evBox').classList.add('hidden');
    this.route(null);
    if (!ok) this.api.hud.message(text, 2200);
  }

  // ---------- GPS ----------
  route(list, fixed = false) {
    this.path = list;
    this.fixed = fixed;
    this.pathK = 0;
    if (!list) this.arrows && (this.arrows.count = 0);
  }
  setTarget(x, z, name) {
    this.target = x === null ? null : { x, z, name };
    if (!this.target) return this.active || this.route(null);
    this.guide(this.api.phys.pos);
  }
  guide(p) {
    const t = this.target;
    if (Math.hypot(t.x - p.x, t.z - p.z) < 28) {
      this.target = null;
      if (!this.active) this.route(null);
      return this.api.hud.message(tr('Ты на месте'), 1800);
    }
    if (this.active) return;
    // съехал с маршрута — строим заново
    const l = this.path;
    if (l) {
      let b = 1e9;
      for (let k = Math.max(0, this.pathK - 6); k < Math.min(l.length, this.pathK + 40); k++) { const q = this.track.pts[l[k]], d = Math.hypot(q.x - p.x, q.z - p.z); if (d < b) (b = d), (this.pathK = k); }
      if (b < 45) return;
    }
    this.route(this.track.route(p.x, p.z, t.x, t.z));
  }
  drawArrows(p) {
    const l = this.path, T = this.track;
    if (!l || l.length < 3) return void (this.arrows.count = 0);
    let k = this.active ? this.active.k || 0 : this.pathK, n = 0;
    const m = this.m4, q = this.q2 ??= new THREE.Quaternion(), pv = this.pv;
    for (let a = Math.ceil((k + 3) / 3) * 3; a < Math.min(l.length - 1, k + 72) && n < 26; a += 3) {
      const A = T.pts[l[a]], B = T.pts[l[a + 1]], dx = B.x - A.x, dz = B.z - A.z;
      if (dx * dx + dz * dz < 0.5) continue;
      q.setFromUnitVectors(this.fz ??= new THREE.Vector3(0, 0, 1), (this.dir ??= new THREE.Vector3()).set(dx, B.y - A.y, dz).normalize());
      this.arrows.setMatrixAt(n++, m.compose(pv.copy(A).setY(A.y + 0.12), q, this.one));
    }
    this.arrows.count = n;
    this.arrows.instanceMatrix.needsUpdate = true;
  }

  // ---------- карта ----------
  buildMapImage() {
    const S = 1400, k = S / (SIZE * 2), c = document.createElement('canvas'), g = c.getContext('2d'), T = this.track, X = (x) => (x + SIZE) * k;
    c.width = c.height = S;
    const im = g.createImageData(S / 4, S / 4);
    for (let j = 0; j < S / 4; j++)
      for (let i = 0; i < S / 4; i++) {
        const x = (i * 4 + 2) / k - SIZE, z = (j * 4 + 2) / k - SIZE, y = T.terrain(x, z), q = (j * (S / 4) + i) * 4;
        let col;
        if (y < T.water) col = [38, 92, 128];
        else {
          const hx = T.terrain(x + 12, z), lit = Math.max(0.6, Math.min(1.4, 1 + (y - hx) * 0.05));
          const cv = T.def.city ? T.def.coverAt(x, z) : -1, base = cv >= 0 ? (cv === 2 || cv === 3 ? [58, 124, 156] : cv === 1 ? [72, 104, 62] : [92, 92, 88]) : x < -860 && z < 430 && z > -620 ? [128, 84, 56] : z > 985 ? [176, 158, 112] : x > -380 && x < 870 && z > 60 && z < 905 ? [74, 78, 84] : y > 170 ? [214, 220, 226] : z < -620 ? [96, 102, 94] : [72, 98, 62];
          col = base.map((q) => q * lit);
        }
        im.data.set([...col, 255], q);
      }
    const t = document.createElement('canvas');
    t.width = t.height = S / 4;
    t.getContext('2d').putImageData(im, 0, 0);
    g.imageSmoothingQuality = 'high';
    g.drawImage(t, 0, 0, S, S);
    g.fillStyle = 'rgba(210,214,220,.4)';
    for (const b of T.buildings) { g.save(); g.translate(X(b.x), X(b.z)); g.rotate(-b.yaw); g.fillRect((-b.w / 2) * k, (-b.d / 2) * k, b.w * k, b.d * k); g.restore(); }
    g.lineCap = g.lineJoin = 'round';
    for (const pass of [0, 1])
      for (const R of T.roads) {
        g.beginPath();
        for (let i = R.from; i < R.to; i += 2) g.lineTo(X(T.pts[i].x), X(T.pts[i].z));
        if (R.loop) g.closePath();
        else g.lineTo(X(T.pts[R.to - 1].x), X(T.pts[R.to - 1].z));
        const w = { hw: 9, ave: 7.5, st: 5, road: 5.5, pass: 5, dirt: 4 }[R.k];
        g.lineWidth = pass ? w - 2 : w + 1.5;
        g.strokeStyle = pass ? (R.k === 'hw' ? '#ffd66b' : R.dirt ? '#c8a878' : '#ffffff') : '#14161a';
        g.stroke();
      }
    this.img = c;
    this.k = k;
  }
  icons() {
    const l = [];
    for (const e of this.events) l.push({ x: e.pos.x, z: e.pos.z, c: COLORS[e.type], t: LETTER[e.type], e, name: e.name, n: this.save.best[e.id]?.n || 0 });
    for (const q of this.track.garages) l.push({ x: q.x + Math.sin(q.yaw) * 17, z: q.z + Math.cos(q.yaw) * 17, c: COLORS.garage, t: tr('Г'), name: q.name });
    return l;
  }
  // g — холст, (cx, cz) — центр, s — пикселей на метр, w и h — размер
  paint(g, w, h, cx, cz, s, big, cars) {
    const k = this.k, X = (x) => w / 2 + (x - cx) * s, Z = (z) => h / 2 + (z - cz) * s;
    g.fillStyle = '#265c80';
    g.fillRect(0, 0, w, h);
    g.drawImage(this.img, X(-SIZE), Z(-SIZE), SIZE * 2 * s, SIZE * 2 * s);
    const u = big ? Math.max(1, w / 900) : w / 190;
    if (this.path) {
      g.beginPath();
      for (let i = this.active ? this.active.k || 0 : this.pathK; i < this.path.length; i += 2) { const p = this.track.pts[this.path[i]]; g.lineTo(X(p.x), Z(p.z)); }
      g.strokeStyle = '#46c8ff';
      g.lineWidth = 5 * u;
      g.lineJoin = 'round';
      g.stroke();
    }
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    if (big && this.track.def.city) this.streetNames(g, X, Z, u, s, w, h);
    for (const o of this.icons()) {
      const x = X(o.x), z = Z(o.z), r = (big ? 13 : 8) * u;
      if (x < -20 || z < -20 || x > w + 20 || z > h + 20) continue;
      g.beginPath();
      g.arc(x, z, r, 0, 7);
      g.fillStyle = '#' + o.c.toString(16).padStart(6, '0');
      g.fill();
      g.lineWidth = 2 * u;
      g.strokeStyle = '#14161a';
      g.stroke();
      g.fillStyle = '#14161a';
      g.font = `800 ${r * 1.25}px "NR", sans-serif`;
      g.fillText(o.t, x, z + r * 0.08);
      if (big && o.e) {
        g.font = `800 ${11 * u}px "NR", sans-serif`;
        g.fillStyle = '#ffc61a';
        g.fillText(stars(o.n), x, z + r + 9 * u);
      }
    }
    if (this.target) {
      g.beginPath();
      g.arc(X(this.target.x), Z(this.target.z), 8 * u, 0, 7);
      g.strokeStyle = '#ff4d5e';
      g.lineWidth = 4 * u;
      g.stroke();
    }
    for (const c of cars) {
      const x = X(c.x), z = Z(c.z);
      if (c.me) {
        g.save();
        g.translate(x, z);
        g.rotate(Math.PI - c.yaw);
        g.beginPath();
        g.moveTo(0, -12 * u); g.lineTo(8 * u, 9 * u); g.lineTo(0, 4 * u); g.lineTo(-8 * u, 9 * u);
        g.closePath();
        g.fillStyle = '#ffc61a';
        g.fill();
        g.lineWidth = 2.5 * u;
        g.strokeStyle = '#14161a';
        g.stroke();
        g.restore();
        continue;
      }
      g.beginPath();
      g.arc(x, z, 6 * u, 0, 7);
      g.fillStyle = c.color;
      g.fill();
      g.lineWidth = 2 * u;
      g.strokeStyle = '#fff';
      g.stroke();
      if (big) { g.font = `800 ${13 * u}px "NR", sans-serif`; g.lineWidth = 4 * u; g.strokeStyle = '#14161a'; g.strokeText(c.name, x, z - 15 * u); g.fillStyle = '#fff'; g.fillText(c.name, x, z - 15 * u); }
    }
  }
  // названия улиц вдоль дорог; чем крупнее карта, тем больше улиц подписано
  streetNames(g, X, Z, u, s, w, h) {
    const T = this.track, px = 11 * u, taken = [];
    g.font = `800 ${px}px "NR", sans-serif`;
    g.lineJoin = 'round';
    for (const R of [...T.roads].sort((a, b) => b.r - a.r || b.to - b.from - (a.to - a.from))) {
      if (!R.name || R.r < (s > 0.9 * (devicePixelRatio || 1) ? 1 : s > 0.45 ? 2 : 3)) continue;
      const m = (R.from + R.to) >> 1, p = T.pts[m], t = T.tan[m], x = X(p.x), y = Z(p.z), W = g.measureText(R.name).width;
      if (x < 0 || y < 0 || x > w || y > h || (R.to - R.from) * 4 * s < W * 0.8 || taken.some((q) => Math.hypot(q[0] - x, q[1] - y) < (q[2] + W) * 0.42 + px)) continue;
      taken.push([x, y, W]);
      let a = Math.atan2(t.z, t.x);
      if (Math.abs(a) > Math.PI / 2) a += Math.PI;
      g.save();
      g.translate(x, y);
      g.rotate(a);
      g.lineWidth = 3.5 * u;
      g.strokeStyle = '#14161a';
      g.strokeText(R.name, 0, 0);
      g.fillStyle = '#fff';
      g.fillText(R.name, 0, 0);
      g.restore();
    }
  }
  minimap(cv, cars) {
    const g = cv.getContext('2d'), p = this.api.at(), w = cv.width;
    this.paint(g, w, w, p.x, p.z, (w / 520) * (1 - Math.min(0.35, Math.abs(this.api.phys.fwd) / 190)), false, cars);
  }
  showMap(on) {
    if (on === !$('worldMap').classList.contains('hidden')) return;
    $('worldMap').classList.toggle('hidden', !on);
    if (!on) return void (this.view = null);
    const p = this.api.at();
    this.view = { x: p.x, z: p.z, s: 0.32 };
    this.drawMap();
  }
  drawMap() {
    if (!this.view) return;
    const cv = $('wmCanvas'), r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), w = Math.round(r.width * d), h = Math.round(r.height * d);
    if (cv.width !== w || cv.height !== h) (cv.width = w), (cv.height = h);
    this.paint(cv.getContext('2d'), w, h, this.view.x, this.view.z, this.view.s * d, true, this.api.cars());
  }
  bindMap() {
    const cv = $('wmCanvas'), pt = new Map();
    let moved = 0, gap = 0;
    const world = (e) => { const r = cv.getBoundingClientRect(); return [this.view.x + (e.clientX - r.left - r.width / 2) / this.view.s, this.view.z + (e.clientY - r.top - r.height / 2) / this.view.s]; };
    const zoom = (k) => { this.view.s = Math.max(0.12, Math.min(1.6, this.view.s * k)); };
    cv.addEventListener('pointerdown', (e) => { pt.set(e.pointerId, [e.clientX, e.clientY]); cv.setPointerCapture(e.pointerId); if (pt.size === 1) moved = 0; gap = 0; });
    cv.addEventListener('pointermove', (e) => {
      const a = pt.get(e.pointerId);
      if (!a || !this.view) return;
      const dx = e.clientX - a[0], dy = e.clientY - a[1];
      pt.set(e.pointerId, [e.clientX, e.clientY]);
      moved += Math.abs(dx) + Math.abs(dy);
      if (pt.size === 1) (this.view.x = Math.max(-SIZE, Math.min(SIZE, this.view.x - dx / this.view.s))), (this.view.z = Math.max(-SIZE, Math.min(SIZE, this.view.z - dy / this.view.s)));
      else { const [p, q] = [...pt.values()], g = Math.hypot(p[0] - q[0], p[1] - q[1]); if (gap) zoom(g / gap); gap = g; }
    });
    const up = (e) => {
      const one = pt.size === 1;
      pt.delete(e.pointerId);
      if (!one || moved > 10 || !this.view || e.type === 'pointercancel') return;
      // нажали на место: рядом со значком — едем к нему, иначе просто точка на дороге; ещё раз туда же — убрать
      const [x, z] = world(e), o = this.icons().map((q) => ({ ...q, d: Math.hypot(q.x - x, q.z - z) })).sort((p, q) => p.d - q.d)[0], hit = o && o.d < 22 / this.view.s;
      if (this.target && Math.hypot(this.target.x - x, this.target.z - z) < 18 / this.view.s) return this.setTarget(null), this.note(tr('Маршрут убран'));
      const n = this.track.nearestGlobal(x, z), q = hit ? o : this.track.pts[n.best];
      this.setTarget(q.x, q.z, hit ? o.name : '');
      this.note(tr`${hit ? o.name : tr('Точка на дороге')} · ${((this.path?.length || 0) * 4 / 1000).toFixed(1)} км${hit && o.e ? ` · ${stars(o.n)}` : ''}`);
    };
    cv.addEventListener('pointerup', up);
    cv.addEventListener('pointercancel', up);
    cv.addEventListener('wheel', (e) => { e.preventDefault(); if (this.view) zoom(e.deltaY < 0 ? 1.15 : 0.87); }, { passive: false });
    $('wmIn').onclick = () => zoom(1.35);
    $('wmOut').onclick = () => zoom(0.74);
  }
  note(t) {
    $('wmNote').textContent = t;
  }
}
