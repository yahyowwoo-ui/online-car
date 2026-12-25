// Краска, металл, стекло и свет фар машин, отражения неба и студия гаража.
// Вид поверхности записан в модели: альфа цвета вершины = номер класса × 28 (см. scripts/make-cars.py).
import * as THREE from 'three';
import { MOOD } from './nature.js';
import { dentUniforms, DENT_VERT_HEAD, DENT_VERT, DENT_FRAG_HEAD, DENT_COLOR } from './damage.js';

export const CLS = { paint: 0, coat: 1, metal: 2, matte: 3, glass: 4, lens: 5, lamp: 6, tail: 7, reverse: 8, amber: 9 };

// env — отражения вокруг машины (небо карты или студия); low — простой дешёвый материал для слабых устройств
// low, near — все машины; ownLow, ownHi — своя: её качество настраивается отдельно от города
export const gfx = { env: null, low: false, near: 13, ownLow: false, ownHi: true };
const live = new Set();

const HEAD = `uniform vec2 uTurn; uniform vec3 uTopC, uLowC, uGndC, uPaint, uLight, uStickC; uniform vec4 uRim; uniform float uChar, uTint, uMatte, uMetal, uPearl, uChrome, uCarbon, uStick;
varying vec3 vObj;
float cutAt(float e, float x) { float w = max(fwidth(x), 1e-4); return smoothstep(e - w, e + w, x); }
float inBand(float a, float b, float x) { return cutAt(a, x) * (1.0 - cutAt(b, x)); }
// наклейки: рисунок по месту на кузове, поэтому он одинаковый вблизи и вдали
vec4 sticker(vec3 p) {
  float ax = abs(p.x), side = smoothstep(0.6, 0.66, ax);
  if (uStick < 1.5) return vec4(uStickC, inBand(0.07, 0.23, ax));
  if (uStick < 2.5) {
    float y = p.y - 0.6 - 0.1 * sin(p.z * 1.5 + 0.6), w = (0.085 * smoothstep(2.3, -0.9, p.z) + 0.012) * smoothstep(-2.0, -1.0, p.z);
    return vec4(uStickC, side * step(-1.95, p.z) * max(inBand(-w, w, y), inBand(w + 0.03, w + 0.045, y)));
  }
  if (uStick < 3.5) {
    float t = mix(p.x * 1.15 + 9.0, p.y * 1.9 + 4.0, side), tooth = abs(fract(t * 2.1) * 2.0 - 1.0), small = abs(fract(t * 4.7 + 0.3) * 2.0 - 1.0);
    float e = p.z - 0.25 - 1.15 * tooth * tooth - 0.35 * small + 0.12 * sin(p.z * 9.0 + t * 7.0);
    return vec4(mix(mix(uStickC, vec3(1.0, 0.85, 0.35), 0.6), mix(uStickC, uStickC * 0.55, smoothstep(0.5, 1.7, e)), cutAt(0.07, e)), cutAt(0.0, e));
  }
  if (uStick < 4.5) {
    vec2 q = vec2(p.z, mix(p.x, p.y, side)) * 5.2;
    vec2 c = floor(q);
    float on = mod(c.x + c.y, 2.0), keep = step(fract(sin(dot(c, vec2(12.9, 78.2))) * 43758.5), smoothstep(0.1, -1.9, c.x / 5.2));
    return vec4(uStickC, on * keep);
  }
  if (uStick < 5.5) {
    // атлас: ромбы с зубцами, цвета как на таджикской ткани
    float v = mix((ax - 0.0) / 0.34, (p.y - 0.52) / 0.17, side), d = abs(fract(p.z * 1.55) - 0.5) * 2.0;
    float r = d + abs(v) * 0.9 + 0.06 * sin(p.z * 60.0), n = floor(r * 4.0);
    vec3 c = n < 1.0 ? vec3(0.95, 0.72, 0.05) : n < 2.0 ? vec3(0.62, 0.02, 0.05) : n < 3.0 ? vec3(0.9, 0.88, 0.8) : n < 4.0 ? vec3(0.02, 0.3, 0.16) : n < 5.0 ? vec3(0.02, 0.05, 0.3) : vec3(0.62, 0.02, 0.05);
    float edge = inBand(0.86, 1.0, abs(v));
    return vec4(mix(c, vec3(0.95, 0.72, 0.05), edge), 1.0 - cutAt(1.0, abs(v)));
  }
  float y = p.y - 0.6 - 0.05 * p.z;
  return vec4(mix(uStickC, vec3(0.9), inBand(-0.022, 0.0, y)), 1.0 - cutAt(0.0, y));
}
`;
const CLASS = `
  int cls = int(floor(vColor.a * 255.0 / 28.0 + 0.5));
  diffuseColor.a = 1.0;
  if (cls == 0) {
    diffuseColor.rgb *= mix(uPaint, uPaint * 0.8 + 0.3, uChrome);
    if (uCarbon > 0.5) {
      // карбон: диагональное плетение под лаком, вдали — ровный тёмный тон
      vec2 q = (abs(vObj.x) > 0.62 ? vObj.zy : vObj.xz) * 70.0, id = floor(q);
      float fade = clamp(1.4 - max(fwidth(q.x), fwidth(q.y)) * 1.6, 0.0, 1.0), tw = step(1.5, mod(id.x + id.y, 4.0)), rib = 0.75 + 0.5 * abs(fract(tw > 0.5 ? q.x : q.y) - 0.5);
      diffuseColor.rgb = mix(vec3(0.02), mix(vec3(0.010), vec3(0.036), tw) * rib, fade) + uPaint * 0.012;
    } else {
      // блёстки металлика: видны вблизи, вдали сливаются — не рябит
      float d = 1.0 - smoothstep(3.0, 10.0, length(vViewPosition)), fl = fract(sin(dot(floor(vObj * 420.0), vec3(12.9898, 78.233, 37.719))) * 43758.5453);
      diffuseColor.rgb *= 1.0 + (fl - 0.5) * d * (1.0 - uMatte) * mix(0.16, 0.8, uMetal);
    }
    if (uStick > 0.5) { vec4 s = sticker(vObj); diffuseColor.rgb = mix(diffuseColor.rgb, s.rgb * vColor.rgb, s.a); }
  }
  // диски и суппорты своего цвета; тормозной диск (серый) остаётся стальным
  if (uRim.a > 2.5) diffuseColor.rgb = uRim.rgb;
  else if (uRim.a > 0.5 && ((cls == 2 && abs(vColor.r - 0.216) > 0.03) || (cls == 1 && vColor.g > 0.5))) diffuseColor.rgb = uRim.rgb * (vColor.r > 0.3 || uRim.a > 1.5 ? 1.0 : 0.35);
` + DENT_COLOR + `
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.018, 0.016, 0.015), uChar);`;
const GLOW = `
  if (cls == 0 && uPearl > 0.5) diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.gbr * 0.75 + diffuseColor.brg * 0.35 + 0.05, pow(1.0 - max(dot(normal, normalize(vViewPosition)), 0.0), 1.4) * 0.85);
  // помятый металл: грани видны, блик ломается
  if (vDent > 0.03 && cls <= 3) normal = normalize(mix(normal, normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))), clamp(vDent * 0.8, 0.0, 0.75)));
  if (cls == 6) totalEmissiveRadiance += vColor.rgb * (0.22 + 1.5 * uLight.x) * (1.0 - uChar) * (1.0 - dead);
  if (cls == 7) totalEmissiveRadiance += (vec3(0.22, 0.004, 0.006) + vec3(1.0, 0.07, 0.03) * uLight.y) * (1.0 - uChar) * (1.0 - dead);
  // поворотник: секции загораются от середины машины к краю
  if (cls == 9) totalEmissiveRadiance += vec3(1.0, 0.36, 0.02) * (0.05 + 1.9 * smoothstep(-0.03, 0.03, (vObj.x > 0.0 ? uTurn.x : uTurn.y) * 0.62 - max(0.0, abs(vObj.x) - 0.42))) * (1.0 - uChar) * (1.0 - dead);
  if (cls == 8) totalEmissiveRadiance += vec3(1.0, 0.98, 0.94) * uLight.z * (1.0 - uChar) * (1.0 - dead);`;
