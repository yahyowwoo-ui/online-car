// Как выглядят силы: значки над дорогой, мины, летящий удар, волна, щит, взрывы, световые следы за машинами.
import * as THREE from 'three';
import { POWERS, POWER_IDS, padSpots } from './powers.js';

// рисунки значков (поле 24×24) — те же, что на кнопках в index.html
export const ICONS = {
  boost: 'M4 3l9 9-9 9V15l3-3-3-3zM12 3l9 9-9 9v-6l3-3-3-3z',
  bolt: 'M14 1.5 4 13.600h7L9.500 22.500 20 10h-7z',
  wave: 'M12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM12 1a11 11 0 0 0-9.500 16.500l2.400-1.400a8.200 8.200 0 0 1 0-8.200A8.200 8.200 0 0 1 12 3.800zM12 23a11 11 0 0 0 9.500-16.500l-2.400 1.400a8.200 8.200 0 0 1 0 8.200 8.200 8.200 0 0 1-7.100 4.100z',
  mine: 'M10.500 1h3v3.200a8 8 0 0 1 3.100 1.300l2.300-2.300 2.100 2.100-2.300 2.300A8 8 0 0 1 20 10.500h3v3h-3a8 8 0 0 1-1.300 3l2.300 2.300-2.100 2.100-2.300-2.300a8 8 0 0 1-3.100 1.300V23h-3v-3.100a8 8 0 0 1-3.100-1.300l-2.300 2.300L3 18.800l2.300-2.300a8 8 0 0 1-1.300-3H1v-3h3a8 8 0 0 1 1.300-2.900L3 5.300l2.100-2.100 2.300 2.300a8 8 0 0 1 3.100-1.300z',
  shield: 'M12 1.500 21 5v6.500c0 5.500-3.800 9.200-9 11-5.200-1.800-9-5.500-9-11V5z',
  repair: 'M9.500 2h5v7.500H22v5h-7.500V22h-5v-7.500H2v-5h7.500z',
};

const WHITE = new THREE.Color(0xffffff), ZERO = new THREE.Matrix4().makeScale(0, 0, 0);

function softTex() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d'), l = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  l.addColorStop(0, 'rgba(255,255,255,1)');
  l.addColorStop(0.35, 'rgba(255,255,255,.55)');
  l.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = l;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

