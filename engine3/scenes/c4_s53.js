// c4 s53 — THE LANDING FRAME, level 3 (3,000 m): same camera and pose as s05, the teen. He lands flat; less sand flies (he is heavier, steadier).
import { build as landing } from '/scenes/c4_s05.js'; import { teenKirito } from '/scenes/lib/c4/hero4.js';
export const build = E => landing(E, { level: 2, frames: 48, hero: teenKirito, puff: 0.55, shake: 0.7 });
