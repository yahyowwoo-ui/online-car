// Номерные знаки и флаг Таджикистана на машинах.
// Номер — текстура на канвасе (перерисовывается мгновенно при вводе),
// флаг — либо развевающееся полотно на флагштоке (вершинный шейдер), либо объёмная эмблема с лаком.
import * as THREE from 'three';

// ---------- настройки, которые удобно менять ----------
export const PLATE_W = 0.52; // размер номера в метрах (520×112 мм)
export const PLATE_H = 0.112;
export const FLAG_W = 0.5; // полотно флага на флагштоке
export const FLAG_H = 0.25;
export const POLE_H = 0.5;
export const REGIONS = ['01', '02', '03', '04', '05', '06', '07', '08', '09'];
const GOLD = '#f8c300';
const FONT = '"Bahnschrift", "DIN Alternate", "Arial Narrow", Arial, sans-serif';

// ---------- проверка введённых данных (общая для клиента; сервер проверяет так же) ----------
const LAT = /[^A-Z]/g;
export function cleanPlate(p) {
  p = p && typeof p === 'object' ? p : {};
  if (p.style === 'custom') {
    const text = String(p.text ?? '').toUpperCase().replace(/[^A-Z0-9А-ЯЁ -]/g, '').replace(/\s+/g, ' ').trim().slice(0, 9);
    return { style: 'custom', text: text || 'NITRO' };
  }
  const num = String(p.num ?? '').replace(/\D/g, '').slice(0, 4).padStart(4, '0');
  const ser = String(p.ser ?? '').toUpperCase().replace(LAT, '').slice(0, 2).padEnd(2, 'A');
  const reg = REGIONS.includes(p.reg) ? p.reg : '01';
  return { style: 'tj', num, ser, reg };
}
export function randomPlate() {
  const L = 'ABCEHKMOPTXY';
  const r = (n) => Math.floor(Math.random() * n);
  return { style: 'tj', num: String(1000 + r(9000)), ser: L[r(L.length)] + L[r(L.length)], reg: REGIONS[r(5)] };
}
export function cleanFlag(f) {
  return ['wave', 'emblem', 'none'].includes(f) ? f : 'wave';
}

// ---------- рисование флага Таджикистана ----------
// Полосы сверху вниз: красная, белая (шире), зелёная — 2:3:2. В центре — корона и дуга из семи звёзд.
function star(g, x, y, r) {
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.42 : r;
    g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  g.closePath();
  g.fill();
}
export function drawTajikFlag(g, x, y, w, h) {
  const r = (h * 2) / 7, wh = (h * 3) / 7;
  g.fillStyle = '#cc0000';
  g.fillRect(x, y, w, r);
  g.fillStyle = '#ffffff';
  g.fillRect(x, y + r, w, wh);
  g.fillStyle = '#006600';
  g.fillRect(x, y + r + wh, w, h - r - wh);
  // корона: основание и три купола
  const cx = x + w / 2, s = wh;
  const cw = s * 0.36, base = y + r + s * 0.78;
  g.fillStyle = GOLD;
  g.fillRect(cx - cw / 2, base - s * 0.07, cw, s * 0.07);
  for (const [dx, rad] of [[0, 0.11], [-0.12, 0.075], [0.12, 0.075]]) {
    g.beginPath();
    g.arc(cx + dx * s, base - s * 0.08, rad * s, Math.PI, 0);
    g.fill();
    g.beginPath();
    g.arc(cx + dx * s, base - s * 0.08 - rad * s - s * 0.025, s * 0.022, 0, Math.PI * 2);
    g.fill();
  }
  // семь звёзд дугой над короной
  const ay = base + s * 0.02, R = s * 0.5;
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.33;
    star(g, cx + Math.cos(a) * R, ay + Math.sin(a) * R, s * 0.062);
  }
}

