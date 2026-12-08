// PLACEHOLDER stub for lib/tribe.js (owner c3). Same signature as docs/ASSETS.md:
//   tribesman(scene, 'nalu'|'toa'|'kai'|'pipi'|'old_woman') -> {root, J, set, face(E), ground}
// Rough look only: a c2 full body (lib/c2/people.js) with dark sea-worn skin, bare arms, wrap shorts. Swap to /scenes/lib/tribe.js when it is ready.
import { adult } from '/scenes/lib/c2/people.js';
const SK = { nalu: ['#6a4a3a', '#3a2620'], toa: ['#7a5240', '#43291f'], kai: ['#6e4c3c', '#3c2820'], pipi: ['#7c5444', '#45291f'], old_woman: ['#806052', '#4a3430'] };
export function tribesman(scene, kind = 'nalu') {
  const [s, d] = SK[kind] || SK.nalu, old = kind === 'old_woman';
  const cast = { head: { skin: s, skinS: d, skinM: s, hair: old ? '#b8b4ae' : '#141010', hairS: old ? '#6a6670' : '#050404', iris: '#2a1a12', hairStyle: 'crop', beard: kind === 'nalu' ? 1 : 0, beardCol: '#2a2222', age: kind === 'nalu' || old ? 1 : 0, brow: 0.028, fem: old ? 1 : 0 },
    pal: { top: [s, d], trim: [s, d], pants: ['#5a4a38', '#2a2218'], skin: [s, d], shoe: [s, d] }, h: kind === 'pipi' || kind === 'toa' ? 0.8 : 1.0, wide: 1.0 };
  const a = adult(scene, cast); return { root: a.root, J: a.J, set: a.set, face: a.face, ground: a.ground, head: a.head };
}
