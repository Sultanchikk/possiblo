// c8 s26 (46.8-49.8 s, 90 f): close on Kai, 50 mm. A pause, then a small sad smile. "...Yeah. First time ever." (kai_06 at f 12). Tiny drift.
import * as K from '/core/kit.js'; import { railSet, kaiSit } from '/scenes/lib/c8/rail.js'; import { LIPS8 } from '/scenes/lib/c8/lips_c8.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = railSet(E); camera.fov = 28;
  return { frames: 90, update(f) {
    const t = f / 30; G.uTime.value = 220 + t; S.M.update(t + 18); S.sitK(); S.k.face({ brow: 0.08, open: 0.9, lookY: -0.7 }); kaiSit(S, 1);
    const L = LIPS8.kai_06, i = f - 12; S.kai.face({ open: i >= 0 && i < L.length ? L[i] : 0, smile: K.ease((f - 45) / 20) * 0.7, brow: -0.15, look: [-0.3, -0.3], blink: f == 30 || f == 31 ? 1 : 0 });
    S.kai.J.neck.rotation.set(0.1, -0.2, 0);
    const h = new THREE.Vector3(); S.kai.J.head.getWorldPosition(h); const d = Math.sin(t * 0.6) * 0.02;
    camera.position.set(h.x + 0.35 + d, h.y + 0.05, h.z - 0.95); camera.lookAt(h.x, h.y + 0.06, h.z); camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
