// c2 s28 (71.2-73.6 s, 72 f): close on two hands, long lens: he puts the badge back in her palm and gently closes her fingers over it. C4 "Do what you're told."
import * as K from '/core/kit.js'; import { brSetup, BR } from '/scenes/lib/c2/boardroom.js'; import { camMove, ceoSit, walk, lip, blinkAt, badgeCard, V3, MOM_AT, CEO_AT, standParents, ceoStand, pose } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; import { matte } from '/scenes/lib/c2/matte.js'; import { insertArm } from '/scenes/lib/c2/sets.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G, scene } = E; const S = brSetup(E, { parents: true }); standParents(S); ceoStand(S); S.mom.root.rotation.y = 1.15;
  pose(S.mom, ADULT_POSES.stand); S.mom.ground(0); for (const a of [S.mom, S.ceo]) { a.H.L.visible = false; a.H.R.visible = false; } S.badgeM.visible = false;
  const ry = S.mom.root.rotation.y, B = new THREE.Group(); scene.add(B); B.rotation.y = ry; B.position.set(MOM_AT[0], 1.0, MOM_AT[2]).add(V3([Math.sin(ry), 0, Math.cos(ry)]).multiplyScalar(0.32));
  const NST = 16, stages = Array.from({ length: NST }, (_, i) => 0.05 + 0.95 * i / (NST - 1)).map(c =>   // 16 curl stages: one per ~2 frames, reads as a smooth close
    { const a = insertArm(B, S.mom, { curl: [c, c * 1.1, c * 1.2, c * 1.25], thumb: 0.2 + c * 0.6, sleeve: 0.42, spread: 0.02, bare: 0.075 }); a.grp.rotation.set(0, Math.PI, Math.PI); a.grp.position.set(0, 0, -0.04); return a.grp; });
  const his = insertArm(B, S.ceo, { curl: [0.25, 0.3, 0.35, 0.4], thumb: 0.3, sleeve: 0.45, spread: 0.02, bare: 0.08 }); his.grp.rotation.set(0, Math.PI / 2, 0.15);
  const card = badgeCard(B); card.children[card.children.length - 1].visible = false;   // no lanyard in this close-up
  matte(E, [B]);
  return { frames: 72, update(f) { const t = f / 30; G.uTime.value = t; S.R.update(t + 71.2);
    const d = K.ease(Math.min(1, f / 22)), cl = Math.min(1, Math.max(0, (f - 28) / 30)), pr = K.ease(Math.min(1, Math.max(0, (f - 24) / 14)));
    stages.forEach((g, i) => g.visible = i === Math.min(NST - 1, Math.round(K.ease(cl) * (NST - 1))));
    his.grp.position.set(0.19 - 0.04 * pr, 0.16 - 0.1 * d - 0.01 * pr + 0.012 * cl, 0.05);   // rests on top of her fingers, never through her palm
    if (f < 24) { card.position.set(his.grp.position.x - 0.14, his.grp.position.y - 0.02, 0.05); card.rotation.set(-Math.PI / 2 + 0.3 * (1 - d), 0, Math.PI / 2); }
    else { card.position.set(0.0, 0.022 - 0.004 * cl, 0.04); card.scale.setScalar(1 - 0.12 * cl); card.rotation.set(-Math.PI / 2, 0, Math.PI / 2 - 0.1); }
    const C = B.localToWorld(V3([-0.42, 0.2, 0.22])), L = B.localToWorld(V3([0.04, 0.0, 0.02])); camera.fov = 30; camera.updateProjectionMatrix(); camera.position.copy(C); camera.lookAt(L); camera.updateMatrixWorld(); } };
}
