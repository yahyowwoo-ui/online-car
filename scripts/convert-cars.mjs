// Переводит машины Kenney Car Kit (CC0) в формат игры.
// Запуск: node scripts/convert-cars.mjs "<папка Models/GLB format>"
// Узлы в GLB: body (кузов), wheel (колесо с центром в нуле), far (упрощённая машина для дали).
// Цвет хранится в вершинах: COLOR_0 (линейный RGB), _PAINT — оттенок краски (0 = деталь не красится).
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, '..', 'public', 'models');

function readPNG(file) {
  const b = fs.readFileSync(file), w = b.readUInt32BE(16), h = b.readUInt32BE(20), depth = b[24], type = b[25];
  let o = 8, plte = null;
  const idat = [];
  while (o < b.length) {
    const n = b.readUInt32BE(o), t = b.toString('latin1', o + 4, o + 8), d = b.subarray(o + 8, o + 8 + n);
    if (t === 'IDAT') idat.push(d);
    if (t === 'PLTE') plte = d;
    o += 12 + n;
  }
  const ch = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[type], raw = zlib.inflateSync(Buffer.concat(idat));
  const line = Math.ceil((w * ch * depth) / 8), bpp = Math.max(1, (ch * depth) >> 3), px = Buffer.alloc(line * h);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (line + 1)];
    for (let x = 0; x < line; x++) {
      const a = x >= bpp ? px[y * line + x - bpp] : 0, u = y ? px[(y - 1) * line + x] : 0, c = x >= bpp && y ? px[(y - 1) * line + x - bpp] : 0;
      const p = a + u - c, pa = Math.abs(p - a), pb = Math.abs(p - u), pc = Math.abs(p - c);
      const add = [0, a, u, (a + u) >> 1, pa <= pb && pa <= pc ? a : pb <= pc ? u : c][f];
      px[y * line + x] = raw[y * (line + 1) + 1 + x] + add;
    }
  }
  return (u, v) => {
    const x = Math.min(w - 1, Math.max(0, Math.floor(u * w))), y = Math.min(h - 1, Math.max(0, Math.floor(v * h)));
    if (type !== 3) { const i = y * line + x * bpp; return [px[i], px[i + 1], px[i + 2]]; }
    const i = (px[y * line + ((x * depth) >> 3)] >> (8 - depth - ((x * depth) & 7))) & ((1 << depth) - 1);
    return [plte[i * 3], plte[i * 3 + 1], plte[i * 3 + 2]];
  };
}

let tex = null;
// модель → детали: { name, pos, tris: [{ v: [[x,y,z]×3], c: [r,g,b] }] } в общих координатах
export function loadKit(file) {
  tex ??= readPNG(path.join(path.dirname(file), 'Textures', 'colormap.png'));
  const b = fs.readFileSync(file), n = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + n)), bin = b.subarray(28 + n);
  const get = (id) => {
    const a = j.accessors[id], v = j.bufferViews[a.bufferView], C = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }[a.type];
    const [sz, rd] = { 5126: [4, 'readFloatLE'], 5125: [4, 'readUInt32LE'], 5123: [2, 'readUInt16LE'], 5121: [1, 'readUInt8'] }[a.componentType];
    const st = v.byteStride || sz * C, off = (v.byteOffset || 0) + (a.byteOffset || 0);
    return Array.from({ length: a.count }, (_, i) => Array.from({ length: C }, (_, k) => bin[rd](off + i * st + k * sz)));
  };
  const parts = [];
  const walk = (id, p0) => {
    const q = j.nodes[id], t = q.translation || [0, 0, 0], p = p0.map((x, i) => x + t[i]);
    if (q.rotation && Math.abs(q.rotation[3]) < 0.9999) throw new Error('поворот узла не поддержан: ' + q.name);
    const s = q.scale || [1, 1, 1];
    if (q.mesh !== undefined) {
      const tris = [];
      for (const pr of j.meshes[q.mesh].primitives) {
        const P = get(pr.attributes.POSITION), U = get(pr.attributes.TEXCOORD_0), I = get(pr.indices).flat();
        for (let i = 0; i < I.length; i += 3) {
          const k = [I[i], I[i + 1], I[i + 2]];
          const uv = [0, 1].map((e) => (U[k[0]][e] + U[k[1]][e] + U[k[2]][e]) / 3);
          tris.push({ v: k.map((e) => P[e].map((x, a) => x * s[a] + p[a])), c: tex(uv[0], uv[1]) });
        }
      }
      parts.push({ name: q.name, pos: p, tris });
    }
    for (const c of q.children || []) walk(c, p);
  };
  for (const r of j.scenes[j.scene || 0].nodes) walk(r, [0, 0, 0]);
  return parts;
}

