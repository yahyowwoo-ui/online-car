import * as THREE from 'three';

// Следы шин на асфальте (кольцевой буфер квадов)
export class SkidMarks {
  constructor(scene, count = 2000) {
    const geo = new THREE.PlaneGeometry(0.32, 0.7);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      color: 0x0a0a0a, transparent: true, opacity: 0.45, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    });
    this.mesh = new THREE.InstancedMesh(geo, mat, count);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.count = count;
    this.next = 0;
    this.m = new THREE.Matrix4();
    this.q = new THREE.Quaternion();
    this.p = new THREE.Vector3();
    this.s = new THREE.Vector3(1, 1, 1);
    this.up = new THREE.Vector3(0, 1, 0);
    const zero = new THREE.Matrix4().makeScale(0, 0, 0);
    for (let i = 0; i < count; i++) this.mesh.setMatrixAt(i, zero);
    scene.add(this.mesh);
  }

  add(x, y, z, yaw) {
    this.m.compose(this.p.set(x, y + 0.02, z), this.q.setFromAxisAngle(this.up, yaw), this.s);
    this.mesh.setMatrixAt(this.next, this.m);
    this.next = (this.next + 1) % this.count;
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  clear() {
    const zero = new THREE.Matrix4().makeScale(0, 0, 0);
    for (let i = 0; i < this.count; i++) this.mesh.setMatrixAt(i, zero);
    this.mesh.instanceMatrix.needsUpdate = true;
    this.next = 0;
  }
}

// Искры при ударе и трении об отбойник
export class Sparks {
  constructor(scene, count = 160) {
    const mat = new THREE.MeshBasicMaterial({ color: 0xffa860 });
    mat.color.multiplyScalar(6); // ярче порога свечения (bloom)
    this.mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 0.05, 0.35), mat, count);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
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
  }

  update(dt) {
    this.parts.forEach((s, i) => {
      s.life += dt;
      const alive = s.life < s.max;
      if (alive) {
        s.v.y -= 18 * dt;
        s.p.addScaledVector(s.v, dt);
        this.q.setFromUnitVectors(this.fwd, this.dir.copy(s.v).normalize());
        const k = 1 - s.life / s.max;
        this.m.compose(s.p, this.q, this.s.set(k, k, k));
      } else this.m.makeScale(0, 0, 0);
      this.mesh.setMatrixAt(i, this.m);
    });
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

// Небо ночного города: градиент с засветкой у горизонта, звёзды, луна, тёмные облака
export function addNightSky(scene, cx, cz) {
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {},
    vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position.z = gl_Position.w; }`,
    fragmentShader: `varying vec3 vDir;
      void main(){
        float h = vDir.y;
        vec3 top = vec3(0.008, 0.006, 0.025);
        vec3 mid = vec3(0.045, 0.02, 0.09);
        vec3 glow = vec3(0.35, 0.08, 0.28);   // засветка города у горизонта
        vec3 c = mix(mid, top, smoothstep(0.0, 0.55, h));
        c = mix(c, glow, pow(1.0 - clamp(h, 0.0, 1.0), 10.0) * 0.8);
        c += vec3(0.0, 0.10, 0.14) * pow(1.0 - abs(h), 24.0) * 0.6;
        gl_FragColor = vec4(c, 1.0);
      }`,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(4500, 32, 16), skyMat);
  dome.renderOrder = -10;
  dome.frustumCulled = false;
  scene.add(dome);

  // звёзды (мало — город засвечивает небо)
  const n = 900, pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const v = new THREE.Vector3().setFromSphericalCoords(4200, Math.random() * Math.PI * 0.42, Math.random() * Math.PI * 2);
    pos.set([v.x, v.y, v.z], i * 3);
  }
  const sg = new THREE.BufferGeometry();
  sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xc8d4ff, size: 2, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.7, depthWrite: false }));
  stars.frustumCulled = false;
  dome.add(stars);

  // луна
  const mc = document.createElement('canvas');
  mc.width = mc.height = 128;
  const g = mc.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 20, 64, 64, 64);
  grd.addColorStop(0, 'rgba(235,240,255,1)');
  grd.addColorStop(0.42, 'rgba(220,230,255,1)');
  grd.addColorStop(0.47, 'rgba(160,170,255,0.25)');
  grd.addColorStop(1, 'rgba(120,120,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  const moonTex = new THREE.CanvasTexture(mc);
  moonTex.colorSpace = THREE.SRGBColorSpace;
  const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: moonTex, fog: false, depthWrite: false }));
  moon.material.color.setScalar(1.6);
  moon.scale.setScalar(380);
  moon.position.setFromSphericalCoords(4000, THREE.MathUtils.degToRad(62), THREE.MathUtils.degToRad(35));
  dome.add(moon);
  dome.position.set(cx, 0, cz);

  // тёмные облака, подсвеченные снизу неоном
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const cg = c.getContext('2d');
  for (let i = 0; i < 14; i++) {
    const x = 24 + Math.random() * 80, y = 44 + Math.random() * 40, r = 14 + Math.random() * 22;
    const gr = cg.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, 'rgba(255,255,255,0.5)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    cg.fillStyle = gr;
    cg.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const cloudMat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, fog: false, color: 0x3a1f55, opacity: 0.55 });
  for (let i = 0; i < 26; i++) {
    const s = new THREE.Sprite(cloudMat);
    const a = Math.random() * Math.PI * 2, d = 600 + Math.random() * 1500;
    s.position.set(cx + Math.cos(a) * d, 300 + Math.random() * 250, cz + Math.sin(a) * d);
    const sc = 450 + Math.random() * 500;
    s.scale.set(sc, sc * 0.4, 1);
    scene.add(s);
  }
  return dome;
}

// Дождь: короткие наклонные штрихи вокруг камеры, анимация целиком на видеокарте (1 вызов отрисовки)
export class Rain {
  constructor(scene, count = 5000) {
    const pos = new Float32Array(count * 6);
    for (let i = 0; i < count; i++) {
      const x = Math.random() * 90 - 45, y = Math.random() * 40, z = Math.random() * 90 - 45;
      pos.set([x, y, z, x, y, z], i * 6);
    }
    const tail = new Float32Array(count * 2);
    for (let i = 0; i < count; i++) tail.set([0, 1], i * 2);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aTail', new THREE.BufferAttribute(tail, 1));
    this.mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { uTime: { value: 0 }, uCam: { value: new THREE.Vector3() }, uWind: { value: new THREE.Vector2(3, 1) } },
      vertexShader: `
        attribute float aTail; uniform float uTime; uniform vec3 uCam; uniform vec2 uWind; varying float vA;
        void main(){
          vec3 p = position;
          float y = mod(p.y - uTime * 26.0, 40.0);
          vec3 w = vec3(p.x + uWind.x * (40.0 - y) * 0.06, y - 12.0, p.z + uWind.y * (40.0 - y) * 0.06);
          // штрих держится вокруг камеры
          w.x = mod(w.x - uCam.x + 45.0, 90.0) - 45.0 + uCam.x;
          w.z = mod(w.z - uCam.z + 45.0, 90.0) - 45.0 + uCam.z;
          w.y += uCam.y;
          w += aTail * vec3(uWind.x * 0.03, 0.75, uWind.y * 0.03);
          vA = aTail;
          vec4 mv = viewMatrix * vec4(w, 1.0);
          vA *= smoothstep(60.0, 8.0, -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `varying float vA; void main(){ gl_FragColor = vec4(0.62, 0.7, 0.95, 0.32 * vA); }`,
    });
    this.mesh = new THREE.LineSegments(g, this.mat);
    this.mesh.frustumCulled = false;
    scene.add(this.mesh);
  }

  update(dt, camera) {
    this.mat.uniforms.uTime.value += dt;
    this.mat.uniforms.uCam.value.copy(camera.position);
  }
}

