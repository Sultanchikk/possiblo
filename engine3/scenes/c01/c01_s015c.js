// c01_s015c (0.6 s) HERO, part 3: knee height, medium. Kirito's own right hand is already coming up toward Dex's jaw;
// freeze one frame before it lands (the last 0.13 s hold).
import { stage, ease } from '/scenes/c01/_c01.js';
export const SFX = [[0.0, "total_silence", 0]];
export async function build(E) {
  const S = await stage(E, { close: false }); S.phase(1, {}, { dx: -0.25 }); S.hair = 1.2; S.kir.set({}, true);
  return { frames: 18, update(f) { const t = Math.min(f / 30, 0.47), u = t / 0.47, k = 1 + 0.85 * ease(u);
    S.phase(k, {}, { dx: -0.25 }); S.drops.at(0.2 + t * 0.15);
    S.cam([0.05, 0.3, 2.35], [0.12, 1.12, 0], 38); S.focus([0.1, 1.3, 0]); S.update(f / 30);
  } };
}
