// c01_s015b (0.9 s) HERO, part 2: the red glove slides past his ear and lifts the hair; the camera rides with the glove.
import { stage, ease, speedLines } from '/scenes/c01/_c01.js';
export const SFX = [[0.0, "slowmo_whoosh", -2]];
export async function build(E) {
  const S = await stage(E, {}); S.close(true); S.phase(0.45); S.hair = 1.3; S.kirC.set({}, true);
  const P0 = S.pts();
  return { frames: 27, update(f) { const t = f / 30, u = t / 0.9, e = ease(u), dx = -0.05 - 0.2 * e;
    S.phase(0.45 + 0.55 * e, {}, { dx }); S.hair = 1.3 + 0.7 * Math.sin(Math.min(1, u * 1.4) * Math.PI) ; S.hairT = t * 0.8; S.kirC.set({}, true); S.drops.at(0.06 + t * 0.12);
    const g = [P0.glove[0] + dx + 0.05, P0.glove[1] + 0.01, 0];
    S.cam([g[0] - 0.02, g[1] - 0.06, 0.75], [g[0] - 0.03, g[1], 0], 26); S.focus(g); S.update(t);
  } };
}
