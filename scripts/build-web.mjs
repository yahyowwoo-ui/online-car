// Собирает игру в один обычный скрипт public/dist/game.js (three.js внутри).
// Так игра открывается в любом браузере: старые Safari/iPhone, Chrome, Android,
// и встроенные браузеры WhatsApp, Telegram, Instagram — без importmap и модулей.
// Запуск: npm run build (после любых правок в public/js).
import * as esbuild from 'esbuild';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const r = await esbuild.build({
  entryPoints: [path.join(root, 'public', 'js', 'main.js')],
  outfile: path.join(root, 'public', 'dist', 'game.js'),
  bundle: true,
  footer: { js: '//nr-end' } /* метка конца: по ней загрузчик видит, что файл скачался целиком */,
  format: 'iife',
  minify: true,
  target: ['es2020', 'safari15', 'chrome87', 'firefox90'], // iPhone с iOS 15+, Android Chrome 87+
  nodePaths: [path.join(root, 'node_modules')],
  legalComments: 'none',
  metafile: true,
});
const out = Object.values(r.metafile.outputs)[0];
console.log('public/dist/game.js', (out.bytes / 1048576).toFixed(2), 'MB');
