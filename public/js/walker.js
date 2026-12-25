// Пеший персонаж: своя модель со скелетом (одна сетка), движения, столкновения и камера.
// Модель собрана здесь же из колец вокруг костей — чужих файлов нет, весит ноль байт загрузки.
import * as THREE from 'three';

// ---------- модель ----------
const BONES = [ // имя, родитель, место сустава
  ['hips', -1, 0, 0.95, 0], ['spine', 0, 0, 1.12, 0], ['chest', 1, 0, 1.32, 0], ['head', 2, 0, 1.52, 0],
  ['armL', 2, 0.19, 1.43, 0], ['foreL', 4, 0.215, 1.15, 0], ['armR', 2, -0.19, 1.43, 0], ['foreR', 6, -0.215, 1.15, 0],
  ['legL', 0, 0.092, 0.92, 0], ['shinL', 8, 0.095, 0.5, 0], ['footL', 9, 0.095, 0.09, 0], ['legR', 0, -0.092, 0.92, 0], ['shinR', 11, -0.095, 0.5, 0], ['footR', 12, -0.095, 0.09, 0],
];
const B = Object.fromEntries(BONES.map((b, i) => [b[0], i]));
export const SKIN = [0xe0ac86, 0xc98f68, 0xf0c3a0], HAIR = [0x1c1512, 0x2e2018, 0x0e0d0f];

