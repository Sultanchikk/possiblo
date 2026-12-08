// c2 s09 (16.9-19.2 s, 69 f): fact cutaway. Wide, high angle, long lens: a stilt village on a calm turquoise sea. Slow drift.
// Small motion: boats bob, water glints. Light: bright tropical midday.
import * as K from '/core/kit.js'; import { village } from '/scenes/lib/c2/tropic.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const V = village(E);
  camera.fov = 28; const P0 = new THREE.Vector3(30, 26, 62), P1 = new THREE.Vector3(24, 25, 62);
  return { frames: 69, update(f) { const t = f / 30; G.uTime.value = t; V.update(t); camera.position.lerpVectors(P0, P1, K.ease(f / 68)); camera.lookAt(-3, 1, 2); camera.updateMatrixWorld(); } };
}
