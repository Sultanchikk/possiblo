// c3 s99 (2.0 s): close, low angle, normal lens, static. Through his teeth. K7 "I don't want to be weak anymore."
import * as K from '/core/kit.js'; import { edgeSet, NP } from '/scenes/lib/c3/nalu.js'; import { POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; import { SPOTS } from '/scenes/lib/cave.js'; const { THREE } = K;
export async function build(E) {
  const S = edgeSet(E, 's99'); const kh = () => S.head(S.k, 0), nh = () => S.head(S.n, 0.02);

  return { frames: 60, update(f) { const t = f / 30;
    S.fist(0); S.blood(0.8); S.update(f, { k: { open: 0.8, sad: -0.4, lookY: -0.2 } }); const h = kh(); S.cam([h.x - 0.4, h.y - 0.35, h.z + 1.0], [h.x, h.y - 0.05, h.z], 32, [h.x, 0, h.z]);
  } };
}
