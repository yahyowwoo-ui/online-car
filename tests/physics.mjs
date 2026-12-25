// Физика машин числами: разгон, торможение, поворот, устойчивость, приводы и одинаковость при разной частоте кадров.
// node tests/physics.mjs
import * as THREE from 'three';
import { CarPhysics, animateCar, SUSPENSION } from '../public/js/car.js';
import { CHASSIS, CAR_STATS, PLAIN, MODES, strike, inertiaOf } from '../public/js/drive.js';
let bad = 0;
const ok = (n, c, x = '') => { console.log((c ? 'OK   ' : 'FAIL ') + n, x); if (!c) bad++; };
// ровная бесконечная площадка: проверяем саму машину, а не карту
const t = new THREE.Vector3(0, 0, 1), s = new THREE.Vector3(1, 0, 0);
const flat = { free: true, grip: 1, N: 1, seg: 4, curv: [0], face: (p) => p, project: () => ({ i: 0, off: 0, along: 0, y: 0, slope: 0, t, s, cross: true }), heightAt: () => 0, edgeAt: () => 1e6, splitAt: () => 0, padAt: () => false, isCurb: () => false, hitCar: () => [], rampNear: () => null };
const make = (id, mode, dt = 1 / 120) => { const p = new CarPhysics(); p.reset(new THREE.Vector3(), 0); p.chassis = CHASSIS[id]; p.spec = { ...PLAIN, ...CAR_STATS[id] }; p.mode = mode; p.help = MODES[mode].help; return p; };
const H = 1 / 120;
const rows = [];
for (const id of Object.keys(CHASSIS)) for (const mode of ['easy', 'sim']) {
  let p = make(id, mode), t100 = 0, d = 0, up = 0;
  for (let k = 0; k < 120 * 60; k++) { const g = p.gear; p.update(H, { up: true }, flat); if (p.gear > g) up++; if (!t100 && p.fwd > 27.78) t100 = k * H; if (!Number.isFinite(p.fwd)) break; }
  const top = p.fwd, straight = Math.abs(p.pos.x);
  p = make(id, mode); p.vz = p.fwd = 27.78; for (let k = 0; k < 1200 && p.fwd > 0.05; k++) p.update(H, { down: true }, flat), (d = p.pos.z);
  // установившийся поворот на 20 м/с
  p = make(id, mode); p.vz = p.fwd = 20; let ay = 0, spun = 0; for (let k = 0; k < 480; k++) { p.update(H, { up: p.fwd < 20, steer: 1 }, flat); if (k > 240) ay = Math.max(ay, Math.abs(p.yawV * p.fwd)); spun = Math.max(spun, Math.abs(Math.atan2(p.lat, Math.max(1, p.fwd)))); }
  rows.push([id, mode, CHASSIS[id].drv, t100.toFixed(1) + ' с', (top * 3.6).toFixed(0) + ' км/ч', d.toFixed(1) + ' м', (ay / 9.81).toFixed(2) + ' g', (spun * 57.3).toFixed(0) + '°', up]);
  ok(`${id} ${mode}: едет прямо, числа конечны`, straight < 0.5 && Number.isFinite(top) && top > 40, straight.toFixed(3));
}
console.log('машина режим привод 0–100 максимум тормозной_путь_со_100 поворот занос передач');
for (const r of rows) console.log(r.join('  '));
// стоит без газа — не ползёт и не дрожит
for (const mode of Object.keys(MODES)) { const p = make('coupe', mode); for (let k = 0; k < 1200; k++) p.update(H, {}, flat); ok(`${mode}: без газа стоит на месте`, Math.hypot(p.pos.x, p.pos.z) < 1e-6 && Math.abs(p.yawV) < 1e-6); }
// задний ход и руль на месте
for (const mode of ['easy', 'sim']) { const p = make('sedan', mode); for (let k = 0; k < 360; k++) p.update(H, { down: true }, flat); ok(`${mode}: задний ход`, p.fwd < -5 && p.pos.z < -5, p.fwd.toFixed(1)); for (let k = 0; k < 600; k++) p.update(H, {}, flat); ok(`${mode}: накатом останавливается`, Math.abs(p.fwd) < 6, p.fwd.toFixed(2)); }
// приводы в симуляторе: газ в пол в повороте. Задний скользит кормой, передний уходит наружу
const slip = (id, drv) => { const p = make(id, 'sim'); p.chassis = { ...CHASSIS[id], drv }; p.vz = p.fwd = 9; let m = 0, yaw = 0; for (let k = 0; k < 300; k++) { p.update(H, { up: true, steer: 1 }, flat); m = Math.max(m, -Math.atan2(p.lat, Math.max(1, p.fwd))); } yaw = p.yaw; return [m, yaw]; };
const [rw, ry] = slip('coupe', 'RWD'), [fw, fy] = slip('coupe', 'FWD'), [aw] = slip('coupe', 'AWD');
ok('привод меняет поведение: RWD скользит сильнее FWD', rw > fw + 0.02, `RWD ${(rw * 57.3).toFixed(1)}° AWD ${(aw * 57.3).toFixed(1)}° FWD ${(fw * 57.3).toFixed(1)}°; поворот ${ry.toFixed(2)} и ${fy.toFixed(2)} рад`);
// ручник в симуляторе срывает заднюю ось, но машину можно поймать
{ const p = make('coupe', 'sim'); p.vz = p.fwd = 18; for (let k = 0; k < 90; k++) p.update(H, { steer: 1, handbrake: true }, flat); const b = Math.abs(Math.atan2(p.lat, p.fwd)); for (let k = 0; k < 360; k++) p.update(H, { up: k > 60, steer: 0 }, flat); ok('ручник даёт занос, отпустил — машина выравнивается', b > 0.15 && Math.abs(Math.atan2(p.lat, Math.max(1, p.fwd))) < 0.12 && p.fwd > 3, `${(b * 57.3).toFixed(0)}° → ${(Math.atan2(p.lat, Math.max(1, p.fwd)) * 57.3).toFixed(1)}°, ${p.fwd.toFixed(1)} м/с`); }
// ручная коробка: отсечка и защита
{ const p = make('sport', 'sport'); p.manual = true; for (let k = 0; k < 600; k++) p.update(H, { up: true }, flat); const v1 = p.fwd; ok('ручная: на первой упирается в отсечку', p.gear === 1 && v1 < 14.5, v1.toFixed(1)); p.shift(1); for (let k = 0; k < 600; k++) p.update(H, { up: true }, flat); ok('вторая едет быстрее', p.fwd > v1 + 6, p.fwd.toFixed(1)); ok('с большой скорости на первую не пускает', !p.shift(-1) && p.gear === 2); }
// мокрая дорога
{ const wet = { ...flat, grip: 0.72 }, run = (tr) => { const p = make('sedan', 'sim'); p.vz = p.fwd = 27.78; for (let k = 0; k < 1800 && p.fwd > 0.05; k++) p.update(H, { down: true }, tr); return p.pos.z; }, a = run(flat), b = run(wet); ok('на мокром тормозной путь длиннее', b > a * 1.2, `${a.toFixed(1)} → ${b.toFixed(1)} м`); }
// частота кадров: шаг физики один и тот же
{ const R = {}; for (const mode of ['easy', 'sim']) { for (const fps of [30, 45, 60, 90, 120, 144]) { const p = make('coupe', mode); let acc = 0, steps = 0; for (let f = 0; steps < 1200; f++) { acc += 1 / fps; while (acc >= H - 1e-9 && steps < 1200) { p.update(H, { up: steps < 900, steer: steps > 400 && steps < 700 ? 0.5 : 0 }, flat); acc -= H; steps++; } } (R[mode] ??= []).push(Math.hypot(p.pos.x, p.pos.z)); } ok(`${mode}: 30–144 к/с дают один путь`, Math.max(...R[mode]) - Math.min(...R[mode]) < 1e-6, R[mode][0].toFixed(2) + ' м'); } }
// подвеска: клевок, приседание, крен, один бордюр, покой
{ const mk = (model) => ({ group: new THREE.Group(), body: Object.assign(new THREE.Group(), { visible: false }), ride: 0, model, plant: [0, 0, 0, 0], hubs: [], flames: [] });
  const drive = (car, n, sp, yaw = () => 0, plant) => { let mx = [0, 0, 0, 0]; for (let k = 0; k < n; k++) { car.group.rotation.y = yaw(k); if (plant) car.plant = plant(k); animateCar(car, 1 / 60, sp(k), 0, false, false); const q = car._susp; mx = [Math.min(mx[0], q.p), Math.max(mx[1], q.p), Math.max(mx[2], Math.abs(q.r)), Math.max(mx[3], Math.abs(q.h))]; } return mx; };
  let c = mk('coupe'); const go = drive(c, 60, (k) => k * 0.2); c = mk('coupe'); const br = drive(c, 60, (k) => 30 - k * 0.45); ok('разгон — приседает, торможение — клюёт', go[0] < -0.01 && br[1] > 0.02, `${(go[0] * 57.3).toFixed(1)}° и ${(br[1] * 57.3).toFixed(1)}°`);
  const lean = (m) => { const q = mk(m); return drive(q, 90, () => 20, (k) => k * 0.012)[2]; }; ok('джип кренится сильнее спортивной', lean('jeep') > lean('sport') * 1.5, `${(lean('jeep') * 57.3).toFixed(1)}° и ${(lean('sport') * 57.3).toFixed(1)}°`);
  c = mk('coupe'); const kerb = drive(c, 40, () => 10, undefined, (k) => [k > 10 ? 0.1 : 0, 0, 0, 0]); ok('одно колесо на бордюре наклоняет кузов по диагонали', kerb[2] > 0.01 && Math.min(kerb[0], -kerb[1]) < -0.005, `крен ${(kerb[2] * 57.3).toFixed(1)}°`);
  drive(c, 240, () => 0, undefined, () => [0, 0, 0, 0]); const q = c._susp; ok('после толчка успокаивается, не дрожит', Math.abs(q.h) + Math.abs(q.p) + Math.abs(q.r) < 1e-3, (Math.abs(q.h) + Math.abs(q.p) + Math.abs(q.r)).toExponential(1)); }
