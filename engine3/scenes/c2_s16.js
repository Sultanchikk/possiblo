// c2 s16 (37.4-40.0 s, 78 f): wide, high angle: the empty glass boardroom over the night city, one man in a silver suit at the head of the long table. Slow push-in. N-H.
import * as K from '/core/kit.js'; import { brSetup, BR } from '/scenes/lib/c2/boardroom.js'; import { camMove, ceoSit, walk, lip, blinkAt, badgeCard, V3 } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = brSetup(E, { parents: false });
  return { frames: 78, update(f) { const t = f / 30; G.uTime.value = t;
    camMove(camera, [[-5.0, 2.95, -3.4], [3.2, 0.7, 0.3]], [[-3.9, 2.8, -2.9], [3.3, 0.75, 0.2]], f / 77, 46);
    S.ceo.set(ceoSit(0, [0.1, 0, 0])); S.R.page.rotation.z = 0; S.R.update(t + 37.4); S.ceo.face({ look: [0, -0.8], brow: -0.15, blink: blinkAt(f, [50]) }); } };
}
