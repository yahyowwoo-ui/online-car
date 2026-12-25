// Вид открытого мира: ближние участки подгружаются по ходу движения, дальние — упрощённые и видны всегда.
import { tr } from './lang.js';
import * as THREE from 'three';
import { Builder, setPalette, PAL, World } from './world.js';
import { groundMaterial, Leaves, leafMaterial, skyMaterial, waterMaterial, KIND, MOOD } from './nature.js';
import { drawTower, PLAZA } from './city.js';
import { parkedCar } from './car.js';
import { SIZE, SEA, CHUNK, CELL, GRID, noise, seeded } from './open.js';
import { greenGroup } from './flow.js';
import { Grove, groveAt } from './grove.js';
import { Props } from './props.js';
import { drawSights, peaksGeometry, PEAK_K, COVER, SIGHTS } from './dushanbe.js';

const NEAR = 430, SECTOR = 500, SECTOR_R = 1500;
import { drawHouse, drawNear, signMesh, isLow } from './houses.js';
const TOWN = 0xa79d8a; // утоптанная земля и старый асфальт дворов
const BOX = [0xc23b2e, 0x2a6cb0, 0x2f8f5b, 0xe39a1f, 0x7d8790, 0xe6e2d8];
const HOUSE = ['wallA', 'wallB', 'wallC', 'wallD'];
const mix = (a, b, k) => a + (b - a) * k;

