// PLACEHOLDER until lib/tribe.js lands (owner c3). Nalu, Kai and the warriors for chunk 6, built from what exists:
// body = Kirito's rig (kirito.js) recoloured to warm brown skin with a rope belt; head = a human.js head (white hair + beard for Nalu).
import * as K from '/core/kit.js'; import { kirito } from '/scenes/lib/kirito.js'; import { person } from '/scenes/lib/human.js'; const { THREE } = K;
export const LOOK = {
  nalu: { skin: '#8a5e44', skinS: '#4a2e24', skinM: '#6e4835', gloss: '#c49478', rim: '#b07a5c', line: '#5a3a2a', hair: '#e6e1d8', hairS: '#9d968c', beard: 1, beardCol: '#d9d4cb', iris: '#3a2618', age: 1, hairStyle: 'crop' },
  kai: { skin: '#7d543c', skinS: '#41291f', skinM: '#63412f', gloss: '#b88a6c', rim: '#a87052', line: '#4f3224', hair: '#1c1512', hairS: '#0a0706', beard: 0, iris: '#2a1d14', age: 0, hairStyle: 'short' },
  warrior: { skin: '#835a40', skinS: '#452b21', skinM: '#684532', gloss: '#bd8f70', rim: '#ab7454', line: '#523426', hair: '#221a16', hairS: '#0c0908', beard: 0, iris: '#2a1d14', age: 0, hairStyle: 'crop' },
};
/** full figure: Kirito's body recoloured + a human head on the head bone. opts.head = false for no head (hands-only close-ups) */
export function tribesman(scene, who = 'nalu', opts = {}) {
  const c = LOOK[who]; const k = kirito(scene, { D: opts.D ?? 0.42 });
  const sk = k.skin.uniforms; sk.uLit.value = K.hex(c.skin); sk.uShd.value = K.hex(c.skinS); sk.uMid.value = K.hex(c.skinM); sk.uGloss.value = K.hex(c.gloss); sk.uRim.value = K.hex(c.rim); sk.uLine.value = K.hex(c.line); sk.uLineD.value = K.hex('#1a0f0a');
  for (const m of k.meshes) { const u = m.material.uniforms; if (!u || m.material === k.skin) continue;
    if (m.geometry.type === 'SphereGeometry') m.visible = false;                                 // Kirito's ball head
    else if (m.geometry.type === 'TorusGeometry') m.visible = false;                             // gold buckle
    else { const l = u.uLit.value; if (l.b > l.r) { u.uLit.value = K.hex('#8c7a55'); u.uShd.value = K.hex('#4a3f2a'); } else { u.uLit.value = K.hex('#5a4632'); u.uShd.value = K.hex('#2a2018'); } } }   // belt -> rope, shorts -> woven wrap
  let p = null;
  if (opts.head !== false) {
    p = person(scene, 'guard', { skin: c.skin, skinS: c.skinS, skinM: c.skinM, hair: c.hair, hairS: c.hairS, shirt: c.skin, shirtS: c.skinS, iris: c.iris, beard: c.beard, beardCol: c.beardCol, age: c.age, hairStyle: c.hairStyle });
    p.torso.children.forEach(ch => { if (ch !== p.head) ch.visible = false; }); p.arm.sh.visible = false;
    const s = 1.42; p.root.scale.setScalar(s); k.J.head.add(p.root); p.root.position.set(0, -0.06, 0.03); p.root.rotation.set(0, 0, 0);
  }
  return Object.assign(k, { person: p, look: c, face2: E => p && p.face(E) });
}
