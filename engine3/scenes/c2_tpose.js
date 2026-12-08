// c2 test: CEO arm poses from the side (4 variants)
import * as K from '/core/kit.js'; import { brSetup, BR } from '/scenes/lib/c2/boardroom.js'; import { ADULT_POSES } from '/scenes/lib/c2/people.js'; const { THREE } = K;
const PV = [[-0.9, -0.6], [-1.1, -0.4], [-1.25, -0.25], [-0.75, -0.9]];
export async function build(E) {
  const { camera, G } = E; const S = brSetup(E, { parents: false });
  return { frames: 4, update(f) { G.uTime.value = 0; const [a, b] = PV[f];
    S.ceo.set({ ...ADULT_POSES.sit, spine: [0.15, 0, 0], neck: [0.15, 0, 0], shL: [a, 0, 0.15], shR: [a, 0, -0.15], elL: [b, 0, 0], elR: [b, 0, 0] });
    camera.fov = 35; camera.updateProjectionMatrix(); camera.position.set(3.2, 1.1, 2.6); camera.lookAt(3.3, 0.9, 0); camera.updateMatrixWorld(); S.R.update(0); S.ceo.face({ look: [0, -0.5] }); } };
}
