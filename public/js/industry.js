// Промышленные зоны вдоль трассы: трубопроводы, качалки и буровые вышки, «выкачивающие» энергию из земли,
// энергоустановки с бегущими импульсами, цистерны, порталы с трубами над дорогой, пар из клапанов,
// ночной порт с контейнерами и кранами, предупреждающие знаки перед крутыми поворотами.
//
// Всё стоит ЗА отбойником (дальше WALL от осевой) или высоко над дорогой (порталы ≥ 11 м),
// поэтому не влияет на коллизии: машину держат стены трассы, камера ниже порталов.
// Статичная геометрия объединена по материалам (несколько draw call на всю зону).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { WALL, ZONES, glowTexture } from './track.js';
import { Smoke } from './effects.js';
import { pbrSet } from './textures.js';

// ---------- настройки ----------
export const INDUSTRY = {
  pipeStep: 12, // м между точками трубопровода и фланцами
  supportEvery: 3, // опора на каждой 3-й точке
  propSpacing: 64, // м между крупными установками
  gantrySpacing: 190, // м между порталами с трубами над дорогой
  gantryHeight: 11.5,
  steamParticles: 260,
  steamRange: 230, // пар выпускают только клапаны ближе этого расстояния к камере
  signAhead: 62, // м до входа в крутой поворот, где стоит знак
};

const rnd = (a, b) => a + Math.random() * (b - a);
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const UP = new THREE.Vector3(0, 1, 0);

function canvasTex(w, h, draw, repeat = true) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
function speckle(g, w, h, n, colors, rMax) {
  for (let k = 0; k < n; k++) {
    g.fillStyle = pick(colors);
    g.globalAlpha = Math.random() * 0.5;
    g.beginPath();
    g.ellipse(Math.random() * w, Math.random() * h, Math.random() * rMax + 1, Math.random() * rMax * 0.6 + 1, Math.random() * 3, 0, Math.PI * 2);
    g.fill();
  }
  g.globalAlpha = 1;
}

