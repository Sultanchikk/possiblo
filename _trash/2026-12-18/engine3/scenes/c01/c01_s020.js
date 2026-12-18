// c01_s020 (1.4 s) wide from above, crane: the whole arena frozen, phones raised, eight thousand open mouths, Kirito small in the light.
// Look-down kept under 45 degrees (STYLE.md: standing cards never seen edge-on).
import { stage, ease } from '/scenes/c01/_c01.js';
export const SFX = [[0.0, "crowd_roar_muffled", -6]];
export async function build(E) {
  const S = await stage(E, { set: 'wide', close: false }); S.phase(0); S.hair = 1; S.kir.set({}, true); S.A.setCrowd({ stand: 1, phones: 1, flashRate: 0 });
  return { frames: 42, update(f) { const t = f / 30, e = ease(t / 1.4);
    S.cam([1.5 - 0.6 * e, 6.2 + 2.2 * e, 12.5 + 0.5 * e], [0.1, 0.4, 0], 34); S.focus([0.1, 1.0, 0]); S.update(t);
  } };
}
