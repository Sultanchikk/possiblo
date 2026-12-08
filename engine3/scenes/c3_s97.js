// c3 s97 (0.7 s): insert on the lamp, static. The flame jumps. Sound: flame flutter.
import * as K from '/core/kit.js'; import { edgeSet, NP } from '/scenes/lib/c3/nalu.js'; import { POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; import { SPOTS } from '/scenes/lib/cave.js'; const { THREE } = K;
export async function build(E) {
  const S = edgeSet(E, 's97'); const L = S.C.lamps.slice().sort((a, b) => Math.hypot(a[0] - EDGE[0], a[2] - EDGE[2]) - Math.hypot(b[0] - EDGE[0], b[2] - EDGE[2]))[0];
  return { frames: 21, update(f) { const t = f / 30;
    if (L.uF) L.uF.value = 1 + 1.2 * Math.exp(-f / 4) * Math.abs(Math.sin(f * 1.7)); S.update(f); S.cam([L[0] + 0.35, L[1] + 0.12, L[2] + 0.45], [L[0], L[1] + 0.08, L[2]], 24, L);
  } };
}
