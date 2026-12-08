// c5 s23 (2.6 s): over Kai's shoulder onto the crowd, high, 35 mm, static. The tribe, small from above, listening; a lamp gutters.
import { kaiShot } from '/scenes/lib/c5/kaicu.js';
export const build = kaiShot(78, { sandStage: 2, sandP: 0.8, lookUp: 0.6, cam(c, t, h) { c.fov = 38; c.position.set(h.x + 0.75, h.y + 0.3, h.z + 1.15); c.lookAt(h.x - 1.2, 0.3, h.z - 6.5); } });
