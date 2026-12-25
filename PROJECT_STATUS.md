# Состояние проекта

Точка восстановления до больших изменений: тег `before-tojikiston-rp` (`4b05fe8`).

## Как устроено
- `public/js/lang.js`, `lang-data.js`, `public/lang/*.json`: языки. Ключ словаря это русский текст, `tr('...')` или tr`...`.
- `public/js/walker.js`: персонаж, его скелет, движения, столкновения, камера. Встраивание в `main.js`, раздел «пешком».
- `public/js/dushanbe.js`: город из `public/maps/dushanbe.json`. Общий движок мира `open.js` и `openworld.js` принимает описание карты (`def`).
- `scripts/import-dushanbe.py`: перевод данных OpenStreetMap и SRTM в файл города.
- Комнаты сервера: `FREE` это Залив Аврора, `DUSH` это Душанбе. Пеший игрок шлёт в `state` поле `w`: где стоит его машина.

- `account.js` (сервер) и `public/js/account.js`: аккаунты и кошелёк. SQL в `db/`. Ключи только в окружении Render.
- `public/index.html`: загрузчик до игры. `public/sw.js`: кэш, версию подставляет сервер.
- Метка `//nr-end` в конце `game.js`: по ней загрузчик видит, что файл пришёл целиком.

## После правок
1. `npm run build` (файл `public/dist/game.js` хранится в git).
2. Проверить игру локально: `npm start`.
3. Отправка в `main` сразу публикует сайт на Render.

## Дальше
Смотри [ROADMAP.md](ROADMAP.md). Для версий с базой данных нужен аккаунт владельца.
