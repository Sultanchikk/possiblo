// c4 s101 — MS, cave, warm lamps, 35 mm, static. He sits shaking, wrapped in sealskin.
import * as K from '/core/kit.js'; import { home, SEAT, SIT } from '/scenes/lib/c4/home4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const W = home(E, { pipi: false }); const k = W.k;
  return { frames: 60, update(f) { const t = 170 + f / 30; W.update(t, camera); const sh = 0.025 * Math.sin(t * 29) + 0.01 * Math.sin(t * 47);
    k.set(Object.assign({}, SIT, { spine: [0.35 + sh, 0, sh], head: [0.1, sh * 2, 0], shL: [-0.7, 1.5, 0.1], shR: [-0.7, -1.5, -0.1], elL: [-1.6, 0, 0], elR: [-1.6, 0, 0] })); W.place(); k.face({ open: 0.9, lid: [0.2, 0.05], lookX: -0.2 });
    camera.fov = FOV(35); camera.position.set(SEAT.x + 1.3, 0.85, SEAT.z + 2.2); camera.lookAt(SEAT.x, 0.75, SEAT.z); camera.updateMatrixWorld(); } };
}
