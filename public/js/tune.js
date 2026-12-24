import { tr } from './lang.js';
// Тюнинг: что можно поменять в машине. Один список для игры, гаража и сервера (здесь нет ни three.js, ни страницы).
// Первый вариант — заводской: его не храним и не шлём по сети.
export const COLORS = {
  white: 0xf4f4f0, silver: 0xc8ccd2, black: 0x15171b, gold: 0xd9a531, bronze: 0x9a6a3a, red: 0xd8232b, orange: 0xff7a1a, yellow: 0xffc91f, green: 0x23a94d, blue: 0x2464e0, cyan: 0x25c8e8, violet: 0x8a3ff0, pink: 0xff4f9a,
};
export const TUNE = {
  rim: { name: tr('Диски'), kind: 'chips', look: 'side', list: { stock: tr('Свои'), sport: tr('Игрек'), coupe: tr('Пять лучей'), hatch: tr('Двойные'), sedan: tr('Веер'), police: tr('Шесть лучей'), jeep: tr('Бездорожье'), bus: tr('Ретро') } },
  rimCol: { name: tr('Цвет дисков'), kind: 'color', look: 'side', list: ['stock', 'silver', 'white', 'black', 'gold', 'bronze', 'red', 'blue', 'green'] },
  cal: { name: tr('Суппорты'), kind: 'color', look: 'side', list: ['stock', 'red', 'yellow', 'orange', 'green', 'blue', 'violet', 'black'] },
  fin: { name: tr('Покрытие'), kind: 'chips', look: 'front', list: { stock: tr('Лак'), metal: tr('Металлик'), pearl: tr('Перламутр'), matte: tr('Матовая'), carbon: tr('Карбон'), chrome: tr('Хром') } },
  st: { name: tr('Наклейка'), kind: 'chips', look: 'front', list: { stock: tr('Нет'), stripes: tr('Полосы'), wave: tr('Волна'), flame: tr('Пламя'), check: tr('Шашки'), atlas: tr('Атлас'), two: tr('Двухцветная') } },
  stCol: { name: tr('Цвет наклейки'), kind: 'color', look: 'front', list: ['white', 'black', 'red', 'orange', 'yellow', 'green', 'cyan', 'blue', 'violet', 'pink'] },
  sp: { name: tr('Спойлер'), kind: 'chips', look: 'rear', list: { stock: tr('Свой'), none: tr('Нет'), duck: tr('Утиный хвост'), wing: tr('Крыло'), race: tr('Гоночный') } },
  tint: { name: tr('Тонировка'), kind: 'chips', look: 'side', list: { stock: tr('Обычная'), clear: tr('Прозрачная'), dark: tr('Тёмная') } },
  ride: { name: tr('Посадка'), kind: 'chips', look: 'side', list: { stock: tr('Обычная'), low: tr('Низкая'), high: tr('Высокая') } },
  neon: { name: tr('Неон'), kind: 'color', look: 'rear', list: ['stock', 'cyan', 'blue', 'violet', 'pink', 'red', 'orange', 'yellow', 'green', 'white'] },
  fire: { name: tr('Огонь нитро'), kind: 'color', look: 'rear', list: ['stock', 'cyan', 'blue', 'violet', 'pink', 'red', 'green', 'white'] },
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
