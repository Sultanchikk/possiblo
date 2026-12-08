// c4 s04 — MS vertical, the camera falls with him slightly below, 28 mm, track down. He sinks feet-first, cheeks puffed,
// the rope stone at his waist; light dies from surface blue to the 300 m teal-black. COUNTER 0 → 300 M is added in post.
import { fall } from '/scenes/lib/c4/fall.js';
export const build = E => fall(E, { from: -1, to: 0, frames: 60, stone: true, drop: 14 });
