// Менеджер качества на придуманных устройствах: спускается по порядку, не дёргается, возвращается. node tests/quality.mjs
import { Quality, LEVELS, CUTS } from '../public/js/quality.js';
const out = [], ok = (c, t, x = '') => (out.push(!!c), console.log(c ? 'OK  ' : 'FAIL', t, x));
const store = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)) }; };
// цена кадра в мс для устройства силы power: чем ниже профиль, тем дешевле
const cost = (q, power) => ((q.cheap ? 5 : 9) + { off: 0, low: 3, medium: 4, high: 8, ultra: 14 }[q.cl] + (q.sh ? 3 : 0) + q.pr * q.scale * 4 + q.far * 3 + q.veg * 0.03 + q.fx) * power;
const play = (Q, power, sec, vsync = 16.67) => { let ch = 0; const seen = []; Q.onChange = (q) => (ch++, seen.push(Q.cut)); for (let t = 0; t < sec; ) { const ms = Math.ceil(cost(Q.now(), power) / vsync - 0.02) * vsync; Q.tick(ms / 1000); t += ms / 1000; } return { ch, seen, ms: cost(Q.now(), power) }; };
let Q = new Quality({ store: store(), coarse: false, safe: false, onChange() {} });
ok(Q.name === 'mid' && Q.cut === 0, 'первый запуск — безопасный профиль', Q.label);
let r = play(Q, 0.45, 120); ok(Q.name === 'high' && Q.cut === 0, 'сильное устройство поднимается до «Баланд» само', `${Q.label}, перемен ${r.ch}`);
Q = new Quality({ store: store(), coarse: true, safe: false, onChange() {} });
r = play(Q, 1.5, 240); ok(Q.cut > 0 && r.ms < 34 && r.ch < 16, 'слабое устройство спускается до ровных кадров', `${Q.label}, ${r.ms.toFixed(0)} мс, перемен ${r.ch}`);
ok(r.seen.every((c, i) => !i || Math.abs(c - r.seen[i - 1]) <= 10), 'ступени по одной', r.seen.join(' '));
const late = play(Q, 1.5, 300).ch; ok(late <= 6, 'дальше не дёргается', late + ' перемен за 5 минут');
// батарея держит 30 кадров, что ни убирай
Q = new Quality({ store: store(), coarse: false, safe: false, onChange() {} });
const lock = () => { let n = 0; Q.onChange = () => n++; for (let t = 0; t < 120; t += 0.0333) Q.tick(0.0333); return n; }; lock();
ok(Q.cut <= 1, 'экономия заряда (ровно 30 к/с): картинку зря не портит', Q.label);
Q = new Quality({ store: store(), coarse: false, safe: false, onChange() {} }); Q.set('ultra'); play(Q, 1.2, 200);
ok(Q.pick === 'ultra' && !Q.now().cheap, 'выбор игрока сохраняется, простые материалы ему не навязываем', Q.label);
ok(CUTS[0][0] === 'облака' && CUTS.findIndex((c) => c[0] === 'чёткость') > CUTS.findIndex((c) => c[0] === 'тени'), 'первыми уходят облака, чёткость — после теней');
const s = store(); s.setItem('nr_gfx', 'extreme'); ok(new Quality({ store: s, onChange() {} }).pick === 'ultra', 'настройка прежней версии понята');
ok(new Quality({ store: store(), safe: true, onChange() {} }).name === 'min' && LEVELS.min.cl === 'off', 'режим после сбоя графики — минимальный');
console.log('ИТОГО', out.filter(Boolean).length, 'из', out.length); process.exit(out.every(Boolean) ? 0 : 1);
