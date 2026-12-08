// c3 s100 (3.5 s): same, slow push-in. K8 "I don't want to lose anybody else. Not one more person."
import * as K from '/core/kit.js'; import { edgeSet, NP } from '/scenes/lib/c3/nalu.js'; import { POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; import { SPOTS } from '/scenes/lib/cave.js'; const { THREE } = K;
export async function build(E) {
  const S = edgeSet(E, 's100'); const kh = () => S.head(S.k, 0), nh = () => S.head(S.n, 0.02);

  return { frames: 105, update(f) { const t = f / 30;
    S.fist(0); S.blood(0.8); S.update(f, { k: { open: 0.85, sad: -0.4 } }); const h = kh(), z = 1.0 - 0.2 * K.ease(t / 3.5); S.cam([h.x - 0.4 * z, h.y - 0.35 * z, h.z + z], [h.x, h.y - 0.05, h.z], 32, [h.x, 0, h.z]);
  } };
}