function bodyGeometry(o) {
  const pos = [], col = [], si = [], sw = [], idx = [], C = new THREE.Color(), N = 12;
  // труба из колец: [y, радиус x, радиус z, центр x, центр z, кость, вторая кость, её доля, цвет]
  const loft = (rings, close = true) => {
    const from = pos.length / 3;
    for (const [y, rx, rz, cx, cz, a, b, k, hex] of rings) {
      C.set(hex);
      for (let i = 0; i < N; i++) {
        const t = (i / N) * Math.PI * 2;
        pos.push(cx + Math.sin(t) * rx, y, cz + Math.cos(t) * rz);
        col.push(C.r, C.g, C.b);
        si.push(a, b, 0, 0);
        sw.push(1 - k, k, 0, 0);
      }
    }
    const down = rings[0][0] > rings[rings.length - 1][0];
    for (let r = 0; r < rings.length - 1; r++)
      for (let i = 0; i < N; i++) {
        const p = from + r * N + i, q = from + r * N + ((i + 1) % N), s = p + N, t = q + N;
        if (down) idx.push(p, s, q, q, s, t);
        else idx.push(p, q, s, q, t, s);
      }
    if (close) for (const [r, up] of [[0, down], [rings.length - 1, !down]]) for (let i = 1; i < N - 1; i++) { const p = from + r * N; idx.push(...(up ? [p, p + i, p + i + 1] : [p, p + i + 1, p + i])); }
  };
  const { shirt, pants, shoes, skin, hair } = o, H = B.hips, S = B.spine, T = B.chest, D = B.head;
  // туловище: бёдра, пояс, рубашка, воротник
  loft([[0.86, 0.13, 0.1, 0, 0, H, S, 0, pants], [0.93, 0.158, 0.112, 0, 0, H, S, 0, pants], [1.0, 0.15, 0.106, 0, 0, H, S, 0.15, pants], [1.02, 0.152, 0.108, 0, 0, H, S, 0.25, 0x1b1b1e], [1.05, 0.152, 0.108, 0, 0, H, S, 0.4, 0x1b1b1e]]);
  loft([[1.0, 0.158, 0.114, 0, 0, H, S, 0.2, shirt], [1.1, 0.15, 0.108, 0, 0, S, H, 0.4, shirt], [1.2, 0.16, 0.112, 0, 0.004, S, T, 0.4, shirt], [1.32, 0.185, 0.12, 0, 0.006, T, S, 0.2, shirt], [1.4, 0.19, 0.112, 0, 0, T, S, 0, shirt], [1.455, 0.15, 0.09, 0, -0.004, T, D, 0, shirt], [1.485, 0.075, 0.068, 0, -0.004, T, D, 0.1, shirt]]);
  // шея и голова
  loft([[1.46, 0.056, 0.056, 0, -0.004, T, D, 0.2, skin], [1.54, 0.052, 0.054, 0, 0, D, T, 0.4, skin]], false);
  loft([[1.525, 0.03, 0.035, 0, 0.03, D, D, 0, skin], [1.545, 0.058, 0.07, 0, 0.018, D, D, 0, skin], [1.59, 0.07, 0.088, 0, 0.01, D, D, 0, skin], [1.65, 0.077, 0.096, 0, 0.004, D, D, 0, skin], [1.7, 0.077, 0.097, 0, 0, D, D, 0, skin], [1.75, 0.064, 0.082, 0, -0.004, D, D, 0, skin], [1.775, 0.03, 0.04, 0, -0.006, D, D, 0, skin]]);
  loft([[1.6, 0.072, 0.05, 0, -0.056, D, D, 0, hair], [1.66, 0.083, 0.07, 0, -0.037, D, D, 0, hair], [1.71, 0.085, 0.098, 0, -0.012, D, D, 0, hair], [1.75, 0.078, 0.098, 0, -0.004, D, D, 0, hair], [1.785, 0.058, 0.074, 0, -0.004, D, D, 0, hair], [1.802, 0.024, 0.032, 0, -0.006, D, D, 0, hair]]);
  // нос, уши, глаза, брови
  loft([[1.622, 0.013, 0.014, 0, 0.1, D, D, 0, skin], [1.64, 0.014, 0.018, 0, 0.102, D, D, 0, skin], [1.672, 0.007, 0.008, 0, 0.096, D, D, 0, skin]]);
  for (const s of [-1, 1]) {
    loft([[1.625, 0.008, 0.014, s * 0.079, 0, D, D, 0, skin], [1.65, 0.011, 0.021, s * 0.081, 0, D, D, 0, skin], [1.675, 0.008, 0.017, s * 0.08, 0, D, D, 0, skin]]);
    loft([[1.662, 0.011, 0.006, s * 0.031, 0.092, D, D, 0, 0xf4f1ec], [1.672, 0.013, 0.006, s * 0.031, 0.092, D, D, 0, 0xf4f1ec], [1.68, 0.01, 0.005, s * 0.031, 0.091, D, D, 0, 0xf4f1ec]]);
    loft([[1.664, 0.005, 0.005, s * 0.031, 0.095, D, D, 0, 0x20140e], [1.678, 0.005, 0.005, s * 0.031, 0.095, D, D, 0, 0x20140e]]);
    loft([[1.69, 0.018, 0.006, s * 0.032, 0.09, D, D, 0, hair], [1.697, 0.016, 0.006, s * 0.032, 0.089, D, D, 0, hair]]);
  }
  for (const s of [1, -1]) {
    const L = s > 0 ? 'L' : 'R', a = B['arm' + L], f = B['fore' + L], g = B['leg' + L], h = B['shin' + L], t = B['foot' + L];
    // рука: рукав до локтя, предплечье, кисть
    loft([[1.462, 0.03, 0.05, s * 0.165, 0, T, a, 0.5, shirt], [1.44, 0.056, 0.06, s * 0.195, 0, a, T, 0.35, shirt], [1.36, 0.053, 0.056, s * 0.207, 0, a, T, 0.1, shirt], [1.22, 0.049, 0.051, s * 0.212, 0, a, f, 0.1, shirt], [1.17, 0.048, 0.05, s * 0.214, 0, a, f, 0.4, shirt]]);
    loft([[1.2, 0.038, 0.04, s * 0.213, 0, a, f, 0.25, skin], [1.12, 0.037, 0.039, s * 0.216, 0, f, a, 0.2, skin], [1.0, 0.032, 0.034, s * 0.218, 0.004, f, f, 0, skin], [0.915, 0.025, 0.029, s * 0.219, 0.006, f, f, 0, skin], [0.885, 0.022, 0.04, s * 0.218, 0.01, f, f, 0, skin], [0.83, 0.021, 0.041, s * 0.214, 0.014, f, f, 0, skin], [0.775, 0.014, 0.026, s * 0.21, 0.02, f, f, 0, skin]]);
    // нога
    loft([[0.95, 0.07, 0.09, s * 0.08, 0, H, g, 0.4, pants], [0.86, 0.083, 0.095, s * 0.09, 0, g, H, 0.25, pants], [0.7, 0.073, 0.082, s * 0.094, 0, g, g, 0, pants], [0.55, 0.06, 0.066, s * 0.095, 0.004, g, h, 0.2, pants], [0.48, 0.057, 0.063, s * 0.095, 0.004, h, g, 0.3, pants], [0.36, 0.056, 0.066, s * 0.095, -0.008, h, h, 0, pants], [0.2, 0.05, 0.057, s * 0.095, -0.004, h, h, 0, pants], [0.085, 0.052, 0.06, s * 0.095, 0, h, t, 0.3, pants]]);
    // ботинок с подошвой
    loft([[0.13, 0.043, 0.05, s * 0.096, -0.004, t, t, 0, shoes], [0.09, 0.046, 0.085, s * 0.097, 0.03, t, t, 0, shoes], [0.055, 0.049, 0.125, s * 0.098, 0.052, t, t, 0, shoes], [0.03, 0.05, 0.135, s * 0.098, 0.056, t, t, 0, shoes]]);
    loft([[0.034, 0.053, 0.14, s * 0.098, 0.056, t, t, 0, 0xe8e6e0], [0.002, 0.052, 0.138, s * 0.098, 0.056, t, t, 0, 0xe8e6e0]]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4));
  g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export const outfitOf = (color, seed = 0) => ({ shirt: color, pants: [0x2b3342, 0x3a3530, 0x20242c, 0x4a5568][seed % 4], shoes: [0x2a2a2e, 0x7a4a2c, 0xd8d8d4][seed % 3], skin: SKIN[seed % 3], hair: HAIR[seed % 3] });

export class Person {
  constructor(outfit) {
    this.group = new THREE.Group();
    this.bones = BONES.map(([n]) => Object.assign(new THREE.Bone(), { name: n }));
    BONES.forEach(([, p, x, y, z], i) => {
      const q = p < 0 ? [0, 0, 0] : BONES[p].slice(2);
      this.bones[i].position.set(x - q[0], y - q[1], z - q[2]);
      if (p >= 0) this.bones[p].add(this.bones[i]);
    });
    this.mat = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.mesh = new THREE.SkinnedMesh(bodyGeometry(outfit), this.mat);
    this.mesh.castShadow = true;
    this.mesh.frustumCulled = false;
    this.mesh.add(this.bones[0]);
    this.group.add(this.mesh);
    this.mesh.updateMatrixWorld(true);
    this.mesh.bind(new THREE.Skeleton(this.bones));
    this.ph = this.w = this.r = this.j = 0; // фаза шага и доли: ходьба, бег, прыжок
    this.t = Math.random() * 9;
  }
  dress(outfit) {
    this.mesh.geometry.dispose();
    this.mesh.geometry = bodyGeometry(outfit);
  }
  // speed — м/с, air — в воздухе; переходы между движениями плавные
  animate(dt, speed, air) {
    const to = (k, v, q = 9) => (this[k] += (v - this[k]) * (1 - Math.exp(-dt * q)));
    to('w', Math.min(1, speed / 1.5));
    to('r', Math.max(0, Math.min(1, (speed - 2.4) / 2.6)));
    to('j', air ? 1 : 0, 12);
    this.t += dt;
    this.ph += dt * speed * (3.9 - this.r * 1.75); // длина шага: чем быстрее, тем шире — ноги не скользят
    const { w, r, j } = this, g = w * (1 - j), s = Math.sin(this.ph), c = Math.cos(this.ph), b = this.bones, br = Math.sin(this.t * 1.7) * (1 - w), mix = (a, q) => a + (q - a) * r;
    const swing = mix(0.46, 0.85) * g, arm = mix(0.42, 0.95) * g, knee = (q) => (mix(0.12, 0.35) + Math.max(0, q) * mix(0.85, 1.55)) * g;
    b[B.hips].position.y = 0.95 - 0.012 * w + Math.abs(c) * mix(0.022, 0.05) * g - (1 - Math.abs(c)) * mix(0.012, 0.05) * g;
    b[B.hips].rotation.set(mix(0.02, 0.16) * g, s * -0.1 * g, c * 0.035 * g);
    b[B.spine].rotation.set(mix(0.02, 0.1) * g + 0.06 * j, s * 0.1 * g, -c * 0.03 * g);
    b[B.chest].rotation.set(br * 0.012, s * 0.1 * g, 0);
    b[B.head].rotation.set(-mix(0.03, 0.2) * g - br * 0.01, Math.sin(this.t * 0.43) * 0.18 * (1 - w), 0);
    for (const [L, q, k] of [['L', s, c], ['R', -s, -c]]) {
      const sd = L === 'L' ? 1 : -1;
      b[B['leg' + L]].rotation.set(-q * swing - 0.05 * r * g - (sd > 0 ? 0.75 : 0.25) * j, 0, 0.015 * sd);
      b[B['shin' + L]].rotation.x = knee(k) + (sd > 0 ? 1.05 : 0.6) * j;
      b[B['foot' + L]].rotation.x = (-0.18 * Math.max(0, q) + 0.3 * Math.max(0, -q)) * g + 0.25 * j;
      b[B['arm' + L]].rotation.set(q * arm - 0.35 * j + br * 0.02, 0, sd * (0.09 + 0.05 * r * g + 0.55 * j));
      b[B['fore' + L]].rotation.x = -(0.14 + mix(0.18, 1.35) * g + Math.max(0, -q) * 0.25 * g + 0.45 * j);
    }
  }
  dispose() {
    this.group.removeFromParent();
    this.mesh.geometry.dispose();
    this.mesh.skeleton.dispose();
    this.mat.dispose();
  }
}

// ---------- движение ----------
const RAD = 0.32, WALK = 1.7, RUN = 5.4, JUMP = 4.6, G = 13.5, STEP = 0.55;
export class Walker {
  constructor() {
    this.on = false;
    this.pos = new THREE.Vector3();
    this.yaw = this.look = this.speed = this.vy = 0;
    this.tilt = 0.22; // наклон камеры
    this.air = false;
    this.acc = 0;
  }
  start(x, z, yaw, track) {
    this.on = true;
    this.pos.set(x, track.groundAt(x, z), z);
    this.yaw = this.look = yaw;
    this.speed = this.vy = this.vx = this.vz = 0;
    this.air = false;
  }
  // боксы машин: [{ x, z, yaw }]
  update(dt, inp, track, cars) {
    this.acc = Math.min(0.25, this.acc + dt);
    while (this.acc >= 1 / 120) (this.acc -= 1 / 120), this.step(1 / 120, inp, track, cars);
  }
  step(dt, inp, track, cars) {
    track.refY = this.pos.y;
    // ходим относительно камеры
    let f = inp.y, s = inp.x, L = Math.hypot(f, s);
    if (L > 1) (f /= L), (s /= L), (L = 1);
    const want = L < 0.08 ? 0 : inp.run ? RUN * L : WALK * Math.max(0.5, L);
    if (want) {
      const to = this.look + Math.atan2(-s, f), d = Math.atan2(Math.sin(to - this.yaw), Math.cos(to - this.yaw));
      this.yaw += d * (1 - Math.exp(-dt * 12));
    }
    this.speed += (want - this.speed) * (1 - Math.exp(-dt * (this.air ? 1.5 : want > this.speed ? 7 : 12)));
    if (this.speed < 0.02) this.speed = 0;
    if (inp.jump && !this.air) (this.vy = JUMP), (this.air = true);
    const p = this.pos, x0 = p.x, z0 = p.z;
    p.x += Math.sin(this.yaw) * this.speed * dt;
    p.z += Math.cos(this.yaw) * this.speed * dt;
    // стены и столбы: выходим наружу по кратчайшему пути, вдоль стены скользим
    for (let k = 0; k < 3; k++) if (!this.push(track, cars)) break;
    let g = track.groundAt(p.x, p.z);
    // слишком круто или вода по пояс — не пускаем
    const run = Math.hypot(p.x - x0, p.z - z0);
    if ((!this.air && run > 1e-5 && g - p.y > Math.max(STEP * 0.35, run * 1.9)) || g < (track.water ?? 0) - 0.9 || Math.max(Math.abs(p.x), Math.abs(p.z)) > (track.size ?? 2100) - 45) {
      p.x = x0;
      p.z = z0;
      this.speed *= 0.6;
      g = track.groundAt(x0, z0);
    }
    if (this.air) {
      this.vy -= G * dt;
      p.y += this.vy * dt;
      if (p.y <= g) (p.y = g), (this.vy = 0), (this.air = false);
    } else if (p.y - g > STEP) (this.air = true), (this.vy = 0);
    else p.y += (g - p.y) * (1 - Math.exp(-dt * 25));
  }
  push(track, cars) {
    const p = this.pos;
    let hit = false;
    const box = (o, hx, hz, c, s) => {
      const dx = p.x - o.x, dz = p.z - o.z, u = dx * c - dz * s, v = dx * s + dz * c, a = hx + RAD - Math.abs(u), b = hz + RAD - Math.abs(v);
      if (a <= 0 || b <= 0) return;
      hit = true;
      if (a < b) (p.x += Math.sign(u || 1) * a * c), (p.z -= Math.sign(u || 1) * a * s);
      else (p.x += Math.sign(v || 1) * b * s), (p.z += Math.sign(v || 1) * b * c);
    };
    for (const o of track.solidsAt(p.x, p.z)) {
      if (o.off) continue;
      if (!o.r) { box(o, o.hx, o.hz, o.c, o.s); continue; }
      const dx = p.x - o.x, dz = p.z - o.z, d = Math.hypot(dx, dz), q = o.r + RAD - d;
      if (q > 0) (hit = true), (p.x += (d > 1e-4 ? dx / d : 1) * q), (p.z += (d > 1e-4 ? dz / d : 0) * q);
    }
    for (const c of cars) if (Math.abs((c.y ?? p.y) - p.y) < 1.4) box(c, 0.95, 2.25, Math.cos(c.yaw), Math.sin(c.yaw));
    return hit;
  }
  // где камера: позади и выше, ближе у стены
  camera(out, clear) {
    const h = 1.52, d = 3.5, cy = Math.cos(this.tilt);
    let k = 1;
    for (let i = 1; i <= 10; i++) {
      const q = i / 10;
      if (!clear(this.pos.x - Math.sin(this.look) * cy * d * q, this.pos.z - Math.cos(this.look) * cy * d * q)) { k = Math.max(0.16, q - 0.14); break; }
    }
    this.pull = (this.pull ?? 1) + (k - (this.pull ?? 1)) * (k < (this.pull ?? 1) ? 0.5 : 0.08);
    return out.set(this.pos.x - Math.sin(this.look) * cy * d * this.pull, this.pos.y + h + Math.sin(this.tilt) * d * this.pull, this.pos.z - Math.cos(this.look) * cy * d * this.pull);
  }
}
