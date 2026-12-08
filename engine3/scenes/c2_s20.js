// c2 s20 (46.4-49.6 s, 96 f): close on the CEO, slight high angle, long lens; he speaks to the empty room. C1 "Three years. That's what they gave me."
import * as K from '/core/kit.js'; import { brSetup, BR } from '/scenes/lib/c2/boardroom.js'; import { camMove, ceoSit, walk, lip, blinkAt, badgeCard, V3 } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; const { THREE } = K; import { matte } from '/scenes/lib/c2/matte.js';
export async function build(E) {
  const { camera, G } = E; const S = brSetup(E, { parents: false }); matte(E, [S.ceo.root]);
  return { frames: 96, update(f) { const t = f / 30; G.uTime.value = t;
    camMove(camera, [[2.15, 1.5, 0.5], [3.6, 1.3, 0]], [[2.35, 1.48, 0.45], [3.6, 1.31, 0]], f / 95, 24);
    S.ceo.set(ceoSit(1, [0, 0.1, 0])); S.R.update(t + 46.4);
    S.ceo.face({ open: lip('ceo_01', 46.4, 46.6, f), look: [-0.3, -0.1], brow: -0.15, blink: blinkAt(f, [44, 88]), tense: 0.15 }); } };
}
