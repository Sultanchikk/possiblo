// c01_s017 (2.84 s) "You react to a sound about four hundredths of a second faster than to a flash of light."
// Close push-in, the top light dimmed to grey so the chalk reads; a camera flash frozen in the crowd. Two chalk lines race inside
// Kirito's head to his hand: EAR (from Dex's breath) and EYE (from the flash). The ear line reaches the hand first: reaction time.
import { stage, ease, chalk, popText, ringPulse, screenText } from '/scenes/c01/_c01.js';
import { glow } from '/scenes/lib/set_kit.js';
export const SFX = [[0.1, "sharp_breath_in_close", -4], [0.25, "flash_pop_muffled", -8], [0.45, "chalk_scratch", -6], [1.4, "chalk_scratch", -8]];
export async function build(E) {
  const S = await stage(E, { chalkPPM: 2200 }); S.close(true); S.phase(0); S.hair = 1; S.kirC.set({}, true); S.drops.at(0); S.dim(0.5);
  glow(E, [-1.6, 3.2, -14], 0.9, { opacity: 1 });
  const P = S.pts(), hand = P.kHands[1] ? P.kHands[1].c : [-0.2, 1.2, 0], TX = screenText(E);
  return { frames: 85, update(f) { const t = f / 30, u = t / 2.84, ear = S.headPt('kirC', -0.05, 0.08), eye = S.headPt('kirC', 0.55, 0), mid = S.headPt('kirC', 0.1, 0.35);
    S.cam([ear[0] + 0.12, ear[1] - 0.22, 1.25 - 0.28 * ease(u)], [ear[0] + 0.1, ear[1] - 0.12, 0], 32); S.focus(ear);
    const pe = Math.max(0, Math.min(1, (t - 0.4) / 0.75)), pv = Math.max(0, Math.min(1, (t - 0.4) / 1.25));
    S.chalk.paint((g, Pp, m) => { ringPulse(g, Pp(ear), 0.05 * m, ((t + 0.1) % 0.7) / 0.7, 'rgba(200,225,255,1)', 0.003 * m);
      chalk(g, [Pp(ear), Pp(mid), Pp(hand)], pe, 0.005 * m, 3, 'rgba(170,215,255,0.95)'); chalk(g, [Pp(eye), Pp([mid[0] + 0.06, mid[1] + 0.02]), Pp([hand[0] + 0.03, hand[1] + 0.02])], pv, 0.005 * m, 4, 'rgba(255,235,160,0.95)');
      popText(g, 0, 0, 'EAR', Pp(ear)[0] - 0.06 * m, Pp(ear)[1] - 0.03 * m, 0.022 * m, (t - 0.3) / 0.18, '#bfe0ff'); popText(g, 0, 0, 'EYE', Pp(eye)[0] + 0.07 * m, Pp(eye)[1] - 0.05 * m, 0.022 * m, (t - 0.3) / 0.18, '#ffe9a8');
      if (pe >= 1) ringPulse(g, Pp(hand), 0.05 * m, Math.min(0.99, (t - 1.15) / 0.35), 'rgba(170,215,255,1)', 0.004 * m); });
    S.update(t); TX.follow(E.camera);
    TX.paint((g, W, H) => { popText(g, W, H, 'EAR  ≈ 0.04 s  FASTER THAN  EYE', W / 2, H * 0.88, H * 0.055, (t - 1.7) / 0.18); });
  } };
}
