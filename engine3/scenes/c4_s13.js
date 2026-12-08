// c4 s13 — DAY 12. CU, rock level, from in front of his face, 85 mm, static: his chin lifts 2 cm and drops. (drum hit)
import * as K from '/core/kit.js'; import { montage } from '/scenes/lib/c4/montage1.js';
export const build = E => montage(E, { frames: 21, pose: (f, t) => ({ chin: Math.sin(Math.PI * K.ease(f / 16)) * (f < 16 ? 1 : 0), open: 0.5 }),
  cam: u => [[0.55, -0.02, 0.85], [-0.12, 0.02, 0.0], 30] });
