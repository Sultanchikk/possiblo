// c8 s21 (34.6-37.6 s, 90 f): extreme wide, dawn, calm sea, camera at water level, 35 mm. The warriors float around the ship holding
// Nalu's body wrapped in a sail. Biscuit's fin circles slowly. Slow drift right. Gentle water, no voice.
import * as K from '/core/kit.js'; import { dawn } from '/scenes/lib/c8/dawn.js'; import { mourners, C } from '/scenes/lib/c8/mourn.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G } = E; const W = dawn(E, { amp: 0.12 }); const M = mourners(scene);
  camera.fov = 44;
  return { frames: 90, update(f) {
    const t = f / 30; G.uTime.value = 200 + t; M.update(t + 5);
    const u = K.ease(f / 89); camera.position.set(C.x - 3.5 - 1.5 * u, 0.55 + Math.sin(t * 0.9) * 0.06, C.z - 6.5); camera.lookAt(C.x + 0.8 - 1.0 * u, 2.2, C.z + 6); camera.updateMatrixWorld(); W.sea.follow(camera);
  } };
}