// шероховатость, металл и лак для каждого класса
const ROUGH = `float roughnessFactor = cls == 0 ? mix(mix(mix(0.34, 0.62, uMatte), 0.3, uMetal), 0.05, uChrome) : cls == 1 ? 0.3 : cls == 2 ? 0.24 : cls == 3 ? 0.78 : cls == 4 ? 0.04 : 0.18;
  roughnessFactor = mix(roughnessFactor, 0.95, uChar);
  roughnessFactor = mix(roughnessFactor, 0.72, scr);`;
const METAL = `float metalnessFactor = cls == 0 ? mix(mix(0.28 * (1.0 - uMatte) * (1.0 - uCarbon), 0.72, uMetal), 0.97, uChrome) : cls == 2 ? 0.92 : 0.0;
  metalnessFactor *= 1.0 - uChar;`;
const COAT = `#include <lights_physical_fragment>
  #ifdef USE_CLEARCOAT
    material.clearcoat = (1.0 - scr) * (cls == 0 ? 1.0 - uMatte : cls == 1 || cls == 4 || cls >= 6 ? 1.0 : 0.0) * (1.0 - uChar);
  #endif`;
const GLASS = `
  {
    vec3 sp = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
    // боковые и заднее стекло высыпались, лобовое — в трещинах, но держится
    bool sideG = abs(vObj.x) > 0.56 && abs(vObj.z) < 1.15;
    if (cls == 4 && (sideG ? (vObj.x > 0.0 ? uGlassB.z : uGlassB.w) : vObj.z < 0.0 ? uGlassB.y : 0.0) > 0.5) discard;
    if (cls == 5 && (vObj.z > 0.0 ? (vObj.x > 0.0 ? uLampB.x : uLampB.y) : (vObj.x > 0.0 ? uLampB.z : uLampB.w)) > 0.5) discard;
    float cr = cls == 4 && !sideG && vObj.z > 0.0 && uGlassB.x > 0.0 ? clamp(crack((vObj.xy - vec2(0.24, 1.0)) * vec2(1.0, 1.35), uGlassB.x), 0.0, 1.0) : 0.0;
    sp += cr * vec3(0.5, 0.55, 0.56) * (0.25 + dot(uLowC, vec3(0.33)));
    float a = cls == 5 ? 0.07 : uTint, l = max(sp.r, max(sp.g, sp.b)), a2 = clamp(a + l * 1.1, 0.02, 1.0);
    outgoingLight = (max(outgoingLight - sp, 0.0) * a + sp) / a2;
    diffuseColor.a = a2;
  }
  #include <opaque_fragment>`;
