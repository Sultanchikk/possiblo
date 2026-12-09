// c01_s031 (1.4 s) snap back to real speed for 0.3 s (the punch is never shown landing), a camera flash to white, then black.
import { stage, ease, shake } from '/scenes/c01/_c01.js';
export const SFX = [[0.0, "crowd_roar_cut", -2], [0.3, "flash_pop", 0]];
export async function build(E) {
  const S = await stage(E, { close: false, flash: 12 }); S.phase(1.85, {}, { dx: -0.25 }); S.hair = 1;
  return { frames: 42, update(f) { const t = f / 30, u = Math.min(1, t / 0.3);
    S.phase(1.85 + 0.15 * u, {}, { dx: -0.25 - 0.08 * u }); S.drops.at(0.3 + t * 2);
    S.cam([0.15, 0.6, 2.4 - 0.6 * ease(u)], [0.15, 1.2, 0], 36 - 8 * u, shake(t, 0.05, 0.3, 0.03)); S.focus([0.15, 1.3, 0]);
    S.screen.flash(t >= 0.3 && t < 0.37 ? 1 : 0); S.screen.black(t >= 0.37); S.update(t);
  } };
}
