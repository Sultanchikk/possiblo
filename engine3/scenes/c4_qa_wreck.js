// QA for lib/c4/wreck.js (not a film shot): v0 wide on the wreck, v1 anchor close
import * as K from '/core/kit.js'; import { shelfWorld } from '/scenes/lib/c4/shelf1.js'; import { wreck, anchor } from '/scenes/lib/c4/wreck.js';
export async function build(E) {
  const { camera, scene, addHalos } = E; const W = shelfWorld(E, { level: 1, puff: 0 }); const R = wreck(E, { at: [3, -0.6, -11] }); addHalos(R.glow, { size: 0.8, minPx: 4, col: '#6dffa0', intensity: 0.6 });
  const A = anchor(scene); A.root.position.set(0.8, 0.0, 1.5); A.root.rotation.set(-0.3, 0.6, 1.25);
  return { frames: 2, update(f) { W.update(60, { press: 0.5, t: 2 });
    if (f === 0) { camera.fov = 50; camera.position.set(-3, 1.5, 7); camera.lookAt(2, 0, -14); }
    else { camera.fov = 40; camera.position.set(1.9, 0.7, 3.1); camera.lookAt(0.8, 0.3, 1.5); }
    camera.updateMatrixWorld(); } };
}