const CHEAP = `
  {
    float gloss = cls == 3 ? 0.04 : cls == 2 ? 0.8 : cls == 0 ? 1.0 - 0.8 * uMatte + 2.2 * uChrome + 0.5 * uMetal : 1.0;
    gloss *= 1.0 - uChar;
    vec3 eyeD = normalize(vViewPosition), refl = reflect(-eyeD, normal);
    float upR = dot(refl, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz)), edge = pow(1.0 - max(dot(normal, eyeD), 0.0), 3.0);
    vec3 sky = mix(uGndC, mix(uLowC, uTopC, smoothstep(0.08, 0.8, upR)), smoothstep(-0.05, 0.1, upR));
    outgoingLight = mix(outgoingLight, sky, gloss * (0.06 + 0.5 * edge));
    #if NUM_DIR_LIGHTS > 0
      outgoingLight += gloss * pow(max(dot(refl, directionalLights[0].direction), 0.0), 90.0) * directionalLights[0].color * 0.32;
    #endif
  }
  #include <opaque_fragment>`;

// Краски и свет свои у каждой машины (uniforms), а программа видеокарты — одна на всех.
export function carMaterial(U, glass = false, simple = gfx.low) {
  const low = simple && !glass;
  const m = low ? new THREE.MeshLambertMaterial({ vertexColors: true }) : glass
    ? new THREE.MeshStandardMaterial({ vertexColors: true, transparent: true, depthWrite: false })
    : new THREE.MeshPhysicalMaterial({ vertexColors: true, clearcoat: 1, clearcoatRoughness: 0.035 });
  if (!low) (m.envMap = gfx.env), (m.envMapIntensity = glass ? 0.95 : 0.66);
  m.customProgramCacheKey = () => (low ? 'car-low' : glass ? 'car-glass' : 'car');
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U, { uTopC: MOOD.top, uLowC: MOOD.low, uGndC: MOOD.gnd });
    s.vertexShader = 'varying vec3 vObj;\n' + DENT_VERT_HEAD + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvObj = position;' + DENT_VERT);
    let f = HEAD + DENT_FRAG_HEAD + s.fragmentShader;
    const put = (a, b) => (f = f.replace(`#include <${a}>`, b));
    put('color_fragment', '#include <color_fragment>' + CLASS);
    put('emissivemap_fragment', '#include <emissivemap_fragment>' + GLOW);
    if (low) put('opaque_fragment', CHEAP);
    else {
      put('roughnessmap_fragment', ROUGH);
      put('metalnessmap_fragment', METAL);
      put('lights_physical_fragment', COAT);
      // рассеянный свет неба уже даёт полусферный источник: из карты отражений берём только блики
      put('lights_fragment_maps', '#include <lights_fragment_maps>\n#if defined(USE_ENVMAP) && defined(RE_IndirectDiffuse)\n  iblIrradiance *= 0.15;\n#endif');
      if (glass) put('opaque_fragment', GLASS);
    }
    s.fragmentShader = f;
  };
  live.add(m);
  m.addEventListener('dispose', () => live.delete(m));
  return m;
}
export const carUniforms = (hex) => ({ uPaint: { value: new THREE.Color(hex) }, uLight: { value: new THREE.Vector3() }, uTurn: { value: new THREE.Vector2() }, uChar: { value: 0 }, uTint: { value: 0.62 }, uMatte: { value: 0 }, uMetal: { value: 0 }, uPearl: { value: 0 }, uChrome: { value: 0 }, uCarbon: { value: 0 },
  uStick: { value: 0 }, uStickC: { value: new THREE.Color(0xffffff) }, uRim: { value: new THREE.Vector4(0, 0, 0, 0) }, ...dentUniforms(),
});
// колёса и суппорты: свет и копоть общие с кузовом, а цвет свой и без наклеек
export const rimUniforms = (U) => ({ ...U, ...dentUniforms(), uStick: { value: 0 }, uRim: { value: new THREE.Vector4(0, 0, 0, 0) } });