// стёкла темнее, фиолетовые серые детали — нейтральные: под палитру игры
const tone = (c, low) => {
  const [r, g, b] = c, M = Math.max(r, g, b), m = Math.min(r, g, b);
  if (r > 190 && b > 225 && b > r && low) return [44, 46, 50]; // место под номер: свой номер вешаем сверху
  if (r > 190 && b > 235 && b > r) return [46, 78, 108];
  if ((M - m) / M < 0.25) { const v = (r + g + b) / 3, k = v < 150 ? 0.62 : 1.02; return [v * k, v * k, v * k * 1.04].map((x) => Math.min(255, Math.round(x))); }
  return c;
};
const lin = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
function writeGLB(file, nodes) {
  const chunks = [], views = [], accs = [], meshes = [], gnodes = [];
  let off = 0;
  const push = (arr, type, comp, norm, target, mm) => {
    const buf = Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength), pad = (4 - (buf.length % 4)) % 4;
    views.push({ buffer: 0, byteOffset: off, byteLength: buf.length, target });
    accs.push({ bufferView: views.length - 1, componentType: comp, normalized: norm || undefined, count: arr.length / { SCALAR: 1, VEC3: 3, VEC4: 4 }[type], type, ...mm });
    chunks.push(buf, Buffer.alloc(pad));
    off += buf.length + pad;
    return accs.length - 1;
  };
  for (const n of nodes) {
    const min = [9e9, 9e9, 9e9], max = [-9e9, -9e9, -9e9];
    n.pos.forEach((x, i) => ((min[i % 3] = Math.min(min[i % 3], x)), (max[i % 3] = Math.max(max[i % 3], x))));
    const attributes = {
      POSITION: push(new Float32Array(n.pos), 'VEC3', 5126, false, 34962, { min: min.map(Math.fround), max: max.map(Math.fround) }),
      COLOR_0: push(new Uint16Array(n.col), 'VEC4', 5123, true, 34962),
      _PAINT: push(new Float32Array(n.paint), 'SCALAR', 5126, false, 34962),
    };
    meshes.push({ name: n.name, primitives: [{ attributes, indices: push(new Uint16Array(n.idx), 'SCALAR', 5123, false, 34963) }] });
    gnodes.push({ name: n.name, mesh: meshes.length - 1, extras: n.extras });
  }
  const bin = Buffer.concat(chunks);
  let js = Buffer.from(JSON.stringify({
    asset: { version: '2.0', copyright: 'Kenney (kenney.nl), CC0' }, scene: 0, scenes: [{ nodes: gnodes.map((_, i) => i) }], nodes: gnodes, meshes, accessors: accs, bufferViews: views, buffers: [{ byteLength: bin.length }],
  }));
  js = Buffer.concat([js, Buffer.alloc((4 - (js.length % 4)) % 4, 32)]);
  const h = Buffer.alloc(20), b = Buffer.alloc(8);
  h.writeUInt32LE(0x46546c67, 0); h.writeUInt32LE(2, 4); h.writeUInt32LE(28 + js.length + bin.length, 8); h.writeUInt32LE(js.length, 12); h.writeUInt32LE(0x4e4f534a, 16);
  b.writeUInt32LE(bin.length, 0); b.writeUInt32LE(0x004e4942, 4);
  fs.writeFileSync(file, Buffer.concat([h, js, b, bin]));
}
function pack(name, tris, extras) {
  const map = new Map(), n = { name, pos: [], col: [], paint: [], idx: [], extras };
  for (const t of tris) for (const v of t.v) {
    const k = v.map((x) => x.toFixed(4)).join() + '|' + t.c.join() + '|' + t.p.toFixed(3);
    let i = map.get(k);
    if (i === undefined) {
      map.set(k, (i = map.size));
      n.pos.push(...v);
      n.col.push(...t.c.map((x) => Math.round(lin(x) * 65535)), 65535);
      n.paint.push(t.p);
    }
    n.idx.push(i);
  }
  return n;
}
// упрощение: вершины притягиваются к сетке, вырожденные и повторные треугольники выбрасываются
function cluster(tris, cell) {
  const acc = new Map(), key = (v) => v.map((x) => Math.round(x / cell)).join(), seen = new Set(), res = [];
  for (const t of tris) for (const v of t.v) {
    const a = acc.get(key(v)) || [0, 0, 0, 0];
    v.forEach((x, i) => (a[i] += x)); a[3]++;
    acc.set(key(v), a);
  }
  for (const t of tris) {
    const k = t.v.map(key), id = [...k].sort().join('/');
    if (new Set(k).size < 3 || seen.has(id)) continue;
    seen.add(id);
    res.push({ ...t, v: k.map((q) => { const a = acc.get(q); return [a[0] / a[3], a[1] / a[3], a[2] / a[3]]; }) });
  }
  return res;
}

