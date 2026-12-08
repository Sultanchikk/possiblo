// c2 s29 (73.6-75.8 s, 66 f): close on Mom, his shoulder soft in the foreground, long lens, slow push-in: her eyes, holding it in. C4 "I'd hate for him to grow up without parents."
import * as K from '/core/kit.js'; import { brSetup, BR } from '/scenes/lib/c2/boardroom.js'; import { camMove, ceoSit, walk, lip, blinkAt, badgeCard, V3, MOM_AT, CEO_AT, standParents, ceoStand, pose } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; import { matte } from '/scenes/lib/c2/matte.js'; import { insertArm } from '/scenes/lib/c2/sets.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = brSetup(E, { parents: true }); standParents(S); ceoStand(S, { neck: [0.15, 0, 0] }); S.mom.root.rotation.y = 0.95;
  pose(S.mom, { ...ADULT_POSES.stand, shR: [-0.4, 0, 0.1], elR: [-0.9, 0, 0], neck: [-0.1, -0.1, 0] }); S.mom.ground(0); matte(E, [S.mom.root]);
  S.ceo.root.updateMatrixWorld(true); const hc = new THREE.Vector3(); S.ceo.head.getWorldPosition(hc); S.mom.root.updateMatrixWorld(true); const hm = new THREE.Vector3(); S.mom.head.getWorldPosition(hm); hm.y += 0.05;
  const back = hc.clone().sub(hm).setY(0).normalize(), side = new THREE.Vector3(back.z, 0, -back.x);
  const P0 = hc.clone().addScaledVector(back, 0.7).addScaledVector(side, 0.3).add(V3([0, -0.12, 0])), P1 = P0.clone().lerp(hm, 0.1);
  return { frames: 66, update(f) { const t = f / 30; G.uTime.value = t; S.R.update(t + 73.6);
    camMove(camera, [[P0.x, P0.y, P0.z], [hm.x, hm.y, hm.z]], [[P1.x, P1.y, P1.z], [hm.x, hm.y, hm.z]], f / 65, 22);
    S.mom.face({ look: [0.35, 0.3], brow: -0.5, tense: 0.7, blink: blinkAt(f, [40]), open: 0.03 * Math.max(0, Math.sin(t * 7)) }); S.ceo.face({ open: lip('ceo_04', 73.6, 71.6, f) }); } };
}
