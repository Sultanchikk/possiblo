// c4 s52 — MS vertical, falls with him, 28 mm, track down. Year four: the teen sinks from 1,000 to 3,000 m. COUNTER 1,000 → 3,000 M in post.
import * as K from '/core/kit.js'; import { fall } from '/scenes/lib/c4/fall.js'; import { teenKirito } from '/scenes/lib/c4/hero4.js'; import { jelly } from '/scenes/lib/c4/fauna.js';
export async function build(E) {
  const F = fall(E, { from: 1, to: 2, frames: 66, drop: 16, hero: teenKirito });
  // two deep jellies drift past on the way down (the first living lights of level 3)
  const J = [jelly(E.scene, { r: 0.22, col: '#b08cff', core: '#f2e9ff', seed: 5 }), jelly(E.scene, { r: 0.16, col: '#8ff5e6', seed: 8 })];
  J[0].g.position.set(-1.3, -11, -1.8); J[1].g.position.set(1.6, -14.5, -2.6); E.addHalos(J.map(j => j.g.position), { size: 0.6, minPx: 3, col: '#c7a8ff', intensity: 0.6 });
  return { frames: 66, update(f) { F.update(f); J.forEach((j, i) => j.update(f / 30 + i)); } };
}
