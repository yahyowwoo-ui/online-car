'use strict';
// NITRO RUSH через интернет одной командой:  npm run online
// 1) запускает временный туннель Cloudflare (tools/cloudflared.exe) — бесплатно, без регистрации;
// 2) запускает игровой сервер и сообщает ему публичный адрес (кнопка «Пригласить друга» даст интернет-ссылку);
// 3) печатает ссылку для друга. Ссылка работает, пока открыто это окно. Остановить — Ctrl+C.
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 3000;
const exe = path.join(__dirname, 'tools', process.platform === 'win32' ? 'cloudflared.exe' : 'cloudflared');
if (!fs.existsSync(exe)) {
  console.error(`Не найден ${exe}. Скачайте cloudflared: https://github.com/cloudflare/cloudflared/releases`);
  process.exit(1);
}

const room = Math.random().toString(36).slice(2, 7).toUpperCase().replace(/[^A-Z0-9]/g, 'X').padEnd(5, '7');
let server = null;
const tunnel = spawn(exe, ['tunnel', '--no-autoupdate', '--url', `http://localhost:${PORT}`], { stdio: ['ignore', 'pipe', 'pipe'] });

let buf = '';
const timer = setTimeout(() => {
  if (!server) console.error('Туннель не запустился за 60 с. Проверьте интернет и попробуйте ещё раз.');
}, 60000);

function onTunnelOutput(chunk) {
  if (server) return;
  buf += chunk;
  const m = buf.match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/);
  if (!m) return;
  clearTimeout(timer);
  const url = m[0];
  server = spawn(process.execPath, [path.join(__dirname, 'server.js')], {
    stdio: 'inherit',
    env: { ...process.env, PORT: String(PORT), PUBLIC_URL: url },
  });
  server.on('exit', (code) => {
    tunnel.kill();
    process.exit(code ?? 0);
  });
  console.log('\n  ============================================================');
  console.log('  ИГРА ДОСТУПНА ЧЕРЕЗ ИНТЕРНЕТ');
  console.log(`  Ссылка для друга (и для вас):  ${url}/?room=${room}`);
  console.log('  Новому адресу нужно до минуты, чтобы заработать у всех.');
  console.log('  Не закрывайте это окно, пока играете. Остановить: Ctrl+C');
  console.log('  ============================================================\n');
}
tunnel.stdout.on('data', onTunnelOutput);
tunnel.stderr.on('data', onTunnelOutput);
tunnel.on('exit', (code) => {
  console.error(`Туннель остановлен (код ${code}).`);
  if (server) server.kill();
  process.exit(1);
});

for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, () => {
    tunnel.kill();
    if (server) server.kill();
    process.exit(0);
  });
}
