// c8 s25 (45.0-46.8 s, 54 f): close, low on Kirito, 50 mm. Eyes on the knife. "He was wrong about that." (kirito_08 at f 12). Static.
import * as K from '/core/kit.js'; import { kMouth } from '/scenes/lib/c8/kmouth.js'; import { LIPS8 } from '/scenes/lib/c8/lips_c8.js'; import { railSet, kaiSit } from '/scenes/lib/c8/rail.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const S = railSet(E); camera.fov = 30;
  return { frames: 54, update(f) {
    const t = f / 30; G.uTime.value = 218 + t; S.M.update(t + 16); S.sitK(); kaiSit(S, 1); S.kai.face({ brow: -0.25, look: [-0.5, -0.2] });
    S.k.face({ brow: 0.0, open: f == 36 || f == 37 ? 0.15 : 0.95, lookY: -0.8 }); { const Lm = LIPS8.kirito_08, im = f - 12; kMouth(S.k, im >= 0 && im < Lm.length ? Lm[im] : 0); }
    const h = new THREE.Vector3(); S.k.J.head.getWorldPosition(h);
    camera.position.set(h.x - 0.25, h.y - 0.45, h.z - 1.05); camera.lookAt(h.x, h.y + 0.05, h.z); camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
