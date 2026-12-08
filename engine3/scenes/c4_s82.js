// c4 s82 — MWS, same, static. Plate for CHALK "STAND-UP TIME: 1 WEEK" (post/c4_chalk.py). He finishes dusting and looks out.
import * as K from '/core/kit.js'; import { riseWorld } from '/scenes/lib/c4/rise1.js'; import { adultKirito, UP, blendPose } from '/scenes/lib/c4/hero4.js'; import { PAT } from '/scenes/c4_s81.js';
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const W = riseWorld(E, { level: 3, hero: adultKirito, keys: [[0, 'stand']] });
  return { frames: 39, update(f) { const t = 42 + f / 30; W.update(0, t); const a = 1 - K.ease(Math.min(1, f / 12));
    W.k.set(blendPose(Object.assign({}, UP.stand, { neck: [0, 0.35 * (1 - a), 0] }), Object.assign({}, UP.stand, PAT(t, 1)), a)); W.k.ground(0); W.k.face({ open: 0.85, lookX: 0.4 * (1 - a) });
    camera.fov = FOV(35); camera.position.set(-2.4, 0.9, 3.4); camera.lookAt(-0.3, 0.95, 0); camera.updateMatrixWorld(); } };
}
