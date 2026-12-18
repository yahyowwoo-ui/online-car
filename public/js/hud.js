// Интерфейс поверх игры: скорость, круги, позиции, мини-карта, сообщения (стиль — ночной неон)
const $ = (id) => document.getElementById(id);

export function fmtTime(ms) {
  if (!Number.isFinite(ms) || ms < 0) return '—';
  const m = Math.floor(ms / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const r = Math.floor(ms % 1000);
  return `${m}:${String(s).padStart(2, '0')}.${String(r).padStart(3, '0')}`;
}

const CYAN = '#00e5ff', PINK = '#ff2bd6', YELLOW = '#fcee0a', RED = '#ff2a4d';

export class Hud {
  constructor() {
    this.el = {
      hud: $('hud'), posNum: $('posNum'), posOf: $('posOf'), lapNum: $('lapNum'), lapTotal: $('lapTotal'),
      timer: $('timer'), best: $('best'), board: $('board'), speed: $('speed'), gear: $('gear'),
      nitroFill: $('nitroFill'), nitroBar: $('nitroBar'), nlabel: $('nlabel'), center: $('center'), msg: $('msg'),
      raceInfo: $('raceInfo'), help: $('help'), nitroBtn: document.querySelector('#touch .n'),
    };
    this.map = $('minimap');
    this.mctx = this.map.getContext('2d');
    this.gauge = $('gauge');
    this.gctx = this.gauge.getContext('2d');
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
    for (const cv of [this.gauge, this.map]) {
      const r = cv.getBoundingClientRect();
      if (!r.width) continue;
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
    g.strokeStyle = 'rgba(0,229,255,0.16)';
    g.lineWidth = 12 * k;
    path();
    g.stroke();
    g.shadowColor = CYAN;
    g.shadowBlur = 8 * k;
    g.strokeStyle = 'rgba(150,245,255,0.95)';
    g.lineWidth = 3 * k;
    path();
    g.stroke();
    g.shadowBlur = 0;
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

  drawMap(cars) {
    const now = performance.now();
    if (now - this.lastMap < 33) return; // 30 раз в секунду достаточно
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
        g.moveTo(0, -9 * k);
        g.lineTo(6 * k, 6 * k);
        g.lineTo(0, 3 * k);
        g.lineTo(-6 * k, 6 * k);
        g.closePath();
        g.fillStyle = YELLOW;
        g.shadowColor = YELLOW;
        g.shadowBlur = 8 * k;
        g.fill();
        g.shadowBlur = 0;
        g.lineWidth = 1.5 * k;
        g.strokeStyle = '#000';
        g.stroke();
        g.restore();
      } else {
        g.beginPath();
        g.arc(x, z, 4.5 * k, 0, Math.PI * 2);
        g.fillStyle = c.color;
        g.fill();
        g.lineWidth = 1.5 * k;
        g.strokeStyle = '#fff';
        g.stroke();
      }
    }
    // ники над точками: свой — жёлтым, остальные — цветом машины
    g.font = `700 ${Math.round(10 * k)}px system-ui, sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'bottom';
    g.lineJoin = 'round';
    for (const c of cars) {
      if (!c.name) continue;
      const t = c.name.length > 11 ? c.name.slice(0, 10) + '…' : c.name;
      // карта круглая: подпись сдвигаем внутрь круга, чтобы номер места и ник не обрезались
      const W = this.map.width, H = this.map.height, half = g.measureText(t).width / 2 + 3 * k;
      let z = this.tz(c.z) - (c.me ? 10 : 6.5) * k;
      z = Math.max(18 * k, Math.min(H - 6 * k, z));
      const dy = Math.abs(z - H / 2), r = Math.sqrt(Math.max(0, (H / 2) ** 2 - dy * dy)) * 0.92;
      const x = Math.max(W / 2 - r + half, Math.min(W / 2 + r - half, this.tx(c.x)));
      g.lineWidth = 3 * k;
      g.strokeStyle = 'rgba(0,0,0,.85)';
      g.strokeText(t, x, z);
      g.fillStyle = c.me ? YELLOW : c.color;
      g.fillText(t, x, z);
    }
  }

  // Сегментный прибор: внешняя дуга — скорость, внутренняя — обороты с красной зоной
  drawGauge(speedRatio, rpm, boosting) {
    const now = performance.now();
    if (now - this.lastGauge < 33) return;
    this.lastGauge = now;
    const cv = this.gauge, g = this.gctx;
    const S = cv.width, k = S / 300;
    const cx = S / 2, cy = S / 2, R = 122 * k, a0 = Math.PI * 0.75, sweep = Math.PI * 1.5;
    g.clearRect(0, 0, S, S);
    const seg = (n, radius, width, lit, colorAt, gap) => {
      g.lineWidth = width;
      for (let i = 0; i < n; i++) {
        const s0 = a0 + (sweep * i) / n + gap, s1 = a0 + (sweep * (i + 1)) / n - gap;
        const on = i < lit;
        g.strokeStyle = on ? colorAt(i / n) : 'rgba(255,255,255,0.08)';
        g.shadowBlur = on ? 10 * k : 0;
        g.shadowColor = g.strokeStyle;
        g.beginPath();
        g.arc(cx, cy, radius, s0, s1);
        g.stroke();
      }
      g.shadowBlur = 0;
    };
    const sp = Math.min(1, Math.max(0, speedRatio));
    seg(40, R, 14 * k, Math.round(sp * 40), (t) => (boosting ? (t > 0.7 ? '#ffffff' : CYAN) : t > 0.82 ? PINK : t > 0.55 ? YELLOW : CYAN), 0.012);
    const r = Math.min(1, Math.max(0, rpm));
    seg(24, R - 19 * k, 5 * k, Math.round(r * 24), (t) => (t >= 0.85 ? RED : 'rgba(255,255,255,0.85)'), 0.02);
    // красная зона оборотов видна всегда
    g.lineWidth = 2 * k;
    g.strokeStyle = 'rgba(255,42,77,0.75)';
    g.beginPath();
    g.arc(cx, cy, R - 27 * k, a0 + sweep * 0.85, a0 + sweep);
    g.stroke();
  }

  setStartLights(n, go) {
    const el = (this.lights ??= $('lights'));
    el.classList.toggle('hidden', n < 0);
    el.classList.toggle('go', !!go);
    [...el.children].forEach((c, i) => c.classList.toggle('on', !go && i < n));
  }

  setDrift(points) {
    const el = (this.driftEl ??= $('drift'));
    el.classList.toggle('hidden', points < 1);
    if (points >= 1) (this.driftPts ??= $('driftPts')).textContent = `+${Math.round(points)}`;
  }

  setDraft(on) {
    (this.draftEl ??= $('draft')).classList.toggle('hidden', !on);
  }

  setSpeed(kmh, gear, nitro, boosting, locked) {
    const L = this.last, e = this.el;
    const sp = Math.round(kmh);
    if (L.sp !== sp) e.speed.textContent = L.sp = sp;
    if (L.gear !== gear) e.gear.textContent = L.gear = gear;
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
      e.nlabel.textContent = locked ? 'N₂O · ЗАРЯДКА' : 'N₂O';
      if (e.nitroBtn) e.nitroBtn.classList.toggle('lock', !!locked);
      L.lock = !!locked;
    }
  }

  setRace(visible, pos, total, lap, laps, timeMs, bestMs) {
    this.el.raceInfo.classList.toggle('hidden', !visible);
    if (!visible) return;
    this.el.posNum.textContent = pos;
    this.el.posOf.textContent = `/${total}`;
    this.el.lapNum.textContent = lap;
    this.el.lapTotal.textContent = laps;
    this.el.timer.textContent = fmtTime(timeMs);
    this.el.best.textContent = `ЛУЧШИЙ ${Number.isFinite(bestMs) ? fmtTime(bestMs) : '—'}`;
  }

  setBoard(full) {
    // много игроков: на телефоне — первые 3 места и вы, на ПК — первые 7 и вы (номера мест настоящие)
    const max = innerHeight < 500 ? 4 : 8;
    let list = full.map((p, i) => ({ ...p, pos: i + 1 }));
    if (list.length > max) {
      const me = list.find((p) => p.me);
      list = list.slice(0, max - 1);
      if (me && !list.includes(me)) list.push(me);
      else if (list.length < max) list.push(full.length > max ? { ...full[max - 1], pos: max } : list[0]);
    }
    const key = list.map((p) => `${p.pos}|${p.name}|${p.color}|${p.me ? 1 : 0}|${p.place || 0}`).join(';');
    if (key === this.boardKey) return; // DOM не трогаем, если ничего не поменялось
    this.boardKey = key;
    this.el.board.classList.toggle('hidden', list.length === 0);
    this.el.board.replaceChildren(
      ...list.map((p, i) => {
        const li = document.createElement('li');
        if (p.me) li.className = 'me';
        const n = document.createElement('span');
        n.className = 'n';
        n.textContent = p.pos;
        const dot = document.createElement('span');
        dot.className = 'dot';
        dot.style.background = p.color;
        const name = document.createElement('span');
        name.className = 'name';
        name.textContent = p.name;
        li.append(n, dot, name);
        if (p.place) {
          const f = document.createElement('span');
          f.className = 'flag';
          f.textContent = 'FIN';
          li.append(f);
        }
        return li;
      })
    );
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

  // подсказка управления: видна первые 12 секунд, потом плавно уходит
  helpHint() {
    const h = this.el.help;
    h.classList.remove('fade');
    clearTimeout(this.helpTimer);
    this.helpTimer = setTimeout(() => h.classList.add('fade'), 12000);
  }
}
