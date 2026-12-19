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
    // свечение ярких мест: уменьшенная копия кадра → только яркое → размыли → прибавили
    const pass = (fragmentShader, o = {}) => new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, vertexShader: this.mat.vertexShader, fragmentShader, uniforms: { map: { value: null }, d: { value: new THREE.Vector2() }, k: { value: 1 } }, ...o });
    this.bright = pass('uniform sampler2D map; uniform vec2 d; varying vec2 u; void main() { vec3 c = (texture2D(map, u + d).rgb + texture2D(map, u - d).rgb + texture2D(map, u + vec2(d.x, -d.y)).rgb + texture2D(map, u + vec2(-d.x, d.y)).rgb) * 0.25; float m = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(0.62, 1.0, m), 1.0); }');
    this.soft = pass('uniform sampler2D map; uniform vec2 d; varying vec2 u; void main() { vec3 c = texture2D(map, u).rgb * 0.2; for (int i = 1; i < 5; i++) { float w = 0.2 - float(i) * 0.04 + 0.02; vec2 o = d * (float(i) * 1.7); c += (texture2D(map, u + o).rgb + texture2D(map, u - o).rgb) * w * 0.8; } gl_FragColor = vec4(c, 1.0); }');
    this.plus = pass('uniform sampler2D map; uniform float k; varying vec2 u; void main() { gl_FragColor = vec4(texture2D(map, u).rgb * k, 1.0); }', { transparent: true, blending: THREE.AdditiveBlending });
    this.quad = quad;
  }
  draw(renderer, mat, map, target) {
    this.quad.material = mat;
    mat.uniforms.map.value = map;
    renderer.setRenderTarget(target);
    renderer.render(this.scene, this.cam);
  }
  // want — нужная сила 0..1
  render(renderer, dt, want, bloom = 0) {
    this.k += (want - this.k) * Math.min(1, dt * 5);
    if (this.k < 0.03 && !bloom) return;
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
    if (bloom) {
      const w = Math.max(2, this.size.x >> 2), h = Math.max(2, this.size.y >> 2);
      if (!this.a) (this.a = new THREE.WebGLRenderTarget(w, h, { depthBuffer: false })), (this.b = this.a.clone());
      if (this.a.width !== w || this.a.height !== h) this.a.setSize(w, h), this.b.setSize(w, h);
      this.bright.uniforms.d.value.set(0.25 / w, 0.25 / h);
      this.draw(renderer, this.bright, this.tex, this.a);
      for (const s of [1, 2.2]) {
        this.soft.uniforms.d.value.set(s / w, 0);
        this.draw(renderer, this.soft, this.a.texture, this.b);
        this.soft.uniforms.d.value.set(0, s / h);
        this.draw(renderer, this.soft, this.b.texture, this.a);
      }
      renderer.setRenderTarget(null);
    }
    if (this.k >= 0.03) this.draw(renderer, this.mat, this.tex, null);
    if (bloom) {
      this.plus.uniforms.k.value = bloom;
      this.draw(renderer, this.plus, this.a.texture, null);
    }
    renderer.autoClear = auto;
  }
}
