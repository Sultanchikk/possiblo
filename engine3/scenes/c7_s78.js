// c7 s78: slow push-in on the wall: four photos with numbers instead of names, pinned to a cork strip. The corner of photo No. 01 moves in the vent air. N19 at f6.
import * as K from '/core/kit.js'; import { lab, PHOTOY, WALLX } from '/scenes/lib/c7/lab.js'; const { THREE } = K;
export async function build(E) {
  const { camera } = E, N = 150; const L = lab(E);
  return { frames: N, update(f) {
    const t = f / 30, u = K.ease(f / (N - 1)); E.G.uTime.value = t; L.update(t); L.lift(0, 0.5 + 0.5 * Math.sin(t * 2.3) * Math.sin(t * 0.9 + 1));
    camera.fov = 36; camera.position.set(WALLX + 2.5 - 1.45 * u, PHOTOY + 0.02, 0.0 + 0.6 * u); camera.lookAt(WALLX, PHOTOY, 0.0 + 0.7 * u); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  } };
}
