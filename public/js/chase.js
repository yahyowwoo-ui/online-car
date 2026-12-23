// Режим «Погоня»: полиция против беглеца, второй участник — бот.
// Игрок-беглец: полицейский бот догоняет, обгоняет, разворачивается в заносе поперёк дороги — «вас поймали».
// Игрок-полицейский: бот-беглец уходит по трассе, нужно держаться рядом, пока не заполнится шкала задержания.
// Онлайн (startOnline): вместо бота — живой друг в той же комнате; итог погони решает сервер.
import * as THREE from 'three';
import { cornerSpeed } from './drive.js';
import { createCar, animateCar, disposeCar, makeLabel, CarPhysics, MAX_SPEED } from './car.js';
import { randomPlate } from './plates.js';

const PHYS_DT = 1 / 120;
const RUN_TIME = 150; // столько секунд нужно продержаться беглецу
const COP_TIME = 180; // столько есть у полиции
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const $ = (id) => document.getElementById(id);

export class Chase {
  constructor({ scene, track, hud, engine, smoke, skids, onHit, onRestart }) {
    Object.assign(this, { scene, track, hud, engine, smoke, skids, onHit, onRestart });
    this.active = false;
    this.timeScale = 1;
    this.cine = null;
    this.lockPlayer = false;
    this.el = { box: $('chaseHud'), role: $('chRole'), time: $('chTime'), dist: $('chDist'), meter: $('chMeter'), meterBox: $('chMeterBox') };
  }

  start(role, player, botModel) {
    this.stop();
    const { track } = this;
    Object.assign(this, {
      role, active: true, state: 'go', t: 0, meter: 0, result: null, stuck: 0, rev: 0, side: 0, blockT: 0,
      slowT: 0, endT: 0, timeScale: 1, cine: null, lockPlayer: false, acc: 0, smokeAcc: 0, skidAcc: 0,
      weave: Math.random() * 10, mistakeT: undefined, impact: 0, hitCd: 0, lastInp: {}, lowT: 0, shown: false, hinted: false,
    });
    const N = track.N;
    const pi = player.proj ? player.proj.i : track.project(player.pos.x, player.pos.z).i;
    const back = role === 'runner' ? -Math.round(75 / track.seg) : Math.round(45 / track.seg);
    const i = (((pi + back) % N) + N) % N;
    const t = track.tan[i];
    this.phys = new CarPhysics();
    this.phys.reset(track.at(i, role === 'runner' ? 3.5 : -3.5, 0), Math.atan2(t.x, t.z));
    this.phys.proj = track.project(this.phys.pos.x, this.phys.pos.z);
    const paints = ['black', 'white', 'red', 'blue', 'green', 'orange'];
    this.car = createCar(role === 'runner' ? '#2a5bff' : '#ff2a4d', botModel, {
      plate: randomPlate(), flag: 'wave', paint: paints[Math.floor(Math.random() * paints.length)],
    });
    this.car.group.add(makeLabel(role === 'runner' ? 'Полиция' : 'Беглец', role === 'runner' ? '#2a5bff' : '#ff2a4d'));
    this.scene.add(this.car.group);
    this.place();

    const e = this.el;
    e.box.classList.remove('hidden');
    e.box.classList.toggle('cop', role === 'cop');
    e.role.textContent = role === 'runner' ? 'Ты убегаешь' : 'Ты полиция';
    e.meterBox.classList.toggle('hidden', role !== 'cop');
    this.hud.center(role === 'runner' ? 'ПОГОНЯ!' : 'ВПЕРЁД!', 1400, 'small');
    this.hud.message(
      role === 'runner'
        ? `Полиция на хвосте! Продержись ${Math.round(RUN_TIME / 60 * 10) / 10} мин — не дай себя заблокировать`
        : 'Догони беглеца и держись рядом, пока не заполнится шкала задержания',
      5000
    );
  }