// ---------- текстура номера ----------
export function drawPlate(canvas, plate) {
  const p = cleanPlate(plate);
  const g = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  g.clearRect(0, 0, W, H);
  g.fillStyle = '#f7f7f4';
  g.beginPath();
  g.roundRect(3, 3, W - 6, H - 6, 12);
  g.fill();
  g.lineWidth = 5;
  g.strokeStyle = '#111';
  g.stroke();
  g.fillStyle = '#111';
  g.textBaseline = 'middle';
  g.textAlign = 'center';
  if (p.style === 'custom') {
    g.font = `700 74px ${FONT}`;
    g.fillText(p.text, W / 2, H / 2 + 3, W - 40);
    return p;
  }
  // слева: флаг и TJ
  drawTajikFlag(g, 14, 14, 70, 40);
  g.strokeStyle = '#333';
  g.lineWidth = 1.5;
  g.strokeRect(14, 14, 70, 40);
  g.fillStyle = '#0a2a7a';
  g.font = `700 32px ${FONT}`;
  g.fillText('TJ', 49, 80);
  // цифры и серия
  g.fillStyle = '#111';
  g.font = `700 80px ${FONT}`;
  g.fillText(`${p.num} ${p.ser}`, 252, H / 2 + 4, 300);
  // код региона
  g.fillRect(410, 12, 3, H - 24);
  g.font = `700 64px ${FONT}`;
  g.fillText(p.reg, 462, H / 2 + 4);
  return p;
}

const plateGeo = new THREE.PlaneGeometry(PLATE_W, PLATE_H);
const plateBackGeo = new THREE.BoxGeometry(PLATE_W + 0.02, PLATE_H + 0.02, 0.012);
const plateBackMat = new THREE.MeshStandardMaterial({ color: 0x0b0b0b, roughness: 0.6, metalness: 0.4 });

// Один канвас и одна текстура на машину: передний и задний номер обновляются вместе
export function createPlates(plate) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 112;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const mat = new THREE.MeshStandardMaterial({
    map: tex, roughness: 0.38, metalness: 0.15, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });
  const make = () => {
    const g = new THREE.Group();
    const back = new THREE.Mesh(plateBackGeo, plateBackMat);
    back.position.z = -0.008;
    const face = new THREE.Mesh(plateGeo, mat);
    g.add(back, face);
    return g;
  };
  const api = {
    front: make(),
    rear: make(),
    set(p) {
      api.value = drawPlate(canvas, p);
      tex.needsUpdate = true;
    },
  };
  api.set(plate);
  return api;
}

// ---------- 3D-флаг ----------
let flagTex = null;
function getFlagTex() {
  if (flagTex) return flagTex;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  drawTajikFlag(c.getContext('2d'), 0, 0, 512, 256);
  flagTex = new THREE.CanvasTexture(c);
  flagTex.colorSpace = THREE.SRGBColorSpace;
  flagTex.anisotropy = 4;
  flagTex.userData.shared = true; // одна текстура на все машины — не удалять вместе с машиной
  return flagTex;
}

// Полотно в плоскости XY: x от 0 (у древка) до FLAG_W, верх на y = 0.
const clothGeo = new THREE.PlaneGeometry(FLAG_W, FLAG_H, 20, 6).translate(FLAG_W / 2, -FLAG_H / 2, 0);
const poleGeo = new THREE.CylinderGeometry(0.011, 0.013, POLE_H, 8).translate(0, POLE_H / 2, 0);
const tipGeo = new THREE.SphereGeometry(0.022, 10, 8);
const baseGeo = new THREE.CylinderGeometry(0.035, 0.045, 0.04, 12);
const poleMat = new THREE.MeshStandardMaterial({ color: 0xc9ced6, metalness: 1, roughness: 0.22 });
const tipMat = new THREE.MeshStandardMaterial({ color: 0xf8c300, metalness: 1, roughness: 0.25 });
const emblemGeo = new THREE.PlaneGeometry(0.3, 0.15);
const emblemRimGeo = new THREE.BoxGeometry(0.32, 0.17, 0.014);
export const PLATE_SHARED = [plateGeo, plateBackGeo, plateBackMat, clothGeo, poleGeo, tipGeo, baseGeo, poleMat, tipMat, emblemGeo, emblemRimGeo];

