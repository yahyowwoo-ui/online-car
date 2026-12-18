// Фотореалистичные PBR-текстуры (Poly Haven, лицензия CC0 — можно использовать где угодно, без указания автора).
// Файлы лежат в public/textures (1024/512 px, пережаты в JPEG). В офлайн-сборке они встроены в HTML.
import * as THREE from 'three';

const loader = new THREE.TextureLoader();
const cache = new Map();

// name — имя файла без .jpg; color=true для цветовой карты (sRGB), false для normal/roughness
export function pbrTex(name, repeatX = 1, repeatY = 1, color = false) {
  const key = name + '|' + repeatX + '|' + repeatY;
  if (cache.has(key)) return cache.get(key);
  const t = loader.load(`/textures/${name}.jpg`);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeatX, repeatY);
  t.anisotropy = 8;
  t.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  cache.set(key, t);
  return t;
}

// Набор карт одного материала: { map, normalMap, roughnessMap }
export function pbrSet(base, repeatX, repeatY) {
  return {
    map: pbrTex(base + '_diff', repeatX, repeatY, true),
    normalMap: pbrTex(base + '_nor_gl', repeatX, repeatY),
    roughnessMap: pbrTex(base + '_rough', repeatX, repeatY),
  };
}

// Детальная фактура поверх существующего рисунка (разметка дороги остаётся):
// цвет умножается на фото-текстуру, нормализованную к средней яркости mean.
export function addDetail(mat, tex, mean, strength = 1) {
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uDetail = { value: tex };
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform sampler2D uDetail;')
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>
        vec3 det = texture2D(uDetail, vNormalMapUv).rgb / ${mean.toFixed(3)};
        diffuseColor.rgb *= mix(vec3(1.0), clamp(det, 0.0, 2.2), ${strength.toFixed(2)});`
      );
  };
  mat.customProgramCacheKey = () => 'detail-' + tex.uuid;
}
