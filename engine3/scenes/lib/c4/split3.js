// Chunk 4 split screen s54-s57 (213 frames): two 960x1080 halves rendered separately and composited by post/c4_split.py.
// Left: baby Pipi on the sleeping mat in the cave. Right: the teen Kirito on the 3,000 m floor. Identical framing: rock level,
// head toward the lens from the right, camera offset scaled by body size. Global frame G: s54 0-71, s55 72-110, s56 111-155, s57 156-212.
import * as K from '/core/kit.js'; const { THREE } = K;
export const CUT = { s54: 0, s55: 72, s56: 111, s57: 156, end: 213 };
/** the shared framing: head point H, body size s (1 = teen) */
export function frame(camera, H, s, { push = 0, fov = 34 } = {}) {
  const d = 1 - 0.35 * push; camera.fov = fov; camera.position.set(H.x + 1.25 * s * d, H.y + 0.06 * s, H.z + 1.0 * s * d); camera.lookAt(H.x - 0.45 * s, H.y - 0.02 * s, H.z - 0.05 * s); camera.updateMatrixWorld();
}
/** head-lift attempts for both: u 0..1 over the s54/s55 window. Two tries; the second holds longer. */
export function liftCurve(G) { const a = (x, c, w) => Math.max(0, 1 - Math.abs(x - c) / w); return Math.min(1, K.ease(a(G, 26, 18)) * 0.7 + K.ease(a(G, 82, 30)) * 1.0); }
/** the second-half framing (s56-s57): base = feet point, s = subject size (1 = kneeling teen), push 0..1 */
export function frame2(camera, B, s, { push = 0, fov = 34 } = {}) {
  const d = 1 - 0.4 * push; camera.fov = fov; camera.position.set(B.x + 1.9 * s * d, B.y + 0.32 * s, B.z + 1.5 * s * d); camera.lookAt(B.x - 0.05 * s, B.y + (0.5 + 0.22 * push) * s, B.z); camera.updateMatrixWorld();
}
