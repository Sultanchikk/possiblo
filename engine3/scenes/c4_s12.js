// c4 s12 — DAY 3. CU, rock level, 85 mm, static: he pushes with everything; nothing moves. (drum hit)
import { montage } from '/scenes/lib/c4/montage1.js';
export const build = E => montage(E, { frames: 21, pose: (f, t) => ({ press: 1, shake: 1.2, open: 0.3 }),
  cam: u => [[0.45, -0.03, 1.0], [-0.02, -0.03, 0], 26] });
