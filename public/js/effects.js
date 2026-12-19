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
    const geo = new THREE.IcosahedronGeometry(1, 0);
    const mat = new THREE.MeshLambertMaterial({
      flatShading: true, transparent: true, opacity: 0.42, depthWrite: false, emissive: 0xffffff, emissiveIntensity: 0.34,
    });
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
    s.size = 0.55 + Math.random() * 0.45;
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
      // быстро раздувается, в конце сжимается до нуля — без прозрачных «облаков»
      const k = s.size * (0.35 + t * 1.15) * (t > 0.7 ? (1 - t) / 0.3 : 1);
      this.mesh.setMatrixAt(i, this.m.compose(s.p, s.q, this.s.set(k, k * 0.85, k)));
    }
    this.mesh.visible = any;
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
