// Собирает всю игру в один файл nitro-rush.html (одиночный режим, без сервера)
import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const pub = path.join(root, 'public');

const offline = {
  name: 'offline-net',
  setup(b) {
    b.onResolve({ filter: /^\.\/net\.js$/ }, () => ({ path: path.join(here, 'net-offline.js') }));
  },
};
const res = await esbuild.build({
  entryPoints: [path.join(pub, 'js', 'main.js')],
  bundle: true,
  format: 'esm',
  minify: true,
  write: false,
  nodePaths: [path.join(root, 'node_modules')],
  plugins: [offline],
  inject: [],
});
const js = res.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');

const assets = {};
const mdir = path.join(pub, 'models');
for (const f of fs.readdirSync(mdir)) {
  if (f.endsWith('.glb')) assets[f] = 'data:model/gltf-binary;base64,' + fs.readFileSync(path.join(mdir, f)).toString('base64');
}
for (const d of ['cars', 'maps']) for (const f of fs.readdirSync(path.join(pub, d)).filter((f) => f.endsWith('.webp'))) assets[f] = 'data:image/webp;base64,' + fs.readFileSync(path.join(pub, d, f)).toString('base64');

const css = fs.readFileSync(path.join(pub, 'style.css'), 'utf8').replace(/url\(\/fonts\/([\w-]+\.woff2)\)/g, (_, f) => `url(data:font/woff2;base64,${fs.readFileSync(path.join(pub, 'fonts', f)).toString('base64')})`);
let html = fs.readFileSync(path.join(pub, 'index.html'), 'utf8');
html = html.replace(/<link rel="stylesheet"[^>]*>/, () => `<style>\n${css}\n</style>`);
html = html.replace(/<script type="importmap">[\s\S]*?<\/script>/, '');
html = html.replace(
  /<script src="\/dist\/game\.js"><\/script>/,
  () => ''
);
html = html.replace(
  '  <!-- Загрузчик не зависит',
  () => `<script>window.__ASSETS=${JSON.stringify(assets)};window.__INLINE=function(){\n${js}\n};</script>\n  <!-- Загрузчик не зависит`
);
const out = path.join(root, 'nitro-rush.html');
fs.writeFileSync(out, html);
console.log('written', out, (fs.statSync(out).size / 1048576).toFixed(2), 'MB');
