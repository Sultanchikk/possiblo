// c3 s95 (2.0 s): close on Kirito, low, static. The crying changes: breathing fast, jaw locks. Sound: fast breath.
import * as K from '/core/kit.js'; import { edgeSet, NP } from '/scenes/lib/c3/nalu.js'; import { POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; import { SPOTS } from '/scenes/lib/cave.js'; const { THREE } = K;
export async function build(E) {
  const S = edgeSet(E, 's95'); const kh = () => S.head(S.k, 0), nh = () => S.head(S.n, 0.02);

  return { frames: 60, update(f) { const t = f / 30;
    const b = 0.5 + 0.5 * Math.sin(t * 14); S.k.set(Object.assign({}, KIDP.sitEdge, { chest: [-0.05 * b, 0, 0] })); seatAt(S.k, 0.0);
    S.update(f, { k: { open: 0.75, sad: 0.3 - 0.4 * Math.min(1, t), mouth: t < 1 ? 0.2 * b : 0, lookX: 0.2 } }); const h = kh(); S.cam([h.x - 0.3, h.y - 0.15, h.z + 0.95], [h.x, h.y, h.z], 22, [h.x, 0, h.z]);
  } };
}
