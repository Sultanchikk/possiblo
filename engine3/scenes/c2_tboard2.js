// c2 test 2: reverse over his shoulder (s21), hand turning the page (s17), pills (s18)
import * as K from '/core/kit.js'; import { brSetup, BR } from '/scenes/lib/c2/boardroom.js'; import { insertArm } from '/scenes/lib/c2/sets.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G, scene } = E; const S = brSetup(E);
  const arm = insertArm(scene, S.ceo, { curl: [0.15, 0.2, 0.3, 0.35], thumb: 0.5, sleeve: 0.3 }); arm.grp.position.set(3.08, 0.80, -0.02); arm.grp.rotation.set(0, -Math.PI / 2 - 0.3, -0.25);
  const V = [[[5.4, 1.62, 0.5], [-5.5, 1.25, -0.25], 32], [[2.55, 1.05, 0.35], [2.98, 0.78, -0.08], 30], [[2.75, 0.9, 0.55], [3.05, 0.78, 0.35], 30]];
  return { frames: 3, update(f) { G.uTime.value = 0; const [p, l, fov] = V[f]; camera.fov = fov; camera.updateProjectionMatrix(); camera.position.set(...p); camera.lookAt(...l); camera.updateMatrixWorld();
    arm.grp.visible = f === 1; S.R.page.rotation.z = f === 1 ? 0.9 : 0;
    S.R.update(0); S.ceo.face({ look: [0, -0.3], brow: -0.1 }); S.mom.face({ look: [0, 0] }); S.dad.face({ look: [0, 0] }); } };
}
