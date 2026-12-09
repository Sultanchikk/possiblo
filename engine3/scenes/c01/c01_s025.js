// c01_s025 (2.84 s) "And you still haven't looked at your grandmother's face." Knee height, Kirito close in the foreground, facing Dex
// (toward the lens side), his back to his corner; Nana deep out of focus behind the ropes in his corner, a dark shape.
import { stage } from '/scenes/c01/_c01.js';
export const SFX = [[0.0, "low_drone", -8]];
export async function build(E) {
  const S = await stage(E, { set: 'corner', close: false, nana: true, ref: false }); S.phase(1.85, { turn: -0.55 }, { dx: -0.25 }); S.hair = 1; S.kir.set({}, true); S.drops.at(0.3); S.dex.show(false);
  S.nana.set({ turn: 0.15, pose: 'relaxed' });
  return { frames: 85, update(f) { const t = f / 30, cam = [1.25 - 0.05 * t / 2.84, 0.3, -1.9];
    S.cam(cam, [-1.1, 0.8, 1.4], 44); S.kir.face(E.camera); S.focus(S.kir.head());
    S.update(t); S.kir.face(E.camera);
  } };
}