// Импульсы энергии, бегущие вдоль трубы/катушки (свой шейдер с туманом)
function pulseMaterial(color, sharedTime, axis, lenScale) {
  return new THREE.ShaderMaterial({
    fog: true,
    uniforms: {
      ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),
      uColor: { value: new THREE.Color(color) },
      uAxis: { value: axis },
      uLen: { value: lenScale },
      uTime: sharedTime, // один объект на все материалы — время обновляется один раз за кадр
    },
    vertexShader: `
      uniform vec2 uAxis; varying float vU;
      #include <fog_pars_vertex>
      void main(){
        vU = dot(uv, uAxis);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader: `
      uniform vec3 uColor; uniform float uTime, uLen; varying float vU;
      #include <fog_pars_fragment>
      void main(){
        float p = fract(vU * uLen - uTime * 0.85);
        float pulse = smoothstep(0.0, 0.06, p) * smoothstep(0.3, 0.06, p);
        gl_FragColor = vec4(uColor * (0.28 + 2.4 * pulse), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,
  });
}

// пар: тот же пул частиц, что и дым шин, но вверх, крупнее и дольше
class Steam extends Smoke {
  puff(x, y, z, dx, dz, power = 1) {
    const i = this.next++ % this.count;
    this.pos.set([x, y, z], i * 3);
    this.vel.set([dx * 2.5 + rnd(-0.4, 0.4), (2.4 + Math.random() * 1.6) * power, dz * 2.5 + rnd(-0.4, 0.4)], i * 3);
    this.col.set([0.78, 0.8, 0.84], i * 3);
    this.life[i] = 0;
    this.max[i] = 2.2 + Math.random() * 1.4;
  }
}

export class Industry {
  constructor(track, scene) {
    this.track = track;
    this.scene = scene;
    this.time = { value: 0 };
    this.objects = [];
    this.disposables = [];
    this.pumps = [];
    this.beacons = [];
    this.vents = [];
    this.geos = {}; // имя материала → список геометрий для объединения
    this.makeMaterials();
    for (const z of ZONES) this.buildZone(z);
    this.buildWarningSigns();
    this.flush();
    this.steam = new Steam(scene, INDUSTRY.steamParticles);
    this.steam.mat.uniforms.uScale.value = 520;
  }

  // ---------- материалы (общие для всей зоны) ----------
  makeMaterials() {
    const rust = canvasTex(256, 128, (g, w, h) => {
      g.fillStyle = '#4b4f52';
      g.fillRect(0, 0, w, h);
      speckle(g, w, h, 260, ['#6b3a22', '#4a2a1a', '#7a4a2a', '#2c2e30', '#5d6164'], 14);
      g.fillStyle = 'rgba(0,0,0,.45)';
      for (let x = 0; x < w; x += 64) g.fillRect(x, 0, 3, h); // сварные швы
      g.fillStyle = 'rgba(255,255,255,.06)';
      g.fillRect(0, h * 0.18, w, h * 0.12); // блик по верху трубы
    });
    const concrete = canvasTex(256, 256, (g, w, h) => {
      g.fillStyle = '#5a5a58';
      g.fillRect(0, 0, w, h);
      speckle(g, w, h, 500, ['#4a4a48', '#6a6a66', '#3a3a38', '#5e554c'], 6);
      g.fillStyle = 'rgba(0,0,0,.35)';
      g.fillRect(0, h - 10, w, 10);
    });
    const corrugated = canvasTex(256, 64, (g, w, h) => {
      for (let x = 0; x < w; x++) {
        const v = 150 + Math.sin((x / w) * Math.PI * 2 * 24) * 70;
        g.fillStyle = `rgb(${v},${v},${v})`;
        g.fillRect(x, 0, 1, h);
      }
      speckle(g, w, h, 80, ['#3a2a20', '#6b4a33', '#222'], 8);
    });
    const stripes = canvasTex(128, 32, (g, w, h) => {
      g.fillStyle = '#111';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#f2c200';
      for (let x = -h; x < w; x += 32) {
        g.beginPath();
        g.moveTo(x, h);
        g.lineTo(x + 16, h);
        g.lineTo(x + 16 + h, 0);
        g.lineTo(x + h, 0);
        g.fill();
      }
    });
    const M = (o) => {
      const m = new THREE.MeshStandardMaterial(o);
      this.disposables.push(m);
      return m;
    };
    this.mats = {
      pipe: M({ ...pbrSet('rusty_metal_02', 1, 2), roughness: 1, metalness: 0.55, envMapIntensity: 1.1 }),
      steel: M({ color: 0x2a2d32, roughness: 0.45, metalness: 0.85, envMapIntensity: 1.2 }),
      concrete: M({ color: 0x9a9a98, ...pbrSet('concrete_wall_003', 1, 1), roughness: 1, metalness: 0.0 }),
      paint: M({ color: 0xd8a52e, roughness: 0.55, metalness: 0.25, emissive: 0x2a1e06 }), // промышленная жёлтая краска
      tank: M({ color: 0xc4c8cc, ...pbrSet('rusty_metal_02', 2, 1), roughness: 1, metalness: 0.4, emissive: 0x0c0d10 }),
      crane: M({ color: 0x2b5f9e, roughness: 0.5, metalness: 0.6 }),
      warn: M({ map: stripes, roughness: 0.5, metalness: 0.2 }),
      warnBeam: M({ map: (() => { const t = stripes.clone(); t.repeat.set(14, 1); t.needsUpdate = true; this.disposables.push(t); return t; })(), roughness: 0.5, metalness: 0.2 }),
      lamp: new THREE.MeshBasicMaterial({ color: new THREE.Color(0xfff1d6).multiplyScalar(3) }),
      container: M({ map: corrugated, roughness: 0.6, metalness: 0.5 }),
    };
    this.pulseCyan = pulseMaterial(0x00e5ff, this.time, new THREE.Vector2(1, 0), 1);
    this.pulseOrange = pulseMaterial(0xff7a1a, this.time, new THREE.Vector2(0, 1), 3);
    this.disposables.push(rust, concrete, corrugated, stripes, this.mats.lamp, this.pulseCyan, this.pulseOrange);
    // общие примитивы
    this.beaconTex = glowTexture(64);
    this.disposables.push(this.beaconTex);
  }

  add(mat, geo) {
    (this.geos[mat] ||= []).push(geo.index ? geo.toNonIndexed() : geo);
  }
  // коробка с поворотом yaw вокруг вертикали
  box(mat, w, h, d, pos, yaw = 0, rotX = 0) {
    const g = new THREE.BoxGeometry(w, h, d);
    const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rotX, yaw, 0, 'YXZ'));
    m.setPosition(pos);
    g.applyMatrix4(m);
    this.add(mat, g);
  }
  // балка между двумя точками
  beam(mat, a, b, t) {
    const len = a.distanceTo(b);
    const g = new THREE.BoxGeometry(t, t, len);
    const o = new THREE.Object3D();
    o.position.copy(a).add(b).multiplyScalar(0.5);
    o.lookAt(b);
    o.updateMatrix();
    g.applyMatrix4(o.matrix);
    this.add(mat, g);
  }
  cyl(mat, r0, r1, h, pos, seg = 16) {
    const g = new THREE.CylinderGeometry(r0, r1, h, seg);
    g.translate(pos.x, pos.y + h / 2, pos.z);
    this.add(mat, g);
  }

  // объединяем накопленную геометрию: один меш на материал
  flush() {
    for (const [name, list] of Object.entries(this.geos)) {
      if (!list.length) continue;
      const mat = name === 'pulseCyan' ? this.pulseCyan : name === 'pulseOrange' ? this.pulseOrange : this.mats[name];
      const merged = mergeGeometries(list);
      list.forEach((g) => g.dispose());
      const mesh = new THREE.Mesh(merged, mat);
      const lit = mat.isShaderMaterial || mat.isMeshBasicMaterial;
      mesh.castShadow = !lit;
      mesh.receiveShadow = !lit;
      this.scene.add(mesh);
      this.objects.push(mesh);
      this.disposables.push(merged);
    }
    this.geos = {};
  }

  ground(x, z) {
    return this.track.terrainInfo(x, z).h;
  }
  pose(i, off) {
    const p = this.track.at(i, off);
    p.y = this.ground(p.x, p.z);
    const t = this.track.tan[i];
    return { p, yaw: Math.atan2(t.x, t.z), t, s: this.track.side[i] };
  }
  range(zone) {
    const N = this.track.N;
    return [Math.floor(zone.from * N), Math.floor(zone.to * N)];
  }

  buildZone(zone) {
    const [i0, i1] = this.range(zone);
    if (zone.kind === 'industry') {
      for (const s of [-1, 1]) this.pipeline(i0, i1, s);
      this.industryProps(i0, i1);
      this.gantries(i0, i1);
    } else if (zone.kind === 'dock') {
      this.pipeline(i0, i1, -1, true);
      this.dock(i0, i1);
    }
  }

  // ---------- трубопровод вдоль трассы ----------
  pipeline(i0, i1, s, light = false) {
    const tr = this.track;
    const step = Math.max(2, Math.round(INDUSTRY.pipeStep / tr.seg));
    const idx = [];
    for (let i = i0; i <= i1; i += step) idx.push(i % tr.N);
    if (idx.length < 4) return;
    const lines = light
      ? [{ off: 4.0, h: 2.3, r: 0.55, mat: 'pipe' }, { off: 3.2, h: 3.4, r: 0.13, mat: 'pulseCyan' }]
      : [
          { off: 4.2, h: 2.7, r: 0.78, mat: 'pipe', flange: true },
          { off: 6.2, h: 2.2, r: 0.45, mat: 'pipe', flange: true },
          { off: 4.6, h: 4.6, r: 0.28, mat: 'tank' },
          { off: 3.2, h: 3.9, r: 0.14, mat: 'pulseCyan' }, // энергомагистраль с бегущими импульсами
        ];
    for (const L of lines) {
      const pts = idx.map((i) => {
        const q = this.pose(i, s * (WALL + L.off));
        return q.p.setY(q.p.y + L.h);
      });
      const curve = new THREE.CatmullRomCurve3(pts);
      const len = curve.getLength();
      const g = new THREE.TubeGeometry(curve, idx.length * 4, L.r, L.r > 0.3 ? 14 : 8, false);
      // UV вдоль трубы — в метрах, чтобы швы и ржавчина не растягивались
      const uv = g.attributes.uv;
      for (let k = 0; k < uv.count; k++) uv.setX(k, L.mat === 'pulseCyan' ? uv.getX(k) * (len / 22) : uv.getX(k) * (len / 8));
      this.add(L.mat, g);
      if (L.flange) {
        for (let k = 1; k < idx.length - 1; k++) {
          const q = this.pose(idx[k], s * (WALL + L.off));
          const f = new THREE.TorusGeometry(L.r + 0.05, 0.07, 6, 18);
          const m = new THREE.Matrix4().makeRotationY(q.yaw);
          m.setPosition(q.p.x, q.p.y + L.h, q.p.z);
          f.applyMatrix4(m);
          this.add('steel', f);
        }
      }
    }
    // опоры-рамы и клапаны с паром
    for (let k = 0; k < idx.length; k++) {
      const q = this.pose(idx[k], s * (WALL + 4.8));
      if (k % INDUSTRY.supportEvery === 0) {
        for (const o of light ? [3.0, 5.0] : [2.8, 7.0]) {
          const pq = this.pose(idx[k], s * (WALL + o));
          this.box('steel', 0.28, 5.0, 0.28, pq.p.clone().setY(pq.p.y + 2.5), pq.yaw);
          this.box('concrete', 0.7, 0.3, 0.7, pq.p.clone().setY(pq.p.y + 0.15), pq.yaw);
        }
        const w = light ? 2.2 : 4.4;
        for (const y of light ? [1.72, 3.2] : [1.82, 4.25]) this.box('steel', w, 0.22, 0.25, q.p.clone().setY(q.p.y + y).addScaledVector(q.s, s * (light ? -0.8 : 0)), q.yaw);
      }
      if (!light && k % 5 === 2) {
        // вентиль на большой трубе: стояк, штурвал, выпуск пара
        const v = this.pose(idx[k], s * (WALL + 4.2));
        const top = v.p.clone().setY(v.p.y + 2.7 + 0.78);
        this.cyl('steel', 0.12, 0.12, 0.9, top);
        const wheel = new THREE.TorusGeometry(0.32, 0.04, 6, 16).rotateX(Math.PI / 2);
        wheel.translate(top.x, top.y + 0.95, top.z);
        this.add('paint', wheel);
        this.vents.push({ pos: top.clone().setY(top.y + 1.0), next: rnd(0, 4), dx: -s * v.s.x * 0.3, dz: -s * v.s.z * 0.3, burst: true });
      }
    }
  }

  // ---------- крупные установки промзоны ----------
  industryProps(i0, i1) {
    const tr = this.track;
    const step = Math.round(INDUSTRY.propSpacing / tr.seg);
    const kinds = ['pump', 'derrick', 'tanks', 'power', 'pump', 'station'];
    let n = 0;
    for (let i = i0 + Math.round(step / 2); i < i1 - step / 3; i += step) {
      const s = n % 2 ? 1 : -1;
      const kind = kinds[n % kinds.length];
      n++;
      const q = this.pose(i % tr.N, s * (WALL + 17));
      // установка стоит на бетонной площадке вровень с дорогой — иначе на эстакаде её закрывает отбойник
      const roadY = tr.pts[i % tr.N].y - 0.35;
      if (roadY - q.p.y > 0.3) {
        const gap = roadY - q.p.y;
        this.box('concrete', 16, gap + 0.4, 18, q.p.clone().setY(q.p.y + (gap + 0.4) / 2 - 0.4), q.yaw);
        q.p.y = roadY;
      }
      this.floodlight(this.pose(i % tr.N, s * (WALL + 9)), q.p, kind === 'power' ? 0xffa060 : 0xffe2b0);
      if (kind === 'pump') this.pumpjack(q, s);
      else if (kind === 'derrick') this.derrick(q);
      else if (kind === 'tanks') this.tanks(q, s);
      else if (kind === 'power') this.powerUnit(q);
      else this.pumpStation(q, s);
    }
  }

  // станок-качалка: балансир качается, кривошип с противовесами вращается
  pumpjack(q, s) {
    const g = new THREE.Group();
    g.position.copy(q.p);
    g.rotation.y = q.yaw;
    const M = this.mats;
    const part = (geo, mat, x, y, z) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      m.castShadow = true;
      return m;
    };
    g.add(part(new THREE.BoxGeometry(2.2, 0.45, 9), M.concrete, 0, 0.22, 0));
    for (const x of [-0.7, 0.7]) {
      const leg = part(new THREE.BoxGeometry(0.22, 4.6, 0.3), M.paint, x * 0.75, 2.6, 0.4);
      leg.rotation.z = x > 0 ? 0.12 : -0.12;
      g.add(leg);
    }
    const beam = new THREE.Group();
    beam.position.set(0, 4.85, 0.4);
    beam.add(part(new THREE.BoxGeometry(0.4, 0.5, 7.4), M.paint, 0, 0, 0.6));
    beam.add(part(new THREE.CylinderGeometry(1.35, 1.35, 0.45, 14, 1, false, -0.55, 1.1).rotateZ(Math.PI / 2), M.paint, 0, -0.45, 3.7)); // «голова лошади»
    beam.add(part(new THREE.CylinderGeometry(0.03, 0.03, 4.2).translate(0, -2.3, 0), M.steel, 0, -0.4, 4.55));
    g.add(beam);
    const crank = new THREE.Group();
    crank.position.set(0, 1.7, -2.9);
    for (const x of [-0.55, 0.55]) crank.add(part(new THREE.BoxGeometry(0.18, 2.4, 0.7), M.steel, x, 0, 0));
    g.add(crank);
    g.add(part(new THREE.BoxGeometry(1.3, 1.2, 1.4), M.steel, 0, 0.9, -4.0)); // двигатель
    g.add(part(new THREE.CylinderGeometry(0.5, 0.5, 1.0, 12), M.steel, 0, 0.7, 4.55)); // устье скважины
    this.scene.add(g);
    this.objects.push(g);
    this.pumps.push({ beam, crank, phase: Math.random() * 6, speed: rnd(0.7, 1.0) });
    this.vents.push({ pos: new THREE.Vector3(q.p.x, q.p.y + 1.4, q.p.z).addScaledVector(q.t, -4), next: rnd(0, 3), dx: 0, dz: 0, burst: false, small: true });
  }

  // буровая вышка с красным огнём наверху
  derrick(q) {
    const H = 27, b = 3.2, tp = 0.8;
    const c = q.p;
    const corner = (sx, sz, y) => {
      const k = y / H, r = b + (tp - b) * k;
      return new THREE.Vector3(c.x + sx * r, c.y + y, c.z + sz * r);
    };
    const C = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (const [sx, sz] of C) this.beam('steel', corner(sx, sz, 0), corner(sx, sz, H), 0.26);
    for (let L = 0; L < 6; L++) {
      const y0 = (L * H) / 6, y1 = ((L + 1) * H) / 6;
      for (let k = 0; k < 4; k++) {
        const [ax, az] = C[k], [bx, bz] = C[(k + 1) % 4];
        this.beam('steel', corner(ax, az, y1), corner(bx, bz, y1), 0.14);
        this.beam('steel', corner(ax, az, y0), corner(bx, bz, y1), 0.1);
      }
    }
    this.box('concrete', 9, 0.8, 9, c.clone().setY(c.y + 0.4), q.yaw);
    this.box('steel', 4, 2.6, 3, c.clone().setY(c.y + 2.1).addScaledVector(q.t, 5), q.yaw); // лебёдка
    this.box('paint', 2.4, 0.3, 2.4, c.clone().setY(c.y + H * 0.62), q.yaw); // площадка верхового
    this.addBeacon(c.clone().setY(c.y + H + 0.6), 0xff2030, 1.6);
    this.vents.push({ pos: c.clone().setY(c.y + 1.2), next: rnd(0, 3), dx: 0, dz: 0, burst: false });
  }

  // резервуары-цистерны с кольцевой площадкой и трубной обвязкой
  tanks(q, s) {
    for (const k of [-1, 1]) {
      const p = q.p.clone().addScaledVector(q.t, k * 6.5).addScaledVector(q.s, s * 2);
      const r = rnd(3.8, 4.6), h = rnd(8, 11);
      this.cyl('tank', r, r, h, p, 28);
      const roof = new THREE.ConeGeometry(r, 1.4, 28);
      roof.translate(p.x, p.y + h + 0.7, p.z);
      this.add('tank', roof);
      const ring = new THREE.TorusGeometry(r + 0.4, 0.06, 4, 28).rotateX(Math.PI / 2);
      ring.translate(p.x, p.y + h + 0.9, p.z);
      this.add('warn', ring);
      this.cyl('concrete', r + 0.5, r + 0.5, 0.4, p, 28);
      this.addBeacon(p.clone().setY(p.y + h + 1.6), 0xff2030, 0.9);
    }
  }

  // энергоблок: трансформатор и катушки с оранжевыми импульсами
  powerUnit(q) {
    const c = q.p;
    this.box('concrete', 12, 0.6, 7, c.clone().setY(c.y + 0.3), q.yaw);
    this.box('steel', 5, 3.2, 3.4, c.clone().setY(c.y + 2.2).addScaledVector(q.t, -2.6), q.yaw);
    for (let k = 0; k < 3; k++) {
      const p = c.clone().addScaledVector(q.t, 1 + k * 2.4);
      const coil = new THREE.CylinderGeometry(0.55, 0.7, 5.5, 18, 1, true);
      coil.translate(p.x, p.y + 0.6 + 2.75, p.z);
      this.add('pulseOrange', coil);
      this.cyl('steel', 0.85, 0.85, 0.5, p.clone().setY(p.y + 0.6));
      this.cyl('steel', 0.45, 0.2, 0.7, p.clone().setY(p.y + 6.1));
    }
    this.addBeacon(c.clone().setY(c.y + 7.4).addScaledVector(q.t, 3.4), 0xff7a1a, 1.1);
  }

  // насосная станция: здание, трубы в землю, вытяжная труба с паром
  pumpStation(q, s) {
    const c = q.p;
    this.box('concrete', 9, 5, 11, c.clone().setY(c.y + 2.5), q.yaw);
    this.box('steel', 9.4, 0.35, 11.4, c.clone().setY(c.y + 5.15), q.yaw);
    this.box('lamp', 0.05, 0.4, 6, c.clone().setY(c.y + 4.2).addScaledVector(q.s, -s * 4.55), q.yaw);
    const stack = c.clone().addScaledVector(q.t, -3.5);
    this.cyl('tank', 0.7, 0.9, 16, stack);
    this.box('warn', 1.9, 0.6, 1.9, stack.clone().setY(stack.y + 14.5), q.yaw);
    for (const k of [-1, 1]) {
      const a = c.clone().addScaledVector(q.t, 6.5).addScaledVector(q.s, k * 2);
      this.cyl('pipe', 0.35, 0.35, 3.2, a);
      this.box('pipe', 0.6, 0.6, 2.2, a.clone().setY(a.y + 3.0).addScaledVector(q.t, -1), q.yaw);
    }
    this.vents.push({ pos: stack.clone().setY(stack.y + 16.2), next: 0, dx: 0.1, dz: 0, burst: false, stack: true });
    this.addBeacon(stack.clone().setY(stack.y + 16.6), 0xff2030, 1.2);
  }

  // порталы с трубами высоко над дорогой (с запасом над камерой)
  gantries(i0, i1) {
    const tr = this.track;
    const step = Math.round(INDUSTRY.gantrySpacing / tr.seg);
    const H = INDUSTRY.gantryHeight;
    for (let i = i0 + Math.round(step * 0.4); i < i1 - step * 0.3; i += step) {
      const k = i % tr.N;
      if (tr.corner[k] > 0.4) continue; // в поворотах не ставим — не мешаем видеть вход
      const a = this.pose(k, -(WALL + 2.4)), b = this.pose(k, WALL + 2.4);
      for (const q of [a, b]) {
        this.box('steel', 0.9, H + 1, 0.9, q.p.clone().setY(q.p.y + (H + 1) / 2), q.yaw);
        this.box('concrete', 1.8, 0.6, 1.8, q.p.clone().setY(q.p.y + 0.3), q.yaw);
      }
      const ya = a.p.y + H, yb = b.p.y + H;
      const A = a.p.clone().setY(ya), B = b.p.clone().setY(yb);
      this.beam('warnBeam', A, B, 0.9); // балка в жёлто-чёрную полосу — видна издалека
      for (const [dy, dt, r, mat] of [[1.0, 0.0, 0.55, 'pipe'], [0.9, 1.3, 0.32, 'tank'], [0.75, -1.1, 0.14, 'pulseCyan']]) {
        const pa = A.clone().addScaledVector(a.t, dt).setY(ya + dy), pb = B.clone().addScaledVector(a.t, dt).setY(yb + dy);
        const g = new THREE.TubeGeometry(new THREE.LineCurve3(pa, pb), 4, r, 10, false);
        if (mat === 'pulseCyan') {
          const uv = g.attributes.uv;
          for (let n = 0; n < uv.count; n++) uv.setX(n, uv.getX(n) * 1.5);
        }
        this.add(mat, g);
      }
      this.addBeacon(A.clone().setY(ya + 1.8), 0xff2030, 0.8);
      this.addBeacon(B.clone().setY(yb + 1.8), 0xff2030, 0.8);
    }
  }

  // ---------- ночной порт ----------
  dock(i0, i1) {
    const tr = this.track;
    const colors = [0x8a2b1e, 0x1d4e89, 0x2e6b3a, 0xc4621d, 0x6b6f73, 0x5a1f2b, 0x1f6b6b, 0xb8b2a4];
    const list = [];
    const step = Math.round(14 / tr.seg);
    const craneStep = Math.floor((i1 - i0) / 3);
    const cranes = [1, 2].map((n) => (i0 + craneStep * n) % tr.N).filter((k) => tr.corner[k] <= 0.5);
    for (let i = i0 + 6; i < i1 - 6; i += step) {
      const k = i % tr.N;
      if (cranes.some((c) => Math.abs(c - k) * tr.seg < 12)) continue; // место под краном свободно
      for (const s of [-1, 1]) {
        for (let row = 0; row < 4; row++) {
          if (s < 0 && row === 0) continue; // с этой стороны у дороги идёт трубопровод
          if (Math.random() < 0.18) continue;
          const q = this.pose(k, s * (WALL + 6.2 + row * 3.0));
          const long = Math.random() < 0.6;
          const hgt = 1 + Math.floor(Math.random() * (row === 0 ? 2 : 4));
          for (let lvl = 0; lvl < hgt; lvl++) list.push({ q, long, lvl, col: pick(colors), jitter: rnd(-0.06, 0.06) });
        }
      }
    }
    const geo40 = new THREE.BoxGeometry(2.44, 2.59, 12.19);
    const geo20 = new THREE.BoxGeometry(2.44, 2.59, 6.06);
    for (const [geo, flag] of [[geo40, true], [geo20, false]]) {
      const items = list.filter((c) => c.long === flag);
      if (!items.length) continue;
      const im = new THREE.InstancedMesh(geo, this.mats.container, items.length);
      const m = new THREE.Matrix4(), q4 = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1), col = new THREE.Color();
      items.forEach((c, n) => {
        const p = c.q.p.clone().setY(c.q.p.y + 1.3 + c.lvl * 2.6);
        m.compose(p, q4.setFromAxisAngle(UP, c.q.yaw + c.jitter), one);
        im.setMatrixAt(n, m);
        im.setColorAt(n, col.set(c.col));
      });
      im.castShadow = im.receiveShadow = true;
      this.scene.add(im);
      this.objects.push(im);
      this.disposables.push(geo);
    }
    // портальные краны: стоят над штабелями, стрела уходит высоко над дорогой
    for (const k of cranes) {
      const q = this.pose(k, WALL + 15);
      const H = 36;
      const legs = [];
      for (const a of [-7, 7]) for (const o of [-7.5, 7.5]) {
        const p = q.p.clone().addScaledVector(q.t, a).addScaledVector(q.s, o);
        this.box('crane', 1.4, H, 1.4, p.clone().setY(p.y + H / 2), q.yaw);
        legs.push(p);
      }
      for (const a of [-7, 7]) {
        const p1 = q.p.clone().addScaledVector(q.t, a).addScaledVector(q.s, -7.5).setY(q.p.y + H);
        const p2 = q.p.clone().addScaledVector(q.t, a).addScaledVector(q.s, 7.5).setY(q.p.y + H);
        this.beam('crane', p1, p2, 1.6);
        this.beam('crane', p1.clone().setY(q.p.y + 9), p2.clone().setY(q.p.y + 9), 1.0);
      }
      // стрела: от задней консоли до точки над противоположной обочиной
      for (const a of [-2.5, 2.5]) {
        const back = q.p.clone().addScaledVector(q.t, a).addScaledVector(q.s, 22).setY(q.p.y + H + 2);
        const tip = q.p.clone().addScaledVector(q.t, a).addScaledVector(q.s, -(2 * WALL + 30)).setY(q.p.y + H + 2);
        this.beam('crane', back, tip, 1.1);
      }
      this.box('steel', 6, 4, 7, q.p.clone().addScaledVector(q.s, 3).setY(q.p.y + H + 4.5), q.yaw + Math.PI / 2);
      this.addBeacon(q.p.clone().addScaledVector(q.s, -(2 * WALL + 30)).setY(q.p.y + H + 3.2), 0xff2030, 1.4);
      this.addBeacon(q.p.clone().setY(q.p.y + H + 7), 0xff2030, 1.4);
    }
    // мачты прожекторов порта
    const mastStep = Math.round(90 / tr.seg);
    for (let i = i0 + mastStep / 2; i < i1; i += mastStep) {
      const q = this.pose(Math.floor(i) % tr.N, WALL + 19.5);
      this.cyl('steel', 0.35, 0.55, 26, q.p, 10);
      this.box('steel', 4.2, 0.3, 0.6, q.p.clone().setY(q.p.y + 26), q.yaw);
      this.box('lamp', 3.8, 1.2, 0.15, q.p.clone().setY(q.p.y + 26.8).addScaledVector(q.s, -0.35), q.yaw + Math.PI / 2, 0.5);
    }
  }

  // ---------- знаки перед крутыми поворотами ----------
  buildWarningSigns() {
    const tr = this.track, N = tr.N;
    const mk = (dir) =>
      canvasTex(256, 96, (g, w, h) => {
        g.fillStyle = '#0a0a0a';
        g.fillRect(0, 0, w, h);
        g.fillStyle = '#ffd400';
        for (let k = 0; k < 3; k++) {
          const x = 40 + k * 70;
          g.beginPath();
          if (dir < 0) {
            g.moveTo(x + 34, 14); g.lineTo(x, h / 2); g.lineTo(x + 34, h - 14); g.lineTo(x + 52, h - 14); g.lineTo(x + 18, h / 2); g.lineTo(x + 52, 14);
          } else {
            g.moveTo(x + 18, 14); g.lineTo(x + 52, h / 2); g.lineTo(x + 18, h - 14); g.lineTo(x, h - 14); g.lineTo(x + 34, h / 2); g.lineTo(x, 14);
          }
          g.fill();
        }
        g.strokeStyle = '#ffd400';
        g.lineWidth = 6;
        g.strokeRect(3, 3, w - 6, h - 6);
      }, false);
    const signs = { [-1]: [], [1]: [] };
    for (let i = 1; i < N; i++) {
      if (!(tr.corner[i] > 0.6 && tr.corner[i - 1] <= 0.6)) continue;
      let c = 0;
      for (let k = 0; k < 30; k++) c += tr.curv[(i + k) % N];
      const left = c > 0; // поворот налево — стрелки влево, знак на внешней (правой) стороне
      const j = (i - Math.round(INDUSTRY.signAhead / tr.seg) + N) % N;
      const q = this.pose(j, (left ? -1 : 1) * (WALL + 2.6));
      signs[left ? -1 : 1].push(q);
    }
    const panelGeo = new THREE.PlaneGeometry(3.4, 1.28);
    for (const dir of [-1, 1]) {
      const list = signs[dir];
      if (!list.length) continue;
      const tex = mk(dir);
      const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, toneMapped: true });
      mat.color.setScalar(1.25); // «светоотражающий» знак читается в темноте
      const im = new THREE.InstancedMesh(panelGeo, mat, list.length);
      const m = new THREE.Matrix4(), q4 = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1);
      list.forEach((q, n) => {
        m.compose(q.p.clone().setY(q.p.y + 2.9), q4.setFromAxisAngle(UP, q.yaw + Math.PI), one);
        im.setMatrixAt(n, m);
        this.box('steel', 0.14, 2.3, 0.14, q.p.clone().setY(q.p.y + 1.15), q.yaw);
      });
      this.scene.add(im);
      this.objects.push(im);
      this.disposables.push(tex, mat);
    }
    this.disposables.push(panelGeo);
  }

  // прожектор на мачте: освещает установку тёплым пятном (без настоящего источника света — дёшево)
  floodlight(q, target, color) {
    const top = q.p.clone().setY(q.p.y + 10);
    this.cyl('steel', 0.14, 0.2, 10, q.p, 8);
    this.box('lamp', 1.4, 0.7, 0.2, top, Math.atan2(target.x - top.x, target.z - top.z), -0.6);
    if (!this.poolMat) {
      this.poolMat = new THREE.MeshBasicMaterial({ map: this.beaconTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
      this.poolGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
      this.disposables.push(this.poolMat, this.poolGeo);
    }
    const pool = new THREE.Mesh(this.poolGeo, this.poolMat.clone());
    pool.material.color.set(color).multiplyScalar(0.55);
    pool.position.set(target.x, target.y + 0.06, target.z);
    pool.scale.setScalar(26);
    this.scene.add(pool);
    this.objects.push(pool);
    this.disposables.push(pool.material);
    // мягкий ореол у самой лампы
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.beaconTex, color: new THREE.Color(color).multiplyScalar(1.6), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    halo.position.copy(top);
    halo.scale.setScalar(4);
    this.scene.add(halo);
    this.objects.push(halo);
    this.disposables.push(halo.material);
  }

  // мигающий огонь (спрайт)
  addBeacon(pos, color, size) {
    const mat = new THREE.SpriteMaterial({ map: this.beaconTex, color: new THREE.Color(color).multiplyScalar(2.5), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
    const s = new THREE.Sprite(mat);
    s.position.copy(pos);
    s.scale.setScalar(size * 2.2);
    this.scene.add(s);
    this.objects.push(s);
    this.disposables.push(mat);
    this.beacons.push({ s, phase: Math.random() });
  }

  update(dt, camera) {
    dt = Math.min(dt, 0.1);
    this.time.value += dt;
    const t = this.time.value;
    for (const p of this.pumps) {
      const a = t * p.speed + p.phase;
      p.beam.rotation.x = Math.sin(a) * 0.22;
      p.crank.rotation.x = a;
    }
    for (const b of this.beacons) b.s.visible = (t * 0.8 + b.phase) % 1 < 0.45;
    // пар: только клапаны рядом с камерой, короткими выбросами или ровной струёй
    const cam = camera.position, R2 = INDUSTRY.steamRange ** 2;
    for (const v of this.vents) {
      v.next -= dt;
      if (v.next > 0) continue;
      if ((v.pos.x - cam.x) ** 2 + (v.pos.z - cam.z) ** 2 > R2) {
        v.next = 1;
        continue;
      }
      if (v.burst) {
        for (let k = 0; k < 7; k++) this.steam.puff(v.pos.x, v.pos.y, v.pos.z, v.dx, v.dz, 1.3);
        v.next = rnd(2.5, 6);
      } else {
        this.steam.puff(v.pos.x, v.pos.y, v.pos.z, v.dx, v.dz, v.stack ? 1.4 : 0.7);
        v.next = v.stack ? 0.12 : v.small ? 0.9 : 0.35;
      }
    }
    this.steam.update(dt);
  }

  setViewport(h) {
    this.steam.setViewport(h * 0.85);
  }

  dispose() {
    for (const o of this.objects) this.scene.remove(o);
    for (const d of this.disposables) d.dispose();
    this.scene.remove(this.steam.points);
    this.steam.geo.dispose();
    this.steam.mat.dispose();
    for (const o of this.objects) if (o.isGroup) o.traverse((c) => c.geometry && c.geometry.dispose());
  }
}
