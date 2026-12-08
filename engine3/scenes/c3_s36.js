// c3 s36 (2.6 s): the s35 close, graded in post as the grainy drone screen from Chunk 2, crash zoom (post: grain, scanlines,
// the old ESTIMATED AGE 280 card). N10b "Your father zoomed in on his face six months ago."
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's36', { kid: 'wall', nalu: 'sit' }); E.scene.updateMatrixWorld(true); const H = S.head(S.n, 0.08);
  return { frames: 78, update(f) {
    const z = f < 6 ? 0 : K.ease(Math.min(1, (f - 6) / 6)); S.update(f, { n: { look: [-0.3, -0.1] } });
    S.cam([H.x - 1.25, H.y + 0.04, H.z + 0.08], [H.x, H.y - 0.01, H.z - 0.02], 15 - 6 * z, [H.x - 0.1, H.y, H.z]);
  } };
}
