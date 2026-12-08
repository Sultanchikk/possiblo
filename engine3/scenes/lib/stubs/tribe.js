// PLACEHOLDER stub of lib/tribe.js (owner c3), same signature as docs/ASSETS.md:
//   tribesman(scene, 'nalu'|'toa'|'kai'|'pipi'|'old_woman') -> {root, J, set, face(E), ground}
// (+ 'warrior' as an extra look: requested in docs/requests/c6.md). Built from what exists: body = Kirito's rig (kirito.js) recoloured
// to warm brown skin with a rope belt (J = Kirito's bone names); head = a human.js head; face(E) drives the human face {open, brow, look, blink, tense}.
// Extras beyond the contract (curl, vein) exist here only: shots call them guarded (x.curl && x.curl(...)).
import * as K from '/core/kit.js'; import { kirito } from '/scenes/lib/kirito.js'; import { person } from '/scenes/lib/human.js'; const { THREE } = K;
export const LOOK = {
  nalu: { skin: '#8a5e44', skinS: '#4a2e24', skinM: '#6e4835', gloss: '#c49478', rim: '#b07a5c', line: '#5a3a2a', hair: '#e6e1d8', hairS: '#9d968c', beard: 1, beardCol: '#d9d4cb', iris: '#3a2618', age: 1, hairStyle: 'crop' },
  kai: { skin: '#7d543c', skinS: '#41291f', skinM: '#63412f', gloss: '#b88a6c', rim: '#a87052', line: '#4f3224', hair: '#1c1512', hairS: '#0a0706', beard: 0, iris: '#2a1d14', age: 0, hairStyle: 'short' },
  toa: { skin: '#7a5038', skinS: '#40281d', skinM: '#60402e', gloss: '#b4876a', rim: '#a46e50', line: '#4d3123', hair: '#2a1e18', hairS: '#100b09', beard: 1, beardCol: '#2a1e18', iris: '#2a1d14', age: 0, hairStyle: 'crop' },
  pipi: { skin: '#86593f', skinS: '#462b20', skinM: '#6a4532', gloss: '#c08f72', rim: '#ae7656', line: '#553627', hair: '#1c1512', hairS: '#0a0706', beard: 0, iris: '#2a1d14', age: 0, hairStyle: 'short', D: 0.3 },
  old_woman: { skin: '#8a6048', skinS: '#4a3026', skinM: '#6e4a38', gloss: '#c09478', rim: '#b07c5e', line: '#5a3c2c', hair: '#ddd8d0', hairS: '#99928a', beard: 0, iris: '#3a2618', age: 1, hairStyle: 'short', D: 0.38 },
  warrior: { skin: '#835a40', skinS: '#452b21', skinM: '#684532', gloss: '#bd8f70', rim: '#ab7454', line: '#523426', hair: '#221a16', hairS: '#0c0908', beard: 0, iris: '#2a1d14', age: 0, hairStyle: 'crop' },
};
/** full figure: Kirito's body recoloured + a human head on the head bone. opts.head = false for no head (hands-only close-ups) */
export function tribesman(scene, who = 'nalu', opts = {}) {
  const c = LOOK[who] || LOOK.warrior; const kface = null; const k = kirito(scene, { D: opts.D ?? c.D ?? 0.42 });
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
  // face(E): human.js face + E.smile (0..1), drawn over the decal here (human.js has no smile; requested in docs/requests/c6.md)
  let cv = null; if (p) p.head.traverse(o => { if (!cv && o.material && o.material.uniforms && o.material.uniforms.uFace) cv = o.material.uniforms.uFace.value; });
  const face = E => { if (!p) return; p.face(E); const sm = E.smile || 0; if (!cv || sm <= 0) return; const g = cv.image.getContext('2d'), Sz = cv.image.width;
    g.save(); g.scale(Sz / 2, -Sz / 2); g.translate(1, -1); g.fillStyle = 'rgba(0,0,0,0)';
    const skin = c.skin; g.strokeStyle = c.skin; g.lineWidth = 0.032; g.beginPath(); g.moveTo(-0.19, -0.53); g.lineTo(0.19, -0.53); g.stroke();      // hide the flat mouth line
    g.strokeStyle = '#2b1830'; g.lineWidth = 0.022; g.lineCap = 'round'; g.beginPath(); g.moveTo(-0.17, -0.53 + 0.035 * sm); g.quadraticCurveTo(0, -0.55 - 0.035 * sm, 0.17, -0.53 + 0.035 * sm); g.stroke();
    for (const x of [-1, 1]) { g.lineWidth = 0.01; g.beginPath(); g.moveTo(x * 0.185, -0.515 + 0.03 * sm); g.lineTo(x * 0.2, -0.48 + 0.03 * sm); g.stroke(); }
    g.restore(); cv.needsUpdate = true; };
  return Object.assign(k, { person: p, look: c, face });
}