  // ---------- онлайн-погоня: соперник — другой игрок ----------
  startOnline(role, startAt, chaseMs) {
    this.stop();
    Object.assign(this, {
      role, online: true, active: true, state: 'go', t: 0, meter: 0, result: null, timeScale: 1, cine: null,
      lockPlayer: false, shown: false, hinted: false, endT: 0, slowT: 0, startAt, limit: chaseMs / 1000,
      oppPos: new THREE.Vector3(), caughtCd: 0,
    });
    const e = this.el;
    e.box.classList.remove('hidden');
    e.box.classList.toggle('cop', role === 'cop');
    e.role.textContent = role === 'runner' ? 'Ты убегаешь' : 'Ты полиция';
    e.meterBox.classList.remove('hidden');
    this.hud.message(
      role === 'runner'
        ? `Полиция стартует позади тебя. Продержись ${Math.round((this.limit / 60) * 10) / 10} мин и не дай прижать себя!`
        : 'Догони беглеца и держись вплотную, пока не заполнится шкала задержания',
      6000
    );
  }

  updateOnline(dt, P) {
    const gdt = dt * this.timeScale;
    const now = this.now();
    if (this.state === 'go' && now >= this.startAt) {
      this.state = 'run';
      this.hud.center(this.role === 'runner' ? 'ПОГОНЯ!' : 'ВПЕРЁД!', 1400, 'small');
    }
    if (this.state !== 'done') this.t = Math.max(0, (now - this.startAt) / 1000);
    const opp = this.getOpp ? this.getOpp() : null;
    let dist = Infinity;
    if (opp) {
      this.oppPos.set(opp.x, opp.y, opp.z);
      dist = Math.hypot(P.pos.x - opp.x, P.pos.z - opp.z);
    }
    if (this.state === 'run') {
      if (this.role === 'runner') {
        // полицейский вплотную — шкала растёт; если беглец почти стоит (зажали) — быстро
        const v = Math.hypot(P.vx, P.vz);
        if (dist < 10) this.meter = Math.min(1, this.meter + gdt / (v < 10 ? 1.4 : 3));
        else this.meter = Math.max(0, this.meter - gdt / 4);
        this.caughtCd -= gdt;
        if (this.meter >= 1 && this.caughtCd <= 0) {
          this.caughtCd = 1; // сервер проверяет и подтверждает; повторяем, пока не ответит
          this.onCaught();
        }
      } else this.meter = opp ? opp.m || 0 : 0;
    }
    this.engine.siren(this.role === 'cop' ? 0.45 : opp && this.state !== 'done' ? clamp(1.1 - dist / 260, 0.12, 1) : 0);
    if (this.state === 'done') this.finishLogic(dt, gdt, P, dist);
    this.updateHud(dist);
  }

  // итог онлайн-погони: caught / escaped (беглец), arrested / lost (полиция)
  endOnline(result) {
    if (!this.online || this.state === 'done') return;
    this.state = 'done';
    this.result = result;
    this.lockPlayer = true;
    this.endT = 0;
    this.shown = false;
    if (result === 'caught' || result === 'arrested') {
      this.slowT = 0;
      this.cine = { a: Math.random() * Math.PI * 2, pos: new THREE.Vector3() };
      this.engine.slowmo(true);
    } else {
      this.slowT = 99;
      this.hud.center(result === 'escaped' ? 'УДАЛОСЬ УЙТИ!' : 'ПОДОЗРЕВАЕМЫЙ СКРЫЛСЯ', 0, 'small');
    }
  }

  stop() {
    this.online = false;
    if (this.car) {
      this.scene.remove(this.car.group);
      disposeCar(this.car.group, this.car);
      this.car = null;
    }
    this.active = false;
    this.timeScale = 1;
    this.cine = null;
    this.lockPlayer = false;
    this.el.box.classList.add('hidden');
    this.engine.siren(0);
    this.engine.slowmo(false);
  }

  // расстояние вдоль трассы со знаком: >0 — a впереди b
  gapAlong(a, b) {
    const L = this.track.length;
    let d = (a.proj.i - b.proj.i) * this.track.seg;
    d -= Math.round(d / L) * L;
    return d;
  }

