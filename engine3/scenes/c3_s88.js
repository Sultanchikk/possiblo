// c3 s88 (2.0 s): long lens over them, rack focus to the back. Toa's mother by another lamp, staring at the sea.
import * as K from '/core/kit.js'; import { edgeSet, NP } from '/scenes/lib/c3/nalu.js'; import { POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; import { SPOTS } from '/scenes/lib/cave.js'; const { THREE } = K;
export async function build(E) {
  const S = edgeSet(E, 's88'); const M = new THREE.Vector3(...SPOTS.mother); S.m.root.rotation.y = Math.atan2(EDGE[0] - M.x, EDGE[2] + 3 - M.z);
  return { frames: 60, update(f) { const t = f / 30;
    S.update(f, { k: { open: 0.4, sad: 1 }, m: { look: [0, -0.1], sad: 0.9 } }); const mh = S.head(S.m, 0);
    S.cam([EDGE[0] - 1.6, 1.25, EDGE[2] - 0.6], [mh.x, mh.y - 0.2, mh.z], 13, [mh.x, 0, mh.z]);
  } };
}
