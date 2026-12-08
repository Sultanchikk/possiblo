// c4 s70 — Macro, fact cutaway, 100 mm, slow push-in. A mantis shrimp in its burrow; eyes swivel independently.
import * as K from '/core/kit.js'; import { burrow } from '/scenes/lib/c4/mantis3.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const W = burrow(E);
  return { frames: 60, update(f) { const t = f / 30; W.update(t, 1.6); W.M.snap(0); W.bubble(new THREE.Vector3(), 0, 0, camera);
    const u = K.ease(f / 59); camera.fov = FOV(60); camera.position.set(0.17 - 0.04 * u, 0.06, 0.2 - 0.05 * u); camera.lookAt(0.02, 0.03, 0); camera.updateMatrixWorld(); } };
}
