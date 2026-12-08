// c4 s06 — EWS top-down, high, slow pull-out. A tiny body on a wide shelf at 300 m; silt settles.
// (Script: Nalu lands softly beside him — PLACEHOLDER: Nalu is left out until lib/tribe.js (c3) lands.)
import * as K from '/core/kit.js'; import { shelfWorld } from '/scenes/lib/c4/shelf1.js'; const { THREE } = K;
export async function build(E) {
  const { camera } = E; const W = shelfWorld(E, { level: 0 }); const c = W.HEAD.clone().add(new THREE.Vector3(-0.55, 0, 0.1));
  return { frames: 69, update(f) {
    W.update(30 + f, { press: 0.3 });
    const u = K.ease(f / 68), h = 3.2 + 1.6 * u;
    camera.fov = 40; camera.up.set(1, 0, 0); camera.position.set(c.x - 0.25 * h, h, c.z + 0.15 * h); camera.lookAt(c.x, 0, c.z); camera.updateMatrixWorld();
  } };
}
