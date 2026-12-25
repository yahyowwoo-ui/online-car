// Доказательства для наград открытого мира. Сервер не верит числу из браузера: он сам видит, где едет машина,
// и засекает проезд радара, старт, финиш, занос и осколки. Награда не больше того, что здесь записано.
// Граница честности: положение машины присылает браузер, поэтому поддельная «поездка» с допустимой скоростью возможна.
let TABLE = {};
try {
  TABLE = require('./missions.json');
} catch (e) {
  console.error('missions.json не прочитан, испытания не оплачиваются:', e.message);
}
const FAST = 115; // м/с: быстрее в игре не ездят
const near = (p, q, r) => (p[0] - q[0]) ** 2 + (p[2] - q[1]) ** 2 < r * r;
const fresh = () => ({ km: 0, drift: 0, p: null, t: 0, ct: 0, odo: 0, slip: 0, win: [], rep: {}, pass: {}, from: {}, done: {}, got: {} });

// одно сообщение о положении. pos — [x, y, z], yaw — куда смотрит нос, ct — время отправки у игрока, now — часы сервера
function seen(x, map, pos, yaw, ct, now) {
  const M = TABLE[map], dt = (now - x.t) / 1000, was = x.p;
  if (map !== x.map) (x.map = map), (x.from = {}), (x.win = []);
  else if (was) {
    const dx = pos[0] - was[0], dz = pos[2] - was[2], d = Math.hypot(dx, dz);
    if (d < FAST * dt + 5) {
      x.km = Math.min(6000, x.km + d);
      x.odo += d;
      // занос считаем той же формулой, что игра: боковая скорость × скорость вперёд
      const step = Math.min(0.5, Math.max(0.05, (ct - x.ct) / 1000 || 0.05)), lat = Math.abs(dx * Math.cos(yaw) - dz * Math.sin(yaw)) / step, fwd = Math.abs(dx * Math.sin(yaw) + dz * Math.cos(yaw)) / step;
      if (lat > 1.5 && lat < 60 && fwd < FAST) {
        const pts = lat * fwd * step * 0.5;
        x.slip += pts;
        x.drift = Math.min(9000, x.drift + pts);
      }
    } else (x.from = {}), (x.win = []); // перенос на другое место: начатый заезд не считается
  }
  x.p = pos.slice();
  x.t = now;
  x.ct = ct;
  // скорость по пути за последнюю секунду с небольшим: сообщения приходят пачками, мгновенная скачет
  x.win.push([now, x.odo]);
  while (x.win.length > 2 && now - x.win[1][0] > 1200) x.win.shift();
  const [t0, o0] = x.win[0], v = now - t0 > 400 ? ((x.odo - o0) / (now - t0)) * 3600 : 0;
  if (!M) return;
  for (const [id, e] of Object.entries(M.events)) {
    if (e.type === 'speed') {
      if (near(pos, e.at, 130)) {
        const q = (x.pass[id] ??= { v: 0, t: 0, on: 0 });
        if (now - q.on > 6000) (q.v = 0), (q.t = 0); // новый проезд
        q.on = now;
        q.v = Math.max(q.v, v);
        if (near(pos, e.at, 40)) q.t = now;
      }
      continue;
    }
    if (near(pos, e.at, 45)) x.from[id] = { t: now, odo: x.odo, slip: x.slip };
    else if (x.from[id] && near(pos, e.to, 45)) {
      const s = x.from[id];
      x.done[id] = { t: now, sec: x.done[id]?.s === s ? x.done[id].sec : (now - s.t) / 1000, way: x.odo - s.odo, slip: x.slip - s.slip, s };
    }
  }
  for (let k = 0; k < M.shards.length; k++) if (near(pos, M.shards[k], 14)) x.got[k] = now;
}

// сколько звёзд сервер готов оплатить: { stars, v } или null — такого заезда не было
function check(x, id, v, now) {
  const shard = /^shard(\d+)$/.exec(id);
  if (shard) return now - (x.got[shard[1]] || 0) < 600e3 ? { stars: 1, v: 0 } : null;
  const e = Object.values(TABLE).map((m) => m.events[id]).find(Boolean);
  if (!e) return null;
  let real = v;
  if (e.type === 'speed') {
    const q = x.pass[id];
    if (!q || now - q.t > 30e3) return null;
    real = Math.min(v, Math.round(q.v * 1.15 + 12)); // запас на рывки связи
  } else {
    const q = x.done[id];
    if (!q || now - q.t > 60e3) return null;
    if (e.type === 'drift') real = Math.min(v, Math.round(q.slip * 1.3 + 40));
    // старт засекаем на выезде из круга в 45 м, поэтому честное время всегда больше нашего
    else if (v < q.sec - 1.5 || q.way < e.len * 0.8 - 90) return null;
    delete x.done[id];
    delete x.from[id];
  }
  const low = e.type === 'sprint' || e.type === 'drag';
  return { stars: e.goal.filter((g) => (low ? real <= g : real >= g)).length, v: real };
}
module.exports = { seen, check, fresh, TABLE };
