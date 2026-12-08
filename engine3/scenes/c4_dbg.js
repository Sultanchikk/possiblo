// c4 debug: head-turn variants for the prone pose, seen from the camera side (+z). Not part of the film.
import * as K from '/core/kit.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; import { kidKirito, prone } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera } = E; D4.look(E, 0); const M = D4.mats(0); K.box([0, -0.5, 0], [20, 1, 20], M.sand); K.flush(scene);
  const V = [{ hy: 1.4 }, { hy: -1.4 }, { hy: 1.4, nk: -0.2 }];
  V.forEach((arm, i) => { const k = kidKirito(scene); const p = prone(k, { yaw: Math.PI / 2, arm }); p.g.position.x = (i - 1) * 2.6; p.place(0, 0, 0); });
  return { frames: 1, update(f) { camera.fov = 40; camera.position.set(0.6, 0.35, 6); camera.lookAt(0.6, 0.15, 0); camera.updateMatrixWorld(); } };
}