  // Ведение машины по трассе: точка впереди на нужном смещении + ограничение скорости перед поворотами
  aim(off, speedMul, nitro) {
    const B = this.phys, track = this.track, N = track.N;
    const pr = B.proj;
    const v = Math.max(0, B.fwd);
    const k = Math.round((7 + v * 0.42) / track.seg);
    const tgt = track.at((pr.i + k) % N, clamp(off, -6.2, 6.2));
    const ang = wrap(Math.atan2(tgt.x - B.pos.x, tgt.z - B.pos.z) - B.yaw);
    let cmax = 0;
    const look = Math.round((18 + v * 1.7) / track.seg);
    for (let j = 0; j < look; j += 3) cmax = Math.max(cmax, Math.abs(track.curv[(pr.i + j) % N]));
    const vmax = Math.min(85, cornerSpeed(cmax) * 0.93 * speedMul);
    const inp = { steer: clamp(ang * 2.6, -1, 1) };
    if (Math.abs(ang) > 1.6 && v > 8) inp.down = true; // смотрит не туда — сначала тормоз
    else if (v < vmax) inp.up = true;
    else if (v > vmax + 2.5) inp.down = true;
    inp.nitro = nitro && inp.up && Math.abs(ang) < 0.25;
    this.ang = ang;
    return inp;
  }

  update(dt, P) {
    if (!this.active) return;
    if (this.online) return this.updateOnline(dt, P);
    const gdt = dt * this.timeScale;
    const B = this.phys;
    this.t += gdt;
    this.hitCd -= gdt;
    if (!P.proj) return;
    const dist = Math.hypot(P.pos.x - B.pos.x, P.pos.z - B.pos.z);
    const pv = Math.hypot(P.vx, P.vz);
    let inp;

    if (this.role === 'runner') inp = this.copBrain(gdt, P, dist, pv);
    else inp = this.runnerBrain(gdt, P, dist);

    // застрял (в стене или развернулся) — сдаём назад
    const driving = ['pursue', 'overtake', 'flee'].includes(this.state);
    if (driving && Math.abs(B.fwd) < 2 && inp.up) this.stuck += gdt;
    else if (this.rev <= 0) this.stuck = 0;
    if (this.stuck > 1.2 && this.rev <= 0) this.rev = 1.1;
    if (this.rev > 0) {
      this.rev -= gdt;
      inp = { down: true, steer: -Math.sign(this.ang || 1) };
      if (this.rev <= 0) this.stuck = 0;
    }
    // совсем застрял далеко от игрока — тихо возвращаем на середину трассы
    this.lowT = driving && Math.abs(B.fwd) < 3 ? this.lowT + gdt : 0;
    // переносим только когда игрок его не видит (далеко и не перед камерой) — чтобы машина не «появлялась» на глазах
    if (this.lowT > 6 && dist > 90 && !this.inView(P)) {
      this.respawnBot();
      this.lowT = 0;
    }

    // физика бота тем же шагом, что и у игрока
    this.acc += gdt;
    let n = 0;
    while (this.acc >= PHYS_DT && n < 30) {
      B.update(PHYS_DT, inp, this.track);
      this.acc -= PHYS_DT;
      n++;
    }
    if (n === 30) this.acc = 0;
    this.lastInp = inp;
    this.collide(P);
    this.place(gdt, inp);
    this.effects(gdt, inp);

    // мигалка звучит громче, когда полиция ближе
    const sirenOn = this.role === 'runner' ? this.state !== 'done' || this.result === 'caught' : true;
    this.engine.siren(this.role === 'cop' ? 0.45 : sirenOn ? clamp(1.1 - dist / 260, 0.12, 1) : 0);

    this.finishLogic(dt, gdt, P, dist);
    this.updateHud(dist);
  }

