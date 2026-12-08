// PLACEHOLDER stub for lib/tribe.js (owner c3). Signature exactly as in docs/ASSETS.md:
//   tribesman(scene, 'nalu'|'toa'|'kai'|'pipi'|'old_woman') -> {root, J, set, face(E), ground}
// Made by c7. Inside it wraps a snapshot of c3's work-in-progress figures (lib/c7/ext/tribe_c3.js), so shots look close to final.
// Swap: import { tribesman } from '/scenes/lib/tribe.js' once the row in docs/ASSETS.md says ready.
import { person } from '/scenes/lib/c7/ext/tribe_c3.js';
const KIND = { nalu: 'nalu', toa: 'toa', kai: 'kai', pipi: 'pipi', old_woman: 'oldwoman' };
export function tribesman(scene, kind = 'nalu') {
  const P = person(scene, KIND[kind] || 'crowdM'); P.wet(1);                    // the c7 deck is wet everywhere
  return { root: P.root, J: P.J, set: P.set, face: P.face, ground: P.ground };
}
