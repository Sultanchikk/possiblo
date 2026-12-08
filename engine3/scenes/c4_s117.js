// c4 s117 — WS, playful tracking, 28 mm. Pipi rides Biscuit round in front of the cave, screaming happily. M14.
import * as K from '/core/kit.js'; import { mouthWorld, circ, rider, MOUTH } from '/scenes/lib/c4/pets4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const A = mouthWorld(E, { hero: null }); const R = rider(E); const N = new THREE.Vector3(); E.G.uFogEnd.value = 40;
  return { frames: 78, update(f) { const t = 270 + f / 30; A.update(t);
    const c = circ([MOUTH.x + 1, 3.0, MOUTH.z + 12], 8, 2.6 - f * 0.018, -1); A.sharkAt(c.p, c.yaw, t * 1.1, { amp: 0.8, jaw: 0.1, roll: 0.15 }); R.on(A, t);
    R.p.root.getWorldPosition(N); camera.fov = FOV(28); camera.position.set(N.x + 0.8, N.y + 1.0, N.z + 3.6); camera.lookAt(N.x - 0.6, N.y - 0.2, N.z); camera.updateMatrixWorld(); } };
}
