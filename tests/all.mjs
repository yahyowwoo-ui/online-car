// Все основные проверки одной командой: npm test (от 3 до 5 минут)
// Для части нужны инструменты не из зависимостей игры: playwright (PW=папка) и PGlite (PGLITE=папка).
// Нет инструмента — проверка пропускается, и это видно в итогах.
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { ROOT } from './helpers.mjs';
import { findPlaywright } from './playwright.mjs';

const hasDb = () => {
  try {
    return !!createRequire((process.env.PGLITE || 'D:/Claude/tools/pglite') + '/x.js').resolve('@electric-sql/pglite');
  } catch {
    return false;
  }
};
const noDb = hasDb() ? '' : 'нет PGlite', noBrowser = findPlaywright() ? '' : 'нет playwright';
const LIST = [
  ['physics', 'физика машин'],
  ['fps', 'физика при разной частоте кадров'],
  ['bots', 'боты'],
  ['quality', 'качество графики'],
  ['proof', 'награды открытого мира'],
  ['db', 'деньги и аккаунты в базе', noDb],
  ['repair', 'ремонт', noDb],
  ['account', 'аккаунты через сервер', noDb],
  ['racepay', 'приз за гонку', noDb],
  ['server', 'сервер, гонка с ботами, комната с паролем, голосование'],
  ['browser', 'гонка в настоящем браузере', noBrowser],
];

const rows = [];
for (const [file, about, skip] of LIST) {
  if (skip) {
    rows.push(['ПРОПУЩЕНО', file, `${about} (${skip})`]);
    continue;
  }
  console.log(`\n=== ${file}: ${about}`);
  const r = spawnSync(process.execPath, [`tests/${file}.mjs`], { cwd: ROOT, stdio: 'inherit', timeout: 300000 });
  rows.push([r.status === 0 ? 'OK' : 'ОШИБКА', file, about]);
}
console.log('\n=== ИТОГИ');
for (const [state, file, about] of rows) console.log(state.padEnd(10), file.padEnd(8), about);
const bad = rows.filter((r) => r[0] === 'ОШИБКА').length, skipped = rows.filter((r) => r[0] === 'ПРОПУЩЕНО').length;
console.log(bad ? `Ошибок: ${bad}` : 'Ошибок нет', skipped ? `(пропущено: ${skipped})` : '');
process.exit(bad ? 1 : 0);
