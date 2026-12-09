// c01_s015a (0.9 s) HERO, part 1: near-frozen ultra slow motion. The frame unfreezes: Kirito's head finishes its tilt,
// the sweat beads start to drift, the glove creeps on. Close, static, from below Kirito's eye line.
import { stage, ease } from '/scenes/c01/_c01.js';
export const SFX = [[0.0, "slowmo_whoosh", -4]];
export async function build(E) {
  const S = await stage(E, {}); S.close(true); S.phase(0); S.hair = 1; S.kirC.set({}, true);
  const P = S.pts(), gap = [(P.kNose[0] + P.glove[0]) / 2, P.kNose[1], 0];
  return { frames: 27, update(f) { const t = f / 30, u = t / 0.9, k = 0.45 * u * u;   // anticipation: barely moving, then gathering
    S.phase(k, {}, { dx: -0.05 * u * u }); S.hair = 1 + 0.3 * u; S.hairT = t * 0.15; S.kirC.set({}, true); S.drops.at(t * 0.06);
    S.cam([gap[0] - 0.08, gap[1] - 0.2, 1.15], [gap[0] - 0.05, gap[1] - 0.03, 0], 30); S.focus(gap); S.update(t);
  } };
}
