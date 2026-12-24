// Краска, металл, стекло и свет фар машин, отражения неба и студия гаража.
// Вид поверхности записан в модели: альфа цвета вершины = номер класса × 28 (см. scripts/make-cars.py).
import * as THREE from 'three';

export const CLS = { paint: 0, coat: 1, metal: 2, matte: 3, glass: 4, lens: 5, lamp: 6, tail: 7, reverse: 8 };

// env — отражения вокруг машины (небо карты или студия); low — простой дешёвый материал для слабых устройств
export const gfx = { env: null, low: false, near: 13 };
const live = new Set();

const HEAD = 'uniform vec3 uPaint, uLight; uniform float uChar, uTint, uMatte;\n';
const CLASS = `
  int cls = int(floor(vColor.a * 255.0 / 28.0 + 0.5));
  diffuseColor.a = 1.0;
  if (cls == 0) diffuseColor.rgb *= uPaint;
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.018, 0.016, 0.015), uChar);`;
const GLOW = `
  if (cls == 6) totalEmissiveRadiance += vColor.rgb * (0.22 + 1.5 * uLight.x) * (1.0 - uChar);
  if (cls == 7) totalEmissiveRadiance += (vec3(0.22, 0.004, 0.006) + vec3(1.0, 0.07, 0.03) * uLight.y) * (1.0 - uChar);
  if (cls == 8) totalEmissiveRadiance += vec3(1.0, 0.98, 0.94) * uLight.z * (1.0 - uChar);`;
// шероховатость, металл и лак для каждого класса
const ROUGH = `float roughnessFactor = cls == 0 ? mix(0.34, 0.62, uMatte) : cls == 1 ? 0.3 : cls == 2 ? 0.24 : cls == 3 ? 0.78 : cls == 4 ? 0.04 : 0.18;
  roughnessFactor = mix(roughnessFactor, 0.95, uChar);`;
const METAL = `float metalnessFactor = cls == 0 ? 0.28 * (1.0 - uMatte) : cls == 2 ? 0.92 : 0.0;
  metalnessFactor *= 1.0 - uChar;`;
const COAT = `#include <lights_physical_fragment>
  #ifdef USE_CLEARCOAT
    material.clearcoat = (cls == 0 ? 1.0 - uMatte : cls == 1 || cls == 4 || cls >= 6 ? 1.0 : 0.0) * (1.0 - uChar);
  #endif`;
const GLASS = `
  {
    vec3 sp = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
    float a = cls == 5 ? 0.07 : uTint, l = max(sp.r, max(sp.g, sp.b)), a2 = clamp(a + l * 1.1, 0.02, 1.0);
    outgoingLight = (max(outgoingLight - sp, 0.0) * a + sp) / a2;
    diffuseColor.a = a2;
  }
  #include <opaque_fragment>`;
const CHEAP = `
  {
    float gloss = cls == 3 ? 0.04 : cls == 2 ? 0.8 : cls == 0 ? 1.0 - 0.8 * uMatte : 1.0;
    gloss *= 1.0 - uChar;
    vec3 eyeD = normalize(vViewPosition), refl = reflect(-eyeD, normal);
    float upR = dot(refl, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz)), edge = pow(1.0 - max(dot(normal, eyeD), 0.0), 3.0);
    vec3 sky = mix(vec3(0.13, 0.14, 0.15), mix(vec3(0.72, 0.84, 0.95), vec3(0.25, 0.52, 0.9), smoothstep(0.1, 0.85, upR)), smoothstep(-0.04, 0.08, upR));
    outgoingLight = mix(outgoingLight, sky, gloss * (0.06 + 0.5 * edge));
    #if NUM_DIR_LIGHTS > 0
      outgoingLight += gloss * pow(max(dot(refl, directionalLights[0].direction), 0.0), 90.0) * vec3(1.0, 0.95, 0.85);
    #endif
  }
  #include <opaque_fragment>`;

// Краски и свет свои у каждой машины (uniforms), а программа видеокарты — одна на всех.
export function carMaterial(U, glass = false) {
  const low = gfx.low && !glass;
  const m = low ? new THREE.MeshLambertMaterial({ vertexColors: true }) : glass
    ? new THREE.MeshStandardMaterial({ vertexColors: true, transparent: true, depthWrite: false })
    : new THREE.MeshPhysicalMaterial({ vertexColors: true, clearcoat: 1, clearcoatRoughness: 0.035 });
  if (!low) (m.envMap = gfx.env), (m.envMapIntensity = glass ? 0.9 : 0.72);
  m.customProgramCacheKey = () => (low ? 'car-low' : glass ? 'car-glass' : 'car');
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U);
    let f = HEAD + s.fragmentShader;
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
export const carUniforms = (hex) => ({ uPaint: { value: new THREE.Color(hex) }, uLight: { value: new THREE.Vector3() }, uChar: { value: 0 }, uTint: { value: 0.62 }, uMatte: { value: 0 } });

export function setEnv(tex) {
  if (gfx.env === tex) return;
  const fresh = !gfx.env !== !tex;
  gfx.env = tex;
  for (const m of live) if (!m.isMeshLambertMaterial) (m.envMap = tex), fresh && (m.needsUpdate = true);
}

// ---------- отражения ----------
let pmrem = null;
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
    const basic = (o) => new THREE.MeshBasicMaterial({ fog: false, ...o });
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
