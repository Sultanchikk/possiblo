// c4 s31 — THE LANDING FRAME, level 2 (1,000 m): same camera and pose as s05. Flat on the floor again, sand puffs.
import { build as landing } from '/scenes/c4_s05.js';
export const build = E => landing(E, { level: 1, frames: 72 });