const ONE = new THREE.Matrix4();
function farBatch(mat) {
  const b = new THREE.BatchedMesh(1200, 620000, 0, mat);
  b.frustumCulled = false; // отсекает каждый квартал сама
  b.sortObjects = false;
  b.matrixAutoUpdate = false;
  return b;
}
const lerp = (a, b, t) => a + (b - a) * t;
export class OpenWorld {
  constructor(track, scene, sunDir, many) {
    this.track = track;
    this.sunDir = sunDir;
    this.group = new THREE.Group();
    setPalette('bay', track.def.city);
    this.time = { value: 0 };
    this.t = 0;
    this.mat = groundMaterial(sunDir);
    this.leaf = leafMaterial(PAL, 'bay', this.time, track.def.city && groveAt);
    if (track.def.city && typeof document !== 'undefined') this.grove = new Grove(track.trees, this.time, this.leaf.map), this.group.add(this.grove.group), (this.props = new Props(track)), this.group.add(this.props.group), many && this.group.add((this.batch = farBatch(this.mat))); // общая сетка — ещё один шейдер; где он собирается не параллельно, вход дороже выигрыша
    this.high = true;
    this.reach = 1; // дальность: на слабых устройствах меньше
    this.chunks = new Map(); // ближние участки
    this.sectors = new Map(); // дома и деревья
    this.dirty = true;
    this.bySector();
    this.far();
    this.skyMesh = this.sky();
    this.group.add(this.skyMesh);
    // море до горизонта, а в городе — река и озёра
    const w = new Builder(), y = SEA - 0.05;
    this.sunDir = sunDir;
    if (track.def.city) this.cityWater(w);
    else for (let i = -8; i < 8; i++) for (let j = 0; j < 9; j++) {
      const x0 = i * 420, z0 = 820 + j * 330;
      w.quad([x0, y, z0 + 330], [x0 + 420, y, z0 + 330], [x0 + 420, y, z0], [x0, y, z0], j < 1 ? PAL.water : PAL.waterDeep);
    }
    this.water = w.mesh(waterMaterial(PAL, sunDir, this.time));
    this.water.renderOrder = -5;
    if (this.river) this.river.material.uniforms = this.water.material.uniforms; // небо и солнце у реки те же, что у озёр
    this.group.add(this.water);
    this.lampMat = new THREE.MeshBasicMaterial({ map: glowTexture(), color: 0xffd9a0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: true, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 });
    this.bulbMat = new THREE.PointsMaterial({ map: glowTexture(), color: 0xffe2b0, size: 3.4, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    // светофоры: две группы направлений переключаются по очереди
    this.lamps = [0x35e06a, 0xff3528, 0x35e06a, 0xff3528].map((c) => new THREE.PointsMaterial({ map: glowTexture(), color: c, size: 1.5, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: true }));
    if (track.def.city) this.peaks(), this.flag();
    else this.boards();
    this.garages = track.garages.map((g) => this.garage(g));
    const s = track.gridPose(0).pos;
    this.startPos = s.clone();
    // вывески готовим при входе: иначе их первый показ в пути даёт рывок (сборка шейдера и картинка)
    if (this.track.def.city) {
      const m = signMesh([{ a: [s.x, s.z], q: [s.x, s.z], lo: 0, hi: 0, id: 0, n: [0, 1] }]);
      m.frustumCulled = false;
      m.userData.keepMat = m.receiveShadow = true;
      this.group.add(m);
    }
    this.load(s.x, s.z, 0, 0, 14); // первые участки — сразу, остальные по ходу игры
    scene.add(this.group);
  }

  // ---------- подгрузка ----------
  bySector() {
    this.inSector = new Map();
    const put = (o, k) => {
      const id = Math.floor(o.x / SECTOR) + ',' + Math.floor(o.z / SECTOR);
      let s = this.inSector.get(id);
      if (!s) this.inSector.set(id, (s = { b: [], t: [], x: (Math.floor(o.x / SECTOR) + 0.5) * SECTOR, z: (Math.floor(o.z / SECTOR) + 0.5) * SECTOR }));
      s[k].push(o);
    };
    for (const o of this.track.buildings) put(o, 'b');
    for (const o of this.track.trees) put(o, 't');
    // большой квартал строим порциями, чтобы игра не дёргалась
    const jobs = new Map();
    for (const [id, s] of this.inSector) {
      s.b.sort((p, q) => Math.floor(p.x / 170) - Math.floor(q.x / 170) || p.z - q.z);
      let n = 0;
      for (let k = 0; k < s.b.length; k += 9) jobs.set(id + '#' + n++, { b: s.b.slice(k, k + 9), t: [], x: s.x, z: s.z });
      for (let k = 0; k < s.t.length; k += 170) jobs.set(id + '#' + n++, { b: [], t: s.t.slice(k, k + 170), x: s.x, z: s.z });
    }
    for (const s of jobs.values()) if (s.b.length) (s.cx = s.b.reduce((a, h) => a + h.x, 0) / s.b.length), (s.cz = s.b.reduce((a, h) => a + h.z, 0) / s.b.length);
    this.inSector = jobs;
    this.pointsOf = new Map(); // участок → точки дорог в нём
    const T = this.track;
    for (let i = 0; i < T.N; i++) {
      if (T.road[i] < 0) continue;
      const k = Math.floor(T.pts[i].x / CHUNK) + ',' + Math.floor(T.pts[i].z / CHUNK);
      let l = this.pointsOf.get(k);
      if (!l) this.pointsOf.set(k, (l = []));
      l.push(i);
    }
  }
  // ---------- стройка порциями ----------
  // Каждая работа — генератор: в кадре она идёт не дольше отведённого времени и продолжается в следующем.
  // Высоты дорог и стены для физики готовы заранее для всего города, поэтому машина никогда не въезжает в «пустоту».
  finish(it) {
    while (!it.next().done);
  }
  // чего не хватает вокруг: земля и дороги, дома, деревья; первыми — ближние и те, что впереди по ходу
  wants(x, z, vx, vz) {
    const v = Math.hypot(vx, vz), ax = x + vx * 2.2, az = z + vz * 2.2, near = NEAR * this.reach, R = Math.ceil(near / CHUNK) + 1, cx = Math.floor(x / CHUNK), cz = Math.floor(z / CHUNK), land = [], sec = [];
    for (let a = -R; a <= R; a++)
      for (let b = -R; b <= R; b++) {
        const i = cx + a, j = cz + b, mx = (i + 0.5) * CHUNK, mz = (j + 0.5) * CHUNK, d = Math.min(Math.hypot(mx - x, mz - z), v > 8 ? Math.hypot(mx - ax, mz - az) : 1e9);
        if (d > near || Math.abs(mx) > SIZE || Math.abs(mz) > SIZE || this.chunks.has(i + ',' + j)) continue;
        land.push([d, i, j]);
      }
    for (const [id, s] of this.inSector) if (!this.sectors.has(id)) { const d = Math.hypot(s.x - ax, s.z - az); if (d < SECTOR_R * this.reach) sec.push([d, id, s]); }
    this.pending = land.length + sec.length;
    return { land: land.sort((p, q) => p[0] - q[0]), sec: sec.sort((p, q) => p[0] - q[0]), ax, az };
  }
  // дома: рядом полные, дальше облегчённые
  fullWant(ax, az) {
    if (!this.track.def.city) return null;
    const R = (this.high ? 400 : 240) * this.reach;
    let best = null, bd = R;
    for (const [id, c] of this.sectors) {
      const s = this.inSector.get(id);
      if (!s.b.length) continue;
      const d = Math.hypot(s.cx - ax, s.cz - az);
      if (d > R + 110 && c.full) this.drop(c.full), (c.full = null), (c.lite.visible = true);
      else if (d < bd && !c.full) (bd = d), (best = [c, s]);
    }
    return best;
  }
  *makeFull([c, s]) {
    const g = yield* this.houses(s.b, false);
    if (!c.g.parent) return this.drop(g); // пока строили, квартал остался далеко позади
    c.g.add(g);
    c.full = g;
    c.lite.visible = false;
  }
  drop(o) {
    o.userData.gone = true;
    o.removeFromParent();
    o.traverse((q) => q.geometry && !q.userData.keep && q.geometry.dispose());
  }
  clean(x, z) {
    const near = NEAR * this.reach;
    for (const [k, c] of this.chunks) if (Math.hypot(c.x - x, c.z - z) > near + 170) this.drop(c.g), this.chunks.delete(k), (this.dirty = true);
    for (const [k, c] of this.sectors) if (Math.hypot(c.x - x, c.z - z) > SECTOR_R * this.reach + 500) this.drop(c.g), c.lite?.free?.(), this.sectors.delete(k);
  }
  // вход в мир: ближнее строим сразу
  load(x, z, vx, vz, n) {
    this.job = null;
    const w = this.wants(x, z, vx, vz);
    for (const [, i, j] of w.land.slice(0, n)) this.finish(this.addChunk(i, j));
    for (const [, id, s] of w.sec.slice(0, 26)) this.finish(this.addSector(id, s));
    for (let k = 0, f; k < 40 && (f = this.fullWant(w.ax, w.az)); k++) this.finish(this.makeFull(f));
    this.clean(x, z);
    if (this.dirty) this.cutFar();
    this.wants(x, z, vx, vz);
  }
  // в пути: одна работа за раз
  stream(x, z, vx, vz) {
    const t0 = performance.now();
    if (!this.job) {
      this.clean(x, z);
      if (this.dirty) return this.cutFar(); // вырез в дальнем виде — отдельная работа этого кадра
      const w = this.wants(x, z, vx, vz), f = w.land.length ? null : this.fullWant(w.ax, w.az);
      this.hurry = w.land.length > 6;
      if (w.land.length) this.job = this.addChunk(w.land[0][1], w.land[0][2]);
      else if (f) this.job = this.makeFull(f);
      else if (w.sec.length) this.job = this.addSector(w.sec[0][1], w.sec[0][2]);
      else if (this.track.def.city) this.job = this.closeUp(x, z);
      if (!this.job) return;
    }
    const till = t0 + (this.hurry ? 7 : 3.5);
    do {
      if (this.job.next().done) {
        this.job = null;
        if (this.dirty) this.cutFar();
        return;
      }
    } while (performance.now() < till);
  }

  // мелкие детали домов — только рядом с игроком, по одному дому за раз
  *closeUp(x, z) {
    this.close ??= new Map();
    const far = this.high ? 135 * this.reach : 0;
    for (const [h, o] of this.close) if (!far || Math.hypot(h.x - x, h.z - z) > far + 60) (this.group.remove(o), o.traverse((q) => q.geometry?.dispose()), this.close.delete(h));
    if (!far) return;
    let best = null, bd = far;
    for (const h of this.track.buildings) {
      if (this.close.has(h)) continue;
      const d = Math.hypot(h.x - x, h.z - z) - Math.max(h.w, h.d) / 2;
      if (d > 75 && isLow(h)) continue; // у частного дома мелочи видны только вблизи
      if (d < bd) (bd = d), (best = h);
    }
    if (!best || this.close.size > 46) return;
    const signs = [], g = new THREE.Group();
    let b = new Builder();
    // готовые куски сразу превращаем в сетки: одна огромная сетка сама по себе даёт рывок
    const flush = () => { if (b.p.length) { const m = b.mesh(this.mat); m.receiveShadow = true; m.castShadow = bd < 60; g.add(m); b = new Builder(); } }, out = new Proxy({}, { get: (_, k) => { const v = b[k]; return typeof v === 'function' ? v.bind(b) : v; } });
    for (const it = drawNear(out, best, signs); !it.next().done; ) {
      if (b.p.length > 24000) flush();
      yield;
    }
    flush();
    if (signs.length) { const m = signMesh(signs); m.userData.keepMat = true; g.add(m); }
    this.group.add(g);
    this.close.set(best, g);
  }

  // дальний вид: весь рельеф крупной сеткой и ленты дорог; под загруженными участками вырезаем
  far() {
    const T = this.track, b = new Builder(), S = CHUNK / 2, n = Math.ceil(SIZE / S), P = [], own = [];
    for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) { const x = i * S, z = j * S; P.push([x, T.terrain(x, z) - 1, z]); }
    const W = 2 * n + 1, id = (x, z) => Math.floor(x / CHUNK) + ',' + Math.floor(z / CHUNK);
    const tri = (a, c, d) => {
      const x = (a[0] + c[0] + d[0]) / 3, z = (a[2] + c[2] + d[2]) / 3, y = (a[1] + c[1] + d[1]) / 3;
      const e = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], f = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], ny = e[2] * f[0] - e[0] * f[2], L = Math.hypot(e[1] * f[2] - e[2] * f[1], ny, e[0] * f[1] - e[1] * f[0]);
      b.tri(a, c, d, this.soilColor(x, z, y, Math.abs(ny) / L));
      own.push(id(x, z));
    };
    for (let j = 0; j < W - 1; j++) for (let i = 0; i < W - 1; i++) { const o = j * W + i, a = P[o], c = P[o + 1], d = P[o + W + 1], e = P[o + W]; tri(a, e, c); tri(c, e, d); }
    for (const R of T.roads)
      for (let i = R.from; i < R.to - (R.loop ? 0 : 1); i += 3) {
        const j = R.loop && i + 3 >= R.to ? R.from : Math.min(R.to - 1, i + 3), h = R.half, q = [T.at(i, -h, 0.5), T.at(j, -h, 0.5), T.at(j, h, 0.5), T.at(i, h, 0.5)].map((v) => v.toArray());
        b.quad(...q, R.dirt ? PAL.sand : PAL.road);
        const k = id(T.pts[i].x, T.pts[i].z);
        own.push(k, k);
      }
    this.farMesh = b.mesh(this.mat);
    this.farOwn = own;
    this.group.add(this.farMesh);
  }
  cutFar() {
    this.dirty = false;
    const idx = [];
    this.farOwn.forEach((k, t) => { if (!this.chunks.has(k)) idx.push(t * 3, t * 3 + 1, t * 3 + 2); });
    const g = this.farMesh.geometry;
    g.setIndex(idx);
  }
  soilColor(x, z, y, flat) {
    if (this.track.def.city) {
      const k = this.track.def.coverAt(x, z), q = noise(x * 0.021 + 3, z * 0.021);
      return k === COVER.park ? (q > 0.5 ? PAL.grass : PAL.grassDark) : q > 0.66 ? PAL.grass : q > 0.5 ? PAL.grassDry : TOWN;
    }
    const n = noise(x * 0.021 + 3, z * 0.021), canyon = x < -860 && z < 430 && z > -620;
    if (y < SEA + 2.4 || (z > 975 && flat > 0.7)) return PAL.sand;
    if (canyon) return flat < 0.78 ? (n > 0.5 ? 0xc4603a : 0xa8492b) : n > 0.6 ? 0xe89a62 : 0xd97a48;
    if (flat < 0.72) return n > 0.5 ? PAL.rock : PAL.rockDark;
    if (z < -700 && y > 165 + n * 40) return PAL.snow;
    if (x > -380 && x < 866 && z > 62 && z < 905) return PLAZA;
    if (x > 940 && x < 1580 && z > 670 && z < 950) return PLAZA;
    return n > 0.68 ? PAL.grassDry : n > 0.4 ? PAL.grass : PAL.grassDark;
  }

  // ---------- ближний участок ----------
  *addChunk(ci, cj) {
    const T = this.track, b = new Builder(), g = T.grid(ci, cj), x0 = ci * CHUNK, z0 = cj * CHUNK, W = GRID + 1, grp = new THREE.Group();
    // рельеф: свои нормали по высотам соседей — на стыках участков нет швов
    const H = (i, j) => (i >= 0 && j >= 0 && i <= GRID && j <= GRID ? g[j * W + i] : T.terrain(x0 + i * CELL, z0 + j * CELL));
    const nrm = [];
    for (let j = 0; j <= GRID; j++) for (let i = 0; i <= GRID; i++) { const a = H(i - 1, j) - H(i + 1, j), c = H(i, j - 1) - H(i, j + 1), L = Math.hypot(a, 2 * CELL, c); nrm.push([a / L, (2 * CELL) / L, c / L]); }
    yield;
    const pos = [], nor = [], col = [], kin = [], C = new THREE.Color(), kindOf = this.kindOf;
    const soil = [];
    for (let j = 0; j <= GRID; j++) for (let i = 0; i <= GRID; i++) soil.push(this.soilColor(x0 + i * CELL, z0 + j * CELL, g[j * W + i], nrm[j * W + i][1]));
    yield;
    const v = (i, j, hex, k, drop = 0) => {
      const n = nrm[j * W + i], q = 0.93 + noise((x0 + i * CELL) * 0.11, (z0 + j * CELL) * 0.11) * 0.14;
      pos.push(x0 + i * CELL, g[j * W + i] - drop, z0 + j * CELL);
      nor.push(...n);
      const own = soil[j * W + i]; // оттенок берём в самой вершине — пятна травы переходят плавно
      C.set(kindOf(own) === k ? own : hex);
      col.push(C.r * q, C.g * q, C.b * q);
      kin.push(k);
    };
    for (let j = 0; j < GRID; j++) {
      yield;
      for (let i = 0; i < GRID; i++) {
        const y = g[j * W + i], hex = this.soilColor(x0 + (i + 0.5) * CELL, z0 + (j + 0.5) * CELL, y, nrm[j * W + i][1]), k = kindOf(hex);
        for (const [a, c] of [[0, 0], [0, 1], [1, 0], [1, 0], [0, 1], [1, 1]]) v(i + a, j + c, hex, k);
      }
    }
    // юбка по краю закрывает щель с дальним видом
    const hexE = PAL.grassDark, kE = kindOf(hexE);
    for (let i = 0; i < GRID; i++)
      for (const [a, c] of [[[i, 0], [i + 1, 0]], [[i + 1, GRID], [i, GRID]], [[0, i + 1], [0, i]], [[GRID, i], [GRID, i + 1]]]) {
        v(...a, hexE, kE); v(...c, hexE, kE); v(...c, hexE, kE, 6);
        v(...a, hexE, kE); v(...c, hexE, kE, 6); v(...a, hexE, kE, 6);
      }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    geo.setAttribute('aKind', new THREE.Uint8BufferAttribute(kin, 1));
    if (T.def.shoreAt) {
      // участок у реки: расстояние до русла в каждой вершине; 7 — метка «это берег»
      const F = new Float32Array((pos.length / 3) * 2);
      let near = false;
      for (let q = 0, o = 0; q < pos.length; q += 3, o += 2) {
        const d = T.def.shoreAt(pos[q], pos[q + 2]);
        if (d < 16) near = true;
        (F[o] = d), (F[o + 1] = 7);
      }
      if (near) geo.setAttribute('aF', new THREE.BufferAttribute(F, 2));
    }
    geo.computeBoundingSphere();
    const land = new THREE.Mesh(geo, this.mat);
    land.matrixAutoUpdate = false;
    land.receiveShadow = true;
    grp.add(land);

    const pool = [], bulbs = [], sig = [[], [], [], []];
    yield;
    let part = 0;
    for (const i of this.pointsOf.get(ci + ',' + cj) || []) {
      this.roadPiece(b, i, pool, bulbs);
      if (++part % 8 === 0) yield;
    }
    yield;
    this.places(b, x0, z0, pool, bulbs);
    yield;
    this.roadside(b, x0, z0, pool, bulbs, sig, grp);
    yield;
    sig.forEach((p, k) => {
      if (!p.length) return;
      const q = new THREE.BufferGeometry();
      q.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
      grp.add(new THREE.Points(q, this.lamps[k]));
    });
    if (b.p.length) {
      const m = b.mesh(this.mat);
      m.receiveShadow = true;
      m.castShadow = true;
      grp.add(m);
    }
    yield;
    if (pool.length) {
      // пятна света под фонарями и сами лампы: видны только ночью
      const p = [], u = [];
      for (const [x, y, z, r] of pool) for (const [a, c] of [[-1, -1], [-1, 1], [1, 1], [-1, -1], [1, 1], [1, -1]]) p.push(x + a * r, T.groundAt(x + a * r * 0.7, z + c * r * 0.7) + 0.2, z + c * r), u.push((a + 1) / 2, (c + 1) / 2);
      const q = new THREE.BufferGeometry();
      q.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
      q.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2));
      const m = new THREE.Mesh(q, this.lampMat);
      m.renderOrder = 1;
      const s = new THREE.BufferGeometry();
      s.setAttribute('position', new THREE.Float32BufferAttribute(bulbs, 3));
      grp.add(m, new THREE.Points(s, this.bulbMat));
    }
    this.group.add(grp);
    this.chunks.set(ci + ',' + cj, { g: grp, x: x0 + CHUNK / 2, z: z0 + CHUNK / 2 });
    this.dirty = true;
  }
  kindOf = (hex) => (this.kinds ??= new Map([[PAL.grass, KIND.grass], [PAL.grassDark, KIND.grass], [PAL.grassDry, KIND.grass], [PAL.sand, KIND.sand], [PLAZA, KIND.sand], [TOWN, KIND.sand], [PAL.rock, KIND.rock], [PAL.rockDark, KIND.rock], [PAL.snow, KIND.snow], [0xc4603a, KIND.rock], [0xa8492b, KIND.rock], [0xe89a62, KIND.sand], [0xd97a48, KIND.sand]])).get(hex) ?? KIND.grass;

  // кусок дороги от точки i до следующей
  roadPiece(b, i, pool, bulbs) {
    const T = this.track, R = T.roads[T.road[i]], j = T.step(i, 1), h = R.half, cr = Math.max(T.crossR[i], T.crossR[j]), rel = i - R.from;
    const at = (q, o, y = 0) => { const p = T.pts[q], s = T.side[q]; return [p.x + s.x * o, p.y + y, p.z + s.z * o]; };
    const strip = (o0, o1, hex, y0 = 0, y1 = y0, k = 1) => b.quad(at(i, o0, y0), at(j, o0, y0), at(j, o1, y1), at(i, o1, y1), hex, k);
    // Поворот на подъёме: широкий кусок — два треугольника с изломом до 7 см, а машина едет по ровному скручиванию.
    // Режем поперёк на узкие полосы, пока излом не станет меньше сантиметра.
    const bend = Math.abs(T.pts[j].y - T.pts[i].y) * Math.hypot(T.side[j].x - T.side[i].x, T.side[j].z - T.side[i].z) / 4 / Math.max(1, Math.hypot(T.pts[j].x - T.pts[i].x, T.pts[j].z - T.pts[i].z));
    const wide = (o0, o1, hex, y = 0) => { const n = Math.min(10, Math.max(1, Math.ceil(((o1 - o0) * (o1 - o0) * bend) / 0.006))); for (let q = 0; q < n; q++) strip(lerp(o0, o1, q / n), lerp(o0, o1, (q + 1) / n), hex, y); };
    if (T.nodeAt[i] && T.nodes[T.nodeAt[i]].length > 1 && T.nodes[T.nodeAt[i]][0] === i) {
      // перекрёсток: круглая заплатка закрывает углы между улицами
      const o = T.disc(T.nodes[T.nodeAt[i]]), hex = R.dirt ? PAL.sand : PAL.road, at = (q, k) => { const a = (k / o.K) * 6.2832; return [o.x + Math.sin(a) * o.w * o.F[q], o.Y[q][k % o.K], o.z + Math.cos(a) * o.w * o.F[q]]; };
      for (let k = 0; k < o.K; k++) for (let q = 1; q < o.F.length; q++) {
        b.tri(at(q - 1, k), at(q, k), at(q, k + 1), hex);
        if (q > 1) b.tri(at(q - 1, k), at(q, k + 1), at(q - 1, k + 1), hex);
      }
    }
    if (i === j) return;
    if (cr >= 1) return wide(-h, h, R.dirt ? PAL.sand : PAL.road);
    const bridge = T.bridge[i] || T.bridge[j];
    if (R.dirt) {
      const c = (q) => (noise(T.pts[i].x * 0.05 + q, T.pts[i].z * 0.05) > 0.5 ? 0xb08a5c : 0xa07c50);
      strip(-h - 3.6, -h, c(3), -0.75, -0.02);
      strip(-h, h, c(0));
      strip(h, h + 3.6, c(5), -0.02, -0.75);
      for (const o of [-2.1, 2.1]) strip(o - 0.55, o + 0.55, 0x8a6a45, 0.02);
      return;
    }
    // асфальт одной лентой: линии вшиты в неё, поэтому не мерцают
    const mark = [], two = R.k !== 'pass', L = R.lanes, w = (h - 0.6) / L, plain = cr > 0;
    if (!plain) {
      mark.push([-h + 0.35, -h + 0.55, PAL.white], [h - 0.55, h - 0.35, PAL.white]);
      if (R.one) {
        // односторонняя: только прерывистые линии между полосами
        const q = (2 * h - 1.2) / L;
        if (Math.floor(rel / 2) % 2 === 0) for (let k = 1; k < L; k++) mark.push([-h + 0.6 + k * q - 0.08, -h + 0.6 + k * q + 0.08, PAL.white]);
      } else if (two) mark.push([-0.32, -0.12, PAL.center], [0.12, 0.32, PAL.center]);
      else if (Math.floor(rel / 2) % 2) mark.push([-0.09, 0.09, PAL.center]);
      if (!R.one && Math.floor(rel / 2) % 2 === 0) for (let k = 1; k < L; k++) for (const s of [-1, 1]) mark.push([s * k * w - 0.08, s * k * w + 0.08, PAL.white]);
      mark.sort((p, q) => p[0] - q[0]);
    }
    let o = -h;
    for (const [a, c, hex] of mark) (wide(o, a, PAL.road), strip(a, c, hex, 0, 0, 0.92), (o = c));
    wide(o, h, PAL.road);
    if (R.walk && !bridge) {
      for (const s of [-1, 1]) {
        // рядом другая проезжая часть — вместо тротуара газон или ничего (те же полосы считает физика: open.js → strips)
        const side = T.walkSide(i, s);
        if (side < 2) {
          if (side) strip(...(s > 0 ? [h, h + 2.4] : [-h - 2.4, -h]), PAL.verge, 0.02);
          const e = s * (h + (side ? 2.4 : 0)), w = [at(i, e, 0.02), at(j, e, 0.02), at(j, e, -2.2), at(i, e, -2.2)];
          b.quad(...(s > 0 ? w.reverse() : w), 0x8f8a80);
          continue;
        }
        const q = (a, c, hex, ya, yc = ya) => (s > 0 ? strip(a, c, hex, ya, yc) : strip(-c, -a, hex, yc, ya));
        q(h, h + 0.02, 0xa9a59b, 0, 0.16);
        q(h + 0.02, h + 0.3, 0xd6d2c8, 0.16);
        q(h + 0.3, h + 5.4, rel % 2 ? PAL.pave : PAL.paveDark, 0.16);
        q(h + 5.4, h + 5.42, 0xa9a59b, 0.16, T.def.city ? -2.2 : -0.5);
      }
      // «зебра» у перекрёстка
      if (T.crossR[j] >= 0.5 !== T.crossR[i] >= 0.5) for (let k = -Math.floor(h - 0.6); k < h - 0.6; k += 1.3) strip(k, k + 0.65, PAL.white, 0.014);
    } else if (!bridge) {
      strip(-h - 4.8, -h - 1.2, PAL.verge, -0.9, -0.03);
      strip(-h - 1.2, -h, PAL.shoulder, -0.03, 0);
      strip(h, h + 1.2, PAL.shoulder, 0, -0.03);
      strip(h + 1.2, h + 4.8, PAL.verge, -0.03, -0.9);
    } else {
      // мост: плита и опоры
      for (const s of [-1, 1]) {
        const free = T.apart(i, s), e = s * (h + (free ? 2.4 : 0));
        if (free) strip(...(s > 0 ? [h, h + 2.4] : [-h - 2.4, -h]), PAL.pave, 0, 0);
        const q = [at(i, e, free ? 0.02 : 0), at(j, e, free ? 0.02 : 0), at(j, e, -1.8), at(i, e, -1.8)];
        b.quad(...(s > 0 ? q.reverse() : q), 0xe8ecef);
      }
      b.quad(at(i, h + 2.4, -1.8), at(j, h + 2.4, -1.8), at(j, -h - 2.4, -1.8), at(i, -h - 2.4, -1.8), 0x9aa5b0, 0.7);
      if (rel % 9 === 0) for (const s of [-1, 1]) { const p = at(i, s * Math.min(6, h * 0.6)); if (T.def.city && T.paved(p[0], p[2], T.road[i], p[1] - 5.6, 1.2)) continue; b.lathe((x, y, z) => [p[0] + x, p[1] + y, p[2] + z], 10, [[2, -30], [1.5, -1.8]], 0xd4d9de); }
    }
    if (T.rail[i] && T.rail[j])
      for (const s of [-1, 1]) {
        const e = s * (h + 1.9), hex = Math.abs(T.curv[i]) > 0.012 ? (Math.floor(rel / 2) % 2 ? PAL.red : PAL.white) : PAL.rail;
        for (const [y0, y1, m] of [[0.42, 0.68, 0.85], [0.68, 0.98, 1]]) {
          const q = [at(i, e, y0), at(j, e, y0), at(j, e, y1), at(i, e, y1)];
          b.quad(...q, hex, m);
          b.quad(...q.slice().reverse(), hex, m * 0.9);
        }
        const p = at(i, e + s * 0.12);
        b.box((x, y, z) => [p[0] + x, p[1] + y, p[2] + z], -0.07, 0.07, -0.7, 0.9, -0.07, 0.07, PAL.railDark);
      }
    // парапет там, где за тротуаром обрыв: его же видит физика (open.js → fences)
    for (const s of T.fenced?.get(i) || []) {
      const e = s * (T.fenceAt(i)), g = (o, y0, y1) => b.quad(at(i, o, y0), at(j, o, y0), at(j, o, y1), at(i, o, y1), 0xc9c4b8);
      b.quad(at(i, e - 0.11, 0.95), at(j, e - 0.11, 0.95), at(j, e + 0.11, 0.95), at(i, e + 0.11, 0.95), 0xdedad0);
      for (const [o, flip] of [[e - 0.11, 0], [e + 0.11, 1]]) { const q = [at(i, o, -0.2), at(j, o, -0.2), at(j, o, 0.95), at(i, o, 0.95)]; b.quad(...(flip ? q.reverse() : q), 0xc4beb1); void g; }
    }
    // фонари
    const gap = R.k === 'hw' ? 12 : R.walk ? 8 : 0;
    if (gap && rel % gap === 4 && !cr) {
      const e = h + (R.walk ? 1 : 2.6), busy = (q) => { const o = at(i, q * e); return T.def.city && T.paved(o[0], o[2], T.road[i], o[1], 0.6, i); };
      let s = Math.floor(rel / gap) % 2 ? 1 : -1;
      if (busy(s)) s = -s; // столб не ставим на проезжую часть соседней улицы
      if (busy(s)) return;
      const p = at(i, s * e, 0), d = T.side[i], H = R.k === 'st' ? 7 : 9;
      const f = (x, y, z) => [p[0] - d.x * s * z + d.z * x, p[1] + y, p[2] - d.z * s * z - d.x * x];
      b.lathe(f, 6, [[0.15, -0.6], [0.08, H]], PAL.railDark);
      b.box(f, -0.06, 0.06, H - 0.1, H, 0, 2.6, PAL.railDark);
      b.box(f, -0.17, 0.17, H - 0.26, H - 0.08, 1.9, 3, 0xffe9c4);
      const l = f(0, 0, 4);
      pool.push([l[0], 0, l[2], 11]);
      bulbs.push(...f(0, H - 0.3, 2.45));
    }
    // указатели на горной дороге: стрелки в крутых поворотах
    if ((R.k === 'pass' || R.k === 'road') && Math.abs(T.curv[i]) > 0.013 && rel % 4 === 0) {
      const s = Math.sign(T.curv[i]) > 0 ? -1 : 1, p = at(i, s * (h + 3.2)), t = T.tan[i], sd = T.side[i];
      const f = (x, y, z) => [p[0] + t.x * x - sd.x * s * z, p[1] + y, p[2] + t.z * x - sd.z * s * z];
      b.box(f, -0.06, 0.06, -1.4, 1, -0.06, 0.06, PAL.railDark);
      b.box(f, -1, 1, 0.9, 2.3, -0.06, 0.06, 0x20252b);
      for (const e of [-0.6, 0, 0.6]) for (const [u, z] of [[1, 0.08], [-1, -0.08]]) {
        const q = [f(e - 0.2, 1.05, z), f(e + 0.05, 1.05, z), f(e + 0.3, 1.6, z), f(e + 0.05, 1.6, z)], r = [f(e + 0.05, 1.6, z), f(e + 0.3, 1.6, z), f(e + 0.05, 2.15, z), f(e - 0.2, 2.15, z)];
        for (const k of [q, r]) b.quad(...k, PAL.center, 1.3), b.quad(...k.slice().reverse(), PAL.center, 1.3);
      }
    }
  }

  // площадки, порт, аэродром, парки — то, что попало в этот участок
  places(b, x0, z0, pool, bulbs) {
    const T = this.track, inside = (x, z) => x >= x0 && x < x0 + CHUNK && z >= z0 && z < z0 + CHUNK, up = (x, z, y = 0) => [x, T.groundAt(x, z) + y, z];
    // асфальт площадок по сетке рельефа
    if (T.def.city) drawSights(b, T, inside);
    for (const P of T.yards) {
      const a0 = Math.max(x0, P.x - P.hx), a1 = Math.min(x0 + CHUNK, P.x + P.hx), c0 = Math.max(z0, P.z - P.hz), c1 = Math.min(z0 + CHUNK, P.z + P.hz);
      if (a0 >= a1 || c0 >= c1) continue;
      const nx = Math.ceil((a1 - a0) / CELL), nz = Math.ceil((c1 - c0) / CELL), hex = P.kind === 'port' ? 0x8b8c8a : PAL.road;
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
        const xa = mix(a0, a1, i / nx), xb = mix(a0, a1, (i + 1) / nx), za = mix(c0, c1, j / nz), zb = mix(c0, c1, (j + 1) / nz), y = 0.05;
        b.quad([xa, T.soil(xa, zb) + y, zb], [xb, T.soil(xb, zb) + y, zb], [xb, T.soil(xb, za) + y, za], [xa, T.soil(xa, za) + y, za], hex);
      }
      const flat = (xa, xb, za, zb, c, k = 1) => { const mx = (xa + xb) / 2, mz = (za + zb) / 2; if (inside(mx, mz)) { const y = T.soil(mx, mz) + 0.1; b.quad([xa, y, zb], [xb, y, zb], [xb, y, za], [xa, y, za], c, k); } };
      if (P.kind === 'runway') {
        for (let x = P.x - P.hx + 60; x < P.x + P.hx - 60; x += 30) flat(x, x + 16, P.z - 0.5, P.z + 0.5, PAL.white);
        for (const s of [-1, 1]) for (let k = -5; k <= 5; k++) flat(P.x + s * (P.hx - 14) - 10, P.x + s * (P.hx - 14) + 10, P.z + k * 4 - 0.9, P.z + k * 4 + 0.9, PAL.white);
        for (let x = P.x - P.hx; x < P.x + P.hx; x += 10) for (const s of [-1, 1]) flat(x, x + 10, P.z + s * (P.hz - 1.2) - 0.3, P.z + s * (P.hz - 1.2) + 0.3, PAL.white);
      }
      if (P.kind === 'drift') {
        // круги и восьмёрка
        const ring = (cx, cz, r, c) => { for (let k = 0; k < 64; k += 2) { const p = (q, w) => { const a = (q / 64) * 6.2832, X = cx + Math.cos(a) * w, Z = cz + Math.sin(a) * w; return [X, T.soil(X, Z) + 0.1, Z]; }; const m = p(k, r); if (inside(m[0], m[2])) b.quad(p(k + 1, r - 0.25), p(k + 1, r + 0.25), p(k, r + 0.25), p(k, r - 0.25), c); } };
        for (const [cx, cz, r, c] of [[P.x - 68, P.z, 46, PAL.white], [P.x - 68, P.z, 24, PAL.center], [P.x + 34, P.z - 38, 25, PAL.red], [P.x + 34, P.z + 38, 25, PAL.red], [P.x + 96, P.z, 22, PAL.white]]) ring(cx, cz, r, c);
        for (const [x, z] of [[-68, 0], [34, -38], [34, 38], [96, 0]]) if (inside(P.x + x, P.z + z)) for (let k = 0; k < 7; k++) { const a = (k / 7) * 6.28, X = P.x + x + Math.cos(a) * 2.6, Z = P.z + z + Math.sin(a) * 2.6, q = up(X, Z); b.lathe((u, y, v) => [q[0] + u, q[1] + y, q[2] + v], 8, [[0.45, 0], [0.5, 0.4], [0.5, 0.8], [0.42, 1.1], [0, 1.1]], (l) => (l === 1 ? 0xffffff : 0x20252b)); }
        for (const [x, z] of [[-122, -84], [122, -84], [-122, 84], [122, 84]]) if (inside(P.x + x, P.z + z)) { const q = up(P.x + x, P.z + z); b.box((u, y, v) => [q[0] + u, q[1] + y, q[2] + v], -0.3, 0.3, 0, 16, -0.3, 0.3, PAL.railDark); b.box((u, y, v) => [q[0] + u, q[1] + y, q[2] + v], -2, 2, 15, 17, -0.4, 0.4, 0xffe9c4); pool.push([q[0] - Math.sign(x) * 26, 0, q[2] - Math.sign(z) * 22, 42]); bulbs.push(q[0], q[1] + 16, q[2]); }
      }
    }
    // контейнеры и краны
    for (const c of T.boxes) if (inside(c.x, c.z)) {
      const q = up(c.x, c.z);
      for (let k = 0; k < c.h; k++) for (const s of [0, 1]) {
        const hex = BOX[c.c[k * 2 + s]], z = (s - 0.5) * 2.6, f = (u, y, v) => [q[0] + u, q[1] + y, q[2] + v];
        b.box(f, -6, 6, k * 2.6 - (k ? 0 : 0.4), k * 2.6 + 2.5, z - 1.22, z + 1.22, hex);
        for (let e = -5.2; e < 5.4; e += 1.3) for (const [v, w] of [[1.24, 0.22], [-1.24, -0.22]]) b.quad(f(e - w, k * 2.6 + 0.2, z + v), f(e + w, k * 2.6 + 0.2, z + v), f(e + w, k * 2.6 + 2.3, z + v), f(e - w, k * 2.6 + 2.3, z + v), hex, 0.76);
      }
    }
    for (const c of T.cranes) if (inside(c.x, c.z)) {
      const y = T.groundAt(c.x, c.z), hex = 0xe39a1f, f = (u, h, v) => [c.x + u, y + h, c.z - v];
      for (const u of [-7, 7]) for (const v of [-6, 6]) b.box(f, u - 0.6, u + 0.6, -1, 26, v - 0.6, v + 0.6, hex);
      for (const u of [-7, 7]) b.box(f, u - 0.5, u + 0.5, 12, 13, -6, 6, hex);
      for (const v of [-6, 6]) b.box(f, -7, 7, 24.5, 26, v - 0.5, v + 0.5, hex);
      b.box(f, -1.2, 1.2, 26, 28, -44, 18, hex);
      b.box(f, -2.4, 2.4, 28, 32, 8, 16, 0xf2efe6);
      b.box(f, -0.5, 0.5, 28, 42, -5.5, -4.5, hex);
      bulbs.push(...f(0, 27, -20));
      pool.push([c.x, 0, c.z - 8, 20]);
    }
    if (T.tower && inside(T.tower.x, T.tower.z)) {
      const q = up(T.tower.x, T.tower.z), f = (x, y, z) => [q[0] + x, q[1] + y, q[2] + z];
      b.lathe(f, 14, [[4.6, -1], [3.4, 4], [3.1, 26], [6.4, 30]], 0xe6e2d8);
      b.lathe(f, 14, [[6.4, 30], [7.4, 34.5]], 0x2f6c80);
      b.lathe(f, 14, [[7.8, 34.5], [7.8, 35.6], [0, 37]], 0xe0262e);
      b.box(f, -0.1, 0.1, 37, 45, -0.1, 0.1, 0xf2f2f2);
    }
    // парки: дорожки, фонтан, скамейки; стоянки с разметкой
    for (const p of T.parks) if (inside(p.cx, p.cz)) {
      const y = T.groundAt(p.cx, p.cz), sq = (xa, xb, za, zb, hex, h) => b.quad([xa, y + h, zb], [xb, y + h, zb], [xb, y + h, za], [xa, y + h, za], hex);
      sq(p.x0, p.x1, p.z0, p.z1, PAL.grass, 0.06);
      sq(p.cx - 3, p.cx + 3, p.z0, p.z1, PAL.paveDark, 0.1);
      sq(p.x0, p.x1, p.cz - 3, p.cz + 3, PAL.paveDark, 0.1);
      const f = (u, h, v) => [p.cx + u, y + h, p.cz + v];
      for (let k = 0; k < 28; k++) { const a = (k / 28) * 6.2832, c = ((k + 1) / 28) * 6.2832; b.tri(f(0, 0.12, 0), f(Math.sin(a) * 14, 0.12, Math.cos(a) * 14), f(Math.sin(c) * 14, 0.12, Math.cos(c) * 14), PAL.pave); }
      b.lathe(f, 24, [[8, 0], [8, 0.9], [7.3, 0.9], [7.3, 0.5]], 0xe6e2d8);
      b.lathe(f, 24, [[7.3, 0.55], [0, 0.6]], 0x3fc3dc);
      b.lathe(f, 12, [[1.2, 0.5], [0.7, 2.4], [2.6, 2.9], [2.5, 3.2], [0.5, 3.1], [0.4, 4.4], [1.3, 4.7], [0, 4.9]], (j) => (j === 3 || j === 6 ? 0x3fc3dc : 0xe6e2d8));
      for (const [u, v] of [[11, 4], [11, -4], [-11, 4], [-11, -4]]) { b.box(f, u - 0.35, u + 0.35, 0.45, 0.58, v - 1.1, v + 1.1, 0x9c6b3f); b.box(f, u - 0.3, u + 0.3, 0.1, 0.45, v - 0.9, v - 0.75, 0x3c4249); b.box(f, u - 0.3, u + 0.3, 0.1, 0.45, v + 0.75, v + 0.9, 0x3c4249); }
      pool.push([p.cx, 0, p.cz, 24]);
      bulbs.push(...f(0, 5, 0));
    }
    for (const p of T.lots) if (inside(p.cx, p.cz)) {
      const y = T.groundAt(p.cx, p.cz), sq = (xa, xb, za, zb, hex, h) => b.quad([xa, y + h, zb], [xb, y + h, zb], [xb, y + h, za], [xa, y + h, za], hex);
      const X0 = p.x0 + 26, X1 = p.x1 - 26, Z0 = p.z0 + 26, Z1 = p.z1 - 26;
      sq(X0, X1, Z0, Z1, PAL.road, 0.06);
      for (let x = X0 + 2; x < X1 - 2; x += 3) for (const [za, zb] of [[Z0 + 1, Z0 + 6.5], [Z1 - 6.5, Z1 - 1]]) sq(x - 0.07, x + 0.07, za, zb, PAL.white, 0.1);
      pool.push([p.cx, 0, p.cz, 22]);
    }
  }

  // машина на стоянке; false — её модель ещё не догрузилась
  addParked(c, grp) {
    const m = parkedCar(c.id, [0xc42a2a, 0xe8e8e4, 0x23272d, 0x2a5ea8, 0x8d949b, 0xd8a21c][c.c]);
    if (!m) return false;
    m.position.set(c.x, c.y + 0.02, c.z);
    m.rotation.set(c.pitch || 0, c.yaw, c.roll || 0, 'YXZ');
    c.mesh = m;
    grp.add(m);
    return true;
  }
  // ---------- обочины: светофоры, стоянки, заправки, остановки, провода ----------
  roadside(b, x0, z0, pool, bulbs, sig, grp) {
    const T = this.track, inside = (x, z) => x >= x0 && x < x0 + CHUNK && z >= z0 && z < z0 + CHUNK, dark = 0x20252b;
    for (const g of T.lights) {
      const p = T.pts[g[0]];
      if (!inside(p.x, p.z)) continue;
      // по столбу на каждый въезд: смотрит на подъезжающих
      for (const i of g) {
        const R = T.roads[T.road[i]], other = Math.max(...g.filter((j) => j !== i).map((j) => T.roads[T.road[j]].half)), t = T.tan[i], s = T.side[i], ns = Math.abs(t.z) > 0.7 ? 0 : 1;
        for (const d of [1, -1]) {
          if (d > 0 ? i <= T.roads[T.road[i]].from + 2 : i >= T.roads[T.road[i]].to - 3) continue;
          const e = other + 1.4, w = R.half + 1.2, o = [p.x + t.x * d * e - s.x * d * w, p.y + 0.1, p.z + t.z * d * e - s.z * d * w];
          // местные оси: z — навстречу машинам, x — к середине дороги
          const f = (x, y, z) => [o[0] + s.x * d * x - t.x * d * z, o[1] + y, o[2] + s.z * d * x - t.z * d * z];
          b.box(f, -0.1, 0.1, -0.4, 6, -0.1, 0.1, PAL.railDark);
          b.box(f, 0, 5.2, 5.8, 5.98, -0.08, 0.08, PAL.railDark);
          for (const x of [0, 4.9]) {
            const y = x ? 5.1 : 3.2;
            b.box(f, x - 0.22, x + 0.22, y - 0.62, y + 0.62, -0.2, 0.2, dark);
            for (const [h, c] of [[0.38, 0x4a1512], [0, 0x4a3a10], [-0.38, 0x103a1c]]) { const q = [f(x - 0.13, y + h - 0.13, 0.21), f(x + 0.13, y + h - 0.13, 0.21), f(x + 0.13, y + h + 0.13, 0.21), f(x - 0.13, y + h + 0.13, 0.21)]; b.quad(...q, c); b.quad(...q.reverse(), c); }
            sig[ns * 2].push(...f(x, y - 0.38, 0.34));
            sig[ns * 2 + 1].push(...f(x, y + 0.38, 0.34));
          }
        }
      }
    }
    for (const c of T.parked) if (inside(c.x, c.z) && !this.addParked(c, grp)) (this.late ??= []).push([c, grp]);
    for (const g of T.stations) if (inside(g.x, g.z)) {
      const c = Math.cos(g.yaw), s = Math.sin(g.yaw), f = (x, y, z) => [g.x + x * c + z * s, g.y + y, g.z - x * s + z * c], red = 0xd8232b, up = (x, z) => { const p = f(x, 0, z); return [p[0], T.groundAt(p[0], p[2]) + 0.06, p[2]]; };
      for (let u = -14; u < 14; u += 4) for (let v = -8; v < 16; v += 4) b.quad(up(u, v + 4), up(u + 4, v + 4), up(u + 4, v), up(u, v), PAL.road);
      b.box(f, -11, 11, 5, 5.9, -5, 5, 0xf2f2ee, 0xd8d8d2);
      b.box(f, -11.05, 11.05, 5.25, 5.55, -5.05, 5.05, red);
      b.quad(f(-9, 4.98, -3.4), f(9, 4.98, -3.4), f(9, 4.98, 3.4), f(-9, 4.98, 3.4), 0xffffff, 1.7);
      for (const u of [-9, 9]) b.box(f, u - 0.25, u + 0.25, -1, 5, -0.25, 0.25, 0xd8d8d2);
      for (const u of [-5, 5]) {
        b.box(f, u - 0.8, u + 0.8, -0.4, 0.22, -2, 2, 0xb8b8b2);
        for (const v of [-0.9, 0.9]) { b.box(f, u - 0.35, u + 0.35, 0.2, 1.9, v - 0.45, v + 0.45, 0xf2f2ee); b.box(f, u - 0.37, u + 0.37, 1.2, 1.65, v - 0.3, v + 0.3, dark); b.box(f, u - 0.37, u + 0.37, 1.75, 1.92, v - 0.47, v + 0.47, red); }
      }
      b.box(f, -8, 8, -1, 4, -14, -8, 0xe6e2d8, 0xb8b8b2);
      b.box(f, -8.1, 8.1, 3.2, 3.8, -14.1, -7.9, red);
      for (let u = -7; u < 7; u += 2.4) b.quad(f(u, 0.3, -7.92), f(u + 2.1, 0.3, -7.92), f(u + 2.1, 2.9, -7.92), f(u, 2.9, -7.92), 0x3f7f93, 1.25);
      b.box(f, 12.6, 13, -1, 8, 10.8, 11.2, PAL.railDark);
      b.box(f, 11.3, 14.3, 6, 9, 10.8, 11.2, red);
      b.box(f, 11.6, 14, 7, 8.4, 10.7, 11.3, 0xffffff);
      pool.push([g.x, 0, g.z, 15]);
      bulbs.push(...f(-4, 4.8, 0), ...f(4, 4.8, 0));
    }
    for (const q of T.stops || []) if (inside(q.x, q.z)) {
      const i = T.nearestGlobal(q.x, q.z).best, R = T.roads[T.road[i]], p0 = T.pts[i], sg = (q.x - p0.x) * T.side[i].x + (q.z - p0.z) * T.side[i].z >= 0 ? 1 : -1, p = T.at(i, sg * (R.half + 3.9)), t = T.tan[i], s = T.side[i], f = (x, y, z) => [p.x + t.x * x - s.x * sg * z, p.y + 0.16 + y, p.z + t.z * x - s.z * sg * z];
      if (Math.hypot(q.x - p0.x, q.z - p0.z) > R.half + 16 || !T.clear(p.x, p.z, 1.2)) continue;
      b.box(f, -2.6, 2.6, 2.5, 2.66, -0.9, 0.9, 0x1f6f54);
      for (const x of [-2.5, 2.5]) b.box(f, x - 0.06, x + 0.06, 0, 2.5, -0.85, -0.73, 0x2b3036);
      b.box(f, -2.5, 2.5, 0.5, 2.3, -0.84, -0.79, 0x8fc3d4);
      b.box(f, -1.6, 1.6, 0.4, 0.52, -0.7, -0.2, 0x9c6b3f);
    }
    // по точкам дорог: остановки в городе и провода за городом
    const key = Math.floor(x0 / CHUNK) + ',' + Math.floor(z0 / CHUNK);
    for (const i of this.pointsOf.get(key) || []) {
      const R = T.roads[T.road[i]], rel = i - R.from;
      if (!T.stops && R.walk && rel % 34 === 17 && !T.crossR[i]) {
        const sd = Math.floor(rel / 34) % 2 ? 1 : -1, p = T.at(i, sd * (R.half + 3.9)), t = T.tan[i], s = T.side[i], f = (x, y, z) => [p.x + t.x * x - s.x * sd * z, p.y + 0.16 + y, p.z + t.z * x - s.z * sd * z];
        b.box(f, -2.6, 2.6, 2.5, 2.66, -0.9, 0.9, 0x2b3036);
        for (const x of [-2.5, 2.5]) b.box(f, x - 0.06, x + 0.06, 0, 2.5, -0.85, -0.73, 0x2b3036);
        b.box(f, -2.5, 2.5, 0.5, 2.3, -0.84, -0.79, 0x8fc3d4);
        b.box(f, -1.6, 1.6, 0.4, 0.52, -0.7, -0.2, 0x9c6b3f);
        b.box(f, 2.56, 2.68, 0.2, 2.3, -0.8, 0.7, BOX[rel % 5]);
      }
      if (R.k === 'road' && rel % 11 === 5) {
        const off = (q) => R.half + 9.5, a = i, z = Math.min(R.to - 1, i + 11), top = (q) => { const p = T.at(q, off(q)); return [p.x, T.soil(p.x, p.z), p.z]; };
        const A = top(a), B = top(z), n = T.nearest(A[0], A[2]);
        if (n && n.d < T.roads[T.road[n.i]].half + 5) continue;
        const f = (x, y, u) => [A[0] + T.side[i].x * x + T.tan[i].x * u, A[1] + y, A[2] + T.side[i].z * x + T.tan[i].z * u];
        b.lathe(f, 6, [[0.17, -0.8], [0.11, 8.2]], 0x7a5a3c);
        b.box(f, -1.3, 1.3, 7.4, 7.6, -0.08, 0.08, 0x6b4d33);
        const m = T.nearest(B[0], B[2]);
        if (z === i + 11 && m && m.d >= T.roads[T.road[m.i]].half + 5)
          for (const e of [-1.2, 0, 1.2]) for (let k = 0; k < 4; k++) {
            const q = (u) => [mix(A[0] + T.side[a].x * e, B[0] + T.side[z].x * e, u), mix(A[1], B[1], u) + 7.65 - 1.3 * 4 * u * (1 - u), mix(A[2] + T.side[a].z * e, B[2] + T.side[z].z * e, u)], p = q(k / 4), r = q((k + 1) / 4), w = [p[0], p[1] + 0.05, p[2]], v = [r[0], r[1] + 0.05, r[2]];
            b.quad(p, r, v, w, dark);
            b.quad(w, v, r, p, dark);
          }
      }
    }
  }
  // ---------- Душанбе: вода, флаг, горы ----------
  cityWater(w) {
    const T = this.track, D = T.def;
    // Река — одна гладкая лента вдоль русла: соседние куски делят общие точки, поэтому нет ни щелей, ни двойного слоя.
    // aR = (расстояние от оси, полуширина, путь по течению): по ним шейдер считает глубину, прозрачность у берега и движение воды.
    const pos = [], riv = [], idx = [];
    for (const r of D.rivers) {
      const P = [];
      for (let q = 0; q < r.p.length - 1; q++) {
        const [ax, az] = r.p[q], [bx, bz] = r.p[q + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 20));
        for (let k = 0; k < n; k++) P.push([mix(ax, bx, k / n), mix(az, bz, k / n)]);
      }
      P.push(r.p[r.p.length - 1]);
      const h = r.w / 2, off = [-h - 2.2, -h + 1, -h * 0.5, 0, h * 0.5, h - 1, h + 2.2];
      let s = 0, last = -1;
      P.forEach(([x, z], q) => {
        const a = P[Math.max(0, q - 1)], b = P[Math.min(P.length - 1, q + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L;
        if (q) s += Math.hypot(x - P[q - 1][0], z - P[q - 1][1]);
        if (Math.max(Math.abs(x), Math.abs(z)) > 2080) return void (last = -1);
        const y = D.over(x, z) - 4.3, at = pos.length / 3;
        for (const o of off) pos.push(x + nx * o, y, z + nz * o), riv.push(o, h, s);
        if (last >= 0) for (let k = 0; k < off.length - 1; k++) idx.push(last + k, last + k + 1, at + k + 1, last + k, at + k + 1, at + k);
        last = at;
      });
    }
    if (idx.length) {
      const g = new THREE.BufferGeometry(), m = waterMaterial(PAL, this.sunDir, this.time, true);
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('aR', new THREE.Float32BufferAttribute(riv, 3));
      g.setIndex(idx);
      this.river = new THREE.Mesh(g, m);
      this.river.renderOrder = -4;
      this.group.add(this.river);
    }
    for (const l of D.lakes) {
      const v = l.p.map(([x, z]) => new THREE.Vector2(x, z));
      let y = -1e9;
      for (const [x, z] of l.p) y = Math.max(y, T.groundAt(x, z));
      for (const t of THREE.ShapeUtils.triangulateShape(v, [])) {
        const q = t.map((i) => [l.p[i][0], y + 0.1, l.p[i][1]]);
        if ((q[1][0] - q[0][0]) * (q[2][2] - q[0][2]) - (q[1][2] - q[0][2]) * (q[2][0] - q[0][0]) > 0) q.reverse();
        w.tri(...q, PAL.water);
      }
    }
    if (!w.p.length) w.tri([0, -50, 0], [1, -50, 0], [0, -50, 1], PAL.water);
  }
  // горы стоят вокруг города: масштаб 1:18 вокруг камеры даёт точно тот же вид, что и настоящие 38 км
  peaks() {
    const m = new THREE.ShaderMaterial({
      uniforms: { uSun: MOOD.sunDir, uSunC: MOOD.sunCol, uLow: MOOD.low, uTop: MOOD.top, uNight: MOOD.night, uWet: MOOD.wet, uK: { value: PEAK_K } },
      vertexShader: 'varying vec3 vP, vN; varying float vD; uniform float uK; void main(){ vP = position; vN = normal; vec4 mv = modelViewMatrix * vec4(position, 1.0); vD = length(mv.xyz) * uK; gl_Position = projectionMatrix * mv; }',
      fragmentShader: `varying vec3 vP, vN; varying float vD; uniform vec3 uSun, uSunC, uLow, uTop; uniform float uNight, uWet;
float h2(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1.0, 0.0)), f.x), mix(h2(i + vec2(0.0, 1.0)), h2(i + 1.0), f.x), f.y); }
void main(){
  vec3 n = normalize(vN); float r = ns(vP.xz * 0.0021) * 0.6 + ns(vP.xz * 0.0067) * 0.4, y = vP.y + (r - 0.5) * 520.0;
  n = normalize(n + vec3(ns(vP.xz * 0.004) - 0.5, 0.0, ns(vP.zx * 0.004 + 7.0) - 0.5) * 0.55);
  vec3 c = mix(vec3(0.17, 0.21, 0.07), vec3(0.31, 0.22, 0.12), smoothstep(200.0, 1000.0, y));
  c = mix(c, vec3(0.27, 0.23, 0.20), smoothstep(0.86, 0.62, n.y));
  c = mix(c, vec3(0.82, 0.86, 0.92), smoothstep(1750.0, 2250.0, y) * smoothstep(0.42, 0.7, n.y));
  float d = max(dot(n, uSun), 0.0);
  c = c * (uSunC * d * 0.95 + mix(uTop, vec3(dot(uTop, vec3(0.33))), 0.45) * (0.30 + 0.16 * n.y));
  // дымка: чем дальше гора, тем ближе её цвет к горизонту
  float f = 1.0 - exp(-vD / mix(80000.0, 12000.0, uWet));
  gl_FragColor = vec4(mix(c, uLow, clamp(f, 0.0, 0.94)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
    });
    const p = (this.peakMesh = new THREE.Mesh(peaksGeometry(this.track.def), m));
    p.renderOrder = -9;
    p.frustumCulled = false;
    p.scale.setScalar(1 / PEAK_K);
    p.onAfterRender = (r) => r.clearDepth(); // дальше рисуется город — всегда поверх гор
    this.group.add(p);
  }
  // государственный флаг 60 × 30 м на мачте 165 м
  flag() {
    const T = this.track, [x, z] = T.def.at(...SIGHTS[0].at), c = document.createElement('canvas'), g = c.getContext('2d');
    c.width = 1024;
    c.height = 512;
    const h = 512 / 7;
    g.fillStyle = '#cc1417'; g.fillRect(0, 0, 1024, h * 2);
    g.fillStyle = '#ffffff'; g.fillRect(0, h * 2, 1024, h * 3);
    g.fillStyle = '#0a6b25'; g.fillRect(0, h * 5, 1024, h * 2);
    // корона и семь звёзд
    g.fillStyle = '#f3bd19';
    const X = 512, Y = 282, star = (sx, sy, r) => { g.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, q = k % 2 ? r * 0.42 : r; g.lineTo(sx + Math.cos(a) * q, sy + Math.sin(a) * q); } g.fill(); };
    g.beginPath(); g.moveTo(X - 46, Y + 34); g.lineTo(X + 46, Y + 34); g.lineTo(X + 42, Y + 20); g.lineTo(X - 42, Y + 20); g.fill();
    for (const [dx, w, t] of [[-32, 15, 16], [0, 19, 34], [32, 15, 16]]) { g.beginPath(); g.moveTo(X + dx - w, Y + 18); g.quadraticCurveTo(X + dx - w, Y - 2, X + dx, Y - t); g.quadraticCurveTo(X + dx + w, Y - 2, X + dx + w, Y + 18); g.fill(); }
    for (let k = 0; k < 7; k++) { const a = Math.PI + ((k + 0.5) / 7) * Math.PI; star(X + Math.cos(a) * 84, Y + 14 + Math.sin(a) * 78, 11); }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    const m = new THREE.MeshLambertMaterial({ map: t, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.12 });
    m.onBeforeCompile = (s) => {
      s.uniforms.uT = this.time;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;').replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat q = uv.x; transformed.z += sin(q * 7.5 - uT * 2.1) * 3.4 * q + sin(q * 15.0 - uT * 3.3 + uv.y * 2.0) * 0.9 * q; transformed.y -= q * q * 4.5;');
    };
    const f = new THREE.Mesh(new THREE.PlaneGeometry(60, 30, 48, 12).translate(30, 0, 0), m);
    f.position.set(x + 0.6, T.groundAt(x, z) + 148, z);
    f.frustumCulled = false;
    this.group.add(f);
  }
  // большие указатели над шоссе
  boards() {
    const T = this.track, R = T.roads[0], L = [['W0', tr('АЭРОДРОМ'), tr('КАНЬОН'), -1], ['W1', tr('ЦЕНТР'), tr('ПОРТ'), -1], ['W2', tr('ПОРТ'), tr('ЛЕС'), -1], ['P1', tr('ЛЕС'), tr('ВОСТОК'), -1], ['F1', tr('ЛЕСНАЯ ТРОПА'), tr('СЕВЕР'), -1], ['N1', tr('ЦЕНТР'), tr('ЧЁРНЫЙ ПИК'), -1], ['M1', tr('ЧЁРНЫЙ ПИК'), tr('КАНЬОН'), -1], ['C1', tr('КАНЬОН'), tr('НАБЕРЕЖНАЯ'), -1], ['A1', tr('АЭРОДРОМ'), tr('ЦЕНТР'), -1]];
    const b = new Builder();
    for (const [n, a, c] of L) {
      const i0 = T.nodes[n].find((i) => T.road[i] === 0);
      if (i0 === undefined) continue;
      for (const dir of [1, -1]) {
        const i = T.step(i0, -dir * 24), p = T.pts[i], t = T.tan[i], s = T.side[i];
        if (T.bridge[i] || T.crossR[i]) continue;
        const f = (x, y, z) => [p.x + s.x * -dir * x - t.x * dir * z, p.y + y, p.z + s.z * -dir * x - t.z * dir * z], w = R.half + 2.7; // z — навстречу едущим, x — вправо для них
        for (const x of [-w, w]) b.box(f, x - 0.18, x + 0.18, -1, 7.6, -0.18, 0.18, PAL.railDark);
        b.box(f, -w, w, 7.3, 7.6, -0.15, 0.15, PAL.railDark);
        const cv = document.createElement('canvas'), q = cv.getContext('2d');
        cv.width = 1024;
        cv.height = 192;
        q.fillStyle = '#0d5a34';
        q.fillRect(0, 0, 1024, 192);
        q.strokeStyle = '#fff';
        q.lineWidth = 8;
        q.strokeRect(12, 12, 1000, 168);
        q.fillStyle = '#fff';
        q.font = '800 64px "NR", "Arial Black", sans-serif';
        q.textBaseline = 'middle';
        q.fillText('↗ ' + a, 44, 100, 470);
        q.textAlign = 'right';
        q.fillText(c + ' ↑', 980, 100, 440);
        const tx = new THREE.CanvasTexture(cv);
        tx.colorSpace = THREE.SRGBColorSpace;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(13, 2.45), new THREE.MeshLambertMaterial({ map: tx, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: 0.22 }));
        m.position.set(...f(2, 6.2, 0.2));
        m.rotation.y = Math.atan2(-t.x * dir, -t.z * dir);
        this.group.add(m);
      }
    }
    const m = b.mesh(this.mat);
    this.group.add(m);
  }

  // ---------- дома и деревья крупного участка ----------
  *addSector(id, s) {
    const b = new Builder(), L = new Leaves(), grp = new THREE.Group();
    const city = this.track.def.city, lite = city && s.b.length ? yield* this.houses(s.b, true) : null;
    let shown = lite;
    if (lite) (shown = this.batch && this.intoBatch(lite)) || (grp.add((shown = lite)));
    else for (const h of s.b) { this.building(b, h); yield; }
    for (const t of s.t) {
      if (t.kind === 'bush') { const q = 1.4 + (t.h % 1.7); L.add('bush', t.x, t.y - 0.2, t.z, q * 1.7, q * 1.15, 2, t.q, t.sh); continue; }
      const H = t.h * 1.25, [cell, k] = { poplar: ['poplar', 0.36], pine: ['pine', 0.56], palm: ['palm', 0.98], round: ['round', 0.8], cactus: ['cactus', 0.42] }[t.kind], hh = t.kind === 'cactus' ? H * 0.55 : H;
      L.add(cell, t.x, t.y - 0.35, t.z, hh * k * (0.9 + (t.q % 1) * 0.25), hh + 0.35, 3, t.q, t.sh);
    }
    if (b.p.length) {
      const m = b.mesh(this.mat);
      m.castShadow = m.receiveShadow = true;
      grp.add(m);
    }
    if (L.p.length) {
      const m = L.mesh(this.leaf);
      m.castShadow = !this.grove; // в городе тень даёт объёмное дерево
      m.customDepthMaterial = this.leafShadow ??= new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.leaf.map, alphaTest: 0.42, side: THREE.DoubleSide });
      grp.add(m);
    }
    this.group.add(grp);
    this.sectors.set(id, { g: grp, x: s.x, z: s.z, lite: shown, full: null });
  }
  // Дальние дома лежат в одной общей сетке: вместо сотен вызовов отрисовки — один, невидимые кварталы отсекаются внутри неё
  intoBatch(lite) {
    const B = this.batch, ids = [];
    for (let round = 0; round < 2; round++) {
      try {
        for (const m of lite.children.slice(ids.length)) { const g = B.addGeometry(m.geometry), i = B.addInstance(g); B.setMatrixAt(i, ONE); ids.push([g, i]); }
        break;
      } catch {
        // место кончилось: сдвигаем живые кварталы к началу; не помогло — остаётся обычная сетка
        if (round || !B.optimize) { for (const [g] of ids) B.deleteGeometry(g); return null; }
        B.optimize();
      }
    }
    for (const m of lite.children) m.geometry.dispose();
    let on = true;
    return { get visible() { return on; }, set visible(v) { if (v !== on) { on = v; for (const [, i] of ids) B.setVisibleAt(i, v); } }, free() { for (const [g] of ids) B.deleteGeometry(g); } };
  }
  *houses(list, lite) {
    const g = new THREE.Group();
    let b = new Builder();
    const flush = () => { if (b.p.length) { const m = b.mesh(this.mat); m.castShadow = m.receiveShadow = !lite; g.add(m); b = new Builder(); } };
    for (const h of list) {
      drawHouse(b, h, lite);
      if (b.p.length > 90000) flush();
      yield;
    }
    flush();
    return g;
  }
  building(b, h) {
    if (h.poly) return drawHouse(b, h);
    const c = Math.cos(h.yaw), s = Math.sin(h.yaw), f = (x, y, z) => [h.x + x * c + z * s, h.y + y, h.z - x * s + z * c], r = seeded(h.id * 97 + 5);
    if (h.house) {
      // домики те же, что на других картах; тени и занятость места здесь не нужны
      const fake = { chunk: () => b, frame: () => f, free: () => true, taken: [], shadowBox() {} };
      return World.prototype.house.call(fake, h.id, 0, h.w, h.d, h.fl, PAL[HOUSE[h.hue]], { gable: h.gable });
    }
    if (h.hangar) {
      const x = h.w / 2, z = h.d / 2, H = h.H, n = 10, P = (k, zz) => { const a = (k / n) * Math.PI; return f(-Math.cos(a) * x, H * 0.45 + Math.sin(a) * H * 0.55, zz); };
      b.box(f, -x, x, -2, H * 0.45, -z, z, 0xc6cbd0);
      for (let k = 0; k < n; k++) {
        b.quad(P(k, z), P(k + 1, z), P(k + 1, -z), P(k, -z), k % 2 ? 0xaeb7bf : 0xbcc4cb);
        b.tri(f(0, H * 0.45, z), P(k + 1, z), P(k, z), 0x9fb0bd);
        b.tri(f(0, H * 0.45, -z), P(k, -z), P(k + 1, -z), 0x9fb0bd);
      }
      b.quad(f(-x * 0.7, 0, z + 0.06), f(x * 0.7, 0, z + 0.06), f(x * 0.7, H * 0.62, z + 0.06), f(-x * 0.7, H * 0.62, z + 0.06), 0x3c4249);
      for (let k = -3; k <= 3; k++) b.quad(f(k * x * 0.2 - 0.12, 0, z + 0.1), f(k * x * 0.2 + 0.12, 0, z + 0.1), f(k * x * 0.2 + 0.12, H * 0.62, z + 0.1), f(k * x * 0.2 - 0.12, H * 0.62, z + 0.1), PAL.center);
      return;
    }
    drawTower(b, f, { i: h.id, w: h.w, d: h.d, H: h.H, low: -4, face: h.hue, kind: h.balcony ? 0.95 : h.kind, shop: !!h.shop, r });
    // техника на крыше
    if (h.H > 14 && h.kind > 0.2) for (let k = 0; k < 3; k++) { const x = (r() - 0.5) * h.w * 0.6, z = (r() - 0.5) * h.d * 0.5, y = h.kind < 0.78 && h.H > 26 ? null : h.H + 0.9; if (y) b.box(f, x - 1, x + 1, y, y + 1.3, z - 0.8, z + 0.8, 0xbfc4c8); }
  }

  // ---------- гараж, в который заезжают ----------
  garage(g) {
    const b = new Builder(), c = Math.cos(g.yaw), s = Math.sin(g.yaw), y = g.y, f = (x, h, z) => [g.x + x * c + z * s, y + h, g.z - x * s + z * c], H = 7;
    // площадка перед воротами и бетонный пол
    const ap = this.track.apron(g), pt = (i, j) => f(ap.U[i], ap.Y[j][i] - y, ap.V[j]);
    for (let j = 0; j < ap.V.length - 1; j++) for (let i = 0; i < ap.U.length - 1; i++) b.tri(pt(i, j), pt(i, j + 1), pt(i + 1, j), PAL.road), b.tri(pt(i + 1, j + 1), pt(i + 1, j), pt(i, j + 1), PAL.road);
    b.quad(f(-13, 0.09, 10), f(13, 0.09, 10), f(13, 0.09, -10), f(-13, 0.09, -10), 0x9a9c9e);
    for (const x of [-4.5, 4.5]) b.quad(f(x - 0.12, 0.11, 9), f(x + 0.12, 0.11, 9), f(x + 0.12, 0.11, -7), f(x - 0.12, 0.11, -7), PAL.center);
    const wall = (x0, x1, z0, z1, y0 = -0.5, y1 = H) => b.box(f, x0, x1, y0, y1, z0, z1, 0x3a3f47, 0x2b2f35);
    wall(-13.35, -12.65, -10, 10); wall(12.65, 13.35, -10, 10); wall(-13.35, 13.35, -10.35, -9.65); wall(-13.35, -4.7, 9.65, 10.35); wall(4.7, 13.35, 9.65, 10.35); wall(-4.7, 4.7, 9.65, 10.35, 5, H);
    b.box(f, -13.8, 13.8, H, H + 0.6, -10.8, 10.8, 0x20252b, 0x3a3f47);
    b.quad(f(-13, H - 0.02, -10), f(13, H - 0.02, -10), f(13, H - 0.02, 10), f(-13, H - 0.02, 10), 0x2b2f35);
    b.box(f, -13.4, 13.4, 5.2, 5.5, 10.36, 10.44, PAL.center);
    // светильники, верстаки, шкафы, колёса, бочки, подъёмник
    for (const x of [-7, 0, 7]) for (const z of [-5, 3]) b.quad(f(x - 2.6, H - 0.1, z - 0.3), f(x + 2.6, H - 0.1, z - 0.3), f(x + 2.6, H - 0.1, z + 0.3), f(x - 2.6, H - 0.1, z + 0.3), 0xffffff, 2.2);
    for (const sd of [-1, 1]) {
      b.box(f, sd * 10.6 - 1.5, sd * 10.6 + 1.5, 0, 1, -8.2, -3.8, 0xc23b2e, 0x8a8f95);
      for (let k = 0; k < 3; k++) b.box(f, sd * 10.6 - 1.52, sd * 10.6 + 1.52, 0.2 + k * 0.28, 0.24 + k * 0.28, -8.25, -3.75, 0x20252b);
      b.box(f, sd * 12.4 - 0.2, sd * 12.4 + 0.2, 1.5, 4.4, -8.6, -3.4, 0x565c64);
      for (let k = 0; k < 9; k++) b.box(f, sd * 12.15 - 0.06, sd * 12.15 + 0.06, 1.9 + (k % 3) * 0.8, 2.4 + (k % 3) * 0.8, -8.1 + k * 0.52, -7.9 + k * 0.52, 0xd8dde2);
      for (let k = 0; k < 4; k++) b.lathe((x, h, z) => f(sd * 11.6 + x, h + 0.02, 4.6 + z), 16, [[0.48, k * 0.28], [0.52, k * 0.28 + 0.06], [0.52, k * 0.28 + 0.2], [0.48, k * 0.28 + 0.26], [0.2, k * 0.28 + 0.26]], (j) => (j === 3 ? 0xc8ccd2 : 0x17181b));
      b.lathe((x, h, z) => f(sd * 11.6 + x, h, 6.6 + z), 14, [[0.42, 0], [0.45, 0.4], [0.42, 0.45], [0.45, 0.85], [0.42, 1.2], [0, 1.2]], sd > 0 ? 0x2a6cb0 : 0xe39a1f);
      // стойки подъёмника
      b.box(f, sd * 6.2 - 0.16, sd * 6.2 + 0.16, 0, 4, -2.3, -1.9, 0xe39a1f);
      b.box(f, sd * 6.2 - 0.35, sd * 6.2 + 0.35, 0, 0.12, -2.7, -1.5, 0x20252b);
    }
    const m = b.mesh(this.mat);
    m.receiveShadow = m.castShadow = true;
    this.group.add(m);
    // ворота: поднимаются, когда подъезжает машина
    const d = new Builder(), n = 8;
    for (let k = 0; k < n; k++) d.box((x, h, z) => [x, h, z], -4.65, 4.65, k * 0.63, k * 0.63 + 0.6, -0.08, 0.08, k % 2 ? 0xd8dde2 : 0xc2c8ce);
    const door = d.mesh(this.mat);
    door.matrixAutoUpdate = true;
    door.position.set(...f(0, 0.05, 9.9));
    door.rotation.y = g.yaw;
    this.group.add(door);
    // вывеска
    const cv = document.createElement('canvas');
    cv.width = 1024;
    cv.height = 160;
    const q = cv.getContext('2d');
    q.fillStyle = '#14161a';
    q.fillRect(0, 0, 1024, 160);
    q.fillStyle = '#ffc61a';
    q.font = 'italic 800 104px "NR", "Arial Black", sans-serif';
    q.textAlign = 'center';
    q.textBaseline = 'middle';
    q.fillText(tr('NITRO ГАРАЖ'), 512, 86);
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(13, 2), new THREE.MeshBasicMaterial({ toneMapped: false, map: tex }));
    sign.position.set(...f(0, 6.5, 10.9));
    sign.rotation.y = g.yaw;
    this.group.add(sign);
    return { ...g, door, open: 0, into: (x, z) => { const dx = x - g.x, dz = z - g.z; return [dx * c - dz * s, dx * s + dz * c]; }, at: f };
  }

  // ---------- каждый кадр ----------
  update(dt, x, z, vx = 0, vz = 0) {
    this.t += dt;
    this.time.value = this.t;
    if (x === undefined) return;
    this.tick = (this.tick || 0) + 1;
    this.stream(x, z, vx, vz);
    // участок построен раньше, чем догрузилась модель: ставим машину, как только она есть (участок уже убран — забываем)
    if (this.late?.length && this.tick % 20 === 0) this.late = this.late.filter(([c, g]) => !g.userData.gone && !this.addParked(c, g));
    this.grove?.update(x, z, this.veg || 60);
    this.props?.update(x, z, (this.veg || 60) * 1.1);
    this.skyMesh.position.set(x, 0, z);
    if (this.peakMesh && this.eye) this.peakMesh.position.set(this.eye.x * (1 - 1 / PEAK_K), this.eye.y * (1 - 1 / PEAK_K), this.eye.z * (1 - 1 / PEAK_K));
    this.lampMat.opacity = MOOD.night.value;
    this.bulbMat.opacity = MOOD.night.value;
    this.lampMat.visible = this.bulbMat.visible = MOOD.night.value > 0.03;
    const green = greenGroup(this.clock ?? this.t * 1000); // те же часы, что у машин потока
    this.lamps.forEach((m, k) => (m.visible = k % 2 ? green !== k >> 1 : green === k >> 1));
    for (const g of this.garages) {
      const near = Math.hypot(g.x - x, g.z - z) < 30;
      g.open += ((near ? 1 : 0) - g.open) * Math.min(1, dt * 3);
      g.door.scale.y = Math.max(0.04, 1 - g.open * 0.96);
      g.door.position.y = g.y + 0.05 + 5 * (1 - g.door.scale.y);
    }
  }
  setDetail(high) {
    this.high = high;
  }
  paved() {
    return false;
  }
  dispose() {
    this.group.removeFromParent();
    const mats = new Set([this.mat, this.leaf, this.lampMat, this.bulbMat, this.grove?.mat]);
    mats.delete(undefined);
    for (const m of this.lamps) mats.add(m);
    this.group.traverse((o) => {
      if (o.userData.keep) return;
      if (o.geometry) o.geometry.dispose();
      if (o.material && !mats.has(o.material) && !o.userData.keepMat) (o.material.map?.dispose(), o.material.dispose());
    });
    this.leaf.map?.dispose();
    this.lampMat.map?.dispose();
    for (const m of mats) m.dispose();
    this.leafShadow?.dispose();
    this.grove?.dispose();
    this.props?.dispose();
    this.batch?.dispose();
    MOOD.night.value = MOOD.wet.value = 0;
  }
  sky() {
    const m = new THREE.Mesh(new THREE.SphereGeometry(2700, 32, 18), skyMaterial(PAL, this.sunDir, this.time, { cover: 0.42 }));
    m.renderOrder = -10;
    m.frustumCulled = false;
    if (this.skyMesh) for (const k in m.material.uniforms) if (!['uN', 'uAtm', 'uCl'].includes(k)) { const v = this.skyMesh.material.uniforms[k].value; m.material.uniforms[k].value = v?.clone ? v.clone() : v; } // для отражений — небо такое же, как сейчас
    if (this.skyMesh) (m.material.uniforms.uAtm.value = this.skyMesh.material.uniforms.uAtm.value), (m.material.uniforms.uClK.value = 0); // объёмные облака привязаны к экрану — в отражениях обычные
    return m;
  }
}
let glowTex = null;
function glowTexture() {
  if (glowTex || typeof document === 'undefined') return glowTex;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d'), l = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  for (const [k, a] of [[0, 1], [0.25, 0.55], [0.6, 0.16], [1, 0]]) l.addColorStop(k, `rgba(255,255,255,${a})`);
  g.fillStyle = l;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  return t;
}
