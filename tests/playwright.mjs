// Браузер для проверок. playwright не входит в зависимости игры: ищем его в PW, в папке инструментов и среди установленных.
import { createRequire } from 'node:module';
import { ROOT } from './helpers.mjs';

export function findPlaywright() {
  for (const dir of [process.env.PW, 'D:/Claude/tools/pw', ROOT]) {
    if (!dir) continue;
    try {
      return createRequire(dir + '/x.js')('playwright');
    } catch {}
  }
  return null;
}

// установленный Chrome, а если его нет — браузер самого playwright
export async function launch(pw) {
  const opt = { headless: true, args: ['--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio', ...(process.platform === 'win32' ? ['--use-angle=d3d11'] : [])] };
  return pw.chromium.launch({ ...opt, channel: 'chrome' }).catch(() => pw.chromium.launch(opt));
}
