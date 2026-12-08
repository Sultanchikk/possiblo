// c7 s75: wide, the cold white lab. Four empty glass tanks along the back wall, hoses running across the floor into a chair with leather straps.
// Slow push-in from just inside the door. Fluorescent flicker. Fridge hum.
import * as K from '/core/kit.js'; import { lab, DOORX, CHAIR } from '/scenes/lib/c7/lab.js'; const { THREE } = K;
export const FPS = 30;
export async function build(E) {
  const { camera } = E, N = 75; const L = lab(E); L.doorPivot.rotation.y = 1.6;
  return { frames: N, update(f) {
    const t = f / FPS, u = K.ease(f / (N - 1)); E.G.uTime.value = t; L.update(t);
    camera.fov = 50; camera.position.set(DOORX - 0.4 - 0.6 * u, 1.45 - 0.05 * u, 3.6 - 1.3 * u); camera.lookAt(CHAIR.x - 0.2, 1.0, CHAIR.z - 1.0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  } };
}
