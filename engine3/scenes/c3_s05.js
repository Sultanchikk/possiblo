// c3 s05 (3.4 s): low over the rail, wide lens, eased tilt down into the black water 32 m below. Chalk (post) draws the
// trench under the surface: a line falling to "11 KM". Sound: wind, waves. N: "And the trench below this rail is eleven kilometers deep."
import * as K from '/core/kit.js'; import { night, bob, DROP } from '/scenes/lib/c3/night.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const W = night(E, { amp: 0.28, sea: { foam: '#24324a' } }); camera.fov = 52;
  const P0 = new THREE.Vector3(DROP[0] - 0.6, DROP[1] + 1.9, DROP[2] - 2.2), P1 = new THREE.Vector3(DROP[0] - 1.0, DROP[1] + 1.6, DROP[2] + 1.6);
  const T0 = new THREE.Vector3(DROP[0] - 30, 12, DROP[2] + 200), T1 = new THREE.Vector3(DROP[0] + 4, 0, DROP[2] + 9);
  return { frames: 102, update(f) { const t = f / 30; G.uTime.value = t + 40; const e = K.ease(Math.min(1, f / 80));
    camera.position.lerpVectors(P0, P1, e); camera.position.y += bob(t) * 0.15; camera.lookAt(new THREE.Vector3().lerpVectors(T0, T1, e)); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    W.sea.follow(camera); } };
}
