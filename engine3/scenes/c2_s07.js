// c2 s07 (12.8-14.8 s, 60 f): extreme wide, the trench wall as an animated cross-section: dark cliff, rows of caves glowing with lamps. Slow push-in.
import * as K from '/core/kit.js'; import { trenchWall, HERO } from '/scenes/lib/c2/trenchwall.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const T = trenchWall(E, { people: false });
  camera.fov = 45; const P0 = new THREE.Vector3(-4, 1.5, 34), P1 = new THREE.Vector3(-3.2, 1.2, 30);
  return { frames: 60, update(f) { const t = f / 30; G.uTime.value = t; camera.position.lerpVectors(P0, P1, K.ease(f / 59)); camera.lookAt(-0.5, -0.5, 0); camera.updateMatrixWorld(); T.update(t, camera); } };
}
