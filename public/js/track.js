import * as THREE from 'three';
import { pbrTex, pbrSet, addDetail } from './textures.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Размеры трассы (метры)
export const ROAD_HALF = 8;   // половина ширины асфальта
export const CURB_W = 1.6;    // ширина поребрика / обочины
export const WALL = 15;       // расстояние от центра до отбойника

// Опорные точки замкнутой трассы: [x, высота, z]
const CONTROL = [
  [-200, 0, -150], [0, 2, -175], [200, 6, -150], [285, 10, -60], [265, 13, 60],
  [180, 9, 125], [100, 4, 95], [35, 2, 150], [60, 6, 240], [-40, 11, 285],
  [-185, 8, 235], [-265, 4, 120], [-235, 1, 10], [-285, 0, -85],
];

// Палитра ночного города
// Зоны трассы (доля длины круга от старта): порт с контейнерами и кранами, промзона с трубами и вышками.
// Остальное — ночной город. Меняйте from/to, чтобы сдвинуть или растянуть зоны.
export const ZONES = [
  { kind: 'dock', from: 0.1, to: 0.34 },
  { kind: 'industry', from: 0.46, to: 0.9 },
];
export const NEON = { cyan: 0x00e5ff, pink: 0xff2bd6, yellow: 0xfcee0a, orange: 0xff7a1a, red: 0xff2a4d };

export function smoothstep(a, b, x) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

const rnd = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function canvasTexture(w, h, draw, renderer, srgb = true) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return t;
}

function addNoise(g, w, h, amp) {
  const img = g.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * amp;
    d[i] += n;
    d[i + 1] += n;
    d[i + 2] += n;
  }
  g.putImageData(img, 0, 0);
}

// мягкое круглое пятно (для световых пятен на асфальте)
export function glowTexture(size = 128, inner = 0) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(size / 2, size / 2, inner, size / 2, size / 2, size / 2);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.35, 'rgba(255,255,255,0.45)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(c);
}

function box3(w, h, d, mat, x, y, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  return m;
}

