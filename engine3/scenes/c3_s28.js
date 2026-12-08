// c3 s28 (2.8 s): cutaway inside the shot: the camera pulls out through the rock into a cross-section; chalk (post) draws an
// upside-down glass over the air pocket, the water level line and "800 years". N8b "The tribe has lived in it for eight hundred years."
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown, WALLX } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's28', { kid: 'wall', nalu: 'sit', crowd: 30, crowdAt: [WALLX + 0.5, 0, 2.2] });
  return { frames: 84, update(f) {
    const a = K.ease(Math.min(1, f / 40)); S.update(f); S.cam([0, 2.5 + 2.5 * a, 9 + 40 * a], [0, 2.0 + 1.5 * a, 0], 50, [0, 1, 0]);
  } };
}
