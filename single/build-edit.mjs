// Делает moya-igra.html — игру одним файлом с ЧИТАЕМЫМ кодом, чтобы менять её руками.
// Готовый файл не перезаписывает: в нём могут быть чужие правки. Запуск: node single/build-edit.mjs
import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '..'), pub = path.join(root, 'public');
const out = path.join(root, 'moya-igra.html');
if (fs.existsSync(out)) {
  console.log('Файл уже есть, не трогаю:', out);
  process.exit(0);
}
const common = { bundle: true, write: false, charset: 'utf8', nodePaths: [path.join(root, 'node_modules')] };
const safe = (s) => s.replace(/<\/script/gi, '<\\/script');
// библиотека three.js — отдельным сжатым куском, её менять не нужно
const lib = await esbuild.build({
  ...common, format: 'iife', minify: true,
  stdin: { resolveDir: root, contents: "import * as T from 'three'; import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'; window.__LIB = { ...T, GLTFLoader };" },
});
const game = await esbuild.build({
  ...common, format: 'esm',
  entryPoints: [path.join(pub, 'js', 'main.js')],
  plugins: [{
    name: 'edit',
    setup(b) {
      b.onResolve({ filter: /^\.\/net\.js$/ }, () => ({ path: path.join(here, 'net-offline.js') }));
      b.onResolve({ filter: /^three($|\/)/ }, (a) => ({ path: a.path, namespace: 'lib' }));
      b.onLoad({ filter: /.*/, namespace: 'lib' }, (a) => ({ contents: `module.exports = window.__LIB;`, loader: 'js' }));
    },
  }],
});
const assets = {};
for (const f of fs.readdirSync(path.join(pub, 'models')).filter((f) => f.endsWith('.glb'))) {
  const own = path.join(root, 'models-local', f);
  assets[f] = 'data:model/gltf-binary;base64,' + fs.readFileSync(fs.existsSync(own) ? own : path.join(pub, 'models', f)).toString('base64');
}
for (const d of ['cars', 'maps']) for (const f of fs.readdirSync(path.join(pub, d))) assets[f] = 'data:image/webp;base64,' + fs.readFileSync(path.join(pub, d, f)).toString('base64');
const fonts = [];
const css = fs.readFileSync(path.join(pub, 'style.css'), 'utf8').replace(/@font-face \{[\s\S]*?\}\n/g, (r) => {
  fonts.push(r.replace(/url\(\/fonts\/([\w-]+\.woff2)\)/, (_, f) => `url(data:font/woff2;base64,${fs.readFileSync(path.join(pub, 'fonts', f)).toString('base64')})`).replace(/\n\s*/g, ' '));
  return '';
});
const guide = `<!--
  МОЯ ИГРА. Меняй этот файл, сохраняй (Ctrl+S) и обновляй страницу в браузере (F5).
  Что искать через Ctrl+F:
    <h1>                 название игры в меню
    --acc: #ffc61a       жёлтый цвет кнопок, рядом --navy (тёмно-синий)
    var PAINTS           цвета машин
    var CAR_MODELS       названия машин
    var MAX_SPEED        скорость: 62 = 223 км/ч
    var NITRO_SPEED      скорость с нитро: 80 = 288 км/ч
    var LAPS             сколько кругов
    var GRID             сколько машин в гонке
    var NAMES            имена ботов
  Очень длинные строки (шрифты, библиотека, машины) не трогай.
-->`;
let html = fs.readFileSync(path.join(pub, 'index.html'), 'utf8').replace(/\r\n/g, '\n');
html = html.replace('<!DOCTYPE html>', () => `<!DOCTYPE html>\n${guide}`);
html = html.replace(/<link rel="manifest"[^>]*>\n?/, '');
html = html.replace(/<link rel="stylesheet"[^>]*>/, () => `<style>\n${css}\n</style>`);
html = html.replace(/<script src="\/dist\/game\.js"><\/script>/, () => `<!-- ===== НЕ ТРОГАТЬ: шрифты, библиотека 3D, модели машин ===== -->
<style>${fonts.join(' ')}</style>
<script>${safe(lib.outputFiles[0].text).trim()}</script>
<script>window.__ASSETS=${JSON.stringify(assets)};</script>
<!-- ===== КОД ИГРЫ: можно менять ===== -->
<script type="module">
${safe(game.outputFiles[0].text)}
</script>`);
fs.writeFileSync(out, html);
console.log('готово', out, (fs.statSync(out).size / 1048576).toFixed(2), 'МБ, строк', html.split('\n').length);
