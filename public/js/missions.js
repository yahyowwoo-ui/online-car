// Испытания открытого мира: где стоят и сколько нужно на звёзды. Файл общий: по нему игра ставит столбы,
// а сервер (missions.json, собирает scripts/bake-missions.mjs) проверяет, что игрок правда там проехал.
import * as THREE from 'three';
import { tr } from './lang.js';

const rnd = (n) => { const s = Math.sin(n * 91.7 + 3.1) * 43758.5; return s - Math.floor(s); };
// speed — радар на дороге, drift — участок заноса, sprint — заезд на время, drag — разгон по прямой
const EVENTS = [
  { id: 's1', type: 'speed', name: tr('Радар «Большой проспект»'), at: [560, 400], goal: [110, 150, 190] },
  { id: 's2', type: 'speed', name: tr('Радар «Мост»'), at: [-1480, 935], goal: [150, 190, 225] },
  { id: 's3', type: 'speed', name: tr('Радар «Западное шоссе»'), at: [-1800, 200], goal: [160, 200, 235] },
  { id: 's4', type: 'speed', name: tr('Радар «Северное шоссе»'), at: [560, -335], goal: [160, 200, 235] },
  { id: 's5', type: 'speed', name: tr('Радар «Набережная»'), at: [500, 940], goal: [140, 180, 220] },
  { id: 's6', type: 'speed', name: tr('Радар «Лес»'), at: [1150, -20], goal: [100, 130, 160] },
  { id: 's7', type: 'speed', name: tr('Радар «Полоса»'), at: [-560, 500], goal: [150, 185, 215] },
  { id: 'd1', type: 'drift', name: tr('Дрифт «Шпильки пика»'), from: [-640, -880], to: [-820, -1270], goal: [350, 900, 1800] },
  { id: 'd2', type: 'drift', name: tr('Дрифт «Вершина»'), from: [170, -1500], to: [690, -1240], goal: [350, 900, 1800] },
  { id: 'd3', type: 'drift', name: tr('Дрифт «Спуск»'), from: [650, -1080], to: [700, -540], goal: [350, 900, 1800] },
  { id: 'd4', type: 'drift', name: tr('Дрифт «Каньон»'), from: [-1430, -60], to: [-1080, 40], goal: [250, 700, 1400] },
  { id: 'd5', type: 'drift', name: tr('Дрифт «Портовый»'), from: [900, 735], to: [1620, 640], goal: [250, 700, 1400] },
  { id: 'r1', type: 'sprint', name: tr('Городской спринт'), from: [-240, 805], to: [720, 130], via: [[240, 805], [240, 400]] },
  { id: 'r2', type: 'sprint', name: tr('Подъём на пик'), from: [-700, -560], to: [520, -1330] },
  { id: 'r3', type: 'sprint', name: tr('Вдоль океана'), from: [700, 942], to: [-1740, 560], via: [[-300, 950]] },
  { id: 'r4', type: 'sprint', name: tr('Лесная тропа'), from: [1470, -430], to: [520, -1330], via: [[1330, -1300]] },
  { id: 'r5', type: 'sprint', name: tr('Дно каньона'), from: [-900, 190], to: [-1810, 60], via: [[-1110, -390]] },
  { id: 'r6', type: 'sprint', name: tr('Большое кольцо'), from: [240, 948], to: [-30, 955], via: [[780, 945], [1830, 120], [200, -340], [-1810, 60], [-1080, 1010]] },
  { id: 'g1', type: 'drag', name: tr('Драг 402 м'), from: [-1300, 500], to: [-898, 500] },
];
// испытания Душанбе: на длинных прямых — радары, по проспектам — заезды
function cityEvents(T) {
  const L = [...T.roads].filter((R) => R.name && R.r >= 3).sort((a, b) => b.to - b.from - (a.to - a.from)), out = [], used = new Set();
  for (const R of L) {
    if (used.has(R.name) || out.length > 9) continue;
    used.add(R.name);
    const m = (R.from + R.to) >> 1, p = T.pts[m], a = T.pts[R.from + 4], b = T.pts[R.to - 5], n = out.length;
    if (n < 4) out.push({ id: 'ts' + n, type: 'speed', name: `${tr('Радар')} «${R.name}»`, at: [p.x, p.z], goal: [80, 110, 140] });
    else if (R.to - R.from > 90) out.push({ id: 'tr' + n, type: 'sprint', name: R.name, from: [a.x, a.z], to: [b.x, b.z] });
  }
  return out;
}

export function eventsOf(track) {
  return (track.def.city ? cityEvents(track) : EVENTS).map((e) => {
    const p = (q) => { const i = track.nearestGlobal(...q).best; return i; };
    const o = { ...e };
    if (e.at) (o.i = p(e.at)), (o.pos = track.pts[o.i]);
    else {
      o.pos = track.pts[p(e.from)].clone();
      if (e.type === 'drag') (o.pos.set(e.from[0], 0, e.from[1]), (o.end = new THREE.Vector3(e.to[0], 0, e.to[1])));
      else {
        const stops = [e.from, ...(e.via || []), e.to];
        o.route = [];
        for (let k = 0; k < stops.length - 1; k++) o.route.push(...track.route(...stops[k], ...stops[k + 1]).slice(k ? 1 : 0));
        o.end = track.pts[o.route[o.route.length - 1]];
        o.len = o.route.length * 4;
        if (e.type === 'sprint') {
          // время на медаль считаем по самой трассе: в поворотах медленнее
          let t = 0;
          for (const i of o.route) t += 4 / Math.min(e.id === 'r1' ? 34 : 52, Math.sqrt(27 / Math.max(0.0096, Math.abs(track.curv[i]))) * (track.roads[track.road[i]]?.dirt ? 0.8 : 1));
          o.goal = [t * 1.75, t * 1.42, t * 1.2].map((x) => Math.round(x));
        }
      }
      if (e.type === 'drag') o.goal = [13.5, 12, 11];
    }
    o.pos.y ||= track.groundAt(o.pos.x, o.pos.z);
    return o;
  });
}
export function shardsOf(track) {
  const out = [];
  for (let k = 0; k < 40; k++) {
    let i = Math.floor(rnd(k * 3.7 + 1) * track.N);
    while (track.road[i] < 0 || track.crossR[i]) i = (i + 7) % track.N;
    const off = (rnd(k * 5.1) - 0.5) * 2 * (track.roads[track.road[i]].half - 2), p = track.at(i, off, 1.1);
    out.push({ k, p });
  }
  return out;
}
