// PLACEHOLDER stub of lib/ceo.js (owner c2), same signature as docs/ASSETS.md: ceo(scene) -> {root, head, torso, arm, face(E)}; age 74, silver suit.
// Built from human.js person('commander') with silver hair, a silver-grey suit and a coffee mug in the right hand (opts.mug).
import { person } from '/scenes/lib/human.js';
export function ceo(scene, opts = {}) {
  return person(scene, 'commander', { hair: '#cfd2d6', hairS: '#7d828a', shirt: '#9aa1ab', shirtS: '#4a505a', beard: 0, age: 1, boards: false, mug: opts.mug ?? true, skin: '#d2a083', skinS: '#a0716a', skinM: '#b38072' });
}
