// PLACEHOLDER for lib/kirito_kid.js (owner c2). Same signature as docs/ASSETS.md:
// kiritoKid(scene) -> same object as kirito(): {root, J, set, curl, face, ground, vein}; height about 1.4 m, level brows.
// Stub = the adult rig scaled down (D 0.30 -> ~1.4 m measured against a 1.4 m bar); proportions are adult (hands too big).
import { kirito } from '/scenes/lib/kirito.js';
export function kiritoKid(scene) {
  const k = kirito(scene, { D: 0.30 }); const face = k.face;
  k.face = (E = {}) => face(Object.assign({ brow: 0.0 }, E));   // level brows unless a shot asks otherwise
  k.face({}); k.placeholder = 'kirito_kid'; return k;
}
