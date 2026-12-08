// PLACEHOLDER until lib/kirito_kid.js lands (owner c2). Same signature as docs/ASSETS.md:
//   kiritoKid(scene) -> {root, J, set, curl, face, ground, vein}, height about 1.4 m.
// Stand-in: the adult lib/kirito.js (the user's design, unchanged) scaled to 1.4 m. Proportions are an adult's, so close-ups are rough.
import { kirito } from '/scenes/lib/kirito.js';
export function kiritoKid(scene) { const k = kirito(scene); k.root.scale.setScalar(0.78); return k; }