export class PowerFx {
  constructor(track, scene, sparks) {
    Object.assign(this, { track, sparks });
    this.group = new THREE.Group();
    this.group.visible = false;
    scene.add(this.group);
    this.t = 0;
    this.m = new THREE.Matrix4();
    this.q = new THREE.Quaternion();
    this.v = new THREE.Vector3();
    this.s = new THREE.Vector3();
    this.up = new THREE.Vector3(0, 1, 0);
    this.tmp = new THREE.Color();
    this.mines = new Map();
    this.shots = [];
    this.rings = [];
    this.flashes = [];
    this.shields = new Map();

    // атлас значков: шестиугольник цвета силы и белый рисунок
    const c = document.createElement('canvas');
    c.width = 768;
    c.height = 128;
    const g = c.getContext('2d');
    POWER_IDS.forEach((id, k) => {
      const col = '#' + POWERS[id].color.toString(16).padStart(6, '0');
      g.save();
      g.translate(k * 128 + 64, 64);
      g.beginPath();
      for (let a = 0; a < 6; a++) g.lineTo(Math.sin((a * Math.PI) / 3) * 56, Math.cos((a * Math.PI) / 3) * 56);
      g.closePath();
      g.fillStyle = 'rgba(8,12,24,.82)';
      g.fill();
      g.lineWidth = 9;
      g.strokeStyle = col;
      g.stroke();
      g.scale(2.7, 2.7);
      g.translate(-12, -12);
      g.fillStyle = col;
      g.fill(new Path2D(ICONS[id]), 'evenodd');
      g.globalAlpha = 0.55;
      g.fillStyle = '#fff';
      g.fill(new Path2D(ICONS[id]), 'evenodd');
      g.restore();
    });
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const geo = new THREE.PlaneGeometry(2.1, 2.1), MAX = 48;
    this.cell = new THREE.InstancedBufferAttribute(new Float32Array(MAX), 1);
    geo.setAttribute('cell', this.cell);
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide, depthWrite: false });
    mat.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float cell;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvMapUv.x = (vMapUv.x + cell) / 6.0;');
    };
    this.icons = new THREE.InstancedMesh(geo, mat, MAX);
    // светящееся кольцо на асфальте под значком
    this.discs = new THREE.InstancedMesh(new THREE.RingGeometry(1.05, 1.3, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }), MAX);
    this.mineMesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.62, 0), new THREE.MeshBasicMaterial({ color: POWERS.mine.color }), 16);
    this.shotMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.5, 10, 6), new THREE.MeshBasicMaterial({ color: 0xffb08a }), 8);
    this.ringMesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, 28, 1, true), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }), 8);
    this.flashMesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(3, 3), new THREE.MeshBasicMaterial({ map: softTex(), transparent: true, depthTest: false, blending: THREE.AdditiveBlending, depthWrite: false }), 12);
    this.shieldMesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), new THREE.MeshBasicMaterial({ color: POWERS.shield.color, transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false }), 8);
    for (const m of [this.icons, this.discs, this.mineMesh, this.shotMesh, this.ringMesh, this.flashMesh, this.shieldMesh]) {
      m.frustumCulled = false;
      m.renderOrder = 4;
      for (let i = 0; i < m.count; i++) m.setMatrixAt(i, ZERO);
      for (const x of [this.discs, this.ringMesh, this.flashMesh]) if (x === m) for (let i = 0; i < m.count; i++) m.setColorAt(i, WHITE);
      this.group.add(m);
    }
    this.load();
  }

  // новая карта — новые места
  load() {
    this.pads = padSpots(this.track).slice(0, 48).map((p) => ({ ...p, back: 0, grow: 1 }));
    const c = new THREE.Color();
    this.pads.forEach((p, i) => {
      this.cell.array[i] = POWER_IDS.indexOf(p.type);
      this.discs.setColorAt(i, c.set(POWERS[p.type].color));
    });
    this.cell.needsUpdate = true;
    this.discs.instanceColor.needsUpdate = true;
    this.reset();
  }
  reset() {
    this.mines.clear();
    this.shields.clear();
    this.shots.length = this.rings.length = this.flashes.length = 0;
    for (const p of this.pads) p.back = 0;
  }

  flash(p, color, size = 3) {
    if (this.flashes.length < 12) this.flashes.push({ x: p.x, y: p.y + 0.7, z: p.z, t: 0, size, color });
  }

  // pos(id) → место машины на экране
  event(m, pos) {
    const at = pos(m.id);
    if (m.k === 'pick') {
      const p = this.pads[m.pad];
      if (p) (p.back = this.t + m.ms / 1000), this.flash(p, POWERS[m.power].color, 1.6);
    } else if (m.k === 'use') {
      if (m.power === 'bolt' && m.to !== undefined && at) this.shots.push({ from: { ...at }, to: m.to, t: 0, T: m.ms / 1000 });
      if (m.power === 'wave' && at && this.rings.length < 8) this.rings.push({ id: m.id, t: 0 });
      if (m.power === 'mine' && m.mine) this.mines.set(m.mine.id, m.mine);
      if (m.power === 'shield') this.shields.set(m.id, this.t + m.ms / 1000);
      if (m.power === 'repair' && at) this.flash(at, POWERS.repair.color, 2.4);
    } else if (m.k === 'mineoff') {
      const p = this.mines.get(m.mine);
      if (p && !m.quiet) this.flash(p, POWERS.mine.color, 4);
      this.mines.delete(m.mine);
    } else if (m.k === 'block') {
      this.shields.delete(m.id);
      if (at) this.flash(at, POWERS.shield.color, 3.4);
    } else if (m.k === 'hit' && at) {
      this.flash(at, m.wreck ? 0xff8a2a : POWERS[m.kind].color, m.wreck ? 6.5 : 3.6);
      for (let k = 0; k < (m.wreck ? 5 : 2); k++) this.sparks.emit(at.x, at.y + 0.6, at.z, (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20, 12);
    }
  }

  update(dt, pos, camera) {
    if (!this.group.visible) return;
    this.t += dt;
    const { m, q, v, s, up, tmp: col } = this;
    this.pads.forEach((p, i) => {
      const on = this.t >= p.back;
      p.grow += ((on ? 1 : 0) - p.grow) * Math.min(1, dt * 8);
      const k = p.grow;
      q.setFromAxisAngle(up, Math.atan2(camera.position.x - p.x, camera.position.z - p.z));
      this.icons.setMatrixAt(i, m.compose(v.set(p.x, p.y + 1.45 + Math.sin(this.t * 2.4 + p.x) * 0.14, p.z), q, s.set(k, k, k)));
      q.identity();
      this.discs.setMatrixAt(i, m.compose(v.set(p.x, p.y + 0.06, p.z), q, s.set(k, k, k)));
    });
    const fill = (mesh, list, fn) => {
      let i = 0;
      for (const x of list) {
        if (i >= mesh.count) break;
        fn(x, i);
        mesh.setMatrixAt(i++, m.compose(v, q, s));
      }
      mesh.visible = i > 0;
      for (; i < mesh.count; i++) mesh.setMatrixAt(i, ZERO);
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    };
    this.icons.instanceMatrix.needsUpdate = this.discs.instanceMatrix.needsUpdate = true;
    const pulse = 1 + Math.sin(this.t * 9) * 0.16;
    fill(this.mineMesh, this.mines.values(), (x) => (v.set(x.x, x.y + 0.6, x.z), q.setFromAxisAngle(up, this.t * 2), s.setScalar(pulse)));
    this.shots = this.shots.filter((x) => (x.t += dt) < x.T && pos(x.to));
    fill(this.shotMesh, this.shots, (x) => {
      // летит низко над дорогой и догоняет цель
      const k = x.t / x.T, to = pos(x.to), i = this.track.project(x.from.x + (to.x - x.from.x) * k, x.from.z + (to.z - x.from.z) * k);
      const mix = Math.min(1, Math.max(0, (k - 0.7) / 0.3)), a = this.track.pts[i.i];
      v.set(x.from.x + (to.x - x.from.x) * k, 0, x.from.z + (to.z - x.from.z) * k);
      const pull = Math.abs(i.off) > 12 ? 1 - mix : 0;
      v.x += (a.x - v.x) * pull;
      v.z += (a.z - v.z) * pull;
      v.y = i.y + 0.8;
      x.px = v.x;
      q.identity();
      s.set(1, 0.8, 1).multiplyScalar(pulse);
      this.sparks.emit(v.x, v.y, v.z, 0, 0, 1);
    });
    this.rings = this.rings.filter((x) => (x.t += dt) < 0.55 && pos(x.id));
    fill(this.ringMesh, this.rings, (x, i) => {
      const p = pos(x.id), k = x.t / 0.55;
      v.set(p.x, p.y + 0.7, p.z);
      q.identity();
      s.set(2 + k * 14, 1.6 * (1 - k) + 0.1, 2 + k * 14);
      this.ringMesh.setColorAt(i, col.set(POWERS.wave.color).multiplyScalar(1.5 * (1 - k)));
    });
    this.flashes = this.flashes.filter((x) => (x.t += dt) < 0.45);
    fill(this.flashMesh, this.flashes, (x, i) => {
      const k = x.t / 0.45;
      v.set(x.x, x.y, x.z);
      q.copy(camera.quaternion);
      s.setScalar(x.size * (0.25 + Math.sqrt(k)));
      this.flashMesh.setColorAt(i, col.set(x.color).multiplyScalar(1.3 * (1 - k)));
    });
    for (const [id, till] of this.shields) if (this.t > till || !pos(id)) this.shields.delete(id);
    fill(this.shieldMesh, this.shields.keys(), (id) => {
      const p = pos(id);
      v.set(p.x, p.y + 0.7, p.z);
      q.setFromAxisAngle(up, this.t * 1.5);
      s.set(2.7, 1.5, 2.7).multiplyScalar(pulse * 0.5 + 0.5);
    });
  }
}

