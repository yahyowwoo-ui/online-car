// Эффекты: следы шин, искры, гранёный дым. Все частицы создаются один раз и переиспользуются.
import * as THREE from 'three';

const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);

// Следы шин на асфальте (кольцевой буфер квадов)
export class SkidMarks {
  constructor(scene, count = 1200) {
    const geo = new THREE.PlaneGeometry(0.3, 0.72).rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      color: 0x24262c, transparent: true, opacity: 0.55, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
    });
    this.mesh = new THREE.InstancedMesh(geo, mat, count);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 2;
    this.mesh.count = 0;
    this.max = count;
    this.next = 0;
    this.m = new THREE.Matrix4();
    this.q = new THREE.Quaternion();
    this.p = new THREE.Vector3();
    this.s = new THREE.Vector3(1, 1, 1);
    this.up = new THREE.Vector3(0, 1, 0);
    scene.add(this.mesh);
  }

  add(x, y, z, yaw) {
    this.m.compose(this.p.set(x, y + 0.03, z), this.q.setFromAxisAngle(this.up, yaw), this.s);
    this.mesh.setMatrixAt(this.next, this.m);
    this.next = (this.next + 1) % this.max;
    this.mesh.count = Math.max(this.mesh.count, this.next);
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  clear() {
    this.mesh.count = this.next = 0;
  }
}

