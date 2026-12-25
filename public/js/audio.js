// Звук машины: синтез на Web Audio (без файлов и без микрофона).
// Мотор строится из частоты вспышек в цилиндрах, плюс выхлоп, турбина, шины, ветер, дорога и удары.
const VOL = 0.55;

export class EngineAudio {
  constructor() {
    this.ctx = null;
    this.muted = localStorage.getItem('nr_mute') === '1';
    this.lastGear = 1;
    this.lastThrottle = 0;
    this.popCd = 0;
    this.lastT = 0;
  }

  start() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = (this.ctx = new AC());

    // общий выход: компрессор держит громкость ровной, лёгкая реверберация добавляет «улицу»
    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : VOL;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 12;
    comp.ratio.value = 4;
    comp.attack.value = 0.005;
    comp.release.value = 0.2;
    // фильтр «замедления времени»: звук становится глухим
    this.slowLp = ctx.createBiquadFilter();
    this.slowLp.type = 'lowpass';
    this.slowLp.frequency.value = 20000;
    this.master.connect(this.slowLp).connect(comp).connect(ctx.destination);
    this.bus = ctx.createGain();
    this.bus.connect(this.master);
    this.verb = ctx.createConvolver();
    this.verb.buffer = this.impulse(1.4, 2.6);
    this.verbSend = ctx.createGain();
    this.verbSend.gain.value = 0.18;
    this.verbSend.connect(this.verb).connect(this.master);

