// c01_s019 (1.5 s) "It took three hairs with it." Extreme close, tilt down with three single hairs drifting from his ear past the
// red glove's laces, glinting as they fall (slow motion).
import { stage, ease, fxCard } from '/scenes/c01/_c01.js';
export const SFX = [[0.0, "soft_whoosh_tail", -6]];
export async function build(E) {
  const S = await stage(E, {}); S.close(true); S.phase(1, {}, { dx: -0.25 }); S.hair = 1.4; S.hairT = 0.3; S.kirC.set({}, true); S.drops.at(0.25);
  const ear = S.headPt('kirC', 0.05, -0.55), gl = S.pts().glove;
  const hairs = [0, 1, 2].map(i => fxCard(E, ear, 0.06, 0.06, 2600));
  return { frames: 45, update(f) { const t = f / 30, u = t / 1.5;
    const look = [ear[0] + 0.02, ear[1] - 0.22 * ease(u) - 0.02, 0];
    S.cam([look[0] - 0.02, look[1] - 0.04, 0.62], look, 22); S.focus(look);
    hairs.forEach((c, i) => { const p = [ear[0] + 0.01 + i * 0.02 + 0.02 * Math.sin(t * 2 + i), ear[1] - (0.05 + i * 0.03) - 0.17 * t, 0.06 + i * 0.01]; c.at(p); c.face(E.camera);
      c.paint((g, W, H) => { g.save(); g.translate(W / 2, H / 2); g.rotate(t * (1.2 + i * 0.5) + i); g.strokeStyle = 'rgba(235,240,255,0.95)'; g.lineWidth = W * 0.012; g.lineCap = 'round'; g.beginPath(); g.moveTo(-W * 0.3, 0); g.quadraticCurveTo(0, -H * 0.12, W * 0.3, H * 0.03); g.stroke();
        const gl2 = (Math.sin(t * 9 + i * 2) + 1) / 2; g.fillStyle = `rgba(255,255,255,${gl2})`; g.beginPath(); g.arc(W * 0.1, -H * 0.05, W * 0.03, 0, 7); g.fill(); g.restore(); }); });
    S.update(t);
  } };
}
