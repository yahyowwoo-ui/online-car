// Реалистичная природа: текстуры земли, деревья, трава, небо и вода.
// Всё рисуется кодом при загрузке карты — чужих картинок и лишних скачиваний нет.
import * as THREE from 'three';
import { GAIN } from './tone.js';
import { ATMO_GLSL } from './atmo.js';

const web = typeof document !== 'undefined'; // на сервере и в проверках картинок нет

// 15 — тротуарная плитка
// из чего поверхность: по этому коду шейдер выбирает рисунок
export const KIND = { plain: 0, asphalt: 1, grass: 2, rock: 3, sand: 4, snow: 5, tower: 6, band: 7 };

function rand(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// ---------- бесшовный шум: R — зерно, G — травинки, B — трещины и гребни, A — крупные пятна ----------
let noiseTex = null;
export function noiseTexture() {
  if (noiseTex || !web) return noiseTex;
  const S = 256, r = rand(77), grids = new Map();
  const grid = (n, k) => {
    const id = n * 100 + k;
    if (!grids.has(id)) grids.set(id, Float32Array.from({ length: n * n }, r));
    return grids.get(id);
  };
  const val = (x, y, n, k, sy = 1) => {
    const g = grid(n, k), fx = (x / S) * n, fy = ((y / S) * n * sy) % n, x0 = Math.floor(fx) % n, y0 = Math.floor(fy) % n, x1 = (x0 + 1) % n, y1 = (y0 + 1) % n;
    let u = fx - Math.floor(fx), v = fy - Math.floor(fy);
    u = u * u * (3 - 2 * u);
    v = v * v * (3 - 2 * v);
    return (g[y0 * n + x0] * (1 - u) + g[y0 * n + x1] * u) * (1 - v) + (g[y1 * n + x0] * (1 - u) + g[y1 * n + x1] * u) * v;
  };
  const d = new Uint8Array(S * S * 4);
  for (let y = 0; y < S; y++)
    for (let x = 0; x < S; x++) {
      const i = (y * S + x) * 4;
      const fine = val(x, y, 128, 0) * 0.55 + val(x, y, 64, 1) * 0.3 + r() * 0.25;
      const blade = val(x, y, 128, 2) * 0.6 + val(x, y, 64, 3) * 0.35 + val(x, y, 16, 4) * 0.15;
      let ridge = 0, a = 0.5, n = 8;
      for (let o = 0; o < 4; o++, n *= 2, a *= 0.55) ridge += (1 - Math.abs(val(x, y, n, 5 + o) * 2 - 1)) * a;
      let big = 0;
      for (let o = 0, w = 0.5, m = 4; o < 5; o++, m *= 2, w *= 0.5) big += val(x, y, m, 9 + o) * w;
      d[i] = Math.min(255, fine * 250);
      d[i + 1] = Math.min(255, blade * 240);
      d[i + 2] = Math.min(255, ridge * 235);
      d[i + 3] = Math.min(255, big * 262);
    }
  noiseTex = new THREE.DataTexture(d, S, S, THREE.RGBAFormat);
  noiseTex.wrapS = noiseTex.wrapT = THREE.RepeatWrapping;
  noiseTex.magFilter = THREE.LinearFilter;
  noiseTex.minFilter = THREE.LinearMipmapLinearFilter;
  noiseTex.generateMipmaps = true;
  noiseTex.anisotropy = 4;
  noiseTex.needsUpdate = true;
  return noiseTex;
}

// ---------- время суток и погода: общие для всех материалов ----------
// night 0…1 — светятся окна и витрины; wet 0…1 — мокрый асфальт отражает небо
export const MOOD = { hour: { value: 12 }, rich: { value: 1 }, wind: { value: new THREE.Vector2() }, cover: { value: 0.4 }, shade: { value: 0 }, fogSun: { value: new THREE.Color() }, night: { value: 0 }, wet: { value: 0 }, sky: { value: new THREE.Color(0xa9dcf8) }, sunDir: { value: new THREE.Vector3(0, 1, 0) }, sunCol: { value: new THREE.Color(1, 1, 1) },
  // что отражают машины на простой графике: верх неба, горизонт и земля — те же, что сейчас вокруг
  top: { value: new THREE.Color(0.25, 0.52, 0.9) }, low: { value: new THREE.Color(0.72, 0.84, 0.95) }, gnd: { value: new THREE.Color(0.13, 0.14, 0.15) } };
// Где на небе облака: одна карта для самих облаков (clouds.js) и для их теней на земле.
// Слои повёрнуты и искривлены друг другом, поэтому сетка шума не проступает.
export const COVER_GLSL = `
float coverAt(sampler2D n, vec2 p, float k) {
  vec2 b = vec2(p.x * 0.8 - p.y * 0.6, p.x * 0.6 + p.y * 0.8), w = texture2D(n, b * 0.000094).ra - 0.5;
  p += vec2(texture2D(n, b * 0.00013 + 0.21).a - 0.5, w.y) * 2600.0;
  float v = texture2D(n, p * 0.0000615).a * 0.5 + texture2D(n, b * 0.00021 + 0.37).a * 0.32 + texture2D(n, p.yx * 0.00057 + 0.11).a * 0.18;
  float e = mix(0.62, 0.32, k);
  return smoothstep(e, e + 0.26, v);
}`;
// Дымка: к солнцу она тёплая и светлая, в стороне — цвета неба. Общая для земли, домов и деревьев
const FOG_HEAD = 'uniform vec3 uFogSun, uFogDir;\n';
const FOG = `#ifdef USE_FOG
  {
    vec3 fv = normalize((vec4(-vViewPosition, 0.0) * viewMatrix).xyz);
    float fs = pow(max(dot(fv, uFogDir), 0.0), 5.0), fk = smoothstep(fogNear, fogFar, vFogDepth);
    // сначала вдали теряется насыщенность, потом сам предмет
    gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(dot(gl_FragColor.rgb, vec3(0.3, 0.59, 0.11))), fk * 0.35);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, mix(fogColor, uFogSun, fs), fk);
  }
#endif`;
export function airFog(s) {
  s.uniforms.uFogSun = MOOD.fogSun;
  s.uniforms.uFogDir = MOOD.sunDir;
  s.fragmentShader = FOG_HEAD + s.fragmentShader.replace('#include <fog_fragment>', FOG);
}
const tmpC = new THREE.Color();
export function setCarSky(u, ground) {
  if (!u) return MOOD.top.value.setRGB(0.5, 0.52, 0.55), MOOD.low.value.setRGB(0.16, 0.17, 0.19), MOOD.gnd.value.setRGB(0.05, 0.05, 0.055);
  MOOD.top.value.copy(u.uTop.value).lerp(u.uMid.value, 0.5);
  MOOD.low.value.copy(u.uLow.value);
  MOOD.gnd.value.copy(tmpC.set(ground)).multiplyScalar(0.28);
}
// ---------- земля, дорога, скалы ----------
export function groundMaterial(sun) {
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
  const tex = noiseTexture();
  if (!tex) return mat;
  const lit = new THREE.Vector2(sun.x, sun.z).normalize();
  mat.onBeforeCompile = (s) => {
    s.uniforms.uN = { value: tex };
    s.uniforms.uSun = { value: lit };
    s.uniforms.uNight = MOOD.night;
    s.uniforms.uWet = MOOD.wet;
    s.uniforms.uSkyC = MOOD.sky;
    s.uniforms.uSunD = MOOD.sunDir;
    s.uniforms.uSunC = MOOD.sunCol;
    for (const k of ['uHour', 'uRich', 'uWind', 'uCover', 'uShade']) s.uniforms[k] = MOOD[k[1].toLowerCase() + k.slice(2)];
    airFog(s);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nuniform sampler2D uN;\nuniform float uShade, uCover;\nuniform vec2 uWind;\nuniform vec3 uSunD;\nvarying float vShade;' + COVER_GLSL + '\nattribute float aKind;\nattribute vec2 aF;\nvarying vec2 vF;\nvarying float vKind;\nvarying vec3 vP;\nvarying vec3 vN;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvKind = aKind;\nvF = aF;\nvP = position;\nvN = normal;\nvShade = uShade > 0.01 ? uShade * coverAt(uN, position.xz + uSunD.xz / max(uSunD.y, 0.25) * 1900.0 + uWind, uCover) : 0.0;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
uniform sampler2D uN;
uniform vec2 uSun;
uniform float uNight, uWet, uHour, uRich;
uniform vec3 uSkyC, uSunD, uSunC;
vec3 glow = vec3(0.0);
varying vec2 vF;
varying float vKind;
varying vec3 vP;
varying vec3 vN;
varying float vShade;
// рельеф: сравниваем рисунок с соседней точкой в сторону солнца — выступы светлее, ямки темнее
float relief(vec2 uv, float e, vec4 ch) { return dot(texture2D(uN, uv) - texture2D(uN, uv + uSun * e), ch); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
{
  float k = floor(vKind + 0.5);
  vec2 g = vP.xz;
  vec3 c = diffuseColor.rgb;
  float far = smoothstep(30.0, 190.0, length(vViewPosition));
  if (vF.y > 6.5 && k < 4.5 && vF.x < 9.0) {
    // набережная: каменная кладка рядами вдоль русла, сверху светлый борт, у воды тёмная влажная полоса, ниже галька
    float d = vF.x, w = max(fwidth(d), 0.02), st = texture2D(uN, g * 0.13).a, sm = texture2D(uN, g * 0.6).r;
    vec3 wall = mix(vec3(0.27, 0.245, 0.215), vec3(0.40, 0.375, 0.335), st) * (0.82 + 0.36 * sm);
    float row = abs(fract(d / 1.15) - 0.5) * 1.15;
    wall *= 1.0 - 0.38 * (1.0 - smoothstep(0.03, 0.05 + w, 0.575 - row)) * (1.0 - smoothstep(0.15, 0.6, w));
    wall *= mix(0.52, 1.0, smoothstep(3.1, 4.3, d + (st - 0.5) * 0.8));
    vec3 bed = mix(vec3(0.20, 0.19, 0.16), vec3(0.36, 0.34, 0.29), sm) * (0.7 + 0.5 * st);
    wall = mix(bed, wall, smoothstep(1.4, 2.4, d));
    wall = mix(wall, vec3(0.62, 0.60, 0.55) * (0.92 + 0.16 * sm), smoothstep(7.6 - w, 7.6 + w, d));
    float on = 1.0 - smoothstep(8.3 - w, 8.3 + w, d);
    c = mix(c, wall, on);
    if (on > 0.5) k = 9.0; // остальные рисунки (трава, песок) сюда не добавляем
  }
  if (k < 0.5) glow = c * smoothstep(1.02, 1.3, max(c.r, max(c.g, c.b))) * uNight * 0.8;
  if (k < 0.5) c *= 0.93 + 0.14 * texture2D(uN, vec2(g.x + g.y, vP.y) * 0.11).a;
  else if (k < 1.5) {
    // асфальт: зерно, камешки, заплаты, трещины, люки
    float grain = texture2D(uN, g * 0.42).r, patchy = texture2D(uN, g * 0.021).a, crack = texture2D(uN, g * 0.055 + 0.3).b;
    c *= mix(0.8 + 0.48 * grain, 1.06, far) * (0.9 + 0.34 * patchy);
    c *= 1.0 - 0.34 * smoothstep(0.8, 0.9, crack) * (1.0 - far);
    c += relief(g * 0.42, 0.004, vec4(1.0, 0.0, 0.0, 0.0)) * 0.10 * (1.0 - far);
    if (far < 0.98 && c.r < 0.35) { // разметку не трогаем
      float fd = 1.0 - far, stone = texture2D(uN, g * 1.9 + 0.17).r, h1, h2;
      c *= 1.0 + (step(0.74, stone) * 0.32 - step(stone, 0.2) * 0.22) * (1.0 - smoothstep(6.0, 22.0, length(vViewPosition)));
      // следы ремонта: прямоугольники свежего асфальта со швом по краю
      vec2 pc = floor(g / 11.0); h1 = fract(sin(dot(pc, vec2(12.9898, 78.233))) * 43758.5453); h2 = fract(h1 * 57.31);
      if (h1 > 0.74) { vec2 r = vec2(0.8 + 2.4 * h2, 0.6 + 1.5 * fract(h1 * 91.7)), e = abs(g - (pc + 0.5) * 11.0 + (vec2(h2, fract(h2 * 13.0)) - 0.5) * 5.0) - r; float m = max(e.x, e.y); c *= 1.0 - 0.24 * (1.0 - smoothstep(-0.02, 0.02, m)) * fd; c *= 1.0 - 0.4 * (1.0 - smoothstep(0.02, 0.06, abs(m))) * fd; }
      // люк
      pc = floor(g / 29.0); h1 = fract(sin(dot(pc, vec2(41.3, 17.7))) * 24371.7); h2 = fract(h1 * 73.1);
      if (h1 > 0.45) { vec2 e = g - (pc + 0.5) * 29.0 + (vec2(h2, fract(h2 * 19.0)) - 0.5) * 20.0; float l = length(e); if (l < 0.5) { float rim = 1.0 - smoothstep(0.02, 0.035, abs(l - 0.36)), lid = 1.0 - smoothstep(0.33, 0.35, l), tr = step(0.5, fract(e.x * 9.0)) * 0.5 + step(0.5, fract(e.y * 9.0)) * 0.5; c = mix(c, vec3(0.055, 0.05, 0.047) * (0.8 + 0.6 * tr), lid * fd); c = mix(c, vec3(0.12), rim * fd); } }
      // масляные пятна
      c *= 1.0 - 0.3 * smoothstep(0.72, 0.84, texture2D(uN, g * 0.083 + 0.61).a) * fd;
    }
    {
      // мягкий блик солнца на асфальте: ярче на гладких местах, на мокром — острый и сильный
      vec3 Vg = normalize(cameraPosition - vP), Hg = normalize(Vg + uSunD);
      float nh = max(Hg.y, 0.0), sh = mix(26.0, 220.0, uWet);
      glow += uSunC * pow(nh, sh) * mix(0.10 + 0.10 * grain, 0.9, uWet) * smoothstep(0.02, 0.25, uSunD.y);
    }
    if (uWet > 0.01) {
      // дождь: асфальт темнеет, в низинах лужи с отражением неба
      vec3 V = normalize(cameraPosition - vP);
      float pud = smoothstep(0.5, 0.62, texture2D(uN, g * 0.017 + 0.4).a), fr = pow(1.0 - max(V.y, 0.0), 4.0);
      c *= 1.0 - 0.5 * uWet;
      glow += uSkyC * uWet * (0.04 + 0.75 * fr) * mix(0.35, 1.0, pud);
    }
  } else if (k < 2.5) {
    // трава: травинки, сухие и сочные пятна
    float blade = texture2D(uN, g * 0.52).g, tuft = mix(texture2D(uN, g * 0.06).a, texture2D(uN, g * 0.0117 + 0.7).a, smoothstep(90.0, 420.0, length(vViewPosition))), field = texture2D(uN, g * 0.0037).a;
    c *= mix(0.62 + 0.76 * blade, 1.0, far * 0.8) * (0.72 + 0.56 * tuft);
    c = mix(c, c * vec3(1.32, 1.12, 0.62), smoothstep(0.5, 0.74, field) * 0.65);
    c = mix(c, vec3(0.20, 0.145, 0.085), smoothstep(0.66, 0.78, tuft) * (1.0 - smoothstep(0.35, 0.6, blade)) * 0.55 * (1.0 - far));
    c *= 1.0 + relief(g * 0.52, 0.006, vec4(0.0, 1.0, 0.0, 0.0)) * 1.1 * (1.0 - far);
  } else if (k < 3.5) {
    // скала: слои и трещины; на крутых склонах рисунок идёт по стене
    vec3 an = abs(vN);
    vec2 w = an.y > 0.72 ? g : (an.x > an.z ? vec2(vP.z, vP.y) : vec2(vP.x, vP.y));
    // вдали мелкий рисунок сливается в сетку — берём крупный
    float away = smoothstep(120.0, 520.0, length(vViewPosition));
    float ridge = mix(texture2D(uN, w * 0.045).b, texture2D(uN, w * 0.0061 + texture2D(uN, w * 0.0013).ra * 0.35).b, away), small = mix(texture2D(uN, w * 0.19).b, texture2D(uN, w * 0.0173 + 0.4).b, away), layer = texture2D(uN, vec2(w.x * 0.012, vP.y * 0.085)).a;
    c *= (0.52 + 0.62 * ridge) * (0.74 + 0.38 * small) * (0.78 + 0.46 * layer) * 1.12;
    c *= 1.0 + relief(w * mix(0.09, 0.0093, away), 0.012, vec4(0.0, 0.0, 1.0, 0.0)) * 1.1;
  } else if (k < 4.5) {
    // песок: рябь от ветра и зерно
    float rip = texture2D(uN, vec2(g.x * 0.05 + g.y * 0.02, g.y * 0.16)).b, grain = texture2D(uN, g * 0.5).r, big = texture2D(uN, g * 0.012).a;
    c *= (0.84 + 0.22 * rip) * mix(0.84 + 0.3 * grain, 1.0, far) * (0.84 + 0.32 * big);
    c *= 1.0 + relief(vec2(g.x * 0.05 + g.y * 0.02, g.y * 0.16), 0.02, vec4(0.0, 0.0, 1.0, 0.0)) * 0.45 * (1.0 - far);
  } else if (k > 17.5) {
    // штукатурка: зерно, потёки под крышей, пыль и сырость у земли. vF — метры по стене
    float near = 1.0 - smoothstep(12.0, 60.0, length(vViewPosition)), st = texture2D(uN, vF * vec2(0.09, 0.035) + vP.xz * 0.013).a, gr = texture2D(uN, vF * 0.55).r;
    c *= (0.87 + 0.24 * st) * mix(1.0, 0.88 + 0.24 * gr, near);
    c *= 1.0 + relief(vF * 0.55, 0.006, vec4(1.0, 0.0, 0.0, 0.0)) * 0.35 * near;
    c = mix(c, c * vec3(0.70, 0.64, 0.56), 0.55 * smoothstep(1.5, 0.35, vF.y + (st - 0.5) * 1.3));
  } else if (k > 16.5) {
    // черепица: ряды внахлёст, у каждой свой оттенок. vF — метры: вдоль карниза и вверх по скату
    vec2 t = vF / vec2(0.3, 0.36); t.x += 0.5 * mod(floor(t.y), 2.0);
    float fine = max(fwidth(t.x), fwidth(t.y)), near = 1.0 - smoothstep(0.25, 0.75, fine);
    vec2 q = fract(t), id = floor(t);
    float h1 = fract(sin(dot(id, vec2(41.3, 17.7))) * 2437.1), wave = sin(q.x * 3.14159), st = texture2D(uN, vF * 0.05 + 0.2).a;
    c *= 0.84 + 0.3 * st;
    c *= 1.0 + near * (0.3 * (h1 - 0.5) + 0.34 * (wave - 0.62));
    c *= 1.0 - near * 0.5 * smoothstep(0.2, 0.0, q.y) ;
    c *= 1.0 + near * 0.16 * smoothstep(0.75, 1.0, q.y);
    c = mix(c, vec3(0.20, 0.21, 0.12), 0.3 * smoothstep(0.62, 0.8, texture2D(uN, vF * 0.13 + 0.7).a)); // мох
  } else if (k > 15.5) {
    // панҷара: восьмиконечные звёзды и кресты между ними, белый шов; вдали — ровный цвет плитки
    vec2 q = abs(fract(vF) - 0.5), id = floor(vF);
    float d = min(max(q.x, q.y), (q.x + q.y) * 0.7071), w = max(fwidth(vF.x), 0.002), soft = clamp(w * 5.0, 0.0, 1.0);
    float line = 1.0 - smoothstep(0.022, 0.03 + w, abs(d - 0.33)), core = 1.0 - smoothstep(0.13, 0.14 + w, d), ring = 1.0 - smoothstep(0.012, 0.018 + w, abs(d - 0.2));
    vec3 base = c, star = mix(c * 0.62, c * 1.25, step(d, 0.33));
    c = mix(star, vec3(0.8, 0.77, 0.68), max(line, ring * 0.8));
    c = mix(c, vec3(0.74, 0.5, 0.2), core);
    c = mix(c, base * 0.95 + 0.06, soft) * (0.88 + 0.22 * texture2D(uN, vP.xz * 0.05 + vP.y * 0.07).a);
  } else if (k > 14.5) {
    // тротуар: плитка 60 × 30 см вразбежку, у каждой свой оттенок; вдали сливается в ровный камень
    vec2 t = g / vec2(0.6, 0.3); t.x += 0.5 * mod(floor(t.y), 2.0);
    vec2 e = min(fract(t), 1.0 - fract(t)) * vec2(0.6, 0.3);
    float near = 1.0 - smoothstep(14.0, 55.0, length(vViewPosition)), seam = 1.0 - smoothstep(0.004, 0.014, min(e.x, e.y));
    float id = fract(sin(dot(floor(t), vec2(41.3, 17.7))) * 2437.1), dirt = texture2D(uN, g * 0.031).a, grain = texture2D(uN, g * 0.9).r;
    c *= (0.84 + 0.24 * dirt) * mix(1.0, 0.93 + 0.14 * id, near) * mix(1.0, 0.9 + 0.2 * grain, near);
    c *= 1.0 - 0.34 * seam * near;
    c *= 1.0 - 0.16 * smoothstep(0.62, 0.8, texture2D(uN, g * 0.13 + 0.2).b); // старые пятна
    if (uWet > 0.01) { vec3 V = normalize(cameraPosition - vP); c *= 1.0 - 0.38 * uWet; glow += uSkyC * uWet * (0.02 + 0.4 * pow(1.0 - max(V.y, 0.0), 4.0)); }
  } else if (k > 7.5) {
    // дома Душанбе: семейства 8…13 и витрины 14. vF — место в сетке «окно × этаж»
    float st = k - 8.0;
    vec4 R = st < 0.5 ? vec4(0.2, 0.3, 0.8, 0.82) : st < 1.5 ? vec4(0.24, 0.14, 0.76, 0.86) : st < 2.5 ? vec4(0.04, 0.06, 0.96, 0.94) : st < 3.5 ? vec4(0.3, 0.2, 0.7, 0.86) : st < 4.5 ? vec4(0.03, 0.34, 0.97, 0.88) : st < 5.5 ? vec4(0.24, 0.3, 0.76, 0.82) : vec4(0.03, 0.0, 0.97, 1.0);
    vec2 cell = st < 0.5 ? vec2(3.2, 2.9) : st < 1.5 ? vec2(3.1, 3.3) : st < 2.5 ? vec2(1.55, 3.6) : st < 3.5 ? vec2(3.5, 3.9) : st < 4.5 ? vec2(1.7, 3.5) : st < 5.5 ? vec2(3.0, 3.0) : vec2(2.4, 2.8);
    vec2 q = fract(vF), id = floor(vF), fw = max(fwidth(vF), vec2(1e-4)), m = vF * cell;
    float soft = clamp(max(fw.x, fw.y) * 1.5, 0.0, 1.0), near = 1.0 - smoothstep(25.0, 110.0, length(vViewPosition)), rnd = fract(sin(dot(id, vec2(12.9898, 78.233))) * 43758.5453), rn2 = fract(rnd * 57.31);
    // отделка: стыки панелей, швы камня, кирпич; потёки и пыль у земли
    float dirt = texture2D(uN, vec2(m.x * 0.021, m.y * 0.012) + 0.13).a, grain = texture2D(uN, m * 0.31).r;
    c *= (0.9 + 0.2 * dirt) * mix(1.0, 0.9 + 0.2 * grain, near);
    c *= 0.72 + 0.28 * smoothstep(-0.2, 2.2, m.y);
    if (st < 0.5) { vec2 e = min(q, 1.0 - q) * cell; c *= 1.0 - 0.3 * (1.0 - smoothstep(0.02, 0.05 + fw.x, min(e.x, e.y))) * (1.0 - soft); }
    else if (st < 1.5 || (st > 2.5 && st < 3.5)) { vec2 g2 = m / vec2(1.05, 0.55); g2.x += 0.5 * mod(floor(g2.y), 2.0); vec2 e = min(fract(g2), 1.0 - fract(g2)) * vec2(1.05, 0.55); c *= 1.0 - 0.15 * (1.0 - smoothstep(0.008, 0.03, min(e.x, e.y))) * near; c *= 1.0 + 0.07 * (fract(sin(dot(floor(g2), vec2(41.3, 17.7))) * 2437.1) - 0.5) * near; }
    else if (st > 4.5 && st < 5.5) { vec2 g2 = m / vec2(0.26, 0.085); g2.x += 0.5 * mod(floor(g2.y), 2.0); vec2 e = min(fract(g2), 1.0 - fract(g2)) * vec2(0.26, 0.085); c = mix(c, vec3(0.62, 0.58, 0.52), 0.5 * (1.0 - smoothstep(0.004, 0.014, min(e.x, e.y))) * near); c *= 1.0 + 0.22 * (fract(sin(dot(floor(g2), vec2(41.3, 17.7))) * 2437.1) - 0.5) * near; }
    // проём
    vec2 a0 = smoothstep(R.xy - fw, R.xy + fw, q), a1 = 1.0 - smoothstep(R.zw - fw, R.zw + fw, q);
    float hole = a0.x * a0.y * a1.x * a1.y * step(0.0, vF.y);
    vec2 w = (q - R.xy) / (R.zw - R.xy);
    if (st > 2.5 && st < 3.5) { vec2 ar = vec2((w.x - 0.5) * 2.0, (w.y - 0.72) / 0.28); hole *= 1.0 - smoothstep(0.96, 1.04 + fw.x * 4.0, ar.y > 0.0 ? length(ar) : 0.0); } // арочный верх
    float win = mix(hole, (R.z - R.x) * (R.w - R.y) * step(0.0, vF.y), soft);
    // рамы и переплёт
    vec2 sz = (R.zw - R.xy) * cell, e2 = min(w, 1.0 - w) * sz;
    float fr = 1.0 - smoothstep(0.05, 0.075 + fw.x, min(e2.x, e2.y));
    if (st < 1.5 || (st > 2.5 && st < 3.5) || (st > 4.5 && st < 5.5)) fr = max(fr, 1.0 - smoothstep(0.025, 0.045 + fw.x, abs(w.x - 0.5) * sz.x));
    if (st < 2.5 || st > 4.5) fr = max(fr, (1.0 - smoothstep(0.02, 0.04 + fw.y, abs(w.y - 0.72) * sz.y)) * step(st, 5.5));
    vec3 T = vec3(-vN.z, 0.0, vN.x), V = normalize(vP - cameraPosition);
    if (dot(T.xz, vec2(dFdx(vP.x), dFdx(vP.z))) * dFdx(vF.x) < 0.0) T = -T;
    // комната за стеклом: луч взгляда внутри коробки «окно × этаж × 4 м». Вид комнаты постоянный для дома, этажа и окна
    vec3 rd = vec3(dot(V, T) / cell.x, V.y / cell.y, max(-dot(V, vN), 0.02) / 4.0);
    vec3 tt = vec3(((rd.x > 0.0 ? 1.0 : 0.0) - q.x) / (abs(rd.x) < 1e-4 ? 1e-4 : rd.x), ((rd.y > 0.0 ? 1.0 : 0.0) - q.y) / (abs(rd.y) < 1e-4 ? 1e-4 : rd.y), 1.0 / rd.z);
    float th = min(tt.x, min(tt.y, tt.z)), rn3 = fract(rnd * 91.7), office = step(1.5, st) * step(st, 2.5) + step(3.5, st) * step(st, 4.5);
    // обои и краска: жилые комнаты тёплые и разные, офисы светлые
    vec3 paint = rn2 < 0.2 ? vec3(0.60, 0.50, 0.38) : rn2 < 0.4 ? vec3(0.44, 0.52, 0.55) : rn2 < 0.6 ? vec3(0.62, 0.56, 0.48) : rn2 < 0.8 ? vec3(0.50, 0.42, 0.40) : vec3(0.47, 0.54, 0.43);
    vec3 hp = vec3(q, 0.0) + rd * th, room = mix(paint, vec3(0.62, 0.64, 0.64), office);
    float bulb = 0.0, rich = near * (1.0 - soft) * uRich;
    if (th == tt.y) {
      if (rd.y > 0.0) {
        // потолок: люстра дома, светящиеся панели в офисе
        room = vec3(0.66);
        vec2 l = office > 0.5 ? abs(fract(hp.xz * vec2(2.0, 2.0)) - 0.5) - vec2(0.32, 0.2) : vec2(length((hp.xz - vec2(0.5, 0.5)) * vec2(cell.x, 4.0)) - 0.24);
        bulb = 1.0 - smoothstep(0.0, 0.05, max(l.x, l.y));
      } else room = mix(mix(vec3(0.34, 0.22, 0.14), vec3(0.42, 0.12, 0.10), step(0.55, rn3) * step(abs(hp.x - 0.5), 0.32) * step(abs(hp.z - 0.5), 0.3)), vec3(0.3, 0.32, 0.34), office); // паркет и ковёр
    } else if (rich > 0.01) {
      if (th == tt.z) {
        // задняя стена: картина, дверь или шкаф
        vec2 p = (hp.xy - vec2(0.3 + 0.4 * rn3, 0.6)) * cell;
        float pic = step(max(abs(p.x) - 0.42, abs(p.y) - 0.28), 0.0), door = step(abs((hp.x - 0.2) * cell.x), 0.42) * step(hp.y * cell.y, 2.05), shelf = step(0.62, hp.x) * step(hp.y * cell.y, 2.0);
        room = mix(room, 0.35 + 0.4 * vec3(rn3, fract(rnd * 17.0), fract(rnd * 29.0)), pic * step(rn2, 0.6) * (1.0 - office));
        room = mix(room, vec3(0.42, 0.30, 0.20), door * step(0.5, rn3));
        room = mix(room, vec3(0.36, 0.25, 0.17) * (0.7 + 0.5 * step(0.12, fract(hp.y * 6.0))), shelf * step(rn3, 0.5));
      } else room *= 0.9 + 0.1 * step(0.5, fract(hp.z * 3.0)); // боковая стена
      // мебель посреди комнаты: отдельная плоскость ближе задней стены, поэтому она сдвигается иначе — видна глубина
      float tm = (0.42 + 0.2 * rn3) / rd.z;
      if (tm < th) {
        vec2 m2 = (q + rd.xy * tm - vec2(0.5 + 0.25 * (rn2 - 0.5), 0.0)) * cell;
        float sofa = step(abs(m2.x), 0.95) * step(m2.y, 0.45) + step(abs(m2.x), 0.95) * step(abs(m2.y - 0.6), 0.22) * step(0.12, fract(m2.x * 1.05 + 0.5)), table = step(abs(m2.x), 0.75) * step(abs(m2.y - 0.72), 0.035) + step(abs(abs(m2.x) - 0.68), 0.03) * step(m2.y, 0.72);
        float leafy = step(length((m2 - vec2(0.9, 1.05)) * vec2(1.0, 0.7)), 0.34 + 0.06 * sin(atan(m2.y - 1.05, m2.x - 0.9) * 9.0)) + step(abs(m2.x - 0.9), 0.13) * step(m2.y, 0.55), screen = step(abs(abs(m2.x) - 0.38), 0.27) * step(abs(m2.y - 1.05), 0.17), stand = step(abs(m2.x + 1.05), 0.02) * step(m2.y, 1.5) + step(abs(m2.x + 1.05) - 0.05, 0.16 - (m2.y - 1.45) * 0.3) * step(abs(m2.y - 1.62), 0.15);
        if (st < 5.5) {
          float kind = office > 0.5 ? 1.0 : rn3 < 0.45 ? 0.0 : 2.0;
          if (kind < 0.5 && sofa > 0.5) (room = mix(vec3(0.35, 0.2, 0.16), vec3(0.25, 0.32, 0.38), step(0.5, fract(rnd * 5.0))), hp.z = 0.5);
          if (kind > 0.5 && table > 0.5) (room = office > 0.5 ? vec3(0.5, 0.48, 0.44) : vec3(0.4, 0.27, 0.17), hp.z = 0.5);
          if (office > 0.5 && screen > 0.5) (room = vec3(0.16, 0.24, 0.34), bulb = 0.22 * uNight, hp.z = 0.45);
          if (office < 0.5 && rn2 > 0.45 && leafy > 0.5) (room = m2.y < 0.55 ? vec3(0.45, 0.27, 0.18) : vec3(0.12, 0.24, 0.08), hp.z = 0.45);
          if (office < 0.5 && rn2 < 0.45 && stand > 0.5) (room = m2.y > 1.45 ? vec3(0.8, 0.68, 0.45) : vec3(0.1), bulb = m2.y > 1.45 ? 0.6 * uNight : 0.0, hp.z = 0.45);
        }
      }
    }
    room *= 1.0 - 0.62 * hp.z;
    room += bulb * vec3(1.0, 0.93, 0.8) * (0.25 + 0.75 * uNight);
    if (st > 5.5) room = mix(room, vec3(0.9, 0.55, 0.25) * (0.4 + fract(rnd * 9.0)), step(0.35, fract(hp.y * 3.0)) * step(0.45, hp.z) * 0.6); // полки в магазине
    // шторы и жалюзи
    float cur = st > 5.5 || (st > 1.5 && st < 2.5) ? 0.0 : step(rn2, 0.62) * (1.0 - smoothstep(0.0, 0.05, min(w.x, 1.0 - w.x) - 0.12 - 0.22 * fract(rnd * 13.7)));
    vec3 cloth = mix(vec3(0.75, 0.7, 0.6), vec3(0.62, 0.36, 0.28), step(0.7, fract(rnd * 3.3))) * (0.75 + 0.25 * sin(w.x * 60.0));
    if (office > 0.5 && rn3 > 0.72) cur = max(cur, step(1.0 - 0.7 * rn2, w.y) * step(0.3, fract(w.y * sz.y * 9.0))), cloth = vec3(0.72, 0.73, 0.72); // опущенные жалюзи
    // кто дома: квартиры зажигаются вечером по одной и гаснут к ночи; в офисе свет целыми этажами; витрины горят до полуночи и чуть-чуть потом
    float hh = uHour < 12.0 ? uHour + 24.0 : uHour, home = smoothstep(17.5, 20.5, hh) * (1.0 - 0.82 * smoothstep(22.3, 25.5, hh)) + 0.5 * smoothstep(29.0, 30.2, hh), work = 0.75 * (1.0 - 0.85 * smoothstep(19.0, 23.0, hh)), flr = fract(sin(id.y * 47.3 + floor(vF.x * 0.02) * 3.1) * 3571.7);
    float lit = st > 5.5 ? 0.85 * (1.0 - 0.7 * smoothstep(24.0, 25.5, hh)) : office > 0.5 ? smoothstep(flr - 0.04, flr + 0.04, work) * (0.6 + 0.3 * rnd) : smoothstep(rn3 - 0.03, rn3 + 0.03, home * 0.72) * (0.45 + 0.55 * rnd);
    vec3 inside = mix(room, cloth, cur);
    float fres = 0.12 + 0.88 * pow(1.0 - max(-dot(V, vN), 0.0), 4.0), up = clamp(reflect(V, vN).y * 1.5 + 0.35, 0.0, 1.0);
    vec3 refl = mix(vec3(0.50, 0.56, 0.58), mix(uSkyC, vec3(0.22, 0.45, 0.75), 0.5), up) * (0.9 + 0.25 * texture2D(uN, vP.xz * 0.01 + vP.y * 0.013).a);
    vec3 tint = st > 1.5 && st < 2.5 ? vec3(0.55, 0.75, 0.85) : vec3(0.85, 0.95, 0.95);
    vec3 glass = mix(inside * 0.26 * tint, refl * tint, clamp(fres + (st > 1.5 && st < 2.5 ? 0.42 : 0.14), 0.0, 0.92));
    glass = mix(glass, refl * 0.42 * tint, soft);
    // откос: сверху и сбоку тень — окно утоплено в стену
    float rev = max(1.0 - smoothstep(0.0, 0.16, (1.0 - w.y) * sz.y), 0.6 * (1.0 - smoothstep(0.0, 0.1, w.x * sz.x)));
    glass *= 1.0 - 0.6 * rev * (1.0 - soft);
    vec3 frame = st > 1.5 && st < 2.5 ? vec3(0.2, 0.23, 0.25) : st > 5.5 ? vec3(0.12) : vec3(0.78, 0.77, 0.73);
    glass = mix(glass, frame * (1.0 - 0.45 * rev), fr * (1.0 - soft) * 0.95);
    c = mix(c * (1.0 - 0.25 * (1.0 - smoothstep(0.0, 0.05, abs(w.y) + step(0.0, w.y))) * a0.x * a1.x), glass, win);
    vec3 lamp = mix(vec3(1.0, 0.7, 0.38), vec3(0.85, 0.9, 1.0), step(0.78, fract(rnd * 3.7)));
    glow = lamp * lit * win * uNight * mix((0.25 + 1.1 * dot(inside, vec3(0.33))) * (1.0 - fr * 0.8), 0.34, soft) * 0.95;
  } else if (k > 5.5) {
    // фасад: этажи и окна по сетке; стекло отражает небо, вдали сетка сливается в ровный тон
    vec2 T = normalize(vec2(-vN.z, vN.x) + 1e-5);
    vec2 w = vec2(dot(g, T) / 3.1, vP.y / 3.4), q = fract(w), id = floor(w), fw = max(fwidth(w), vec2(1e-4));
    float side = step(abs(vN.y), 0.5), soft = clamp(max(fw.x, fw.y) * 1.6, 0.0, 1.0);
    vec2 e0 = smoothstep(vec2(0.12, 0.2) - fw, vec2(0.12, 0.2) + fw, q), e1 = 1.0 - smoothstep(vec2(0.88, 0.86) - fw, vec2(0.88, 0.86) + fw, q);
    if (k > 6.5) e0.x = e1.x = 1.0, id.x = 0.0; // круглые башни: сплошные ленты стекла
    float win = mix(e0.x * e0.y * e1.x * e1.y, 0.5, soft) * side, rnd = fract(sin(dot(id, vec2(12.9898, 78.233))) * 43758.5453);
    vec3 V = normalize(cameraPosition - vP);
    float up = clamp(reflect(-V, vN).y * 1.6 + 0.35, 0.0, 1.0), fres = 0.35 + 0.65 * pow(1.0 - abs(dot(V, vN)), 2.0);
    vec3 glass = mix(vec3(0.05, 0.085, 0.115), mix(vec3(0.62, 0.74, 0.8), vec3(0.16, 0.4, 0.72), up), fres * 0.75) * (0.72 + 0.5 * mix(rnd, 0.5, soft));
    glass += vec3(0.5, 0.42, 0.3) * step(0.93, rnd) * (1.0 - soft) * 0.5;
    c *= 0.86 + 0.14 * texture2D(uN, vec2(dot(g, T), vP.y) * 0.05).a;
    c = mix(c, glass, win * 0.94);
    float lit = step(0.56, fract(rnd * 7.31));
    glow = mix(vec3(1.0, 0.74, 0.4), vec3(0.75, 0.86, 1.0), step(0.8, fract(rnd * 3.7))) * mix(lit * (0.45 + 0.55 * rnd), 0.3, soft) * win * uNight * 0.85;
  } else {
    // снег: мягкие наносы, голубые тени, искры
    float drift = mix(texture2D(uN, g * vec2(0.035, 0.06)).a, texture2D(uN, g * 0.0058).a, smoothstep(90.0, 420.0, length(vViewPosition))), grain = texture2D(uN, g * 0.6).r;
    c *= 0.86 + 0.24 * drift;
    c = mix(c, c * vec3(0.8, 0.9, 1.08), smoothstep(0.55, 0.3, drift) * 0.7);
    c *= 1.0 + relief(g * vec2(0.035, 0.06), 0.02, vec4(0.0, 0.0, 0.0, 1.0)) * (1.0 - far);
    c += smoothstep(0.93, 1.0, grain) * 0.22 * (1.0 - far);
  }
  // тень облаков: та же карта, что у объёмных облаков (clouds.js → cover), сдвинутая по лучу солнца
  c *= 1.0 - vShade;
  diffuseColor.rgb = c;
}`).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += glow;');
  };
  return mat;
}

// ---------- деревья и трава: картинки с прозрачностью, нарисованные из тысяч листьев ----------
const css = (hex, k = 1, a = 1) => {
  const c = new THREE.Color(hex).convertLinearToSRGB();
  return `rgba(${Math.min(255, c.r * 255 * k) | 0},${Math.min(255, c.g * 255 * k) | 0},${Math.min(255, c.b * 255 * k) | 0},${a})`;
};
// ячейки атласа 1024×512: [x, y, ширина, высота]
export const CELL = { round: [0, 0, 256, 320], pine: [256, 0, 192, 320], poplar: [448, 0, 128, 320], palm: [576, 0, 320, 320], bush: [0, 320, 256, 192], grass: [256, 320, 256, 128], dry: [512, 320, 256, 128], cactus: [896, 0, 128, 320] };
export function foliageTexture(PAL, id) {
  if (!web) return null;
  const cv = document.createElement('canvas');
  cv.width = 1024;
  cv.height = 512;
  const g = cv.getContext('2d'), r = rand(id.length * 991 + 5), snow = id === 'snow';
  const leaf = (x, y, s, col) => {
    g.fillStyle = col;
    g.beginPath();
    g.ellipse(x, y, s, s * (0.45 + r() * 0.3), r() * 3.14, 0, 6.3);
    g.fill();
  };
  const trunk = (x, y0, y1, w0, w1) => {
    for (let k = 0; k < 14; k++) {
      const u = k / 13 - 0.5;
      g.strokeStyle = css(PAL.trunk, 0.5 + (0.5 + u) * 0.8 * (0.8 + r() * 0.4));
      g.lineWidth = w0 / 11;
      g.beginPath();
      g.moveTo(x + u * w0, y0);
      g.lineTo(x + u * w1, y1);
      g.stroke();
    }
  };
  // крона из клубков: внизу и внутри темнее, сверху-слева светлее
  const crown = (cx, cy, rx, ry, a, b, n, size) => {
    const blobs = Array.from({ length: 26 }, () => {
      const t = r() * 6.283, q = Math.sqrt(r()) * 0.74;
      return [cx + Math.cos(t) * rx * q, cy + Math.sin(t) * ry * q, 0.26 + r() * 0.2];
    }).sort((p, q) => q[1] - p[1]);
    for (const layer of [0.42, 0.7, 1, 1.28])
      for (let k = 0; k < n; k++) {
        const [bx, by, br] = blobs[(r() * blobs.length) | 0], t = r() * 6.283, q = Math.sqrt(r()) * (layer > 1.1 ? 0.8 : 1.05);
        const x = bx + Math.cos(t) * rx * br * q - (layer - 0.8) * rx * 0.13, y = by + Math.sin(t) * ry * br * q - (layer - 0.8) * ry * 0.18;
        const h = 1 - (y - (cy - ry)) / (ry * 2);
        leaf(x, y, size * (0.7 + r() * 0.7), css(r() > 0.5 ? a : b, layer * (0.55 + 0.5 * h) * (0.85 + r() * 0.3)));
      }
  };
  const at = (name) => {
    const [x, y, w, h] = CELL[name];
    g.save();
    g.beginPath();
    g.rect(x + 1, y + 1, w - 2, h - 2);
    g.clip();
    g.translate(x, y);
    return [w, h];
  };
  let [w, h] = at('round');
  trunk(w / 2, h, h * 0.45, 20, 9);
  for (const e of [-1, 1]) {
    g.strokeStyle = css(PAL.trunk, 0.6);
    g.lineWidth = 6;
    g.beginPath();
    g.moveTo(w / 2, h * 0.7);
    g.lineTo(w / 2 + e * 50, h * 0.45);
    g.stroke();
  }
  crown(w / 2, h * 0.4, w * 0.45, h * 0.37, PAL.poplar, PAL.poplarLight, 1500, 4.2);
  g.restore();

  [w, h] = at('pine');
  trunk(w / 2, h, 20, 13, 2);
  for (let y = h * 0.9; y > 12; y -= 5.5) {
    const wide = (y / h) ** 0.92 * w * 0.47 * (0.86 + r() * 0.2);
    for (let k = 0; k < 74; k++) {
      const u = r() * 2 - 1, x = w / 2 + u * wide, dy = Math.abs(u) * wide * 0.34 + r() * 7;
      g.strokeStyle = css(PAL.pine, (0.42 + r() * 0.75) * (1.05 - u * 0.2));
      g.lineWidth = 1.3;
      g.beginPath();
      g.moveTo(x, y + dy - 6);
      g.lineTo(x + u * 8 + (r() - 0.5) * 5, y + dy + 5 + r() * 5);
      g.stroke();
    }
    if (snow)
      for (let k = 0; k < 30; k++) {
        const u = r() * 2 - 1;
        leaf(w / 2 + u * wide * 0.94, y + Math.abs(u) * wide * 0.34 - 5 + r() * 3, 3.4, css(0xf6fafd, 0.86 + r() * 0.16));
      }
  }
  g.restore();

  [w, h] = at('poplar');
  trunk(w / 2, h, h * 0.5, 11, 5);
  crown(w / 2, h * 0.46, w * 0.4, h * 0.46, PAL.poplar, PAL.poplarLight, 1100, 3.4);
  g.restore();

  [w, h] = at('palm');
  g.strokeStyle = css(0x8d6b48, 0.8);
  for (let k = 0; k < 40; k++) {
    const t = k / 39, x = w / 2 + 26 * (1 - t) * (1 - t) - 4;
    g.strokeStyle = css(0x96734d, 0.62 + (k % 2) * 0.3);
    g.lineWidth = 15 - t * 5;
    g.beginPath();
    g.moveTo(x, h - t * h * 0.66);
    g.lineTo(x - 0.8, h - (t + 0.03) * h * 0.66);
    g.stroke();
  }
  for (let k = 0; k < 17; k++) {
    const a = -Math.PI * 0.5 + ((k / 16) * 2 - 1) * 2.15 + (r() - 0.5) * 0.12, L = w * (0.4 + r() * 0.08), x0 = w / 2 - 4, y0 = h * 0.33, lit = 0.62 + r() * 0.55;
    for (let s = 0; s < 46; s++) {
      const t = s / 45, x = x0 + Math.cos(a) * L * t, y = y0 + Math.sin(a) * L * t + t * t * L * 0.62, len = Math.sin(Math.min(1, t * 1.15 + 0.12) * 3.1) * 27;
      for (const e of [-1, 1]) {
        g.strokeStyle = css(0x4f9a3c, lit * (e < 0 ? 1.12 : 0.72) * (0.85 + r() * 0.3));
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + Math.cos(a + e * 1.15) * len * 0.8, y + Math.abs(Math.sin(a + e)) * 5 + len * 0.55);
        g.stroke();
      }
    }
  }
  g.restore();

  [w, h] = at('bush');
  crown(w / 2, h * 0.6, w * 0.46, h * 0.42, PAL.bush, snow ? 0xf2f7fb : PAL.poplar, 1100, 4);
  g.restore();
  for (const [name, col, dry] of [['grass', PAL.grass, 0.35], ['dry', PAL.grassDry, 0.8]]) {
    [w, h] = at(name);
    for (let k = 0; k < 330; k++) {
      const x = w * (0.06 + r() * 0.88), H = h * (0.35 + r() * 0.62) * (1 - Math.abs(x / w - 0.5) * 0.8), b = (r() - 0.5) * 44;
      g.strokeStyle = css(r() < dry ? 0xb59f58 : col, 0.5 + r() * 0.75);
      g.lineWidth = 1.4 + r() * 1.4;
      g.beginPath();
      g.moveTo(x, h);
      g.quadraticCurveTo(x + b * 0.2, h - H * 0.6, x + b, h - H);
      g.stroke();
    }
    g.restore();
  }
  // под прозрачными местами — цвет листвы, чтобы по краям не было чёрной каймы
  const im = g.getImageData(0, 0, 1024, 512), p = im.data, base = new THREE.Color(PAL.poplar).convertLinearToSRGB();
  for (let i = 0; i < p.length; i += 4)
    if (p[i + 3] < 8) {
      p[i] = base.r * 200;
      p[i + 1] = base.g * 200;
      p[i + 2] = base.b * 200;
      p[i + 3] = 0;
    }
  const t = new THREE.DataTexture(new Uint8Array(p.buffer.slice(0)), 1024, 512, THREE.RGBAFormat);
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

// Копит крестовины из картинок: дерево — три плоскости, трава — две
export class Leaves {
  constructor() {
    this.p = [];
    this.n = [];
    this.u = [];
    this.c = [];
    this.w = [];
    this.r = []; // корень дерева: рядом с игроком картинку прячем — там стоит объёмное дерево
  }
  add(cell, x, y, z, width, height, planes, turn, shade = 1) {
    const [cx, cy, cw, ch] = CELL[cell], u0 = (cx + 2) / 1024, u1 = (cx + cw - 2) / 1024, v0 = (cy + 2) / 512, v1 = (cy + ch - 2) / 512;
    for (let k = 0; k < planes; k++) {
      const a = turn + (k / planes) * Math.PI, ca = (Math.cos(a) * width) / 2, sa = (Math.sin(a) * width) / 2;
      const q = [[-1, 0], [1, 0], [1, 1], [-1, 0], [1, 1], [-1, 1]];
      for (const [e, t] of q) {
        this.p.push(x + ca * e, y + t * height, z + sa * e);
        // нормали как у шара: крона освещается мягко, плоскостей не видно
        const nx = Math.cos(a) * e * 0.6, nz = Math.sin(a) * e * 0.6, ny = 0.75 + t * 0.4, L = Math.hypot(nx, ny, nz);
        this.n.push(nx / L, ny / L, nz / L);
        this.u.push(e < 0 ? u0 : u1, t ? v0 : v1);
        this.c.push(shade, shade, shade);
        this.w.push(t * Math.min(1.4, height * 0.12));
        this.r.push(x, z);
      }
    }
  }
  mesh(mat) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute('aSway', new THREE.Float32BufferAttribute(this.w, 1));
    if (mat.userData.grove) g.setAttribute('aRoot', new THREE.Float32BufferAttribute(this.r, 2));
    g.computeBoundingSphere();
    const m = new THREE.Mesh(g, mat);
    m.matrixAutoUpdate = false;
    return m;
  }
}
// ближе этого расстояния до камеры листва становится сквозной: дерево у дороги не закрывает машину
export const leafCut = { value: 0 };
export function leafMaterial(PAL, id, time, grove) {
  const mat = new THREE.MeshLambertMaterial({ map: foliageTexture(PAL, id), vertexColors: true, alphaTest: 0.42, side: THREE.DoubleSide });
  mat.userData.grove = !!grove;
  mat.onBeforeCompile = (s) => {
    s.uniforms.uT = time;
    s.uniforms.uCut = leafCut;
    if (grove) s.uniforms.uGrove = grove, airFog(s);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uT;\nattribute float aSway;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat ph = position.x * 0.13 + position.z * 0.17;\ntransformed.x += sin(uT * 1.5 + ph) * aSway * 0.13;\ntransformed.z += cos(uT * 1.2 + ph * 1.3) * aSway * 0.09;' + (grove ? '\nif (distance(aRoot, uGrove.xy) < uGrove.z) transformed = vec3(aRoot.x, -900.0, aRoot.y);' : ''));
    if (grove) s.vertexShader = s.vertexShader.replace('attribute float aSway;', 'attribute float aSway;\nattribute vec2 aRoot;\nuniform vec3 uGrove;');
    // обе стороны листа освещены одинаково
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uCut;')
      .replace('#include <map_fragment>', 'if (vViewPosition.z < uCut) { vec2 q = mod(gl_FragCoord.xy, 4.0); float d = fract(dot(floor(q), vec2(0.4375, 0.8125)) + 0.03); if (smoothstep(uCut * 0.7, uCut, vViewPosition.z) * 0.9 + 0.1 < d) discard; }\n#include <map_fragment>');
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'float faceDirection = 1.0;\nvec3 normal = normalize(vNormal);\nvec3 nonPerturbedNormal = normal;');
  };
  return mat;
}

// ---------- небо: облака, солнце и дымка у горизонта ----------
export function skyMaterial(PAL, sun, time, look = {}) {
  const c = (h) => new THREE.Color(h);
  return new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      uN: { value: noiseTexture() }, uT: time, uTop: { value: c(PAL.skyTop) }, uMid: { value: c(PAL.skyMid) }, uLow: { value: c(PAL.skyLow) }, uCloud: { value: c(PAL.cloud) },
      uSun: { value: sun.clone().normalize() }, uCover: { value: look.cover ?? 0.5 }, uWarm: { value: look.warm ?? 0 }, uStars: { value: 0 }, uAtm: { value: null }, uAtmK: { value: 0 }, uSunT: { value: sun.clone().normalize() }, uCl: { value: null }, uClK: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) }, uCity: { value: 0 }, uGain: { value: GAIN.sky },
    },
    vertexShader: 'varying vec3 vD;\nvoid main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform sampler2D uN; uniform float uT, uCover, uWarm, uStars, uGain; uniform vec3 uTop, uMid, uLow, uCloud, uSun, uSunT; uniform sampler2D uAtm, uCl; uniform float uAtmK, uClK, uCity; uniform vec2 uRes; varying vec3 vD;${ATMO_GLSL}
void main() {
  vec3 d = normalize(vD);
  float h = max(d.y, 0.0), s = max(dot(d, uSun), 0.0);
  vec3 col = mix(mix(uLow, uMid, smoothstep(0.0, 0.2, h)), uTop, smoothstep(0.14, 0.72, h));
  if (uAtmK > 0.001) {
    vec3 at = atmoAt(uAtm, d, uSunT);
    // закат и рассвет: пыль над долиной окрашивает нижнюю часть неба, к солнцу оранжевым, в стороне розовым
    float gold = smoothstep(0.34, 0.03, uSunT.y) * smoothstep(-0.16, -0.01, uSunT.y), near = 0.5 + 0.5 * dot(normalize(d.xz + 1e-5), normalize(uSunT.xz + 1e-5));
    at = mix(at, at * mix(vec3(1.22, 0.80, 0.98), vec3(1.55, 0.80, 0.42), near * near) + vec3(0.30, 0.085, 0.03) * near * near * near, gold * exp(-h * 2.6) * 0.85);
    // городское зарево у горизонта ночью
    at += vec3(1.0, 0.62, 0.32) * uCity * exp(-h * 9.0) * 0.055;
    col = mix(col, at, uAtmK);
    // диск солнца 0,5° (в игре чуть крупнее), у края темнее; сквозь толщу воздуха у горизонта он краснеет
    float sd = dot(d, uSunT), low = smoothstep(-0.02, 0.35, uSunT.y);
    vec3 tint = mix(vec3(1.0, 0.36, 0.10), vec3(1.0, 0.95, 0.86), low);
    col += tint * (smoothstep(0.99990, 0.99996, sd) * 9.0 + pow(max(sd, 0.0), 900.0) * 0.9 + pow(max(sd, 0.0), 60.0) * 0.12) * smoothstep(-0.015, 0.01, uSunT.y);
  } else
  col += (vec3(1.0, 0.86, 0.62) * pow(s, 9.0) * 0.22 + vec3(1.0, 0.94, 0.82) * pow(s, 90.0) * 0.6 + vec3(1.0) * smoothstep(0.9993, 0.9997, s));
  if (uStars > 0.01) {
    // звёзды и луна
    col = mix(col, col * 0.9, uStars);
    vec2 q = d.xz / (h + 0.35) * 34.0, id = floor(q);
    float r = fract(sin(dot(id, vec2(127.1, 311.7))) * 43758.5);
    col += uStars * (1.0 - 0.6 * uCity) * smoothstep(0.09, 0.0, length(fract(q) - 0.5 - (vec2(fract(r * 57.0), fract(r * 91.0)) - 0.5) * 0.7)) * step(0.86, r) * (0.35 + 0.65 * fract(r * 13.0)) * smoothstep(0.02, 0.2, h);
    col += uStars * vec3(0.9, 0.94, 1.0) * smoothstep(0.99925, 0.99945, s);
  }
  if (uClK > 0.5) { vec2 q = gl_FragCoord.xy / uRes, e = 0.75 / vec2(textureSize(uCl, 0)); vec4 v = (texture2D(uCl, q + e) + texture2D(uCl, q - e) + texture2D(uCl, q + vec2(e.x, -e.y)) + texture2D(uCl, q + vec2(-e.x, e.y))) * 0.25; col = col * (1.0 - v.a) + v.rgb; } else {
  // два слоя облаков плывут с разной скоростью; снизу и к солнцу они светлее
  vec2 p = d.xz / (h + 0.16);
  float a = texture2D(uN, p * 0.055 + uT * 0.0007).a * 0.62 + texture2D(uN, p * 0.15 - uT * 0.0011).a * 0.27 + texture2D(uN, p * 0.42 + 0.2).a * 0.11;
  float b = texture2D(uN, (p + uSun.xz * 0.55) * 0.055 + uT * 0.0007).a * 0.62 + texture2D(uN, (p + uSun.xz * 0.3) * 0.15 - uT * 0.0011).a * 0.38;
  float edge = mix(0.55, 0.3, uCover), m = smoothstep(edge, edge + 0.13, a) * smoothstep(0.02, 0.16, h);
  float lit = clamp(0.62 + (a - b) * 3.2, 0.0, 1.0);
  vec3 cl = mix(uCloud * vec3(0.6, 0.66, 0.76), uCloud * vec3(1.04, 1.02, 0.99), lit) + vec3(1.0, 0.8, 0.5) * pow(s, 6.0) * (0.12 + uWarm * 0.3);
  col = mix(col, cl, m * 0.93);
  }
  // ACES приглушает и сдвигает синий к бирюзе — заранее возвращаем небу глубину
  float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = max(mix(vec3(lum), col, 1.3) * vec3(1.0, 0.93, 1.0), 0.0);
  gl_FragColor = vec4(col * uGain, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
  });
}

// ---------- вода: волны из двух бегущих карт, отражение неба, блики солнца ----------
// river: лента реки с атрибутом aR — глубина от берега, поглощение света в толще воды, течение вдоль русла
export function waterMaterial(PAL, sun, time, river = false) {
  const c = (h) => new THREE.Color(h);
  const fogU = THREE.UniformsUtils.clone(THREE.UniformsLib.fog);
  return new THREE.ShaderMaterial({
    fog: true,
    defines: river ? { RIVER: 1 } : {},
    transparent: river,
    depthWrite: !river,
    side: river ? THREE.DoubleSide : THREE.FrontSide,
    uniforms: { ...fogU, uGain: { value: 1.05 }, uN: { value: noiseTexture() }, uT: time, uDeep: { value: c(PAL.waterDeep).multiplyScalar(0.55) }, uShal: { value: c(PAL.water).multiplyScalar(0.75) }, uSky: { value: c(PAL.skyMid) }, uLow: { value: c(PAL.skyLow) }, uSun: { value: sun.clone().normalize() } },
    vertexShader: `#include <fog_pars_vertex>
varying vec3 vW;
#ifdef RIVER
attribute vec3 aR; varying vec3 vR;
#endif
void main() {
#ifdef RIVER
  vR = aR;
#endif
  vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}`,
    fragmentShader: `#include <fog_pars_fragment>
uniform sampler2D uN; uniform float uT, uGain; uniform vec3 uDeep, uShal, uSky, uLow, uSun; varying vec3 vW;
#ifdef RIVER
varying vec3 vR;
#endif
float wave(vec2 p) { return texture2D(uN, p * 0.018 + vec2(uT * 0.011, uT * 0.004)).a + texture2D(uN, p * 0.05 - vec2(uT * 0.013, uT * 0.018)).a * 0.6 + texture2D(uN, p * 0.17 + uT * 0.02).a * 0.22; }
void main() {
  vec3 V = normalize(cameraPosition - vW);
#ifdef RIVER
  // узор едет по течению: у берега медленнее, чем на стрежне
  float side = clamp(abs(vR.x) / vR.y, 0.0, 1.0);
  vec2 P = vec2(vR.x, (vR.z - uT * (1.7 - side * side)) * 0.62) * 1.15;
#else
  vec2 P = vW.xz;
#endif
  float dist = length(cameraPosition - vW), e = 0.7, h0 = wave(P), k = 1.5 / (1.0 + dist * 0.012);
#ifdef RIVER
  k *= 0.42;
#endif
  vec3 n = normalize(vec3((h0 - wave(P + vec2(e, 0.0))) * k, e * 0.62, (h0 - wave(P + vec2(0.0, e))) * k));
  float f = 0.03 + 0.97 * pow(1.0 - max(dot(n, V), 0.0), 5.0);
  vec3 R = reflect(-V, n);
  vec3 sky = mix(uLow, uSky, smoothstep(0.0, 0.45, abs(R.y)));
#ifdef RIVER
  // глубина в метрах — тот же профиль русла, что в dushanbe.js; путь света внутри воды длиннее при взгляде вскользь
  float bank = smoothstep(vR.y - 3.0, vR.y + 13.0, abs(vR.x)), depth = max(0.0, 6.0 * (1.0 - bank) - 4.3);
  float way = depth / max(0.35, V.y);
  vec3 T = exp(-vec3(1.05, 0.62, 0.52) * way);
  float edge = 1.0 - smoothstep(vR.y - 0.6, vR.y + 2.0, abs(vR.x) + (h0 - 0.9) * 0.9);
  // горная вода с мутью: серо-бирюзовая, яркость берём у общей воды — она уже знает время суток
  vec3 body = mix(uShal, uDeep, 1.0 - T.g);
  body = mix(vec3(dot(body, vec3(0.3, 0.55, 0.15))), body, 0.42) * vec3(1.05, 1.0, 0.84);
  float a = clamp(max(1.0 - dot(T, vec3(0.3333)), f), 0.0, 1.0);
  vec3 col = mix(body, sky, clamp(f, 0.0, 0.85));
#else
  vec3 col = mix(mix(uDeep, uShal, smoothstep(0.75, 1.15, h0)), sky, clamp(f, 0.0, 0.85));
#endif
  float s = max(dot(R, uSun), 0.0);
  col += vec3(1.0, 0.93, 0.78) * (pow(s, 180.0) * 1.6 + pow(s, 22.0) * 0.12);
  col += smoothstep(1.2, 1.36, h0) * 0.16;
#ifdef RIVER
  // тонкая светлая кромка у самого берега
  float foam = smoothstep(0.35, 0.8, edge) * (1.0 - smoothstep(0.8, 1.0, edge)) * smoothstep(0.8, 1.15, h0);
  col += foam * 0.22 * uLow;
  gl_FragColor = vec4(col * uGain, max(a, foam * 0.6) * edge);
#else
  gl_FragColor = vec4(col * uGain, 1.0);
#endif
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`,
  });
}
