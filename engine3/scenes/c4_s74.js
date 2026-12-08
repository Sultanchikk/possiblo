// c4 s74 — MWS, low, 28 mm, frozen. WIN 3 anticipation: DAY 241 (counter in post). Total stillness, silt hanging.
import * as K from '/core/kit.js'; import { canyonWorld, STANCE, PUNCH, BOULDER, punchU, blendP, ripples, naluLamp } from '/scenes/lib/c4/canyon3.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const W = canyonWorld(E); const k = W.k;
  return { frames: 12, update(f) { W.update(10); W.pose(STANCE); k.face({ open: 0, eyes: 0.75 });
    camera.fov = FOV(28); camera.position.set(-1.7, 0.35, 1.3); camera.lookAt(0, 0.8, -1.0); camera.updateMatrixWorld(); } };
}
