// c01_s010 (1.4 s) extreme close-up on Dex's nose, level: one nostril flares, a sharp breath in, very close; the crowd gone.
import { stage, ease, chalk } from '/scenes/c01/_c01.js';
export const SFX = [[0.35, "sharp_breath_in_close", 0]];
export async function build(E) {
  const S = await stage(E, {}); S.close(true); S.phase(0); S.hair = 1; S.drops.at(0); S.dexC.set({}, true);
  return { frames: 42, update(f) { const t = f / 30, k = t < 0.35 ? 0 : t < 0.6 ? ease((t - 0.35) / 0.25) : 1 - 0.3 * ease(Math.min(1, (t - 0.9) / 0.4));
    S.nostril = 0.05 + k; S.dexC.set({}, true); const n = S.headPt('dexC', 0.9, 0.12);
    S.cam([n[0] - 0.06, n[1] + 0.005, 0.5], [n[0] + 0.02, n[1] + 0.02, 0], 26); S.focus(n);
    S.chalk.paint((g, P, m) => { if (t < 0.33 || t > 0.8) return; const c = P(n), p = (t - 0.33) / 0.4; for (let i = 0; i < 3; i++) { const y = c[1] + (i - 1) * 0.012 * m, x0 = c[0] - (0.09 - 0.07 * p) * m * (1 + i * 0.2);
      g.globalAlpha = 1 - p; chalk(g, [[x0, y], [x0 + 0.03 * m, y]], 1, 0.0018 * m, 5 + i, 'rgba(255,255,255,0.7)'); } g.globalAlpha = 1; });
    S.A.setCrowd({ phones: 0.15 }); S.update(t);
  } };
}