// Развевающийся флаг. Волна считается в вершинном шейдере — геометрия не пересчитывается на CPU.
function createWavingFlag(lowQuality) {
  const u = { uTime: { value: 0 }, uAmp: { value: 0.02 }, uStretch: { value: 0 }, uFreq: { value: 4 } };
  const mat = new THREE.MeshStandardMaterial({ map: getFlagTex(), side: THREE.DoubleSide, roughness: 0.62, metalness: 0 });
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uTime, uAmp, uStretch, uFreq;')
      // нормаль по производной волны, чтобы складки ловили свет
      .replace(
        '#include <beginnormal_vertex>',
        `float fk = position.x / ${FLAG_W.toFixed(3)};
         float ph = position.x * 13.0 - uTime * uFreq + position.y * 3.0;
         float dz = cos(ph) * 13.0 * uAmp * fk + sin(ph) * uAmp / ${FLAG_W.toFixed(3)};
         vec3 objectNormal = normalize(vec3(-dz, 0.0, 1.0));
         #ifdef USE_TANGENT
           vec3 objectTangent = vec3(tangent.xyz);
         #endif`
      )
      .replace(
        '#include <begin_vertex>',
        `vec3 transformed = position;
         transformed.z += sin(ph) * uAmp * fk;
         // без ветра полотно провисает вниз, на скорости вытягивается назад
         float hang = 1.0 - uStretch;
         transformed.y -= position.x * hang * 0.85;
         transformed.x *= mix(0.55, 1.0, uStretch);`
      );
  };
  const group = new THREE.Group();
  const pole = new THREE.Mesh(poleGeo, poleMat);
  const tip = new THREE.Mesh(tipGeo, tipMat);
  tip.position.y = POLE_H + 0.015;
  const base = new THREE.Mesh(baseGeo, poleMat);
  const cloth = new THREE.Mesh(clothGeo, mat);
  cloth.position.set(0.012, POLE_H - 0.01, 0);
  cloth.rotation.y = Math.PI / 2; // +X полотна смотрит назад (−Z машины)
  cloth.castShadow = !lowQuality;
  pole.castShadow = true;
  group.add(base, pole, tip, cloth);
  let stretch = 0;
  return {
    object: group,
    update(dt, speed) {
      const v = Math.abs(speed);
      stretch += (Math.min(1, v / 18) - stretch) * Math.min(1, dt * 2.5);
      u.uStretch.value = stretch;
      u.uAmp.value = 0.012 + stretch * 0.045;
      u.uFreq.value = 3 + v * 0.32;
      u.uTime.value += dt;
    },
    dispose() {
      mat.dispose();
    },
  };
}

// Объёмная эмблема: металлическая рамка + флаг под лаком
function createEmblem() {
  const group = new THREE.Group();
  const rim = new THREE.Mesh(emblemRimGeo, poleMat);
  rim.position.z = -0.004;
  const face = new THREE.Mesh(
    emblemGeo,
    new THREE.MeshPhysicalMaterial({
      map: getFlagTex(), roughness: 0.25, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.05,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    })
  );
  face.position.z = 0.0045;
  group.add(rim, face);
  return { object: group, update() {}, dispose() { face.material.dispose(); } };
}

// Ставит номера и флаг на машину. mounts — точки крепления в координатах кузова:
// plateF/plateR: {pos, rotX}; flagWave: позиция основания флагштока; emblem: {pos, normal}.
export function attachLook(car, look, mounts) {
  const plates = createPlates(look.plate);
  const put = (obj, m, back) => {
    obj.position.copy(m.pos);
    obj.rotation.set(m.rotX || 0, back ? Math.PI : 0, 0);
    car.body.add(obj);
  };
  if (mounts.plateF) put(plates.front, mounts.plateF, false);
  if (mounts.plateR) put(plates.rear, mounts.plateR, true);
  car.plates = plates;
  car.setPlate = (p) => plates.set(p);

  const kind = cleanFlag(look.flag);
  let flag = null;
  if (kind === 'wave' && mounts.flagWave) {
    flag = createWavingFlag(look.lowQuality);
    flag.object.position.copy(mounts.flagWave);
  } else if (kind === 'emblem' && mounts.emblem) {
    flag = createEmblem();
    const { pos, normal } = mounts.emblem;
    flag.object.position.copy(pos);
    flag.object.lookAt(pos.clone().add(normal));
  }
  if (flag) car.body.add(flag.object); // привязан к кузову: кренится и клюёт вместе с машиной
  car.flag = flag;
  return car;
}

// Точки крепления для любой загруженной модели (GLB) по её габаритам — если у модели нет своих
export function mountsFromBox(box) {
  const c = box.getCenter(new THREE.Vector3());
  const hgt = box.max.y - box.min.y;
  return {
    plateF: { pos: new THREE.Vector3(c.x, box.min.y + hgt * 0.28, box.max.z + 0.02) },
    plateR: { pos: new THREE.Vector3(c.x, box.min.y + hgt * 0.32, box.min.z - 0.02) },
    flagWave: new THREE.Vector3(box.min.x + 0.3, box.max.y - 0.02, box.min.z + 0.45),
    emblem: { pos: new THREE.Vector3(c.x, box.min.y + hgt * 0.55, box.min.z - 0.02), normal: new THREE.Vector3(0, 0, -1) },
  };
}
