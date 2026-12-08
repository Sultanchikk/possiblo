// c2 s23 (57.2-60.0 s, 84 f): two-shot of the parents in the doorway; Mom steps forward. Static. N-J "Your parents say no." (M1 starts at 59.1)
import * as K from '/core/kit.js'; import { brSetup, BR } from '/scenes/lib/c2/boardroom.js'; import { camMove, ceoSit, walk, lip, blinkAt, badgeCard, V3, pose } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = brSetup(E, { parents: true });
  return { frames: 84, update(f) { const t = f / 30; G.uTime.value = t; const st = Math.min(1, Math.max(0, (f - 20) / 24)), ph = st * Math.PI;
    camMove(camera, [[-3.3, 1.55, 0.25], [-5.4, 1.4, 0]], [[-3.3, 1.55, 0.25], [-5.4, 1.4, 0]], 0, 32);
    pose(S.mom, st > 0 && st < 1 ? walk(ph, 0.6) : ADULT_POSES.stand); S.mom.root.position.x = -5.5 + 0.55 * K.ease(st); S.mom.ground(0);
    S.dad.set({ ...ADULT_POSES.stand, neck: [0, 0.15 * st, 0] }); S.R.update(t + 57.2);
    S.mom.face({ open: lip('mom_01', 57.2, 59.1, f), look: [0, 0], brow: -0.35, tense: 0.5, blink: blinkAt(f, [12]) }); S.dad.face({ look: [0.3 * st, 0], brow: -0.3, tense: 0.4, blink: blinkAt(f, [40]) }); } };
}
