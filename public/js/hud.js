import { tr } from './lang.js';
// Интерфейс поверх игры: скорость, круги, позиции, мини-карта, сообщения 
const $ = (id) => document.getElementById(id);

export function fmtTime(ms) {
  if (!Number.isFinite(ms) || ms < 0) return '—';
  const m = Math.floor(ms / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const r = Math.floor(ms % 1000);
  return `${m}:${String(s).padStart(2, '0')}.${String(r).padStart(3, '0')}`;
}

const YELLOW = '#ffc61a', NAVY = '#14161a', FONT = '"NR", "Arial Black", sans-serif';

export class Hud {
  constructor() {
    this.el = {
      hud: $('hud'), posNum: $('posNum'), posOf: $('posOf'), lapNum: $('lapNum'), lapTotal: $('lapTotal'),
      timer: $('timer'), speed: $('speed'),
      nitroFill: $('nitroFill'), nitroBar: $('nitroBar'), center: $('center'), msg: $('msg'),
      raceInfo: $('raceInfo'), help: $('help'), nitroBtn: document.querySelector('#touch .n'),
    };
    this.map = $('minimap');
    this.mctx = this.map.getContext('2d');
    this.centerTimer = 0;
    this.msgTimer = 0;
    this.lastGauge = 0;
    this.lastMap = 0;
    this.last = {};
  }

  show(v) {
    this.el.hud.classList.toggle('hidden', !v);
    if (v) this.resize();
  }

  // Холсты в реальных пикселях экрана (чётко на телефонах и 4K)
  resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    let changed = false;
    for (const cv of [this.map]) {
      const r = cv.getBoundingClientRect();
      if (!r.width) continue;
      if (cv === this.map) this.mapCss = r.width;
      const w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
        changed = true;
      }
    }
    if (changed && this.track) this.initMap(this.track);
    this.lastGauge = this.lastMap = 0;
  }

  initMap(track) {
    this.track = track;
    if (track.free) return; // у открытого мира своя карта (free.js)
    const { minX, maxX, minZ, maxZ } = track.bounds;
    const W = this.map.width, pad = W * 0.09;
    const scale = (W - pad * 2) / Math.max(maxX - minX, maxZ - minZ);
    const ox = (W - (maxX - minX) * scale) / 2, oz = (W - (maxZ - minZ) * scale) / 2;
    this.mscale = W / 220;
    this.tx = (x) => ox + (x - minX) * scale;
    this.tz = (z) => oz + (z - minZ) * scale;
    const bg = document.createElement('canvas');
    bg.width = bg.height = W;
    const g = bg.getContext('2d');
    g.lineJoin = 'round';
    const path = () => {
      g.beginPath();
      track.pts.forEach((p, i) => (i ? g.lineTo(this.tx(p.x), this.tz(p.z)) : g.moveTo(this.tx(p.x), this.tz(p.z))));
      g.closePath();
    };
    const k = this.mscale;
    g.strokeStyle = NAVY;
    g.lineWidth = 15 * k;
    path();
    g.stroke();
    g.strokeStyle = '#ffffff';
    g.lineWidth = 7 * k;
    path();
    g.stroke();
    // старт: клетчатый флажок
    const p0 = track.pts[0];
    const sx = this.tx(p0.x), sz = this.tz(p0.z), c = 3 * k;
    for (let a = 0; a < 2; a++)
      for (let b = 0; b < 2; b++) {
        g.fillStyle = (a + b) % 2 ? '#111' : '#fff';
        g.fillRect(sx - c + a * c, sz - c + b * c, c, c);
      }
    this.mapBg = bg;
    this.lastMap = 0;
  }

  // ник с обводкой рисуем один раз и дальше копируем готовую картинку
  label(t, fs, me) {
    const key = `${t}|${fs}|${me ? 1 : 0}`;
    let l = (this.labels ??= new Map()).get(key);
    if (l) return l;
    if (this.labels.size > 80) this.labels.clear();
    const c = document.createElement('canvas'), g = c.getContext('2d'), font = `800 ${fs}px ${FONT}`;
    g.font = font;
    const w = g.measureText(t).width + fs * 0.4;
    c.width = Math.ceil(w + 4);
    c.height = Math.ceil(fs * 1.6);
    g.font = font;
    g.textAlign = 'center';
    g.textBaseline = 'bottom';
    g.lineJoin = 'round';
    g.lineWidth = fs * 0.32;
    g.strokeStyle = NAVY;
    g.strokeText(t, c.width / 2, c.height - fs * 0.25);
    g.fillStyle = me ? YELLOW : '#ffffff';
    g.fillText(t, c.width / 2, c.height - fs * 0.25);
    this.labels.set(key, (l = { c, w }));
    return l;
  }

  freeMap(draw) {
    const now = performance.now();
    if (now - this.lastMap < 50) return;
    this.lastMap = now;
    draw();
  }
  drawMap(cars) {
    const now = performance.now();
    if (now - this.lastMap < 66) return; // 15 раз в секунду достаточно
    this.lastMap = now;
    const g = this.mctx, k = this.mscale;
    g.clearRect(0, 0, this.map.width, this.map.height);
    g.drawImage(this.mapBg, 0, 0);
    for (const c of cars) {
      const x = this.tx(c.x), z = this.tz(c.z);
      if (c.me) {
        // стрелка по направлению движения (на карте +z вниз)
        g.save();
        g.translate(x, z);
        g.rotate(Math.PI - c.yaw);
        g.beginPath();
        g.moveTo(0, -14 * k);
        g.lineTo(10 * k, 10 * k);
        g.lineTo(0, 5 * k);
        g.lineTo(-10 * k, 10 * k);
        g.closePath();
        g.fillStyle = YELLOW;
        g.fill();
        g.lineWidth = 3 * k;
        g.lineJoin = 'round';
        g.strokeStyle = NAVY;
        g.stroke();
        g.restore();
      } else {
        g.beginPath();
        g.arc(x, z, 7 * k, 0, Math.PI * 2);
        g.fillStyle = c.color;
        g.fill();
        g.lineWidth = 2.5 * k;
        g.strokeStyle = NAVY;
        g.stroke();
      }
    }
    // ники над точками: свой — жёлтым, остальные — цветом машины
    // 12 px на любом экране, иначе на телефоне не прочитать
    const fs = Math.round((12 * this.map.width) / (this.mapCss || 220)); // ширину не спрашиваем у страницы: это заставляет её пересчитываться
    g.font = `800 ${fs}px ${FONT}`;
    g.textAlign = 'center';
    g.textBaseline = 'bottom';
    g.lineJoin = 'round';
    const boxes = []; // подписи не налезают друг на друга: место уже занято — остаётся только точка
    for (const c of [...cars].sort((a, b) => (b.me ? 1 : 0) - (a.me ? 1 : 0))) {
      if (!c.name) continue;
      const t = c.name.length > 11 ? c.name.slice(0, 10) + '…' : c.name;
      // карта круглая: подпись сдвигаем внутрь круга, чтобы номер места и ник не обрезались
      const W = this.map.width, H = this.map.height, lab = this.label(t, fs, c.me), half = lab.w / 2;
      let z = this.tz(c.z) - (c.me ? 14 : 9) * k;
      const lim = Math.sqrt(Math.max(0, (H * 0.46) ** 2 - half * half)); // на этой высоте подпись ещё целиком в круге
      z = Math.max(H / 2 - lim + fs, Math.min(H / 2 + lim, z));
      const dy = Math.max(Math.abs(z - H / 2), Math.abs(z - fs - H / 2)), r = Math.sqrt(Math.max(0, (H / 2) ** 2 - dy * dy)) * 0.92;
      const x = Math.max(W / 2 - r + half, Math.min(W / 2 + r - half, this.tx(c.x)));
      const hit = (zz) => boxes.some((b) => Math.abs(b.x - x) < b.half + half && Math.abs(b.z - zz) < fs * 1.05);
      if (hit(z)) {
        z = Math.min(H / 2 + lim, this.tz(c.z) + 9 * k + fs);
        if (hit(z)) continue;
      }
      boxes.push({ x, z, half });
      g.drawImage(lab.c, Math.round(x - lab.c.width / 2), Math.round(z - lab.c.height + fs * 0.25));
    }
  }

  setStartLights(n, go) {
    const el = (this.lights ??= $('lights'));
    el.classList.toggle('hidden', n < 0);
    el.classList.toggle('go', !!go);
    [...el.children].forEach((c, i) => c.classList.toggle('on', !go && i < n));
  }

  setDrift(points, ready) {
    const el = (this.driftEl ??= $('drift'));
    el.classList.toggle('hidden', points < 1);
    el.classList.toggle('ready', !!ready);
    if (points >= 1) (this.driftPts ??= $('driftPts')).textContent = `+${Math.round(points)}`;
  }

  setSpeed(kmh, nitro, boosting, locked) {
    const L = this.last, e = this.el;
    const sp = Math.round(kmh);
    if (L.sp !== sp) e.speed.textContent = L.sp = sp;
    const n = Math.round(nitro * 100);
    if (L.n !== n) {
      e.nitroFill.style.width = `${n}%`;
      if (e.nitroBtn) e.nitroBtn.style.setProperty('--n', String(n / 100));
      L.n = n;
    }
    if (L.boost !== boosting) {
      e.nitroBar.classList.toggle('on', boosting);
      L.boost = boosting;
    }
    if (L.lock !== !!locked) {
      e.nitroBar.classList.toggle('lock', !!locked);
      if (e.nitroBtn) e.nitroBtn.classList.toggle('lock', !!locked);
      L.lock = !!locked;
    }
  }

  // тахометр: 14 делений, последние три — красная зона
  setEngine(k, gear, warn) {
    const L = this.last, n = Math.round(k * 14);
    const bar = (this.tach ??= $('tach')), g = (this.gearEl ??= $('gear'));
    if (L.tach !== n) {
      L.tach = n;
      [...bar.children].forEach((c, i) => c.classList.toggle('on', i < n));
    }
    if (L.warn !== !!warn) bar.classList.toggle('shift', (L.warn = !!warn)); // ручная коробка: пора вверх
    if (L.gear !== gear) g.textContent = L.gear = gear;
  }

  // турбина: −1 — её нет
  setTurbo(k) {
    const e = (this.turboEl ??= $('turbo')), n = Math.round(k * 20);
    if (this.last.turbo === n) return;
    this.last.turbo = n;
    e.classList.toggle('hidden', k < 0);
    e.firstElementChild.style.width = `${Math.max(0, n) * 5}%`;
  }

  setPing(ms) {
    const e = (this.pingEl ??= $('ping'));
    e.hidden = !ms;
    e.textContent = tr`${Math.round(ms)} мс`;
    e.dataset.q = ms <= 60 ? 0 : ms <= 120 ? 1 : ms <= 200 ? 2 : 3; // зелёный, жёлтый, оранжевый, красный
  }

  setRace(visible, pos, total, lap, laps, timeMs) {
    this.el.raceInfo.classList.toggle('hidden', !visible);
    if (!visible) return;
    const key = `${pos}/${total}/${lap}/${laps}`;
    if (this.last.race !== key) {
      this.last.race = key;
      this.el.posNum.textContent = pos;
      this.el.posOf.textContent = `/${total}`;
      this.el.lapNum.textContent = lap;
      this.el.lapTotal.textContent = laps;
    }
    this.el.timer.textContent = fmtTime(timeMs);
  }

  center(text, ms = 0, cls = '') {
    const el = this.el.center;
    const was = el.textContent;
    el.textContent = text;
    el.className = cls;
    el.classList.toggle('hidden', !text);
    if (text && text !== was) {
      // перезапуск анимации появления
      el.style.animation = 'none';
      void el.offsetWidth;
      el.style.animation = '';
    }
    clearTimeout(this.centerTimer);
    if (text && ms) this.centerTimer = setTimeout(() => el.classList.add('hidden'), ms);
  }

  message(text, ms = 3500) {
    const el = this.el.msg;
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(this.msgTimer);
    this.msgTimer = setTimeout(() => el.classList.remove('show'), ms);
  }

  // подсказка управления: только в первой гонке на этом устройстве
  helpHint() {
    const first = !localStorage.getItem('nr_hint');
    document.body.classList.toggle('hints', first);
    this.el.help.classList.toggle('hidden', !first);
    clearTimeout(this.helpTimer);
    this.helpTimer = setTimeout(() => this.el.help.classList.add('hidden'), 15000);
  }
  hintsDone() {
    localStorage.setItem('nr_hint', '1');
    this.helpHint();
  }
}
