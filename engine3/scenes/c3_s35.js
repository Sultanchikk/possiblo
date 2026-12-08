// c3 s35 (1.6 s): close on Nalu, long lens, static. Chalk (post): 280. N10a "He's two hundred and eighty."
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's35', { kid: 'wall', nalu: 'sit' }); E.scene.updateMatrixWorld(true); const H = S.head(S.n, 0.08);
  return { frames: 48, update(f) {
    S.update(f, { n: { look: [-0.3, -0.1] } }); S.cam([H.x - 2.6, H.y + 0.05, H.z + 0.6], [H.x, H.y - 0.02, H.z + 0.15], 12, [H.x - 0.5, 0.5, H.z]);
  } };
}
