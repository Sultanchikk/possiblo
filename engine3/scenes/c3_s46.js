// c3 s46 (1.6 s): close on Kirito, low, static. He looks at the fish, then at Toa. Almost a smile.
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown, seatAt, EDGE, WALLX } from '/scenes/lib/c3/cavekit.js'; import { fishMesh } from '/scenes/c3_s40.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's46', { kid: 'edge', toa: 'water', focus: EDGE }); E.scene.updateMatrixWorld(true); const H = S.head(S.k, 0.02);
  return { frames: 48, update(f) {
    const a = f > 22 ? 1 : 0; S.update(f, { k: { lookY: -0.6 + 0.7 * a, lookX: 0.5 * a, sad: -0.25 * a } }); S.cam([H.x - 0.6, H.y - 0.15, H.z + 0.85], [H.x, H.y, H.z], 30, EDGE);
  } };
}
