// test: Nalu placeholder on the deck, 3 views
import * as K from '/core/kit.js'; import { world } from '/scenes/lib/hookworld.js'; import { tribesman } from '/scenes/lib/c6/tribe_ph.js'; import { POSES } from '/scenes/lib/kirito.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G } = E; const W = world(E); const DY = W.R.deckY + 0.5; const X = -6, Z = W.R.D / 2 - 3;
  const n = tribesman(scene, 'nalu'); n.root.position.set(X, DY, Z); n.set(Object.assign({}, POSES.stand, { shL: [0, 0, 0.1], shR: [0, 0, -0.1] })); n.ground(DY); n.curl('L', 0.5); n.curl('R', 0.5); n.face2({ open: 0, brow: 0.2, look: [0, 0], blink: 0 });
  const hp = new THREE.Vector3(); n.J.head.getWorldPosition(hp);
  const V = [[X + 0.6, DY + 1.0, Z + 3.5, X, DY + 1.0, Z], [hp.x + 0.25, hp.y + 0.1, hp.z + 0.7, hp.x, hp.y + 0.12, hp.z], [X + 2, DY + 0.3, Z + 1.5, X, DY + 1.3, Z]];
  camera.fov = 40;
  return { frames: 3, update(f) { const v = V[f]; G.uTime.value = 40; camera.position.set(v[0], v[1], v[2]); camera.lookAt(v[3], v[4], v[5]); camera.updateMatrixWorld(); W.sea.follow(camera); } };
}
