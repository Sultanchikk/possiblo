// c4 s14 — DAY 25. MS, side, 50 mm, static: thin arms shake under him and give; face back into the sand, puff. (drum hit)
import * as K from '/core/kit.js'; import { montage } from '/scenes/lib/c4/montage1.js';
export const build = E => montage(E, { frames: 24, puffAt: 13, pose: (f, t) => ({ lift: f < 12 ? 0.55 + 0.05 * Math.sin(f) : Math.max(0, 0.55 * (1 - (f - 12) / 2)), shake: 2.2, open: 0.35 }),
  cam: u => [[-0.4, 0.05, 1.7], [-0.45, 0.05, 0.0], 40] });
