// c3 s33 (1.9 s): over Kirito's shoulder onto Nalu, low, long lens, static. Nalu nods toward the water pool; the wet stone knife
// at his belt.
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's33', { kid: 'wall', nalu: 'sit' }); E.scene.updateMatrixWorld(true); const H = S.head(S.n, 0.0), KH = S.head(S.k, 0);
  return { frames: 57, update(f) {
    const nod = f > 14 && f < 40 ? Math.sin((f - 14) / 26 * Math.PI) * 0.25 : 0; S.n.J.head.rotation.set(nod, -0.5 * Math.min(1, f / 20), 0);
    S.update(f, { n: { look: [0.6, -0.2] } }); S.cam([KH.x - 0.35, KH.y + 0.05, KH.z - 0.45], [H.x, H.y - 0.35, H.z], 26, [H.x - 0.5, 0.5, H.z]);
  } };
}