// Дым из-под колёс и пыль с обочины: одна система частиц (1 вызов отрисовки)
export class Smoke {
  constructor(scene, count = 320) {
    this.count = count;
    this.pos = new Float32Array(count * 3);
    this.vel = new Float32Array(count * 3);
    this.size = new Float32Array(count);
    this.alpha = new Float32Array(count);
    this.col = new Float32Array(count * 3);
    this.life = new Float32Array(count).fill(1);
    this.max = new Float32Array(count).fill(1);
    this.next = 0;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aColor', new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo = g;
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { uScale: { value: 600 } },
      vertexShader: `
        attribute float aSize; attribute float aAlpha; attribute vec3 aColor; uniform float uScale;
        varying float vA; varying vec3 vC;
        void main(){
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aSize * uScale / max(1.0, -mv.z);
          vA = aAlpha; vC = aColor;
        }`,
      fragmentShader: `
        varying float vA; varying vec3 vC;
        void main(){
          float d = length(gl_PointCoord - 0.5) * 2.0;
          float a = smoothstep(1.0, 0.0, d);
          gl_FragColor = vec4(vC, a * a * vA);
        }`,
    });
    this.mat = mat;
    this.points = new THREE.Points(g, mat);
    this.points.frustumCulled = false;
    scene.add(this.points);
    this._c = new THREE.Color();
  }

  setViewport(h) {
    this.mat.uniforms.uScale.value = h * 0.9;
  }

  emit(x, y, z, vx, vz, color = 0xb9b4c8) {
    const i = this.next++ % this.count;
    this.pos.set([x, y + 0.3, z], i * 3);
    this.vel.set([vx * 0.15 + (Math.random() - 0.5) * 2, 0.8 + Math.random() * 1.2, vz * 0.15 + (Math.random() - 0.5) * 2], i * 3);
    this._c.set(color);
    this.col.set([this._c.r, this._c.g, this._c.b], i * 3);
    this.life[i] = 0;
    this.max[i] = 1.1 + Math.random() * 0.7;
  }

  // убрать весь дым (новый заезд, выход в меню)
  clear() {
    this.life.fill(1);
    this.max.fill(1);
    this.alpha.fill(0);
    this.geo.attributes.aAlpha.needsUpdate = true;
  }

  update(dt) {
    for (let i = 0; i < this.count; i++) {
      if (this.life[i] >= this.max[i]) {
        this.alpha[i] = 0;
        continue;
      }
      this.life[i] += dt;
      const t = Math.min(1, this.life[i] / this.max[i]);
      const k = Math.pow(0.97, dt * 60);
      for (let a = 0; a < 3; a++) {
        this.pos[i * 3 + a] += this.vel[i * 3 + a] * dt;
        this.vel[i * 3 + a] *= k;
      }
      this.size[i] = 1.2 + t * 4.5;
      this.alpha[i] = 0.3 * (1 - t);
    }
    const at = this.geo.attributes;
    at.position.needsUpdate = at.aSize.needsUpdate = at.aAlpha.needsUpdate = at.aColor.needsUpdate = true;
  }
}
