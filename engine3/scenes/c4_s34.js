// c4 s34 — WS, low, the wreck looming, 24 mm, slow crane down. Nalu walks to a rusted ship's anchor half buried at the wreck and points.
import * as K from '/core/kit.js'; import { floorWorld, gait, bob, ANCHOR_AT } from '/scenes/lib/c4/floor2.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene } = E; const W = floorWorld(E); const n = tribe4(scene, 'nalu'); const k = W.k;
  const P0 = new THREE.Vector3(-0.4, 0, -1.6), P1 = new THREE.Vector3(ANCHOR_AT[0] - 0.9, 0, ANCHOR_AT[2] + 0.7); const dir = P1.clone().sub(P0); const yaw = Math.atan2(dir.x, dir.z);
  return { frames: 66, update(f) { const t = 2 + f / 30; W.update(t); const u = Math.min(1, f / 44), ph = f / 30 / 1.1 * Math.PI * 2;
    const walking = f < 44; n.set(walking ? gait(ph, 'walk') : Object.assign({}, UP.stand, { shR: [-1.45 * K.ease((f - 46) / 8), 0, 0.25], elR: [-0.1, 0, 0], shL: [0, 0, 0], neck: [0, 0, 0] }));
    n.root.position.lerpVectors(P0, P1, u); n.root.rotation.y = walking ? yaw : yaw + (Math.PI * 0.5 - yaw) * 0 + 0.9 * K.ease((f - 44) / 6) * 0; n.ground(0); n.root.position.y += walking ? bob(ph, 'walk') : 0;
    if (!walking) n.root.rotation.y = yaw + 1.1 * K.ease((f - 44) / 8);   // turns back to the boy, pointing at the anchor
    n.face({ open: 0, brow: 0.1, look: [0, -0.1] });
    k.root.visible = false;
    const c = K.ease(f / 65); camera.fov = 2 * Math.atan(12 / 24) * 180 / Math.PI; camera.position.set(-1.6, 2.3 - 1.85 * c, 3.0); camera.lookAt(1.9, 1.3 - 0.45 * c, -4.6); camera.updateMatrixWorld(); } };
}
