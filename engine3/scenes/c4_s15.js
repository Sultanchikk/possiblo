// c4 s15 — DAY 40. MS, low front, 35 mm, slow push-in: one elbow under him; he holds it, trembling.
import * as K from '/core/kit.js'; import { montage } from '/scenes/lib/c4/montage1.js';
export const build = E => montage(E, { frames: 90, pose: (f, t) => ({ elbow: K.ease(f / 14), shake: 1.0, open: 0.55 }),
  cam: u => [[1.25 - 0.25 * K.ease(u), 0.0, 0.75 - 0.15 * K.ease(u)], [-0.6, 0.02, -0.1], 46] });
