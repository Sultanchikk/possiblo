// c7 s79: insert on the first photo. A ten-year-old boy grinning, missing a front tooth. No. 01, a date, DECEASED. Vent air lifts the corner. N20 at f6.
import * as K from '/core/kit.js'; import { lab, PHOTOY, PHOTOZ, WALLX } from '/scenes/lib/c7/lab.js'; const { THREE } = K;
export async function build(E) {
  const { camera } = E, N = 60; const L = lab(E); const p = L.photos[0].mesh.position;
  return { frames: N, update(f) {
    const t = f / 30 + 5, u = f / (N - 1); E.G.uTime.value = t; L.update(t); L.lift(0, 0.5 + 0.5 * Math.sin(t * 2.3) * Math.sin(t * 0.9 + 1));
    camera.fov = 30; camera.position.set(WALLX + 0.52 - 0.04 * u, p.y + 0.005, p.z + 0.01); camera.lookAt(WALLX, p.y - 0.005, p.z); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  } };
}