  // ---------- полицейский бот ----------
  copBrain(gdt, P, dist, pv) {
    const B = this.phys;
    const gap = this.gapAlong(P, B); // >0 — игрок впереди
    switch (this.state) {
      case 'go':
        if (this.t > 2.5) {
          this.state = 'pursue';
          this.hud.message('Полиция начала преследование!', 2000);
        }
        return { handbrake: true };
      case 'pursue': {
        const inp = this.aim(P.proj.off * 0.8, 1.04, gap > 30);
        if (gap > 30) B.nitro = 1; // далеко отстал — у полиции бесконечное нитро
        if (gap < 22 && gap > -6) {
          this.state = 'overtake';
          this.side = P.proj.off > 0 ? -1 : 1;
        }
        this.nearArrest(gdt, dist, Math.hypot(P.vx, P.vz));
        return inp;
      }
      case 'overtake': {
        B.nitro = Math.max(B.nitro, 0.5);
        const inp = this.aim(P.proj.off + this.side * 4.6, 1.12, true);
        if (gap < -9 && B.fwd > 12) {
          this.state = 'block';
          this.blockT = 0;
          this.hud.message('Полиция перекрывает дорогу!', 1600);
        }
        if (gap > 50) this.state = 'pursue';
        this.nearArrest(gdt, dist, Math.hypot(P.vx, P.vz));
        return inp;
      }
      case 'block': {
        // занос поперёк дороги перед игроком, потом стоим и ждём
        this.blockT += gdt;
        const t = B.proj.t;
        const rel = Math.abs(wrap(B.yaw - Math.atan2(t.x, t.z)));
        let inp;
        if (this.blockT < 1.1 && rel < 1.25) inp = { handbrake: true, steer: this.side, up: this.blockT < 0.2 };
        else inp = { down: true, handbrake: true, steer: 0 };
        if (dist < 8 && pv < 9) this.arrest();
        if (this.blockT > 2 && dist < 22 && pv < 2.5) this.arrest(); // остановились перед кордоном
        if ((gap > 14 && this.blockT > 1.2) || this.blockT > 8) {
          this.state = 'pursue';
          this.hud.message('Ушли от кордона! Полиция разворачивается', 1600);
        }
        return inp;
      }
      default:
        return { down: true, handbrake: true };
    }
  }

  // игрок почти стоит рядом с полицией — задержание
  nearArrest(gdt, dist, pv) {
    if (dist < 7 && pv < 6) this.meter += gdt / 1.2;
    else this.meter = Math.max(0, this.meter - gdt);
    if (this.meter >= 1) this.arrest();
  }

  // ---------- бот-беглец ----------
  runnerBrain(gdt, P, dist) {
    const B = this.phys;
    const gap = this.gapAlong(B, P); // >0 — беглец впереди
    if (this.state === 'go') this.state = 'flee';
    if (this.state !== 'flee') return { down: true, handbrake: Math.abs(B.fwd) > 3 };
    // подстройка под игрока: далеко оторвался — сбавляет, рядом — нервничает и ошибается
    let mul = gap > 150 ? 0.68 : gap > 90 ? 0.8 : gap > 30 ? 0.9 : 0.86;
    this.mistakeT = (this.mistakeT ?? 12 + Math.random() * 10) - gdt;
    if (this.mistakeT < 0) {
      mul *= 0.45; // отпустил газ — шанс догнать
      if (this.mistakeT < -1.3) this.mistakeT = 12 + Math.random() * 12;
    }
    const off = Math.sin(this.t * 0.33 + this.weave) * 4.2;
    const inp = this.aim(off, mul, gap < 45);
    // шкала задержания: держись рядом
    if (dist < 11) this.meter += gdt / 2.6;
    else this.meter = Math.max(0, this.meter - gdt / 6);
    if (this.meter >= 1) this.arrest();
    return inp;
  }

  // бот впереди по направлению взгляда игрока (в конусе ~70°) — значит, на экране
  inView(P) {
    const B = this.phys;
    const dx = B.pos.x - P.pos.x, dz = B.pos.z - P.pos.z, d = Math.hypot(dx, dz) || 1;
    return (dx * Math.sin(P.yaw) + dz * Math.cos(P.yaw)) / d > 0.34 && d < 220;
  }

