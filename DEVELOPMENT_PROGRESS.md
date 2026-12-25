# Ход разработки

Читать первым при продолжении. Дальше: CURRENT_TASK.md, DEVELOPMENT_ROADMAP.md, BUG_TRACKER.md.

## Этап 1 (25.12.2026), версия 3.0.0-alpha.1, ветка `v3`
- COMPLETED: поверхность перекрёстков и въезды в гаражи; физика, режимы, коробка, подвеска; сглаживание между шагами; деревья, тротуары, фасады; погода; панель диагностики; честный статус базы.
- BLOCKED: база и Google. В Render нет `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `GOOGLE_CLIENT_ID`.
- Главные файлы: `public/js/open.js`, `openworld.js`, `drive.js`, `car.js`, `main.js`, `houses.js`, `nature.js`, `grove.js`, `free.js`, `diag.js`, `audio.js`, `account.js`, `server.js`, `tests/physics.mjs`.

## Этап 2 (25.12.2026), версия 3.0.0-alpha.2: графика
- COMPLETED: G-01…G-08 из плана. Подробности: PERFORMANCE_REPORT.md, DAMAGE_SYSTEM_REPORT.md.
- COMPLETED: кузова из V3-20 (джип и фургон), B-04, B-05, B-06, B-08, B-09, B-10. Частично: B-01, B-03.
- Новые файлы: `atmo.js` (небо), `clouds.js`, `quality.js`, `damage.js`, `props.js`, `db/002_repair.sql`, `tests/quality.mjs`, `tests/repair.mjs`.
- Перед публикацией: применить `db/002_repair.sql` к проекту `tojikiston-rp`.

## Этап 3 (25.12.2026), версия 3.0.0-alpha.3: живые улицы
- Новые файлы: `flow.js` (логика потока), `traffic.js` (машины на экране и общий поток), `cabin.js`, `missions.js`, `proof.js`, `tests/traffic.mjs`.
- Сверка с большим заданием NEXT GENERATION: этапы 1, 2, 5, 9 в основном сделаны; 3, 4, 6, 7, 13, 14 частично; 8 (здания-достопримечательности), 10 (персонаж и пешеходы), 11 (гараж и автосалон), 12 (звук и меню) впереди.

## Правила
- `main` публикует сайт сразу. Работать в `v3`, публиковать только с разрешения владельца.
- После правок в `public/js`: `npm run build`, файл `public/dist/game.js` хранится в git.
- Откат сайта: последняя опубликованная версия — коммит `130d510`.
- Скорость мерить от сети: от батареи кадров меньше на 15–25 % у любой версии.
