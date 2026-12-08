// c2 s27 (67.6-71.2 s, 108 f): extreme close insert, long lens: he flips her badge; behind it a tiny family photo: Mom, Dad, Kirito. Slow push-in. C3 "...You have one too, don't you? Ten years old."
import * as K from '/core/kit.js'; import { brSetup, BR } from '/scenes/lib/c2/boardroom.js'; import { camMove, ceoSit, walk, lip, blinkAt, badgeCard, V3, MOM_AT, CEO_AT, standParents, ceoStand } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; import { matte } from '/scenes/lib/c2/matte.js'; import { insertArm } from '/scenes/lib/c2/sets.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G, scene } = E; const S = brSetup(E, { parents: true }); standParents(S); ceoStand(S); S.mom.root.rotation.y = 1.15; S.badgeM.visible = false;
  S.mom.root.updateMatrixWorld(true); const C = new THREE.Vector3(); S.mom.J.chest.getWorldPosition(C); C.y += 0.02;
  const piv = new THREE.Group(); piv.position.copy(C); scene.add(piv); const card = badgeCard(piv); card.position.set(0, 0, 0);
  const fwd = new THREE.Vector3(Math.sin(S.mom.root.rotation.y), 0, Math.cos(S.mom.root.rotation.y)); piv.position.addScaledVector(fwd, 0.16); piv.rotation.y = S.mom.root.rotation.y;
  const arm = insertArm(piv, S.ceo, { curl: [0.35, 0.4, 0.5, 0.55], thumb: 0.15, sleeve: 0.35, spread: 0.02 }); arm.grp.position.set(0.004, -0.152, -0.013); arm.grp.rotation.set(Math.PI / 2 + 0.12, 0, 0.1);
  return { frames: 108, update(f) { const t = f / 30; G.uTime.value = t; S.R.update(t + 67.6); const fl = K.ease(Math.min(1, Math.max(0, (f - 10) / 26)));
    card.rotation.y = Math.PI * fl; card.rotation.z = Math.sin(t * 9) * 0.006; const P = piv.position, d = fwd.clone();
    const cp0 = P.clone().addScaledVector(d, 0.3).add(V3([0, 0.03, 0])), cp1 = P.clone().addScaledVector(d, 0.13).add(V3([0, 0.01, 0]));
    camMove(camera, [[cp0.x, cp0.y, cp0.z], [P.x, P.y - 0.005, P.z]], [[cp1.x, cp1.y, cp1.z], [P.x, P.y - 0.012, P.z]], f / 107, 28); } };
}
