// c01_s030 (3.16 s) "What if you boxed blindfolded for five years?" TITLE. Crane up from canvas height to a high angle (kept under
// 45 degrees); a ghost black wrap draws across Kirito's shut eyes; the title pops.
import { stage, ease, chalk, popText, screenText } from '/scenes/c01/_c01.js';
export const SFX = [[0.0, "low_drone", -8], [1.0, "whoosh_short", -6], [1.85, "title_hit", -2]];
export async function build(E) {
  const S = await stage(E, { chalkPPM: 1600, chalkC: [0.1, 1.35], chalkW: 1.6, chalkH: 1.1 }); S.close(false); S.phase(1.85, {}, { dx: -0.1 }); S.hair = 1; S.kir.set({}, true); S.drops.at(0.3);
  const TX = screenText(E, { solid: true });
  return { frames: 95, update(f) { const t = f / 30, e = ease(Math.min(1, t / 2.6)), wrap = Math.max(0, Math.min(1, (t - 0.9) / 0.6));
    S.cam([0.15, 0.15 + 2.1 * e, 2.5 - 0.2 * e], [0.12, 1.05 - 0.1 * e, 0], 38); S.focus([0.0, 1.3, 0]);
    S.kir.set({ face: wrap >= 1 ? 'closed, frown, grim, wrap' : 'closed, frown, grim' });
    const a = S.headPt('kir', -0.95, -0.05), b = S.headPt('kir', 1.0, -0.02);
    S.chalk.paint((g, P, m) => { if (wrap <= 0 || wrap >= 1) return; const A = P(a), B = P(b); g.save(); g.globalAlpha = 0.85; chalk(g, [A, B], wrap, 0.03 * m, 5, 'rgba(210,215,235,0.8)'); g.restore(); });
    S.update(t); { const p = E.camera.position; TX.follow(E.camera, 0.85 * Math.hypot(p.x, p.y - 1.3, p.z)); }
    TX.paint((g, W, H) => { const p = (t - 1.85) / 0.2; popText(g, W, H, 'WHAT IF YOU BOXED', W / 2, H * 0.78, H * 0.08, p, '#ffffff', '#0a0814'); popText(g, W, H, 'BLINDFOLDED FOR 5 YEARS?', W / 2, H * 0.89, H * 0.08, p - 0.3, '#ffffff', '#0a0814'); });
  } };
}