    // белый и «розоватый» шум
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.noiseBuf = buf;
    const brown = ctx.createBuffer(1, len, ctx.sampleRate);
    const b = brown.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
      b[i] = last * 3.5;
    }
    this.brownBuf = brown;

    // ---------- мотор ----------
    const eng = (this.eng = {});
    eng.out = ctx.createGain();
    eng.out.gain.value = 0;
    eng.out.connect(this.bus);
    eng.out.connect(this.verbSend);
    eng.lp = ctx.createBiquadFilter();
    eng.lp.type = 'lowpass';
    eng.lp.Q.value = 0.9;
    eng.lp.frequency.value = 600;
    // сатурация: под нагрузкой звук «рычит»
    eng.drive = ctx.createWaveShaper();
    eng.drive.curve = this.satCurve(2.2);
    eng.drive.oversample = '2x';
    // неравномерность вспышек: амплитуда «пульсирует» на половине частоты
    eng.am = ctx.createGain();
    eng.am.gain.value = 0.75;
    eng.mix = ctx.createGain();
    eng.mix.gain.value = 0.5;
    eng.mix.connect(eng.drive).connect(eng.am).connect(eng.lp).connect(eng.out);

    eng.o1 = ctx.createOscillator();
    eng.o1.type = 'sawtooth';
    eng.o2 = ctx.createOscillator();
    eng.o2.type = 'sawtooth';
    eng.o2.detune.value = 9;
    eng.sub = ctx.createOscillator();
    eng.sub.type = 'triangle';
    const g1 = ctx.createGain(), g2 = ctx.createGain(), gs = ctx.createGain();
    g1.gain.value = 0.55;
    g2.gain.value = 0.25;
    gs.gain.value = 0.7;
    eng.o1.connect(g1).connect(eng.mix);
    eng.o2.connect(g2).connect(eng.mix);
    eng.sub.connect(gs).connect(eng.mix);
    eng.lfo = ctx.createOscillator();
    eng.lfo.type = 'sine';
    eng.lfoDepth = ctx.createGain();
    eng.lfoDepth.gain.value = 0.25;
    eng.lfo.connect(eng.lfoDepth).connect(eng.am.gain);
    // шум выхлопа: окрашен частотой мотора
    eng.exh = this.noise(this.brownBuf);
    eng.exhBp = ctx.createBiquadFilter();
    eng.exhBp.type = 'bandpass';
    eng.exhBp.Q.value = 1.2;
    eng.exhG = ctx.createGain();
    eng.exhG.gain.value = 0;
    eng.exh.connect(eng.exhBp).connect(eng.exhG).connect(eng.lp);
    for (const o of [eng.o1, eng.o2, eng.sub, eng.lfo]) o.start();

    // ---------- турбина: тихий свист, растёт с оборотами под газом ----------
    this.turbo = ctx.createOscillator();
    this.turbo.type = 'sine';
    this.turboG = ctx.createGain();
    this.turboG.gain.value = 0;
    this.turbo.connect(this.turboG).connect(this.bus);
    this.turbo.start();

    // ---------- шины: тональный визг с «дрожанием» ----------
    this.sq = ctx.createGain();
    this.sq.gain.value = 0;
    this.sq.connect(this.bus);
    this.sq.connect(this.verbSend);
    const sqN = this.noise(this.noiseBuf);
    const sqBp = ctx.createBiquadFilter();
    sqBp.type = 'bandpass';
    sqBp.frequency.value = 1150;
    sqBp.Q.value = 10;
    const sqNg = ctx.createGain();
    sqNg.gain.value = 1.6;
    sqN.connect(sqBp).connect(sqNg).connect(this.sq);
    this.sqTone = ctx.createOscillator();
    this.sqTone.type = 'triangle';
    this.sqTone.frequency.value = 950;
    const vib = ctx.createOscillator();
    vib.frequency.value = 9;
    const vibD = ctx.createGain();
    vibD.gain.value = 35;
    vib.connect(vibD).connect(this.sqTone.frequency);
    const sqTg = ctx.createGain();
    sqTg.gain.value = 0.06;
    this.sqTone.connect(sqTg).connect(this.sq);
    this.sqTone.start();
    vib.start();

    // ---------- ветер и шум дороги ----------
    const wind = this.noise(this.noiseBuf);
    this.windLp = ctx.createBiquadFilter();
    this.windLp.type = 'lowpass';
    this.windLp.frequency.value = 300;
    this.windG = ctx.createGain();
    this.windG.gain.value = 0;
    wind.connect(this.windLp).connect(this.windG).connect(this.bus);
    // дождь по крыше и шуршание мокрой дороги
    const drops = this.noise(this.noiseBuf);
    this.rainBp = ctx.createBiquadFilter();
    this.rainBp.type = 'bandpass';
    this.rainBp.frequency.value = 2600;
    this.rainBp.Q.value = 0.35;
    this.rainG = ctx.createGain();
    this.rainG.gain.value = 0;
    drops.connect(this.rainBp).connect(this.rainG).connect(this.bus);
    const road = this.noise(this.brownBuf);
    this.roadLp = ctx.createBiquadFilter();
    this.roadLp.type = 'lowpass';
    this.roadLp.frequency.value = 160;
    this.roadG = ctx.createGain();
    this.roadG.gain.value = 0;
    road.connect(this.roadLp).connect(this.roadG).connect(this.bus);
    // гравий/трава
    const grav = this.noise(this.noiseBuf);
    const gravBp = ctx.createBiquadFilter();
    gravBp.type = 'bandpass';
    gravBp.frequency.value = 700;
    gravBp.Q.value = 0.8;
    this.gravG = ctx.createGain();
    this.gravG.gain.value = 0;
    grav.connect(gravBp).connect(this.gravG).connect(this.bus);

    // ---------- поребрик: ритмичные удары колёс по полосам ----------
    const curbN = this.noise(this.brownBuf);
    const curbLp = ctx.createBiquadFilter();
    curbLp.type = 'lowpass';
    curbLp.frequency.value = 220;
    this.curbGate = ctx.createGain();
    this.curbGate.gain.value = 0.5;
    this.curbLfo = ctx.createOscillator();
    this.curbLfo.type = 'square';
    this.curbLfo.frequency.value = 10;
    const curbD = ctx.createGain();
    curbD.gain.value = 0.5;
    this.curbLfo.connect(curbD).connect(this.curbGate.gain);
    this.curbG = ctx.createGain();
    this.curbG.gain.value = 0;
    curbN.connect(curbLp).connect(this.curbGate).connect(this.curbG).connect(this.bus);
    this.curbLfo.start();

    // ---------- шипение нитро ----------
    const nit = this.noise(this.noiseBuf);
    const nitHp = ctx.createBiquadFilter();
    nitHp.type = 'highpass';
    nitHp.frequency.value = 2600;
    this.nitG = ctx.createGain();
    this.nitG.gain.value = 0;
    nit.connect(nitHp).connect(this.nitG).connect(this.bus);
  }

  // полицейская сирена: два тона с плавным «воем»
  siren(level) {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    if (!this.sir) {
      if (level <= 0) return;
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = 900;
      const lfo = ctx.createOscillator();
      lfo.type = 'triangle';
      lfo.frequency.value = 0.32;
      const depth = ctx.createGain();
      depth.gain.value = 330;
      lfo.connect(depth).connect(o.frequency);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1100;
      bp.Q.value = 0.8;
      const g = ctx.createGain();
      g.gain.value = 0;
      o.connect(bp).connect(g);
      g.connect(this.bus);
      g.connect(this.verbSend);
      o.start();
      lfo.start();
      this.sir = { o, lfo, g };
    }
    this.sir.g.gain.setTargetAtTime(Math.max(0, level) * 0.07, t, 0.2);
  }

  slowmo(on) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.slowLp.frequency.cancelScheduledValues(t);
    this.slowLp.frequency.setTargetAtTime(on ? 520 : 20000, t, on ? 0.12 : 0.3);
    if (on) this.burst(0.8);
  }

  noise(buf) {
    const s = this.ctx.createBufferSource();
    s.buffer = buf;
    s.loop = true;
    s.start(0, Math.random() * 1.5);
    return s;
  }

  satCurve(k) {
    const n = 1024, c = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const x = (i / (n - 1)) * 2 - 1;
      c[i] = Math.tanh(k * x) / Math.tanh(k);
    }
    return c;
  }

  impulse(sec, decay) {
    const ctx = this.ctx, n = Math.floor(ctx.sampleRate * sec);
    const buf = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, decay);
    }
    return buf;
  }

  // s: { rpm 0.12..1 (доля красной зоны red, об/мин), gear, speed м/с, throttle, boost, brake, skid 0..1, curb, offroad }
  update(s) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const dt = Math.min(0.1, Math.max(0, t - this.lastT));
    this.lastT = t;
    const moving = s.speed > 0.6;
    const red = s.red || 7500, r = moving ? Math.min(1, Math.max(0, (s.rpm - 0.12) / 0.88)) : 0;
    const realRpm = moving ? Math.max(850, s.rpm * red) : 850 + s.throttle * 1800;
    const f0 = realRpm / 30; // 4 цилиндра: 2 вспышки за оборот
    const thr = s.throttle;
    const k = 0.035;
    const E = this.eng;
    E.o1.frequency.setTargetAtTime(f0, t, k);
    E.o2.frequency.setTargetAtTime(f0 * 2, t, k);
    E.sub.frequency.setTargetAtTime(f0 * 0.5, t, k);
    E.lfo.frequency.setTargetAtTime(f0 * 0.5, t, k);
    E.lfoDepth.gain.setTargetAtTime(0.32 - r * 0.18, t, 0.1);
    E.exhBp.frequency.setTargetAtTime(f0 * 3, t, k);
    E.exhG.gain.setTargetAtTime(0.25 + thr * 0.55, t, 0.06);
    // под газом звук ярче и громче, сброс газа — глухо
    E.lp.frequency.setTargetAtTime(180 + realRpm * 0.16 + thr * (600 + r * 1600), t, 0.06);
    E.mix.gain.setTargetAtTime(0.35 + thr * 0.45, t, 0.05);

    // переключение передачи вверх под газом: короткий провал и сброс давления турбины
    let level = 0.13 + thr * 0.1 + r * 0.05;
    if (s.gear > this.lastGear && thr > 0.5 && s.speed > 8) {
      E.out.gain.cancelScheduledValues(t);
      E.out.gain.setValueAtTime(E.out.gain.value, t);
      E.out.gain.linearRampToValueAtTime(level * 0.3, t + 0.05);
      E.out.gain.linearRampToValueAtTime(level, t + 0.16);
      this.hiss(0.22, 0.35);
      this.shiftUntil = t + 0.16;
    }
    this.lastGear = s.gear;
    if (!(this.shiftUntil > t)) E.out.gain.setTargetAtTime(level, t, 0.05);

    // хлопки в выхлопе при сбросе газа на высоких оборотах
    this.popCd -= dt;
    if (thr < 0.5 && r > 0.45 && this.popCd <= 0 && Math.random() < dt * 9) {
      this.pop(0.25 + Math.random() * 0.35);
      this.popCd = 0.06 + Math.random() * 0.12;
    }
    if (this.lastThrottle > 0.5 && thr < 0.5 && r > 0.6) this.popCd = 0.05; // серия после сброса
    this.lastThrottle = thr;

    this.turbo.frequency.setTargetAtTime(1800 + r * 2600, t, 0.15);
    this.turboG.gain.setTargetAtTime(thr * r * r * 0.012, t, 0.25);

    const sk = s.skid || 0;
    this.sq.gain.setTargetAtTime(sk * 0.22, t, sk > 0.05 ? 0.04 : 0.09);
    this.sqTone.frequency.setTargetAtTime(820 + sk * 260 + (s.speed || 0) * 2, t, 0.1);

    const v = Math.min(1, s.speed / 80);
    this.windLp.frequency.setTargetAtTime(300 + v * 1300, t, 0.2);
    this.windG.gain.setTargetAtTime(v * v * 0.12, t, 0.2);
    this.rainG.gain.setTargetAtTime((s.rain || 0) * 0.05 + (s.wet || 0) * Math.min(1, s.speed / 30) * 0.045, t, 0.4);
    this.roadLp.frequency.setTargetAtTime(110 + v * 220, t, 0.2);
    this.roadG.gain.setTargetAtTime(Math.min(1, s.speed / 25) * (s.offroad ? 0.45 : 0.16), t, 0.12);
    this.gravG.gain.setTargetAtTime(s.offroad ? Math.min(1, s.speed / 20) * 0.1 : 0, t, 0.08);
    // полоса поребрика ~2 м: частота ударов = скорость / 2
    this.curbLfo.frequency.setTargetAtTime(Math.max(2, s.speed / 2), t, 0.05);
    this.curbG.gain.setTargetAtTime(s.curb ? 0.55 : 0, t, 0.03);

    this.nitG.gain.setTargetAtTime(s.boost ? 0.05 : 0, t, s.boost ? 0.05 : 0.15);
  }

  // хлопок выхлопа
  pop(strength) {
    const ctx = this.ctx, t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 180 + Math.random() * 260;
    bp.Q.value = 1.5;
    const g = ctx.createGain();
    g.gain.setValueAtTime(strength * 1.4, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
    src.connect(bp).connect(g);
    g.connect(this.bus);
    g.connect(this.verbSend);
    src.start(t, Math.random() * 1.5);
    src.stop(t + 0.08);
  }

  // шипение (сброс давления турбины)
  hiss(strength, dur) {
    const ctx = this.ctx, t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = 2;
    f.frequency.setValueAtTime(4200, t);
    f.frequency.exponentialRampToValueAtTime(1600, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(strength * 0.25, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(f).connect(g).connect(this.bus);
    src.start(t, Math.random() * 1.5);
    src.stop(t + dur);
  }

  // стартовый сигнал: чистый тон, как у табло
  beep(freq = 440, dur = 0.18) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    const o2 = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = 'sine';
    o.frequency.value = freq;
    o2.type = 'sine';
    o2.frequency.value = freq * 2;
    const g2 = this.ctx.createGain();
    g2.gain.value = 0.25;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.22, t + 0.01);
    g.gain.setValueAtTime(0.22, t + dur * 0.7);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g);
    o2.connect(g2).connect(g);
    g.connect(this.bus);
    g.connect(this.verbSend);
    o.start(t);
    o2.start(t);
    o.stop(t + dur);
    o2.stop(t + dur);
  }

  // удар о стену (низкий «бум» + металл) или включение нитро
  burst(strength, kind = 'crash') {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const s = Math.min(1, Math.max(0.05, strength));
    if (kind !== 'crash') {
      // нитро: короткий вдох и подхват
      this.hiss(0.9, 0.5);
      return;
    }
    // глухой удар корпуса
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(110 + s * 40, t);
    o.frequency.exponentialRampToValueAtTime(38, t + 0.25);
    const og = ctx.createGain();
    og.gain.setValueAtTime(0.9 * s, t);
    og.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
    o.connect(og).connect(this.bus);
    o.start(t);
    o.stop(t + 0.32);
    // хруст
    const n = ctx.createBufferSource();
    n.buffer = this.noiseBuf;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 900 + s * 1500;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.7 * s, t);
    ng.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    n.connect(lp).connect(ng).connect(this.bus);
    n.start(t, Math.random() * 1.5);
    n.stop(t + 0.2);
    // металлический звон отбойника
    const m = ctx.createBufferSource();
    m.buffer = this.noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 2200 + Math.random() * 1400;
    bp.Q.value = 14;
    const mg = ctx.createGain();
    mg.gain.setValueAtTime(1.4 * s, t);
    mg.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
    m.connect(bp).connect(mg);
    mg.connect(this.bus);
    mg.connect(this.verbSend);
    m.start(t, Math.random() * 1.5);
    m.stop(t + 0.5);
  }

  silence() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    for (const g of [this.eng.out.gain, this.sq.gain, this.windG.gain, this.roadG.gain, this.gravG.gain,
      this.curbG.gain, this.nitG.gain, this.turboG.gain]) g.setTargetAtTime(0, t, 0.1);
    this.siren(0);
  }

  toggleMute() {
    this.muted = !this.muted;
    localStorage.setItem('nr_mute', this.muted ? '1' : '0');
    if (this.master) this.master.gain.value = this.muted ? 0 : VOL;
    return this.muted;
  }
}
