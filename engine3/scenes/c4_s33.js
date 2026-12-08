// c4 s33 — MWS, low side (matches the landing frame side), static. Plate for CHALK "STAND-UP TIME: 2 MONTHS" (post/c4_chalk.py):
// he struggles from all fours up onto his knees, shaking.
import * as K from '/core/kit.js'; import { riseWorld } from '/scenes/lib/c4/rise1.js';
export async function build(E) {
  const { camera } = E; const W = riseWorld(E, { level: 1, keys: [[0, 'all4'], [14, 'all4'], [40, 'kneel']] });
  return { frames: 48, update(f) { const t = 2 + f / 30; W.update(f, t); W.k.root.rotation.z = 0.015 * Math.sin(t * 31) * (1 - K.ease((f - 36) / 10)); W.k.face({ open: 0.4 });
    camera.fov = 42; camera.position.set(1.7, 0.3, 1.25); camera.lookAt(-0.1, 0.4, 0); camera.updateMatrixWorld(); } };
}
