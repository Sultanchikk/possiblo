// c2 s21 (49.6-52.8 s, 96 f): wide from behind the CEO: reveal Mom and Dad standing in the lit doorway. C1 continues "...get three hundred."
import * as K from '/core/kit.js'; import { brSetup, BR } from '/scenes/lib/c2/boardroom.js'; import { camMove, ceoSit, walk, lip, blinkAt, badgeCard, V3 } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = brSetup(E, { parents: true });
  return { frames: 96, update(f) { const t = f / 30; G.uTime.value = t;
    camMove(camera, [[4.55, 1.55, 0.13], [-5.5, 1.22, -0.12]], [[4.45, 1.55, 0.13], [-5.5, 1.22, -0.12]], f / 95, 21);
    S.ceo.set(ceoSit(1, [0, 0, 0])); S.R.update(t + 49.6); S.ceo.face({ open: lip('ceo_01', 49.6, 46.6, f) });
    const br = Math.sin(t * 2) * 0.01; for (const a of [S.mom, S.dad]) a.set({ ...ADULT_POSES.stand, spine: [br, 0, 0] });
    S.mom.face({ look: [0, 0], brow: -0.3, tense: 0.4 }); S.dad.face({ look: [0, 0], brow: -0.3, tense: 0.4 }); } };
}
