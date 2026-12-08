// QA for lib/c4/canyon3.js: f0 wide stance, f1 punch, f2 split + crack
import * as K from '/core/kit.js'; import { canyonWorld, STANCE, PUNCH } from '/scenes/lib/c4/canyon3.js';
export async function build(E) {
  const { camera } = E; const W = canyonWorld(E);
  return { frames: 3, update(f) { W.update(3); W.pose(f === 1 ? PUNCH : STANCE); W.split(f === 2 ? 1 : 0); W.crack(f === 2 ? 1 : 0);
    if (f < 2) { camera.fov = 45; camera.position.set(2.2, 0.8, 1.6); camera.lookAt(0, 0.8, -1); } else { camera.fov = 60; camera.position.set(1.2, 0.9, 2.5); camera.lookAt(0, 3.2, -5); }
    camera.updateMatrixWorld(); } };
}
