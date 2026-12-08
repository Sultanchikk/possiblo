// c4 s05 — THE LANDING FRAME, level 1 (300 m). Camera on the rock at his side, 0.2 m high, wide lens, static.
// Kirito (10) slams face-down on the shelf, arms spread, cheek on the stone; sand puffs out and hangs.
// Light: cold blue key from above-left, teal plankton glow low on the right.
import { shelfWorld } from '/scenes/lib/c4/shelf1.js';
export const LEVEL = 0;
/** the landing frame camera, shared by s05/s31/s53/s80/s123 (opts.level, opts.hero, opts.frames, opts.press) */
export async function build(E, opts = {}) {
  const { camera } = E; const W = shelfWorld(E, Object.assign({ level: LEVEL }, opts)); const HEAD = W.HEAD;
  const N = opts.frames ?? 72;
  return { frames: N, update(f) {
    W.update(f + (opts.f0 || 0), opts.pose ? opts.pose(f) : {});
    const sh = W.shake(f + (opts.f0 || 0)) * (opts.shake ?? 1);
    const C = opts.cam || [1.05, -0.06, 0.95], T = opts.look || [-0.7, 0.02, -0.1];
    camera.fov = 42; camera.position.set(HEAD.x + C[0] + Math.sin(f * 7.1) * sh, Math.max(0.09, HEAD.y + C[1]) + Math.cos(f * 5.3) * sh, HEAD.z + C[2]); camera.lookAt(HEAD.x + T[0], HEAD.y + T[1], HEAD.z + T[2]);
    camera.updateMatrixWorld();
  } };
}
