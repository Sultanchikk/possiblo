// c8 s24 (41.4-45.0 s, 108 f): medium-close two-shot over Kirito's shoulder on Kai, 50 mm. Kai looks at the water while he speaks:
// "He told us not to wake you. He said you'd lost enough." (kai_05 at f 6). Slow push-in.
import * as K from '/core/kit.js'; import { railSet, kaiSit } from '/scenes/lib/c8/rail.js'; import { LIPS8 } from '/scenes/lib/c8/lips_c8.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = railSet(E); camera.fov = 30;
  return { frames: 108, update(f) {
    const t = f / 30; G.uTime.value = 214 + t; S.M.update(t + 12); S.sitK(); S.k.face({ brow: 0.0, open: 0.9, lookY: -0.7 }); kaiSit(S, 1);
    const L = LIPS8.kai_05, i = f - 6; S.kai.face({ open: i >= 0 && i < L.length ? L[i] : 0, brow: -0.25, look: [0.2, -0.5], blink: f == 50 || f == 51 ? 1 : 0 });
    S.kai.J.neck.rotation.set(0.12, 0.15, 0);
    const h = new THREE.Vector3(); S.kai.J.head.getWorldPosition(h); const u = K.ease(f / 107);
    camera.position.set(S.X - 0.55, h.y + 0.12, S.Z - K.lerp(1.5, 1.3, u)); camera.lookAt(h.x - 0.25, h.y + 0.02, h.z); camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
