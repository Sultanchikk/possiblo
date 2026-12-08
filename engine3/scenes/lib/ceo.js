// The Helix CEO (74, silver suit). Owner c2; used by c2, c7, c8. Contract (docs/ASSETS.md): ceo(scene) -> same object as person():
// {root, head, torso, arm: {sh, el}, face(E)} with E = {open, brow, look: [x, y], blink, tense} (lip-sync: open from lips envelopes).
// DIFFERENCE from person(): this is a FULL BODY, root between the feet (person()'s root is the base of the neck). Extra fields:
// J (bones: hips spine chest neck shL/R elL/R wrL/R hipL/R knL/R anL/R toeL/R), set(pose), ground(y), setHand(L, {curl, thumb}).
// Poses: ADULT_POSES (stand, sit, type) from lib/c2/people.js.
import { adult, ADULT_POSES } from '/scenes/lib/c2/people.js';
export { ADULT_POSES };
export function ceo(scene, opts = {}) {
  const a = adult(scene, 'ceo', opts);
  return Object.assign(a, { torso: a.J.chest, arm: { sh: a.J.shR, el: a.J.elR } });
}
