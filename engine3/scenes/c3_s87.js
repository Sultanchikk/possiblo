// c3 s87 (2.2 s): medium at the cave edge, knee height, static. He sets him on the stone by the lamp and sits next to him. Sound: drips, lamp crackle.
import * as K from '/core/kit.js'; import { edgeSet, NP } from '/scenes/lib/c3/nalu.js'; import { POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; import { SPOTS } from '/scenes/lib/cave.js'; const { THREE } = K;
export async function build(E) {
  const S = edgeSet(E, 's87'); const N0 = S.n.root.position.clone();
  return { frames: 66, update(f) { const t = f / 30;
    const a = K.ease(Math.min(1, t / 1.6)); S.n.set(Object.assign({}, POSES.stand, { spine: [0.6 * (1 - a), 0, 0], hipL: [-1.5 * a, 0, 0.05], hipR: [-1.5 * a, 0, -0.05], knL: [1.45 * a, 0, 0], knR: [1.45 * a, 0, 0] }));
    S.n.root.position.set(N0.x + 0.2 * (1 - a), 0, N0.z - 0.3 * (1 - a)); seatAt(S.n, 0.0); if (a < 1) S.n.root.position.y += 0.59 * (1 - a);   // standing: feet on the floor (0.75 floated him 16 cm)
    S.update(f, { k: { open: 0.4, sad: 1 }, n: { open: 0 } }); S.cam([EDGE[0] + 0.5, 0.42, EDGE[2] + 3.2], [EDGE[0] + 0.45, 0.45, EDGE[2]], 34);
  } };
}
