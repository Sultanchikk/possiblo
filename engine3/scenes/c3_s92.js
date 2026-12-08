// c3 s92 (4.1 s): close on Nalu, long lens, static. Calm, firm. L5 "You didn't let go. Your hand wasn't strong enough. That's all."
import * as K from '/core/kit.js'; import { edgeSet, NP } from '/scenes/lib/c3/nalu.js'; import { POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; import { SPOTS } from '/scenes/lib/cave.js'; const { THREE } = K;
export async function build(E) {
  const S = edgeSet(E, 's92'); const kh = () => S.head(S.k, 0), nh = () => S.head(S.n, 0.02);

  return { frames: 123, update(f) { const t = f / 30;
    S.update(f, { k: { open: 0.4, sad: 1 }, n: { look: [-0.4, -0.1], brow: -0.1 } }); const h = nh(); S.cam([h.x + 0.35, h.y - 0.08, h.z + 1.25], [h.x, h.y, h.z], 22, [h.x, 0, h.z]);
  } };
}