// Красные световые следы от задних фонарей: одна сетка на все машины
export class Trails {
  constructor(scene, cars = 8, len = 13) {
    Object.assign(this, { cars, len, map: new Map() });
    const n = cars * 2 * len * 2, idx = [];
    this.pos = new Float32Array(n * 3);
    this.col = new Float32Array(n * 3);
    for (let r = 0; r < cars * 2; r++)
      for (let i = 0; i < len - 1; i++) {
        const a = (r * len + i) * 2;
        idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    g.setIndex(idx);
    this.mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 3;
    this.mesh.visible = false;
    scene.add(this.mesh);
    this.acc = 0;
  }
  // list: [{ id, x, y, z, yaw, v }]
  update(dt, list) {
    this.acc += dt;
    const push = this.acc > 0.028;
    if (push) this.acc = 0;
    this.pos.fill(0);
    this.col.fill(0);
    list.slice(0, this.cars).forEach((c, k) => {
      let h = this.map.get(c.id);
      if (!h) this.map.set(c.id, (h = []));
      const sx = Math.sin(c.yaw), cz = Math.cos(c.yaw), head = [];
      for (const s of [-0.72, 0.72]) head.push(c.x - sx * 2.35 + cz * s, c.y + 0.78, c.z - cz * 2.35 - sx * s);
      if (h.length && Math.hypot(h[0][0] - head[0], h[0][2] - head[2]) > 12) h.length = 0;
      if (push || !h.length) h.unshift(head);
      else h[0] = head;
      if (h.length > this.len) h.length = this.len;
      const glow = Math.min(1, Math.max(0, (Math.abs(c.v) - 14) / 34)) * 0.55;
      for (let e = 0; e < 2; e++)
        for (let i = 0; i < this.len; i++) {
          const p = h[Math.min(i, h.length - 1)], o = ((k * 2 + e) * this.len + i) * 2, f = glow * (1 - i / (this.len - 1)) ** 2;
          for (let y = 0; y < 2; y++) {
            this.pos.set([p[e * 3], p[e * 3 + 1] + (y ? 0.022 : -0.022), p[e * 3 + 2]], (o + y) * 3);
            this.col.set([f, f * 0.06, f * 0.1], (o + y) * 3);
          }
        }
    });
    this.mesh.geometry.attributes.position.needsUpdate = this.mesh.geometry.attributes.color.needsUpdate = true;
    if (this.map.size > 30) this.map.clear();
  }
}