// Искры при ударе и трении об отбойник
export class Sparks {
  constructor(scene, count = 60) {
    this.mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.06, 0.06, 0.34), new THREE.MeshBasicMaterial({ color: 0xffc93a }), count);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
    this.parts = Array.from({ length: count }, () => ({ p: new THREE.Vector3(), v: new THREE.Vector3(), life: 1, max: 1 }));
    this.next = 0;
    this.m = new THREE.Matrix4();
    this.q = new THREE.Quaternion();
    this.s = new THREE.Vector3();
    this.fwd = new THREE.Vector3(0, 0, 1);
    this.dir = new THREE.Vector3();
    scene.add(this.mesh);
  }

  emit(x, y, z, vx, vz, n = 6) {
    for (let k = 0; k < n; k++) {
      const s = this.parts[this.next++ % this.parts.length];
      s.p.set(x, y + 0.5, z);
      s.v.set(vx * 0.4 + (Math.random() - 0.5) * 8, 2 + Math.random() * 5, vz * 0.4 + (Math.random() - 0.5) * 8);
      s.life = 0;
      s.max = 0.3 + Math.random() * 0.4;
    }
    this.mesh.visible = true;
  }

  update(dt) {
    if (!this.mesh.visible) return;
    let any = false;
    for (let i = 0; i < this.parts.length; i++) {
      const s = this.parts[i];
      s.life += dt;
      if (s.life < s.max) {
        any = true;
        s.v.y -= 18 * dt;
        s.p.addScaledVector(s.v, dt);
        this.q.setFromUnitVectors(this.fwd, this.dir.copy(s.v).normalize());
        const k = 1 - s.life / s.max;
        this.mesh.setMatrixAt(i, this.m.compose(s.p, this.q, this.s.set(k, k, k)));
      } else this.mesh.setMatrixAt(i, ZERO);
    }
    this.mesh.visible = any;
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

// Гранёный дым из-под колёс и пыль с обочины: не больше 40 кусков на всех, один вызов отрисовки
export class Smoke {
  constructor(scene, count = 40) {
    const geo = new THREE.IcosahedronGeometry(1, 1);
    this.fade = new THREE.InstancedBufferAttribute(new Float32Array(count), 1);
    this.fade.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('aFade', this.fade);
    const mat = new THREE.MeshLambertMaterial({
      flatShading: true, transparent: true, opacity: 0.62, depthWrite: false, emissive: 0xffffff, emissiveIntensity: 0.34,
    });
    // мягкий дым: к краям клуба прозрачность плавно спадает, грани видны только внутри
    mat.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader
        .replace('#include <common>', '#include <common>\nattribute float aFade;\nvarying float vFade;\nvarying vec3 vRound;\nvarying vec3 vEye;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvFade = aFade;\nvRound = normalize((modelViewMatrix * instanceMatrix * vec4(position, 0.0)).xyz);\nvEye = -mvPosition.xyz;');
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying float vFade;\nvarying vec3 vRound;\nvarying vec3 vEye;')
        .replace('#include <opaque_fragment>', 'float soft = max(dot(normalize(vRound), normalize(vEye)), 0.0);\ndiffuseColor.a *= vFade * soft * soft;\n#include <opaque_fragment>');
    };
    this.mesh = new THREE.InstancedMesh(geo, mat, count);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 5;
    this.mesh.visible = false;
    this.parts = Array.from({ length: count }, (_, i) => ({
      p: new THREE.Vector3(), v: new THREE.Vector3(), life: 9, max: 1, size: 1,
      q: new THREE.Quaternion().setFromEuler(new THREE.Euler(i * 1.7, i * 2.3, i)),
    }));
    this.col = new THREE.Color();
    for (let i = 0; i < count; i++) this.mesh.setColorAt(i, this.col.set(0xffffff)), this.mesh.setMatrixAt(i, ZERO);
    this.next = 0;
    this.skip = 0;
    this.every = 2; // берём каждый второй клуб; на слабых устройствах — реже
    this.m = new THREE.Matrix4();
    this.s = new THREE.Vector3();
    scene.add(this.mesh);
  }

  // вызывающий код просит дым чаще, чем нужно крупным граням: берём каждый второй запрос
  emit(x, y, z, vx, vz, color = 0xffffff) {
    if (this.skip++ % this.every) return;
    const i = this.next++ % this.parts.length, s = this.parts[i];
    s.p.set(x + (Math.random() - 0.5) * 0.5, y + 0.35, z + (Math.random() - 0.5) * 0.5);
    s.v.set(vx * 0.12 + (Math.random() - 0.5) * 2, 0.9 + Math.random() * 1.1, vz * 0.12 + (Math.random() - 0.5) * 2);
    s.life = 0;
    s.max = 0.9 + Math.random() * 0.5;
    s.size = 0.75 + Math.random() * 0.55;
    this.mesh.setColorAt(i, this.col.set(color));
    this.mesh.instanceColor.needsUpdate = true;
    this.mesh.visible = true;
  }

  clear() {
    for (const s of this.parts) s.life = 9;
    this.mesh.visible = false;
  }

  update(dt) {
    if (!this.mesh.visible) return;
    let any = false;
    const slow = Math.exp(-dt * 1.8);
    for (let i = 0; i < this.parts.length; i++) {
      const s = this.parts[i];
      s.life += dt;
      if (s.life >= s.max) {
        this.mesh.setMatrixAt(i, ZERO);
        continue;
      }
      any = true;
      s.p.addScaledVector(s.v, dt);
      s.v.multiplyScalar(slow);
      const t = s.life / s.max;
      // раздувается и тает
      const k = s.size * (0.4 + t * 1.5);
      this.fade.array[i] = Math.min(1, t * 8) * (1 - t);
      this.mesh.setMatrixAt(i, this.m.compose(s.p, s.q, this.s.set(k, k * 0.85, k)));
    }
    this.mesh.visible = any;
    this.fade.needsUpdate = true;
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

// Полоски скорости: появляются по краям экрана на большой скорости, центр остаётся чистым
export class SpeedLines {
  constructor(camera, count = 22) {
    const geo = new THREE.BoxGeometry(0.02, 0.02, 1);
    this.mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, fog: false });
    this.mesh = new THREE.InstancedMesh(geo, this.mat, count);
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
    this.mesh.renderOrder = 8;
    this.parts = Array.from({ length: count }, (_, i) => ({ a: (i / count) * 6.283 + Math.random() * 0.2, r: 3.6 + Math.random() * 3, z: -Math.random() * 34, len: 1.5 + Math.random() * 3 }));
    this.m = new THREE.Matrix4();
    camera.add(this.mesh);
  }
  update(dt, speed, boost) {
    const k = Math.min(1, Math.max(0, (speed - 34) / 26)) * 0.4 + (boost ? 0.3 : 0);
    this.mat.opacity += (k - this.mat.opacity) * Math.min(1, dt * 4);
    this.mesh.visible = this.mat.opacity > 0.02;
    if (!this.mesh.visible) return;
    for (let i = 0; i < this.parts.length; i++) {
      const p = this.parts[i];
      p.z += (speed * 0.9 + 12) * dt;
      if (p.z > -2) p.z -= 34;
      this.m.makeScale(1, 1, p.len).setPosition(Math.cos(p.a) * p.r, Math.sin(p.a) * p.r * 0.62, p.z);
      this.mesh.setMatrixAt(i, this.m);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

// Размытие на скорости: готовый кадр копируется и «растягивается» от центра к краям.
// Середина экрана (машина и дорога впереди) остаётся чёткой. Когда скорость мала, не стоит ничего.
export class SpeedBlur {
  constructor() {
    this.k = 0;
    this.size = new THREE.Vector2();
    this.tex = null;
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthTest: false, depthWrite: false, toneMapped: false,
      uniforms: { map: { value: null }, k: { value: 0 }, c: { value: new THREE.Vector2(0.5, 0.5) } },
      vertexShader: 'varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `
        uniform sampler2D map; uniform float k; uniform vec2 c; varying vec2 u;
        void main() {
          vec2 d = u - c;
          float edge = smoothstep(0.2, 0.62, length(d * vec2(1.0, 0.85)));
          float a = edge * min(1.0, k * 2.5);
          if (a < 0.01) discard;
          // сдвиг начала отсчёта от точки к точке убирает «полосы» между копиями
          float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
          vec3 s = vec3(0.0);
          for (int i = 0; i < 8; i++) s += texture2D(map, u - d * (float(i) + n) / 8.0 * 0.2 * k * edge).rgb;
          gl_FragColor = vec4(s / 8.0, a);
        }`,
    });
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mat);
    quad.frustumCulled = false;
    this.scene = new THREE.Scene();
    this.scene.add(quad);
    this.cam = new THREE.Camera();
  }
  // want — нужная сила 0..1
  render(renderer, dt, want) {
    this.k += (want - this.k) * Math.min(1, dt * 5);
    if (this.k < 0.03) return;
    renderer.getDrawingBufferSize(this.size);
    if (!this.tex || this.tex.image.width !== this.size.x || this.tex.image.height !== this.size.y) {
      if (this.tex) this.tex.dispose();
      this.tex = new THREE.FramebufferTexture(this.size.x, this.size.y);
      this.tex.minFilter = this.tex.magFilter = THREE.LinearFilter;
      this.mat.uniforms.map.value = this.tex;
    }
    renderer.copyFramebufferToTexture(this.tex);
    this.mat.uniforms.k.value = this.k;
    const auto = renderer.autoClear;
    renderer.autoClear = false;
    renderer.render(this.scene, this.cam);
    renderer.autoClear = auto;
  }
}

// Мягкая тень под каждой машиной: машина «стоит» на дороге даже вдали, где живой тени нет. Один вызов отрисовки
// Тень-подложка под машиной по форме кузова: мягкая по краю, плотная под серединой и под каждым колесом.
// Лежит в плоскости дороги (с её уклоном); в прыжке расплывается и бледнеет. Всё считает шейдер, одна отрисовка на все машины.
export class ContactShadows {
  constructor(scene, max = 24) {
    const geo = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2);
    this.car = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4).setUsage(THREE.DynamicDrawUsage); // полуширина колеи, база, высота над дорогой, подробность
    geo.setAttribute('aCar', this.car);
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, toneMapped: false,
      uniforms: { uNight: { value: 0 } },
      vertexShader: `attribute vec4 aCar; varying vec4 vC; varying vec2 vP; varying float vD;
void main() { vC = aCar; float g = 1.0 + aCar.z * 0.45; vP = position.xz * vec2(1.75, 3.25) * g; vec4 p = modelViewMatrix * instanceMatrix * vec4(vP.x, 0.0, vP.y, 1.0); vD = -p.z; gl_Position = projectionMatrix * p; }`,
      fragmentShader: `varying vec4 vC; varying vec2 vP; varying float vD; uniform float uNight;
float body(vec2 p, vec2 h, float r) { vec2 q = abs(p) - h + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main() {
  float lift = clamp(vC.z, 0.0, 3.0), soft = 0.34 + lift * 0.75;
  // кузов чуть уже тени: свет заходит сбоку
  float a = 1.0 - smoothstep(-soft, soft * 0.72, body(vP, vec2(vC.x + 0.08, vC.y * 0.5 + 0.72), 0.42));
  a *= 0.62;
  if (vC.w > 1.5) {
    float core = 1.0 - smoothstep(0.0, 1.0, length(vP / vec2(vC.x * 0.95, vC.y * 0.5 + 0.5)));
    a = max(a, 0.0) + 0.2 * core;
    vec2 w = vec2(abs(vP.x) - vC.x, abs(vP.y) - vC.y * 0.5);
    float tyre = 1.0 - smoothstep(0.55, 1.35, length(w / vec2(0.15, 0.30)));
    a = max(a, 0.93 * tyre * (1.0 - smoothstep(0.0, 0.22, lift)));
  }
  a *= 1.0 / (1.0 + lift * 1.9);
  gl_FragColor = vec4(vec3(0.012, 0.014, 0.022), clamp(a, 0.0, 0.94) * (1.0 - 0.25 * uNight) * (1.0 - smoothstep(130.0, 190.0, vD)));
}`,
    });
    this.mesh = new THREE.InstancedMesh(geo, mat, max);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 1;
    this.mesh.count = 0;
    this.m = new THREE.Matrix4();
    this.q = new THREE.Quaternion();
    this.e = new THREE.Euler(0, 0, 0, 'YXZ');
    this.p = new THREE.Vector3();
    this.s = new THREE.Vector3(1, 1, 1);
    this.detail = 2;
    scene.add(this.mesh);
  }
  // list: [{ x, y — дорога под машиной, z, yaw, pitch, roll, lift — высота над дорогой, hubs — ступицы }]
  update(list, night = 0) {
    let i = 0;
    for (const c of list) {
      if (i >= this.car.count) break;
      const h = c.hubs, w = h ? Math.abs(h[0][0]) : 0.78, L = h ? h[0][2] - h[2][2] : 2.7, mid = h ? (h[0][2] + h[2][2]) / 2 : 0, flat = (c.lift || 0) < 0.4 ? 1 : 0;
      this.q.setFromEuler(this.e.set((c.pitch || 0) * flat, c.yaw, (c.roll || 0) * flat));
      this.p.set(c.x + Math.sin(c.yaw) * mid, c.y + 0.035, c.z + Math.cos(c.yaw) * mid);
      this.car.setXYZW(i, w, L, Math.max(0, c.lift || 0), this.detail);
      this.mesh.setMatrixAt(i++, this.m.compose(this.p, this.q, this.s));
    }
    this.mesh.count = i;
    this.mesh.material.uniforms.uNight.value = night;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.car.needsUpdate = true;
  }
}
// Конфетти на финише: падают перед камерой
export class Confetti {
  constructor(camera, n = 70) {
    this.mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.07, 0.11), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, fog: false, depthTest: false }), n);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 9;
    this.mesh.visible = false;
    const cols = [0xffc61a, 0xffffff, 0xe3262e, 0x2464e0, 0x2fa84f, 0x12b5bd], c = new THREE.Color();
    this.parts = Array.from({ length: n }, (_, i) => {
      this.mesh.setColorAt(i, c.set(cols[i % cols.length]));
      return { p: new THREE.Vector3(), v: new THREE.Vector3(), a: 0, w: 0 };
    });
    this.t = 9;
    this.m = new THREE.Matrix4();
    this.q = new THREE.Quaternion();
    this.e = new THREE.Euler();
    this.s = new THREE.Vector3(1, 1, 1);
    camera.add(this.mesh);
  }
  burst() {
    this.t = 0;
    this.mesh.visible = true;
    for (const p of this.parts) {
      p.p.set((Math.random() - 0.5) * 3.2, 1.2 + Math.random() * 1.4, -2.2 - Math.random() * 1.5);
      p.v.set((Math.random() - 0.5) * 1.2, -0.4 - Math.random() * 0.8, 0);
      p.a = Math.random() * 6;
      p.w = 4 + Math.random() * 8;
    }
  }
  update(dt) {
    if (!this.mesh.visible) return;
    this.t += dt;
    if (this.t > 3.5) return (this.mesh.visible = false);
    this.parts.forEach((p, i) => {
      p.p.addScaledVector(p.v, dt);
      p.p.x += Math.sin(this.t * 3 + i) * dt * 0.3;
      p.a += p.w * dt;
      this.mesh.setMatrixAt(i, this.m.compose(p.p, this.q.setFromEuler(this.e.set(p.a, p.a * 0.7, 0)), this.s));
    });
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

// Обломки: бамперы, зеркала, колёса. Падают, отскакивают от дороги, катятся и через несколько секунд исчезают
export class Debris {
  constructor(scene, max = 20) {
    this.scene = scene;
    this.max = max;
    this.list = [];
    this.m = new THREE.Matrix4();
    this.q = new THREE.Quaternion();
    this.one = new THREE.Vector3(1, 1, 1);
  }
  // piece — из pieceOf(); base — матрица машины; v — скорость куска; ground(x, z) — высота дороги
  add(piece, base, v, ground) {
    if (this.list.length >= this.max) this.drop(0);
    const mesh = new THREE.Mesh(piece.geo, piece.mat);
    mesh.matrixAutoUpdate = false;
    mesh.frustumCulled = false;
    this.scene.add(mesh);
    const p = new THREE.Vector3(...piece.at).applyMatrix4(base), rot = new THREE.Quaternion().setFromRotationMatrix(base);
    const k = piece.r > 0.2 ? 14 : 8;
    this.list.push({ mesh, p, rot, v, c: piece.c, r: piece.r, w: new THREE.Vector3((Math.random() - 0.5) * k, (Math.random() - 0.5) * k, (Math.random() - 0.5) * k), life: 0, ground });
  }
  drop(i) {
    this.scene.remove(this.list[i].mesh);
    this.list.splice(i, 1);
  }
  clear() {
    while (this.list.length) this.drop(0);
  }
  update(dt) {
    for (let i = this.list.length - 1; i >= 0; i--) {
      const d = this.list[i];
      if ((d.life += dt) > 5) {
        this.drop(i);
        continue;
      }
      d.v.y -= 20 * dt;
      d.p.addScaledVector(d.v, dt);
      const g = d.ground(d.p.x, d.p.z) + d.r;
      if (d.p.y < g) {
        d.p.y = g;
        d.v.y = d.v.y < -1.5 ? -d.v.y * 0.45 : 0;
        const f = Math.exp(-dt * (d.r > 0.2 ? 0.9 : 5));
        d.v.x *= f;
        d.v.z *= f;
        d.w.multiplyScalar(d.r > 0.2 ? 0.97 : 0.85);
      }
      const a = d.w.length() * dt;
      if (a > 1e-5) d.rot.premultiply(this.q.setFromAxisAngle(this.m0 ? this.m0.copy(d.w).normalize() : (this.m0 = d.w.clone().normalize()), a));
      const k = d.life > 4.4 ? Math.max(0.01, (5 - d.life) / 0.6) : 1;
      d.mesh.matrix.compose(d.p, d.rot, this.one.setScalar(k)).multiply(this.m.makeTranslation(-d.c[0], -d.c[1], -d.c[2]));
      d.mesh.matrixWorldNeedsUpdate = true;
    }
  }
}

// Взрыв: гранёные огненные шары раздуваются, темнеют и гаснут; вспышка света — без настоящей лампы
export class Fire {
  constructor(scene, count = 64) {
    // грани чуть разной яркости — огонь выглядит объёмным без света
    const geo = new THREE.IcosahedronGeometry(1, 0), col = [];
    for (let f = 0; f < 20; f++) {
      const k = 0.72 + ((f * 7) % 10) * 0.036;
      for (let v = 0; v < 3; v++) col.push(k, k * (0.9 + k * 0.1), k);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    this.mesh = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true }), count);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
    this.parts = Array.from({ length: count }, (_, i) => ({ p: new THREE.Vector3(), v: new THREE.Vector3(), life: 9, max: 1, size: 1, q: new THREE.Quaternion().setFromEuler(new THREE.Euler(i, i * 2, i * 3)) }));
    this.c = new THREE.Color();
    for (let i = 0; i < count; i++) this.mesh.setColorAt(i, this.c), this.mesh.setMatrixAt(i, ZERO);
    this.next = 0;
    this.m = new THREE.Matrix4();
    this.s = new THREE.Vector3();
    this.ramp = [0xfff6c8, 0xffc53a, 0xff7a1c, 0xb8301a, 0x3a3436].map((h) => new THREE.Color(h));
    scene.add(this.mesh);
  }
  emit(x, y, z, vx, vz, n, power = 1) {
    for (let k = 0; k < n; k++) {
      const s = this.parts[this.next++ % this.parts.length], a = Math.random() * 6.283, r = (2 + Math.random() * 9) * power;
      s.p.set(x, y + 0.5, z);
      s.v.set(vx + Math.cos(a) * r, (1 + Math.random() * 9) * power, vz + Math.sin(a) * r);
      s.life = -Math.random() * 0.08;
      s.max = (0.5 + Math.random() * 0.9) * (0.5 + power * 0.5);
      s.size = (0.25 + Math.random() * 0.5) * power;
    }
    this.mesh.visible = true;
  }
  update(dt) {
    if (!this.mesh.visible) return;
    let any = false;
    const slow = Math.exp(-dt * 3);
    for (let i = 0; i < this.parts.length; i++) {
      const s = this.parts[i];
      s.life += dt;
      if (s.life >= s.max) {
        this.mesh.setMatrixAt(i, ZERO);
        continue;
      }
      any = true;
      const t = Math.max(0, s.life / s.max), f = t * 3.99, j = Math.floor(f), k = s.size * Math.sin(Math.min(1, t * 1.15 + 0.15) * Math.PI) * 1.5;
      s.p.addScaledVector(s.v, dt);
      s.v.multiplyScalar(slow);
      this.mesh.setColorAt(i, this.c.copy(this.ramp[j]).lerp(this.ramp[j + 1], f - j));
      this.mesh.setMatrixAt(i, this.m.compose(s.p, s.q, this.s.setScalar(Math.max(0.01, k))));
    }
    this.mesh.visible = any;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.instanceColor.needsUpdate = true;
  }
}

// Снег или листья в воздухе: точки в коробке вокруг камеры, вылетевшие с одной стороны возвращаются с другой
export class Air {
  constructor(scene, count = 520, box = 46) {
    this.box = box;
    const p = new Float32Array(count * 3);
    for (let i = 0; i < p.length; i++) p[i] = Math.random() * box;
    this.seed = p.slice();
    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute('position', new THREE.BufferAttribute(p, 3).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.3, transparent: true, opacity: 0.9, depthWrite: false });
    this.pts = new THREE.Points(this.geo, this.mat);
    this.pts.frustumCulled = false;
    this.pts.visible = false;
    this.t = 0;
    scene.add(this.pts);
  }
  set(cfg) {
    this.cfg = cfg;
    this.pts.visible = !!cfg;
    if (cfg) this.mat.color.set(cfg.color), (this.mat.size = cfg.size);
  }
  update(dt, cam, few) {
    if (!this.cfg) return;
    this.t += dt;
    const { seed, box, t } = this, a = this.geo.attributes.position, h = box / 2, c = this.cfg;
    const n = few ? 200 : seed.length / 3, wrap = (v, o) => o + ((((v - o + h) % box) + box) % box) - h;
    this.geo.setDrawRange(0, n);
    for (let i = 0; i < n; i++) {
      const k = i * 3, w = Math.sin(t * 0.9 + i) * c.drift * 0.4;
      a.array[k] = wrap(seed[k] + t * c.drift + w, cam.x);
      a.array[k + 1] = wrap(seed[k + 1] - t * c.fall * (0.7 + (i % 7) * 0.1), cam.y);
      a.array[k + 2] = wrap(seed[k + 2] + w, cam.z);
    }
    a.needsUpdate = true;
  }
}

// Дождь: тонкие косые штрихи вокруг камеры; на ходу они летят навстречу
export class Rain {
  constructor(scene, count = 900, box = 34) {
    this.box = box;
    this.n = count;
    this.seed = Float32Array.from({ length: count * 3 }, () => Math.random() * box);
    const g = new THREE.BufferGeometry();
    this.pos = new THREE.BufferAttribute(new Float32Array(count * 6), 3).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', this.pos);
    this.mesh = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xc4d6e6, transparent: true, opacity: 0.4, depthWrite: false, fog: false }));
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
    this.t = 0;
    scene.add(this.mesh);
  }
  update(dt, cam, power, vx, vz) {
    this.mesh.visible = power > 0.03;
    if (!this.mesh.visible) return;
    this.t += dt;
    const { seed, box, t } = this, h = box / 2, a = this.pos.array, n = Math.floor(this.n * Math.min(1, power * 1.15)), wrap = (v, o) => o + ((((v - o + h) % box) + box) % box) - h;
    const lx = (2.5 - vx) * 0.022, lz = (1 - vz) * 0.022;
    for (let i = 0; i < n; i++) {
      const k = i * 3, q = i * 6, x = wrap(seed[k] + t * 2.5, cam.x), y = wrap(seed[k + 1] - t * 26, cam.y), z = wrap(seed[k + 2] + t, cam.z);
      a[q] = x;
      a[q + 1] = y;
      a[q + 2] = z;
      a[q + 3] = x - lx;
      a[q + 4] = y + 0.6;
      a[q + 5] = z - lz;
    }
    this.mesh.geometry.setDrawRange(0, n * 2);
    this.pos.needsUpdate = true;
  }
}
