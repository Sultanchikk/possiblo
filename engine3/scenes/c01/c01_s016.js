// c01_s016 (2.1 s) the frozen dodge, a slow SIDEWAYS TRACK at canvas height (no orbit: STYLE.md). A chalk arc measures the tiny
// angle between Dex's glove line and Kirito's ear: the miss is a few degrees.
import { stage, ease, chalk, popText } from '/scenes/c01/_c01.js';
export const SFX = [[0.0, "low_drone", -6], [0.5, "chalk_scratch", -6]];
export async function build(E) {
  const S = await stage(E, { close: false, chalkC: [0.2, 1.35], chalkW: 1.8, chalkH: 1.0, chalkPPM: 1800 }); S.phase(1.85, {}, { dx: -0.25 }); S.hair = 1.2; S.kir.set({}, true); S.drops.at(0.3);
  const P = S.pts(), sh = P.dHands[-1].e, gl = P.glove, ear = S.headPt('kir', -0.05, 0.05);
  const sho = [sh[0] + 0.18, sh[1] + 0.08];
  return { frames: 63, update(f) { const t = f / 30, u = t / 2.1, e = ease(u);
    S.cam([0.9 - 1.1 * e, 0.42, 2.3], [0.55 - 0.55 * e, 1.15, 0], 36); S.focus([0.15, 1.3, 0]);
    S.chalk.paint((g, Pp, m) => { const p = Math.max(0, Math.min(1, (t - 0.4) / 0.7)), a = Pp(sho), b = Pp([ear[0], ear[1]]), c = Pp([gl[0] - 0.04, gl[1] + 0.03]);
      chalk(g, [a, b], p, 0.004 * m, 3); chalk(g, [a, c], p, 0.004 * m, 4);
      const r = Math.hypot(c[0] - a[0], c[1] - a[1]) * 0.55, a1 = Math.atan2(b[1] - a[1], b[0] - a[0]), a2 = Math.atan2(c[1] - a[1], c[0] - a[0]), q = Math.max(0, Math.min(1, (t - 0.9) / 0.4));
      if (q > 0) { const pts = []; for (let i = 0; i <= 12; i++) { const an = a2 + (a1 - a2) * i / 12; pts.push([a[0] + Math.cos(an) * r, a[1] + Math.sin(an) * r]); } chalk(g, pts, q, 0.0035 * m, 7); }
      const mid = (a1 + a2) / 2; popText(g, 0, 0, '3°', a[0] + Math.cos(mid) * r * 1.35, a[1] + Math.sin(mid) * r * 1.35 - 0.02 * m, 0.05 * m, (t - 1.3) / 0.18); });
    S.update(t);
  } };
}
