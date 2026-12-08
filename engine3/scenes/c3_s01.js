// c3 s01 (3.0 s): extreme wide from the sea, long lens, slow push-in. The Helix platform ten years younger, 3 a.m.,
// calm black water, half its lamps on. Sound: generator hum, small waves. N: "No body means no questions."
import * as K from '/core/kit.js'; import { night, bob } from '/scenes/lib/c3/night.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const W = night(E);
  const P0 = new THREE.Vector3(300, 5.5, 640), P1 = new THREE.Vector3(286, 5.8, 606), T = new THREE.Vector3(-14, 30, 0); camera.fov = 17;
  return { frames: 90, update(f) { const t = f / 30; G.uTime.value = t + 11;
    camera.position.lerpVectors(P0, P1, K.ease(f / 89)); camera.position.y += bob(t); camera.lookAt(T); camera.rotateZ(Math.sin(t * 0.7) * 0.006); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    W.sea.follow(camera); } };
}
