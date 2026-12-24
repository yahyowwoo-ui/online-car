// Язык игры. Ключ словаря — русский текст, поэтому непереведённая строка остаётся читаемой.
// tr('Гараж') или tr`Круг ${n}` → в словаре ключ «Круг {0}».
// Словари кладёт lang-data.js (только в браузере): на сервере перевод не нужен, там строки идут как есть.
const store = typeof localStorage === 'undefined' ? null : localStorage;
export const LANGS = { tg: 'Тоҷикӣ', ru: 'Русский' };
export const lang = LANGS[store?.getItem('nr_lang')] ? store.getItem('nr_lang') : 'tg';
const dict = () => globalThis.__nrDict?.[lang] || {};

export function tr(s, ...v) {
  if (typeof s === 'string') return dict()[s] ?? s;
  const key = s.raw.length === 1 ? s[0] : s.reduce((a, p, i) => a + (i ? `{${i - 1}}` : '') + p, '');
  return (dict()[key] ?? key).replace(/\{(\d+)\}/g, (_, i) => v[i]);
}

export function setLang(id) {
  if (!LANGS[id] || id === lang) return;
  store?.setItem('nr_lang', id);
  location.reload(); // тексты собраны при запуске — проще и надёжнее начать заново
}

// страница свёрстана на таджикском; для другого языка меняем надписи по обратному словарю
export function translatePage(root = document.body) {
  document.documentElement.lang = lang;
  if (lang === 'tg') return;
  const back = new Map();
  for (const [ru, tg] of Object.entries(globalThis.__nrDict?.tg || {})) if (!back.has(tg)) back.set(tg, dict()[ru] ?? ru);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) {
    const n = w.currentNode, t = n.data.trim();
    if (t && back.has(t) && !/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)) n.data = n.data.replace(t, back.get(t));
  }
  for (const e of root.querySelectorAll('[aria-label],[placeholder],[title]'))
    for (const a of ['aria-label', 'placeholder', 'title']) if (back.has(e.getAttribute(a))) e.setAttribute(a, back.get(e.getAttribute(a)));
}
