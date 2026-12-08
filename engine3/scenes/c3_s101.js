// c3 s101 (4.5 s): closer, low, push-in continues. Fist still on the stone. K9 "I want to be stronger. Stronger than them. Stronger than all of them."
import * as K from '/core/kit.js'; import { edgeSet, NP } from '/scenes/lib/c3/nalu.js'; import { POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; import { SPOTS } from '/scenes/lib/cave.js'; const { THREE } = K;
export async function build(E) {
  const S = edgeSet(E, 's101'); const kh = () => S.head(S.k, 0), nh = () => S.head(S.n, 0.02);

  return { frames: 135, update(f) { const t = f / 30;
    S.fist(0); S.blood(0.8); S.update(f, { k: { open: 0.9, sad: -0.5 } }); const h = kh(), z = 0.8 - 0.2 * K.ease(t / 4.5); S.cam([h.x - 0.4 * z, h.y - 0.35 * z, h.z + z], [h.x, h.y - 0.05, h.z], 32, [h.x, 0, h.z]);
  } };
}
