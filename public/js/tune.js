// Тюнинг: что можно поменять в машине. Один список для игры, гаража и сервера (здесь нет ни three.js, ни страницы).
// Первый вариант — заводской: его не храним и не шлём по сети.
export const COLORS = {
  white: 0xf4f4f0, silver: 0xc8ccd2, black: 0x15171b, gold: 0xd9a531, bronze: 0x9a6a3a, red: 0xd8232b, orange: 0xff7a1a, yellow: 0xffc91f, green: 0x23a94d, blue: 0x2464e0, cyan: 0x25c8e8, violet: 0x8a3ff0, pink: 0xff4f9a,
};
export const TUNE = {
  rim: { name: 'Диски', kind: 'chips', look: 'side', list: { stock: 'Свои', sport: 'Игрек', coupe: 'Пять лучей', hatch: 'Двойные', sedan: 'Веер', police: 'Шесть лучей', jeep: 'Бездорожье', bus: 'Ретро' } },
  rimCol: { name: 'Цвет дисков', kind: 'color', look: 'side', list: ['stock', 'silver', 'white', 'black', 'gold', 'bronze', 'red', 'blue', 'green'] },
  cal: { name: 'Суппорты', kind: 'color', look: 'side', list: ['stock', 'red', 'yellow', 'orange', 'green', 'blue', 'violet', 'black'] },
  fin: { name: 'Покрытие', kind: 'chips', look: 'front', list: { stock: 'Лак', metal: 'Металлик', pearl: 'Перламутр', matte: 'Матовая', carbon: 'Карбон', chrome: 'Хром' } },
  st: { name: 'Наклейка', kind: 'chips', look: 'front', list: { stock: 'Нет', stripes: 'Полосы', wave: 'Волна', flame: 'Пламя', check: 'Шашки', atlas: 'Атлас', two: 'Двухцветная' } },
  stCol: { name: 'Цвет наклейки', kind: 'color', look: 'front', list: ['white', 'black', 'red', 'orange', 'yellow', 'green', 'cyan', 'blue', 'violet', 'pink'] },
  sp: { name: 'Спойлер', kind: 'chips', look: 'rear', list: { stock: 'Свой', none: 'Нет', duck: 'Утиный хвост', wing: 'Крыло', race: 'Гоночный' } },
  tint: { name: 'Тонировка', kind: 'chips', look: 'side', list: { stock: 'Обычная', clear: 'Прозрачная', dark: 'Тёмная' } },
  ride: { name: 'Посадка', kind: 'chips', look: 'side', list: { stock: 'Обычная', low: 'Низкая', high: 'Высокая' } },
  neon: { name: 'Неон', kind: 'color', look: 'rear', list: ['stock', 'cyan', 'blue', 'violet', 'pink', 'red', 'orange', 'yellow', 'green', 'white'] },
  fire: { name: 'Огонь нитро', kind: 'color', look: 'rear', list: ['stock', 'cyan', 'blue', 'violet', 'pink', 'red', 'green', 'white'] },
};
export const TUNE_KEYS = Object.keys(TUNE);
const ids = Object.fromEntries(TUNE_KEYS.map((k) => [k, Array.isArray(TUNE[k].list) ? TUNE[k].list : Object.keys(TUNE[k].list)]));
export const tuneIds = (k) => ids[k];
// оставляет только известные варианты; заводские выбрасывает
export function cleanTune(v) {
  const out = {};
  if (v && typeof v === 'object') for (const k of TUNE_KEYS) if (typeof v[k] === 'string' && ids[k].indexOf(v[k]) > 0) out[k] = v[k];
  return out;
}
