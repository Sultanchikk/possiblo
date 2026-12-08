// test: Nalu stub close-up, smile 0 / 1
import * as K from '/core/kit.js'; import { world } from '/scenes/lib/hookworld.js';
// PLACEHOLDER: switch to /scenes/lib/tribe.js when ready (docs/ASSETS.md)
import { tribesman } from '/scenes/lib/stubs/tribe.js'; import { POSES } from '/scenes/lib/kirito.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G } = E; const W = world(E); const DY = W.R.deckY + 0.5; const X = -6, Z = W.R.D / 2 - 3;
  const n = tribesman(scene, 'nalu'); n.root.position.set(X, DY, Z); n.set(POSES.stand); n.ground(DY); const hp = new THREE.Vector3(); n.J.head.getWorldPosition(hp); camera.fov = 30;
  return { frames: 2, update(f) { n.face({ open: 0, brow: 0.2, look: [0, -0.2], blink: 0, smile: f }); G.uTime.value = 40; camera.position.set(hp.x + 0.2, hp.y + 0.1, hp.z + 0.8); camera.lookAt(hp.x, hp.y + 0.1, hp.z); camera.updateMatrixWorld(); W.sea.follow(camera); } };
}
