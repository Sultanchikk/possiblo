// c4 s118 — WS, track. A giant squid follows them.
import * as K from '/core/kit.js'; import { mouthWorld, circ, rider, squid, MOUTH } from '/scenes/lib/c4/pets4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera, scene } = E; const A = mouthWorld(E, { hero: null }); const R = rider(E); const Q = squid(scene, { len: 6 }); const N = new THREE.Vector3(); E.G.uFogEnd.value = 40;
  return { frames: 48, update(f) { const t = 275 + f / 30, a = 1.3 - f * 0.018; A.update(t);
    const c = circ([MOUTH.x + 1, 3.0, MOUTH.z + 12], 8, a, -1); A.sharkAt(c.p, c.yaw, t * 1.1, { amp: 0.8, jaw: 0.1 }); R.on(A, t);
    const s = circ([MOUTH.x + 1, 2.4, MOUTH.z + 12], 8.6, a + 1.75, -1); Q.root.position.set(...s.p); Q.root.rotation.set(0, s.yaw + Math.PI, 0.05 * Math.sin(t * 2)); Q.arms(t, 'trail');
    camera.fov = FOV(28); camera.position.set(MOUTH.x + 1 + 15 * Math.cos(a + 1.2), 2.8, MOUTH.z + 12 + 15 * Math.sin(a + 1.2)); camera.lookAt(...s.p); camera.updateMatrixWorld(); } };
}
