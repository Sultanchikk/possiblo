// c3 s91 (5.0 s): close on Kirito, low, long lens, slow push-in. Tears, voice breaking. K6 "I had his hand. I had it. And I let go."
import * as K from '/core/kit.js'; import { edgeSet, NP } from '/scenes/lib/c3/nalu.js'; import { POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; import { SPOTS } from '/scenes/lib/cave.js'; const { THREE } = K;
export async function build(E) {
  const S = edgeSet(E, 's91'); const kh = () => S.head(S.k, 0), nh = () => S.head(S.n, 0.02);

  return { frames: 150, update(f) { const t = f / 30;
    S.update(f, { k: { open: 0.5, sad: 1, lookX: 0.4 } }); const h = kh(), z = 1.2 - 0.3 * K.ease(t / 5); S.cam([h.x - 0.35 * z, h.y - 0.18, h.z + z], [h.x, h.y, h.z], 22, [h.x, 0, h.z]);
  } };
}
