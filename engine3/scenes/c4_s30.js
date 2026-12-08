// c4 s30 — MS vertical, falls with him, 28 mm, track down. He drops past the dark hull of a wreck (1944). COUNTER 300 → 1,000 M in post.
import * as K from '/core/kit.js'; import { fall } from '/scenes/lib/c4/fall.js'; import { wreck } from '/scenes/lib/c4/wreck.js';
export async function build(E) {
  const F = fall(E, { from: 0, to: 1, frames: 54, drop: 12 });
  const R = wreck(E, { at: [-3.5, -7.5, -7], yaw: 1.35, roll: -1.15, pitch: 0.5 }); E.addHalos(R.glow, { size: 0.6, minPx: 3, col: '#6dffa0', intensity: 0.5 });
  return { frames: 54, update(f) { F.update(f); } };
}
