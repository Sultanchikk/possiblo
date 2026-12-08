// c2 s25 (63.6-66.0 s, 72 f): wide, high, slow track: the CEO walks round the table without hurry and stops right beside Mom. Footsteps on glass.
import * as K from '/core/kit.js'; import { brSetup, BR } from '/scenes/lib/c2/boardroom.js'; import { camMove, ceoSit, walk, lip, blinkAt, badgeCard, V3, MOM_AT, CEO_AT, standParents, ceoStand, pose } from '/scenes/lib/c2/brshots.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; import { matte } from '/scenes/lib/c2/matte.js'; import { insertArm } from '/scenes/lib/c2/sets.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = brSetup(E, { parents: true }); standParents(S);
  const path = new THREE.CatmullRomCurve3([V3([-2.2, 0, 1.75]), V3([-3.4, 0, 1.72]), V3([-4.25, 0, 1.45]), V3([CEO_AT[0], 0, CEO_AT[2]])]);
  return { frames: 72, update(f) { const t = f / 30; G.uTime.value = t; S.R.update(t + 63.6); const u = Math.min(1, f / 62), e = 1 - Math.pow(1 - u, 1.6);
    const p = path.getPointAt(e), q = path.getPointAt(Math.min(1, e + 0.02)); const c = S.ceo; pose(c, u < 1 ? walk(e * 15, 0.55 * Math.min(1, (1 - u) * 6)) : ADULT_POSES.stand); c.root.position.copy(p);
    const ry = Math.atan2(q.x - p.x, q.z - p.z), ry2 = Math.atan2(MOM_AT[0] - CEO_AT[0], MOM_AT[2] - CEO_AT[2]); c.root.rotation.y = u > 0.85 ? ry + (ry2 - ry) * (u - 0.85) / 0.15 : ry; c.ground(0);
    camMove(camera, [[-0.9, 2.7, 2.6], [-2.6, 0.9, 1.5]], [[-2.2, 2.55, 0.6], [-4.7, 1.0, 0.7]], f / 71, 40); camera.lookAt(V3([p.x * 0.7 - 1.3, 1.0, p.z * 0.6 + 0.3])); camera.updateMatrixWorld();
    S.mom.face({ look: [0.5 * u, 0], brow: -0.35, tense: 0.6 }); S.dad.face({ look: [0.5 * u, 0], brow: -0.3, tense: 0.5 }); S.ceo.face({ look: [0, -0.2] }); } };
}
