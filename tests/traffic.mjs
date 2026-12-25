// Городской поток без графики: дистанция, красный свет, полосы, отсутствие пробок. node tests/traffic.mjs [минут]
import fs from 'node:fs';
import { loadDushanbe } from '../public/js/dushanbe.js';
import { OpenTrack } from '../public/js/open.js';
import { Flow, greenGroup } from '../public/js/flow.js';
const T = new OpenTrack(await loadDushanbe(JSON.parse(fs.readFileSync('public/maps/dushanbe.json', 'utf8')))), MIN = Number(process.argv[2]) || 6;
let seed = 7, good = 0, all = 0;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646, ok = (n, v, i = '') => (all++, v && good++, console.log(v ? 'OK  ' : 'FAIL', n, i));
const SPOTS = [['Рӯдакӣ', 131, 17], ['Исмоили Сомонӣ', 34, -565], ['жилой квартал', 320, 250], ['окраина', 1107, 1579]];
let crash = 0, pairs = 0, red = 0, passed = 0, offRoad = 0, checks = 0, jump = 0, close = 0, km = 0, wrong = 0, spawnSeen = 0, long = 0, born = 0, lanes = 0, moving = 0, total = 0;
const ex = [];
for (const [name, x, z] of SPOTS) {
  const F = new Flow(T, rnd), eye = { x, z, hx: 0, hz: 1, v: 0 };
  F.want = 18;
  const last = new Map(), dt = 1 / 30;
  for (let k = 0; k < (MIN * 60) / SPOTS.length / dt; k++) {
    const now = k * dt * 1000;
    eye.hx = Math.sin(now / 9000), eye.hz = Math.cos(now / 9000);
    F.step(dt, now, eye);
    for (const c of F.cars) {
      const p = last.get(c.id);
      if (!p) { const D = Math.hypot(c.x - x, c.z - z); if (D < 150 && ((c.x - x) * eye.hx + (c.z - z) * eye.hz) / D > 0.3) spawnSeen++; }
      else {
        const d = Math.hypot(c.x - p.x, c.z - p.z);
        km += d / 1000;
        if (d > 25 * dt + 0.12) jump++, ex.length < 4 && ex.push(`скачок ${d.toFixed(2)} ${c.x.toFixed(0)},${c.z.toFixed(0)}`);
        // проезд стоп-линии на красный
        const st = p.st;
        if (st?.sig && c.s - c.len * -0.5 > st.s + 0.8 && p.s + c.len * 0.5 <= st.s + 0.8) (passed++, greenGroup(now) !== st.grp && greenGroup(now - 3200) !== st.grp && (red++, ex.push(`красный v ${c.v.toFixed(1)} s ${(c.s + c.len / 2 - st.s).toFixed(1)} ${c.why} stun ${c.stun}`)));
      }
      last.set(c.id, { x: c.x, z: c.z, s: c.s, st: c.stops[0] && { ...c.stops[0] } });
      if (c.stuck > 20) long++;
    }
    if (k % 15) continue;
    for (const c of F.cars) {
      total++; if (c.v > 1) moving++;
      checks++;
      const o = T.refY; T.refY = c.y; const n = T.onto(c.x, c.z); T.refY = o;
      if (!n || Math.abs(n.off) > n.R.half + 0.6 && !T.crossR[n.i]) offRoad++, ex.length < 8 && ex.push(`вне дороги ${c.x.toFixed(0)},${c.z.toFixed(0)}`);
      else if (n && !T.crossR[n.i] && !c.stops.some((s) => s.s < c.s + 4)) { const dir = Math.sin(c.yaw) * n.t.x + Math.cos(c.yaw) * n.t.z; if (n.R.one ? dir < -0.5 : dir * n.off > 0.9 && Math.abs(c.lat) < 0.5) wrong++, ex.filter((e) => e.startsWith('сторона')).length < 8 && ex.push(`сторона ${c.x.toFixed(0)},${c.z.toFixed(0)} дор ${T.road[n.i]} поперёк ${n.off.toFixed(1)}/${n.R.half} dir ${dir.toFixed(2)} одн ${n.R.one} едет по ${T.road[c.q.i]}`); }
      for (const q of F.cars) if (q.id > c.id && Math.abs(q.y - c.y) < 2) {
        const D = Math.hypot(q.x - c.x, q.z - c.z);
        if (D < 12) pairs++;
        // пересеклись ли два прямоугольника (капсулы 1,9 м шириной)
        const s = Math.sin(c.yaw), e = Math.cos(c.yaw), a = Math.abs((q.x - c.x) * s + (q.z - c.z) * e), b = Math.abs((q.x - c.x) * e - (q.z - c.z) * s), same = Math.abs(Math.cos(q.yaw - c.yaw)) > 0.8;
        if (same ? a < (c.len + q.len) / 2 - 0.2 && b < 1.7 : D < 2.2) crash++, ex.length < 12 && ex.push(`касание ${name} ${c.x.toFixed(0)},${c.z.toFixed(0)} ${c.why}/${q.why}`);
      }
    }
  }
  born += F.stats.born; lanes += F.stats.laneChanges;
  console.log(`${name}: машин ${F.cars.length}, появилось ${F.stats.born}, перестроений ${F.stats.laneChanges}, разборов затора ${F.stats.stuck}`);
}
// игрок встал посреди полосы: поток останавливается, а не едет сквозь
{
  const F = new Flow(T, rnd), i = T.nearestGlobal(131, 17).best, R = T.roads[T.road[i]], c = (F.want = 0, F.add(T.step(i, -9), 1, F.first(T.road[i]))), p = F.lanePoint(T.step(i, 6), 1, F.first(T.road[i])), man = { x: p[0], y: p[1], z: p[2], vx: 0, vz: 0 };
  let min = 1e9;
  for (let k = 0; k < 30 * 12; k++) { F.step(1 / 30, k * 33, { x: c.x, z: c.z, hx: 0, hz: 1, v: 0 }, [man]); min = Math.min(min, Math.hypot(c.x - man.x, c.z - man.z)); }
  ok('перед стоящим игроком тормозит или объезжает', min > 2.1, `${min.toFixed(1)} м, полос ${R.lanes}`);
}
ok('машины не проходят друг сквозь друга', crash <= checks * 0.0005, `${crash} касаний на ${checks} проверок, близких пар ${pairs}`);
ok('на красный не едут', red === 0, `${red} из ${passed} проездов светофора`);
ok('едут по дороге', offRoad <= checks * 0.002, `${offRoad} из ${checks}`);
ok('по своей стороне', wrong <= checks * 0.004, `${wrong} из ${checks}`);
ok('без скачков', jump === 0, String(jump));
ok('не появляются на глазах', spawnSeen === 0, String(spawnSeen));
ok('нет вечных пробок', moving / total > 0.45 && long < checks * 0.3, `едут ${((moving / total) * 100).toFixed(0)} %, долгих стоянок ${long}`);
console.log(`проехали ${km.toFixed(1)} км`, ex.join(' | '));
console.log(`ИТОГО ${good} из ${all}`);
process.exit(good === all ? 0 : 1);
