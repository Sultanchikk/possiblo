// c3 s103 (1.6 s): insert, floor level, static. Blood on the stone, the fist still on it.
// M15b "Nalu has seen that change before. It's the one he was waiting for."
import * as K from '/core/kit.js'; import { edgeSet, NP } from '/scenes/lib/c3/nalu.js'; import { POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; import { SPOTS } from '/scenes/lib/cave.js'; const { THREE } = K;
export async function build(E) {
  const S = edgeSet(E, 's103');
  return { frames: 48, update(f) { const t = f / 30;
    S.fist(0); S.blood(0.8); S.update(f); const H = S.HIT; S.cam([H.x - 0.3, 0.22, H.z - 0.42], [H.x - 0.03, 0.04, H.z + 0.02], 30, [H.x, 0, H.z]);
  } };
}
