// c4 s11 — MCU, low, 50 mm, slow push-in. Nalu crouches into frame, calm: "Not today. Try anyway." (D03 @ +0.25 s)
import * as K from '/core/kit.js'; import { naluScene } from '/scenes/lib/c4/nalu1.js'; const { THREE } = K;
export async function build(E) {
  const { camera } = E; const S = naluScene(E); const hd = new THREE.Vector3();
  return { frames: 72, update(f) { S.update(f, { pose: 'folded', to: 'crouch', u: f / 14, say: 'D03', sayAt: 8 });
    S.n.J.head.getWorldPosition(hd); const u = K.ease(f / 71);
    const H = S.W.HEAD; camera.fov = 40; camera.position.set(H.x + 0.15, 0.2, H.z + 0.5 - 0.1 * u); camera.lookAt(hd.x, hd.y + 0.05, hd.z); camera.updateMatrixWorld(); } };
}
