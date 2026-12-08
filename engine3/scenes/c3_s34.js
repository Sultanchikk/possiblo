// c3 s34 (2.4 s): medium two-shot from the side, knee height, slow push-in. Chalk writes beside Nalu (post): NALU, chief.
// N9 "His name is Nalu. He is the chief."
import * as K from '/core/kit.js'; import { caveSet, SPOTS } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's34', { kid: 'wall', nalu: 'sit' }); const M = [SPOTS.wake[0] + 0.8, 0.5, SPOTS.wake[2]];
  return { frames: 72, update(f) { S.update(f, { k: { wide: 0.5, lookX: 0.6 }, n: { look: [-0.8, 0] } }); const z = 3.4 - 0.3 * K.ease(f / 71);
    S.cam([M[0] + 0.2, 0.55, M[2] + z], [M[0], 0.55, M[2]], 38, M); } };
}
