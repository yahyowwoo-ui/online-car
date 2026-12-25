// Таблица испытаний для сервера: node scripts/bake-missions.mjs → missions.json. Запускать после правки missions.js или карты.
import fs from 'node:fs';
import { loadDushanbe } from '../public/js/dushanbe.js';
import { OpenTrack } from '../public/js/open.js';
import { eventsOf, shardsOf } from '../public/js/missions.js';
const xz = (p) => [Math.round(p.x * 10) / 10, Math.round(p.z * 10) / 10];
export async function table() {
  const out = {};
  for (const [map, T] of [['bay', new OpenTrack()], ['dushanbe', new OpenTrack(await loadDushanbe(JSON.parse(fs.readFileSync(new URL('../public/maps/dushanbe.json', import.meta.url), 'utf8'))))]]) {
    const ev = {};
    for (const e of eventsOf(T)) ev[e.id] = { type: e.type, at: xz(e.pos), ...(e.end ? { to: xz(e.end) } : {}), ...(e.type === 'sprint' ? { len: e.len } : e.type === 'drag' ? { len: 402 } : {}), goal: e.goal };
    out[map] = { events: ev, shards: shardsOf(T).map((s) => xz(s.p)) };
  }
  return out;
}
if (process.argv[1].endsWith('bake-missions.mjs')) {
  const t = await table();
  fs.writeFileSync('missions.json', JSON.stringify(t) + '\n');
  console.log(Object.entries(t).map(([m, v]) => `${m}: ${Object.keys(v.events).join(' ')} · осколков ${v.shards.length}`).join('\n'));
}
