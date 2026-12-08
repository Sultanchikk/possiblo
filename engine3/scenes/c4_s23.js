// c4 s23 — WIN 1 insert, sand level, 50 mm, static, slow-mo: one foot plants. Then the other.
import * as K from '/core/kit.js'; import { riseWorld } from '/scenes/lib/c4/rise1.js';
export async function build(E) {
  const { camera } = E; const W = riseWorld(E, { level: 0, keys: [[0, 'kneel'], [16, 'knee'], [34, 'squat']] });
  return { frames: 42, update(f) {
    W.update(f, 2 + f / 30 * 0.5); W.k.vein(0.8);
    camera.fov = 42; camera.position.set(0.3, 0.05, 1.0); camera.lookAt(0.0, 0.12, -0.05); camera.updateMatrixWorld();
  } };
}