  respawnBot() {
    const B = this.phys, track = this.track;
    const i = B.proj.i;
    const t = track.tan[i];
    B.reset(track.at(i, 0, 0), Math.atan2(t.x, t.z));
    B.proj = track.project(B.pos.x, B.pos.z);
    this.stuck = 0;
    this.rev = 0;
  }

  // столкновение двух машин (каждая — два круга)
  collide(P) {
    const B = this.phys;
    const R = 1.05, minD = R * 2;
    const ph = [Math.sin(P.yaw), Math.cos(P.yaw)], bh = [Math.sin(B.yaw), Math.cos(B.yaw)];
    let impact = 0;
    for (const a of [1.3, -1.3]) {
      for (const b of [1.3, -1.3]) {
        const ax = P.pos.x + ph[0] * a, az = P.pos.z + ph[1] * a;
        const bx = B.pos.x + bh[0] * b, bz = B.pos.z + bh[1] * b;
        const dx = ax - bx, dz = az - bz;
        const d2 = dx * dx + dz * dz;
        if (d2 >= minD * minD || d2 < 1e-6) continue;
        const d = Math.sqrt(d2), nx = dx / d, nz = dz / d;
        const push = (minD - d) / 2;
        P.pos.x += nx * push;
        P.pos.z += nz * push;
        B.pos.x -= nx * push;
        B.pos.z -= nz * push;
        const vrel = (P.vx - B.vx) * nx + (P.vz - B.vz) * nz;
        if (vrel < 0) {
          const j = (-(1 + 0.3) * vrel) / 2;
          P.vx += nx * j;
          P.vz += nz * j;
          B.vx -= nx * j;
          B.vz -= nz * j;
          impact = Math.max(impact, -vrel);
        }
      }
    }
    if (impact > 3 && this.hitCd <= 0) {
      this.hitCd = 0.35;
      this.onHit(impact);
      if (this.state === 'block' && impact > 3) this.arrest(); // врезались в кордон
      if (this.role === 'cop' && this.state === 'flee') this.meter += Math.min(0.35, impact / 25); // таран помогает
    }
  }

  place(gdt = 0, inp = {}) {
    const B = this.phys, car = this.car;
    car.group.position.copy(B.pos);
    car.group.rotation.set(B.pitch, B.yaw, 0, 'YXZ');
    const roll = clamp(B.lat * 0.012 + B.steer * Math.abs(B.fwd) * 0.0018, -0.09, 0.09);
    car.body.rotation.z += (roll - car.body.rotation.z) * Math.min(1, gdt * 6);
    animateCar(car, gdt, B.fwd, B.steer * 0.45, B.boosting, B.braking || (inp.handbrake && Math.abs(B.fwd) < 2));
  }

  // дым и следы шин у бота
  effects(gdt, inp) {
    const B = this.phys;
    const skid = B.drifting || (inp.handbrake && Math.abs(B.fwd) > 6);
    if (!skid) {
      this.smokeAcc = 0;
      this.skidAcc = 0;
      return;
    }
    const hx = Math.sin(B.yaw), hz = Math.cos(B.yaw), rx = Math.cos(B.yaw), rz = -Math.sin(B.yaw);
    this.smokeAcc += gdt * 30;
    while (this.smokeAcc >= 1) {
      this.smokeAcc -= 1;
      for (const s of [-1, 1]) this.smoke.emit(B.pos.x - hx * 1.4 + rx * s * 0.9, B.pos.y, B.pos.z - hz * 1.4 + rz * s * 0.9, B.vx, B.vz);
    }
    this.skidAcc += Math.hypot(B.vx, B.vz) * gdt;
    const yawV = Math.atan2(B.vx, B.vz);
    while (this.skidAcc >= 0.5) {
      this.skidAcc -= 0.5;
      for (const s of [-1, 1]) this.skids.add(B.pos.x - hx * 1.45 + rx * s * 0.8, B.pos.y, B.pos.z - hz * 1.45 + rz * s * 0.8, yawV);
    }
  }

