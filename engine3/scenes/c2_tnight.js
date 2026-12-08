// c2 test: night kitchen views. 0 wide (s31), 1 behind the parents to the door (s33), 2 kid close low (s34), 3 Mom medium (s35)
import * as K from '/core/kit.js'; import { nightKitchen, KID_FRAME, zeroPose, KID_DOOR } from '/scenes/lib/c2/night.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = nightKitchen(E); zeroPose(S.kid, KID_FRAME); S.kid.ground(0);
  const V = [[[-2.1, 1.75, 1.9], [0.0, 0.9, -0.6], 42], [[-0.05, 1.2, 1.45], [1.2, 1.0, -2.2], 34], [[1.15, 0.85, -1.35], [1.32, 1.22, -2.3], 30], [[0.6, 1.25, -1.3], [0.1, 1.2, 0.45], 30]];
  return { frames: 4, update(f) { const t = 1; G.uTime.value = t; S.H.update(t); S.lt.scr.update(t); const [p, l, fov] = V[f]; camera.fov = fov; camera.updateProjectionMatrix(); camera.position.set(...p); camera.lookAt(...l); camera.updateMatrixWorld();
    S.kid.face({ lookX: 0, lookY: 0.3, sad: 0.3 }); S.dad.face({ look: [0, -0.4] }); S.mom.face({ look: [-0.3, -0.3] }); } };
}
