// c2 test: boardroom views. frame 0 wide high (s16), 1 CEO close (s20), 2 reverse from behind him to the door (s21), 3 parents two-shot (s23)
import * as K from '/core/kit.js'; import { brSetup, BR } from '/scenes/lib/c2/boardroom.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = brSetup(E);
  const V = [[[-5.0, 2.95, -3.4], [3.2, 0.7, 0.4], 46], [[2.1, 1.42, 0.55], [4.05, 1.3, 0], 24], [[5.3, 1.6, 1.25], [-5.5, 1.1, -0.2], 32], [[-3.2, 1.55, 0.6], [-5.5, 1.45, 0], 30]];
  return { frames: 4, update(f) { G.uTime.value = 0; const [p, l, fov] = V[f]; camera.fov = fov; camera.updateProjectionMatrix(); camera.position.set(...p); camera.lookAt(...l); camera.updateMatrixWorld();
    S.R.update(0); S.ceo.face({ look: [0, -0.3], brow: -0.1 }); S.mom.face({ look: [0, 0] }); S.dad.face({ look: [0, 0] }); } };
}
