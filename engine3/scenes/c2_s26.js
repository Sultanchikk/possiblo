// c2 s26 (66.0-67.6 s, 48 f): medium two-shot, the CEO higher in frame; he looks down at her badge. C3 "Kids. Yes."
import * as K from '/core/kit.js'; import { brSetup, BR } from '/scenes/lib/c2/boardroom.js'; import { camMove, ceoSit, walk, lip, blinkAt, badgeCard, V3, MOM_AT, CEO_AT, standParents, ceoStand } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; import { matte } from '/scenes/lib/c2/matte.js'; import { insertArm } from '/scenes/lib/c2/sets.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = brSetup(E, { parents: true }); standParents(S); ceoStand(S, { neck: [0.35, 0, 0], spine: [0.08, 0, 0] });
  S.mom.root.rotation.y = 1.15;
  return { frames: 48, update(f) { const t = f / 30; G.uTime.value = t; S.R.update(t + 66);
    camMove(camera, [[-3.25, 1.3, 0.2], [-4.7, 1.5, 0.62]], [[-3.25, 1.3, 0.2], [-4.7, 1.5, 0.62]], 0, 30);
    S.ceo.face({ open: lip('ceo_03', 66.0, 66.0, f), look: [0, -0.8], brow: 0.0, blink: blinkAt(f, [30]) });
    S.mom.face({ look: [0.6, 0.3], brow: -0.4, tense: 0.6 }); } };
}
