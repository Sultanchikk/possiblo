// c6 s26: medium close at water level beside Kirito, looking slightly up; long lens; slow push-in. His head just above the
// waves, rain on his face; the flagship hull and rail loom above. He sees Nalu fall: eyes widen.
import * as K from '/core/kit.js'; import { swimScene, seaY, KX, KZ } from '/scenes/lib/c6/swim.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = swimScene(E); camera.fov = 30;
  return { frames: 60, update(f) {
    const t = f / 30; G.uTime.value = 130 + t; const w = K.ease((f - 24) / 10);
    const st = S.update(130 + t, { head: [-0.35, 0, 0], yaw: Math.PI - 0.45 });
    S.k.face({ brow: 0, open: K.lerp(0.85, 1.15, w), lookX: 0, lookY: 1 });
    const v = K.ease(f / 59), cx = KX + 1.7 - 0.4 * v, cz = KZ + 0.9 - 0.2 * v, hy = Math.max(st.h, seaY(cx, cz, 130 + t)) + 0.3;
    camera.position.set(cx, hy, cz); camera.lookAt(KX + 0.15, st.h + 0.55, KZ - 0.1); camera.updateMatrixWorld(); S.place(camera); S.W.sea.follow(camera);
  } };
}
