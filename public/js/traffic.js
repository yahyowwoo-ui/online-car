// Рисует городской поток (flow.js) и делит его с друзьями: рядом едущие видят одни и те же машины.
import * as THREE from 'three';
import { createCar, disposeCar, animateCar, setTurn, setCarDetail, hasModel, PAINTS } from './car.js';
import { hitDents } from './damage.js';
import { randomPlate } from './plates.js';
import { Flow } from './flow.js';
import { RaceFlow } from './raceflow.js';

const MODELS = ['sedan', 'hatch', 'jeep', 'bus', 'coupe'], COLORS = ['white', 'black', 'white', 'silver', 'blue', 'red', 'green', 'teal'].filter((c) => PAINTS[c]);
const TAXI = 'yellow', SHARE = 300; // ближе этого расстояния поток общий
let signMat = null;
const signGeo = new THREE.BoxGeometry(0.5, 0.16, 0.2);
function taxiSign(roof) {
  if (!signMat) {
    const c = Object.assign(document.createElement('canvas'), { width: 128, height: 40 }), g = c.getContext('2d');
    g.fillStyle = '#ffc91f', g.fillRect(0, 0, 128, 40), g.fillStyle = '#101318', g.font = '800 28px sans-serif', g.textAlign = 'center', g.textBaseline = 'middle', g.fillText('ТАКСӢ', 64, 21);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.userData.shared = true;
    signMat = new THREE.MeshBasicMaterial({ map: t, fog: true });
  }
  const m = new THREE.Mesh(signGeo, signMat);
  m.position.set(0, roof + 0.09, -0.1);
  return m;
}

export class Traffic {
  constructor(scene) {
    this.scene = scene;
    this.flow = null;
    this.level = 1; // настройка игрока: 0 — выключено
    this.pool = []; // машины, которые сейчас не едут, — чтобы не собирать заново
    this.guest = null; // чужой поток: { id, at, cars }
    this.sendAt = 0;
  }
  start(track) {
    this.stop();
    if (!track?.def?.city) return;
    this.flow = new Flow(track);
    // сами ничего не качаем: остальные машины и так догружаются в фоне, а на слабой сети лишняя загрузка рвёт связь
  }
  stop() {
    for (const c of this.list) this.hide(c);
    for (const v of this.pool) this.kill(v);
    this.pool = [];
    this.flow = this.guest = this.race = null;
  }
  get list() { return this.race ? this.race.cars : this.flow ? (this.guest ? [...this.guest.cars.values(), ...this.flow.cars] : this.flow.cars) : []; }

  // ---------- машины на экране ----------
  paintOf(c) { return c.taxi ? TAXI : COLORS[Math.floor(c.tint * COLORS.length) % COLORS.length]; }
  show(c) {
    if (c.car || this.made) return !!c.car;
    if (!hasModel(c.model)) {
      const has = MODELS.filter(hasModel);
      if (!has.length) return false;
      c.model = has[c.id % has.length]; // нужная ещё едет по сети — берём готовую
    }
    const paint = this.paintOf(c), key = c.model + paint, k = this.pool.findIndex((v) => v.key === key);
    if (k >= 0) c.car = this.pool.splice(k, 1)[0];
    else {
      this.made = true; // не больше одной новой машины за кадр
      const car = createCar(PAINTS[paint].hex, c.model, { paint, flag: 'none', plate: randomPlate(), tune: {} });
      car.key = key;
      car.traffic = true;
      if (c.taxi) car.body.add(taxiSign(car.hood));
      c.car = car;
    }
    c.car.setDents(0);
    c.car.group.visible = true;
    this.scene.add(c.car.group);
    return true;
  }
  kill(v) {
    this.scene.remove(v.group);
    v.group.traverse((o) => { if (o.material === signMat) o.parent.remove(o); });
    disposeCar(v.group, v);
  }
  hide(c) {
    if (!c.car) return;
    this.scene.remove(c.car.group);
    this.pool.push(c.car);
    c.car = null;
    while (this.pool.length > 10) this.kill(this.pool.shift());
  }

