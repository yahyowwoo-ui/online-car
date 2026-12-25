// Живые приборы в салоне: щиток водителя (скорость, обороты, передача, поворотники) и экран с картой.
// Числа приходят из физики. Рисуем на двух маленьких холстах и только пока салон виден.
import * as THREE from 'three';
import { tr } from './lang.js';

const W = 512, H = 176, FROM = Math.PI * 0.78, TO = Math.PI * 2.22; // дуга шкалы
const ang = (k) => FROM + (TO - FROM) * Math.min(1, Math.max(0, k));
const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });

// неподвижная часть: кольца, деления и цифры — рисуется один раз
function face(max, red, top) {
  const c = canvas(W, H), g = c.getContext('2d');
  g.fillStyle = '#07090c';
  g.fillRect(0, 0, W, H);
  const dial = (x, n, label, hot, unit) => {
    const y = 96, r = 74;
    g.lineWidth = 3;
    g.strokeStyle = '#39424d';
    g.beginPath(), g.arc(x, y, r, FROM, TO), g.stroke();
    if (hot < 1) (g.lineWidth = 7), (g.strokeStyle = '#d8322f'), g.beginPath(), g.arc(x, y, r - 3, ang(hot), TO), g.stroke();
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    for (let k = 0; k <= n * 2; k++) {
      const a = ang(k / (n * 2)), big = k % 2 === 0, q = big ? 12 : 6;
      g.lineWidth = big ? 3 : 1.5;
      g.strokeStyle = k / (n * 2) >= hot ? '#ff6a60' : '#e9eef4';
      g.beginPath(), g.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r), g.lineTo(x + Math.cos(a) * (r - q), y + Math.sin(a) * (r - q)), g.stroke();
      if (big) (g.fillStyle = '#e9eef4'), (g.font = '700 14px sans-serif'), g.fillText(label(k / 2), x + Math.cos(a) * (r - 24), y + Math.sin(a) * (r - 24));
    }
    g.fillStyle = '#8d99a7';
    g.font = '600 12px sans-serif';
    g.fillText(unit, x, y + 44);
  };
  dial(100, top, (k) => k, red / (top * 1000), '×1000');
  dial(W - 100, max / 40, (k) => k * 40, 1, tr('км/ч'));
  return c;
}
function needle(g, x, k, color) {
  const a = ang(k), y = 96;
  g.strokeStyle = color;
  g.lineWidth = 4;
  g.lineCap = 'round';
  g.beginPath(), g.moveTo(x - Math.cos(a) * 12, y - Math.sin(a) * 12), g.lineTo(x + Math.cos(a) * 62, y + Math.sin(a) * 62), g.stroke();
  g.fillStyle = '#1b2027';
  g.beginPath(), g.arc(x, y, 10, 0, 7), g.fill();
}
function arrow(g, x, dir, on) {
  g.fillStyle = on ? '#35e07a' : '#1a2420';
  g.beginPath(), g.moveTo(x + dir * 17, 24), g.lineTo(x, 9), g.lineTo(x, 18), g.lineTo(x - dir * 13, 18), g.lineTo(x - dir * 13, 30), g.lineTo(x, 30), g.lineTo(x, 39), g.closePath(), g.fill();
}

export class Cabin {
  // M — подробная модель: gauge и media = [x, y, z, ширина, высота, наклон]; у старых файлов место считаем от руля
  constructor(M, red) {
    const [sx, sy, sz] = M.steer, zf = sz + 0.43, yb = sy + 0.08;
    this.red = red;
    this.top = Math.ceil(red / 1000) + 1;
    this.max = 320;
    this.bg = face(this.max, red, this.top);
    this.group = new THREE.Group();
    this.t = 0;
    const make = (w, h, [x, y, z, a, b, tilt]) => {
      const cv = canvas(w, h), tex = new THREE.CanvasTexture(cv);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(a, b), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, fog: false }));
      m.position.set(x, y, z);
      m.rotation.set(-tilt, Math.PI, 0, 'YXZ');
      this.group.add(m);
      return { g: cv.getContext('2d'), tex, m, w, h };
    };
    this.dash = make(W, H, M.gauge || [sx, yb - 0.005, zf - 0.234, 0.236, 0.081, 0]);
    this.media = make(320, 184, M.media || [0, yb - 0.026, zf - 0.216, 0.2, 0.115, 0.25]);
  }
  // d: { kmh, rpm (доля красной зоны), gear, turn: [лево, право], lights, brake, hp, night, clock, place, map }
  update(dt, d, near) {
    this.t += dt;
    if (this.t < (near ? 0.05 : 0.5)) return; // из салона — 20 раз в секунду, снаружи — дважды
    this.t = 0;
    const g = this.dash.g;
    g.drawImage(this.bg, 0, 0);
    needle(g, 100, (d.rpm * this.red) / (this.top * 1000), '#ff4b3e');
    needle(g, W - 100, d.kmh / this.max, '#ff4b3e');
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#ffffff';
    g.font = '800 54px sans-serif';
    g.fillText(String(Math.round(d.kmh)), W / 2, 88);
    g.font = '800 30px sans-serif';
    g.fillStyle = '#f2b93b';
    g.fillText(String(d.gear), W / 2, 136);
    arrow(g, W / 2 - 42, -1, d.turn[0]);
    arrow(g, W / 2 + 42, 1, d.turn[1]);
    // дальний свет, ручник или тормоз, поломка — горит только то, что включено на самом деле
    for (const [x, c, on, t] of [[W / 2 - 34, '#4aa3ff', d.lights, '≡D'], [W / 2, '#ff4b3e', d.brake, '(!)'], [W / 2 + 34, '#ffb020', d.hp < 45, '⚠']]) if (on) (g.fillStyle = c), (g.font = '700 16px sans-serif'), g.fillText(t, x, 164);
    this.dash.tex.needsUpdate = true;
    const q = this.media, m = q.g;
    m.fillStyle = '#0b0f14';
    m.fillRect(0, 0, q.w, q.h);
    if (d.map?.width) {
      m.save();
      m.beginPath(), m.rect(136, 0, 184, 184), m.clip();
      m.drawImage(d.map, 136, 0, 184, 184);
      m.restore();
    }
    m.textAlign = 'left';
    m.textBaseline = 'alphabetic';
    m.fillStyle = '#ffffff';
    m.font = '800 42px sans-serif';
    m.fillText(d.clock, 12, 56);
    m.fillStyle = '#9fb0c2';
    m.font = '600 17px sans-serif';
    // название места переносим по словам, чтобы не залезало на карту
    let line = '', y = 88;
    for (const w of String(d.place || '').split(' ')) {
      if (line && m.measureText(line + ' ' + w).width > 118) (m.fillText(line, 12, y), (y += 21), (line = w));
      else line = line ? line + ' ' + w : w;
    }
    m.fillText(line, 12, y, 118);
    q.tex.needsUpdate = true;
    // ночью подсветка слабее: не слепит и не закрывает дорогу
    const k = 1 - 0.45 * d.night;
    this.dash.m.material.color.setScalar(k);
    this.media.m.material.color.setScalar(k * 0.9);
  }
  dispose() {
    for (const q of [this.dash, this.media]) q.tex.dispose(), q.m.material.dispose(), q.m.geometry.dispose();
  }
}
