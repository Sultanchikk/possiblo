// c8 s29 (54.2-56.6 s, 72 f): close on Kirito, low, 85 mm, the sea out of focus behind. He watches, still. Very slow push-in.
// Breeze, one blink. N7: "Ten years. He never once said he was proud of you."
import * as K from '/core/kit.js'; import { railSet, kaiSit } from '/scenes/lib/c8/rail.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = railSet(E); camera.fov = 16;
  return { frames: 72, update(f) {
    const t = f / 30; G.uTime.value = 234.4 + t; S.M.update(t + 20, 1.2); S.sitK(); kaiSit(S, 1); S.kai.face({ brow: -0.2, look: [-0.3, -0.4] });
    S.k.J.neck.rotation.x += 0.12; S.k.face({ brow: 0.04, open: f == 40 || f == 41 ? 0.1 : 1, lookY: -0.55 });
    const h = new THREE.Vector3(); S.k.J.head.getWorldPosition(h); const u = K.ease(f / 71);
    camera.position.set(h.x + 0.55, h.y - 0.35, h.z - K.lerp(2.6, 2.25, u)); camera.lookAt(h.x, h.y + 0.12, h.z); camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
