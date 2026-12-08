// c3 s26 (3.6 s): wide, slow crane up, wide lens. An air pocket the size of a church: fish-oil lamps, fifty small wide-chested
// people staring at him. N8a "Air gets trapped in the rock down here, like in an upside-down glass."
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown, WALLX } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's26', { kid: 'wall', nalu: 'sit', crowd: 44, crowdAt: [WALLX + 0.5, 0, 2.2] });
  return { frames: 108, update(f) {
    const a = K.ease(f / 107); S.update(f); S.cam([WALLX + 2.0 + 1.0 * a, 1.0 + 3.8 * a, 2.2 + 0.8 * a], [3, 1.2 + 1.5 * a, 0.5], 58, [-6, 1, 1]);
  } };
}