// ---------- спойлеры: крыло с настоящим профилем, стойки и шайбы по краям ----------
const wings = new Map();
export function wingGeo(kind, w) {
  const key = kind + w;
  if (wings.has(key)) return wings.get(key);
  const P = [], N = [], C = [], I = [], col = { paint: [255, 0], black: [16, 84], red: [140, 28] };
  const v = (p, n, m) => (P.push(...p), N.push(...n), C.push(col[m][0], m === 'red' ? 2 : col[m][0], m === 'red' ? 2 : col[m][0], col[m][1]), P.length / 3 - 1);
  const face = (q, m) => {
    const e = [0, 1, 2].map((k) => q[1][k] - q[0][k]), f = [0, 1, 2].map((k) => q[2][k] - q[0][k]), n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], L = Math.hypot(...n) || 1;
    const i = q.map((p) => v(p, n.map((x) => x / L), m));
    for (let k = 1; k < q.length - 1; k++) I.push(i[0], i[k], i[k + 1]);
  };
  // профиль [z, y] тянем по ширине; нормали гладкие вдоль профиля
  const loft = (prof, x0, x1, m, bend = () => [0, 0], n = 14) => {
    const nr = prof.map((_, k) => {
      const a = prof[(k - 1 + prof.length) % prof.length], b = prof[(k + 1) % prof.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      return [0, -(b[0] - a[0]) / L, (b[1] - a[1]) / L];
    });
    const rows = [];
    for (let i = 0; i <= n; i++) {
      const x = x0 + ((x1 - x0) * i) / n, [dy, dz] = bend(x);
      rows.push(prof.map(([z, y], k) => v([x, y + dy, z + dz], nr[k].map((q) => -q), m)));
    }
    for (let i = 0; i < n; i++) for (let k = 0; k < prof.length; k++) { const q = (k + 1) % prof.length; I.push(rows[i][k], rows[i + 1][k], rows[i + 1][q], rows[i][k], rows[i + 1][q], rows[i][q]); }
    for (const [x, rev] of [[x0, 0], [x1, 1]]) { const [dy, dz] = bend(x), q = prof.map(([z, y]) => [x, y + dy, z + dz]); face(rev ? q.reverse() : q, m); }
  };
  const foil = (len, t, tilt) => {
    const o = [], c = Math.cos(tilt), s = Math.sin(tilt);
    const add = (u, y) => o.push([(0.5 - u) * len * c - y * s, (0.5 - u) * len * -s + y * c]);
    for (const u of [0, 0.04, 0.14, 0.32, 0.55, 0.8, 1]) add(u, t * (u === 0 ? 0 : 0.22 * Math.sin(Math.PI * Math.sqrt(u)) + 0.02));
    for (const u of [0.8, 0.55, 0.32, 0.14, 0.04]) add(u, -t * (0.62 * Math.sin(Math.PI * Math.sqrt(u)) + 0.02));
    return o;
  };
  const plate = (x, y0, y1, z0, z1, t, m, slant = 0) => loft([[z0, y0], [z1, y0], [z1 - slant, y1], [z0 - slant, y1]].reverse(), x - t / 2, x + t / 2, m, undefined, 1);
  if (kind === 'duck') loft([[0.2, -0.03], [0.19, 0.012], [0.06, 0.035], [-0.1, 0.1], [-0.135, 0.105], [-0.14, 0.085], [-0.1, -0.03]], -w / 2, w / 2, 'paint', (x) => [-0.02 * (x / (w / 2)) ** 4, 0.1 * (x / (w / 2)) ** 4]);
  if (kind === 'wing') {
    loft(foil(0.24, 0.1, -0.12), -w / 2, w / 2, 'paint', (x) => [0.2 - 0.045 * (x / (w / 2)) ** 4, 0]);
    for (const s of [-1, 1]) plate(s * w * 0.32, -0.04, 0.19, -0.03, 0.06, 0.035, 'black', 0.03);
  }
  if (kind === 'race') {
    loft(foil(0.32, 0.12, -0.16), -w / 2, w / 2, 'black', () => [0.36, 0]);
    loft(foil(0.13, 0.06, -0.55), -w / 2, w / 2, 'red', () => [0.43, -0.17]);
    for (const s of [-1, 1]) {
      plate(s * w * 0.27, -0.04, 0.35, -0.07, 0.09, 0.022, 'black', 0.02);
      plate(s * (w / 2 + 0.008), 0.24, 0.52, -0.25, 0.19, 0.016, 'black', 0);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setIndex(I);
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('color', new THREE.Uint8BufferAttribute(C, 4, true));
  wings.set(key, g);
  return g;
}

// ---------- неон под днищем ----------
let neonTex = null;
export const neonGeo = new THREE.PlaneGeometry(4.2, 7).rotateX(-Math.PI / 2);
export const neonBar = new THREE.CapsuleGeometry(0.018, 1.9, 3, 8).rotateX(Math.PI / 2);
export function neonMaterial(hex) {
  if (!neonTex) {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 192;
    const g = c.getContext('2d'), d = g.createImageData(128, 192);
    for (let y = 0; y < 192; y++)
      for (let x = 0; x < 128; x++) {
        // ярко у кромки кузова, наружу мягко гаснет
        const u = Math.max(0, Math.abs(x - 63.5) - 26) / 36, v = Math.max(0, Math.abs(y - 95.5) - 58) / 36, r = Math.hypot(u, v), k = Math.max(0, 1 - r) ** 2.1;
        d.data.set([255, 255, 255, 255 * k], (y * 128 + x) * 4);
      }
    g.putImageData(d, 0, 0);
    neonTex = new THREE.CanvasTexture(c);
    neonTex.userData.shared = true;
  }
  return new THREE.MeshBasicMaterial({ map: neonTex, color: hex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -3 });
}


export function setEnv(tex) {
  if (gfx.env === tex) return;
  const fresh = !gfx.env !== !tex;
  gfx.env = tex;
  for (const m of live) if (!m.isMeshLambertMaterial) (m.envMap = tex), fresh && (m.needsUpdate = true);
}

// ---------- отражения ----------
let pmrem = null;
export const resetBake = () => (pmrem = null); // видеокарта перезапустилась
function bake(renderer, scene, far) {
  pmrem ??= new THREE.PMREMGenerator(renderer);
  const t = pmrem.fromScene(scene, 0, 0.1, far);
  scene.traverse((o) => o.geometry && (o.geometry.dispose(), o.material.dispose()));
  return t;
}
// небо карты + земля и тёмная полоса деревьев у горизонта: по ней и читается форма кузова
export function mapEnv(renderer, sky, ground, trees) {
  const s = new THREE.Scene(), add = (g, c, side = THREE.DoubleSide) => s.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: c, side, fog: false })));
  s.add(sky);
  add(new THREE.CircleGeometry(2400, 40).rotateX(-Math.PI / 2).translate(0, -1, 0), ground);
  const ring = new THREE.CylinderGeometry(60, 60, 9, 60, 1, true).translate(0, 3, 0), p = ring.attributes.position;
  for (let i = 0; i < p.count; i++) if (p.getY(i) > 3) p.setY(i, 3 + 2.5 * (1 + Math.sin((i % 61) * 2.4)) + 2 * Math.sin((i % 61) * 0.7));
  add(ring, trees);
  return bake(renderer, s, 6000);
}
export function studioEnv(renderer) {
  const s = new THREE.Scene(), box = (x, y, z, w, h, d, c, k = 1) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) }));
    m.position.set(x, y, z);
    s.add(m);
  };
  const room = new THREE.Mesh(new THREE.BoxGeometry(24, 9, 24), new THREE.MeshBasicMaterial({ color: 0x2b2f35, side: THREE.BackSide }));
  room.position.y = 4;
  s.add(room);
  box(0, -0.6, 0, 24, 0.2, 24, 0x101114);
  for (const x of [-4.6, 0, 4.6]) box(x, 7.4, 0, 1.9, 0.1, 17, 0xffffff, 3.6); // софтбоксы под потолком
  box(-11, 3, 0, 0.1, 2.6, 16, 0xdfeaff, 2.0);
  box(11, 3, 0, 0.1, 2.6, 16, 0xfff0d8, 2.0);
  box(0, 3.4, 11.5, 12, 1.2, 0.1, 0xffffff, 1.4);
  box(0, 3.4, -11.5, 12, 1.2, 0.1, 0xffffff, 0.8);
  return bake(renderer, s, 60);
}

