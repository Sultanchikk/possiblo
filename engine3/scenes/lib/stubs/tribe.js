// PLACEHOLDER for lib/tribe.js (owner c3). Same signature as docs/ASSETS.md:
// tribesman(scene, 'nalu'|'toa'|'kai'|'pipi'|'old_woman') -> {root, J, set, face(E), ground}
// Stub = Kirito's skeleton (so poses and ground() work) with warm brown skin, a rope belt and a human.js head.
// Optional 3rd arg {age} for Pipi: 'baby' | 2 | 4 | 6 (default 6). Rough on purpose; c3 replaces it.
import * as K from '/core/kit.js'; import { kirito } from '/scenes/lib/kirito.js'; import { person } from '/scenes/lib/human.js'; const { THREE } = K;
const LOOK = {
  nalu:      { D: 0.385, skin: '#7a4f36', skinS: '#4a2d22', hair: '#cfc9c2', hairS: '#7d766f', beard: 1, beardCol: '#d8d2cc', age: 1, hairStyle: 'crop' },
  kai:       { D: 0.375, skin: '#80553a', skinS: '#4f3025', hair: '#1d1512', hairS: '#0b0706', beard: 0, age: 0, hairStyle: 'crop' },
  toa:       { D: 0.37, skin: '#7c5238', skinS: '#4b2e23', hair: '#241915', hairS: '#0d0807', beard: 0, age: 0, hairStyle: 'short' },
  old_woman: { D: 0.335, skin: '#76503a', skinS: '#482c22', hair: '#e2ddd8', hairS: '#8e8782', beard: 0, age: 1, hairStyle: 'short' },
  pipi:      { D: 0.25, skin: '#8a5c40', skinS: '#563427', hair: '#1d1512', hairS: '#0b0706', beard: 0, age: 0, hairStyle: 'short' },
};
const PIPI_D = { baby: 0.11, 2: 0.19, 4: 0.22, 6: 0.25 };
export function tribesman(scene, name = 'nalu', opts = {}) {
  const L = Object.assign({}, LOOK[name] || LOOK.kai); if (name === 'pipi') L.D = PIPI_D[opts.age ?? 6] ?? 0.25;
  const k = kirito(scene, { D: L.D });
  // skin -> warm brown, anatomy lines softer
  const sk = k.skin.uniforms; sk.uLit.value.set(K.hex(L.skin)); sk.uShd.value.set(K.hex(L.skinS)); sk.uMid.value.set(K.hex(L.skin).lerp(K.hex(L.skinS), 0.5));
  sk.uGloss.value.set(K.hex(L.skin).multiplyScalar(1.5)); sk.uRim.value.set(K.hex('#c58a62')); sk.uLine.value.set(K.hex(L.skinS)); sk.uLineA.value = 0.35;
  for (const m of k.meshes) {
    if (m.geometry && m.geometry.type === 'SphereGeometry') m.visible = false;                         // Kirito's ball head
    else if (m.geometry && m.geometry.type === 'TorusGeometry') m.visible = false;                     // gold buckle
    else if (m.material !== k.skin && m.material.uniforms && m.material.uniforms.uLit) {               // shorts / belt -> loincloth / rope
      const isBelt = m.material.uniforms.uLit.value.getHexString() === K.hex('#6a2fb0').getHexString();
      m.material.uniforms.uLit.value.set(K.hex(isBelt ? '#b49a6a' : '#6b5a3e')); m.material.uniforms.uShd.value.set(K.hex(isBelt ? '#6d5a3a' : '#3a2f20'));
      if (m.material.uniforms.uMid) m.material.uniforms.uMid.value.set(K.hex(isBelt ? '#8f7a52' : '#52452f')); }
  }
  // human head on the head bone
  const p = person(scene, 'operator', { skin: L.skin, skinS: L.skinS, skinM: L.skinS, hair: L.hair, hairS: L.hairS, beard: L.beard, beardCol: L.beardCol, age: L.age, hairStyle: L.hairStyle, headset: false, iris: '#2a1a12' });
  p.root.visible = true; p.torso.visible = true; const head = p.head; k.J.head.add(head);
  for (const c of p.torso.children) if (c !== head) c.visible = false;
  const hs = (L.D / 0.385) ** (name === "pipi" ? 0.45 : 1) * 1.3; head.scale.setScalar(hs); head.position.set(0, -0.02 * hs, 0.02 * hs);
  return { root: k.root, J: k.J, set: k.set, curl: k.curl, ground: k.ground, face: E => p.face(E), meshes: k.meshes, name, placeholder: 'tribe' };
}
