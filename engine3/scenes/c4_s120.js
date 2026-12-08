// c4 s120 — MS vertical, falls with him, 28 mm, track down. COUNTER 6,000 -> 10,935 M (post). Light dies completely.
import { fall } from '/scenes/lib/c4/fall.js'; import { adultKirito } from '/scenes/lib/c4/hero4.js';
export async function build(E) { const F = fall(E, { from: 3, to: 4, frames: 78, drop: 22, hero: adultKirito });
  return { frames: 78, update(f) { F.update(f); F.k.face({ open: 1 }); const u = f / 77; E.G.uSunI.value *= Math.max(0, 1 - u * 1.1); } }; }