// ---------- студия гаража ----------
export class Studio {
  constructor(scene) {
    this.group = new THREE.Group();
    this.group.visible = false;
    const tex = (w, h, draw) => {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      draw(c.getContext('2d'));
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    };
    const basic = (o) => new THREE.MeshBasicMaterial({ fog: false, toneMapped: false, ...o });
    // тёмный глянцевый пол: сквозь него просвечивает отражение машины
    const floor = new THREE.Mesh(new THREE.CircleGeometry(13, 64).rotateX(-Math.PI / 2), basic({
      transparent: true, opacity: 0.86,
      map: tex(512, 512, (g) => {
        const l = g.createRadialGradient(256, 256, 20, 256, 256, 256);
        for (const [k, c] of [[0, '#4a4f57'], [0.28, '#33373e'], [0.6, '#1d2025'], [1, '#111317']]) l.addColorStop(k, c);
        g.fillStyle = l;
        g.fillRect(0, 0, 512, 512);
        g.strokeStyle = 'rgba(255,255,255,.05)';
        g.lineWidth = 1;
        for (let i = 0; i <= 512; i += 64) g.strokeRect(i, -1, 64, 514), g.strokeRect(-1, i, 514, 64);
      }),
    }));
    const ring = new THREE.Mesh(new THREE.RingGeometry(3.55, 3.62, 128).rotateX(-Math.PI / 2).translate(0, 0.004, 0), basic({ color: 0xffc61a }));
    this.group.add(ring);
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(13, 13, 8, 64, 1, true).translate(0, 4, 0), basic({
      side: THREE.BackSide,
      map: tex(1024, 256, (g) => {
        const l = g.createLinearGradient(0, 0, 0, 256);
        for (const [k, c] of [[0, '#0d0f12'], [0.45, '#262a30'], [0.82, '#1b1e23'], [1, '#111317']]) l.addColorStop(k, c);
        g.fillStyle = l;
        g.fillRect(0, 0, 1024, 256);
        for (let i = 0; i < 16; i++) {
          g.fillStyle = i % 2 ? 'rgba(255,255,255,.018)' : 'rgba(0,0,0,.12)';
          g.fillRect(i * 64, 0, 62, 256);
        }
        g.fillStyle = '#ffc61a';
        g.fillRect(0, 214, 1024, 3);
      }),
    }));
    const lamp = basic({ color: 0xffffff });
    this.group.add(floor, wall);
    for (const x of [-4.2, 0, 4.2]) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 13), lamp);
      b.position.set(x, 6.4, 0);
      this.group.add(b);
    }
    const roof = new THREE.Mesh(new THREE.CircleGeometry(13, 48).rotateX(Math.PI / 2).translate(0, 6.6, 0), basic({ color: 0x0d0f12 }));
    this.group.add(roof);
    scene.add(this.group);
  }
  // отражение машины в полу — её перевёрнутая копия под ним
  mirror(car) {
    if (this.copy) {
      this.group.remove(this.copy);
      this.copy.traverse((o) => o.isInstancedMesh && o.dispose());
    }
    this.copy = null;
    if (!car) return;
    this.copy = car.group.clone(true);
    this.copy.scale.y = -1;
    this.group.add(this.copy);
  }
}
