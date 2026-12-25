# Ход разработки

Читать первым при продолжении. Дальше: CURRENT_TASK.md, DEVELOPMENT_ROADMAP.md, BUG_TRACKER.md.

## Этап 1 (25.12.2026), версия 3.0.0-alpha.1, ветка `v3`
- COMPLETED: поверхность перекрёстков и въезды в гаражи; физика, режимы, коробка, подвеска; сглаживание между шагами; деревья, тротуары, фасады; погода; панель диагностики; честный статус базы.
- BLOCKED: база и Google. В Render нет `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `GOOGLE_CLIENT_ID`.
- Главные файлы: `public/js/open.js`, `openworld.js`, `drive.js`, `car.js`, `main.js`, `houses.js`, `nature.js`, `grove.js`, `free.js`, `diag.js`, `audio.js`, `account.js`, `server.js`, `tests/physics.mjs`.

## Правила
- `main` публикует сайт сразу. Работать в `v3`, публиковать только с разрешения владельца.
- После правок в `public/js`: `npm run build`, файл `public/dist/game.js` хранится в git.
- Откат сайта: последняя опубликованная версия — коммит `130d510`.
- Скорость мерить от сети: от батареи кадров меньше на 15–25 % у любой версии.