export class Track {
  constructor() {
    const pts = CONTROL.map(([x, y, z]) => new THREE.Vector3(x, y, z));
    this.curve = new THREE.CatmullRomCurve3(pts, true, 'centripetal');
    this.length = this.curve.getLength();
    const N = (this.N = Math.round(this.length / 1.5));
    this.seg = this.length / N;
    this.pts = this.curve.getSpacedPoints(N).slice(0, N);
    this.tan = [];
    this.side = [];
    for (let i = 0; i < N; i++) {
      const a = this.pts[(i - 1 + N) % N];
      const b = this.pts[(i + 1) % N];
      const t = new THREE.Vector3(b.x - a.x, 0, b.z - a.z).normalize();
      this.tan.push(t);
      this.side.push(new THREE.Vector3(t.z, 0, -t.x));
    }
    // кривизна (1/радиус, знак: >0 — поворот налево) и «насколько это поворот» 0..1
    const yawOf = (t) => Math.atan2(t.x, t.z);
    this.curv = [];
    for (let i = 0; i < N; i++) {
      const a = yawOf(this.tan[(i + 3) % N]) - yawOf(this.tan[(i - 3 + N) % N]);
      this.curv.push(Math.atan2(Math.sin(a), Math.cos(a)) / (6 * this.seg));
    }
    this.corner = this.curv.map((_, i) => {
      let m = 0;
      for (let k = -14; k <= 14; k++) m = Math.max(m, Math.abs(this.curv[(i + k + N) % N]));
      return smoothstep(1 / 110, 1 / 55, m);
    });

    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity, minY = Infinity;
    for (const p of this.pts) {
      minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x);
      minZ = Math.min(minZ, p.z); maxZ = Math.max(maxZ, p.z);
      minY = Math.min(minY, p.y);
    }
    this.bounds = { minX, maxX, minZ, maxZ };
    this.cx = (minX + maxX) / 2;
    this.cz = (minZ + maxZ) / 2;
    this.groundY = minY - 0.6;
  }

  // Точка на трассе: индекс i, смещение off от осевой, подъём dy
  at(i, off, dy = 0) {
    const p = this.pts[i], s = this.side[i];
    return new THREE.Vector3(p.x + s.x * off, p.y + dy, p.z + s.z * off);
  }

  zoneAt(i) {
    const f = i / this.N;
    const z = ZONES.find((zz) => f >= zz.from && f <= zz.to);
    return z ? z.kind : null;
  }

  // Поребрик есть только в поворотах (на прямых — гладкая обочина)
  isCurb(i) {
    return this.corner[i] > 0.3;
  }

  // Проекция точки (x,z) на трассу. hint — индекс с прошлого кадра для быстрого поиска.
  project(x, z, hint = -1) {
    const N = this.N;
    let best = 0, bd = Infinity;
    if (hint >= 0) {
      for (let k = -30; k <= 30; k++) {
        const i = (hint + k + N) % N;
        const p = this.pts[i];
        const d = (p.x - x) ** 2 + (p.z - z) ** 2;
        if (d < bd) { bd = d; best = i; }
      }
    }
    if (hint < 0 || bd > 900) {
      ({ best, bd } = this.nearestGlobal(x, z));
    }
    const p = this.pts[best], t = this.tan[best], s = this.side[best];
    const dx = x - p.x, dz = z - p.z;
    const along = dx * t.x + dz * t.z;
    const off = dx * s.x + dz * s.z;
    const nxt = this.pts[(best + 1) % N], prv = this.pts[(best - 1 + N) % N];
    const slope = (nxt.y - prv.y) / (2 * this.seg);
    return { i: best, off, along, y: p.y + slope * along, slope, t, s };
  }

  nearestGlobal(x, z) {
    const N = this.N;
    let best = 0, bd = Infinity;
    for (let i = 0; i < N; i += 4) {
      const p = this.pts[i];
      const d = (p.x - x) ** 2 + (p.z - z) ** 2;
      if (d < bd) { bd = d; best = i; }
    }
    const c = best;
    for (let k = -4; k <= 4; k++) {
      const i = (c + k + N) % N;
      const p = this.pts[i];
      const d = (p.x - x) ** 2 + (p.z - z) ** 2;
      if (d < bd) { bd = d; best = i; }
    }
    return { best, bd };
  }

  // Высота земли: у трассы — под дорогой (насыпь), дальше — ровный город
  terrainInfo(x, z) {
    const { best, bd } = this.nearestGlobal(x, z);
    const d = Math.sqrt(bd);
    const p = this.pts[best];
    const k = smoothstep(WALL + 2, WALL + 60, d);
    const h = (p.y - 0.35) * (1 - k) + this.groundY * k;
    const r = Math.hypot(x - this.cx, z - this.cz);
    return { h, d, r };
  }

  // Место на стартовой решётке (за линией старта)
  gridPose(slot) {
    const row = Math.floor(slot / 2), col = slot % 2;
    const back = 8 + row * 9;
    const i = (((-Math.round(back / this.seg)) % this.N) + this.N) % this.N;
    const t = this.tan[i];
    return { pos: this.at(i, col ? 3.4 : -3.4, 0), yaw: Math.atan2(t.x, t.z), i };
  }

  // Матрица «лежит на дороге» с учётом уклона (для световых пятен)
  roadMatrix(i, off, size, dy = 0.03) {
    const N = this.N;
    const a = this.pts[(i - 1 + N) % N], b = this.pts[(i + 1) % N];
    const t3 = new THREE.Vector3().subVectors(b, a).normalize();
    const s = this.side[i];
    const n = new THREE.Vector3().crossVectors(t3, s).normalize();
    const m = new THREE.Matrix4().makeBasis(s, n, t3);
    m.scale(new THREE.Vector3(size, 1, size));
    m.setPosition(this.at(i, off, dy));
    return m;
  }

  // Геометрия ленты вдоль трассы между двумя линиями (участок i0..i0+count)
  stripGeo(fa, fb, vLen, i0 = 0, count = this.N) {
    const N = this.N;
    const pos = new Float32Array((count + 1) * 6);
    const uv = new Float32Array((count + 1) * 4);
    const idx = [];
    for (let k = 0; k <= count; k++) {
      const i = (i0 + k) % N;
      const a = fa(i), b = fb(i);
      pos.set([a.x, a.y, a.z, b.x, b.y, b.z], k * 6);
      const v = ((i0 + k) * this.seg) / vLen;
      uv.set([0, v, 1, v], k * 4);
      if (k < count) {
        const o = k * 2;
        idx.push(o, o + 2, o + 1, o + 1, o + 2, o + 3);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  strip(fa, fb, vLen, mat) {
    mat.side = THREE.DoubleSide;
    return new THREE.Mesh(this.stripGeo(fa, fb, vLen), mat);
  }

  // Участки трассы, где выполняется условие (для поребриков и шевронов)
  ranges(test) {
    const N = this.N, out = [];
    let start = -1;
    for (let k = 0; k <= N; k++) {
      const ok = k < N && test(k);
      if (ok && start < 0) start = k;
      if (!ok && start >= 0) {
        out.push([start, k - start]);
        start = -1;
      }
    }
    return out;
  }

  build(scene, renderer) {
    this.renderer = renderer;
    // ---- мокрый асфальт ----
    const asphalt = canvasTexture(512, 512, (g, w, h) => {
      g.fillStyle = '#1a1b21';
      g.fillRect(0, 0, w, h);
      addNoise(g, w, h, 20);
      g.fillStyle = 'rgba(0,0,0,0.28)';
      g.fillRect(128, 0, 44, h);
      g.fillRect(w - 172, 0, 44, h);
      g.fillStyle = '#dfe3ee';
      g.fillRect(12, 0, 9, h);
      g.fillRect(w - 21, 0, 9, h);
      g.fillRect(w / 2 - 4, 0, 8, h / 2);
    }, renderer);
    // карта шероховатости: лужи — почти зеркальные
    const wet = canvasTexture(256, 256, (g, w, h) => {
      g.fillStyle = '#8a8a8a';
      g.fillRect(0, 0, w, h);
      for (let k = 0; k < 34; k++) {
        const x = Math.random() * w, y = Math.random() * h, r = 10 + Math.random() * 42;
        const grd = g.createRadialGradient(x, y, 0, x, y, r);
        grd.addColorStop(0, 'rgba(14,14,14,1)');
        grd.addColorStop(0.6, 'rgba(14,14,14,0.7)');
        grd.addColorStop(1, 'rgba(14,14,14,0)');
        g.fillStyle = grd;
        g.fillRect(0, 0, w, h);
      }
      addNoise(g, w, h, 26);
    }, renderer, false);
    wet.repeat.set(1.3, 0.42);
    // фото-асфальт Poly Haven: рельеф (normal) плиткой 2×2 м + цветовая фактура поверх нарисованной разметки
    const roadMat = new THREE.MeshStandardMaterial({
      map: asphalt, roughnessMap: wet, roughness: 1, metalness: 0, envMapIntensity: 1.5,
      normalMap: pbrTex('asphalt_track_nor_gl', 8, 10), normalScale: new THREE.Vector2(0.9, 0.9),
    });
    addDetail(roadMat, pbrTex('asphalt_track_diff', 8, 10), 0.121, 0.85);
    const road = this.strip((i) => this.at(i, -ROAD_HALF, 0), (i) => this.at(i, ROAD_HALF, 0), 20, roadMat);
    road.receiveShadow = true;
    scene.add(road);

    // ---- обочина (на прямых гладкая, ровно по физике) ----
    const shoulderMat = new THREE.MeshStandardMaterial({
      color: 0x5a5c63, ...pbrSet('asphalt_track', 1, 5), roughness: 0.9, envMapIntensity: 1.2,
    });
    for (const s of [-1, 1]) {
      const m = this.strip((i) => this.at(i, s * ROAD_HALF, 0.005), (i) => this.at(i, s * (ROAD_HALF + CURB_W), 0.005), 10, shoulderMat);
      m.receiveShadow = true;
      scene.add(m);
    }

    // ---- поребрики только в поворотах: жёлто-чёрные ----
    const curbTex = canvasTexture(64, 128, (g, w, h) => {
      g.fillStyle = '#fcee0a'; g.fillRect(0, 0, w, h / 2);
      g.fillStyle = '#101014'; g.fillRect(0, h / 2, w, h / 2);
      addNoise(g, w, h, 12);
    }, renderer);
    const curbMat = new THREE.MeshStandardMaterial({
      map: curbTex, emissiveMap: curbTex, emissive: 0xffffff, emissiveIntensity: 0.35, roughness: 0.5, side: THREE.DoubleSide,
    });
    const curbGeos = [];
    for (const [i0, n] of this.ranges((i) => this.isCurb(i))) {
      for (const s of [-1, 1]) {
        curbGeos.push(this.stripGeo((i) => this.at(i, s * ROAD_HALF, 0.03), (i) => this.at(i, s * (ROAD_HALF + CURB_W), 0.09), 4, i0, n));
      }
    }
    if (curbGeos.length) {
      const curbs = new THREE.Mesh(mergeGeometries(curbGeos), curbMat);
      curbs.receiveShadow = true;
      scene.add(curbs);
    }

    // ---- отбойники: бетон (фото-текстура Poly Haven) + неоновая полоса сверху ----
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0x6c6e74, ...pbrSet('concrete_wall_003', 1, 4), roughness: 1, metalness: 0, envMapIntensity: 0.9,
    });
    for (const s of [-1, 1]) {
      const m = this.strip((i) => this.at(i, s * WALL, -0.6), (i) => this.at(i, s * WALL, 1.05), 8, wallMat.clone());
      m.castShadow = true;
      m.receiveShadow = true;
      scene.add(m);
      // неон: слева розовый, справа голубой — сразу видно, где какой край
      const neonMat = new THREE.MeshBasicMaterial({ color: s < 0 ? NEON.pink : NEON.cyan, side: THREE.DoubleSide });
      neonMat.color.multiplyScalar(3.2);
      scene.add(new THREE.Mesh(this.stripGeo((i) => this.at(i, s * (WALL - 0.02), 1.05), (i) => this.at(i, s * (WALL - 0.02), 1.22), 8), neonMat));
    }

    // ---- шевроны на внешней стене тугих поворотов: светящиеся стрелки по ходу движения ----
    const chevTex = canvasTexture(64, 128, (g, w, h) => {
      g.fillStyle = '#08080b'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#fcee0a';
      g.beginPath();
      // остриё вверх по холсту = вперёд по ходу движения (v растёт по трассе)
      g.moveTo(8, h * 0.8); g.lineTo(w / 2, h * 0.45); g.lineTo(w - 8, h * 0.8);
      g.lineTo(w - 8, h * 0.55); g.lineTo(w / 2, h * 0.2); g.lineTo(8, h * 0.55);
      g.closePath();
      g.fill();
    }, renderer);
    const chevMat = new THREE.MeshBasicMaterial({ map: chevTex, side: THREE.DoubleSide });
    chevMat.color.setScalar(2.4);
    const chevGeos = [];
    for (const [i0, n] of this.ranges((i) => Math.abs(this.curv[i]) > 1 / 48)) {
      const mid = (i0 + Math.floor(n / 2)) % this.N;
      const outer = this.curv[mid] > 0 ? 1 : -1; // поворот налево → внешняя стена справа
      const a = Math.max(0, i0 - 12), cnt = n + 24;
      chevGeos.push(this.stripGeo((i) => this.at(i, outer * (WALL - 0.05), 0.0), (i) => this.at(i, outer * (WALL - 0.05), 0.95), 3.2, a, cnt));
    }
    if (chevGeos.length) scene.add(new THREE.Mesh(mergeGeometries(chevGeos), chevMat));

    this.buildGround(scene, renderer);
    this.buildLamps(scene);
    this.buildCity(scene, renderer);
    this.buildStart(scene, renderer);
  }

  buildGround(scene, renderer) {
    const { minX, maxX, minZ, maxZ } = this.bounds;
    const sx = maxX - minX + 3200, sz = maxZ - minZ + 3200;
    const segs = 300;
    const geo = new THREE.PlaneGeometry(sx, sz, segs, segs);
    geo.rotateX(-Math.PI / 2);
    const P = geo.attributes.position;
    const colors = new Float32Array(P.count * 3);
    const c = new THREE.Color();
    const conA = new THREE.Color(0x121318), conB = new THREE.Color(0x1b1c22), grit = new THREE.Color(0x221f1d);
    for (let v = 0; v < P.count; v++) {
      const x = P.getX(v) + this.cx, z = P.getZ(v) + this.cz;
      const { h, d } = this.terrainInfo(x, z);
      P.setXYZ(v, x, h, z);
      const n = 0.5 + 0.5 * Math.sin(x * 0.03 + Math.sin(z * 0.02) * 2) * Math.cos(z * 0.035);
      c.copy(conA).lerp(conB, n);
      c.lerp(grit, 1 - smoothstep(WALL + 2, WALL + 10, d));
      colors.set([c.r, c.g, c.b], v * 3);
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const tex = canvasTexture(128, 128, (g, w, hh) => {
      g.fillStyle = '#c8c8c8'; g.fillRect(0, 0, w, hh);
      addNoise(g, w, hh, 60);
    }, renderer);
    tex.repeat.set(sx / 8, sz / 8);
    const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, map: tex, roughness: 0.7, envMapIntensity: 0.6 }));
    mesh.receiveShadow = true;
    scene.add(mesh);
  }

  // Фонари с вылетом над дорогой и цветными пятнами света на асфальте
  buildLamps(scene) {
    const count = Math.floor(this.length / 36);
    const H = 9, REACH = 9;
    const poleGeo = new THREE.CylinderGeometry(0.12, 0.17, H, 8);
    poleGeo.translate(0, H / 2, 0);
    const armGeo = new THREE.BoxGeometry(0.12, 0.12, REACH);
    armGeo.translate(0, H, REACH / 2);
    const headGeo = new THREE.BoxGeometry(0.5, 0.12, 1.4);
    headGeo.translate(0, H - 0.1, REACH);
    const metal = new THREE.MeshStandardMaterial({ color: 0x23262e, metalness: 0.8, roughness: 0.35 });
    const poles = new THREE.InstancedMesh(mergeGeometries([poleGeo, armGeo]), metal, count);
    const headMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    headMat.color.setScalar(3.5);
    const heads = new THREE.InstancedMesh(headGeo, headMat, count);
    const poolMat = new THREE.MeshBasicMaterial({
      map: glowTexture(128), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
    });
    poolMat.color.setScalar(0.7);
    const poolGeo = new THREE.PlaneGeometry(1, 1);
    poolGeo.rotateX(-Math.PI / 2);
    const pools = new THREE.InstancedMesh(poolGeo, poolMat, count);
    const cols = [new THREE.Color(0xffd7a8), new THREE.Color(NEON.cyan), new THREE.Color(0xffd7a8), new THREE.Color(NEON.pink)];
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1);
    for (let j = 0; j < count; j++) {
      const i = Math.floor((j * this.N) / count);
      const sgn = j % 2 ? 1 : -1;
      const t = this.tan[i];
      // рука фонаря смотрит к дороге
      const yaw = Math.atan2(t.x, t.z) + (sgn > 0 ? -Math.PI / 2 : Math.PI / 2);
      m.compose(this.at(i, sgn * (WALL + 1.3), -0.6), q.setFromAxisAngle(up, yaw), one);
      poles.setMatrixAt(j, m);
      heads.setMatrixAt(j, m);
      const col = cols[j % cols.length];
      heads.setColorAt(j, col);
      pools.setMatrixAt(j, this.roadMatrix(i, sgn * (WALL + 1.3 - REACH - 1.5), 28));
      pools.setColorAt(j, col);
    }
    poles.castShadow = true;
    scene.add(poles, heads, pools);
  }

  // Город: здания с окнами (одна геометрия), неоновые вывески, небоскрёбы на горизонте
  buildCity(scene, renderer) {
    const winTex = canvasTexture(512, 512, (g, w, h) => {
      g.fillStyle = '#040406';
      g.fillRect(0, 0, w, h);
      const warm = ['#ffcf8a', '#ffe3a8', '#fff2d8', '#ffb870'], cool = ['#9ff6ff', '#cfe8ff', '#b8c8ff'], neon = ['#ff9be8', '#9ff6ff'];
      const ROWS = 16, COLS = 16, cw = w / COLS, rh = h / ROWS;
      for (let y = 0; y < ROWS; y++) {
        if (Math.random() < 0.07) continue; // технический этаж без окон
        const office = Math.random() < 0.35; // офисный этаж: светится целиком холодным светом
        const floorLit = office ? Math.random() < 0.5 : 0;
        for (let x = 0; x < COLS; x++) {
          const on = office ? floorLit && Math.random() < 0.92 : Math.random() < 0.3;
          const ww = cw * (office ? 0.86 : 0.62), wh = rh * (office ? 0.62 : 0.52);
          const x0 = x * cw + (cw - ww) / 2, y0 = y * rh + rh * 0.24;
          if (on) {
            const base = office ? pick(cool) : Math.random() < 0.06 ? pick(neon) : pick(warm);
            const gr = g.createLinearGradient(0, y0, 0, y0 + wh);
            gr.addColorStop(0, base);
            gr.addColorStop(1, '#2a2018');
            g.globalAlpha = 0.45 + Math.random() * 0.55;
            g.fillStyle = gr;
            g.fillRect(x0, y0, ww, wh);
            if (!office && Math.random() < 0.4) {
              g.globalAlpha = 0.75; // штора закрывает часть окна
              g.fillStyle = '#0c0a0a';
              g.fillRect(x0, y0, ww * rnd(0.3, 0.7), wh);
            }
          } else {
            g.globalAlpha = 1;
            g.fillStyle = Math.random() < 0.5 ? '#0b0c12' : '#10121a';
            g.fillRect(x0, y0, ww, wh);
          }
        }
        g.globalAlpha = 1;
        g.fillStyle = '#000';
        g.fillRect(0, y * rh, w, 2); // междуэтажное перекрытие
      }
      g.globalAlpha = 1;
    }, renderer);
    const geos = [];
    const placed = [];
    const ROOF_UV = 0.003;
    const addBuilding = (x, z, w, d, h, yaw) => {
      const base = this.terrainInfo(x, z).h - 1.5;
      const g = new THREE.BoxGeometry(w, h, d);
      const uv = g.attributes.uv;
      for (let f = 0; f < 6; f++) {
        for (let v = f * 4; v < f * 4 + 4; v++) {
          if (f === 2 || f === 3) { uv.setXY(v, ROOF_UV, 1 - ROOF_UV); continue; }
          const width = f < 2 ? d : w;
          uv.setXY(v, uv.getX(v) * Math.max(1, Math.round(width / 3.2)) / 16, uv.getY(v) * Math.max(1, Math.round(h / 3.4)) / 16);
        }
      }
      const m = new THREE.Matrix4().makeRotationY(yaw);
      m.setPosition(x, base + h / 2, z);
      g.applyMatrix4(m);
      geos.push(g);
      placed.push({ x, z, r: Math.hypot(w, d) / 2 });
    };
    const free = (x, z, r) => placed.every((p) => Math.hypot(p.x - x, p.z - z) > p.r + r * 0.85);
    const clearOfTrack = (x, z, w, d, yaw, min) => {
      const c = Math.cos(yaw), s = Math.sin(yaw);
      for (const [a, b] of [[0, 0], [w / 2, d / 2], [-w / 2, d / 2], [w / 2, -d / 2], [-w / 2, -d / 2]]) {
        // a — вдоль локальной X, b — вдоль локальной Z
        const px = x + a * c + b * s, pz = z - a * s + b * c;
        if (Math.sqrt(this.nearestGlobal(px, pz).bd) < min) return false;
      }
      return true;
    };

    // вывески: 8 типов, у каждого свой InstancedMesh
    const SIGNS = [
      ['RAMEN', NEON.pink], ['NEON', NEON.cyan], ['VOLT', NEON.yellow], ['HOTEL', NEON.pink],
      ['ZERO', NEON.cyan], ['BAR 24', NEON.orange], ['夜城', NEON.pink, true], ['電脳', NEON.cyan, true],
    ];
    const signMats = SIGNS.map(([text, col, vert]) => {
      const W = vert ? 128 : 512, H = vert ? 384 : 192;
      const tex = canvasTexture(W, H, (g) => {
        const css = '#' + new THREE.Color(col).getHexString();
        g.fillStyle = '#06060a';
        g.fillRect(0, 0, W, H);
        g.strokeStyle = css;
        g.lineWidth = 8;
        g.shadowColor = css;
        g.shadowBlur = 18;
        g.strokeRect(10, 10, W - 20, H - 20);
        g.fillStyle = '#ffffff';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        if (vert) {
          g.font = '900 96px "Yu Gothic", "Meiryo", sans-serif';
          [...text].forEach((ch, k) => g.fillText(ch, W / 2, H * (0.3 + k * 0.4)));
        } else {
          g.font = 'italic 900 120px "Bahnschrift", "Segoe UI", Arial, sans-serif';
          g.fillText(text, W / 2, H / 2 + 6);
        }
        g.globalCompositeOperation = 'multiply';
        g.fillStyle = css;
        g.fillRect(0, 0, W, H);
      }, renderer);
      tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
      const mat = new THREE.MeshBasicMaterial({ map: tex });
      mat.color.setScalar(2.6);
      return { mat, vert, list: [] };
    });

    // первая линия домов вдоль трассы — с вывесками к дороге
    const N = this.N;
    for (let i = 0; i < N; ) {
      i += Math.round(rnd(26, 48) / this.seg);
      if (i >= N) break;
      if (i < 45 || i > N - 45) continue; // у старта — трибуна и арка
      if (this.zoneAt(i)) continue; // в порту и промзоне вместо домов — установки (industry.js)
      for (const s of [-1, 1]) {
        if (Math.random() < 0.2) continue;
        const w = rnd(16, 34), d = rnd(14, 26), h = rnd(16, 52);
        const off = s * (WALL + 8 + d / 2 + rnd(0, 6));
        const c = this.at(i, off);
        const t = this.tan[i];
        const yaw = Math.atan2(t.x, t.z);
        // локальная X дома = поперёк трассы, Z = вдоль
        if (!free(c.x, c.z, Math.hypot(w, d) / 2) || !clearOfTrack(c.x, c.z, d, w, yaw, WALL + 5)) continue;
        addBuilding(c.x, c.z, d, w, h, yaw);
        if (Math.random() < 0.7) {
          const type = signMats[Math.floor(Math.random() * signMats.length)];
          const sw = type.vert ? rnd(2.4, 3.2) : rnd(7, 11);
          const sh = type.vert ? sw * 3 : sw * 0.375;
          const base = this.terrainInfo(c.x, c.z).h - 1.5;
          const y = base + Math.min(h - sh / 2 - 1, rnd(7, 20));
          const local = new THREE.Vector3(-s * (d / 2 + 0.15), 0, rnd(-w / 4, w / 4)).applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
          const m = new THREE.Matrix4().makeRotationY(yaw - s * Math.PI / 2);
          m.scale(new THREE.Vector3(sw, sh, 1));
          m.setPosition(c.x + local.x, y, c.z + local.z);
          type.list.push(m);
        }
      }
    }
    // дальние кварталы
    const { minX, maxX, minZ, maxZ } = this.bounds;
    for (let tries = 0, n = 0; n < 230 && tries < 4000; tries++) {
      const x = rnd(minX - 380, maxX + 380), z = rnd(minZ - 380, maxZ + 380);
      const w = rnd(18, 45), d = rnd(18, 45), yaw = rnd(0, Math.PI);
      const dist = Math.sqrt(this.nearestGlobal(x, z).bd);
      if (dist < WALL + 30 || !free(x, z, Math.hypot(w, d) / 2) || !clearOfTrack(x, z, w, d, yaw, WALL + 22)) continue;
      addBuilding(x, z, w, d, rnd(25, 80) + (dist > 120 ? rnd(0, 90) : 0), yaw);
      n++;
    }
    // небоскрёбы на горизонте
    for (let k = 0; k < 18; k++) {
      const a = (k / 18) * Math.PI * 2 + rnd(-0.1, 0.1), r = rnd(900, 1250);
      addBuilding(this.cx + Math.cos(a) * r, this.cz + Math.sin(a) * r, rnd(60, 110), rnd(60, 110), rnd(220, 430), rnd(0, Math.PI));
    }
    const cityMat = new THREE.MeshStandardMaterial({
      color: 0x1c1d26, emissiveMap: winTex, emissive: 0xffffff, emissiveIntensity: 1.3, roughness: 0.45, metalness: 0.5, envMapIntensity: 0.8,
    });
    const city = new THREE.Mesh(mergeGeometries(geos), cityMat);
    city.castShadow = true;
    city.receiveShadow = true;
    scene.add(city);

    const signGeo = new THREE.PlaneGeometry(1, 1);
    for (const t of signMats) {
      if (!t.list.length) continue;
      const im = new THREE.InstancedMesh(signGeo, t.mat, t.list.length);
      t.list.forEach((m, k) => im.setMatrixAt(k, m));
      scene.add(im);
    }

    // три большие голограммы над городом (неподвижные — не отвлекают)
    const holoTex = canvasTexture(512, 256, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      g.font = 'italic 900 110px "Bahnschrift", "Segoe UI", Arial, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#ffffff';
      g.fillText('NITRO', w / 2, h * 0.36);
      g.fillText('RUSH', w / 2, h * 0.78);
      g.globalCompositeOperation = 'destination-out';
      g.fillStyle = 'rgba(0,0,0,0.5)';
      for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 2);
    }, renderer);
    holoTex.wrapS = holoTex.wrapT = THREE.ClampToEdgeWrapping;
    const holoMat = new THREE.MeshBasicMaterial({
      map: holoTex, color: NEON.cyan, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    });
    holoMat.color.multiplyScalar(1.6);
    for (const [a, r] of [[0.6, 520], [2.6, 560], [4.4, 500]]) {
      const holo = new THREE.Mesh(new THREE.PlaneGeometry(120, 60), holoMat);
      holo.position.set(this.cx + Math.cos(a) * r, 150, this.cz + Math.sin(a) * r);
      holo.lookAt(this.cx, 120, this.cz);
      scene.add(holo);
    }
  }

  buildStart(scene, renderer) {
    const t = this.tan[0], p = this.pts[0];
    const g = new THREE.Group();
    g.position.copy(p);
    g.rotation.y = Math.atan2(t.x, t.z);

    const checker = canvasTexture(256, 32, (c, w, h) => {
      for (let x = 0; x < w; x += 16)
        for (let y = 0; y < h; y += 16) {
          c.fillStyle = (x / 16 + y / 16) % 2 ? '#111' : '#f5f5f5';
          c.fillRect(x, y, 16, 16);
        }
    }, renderer);
    const line = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_HALF * 2, 2), new THREE.MeshStandardMaterial({ map: checker, roughness: 0.4 }));
    line.rotation.x = -Math.PI / 2;
    line.position.y = 0.025;
    line.receiveShadow = true;
    g.add(line);

    // арка: колонны за отбойниками (сквозь них больше нельзя проехать)
    const metal = new THREE.MeshStandardMaterial({ color: 0x1b1d24, metalness: 0.85, roughness: 0.3 });
    const PX = WALL + 1.4;
    for (const s of [-1, 1]) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(1, 9, 1), metal);
      pillar.position.set(s * PX, 4.5, 0);
      pillar.castShadow = true;
      g.add(pillar);
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.12, 8.6, 0.12), new THREE.MeshBasicMaterial({ color: new THREE.Color(s < 0 ? NEON.pink : NEON.cyan).multiplyScalar(3) }));
      strip.position.set(s * (PX - 0.56), 4.5, 0.4);
      g.add(strip);
    }
    const banner = canvasTexture(1024, 128, (c, w, h) => {
      const grd = c.createLinearGradient(0, 0, w, 0);
      grd.addColorStop(0, '#ff2bd6'); grd.addColorStop(0.5, '#00e5ff'); grd.addColorStop(1, '#ff2bd6');
      c.fillStyle = '#07070b'; c.fillRect(0, 0, w, h);
      c.fillStyle = grd; c.fillRect(0, 0, w, 6); c.fillRect(0, h - 6, w, 6);
      c.font = 'italic 900 76px "Bahnschrift", "Segoe UI", Arial, sans-serif';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = '#fcee0a';
      c.fillText('NITRO RUSH  //  START', w / 2, h / 2 + 4);
    }, renderer);
    banner.wrapS = banner.wrapT = THREE.ClampToEdgeWrapping;
    const beamMat = new THREE.MeshStandardMaterial({ map: banner, emissive: 0xffffff, emissiveMap: banner, emissiveIntensity: 2.2, roughness: 0.5 });
    const beam = new THREE.Mesh(new THREE.BoxGeometry(PX * 2 + 1, 1.8, 0.6), [metal, metal, metal, metal, beamMat, beamMat]);
    beam.position.y = 9;
    beam.castShadow = true;
    g.add(beam);

    // трибуна со зрителями и неоновой кромкой крыши
    const standMat = new THREE.MeshStandardMaterial({ color: 0x2a2c35, roughness: 0.6, metalness: 0.3 });
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x15161c, metalness: 0.6, roughness: 0.35 });
    const stand = new THREE.Group();
    stand.position.set(-(WALL + 5), 0, 0);
    const rows = 7, len = 60;
    const fans = new THREE.InstancedMesh(new THREE.BoxGeometry(0.45, 0.7, 0.45), new THREE.MeshStandardMaterial({ roughness: 0.8 }), rows * 70);
    const mm = new THREE.Matrix4(), cc = new THREE.Color();
    let nf = 0;
    stand.add(box3(10, 4, len, standMat, -5 - 0.5, -2, 0));
    for (let r = 0; r < rows; r++) {
      stand.add(box3(1.4, 0.5 + r * 0.8, len, standMat, -r * 1.4, (0.5 + r * 0.8) / 2, 0));
      for (let k = 0; k < 70; k++) {
        if (Math.random() < 0.25) continue;
        mm.makeTranslation(-r * 1.4 + (Math.random() - 0.5) * 0.4, 0.5 + r * 0.8 + 0.35, -len / 2 + 0.5 + k * (len - 1) / 70);
        fans.setMatrixAt(nf, mm);
        const phone = Math.random() < 0.06;
        fans.setColorAt(nf++, phone ? cc.setHSL(0.55, 0.3, 0.75) : cc.setHSL(rnd(0.55, 0.75), rnd(0.05, 0.25), rnd(0.07, 0.2)));
      }
    }
    fans.count = nf;
    fans.castShadow = true;
    stand.add(fans);
    const roofY = rows * 0.8 + 4.2;
    stand.add(box3(rows * 1.4 + 2, 0.3, len + 2, roofMat, -(rows * 1.4) / 2 + 0.7, roofY, 0));
    const edge = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.15, len + 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(NEON.pink).multiplyScalar(3) }));
    edge.position.set(1.75, roofY - 0.1, 0);
    stand.add(edge);
    for (const z of [-len / 2, 0, len / 2]) stand.add(box3(0.3, roofY, 0.3, metal, -rows * 1.4 + 0.5, roofY / 2, z));
    stand.traverse((o) => o.isMesh && o.material !== edge.material && (o.castShadow = o.receiveShadow = true));
    g.add(stand);

    // неоновые столбы вдоль стартовой прямой
    const tubeCols = [NEON.pink, NEON.cyan, NEON.yellow, NEON.cyan];
    for (let k = 0; k < 8; k++) {
      const tube = new THREE.Mesh(new THREE.BoxGeometry(0.14, 5, 0.14), new THREE.MeshBasicMaterial({ color: new THREE.Color(tubeCols[k % 4]).multiplyScalar(3) }));
      tube.position.set(WALL + 2.5, 2.4, -40 + k * 11);
      g.add(tube);
    }
    scene.add(g);
    this.startGroup = g;
  }
}