  // поимка: замедление времени, облёт камеры, надпись
  arrest() {
    if (this.state === 'done') return;
    this.state = 'done';
    this.result = this.role === 'runner' ? 'caught' : 'arrested';
    this.slowT = 0;
    this.endT = 0;
    this.lockPlayer = true;
    this.cine = { a: Math.random() * Math.PI * 2, pos: new THREE.Vector3() };
    this.engine.slowmo(true);
  }

  finishLogic(dt, gdt, P, dist) {
    if (this.state !== 'done') {
      const limit = this.role === 'runner' ? RUN_TIME : COP_TIME;
      if (this.t >= limit) {
        this.state = 'done';
        this.result = this.role === 'runner' ? 'escaped' : 'lost';
        this.lockPlayer = true;
        this.endT = 0;
        this.slowT = 99;
        this.hud.center(this.role === 'runner' ? 'ПОБЕГ УДАЛСЯ: УДАЛОСЬ УЙТИ!' : 'ПОДОЗРЕВАЕМЫЙ СКРЫЛСЯ', 0, 'small');
      }
      return;
    }
    // замедление: 2,4 с реального времени, потом нормальная скорость и надпись
    if (this.cine) {
      this.slowT += dt;
      const other = this.online ? this.oppPos : this.phys.pos;
      const mid = this.cine.pos.copy(P.pos).add(other).multiplyScalar(0.5);
      mid.y = Math.max(P.pos.y, other.y);
      this.cine.a += dt * 0.55;
      this.cine.r = clamp(Number.isFinite(dist) ? dist * 0.6 + 7 : 18, 8, 18);
      const k = this.slowT < 2.4 ? 0.18 : 1;
      this.timeScale += (k - this.timeScale) * Math.min(1, dt * 6);
      if (this.slowT >= 2.4 && !this.shown) {
        this.shown = true;
        this.engine.slowmo(false);
        this.hud.center(this.result === 'caught' ? 'ТЕБЯ ПОЙМАЛИ!' : 'ПОДОЗРЕВАЕМЫЙ ЗАДЕРЖАН!', 0, this.result === 'caught' ? 'warn big' : 'small');
      }
      if (this.slowT > 4.5) this.cine = null;
    }
    this.endT += dt;
    if (this.endT > 2.5 && !this.hinted) {
      this.hinted = true;
      this.hud.message(this.online ? 'Скоро снова лобби — нажми «Готов» для новой погони' : 'Enter — ещё раз, Esc — в меню', 6000);
    }
    if (this.endT > 8 && !this.online) this.restart();
  }

  restart() {
    this.shown = false;
    this.hinted = false;
    this.hud.center('');
    this.onRestart();
  }

  updateHud(dist) {
    const e = this.el;
    const limit = this.online ? this.limit : this.role === 'runner' ? RUN_TIME : COP_TIME;
    const left = Math.max(0, limit - this.t);
    const m = Math.floor(left / 60), s = Math.floor(left % 60);
    e.time.textContent = `${m}:${String(s).padStart(2, '0')}`;
    const who = this.role === 'runner' ? 'Полиция' : 'Беглец';
    e.dist.textContent = Number.isFinite(dist) ? `${who}: ${Math.round(dist)} м` : `${who}: —`;
    e.dist.classList.toggle('near', dist < 40);
    if (this.role === 'cop' || this.online) e.meter.style.width = `${Math.round(clamp(this.meter, 0, 1) * 100)}%`;
  }

  mapDot() {
    if (!this.active || this.online) return null;
    return { x: this.phys.pos.x, z: this.phys.pos.z, color: this.role === 'runner' ? '#2a5bff' : '#ff2a4d', name: this.role === 'runner' ? 'Полиция' : 'Беглец' };
  }
}

export { MAX_SPEED };
