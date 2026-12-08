// c4 s79 — MS vertical, falls with him, 28 mm, track down. The adult sinks from 3,000 to 6,000 m. COUNTER 3,000 → 6,000 M in post.
import { fall } from '/scenes/lib/c4/fall.js'; import { adultKirito } from '/scenes/lib/c4/hero4.js';
export async function build(E) { const F = fall(E, { from: 2, to: 3, frames: 48, drop: 16, hero: adultKirito }); return { frames: 48, update(f) { F.update(f); F.k && F.k.face && F.k.face({ open: 0.8 }); } }; }