// удары: точка касания важна, энергия не появляется из ничего, стоящая машина отлетает
{ const K = CHASSIS.coupe, car = (o) => ({ x: 0, z: 0, vx: 0, vz: 20, w: 0, m: K.m, i: inertiaOf(K), ...o }), E = (...l) => l.reduce((e, b) => e + b.m * (b.vx ** 2 + b.vz ** 2 + b.i * b.w ** 2), 0);
  let A = car(); strike(A, null, { x: 0, z: 2.3, nx: 0, nz: 1 }); ok('стена прямо: останавливает, не крутит', Math.abs(A.w) < 1e-9 && A.vz <= 0 && A.vz > -5, A.vz.toFixed(1));
  A = car(); strike(A, null, { x: 0.97, z: 2.3, nx: 0, nz: 1 }); ok('столб углом: закручивает в сторону удара', A.w > 1 && A.vz > 0, `${A.w.toFixed(1)} рад/с, осталось ${A.vz.toFixed(1)} м/с`);
  A = car(); const B = car({ z: 4.6, vz: 0 }), e0 = E(A, B), p0 = A.m * A.vz; strike(A, B, { x: 0.3, z: 2.3, nx: 0, nz: 1 }); ok('стоящая машина отлетает, импульс сохраняется', B.vz > 8 && Math.abs(A.m * A.vz + B.m * B.vz - p0) < 1e-6 * p0 && E(A, B) < e0, `${A.vz.toFixed(1)} и ${B.vz.toFixed(1)} м/с`);
  let worst = 0; for (let k = 0; k < 5000; k++) { const r = (q) => (Math.random() - 0.5) * q, a = r(6.28), P = car({ vx: r(60), vz: r(60), w: r(6) }), Q = car({ x: r(5), z: r(5), vx: r(60), vz: r(60), w: r(6), m: 1000 + Math.random() * 1500 }), e = E(P, Q); strike(P, Q, { x: r(4), z: r(4), nx: Math.sin(a), nz: Math.cos(a) }); worst = Math.max(worst, E(P, Q) / e); } ok('5000 случайных ударов: энергия не растёт', worst < 1 + 1e-9, worst.toFixed(4)); }
console.log(bad ? 'ОШИБОК: ' + bad : 'ВСЁ ХОРОШО'); process.exit(bad ? 1 : 0);
