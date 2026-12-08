// c2 s19 (43.6-46.4 s, 84 f): medium, slight high angle: the CEO (74) closes the report and sits back. Slow push-in. N-I ends.
import * as K from '/core/kit.js'; import { brSetup, BR } from '/scenes/lib/c2/boardroom.js'; import { camMove, ceoSit, walk, lip, blinkAt, badgeCard, V3 } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = brSetup(E, { parents: false });
  return { frames: 84, update(f) { const t = f / 30; G.uTime.value = t; const c = K.ease(Math.min(1, f / 24)), k = K.ease(Math.min(1, Math.max(0, (f - 26) / 40)));
    camMove(camera, [[1.45, 1.8, 1.0], [3.55, 1.0, 0]], [[1.75, 1.72, 0.85], [3.6, 1.05, 0]], f / 83, 34);
    S.ceo.set(ceoSit(k, [-0.1 * k, 0, 0])); S.R.page.rotation.z = Math.PI * 0.97 * (1 - c); S.R.update(t + 43.6);
    S.ceo.face({ look: [0, -0.8 + 0.7 * k], brow: -0.2, blink: blinkAt(f, [30, 70]), tense: 0.2 }); } };
}
