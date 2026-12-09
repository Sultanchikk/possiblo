// c01_s032 (1.76 s) "The boy throwing that glove is the reason you couldn't see." Out of black: Dex alone in the hard beam, frozen, white
// lime dust drifting across him; at the end the dust thickens and his face turns into 13-year-old Dex (bridge to chunk 2).
import { stage, ease, K } from '/scenes/c01/_c01.js';
import { dust } from '/scenes/lib/set_kit.js';
export const SFX = [[0.0, "wind_dust", -6]];
export async function build(E) {
  const S = await stage(E, { close: true, ref: false }); S.phase(1.85, {}, { dx: -0.25 }); S.kir.show(false); S.kirC.show(false); S.close(true); S.kirC.show(false); S.drops.show(false);
  S.dexC.set({ face: 'rage, frown, zigzag' });
  const D = dust(E, [-0.1, 1.2, 0.9, 2.0, -0.3, 0.45], { n: 220, col: '#ffffff', size: [0.004, 0.012], alpha: 0.7, seed: 9 });
  return { frames: 53, update(f) { const t = f / 30, u = t / 1.76, swap = t > 1.45;
    S.dexC.set({ age: swap ? 13 : 18, outfit: swap ? 'street' : 'fight', face: swap ? 'normal, frown, smirk' : 'rage, frown, zigzag', pose: swap ? 'relaxed' : 'cross' });
    const dh = S.headPt('dexC', 0.1, 0); S.cam([dh[0] - 0.08, dh[1] + 0.04, 1.2 - 0.3 * ease(u)], [dh[0] - 0.05, dh[1] - 0.04, 0], 30); S.focus(dh);
    D(t * 4 + 3);
    S.screen.black(t < 0.1); S.screen.flash(Math.max(0, 0.6 - Math.abs(t - 1.45) * 4)); S.update(t);
  } };
}
