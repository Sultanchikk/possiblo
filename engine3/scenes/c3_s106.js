// c3 s106 (2.2 s): close on Kirito, low, static. He looks straight at him. K10 "So I never let go again."
import * as K from '/core/kit.js'; import { edgeSet, NP } from '/scenes/lib/c3/nalu.js'; import { POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; import { SPOTS } from '/scenes/lib/cave.js'; const { THREE } = K;
export async function build(E) {
  const S = edgeSet(E, 's106'); const kh = () => S.head(S.k, 0), nh = () => S.head(S.n, 0.02);

  return { frames: 66, update(f) { const t = f / 30;
    S.fist(0); S.blood(0.8); S.k.J.head.rotation.y = -0.35; S.update(f, { k: { open: 0.85, sad: -0.3, lookX: -0.8 } }); const h = kh(); S.cam([h.x + 0.45, h.y - 0.2, h.z + 0.95], [h.x, h.y, h.z], 26, [h.x, 0, h.z]);
  } };
}
