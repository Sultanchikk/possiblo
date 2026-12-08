// c2 s17 (40.0-41.4 s, 42 f): close on his hand: it trembles as it turns a page of the report. Static, long lens.
import * as K from '/core/kit.js'; import { brSetup, BR } from '/scenes/lib/c2/boardroom.js'; import { camMove, ceoSit, walk, lip, blinkAt, badgeCard, V3 } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = brSetup(E, { parents: false });
  return { frames: 42, update(f) { const t = f / 30; G.uTime.value = t; const u = K.ease(Math.min(1, Math.max(0, (f - 6) / 30))), tr = Math.sin(t * 47) * 0.012 + Math.sin(t * 31) * 0.008;
    camMove(camera, [[2.62, 1.08, 0.52], [3.0, 0.8, -0.04]], [[2.62, 1.08, 0.52], [3.0, 0.8, -0.04]], 0, 26);
    const P = ceoSit(0, [0.25, 0, 0]); P.shR = [-0.9 - 0.12 * Math.sin(u * Math.PI) + tr, 0, -0.15 - 0.35 * u]; P.elR = [-0.6 + tr, 0, 0]; P.shL = [-0.45, 0, 0.2]; P.elL = [-1.1, 0, 0]; S.ceo.set(P);
    S.R.page.rotation.z = u * Math.PI * 0.97; S.R.update(t + 40); S.ceo.face({ look: [0, -0.9] }); } };
}
