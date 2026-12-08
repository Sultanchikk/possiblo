// c3 s47 (1.4 s): medium, montage, warm, quick drift. Toa (now sitting beside him) points at a fish and says the word.
// M3 "Toa starts teaching you the tribe's words. You get every single one wrong." (Toa's mumble is a sound cue.)
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown, seatAt, EDGE, WALLX } from '/scenes/lib/c3/cavekit.js'; import { fishMesh } from '/scenes/c3_s40.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's47', { kid: 'edge', toa: 'edge', focus: EDGE }); const fish = fishMesh(); E.scene.add(fish); fish.position.set(EDGE[0] + 0.4, 0.04, EDGE[2] - 0.35);
  S.t.root.rotation.y = -0.5; S.t.set(Object.assign({}, POSES.sitEdge, { shR: [-1.2, 0, -0.3], elR: [0, 0, 0] })); seatAt(S.t, 0);
  return { frames: 42, update(f) {
    S.update(f, { t: { open: 0.3 + 0.3 * Math.abs(Math.sin(f * 0.5)), smile: 0.4, look: [-0.3, -0.4] }, k: { lookX: 0.4, lookY: -0.4 } }); S.cam([EDGE[0] + 0.3 + f * 0.004, 0.45, EDGE[2] + 2.1], [EDGE[0] + 0.4, 0.45, EDGE[2]], 40, EDGE);
  } };
}
