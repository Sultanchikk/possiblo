// c5 s22 (2.6 s): ECU on Kai's eyes, 85 mm, slow push-in. KAI3 "This time they didn't come for one or two of us. They came for everybody."
import { kaiShot } from '/scenes/lib/c5/kaicu.js';
export const build = kaiShot(78, { line: 'kai_03', halo: 0.2, sandStage: 2, sandP: 0.8, cam(c, t, h, T) { const p = 1 - 0.15 * (t / T); c.fov = 16;
  c.position.set(h.x - 0.1, h.y + 0.1, h.z - 1.35 * p); c.lookAt(h.x, h.y + 0.09, h.z); } });
