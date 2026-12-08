// c2 s22 (52.8-57.2 s, 132 f): close on the CEO, he lifts his eyes to them; calm, quiet. Slow push-in, long lens. C2 "I want what they have. Bring them up. All of them."
import * as K from '/core/kit.js'; import { brSetup, BR } from '/scenes/lib/c2/boardroom.js'; import { camMove, ceoSit, walk, lip, blinkAt, badgeCard, V3 } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; const { THREE } = K; import { matte } from '/scenes/lib/c2/matte.js';
export async function build(E) {
  const { camera, G } = E; const S = brSetup(E, { parents: true }); matte(E, [S.ceo.root]);
  return { frames: 132, update(f) { const t = f / 30; G.uTime.value = t; const k = K.ease(Math.min(1, f / 30));
    camMove(camera, [[2.2, 1.42, -0.42], [3.6, 1.32, 0]], [[2.5, 1.41, -0.34], [3.6, 1.33, 0]], f / 131, 22);
    S.ceo.set(ceoSit(1, [0.15 * (1 - k), -0.05, 0])); S.R.update(t + 52.8);
    S.ceo.face({ open: lip('ceo_02', 52.8, 53.4, f), look: [0.1, -0.6 + 0.6 * k], brow: -0.1, blink: blinkAt(f, [60, 118]), tense: 0.1 }); } };
}
