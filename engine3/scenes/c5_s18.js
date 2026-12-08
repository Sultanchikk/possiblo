// c5 s18 (2.5 s): CU on Kai, one lamp, low, 50 mm, static. He looks up at them, breathing hard. KAI1 "They're here. Twelve ships."
import { kaiShot } from '/scenes/lib/c5/kaicu.js';
export const build = kaiShot(75, { line: 'kai_01', halo: 0.3, cam(c, t, h) { c.fov = 27; c.position.set(h.x - 0.35, h.y - 0.25, h.z - 1.55); c.lookAt(h.x, h.y + 0.17, h.z); } });
