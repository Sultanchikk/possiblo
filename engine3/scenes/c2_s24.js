// c2 s24 (60.0-63.6 s, 108 f): close on Mom, long lens, slow push-in: firm and scared. M1 "They're not lab rats. They're people. They have kids."
import * as K from '/core/kit.js'; import { brSetup, BR } from '/scenes/lib/c2/boardroom.js'; import { camMove, ceoSit, walk, lip, blinkAt, badgeCard, V3, MOM_AT, CEO_AT, standParents, ceoStand } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; import { matte } from '/scenes/lib/c2/matte.js'; import { insertArm } from '/scenes/lib/c2/sets.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = brSetup(E, { parents: true }); standParents(S); matte(E, [S.mom.root]);
  return { frames: 108, update(f) { const t = f / 30; G.uTime.value = t; S.R.update(t + 60);
    camMove(camera, [[-3.55, 1.52, 0.05], [-4.95, 1.5, 0.32]], [[-3.75, 1.52, 0.08], [-4.95, 1.5, 0.32]], f / 107, 22);
    S.mom.set({ ...ADULT_POSES.stand, neck: [-0.05, 0.08, 0], spine: [Math.sin(t * 2.2) * 0.01, 0, 0] });
    S.mom.face({ open: lip('mom_01', 60.0, 59.1, f), look: [0.15, 0.05], brow: -0.35, tense: 0.55, blink: blinkAt(f, [70]) }); } };
}
