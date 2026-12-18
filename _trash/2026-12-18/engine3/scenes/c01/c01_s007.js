// c01_s007 (2.68 s) "This morning a doctor gave you your eyes back." Below the eye line, a slow push on the shut lids:
// the lids glow pink under the hard top light, a fine pale surgical seam at the rim of the eye.
import { stage, ease } from '/scenes/c01/_c01.js';
import { rgrad } from '/scenes/lib/flat2d.js';
export const SFX = [[0.2, "heartbeat", -4], [1.6, "heartbeat", -6]];
export async function build(E) {
  const S = await stage(E, {}); S.close(true); S.phase(0); S.hair = 1; S.kirC.set({}, true); S.drops.at(0);
  return { frames: 80, update(f) { const t = f / 30, u = t / 2.68, eye = S.headPt('kirC', 0.52, -0.02);
    S.cam([eye[0] - 0.02, eye[1] - 0.07, 0.62 - 0.12 * ease(u)], [eye[0] - 0.01, eye[1] - 0.005, 0], 20); S.focus(eye);
    S.chalk.paint((g, P, m) => { const c = P(eye); g.fillStyle = rgrad(g, c[0], c[1], 0.07 * m, 'rgba(255,110,150,0.32)', 'rgba(255,110,150,0)'); g.fillRect(c[0] - 0.08 * m, c[1] - 0.08 * m, 0.16 * m, 0.16 * m);
      g.strokeStyle = 'rgba(255,240,245,0.7)'; g.lineWidth = 0.0012 * m; g.setLineDash([0.004 * m, 0.003 * m]); g.beginPath(); g.ellipse(c[0] + 0.004 * m, c[1] + 0.006 * m, 0.03 * m, 0.012 * m, 0, 0.2, Math.PI - 0.2); g.stroke(); g.setLineDash([]); });
    S.update(t);
  } };
}