  // ---------- кадр ----------
  // o: { eye, others, want, cam, night, lights, me, near: [{ id, x, z }] — живые игроки }
  update(dt, now, o) {
    const F = this.flow;
    if (!F) return;
    this.made = false;
    // чей поток показываем: из тех, кто рядом, — у кого номер меньше
    const close = o.near.filter((p) => Math.hypot(p.x - o.eye.x, p.z - o.eye.z) < (this.guest ? SHARE * 1.25 : SHARE)), boss = close.reduce((a, p) => (Number(p.id) < Number(a) ? p.id : a), o.me);
    if (this.guest && (boss !== this.guest.id || now - this.guest.at > 2500)) this.leave();
    this.boss = boss;
    F.want = this.guest ? 0 : Math.round(o.want * this.level);
    if (!this.level && F.cars.length) for (const c of [...F.cars]) this.hide(c), F.drop(c);
    const had = new Set(F.cars);
    F.step(dt, now, o.eye, o.others);
    for (const c of had) if (c.gone) this.hide(c);
    if (this.guest) this.follow(dt, now);
    for (const c of this.list) {
      if (!this.show(c)) continue;
      const v = c.car, d = Math.hypot(c.x - o.cam.x, c.z - o.cam.z);
      v.group.position.set(c.x, c.y, c.z);
      v.group.rotation.set(c.pitch || 0, c.yaw, 0, 'YXZ');
      setCarDetail(v, d);
      const h = c.P ? Math.atan2(Math.sin((c.P[c.n + 2]?.h ?? c.yaw) - c.yaw), Math.cos((c.P[c.n + 2]?.h ?? c.yaw) - c.yaw)) : 0;
      if (d < 130) {
        animateCar(v, dt, c.v, h * 0.9, false, c.brake);
        setTurn(v, c.sig, now + c.id * 97);
      }
      v.beams.visible = o.lights && d < 110;
    }
  }
  // ---------- гонка ----------
  // seed — время старта заезда; null — потока нет
  setRace(track, seed) {
    if (seed === (this.race?.seed ?? null) && (!this.race || this.race.track === track)) return;
    this.stop();
    if (seed !== null) this.race = new RaceFlow(track, seed);
  }
  updateRace(dt, now, cam) {
    this.made = false;
    const k = Math.exp(-dt * 0.7);
    for (const c of this.race.cars) (c.kx *= k), (c.kz *= k); // после удара машина возвращается на своё место
    for (const c of this.race.set((now - this.race.seed) / 1000)) {
      const d = Math.hypot(c.x - cam.x, c.z - cam.z);
      if (d > 420) { this.hide(c); continue; }
      if (!this.show(c)) continue;
      c.car.group.position.set(c.x, c.y, c.z);
      c.car.group.rotation.set(c.pitch, c.yaw, 0, 'YXZ');
      setCarDetail(c.car, d);
      if (d < 150) animateCar(c.car, dt, c.v, 0, false, c.brake), setTurn(c.car, c.sig, now);
      c.car.beams.visible = d < 120 && !!this.race.track.under(c.i)?.dark;
    }
  }
  // те, кого надо учесть в столкновениях и тенях
  get shown() { return this.list.filter((c) => c.car); }
  hit(c, force, nx, nz) {
    if (c.P) this.flow?.hit(c, force, nx, nz);
    else (c.kx = Math.max(-2, Math.min(2, (c.kx || 0) - nx * force * 0.05))), (c.kz = Math.max(-2, Math.min(2, (c.kz || 0) - nz * force * 0.05)));
    c.dents = hitDents(c.dents || 0, Math.sin(c.yaw) * nx + Math.cos(c.yaw) * nz, Math.cos(c.yaw) * nx - Math.sin(c.yaw) * nz, force);
    c.car?.setDents(c.dents);
  }

  // ---------- общий поток ----------
  // раз в четверть секунды рассказываем соседям о своих машинах: [номер, x, z, y, курс, скорость, вид, огни]
  pack(now, o) {
    if (!this.flow || this.guest || now - this.sendAt < 250 || !o.near.some((p) => Math.hypot(p.x - o.eye.x, p.z - o.eye.z) < SHARE * 1.3)) return null;
    this.sendAt = now;
    const r = (v, k) => Math.round(v * k) / k;
    return this.flow.cars.slice(0, 24).map((c) => [c.id, r(c.x, 100), r(c.z, 100), r(c.y, 100), r(c.yaw, 1000), r(c.v, 10), MODELS.indexOf(c.model) * 100 + (c.taxi ? 50 : Math.floor(c.tint * COLORS.length)), c.sig + (c.brake ? 4 : 0)]);
  }
  take(id, list, now) {
    if (!this.flow || !this.level || id !== this.boss || !Array.isArray(list)) return;
    if (!this.guest) {
      this.guest = { id, at: now, cars: new Map() };
      for (const c of [...this.flow.cars]) this.hide(c), this.flow.drop(c); // свои машины уступают место общим
    }
    const G = this.guest, alive = new Set();
    G.at = now;
    for (const [n, x, z, y, yaw, v, look, sig] of list) {
      alive.add(n);
      let c = G.cars.get(n);
      if (!c) G.cars.set(n, (c = { id: n, x, z, y, yaw, model: MODELS[Math.floor(look / 100)] || 'sedan', taxi: look % 100 === 50, tint: ((look % 100) % 50) / COLORS.length + 0.01, vx: 0, vz: 0, kx: 0, kz: 0 }));
      Object.assign(c, { to: [x, z, y, yaw], v, sig: sig & 3, brake: sig > 3, at: now });
    }
    for (const [n, c] of G.cars) if (!alive.has(n)) this.hide(c), G.cars.delete(n);
  }
  follow(dt, now) {
    for (const c of this.guest.cars.values()) {
      // едем сами по последней скорости, а ошибку убираем плавно
      const [x, z, y, yaw] = c.to, go = Math.min(0.6, (now - c.at) / 1000) * c.v, k = 1 - Math.exp(-dt * 7);
      c.vx = Math.sin(c.yaw) * c.v, c.vz = Math.cos(c.yaw) * c.v;
      c.kx *= Math.exp(-dt * 0.6), c.kz *= Math.exp(-dt * 0.6);
      const tx = x + Math.sin(yaw) * go + c.kx, tz = z + Math.cos(yaw) * go + c.kz;
      if (Math.hypot(tx - c.x, tz - c.z) > 25) (c.x = tx), (c.z = tz);
      c.x += c.vx * dt + (tx - c.x - c.vx * dt) * k;
      c.z += c.vz * dt + (tz - c.z - c.vz * dt) * k;
      c.y += (y - c.y) * k;
      c.yaw += Math.atan2(Math.sin(yaw - c.yaw), Math.cos(yaw - c.yaw)) * k;
    }
  }
  leave() {
    for (const c of this.guest.cars.values()) this.hide(c);
    this.guest = null;
  }
}