// модель набора → машина игры: длина, ширина, высота в метрах и цвета кузова, которые красит игрок
export const CARS = {
  sport: { src: 'race', size: [2.05, 1.12, 4.5] },
  coupe: { src: 'sedan-sports', size: [1.95, 1.38, 4.5] },
  hatch: { src: 'hatchback-sports', size: [1.95, 1.48, 4.1] },
  sedan: { src: 'sedan', size: [1.95, 1.5, 4.6] },
  jeep: { src: 'suv-luxury', size: [2.05, 1.75, 4.5] },
  bus: { src: 'van', size: [2.05, 2, 4.6] },
  police: { src: 'police', size: [1.95, 1.62, 4.7] },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const dir = process.argv[2];
  for (const [id, { src, size }] of Object.entries(CARS)) {
    const parts = loadKit(path.join(dir, src + '.glb'));
    const isW = (p) => p.name.startsWith('wheel');
    const mn = [9e9, 9e9, 9e9], mx = [-9e9, -9e9, -9e9];
    for (const p of parts) for (const t of p.tris) for (const v of t.v) v.forEach((x, i) => ((mn[i] = Math.min(mn[i], x)), (mx[i] = Math.max(mx[i], x))));
    const s = size.map((x, i) => x / (mx[i] - mn[i])), c = [(mn[0] + mx[0]) / 2, mn[1], (mn[2] + mx[2]) / 2];
    const to = (v) => v.map((x, i) => (x - c[i]) * s[i]);
    // главный цвет кузова — самый большой насыщенный; его и близкие оттенки красит игрок
    const area = {};
    const hue = ([r, g, b]) => { const M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m; return d / M < 0.25 ? null : ((M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60); };
    for (const p of parts) if (!isW(p)) for (const t of p.tris) {
      const [a, b, d] = t.v, u = b.map((x, i) => x - a[i]), w = d.map((x, i) => x - a[i]);
      area[t.c] = (area[t.c] || 0) + Math.hypot(u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]);
    }
    const main = Object.entries(area).filter(([k]) => hue(k.split(',').map(Number)) !== null).sort((a, b) => b[1] - a[1])[0];
    const mh = main && id !== 'police' ? hue(main[0].split(',').map(Number)) : null;
    const paint = (col) => {
      const h = hue(col);
      if (mh === null || h === null || Math.abs(((h - mh + 540) % 360) - 180) > 22) return 0;
      return Math.min(1, 0.45 + 0.55 * (Math.max(...col) / Math.max(...main[0].split(',').map(Number))));
    };
    const body = [], W = {};
    for (const p of parts) {
      if (!isW(p)) { for (const t of p.tris) { const q = paint(t.c); body.push({ v: t.v.map(to), c: q ? [255, 255, 255] : tone(t.c, to(t.v[0])[1] < size[1] * 0.42), p: q }); } continue; }
      if (!/wheel-(front|back)-(left|right)/.test(p.name)) { for (const t of p.tris) body.push({ v: t.v.map(to), c: tone(t.c), p: 0 }); continue; }
      W[p.name] = p;
    }
    // колесо: круглое, общего размера, центр в нуле
    const box = (p) => { const a = [9e9, 9e9, 9e9], b = [-9e9, -9e9, -9e9]; for (const t of p.tris) for (const v of t.v) v.forEach((x, i) => ((a[i] = Math.min(a[i], x)), (b[i] = Math.max(b[i], x)))); return [a, b, a.map((x, i) => (x + b[i]) / 2)]; };
    const names = ['wheel-front-left', 'wheel-front-right', 'wheel-back-left', 'wheel-back-right'];
    const [a, b, w0] = box(W[names[0]]), r0 = (b[1] - a[1]) / 2, k = (s[1] + s[2]) / 2, R = r0 * k;
    const wheel = W[names[0]].tris.map((t) => ({ c: tone(t.c), p: 0, v: t.v.map((v) => v.map((x, i) => (x - w0[i]) * k)) }));
    const hubs = names.map((n) => { const q = to(box(W[n])[2]); return [+q[0].toFixed(4), +R.toFixed(4), +q[2].toFixed(4)]; });
    const all = [...body, ...hubs.flatMap((q) => wheel.map((t) => ({ ...t, v: t.v.map((v) => v.map((x, i) => x + q[i])) })))];
    const far = cluster(all, 0.22), ex = { R, wheels: hubs, size };
    writeGLB(path.join(out, id + '.glb'), [pack('body', body, ex), pack('wheel', wheel), pack('far', far)]);
    console.log(id, 'кузов', body.length, 'колесо', wheel.length, 'дальняя', far.length, 'R', R.toFixed(2), 'краска', body.filter((t) => t.p).length, 'цвет', main && main[0], (fs.statSync(path.join(out, id + '.glb')).size / 1024).toFixed(0) + ' КБ');
  }
}
