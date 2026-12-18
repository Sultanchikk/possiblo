// c01_s001 (2.1 s) cold open: extreme close-up from below Kirito's chin. The red glove arrives at real speed, the roar cuts to silence
// and everything freezes one inch from his nose; sweat beads hang in the air, three hairs lift off his head; one heartbeat.
import { stage, ease, lerp3 } from '/scenes/c01/_c01.js';
export const SFX = [[0.0, "crowd_roar", -4], [0.45, "hard_cut_silence", 0], [1.15, "heartbeat", -2]];
export async function build(E) {
  const S = await stage(E, { flash: 6 }); S.close(true);
  S.phase(0); const P = S.pts(), gap = [(P.kNose[0] + P.glove[0]) / 2, (P.kNose[1] + P.glove[1]) / 2, 0];
  return { frames: 63, update(f) { const t = f / 30, T0 = 0.45, live = t < T0, u = Math.min(1, t / T0);
    S.phase(0, {}, { dx: 0.32 * (1 - ease(0.5 + 0.5 * u)) * 2 * (live ? 1 : 0) });
    S.hair = live ? 0.25 + 0.75 * u : 1; S.hairT = live ? t : T0; S.kirC.set({}, true);
    S.A.setCrowd({ flashRate: live ? 8 : 0, stand: 0.6 });
    S.drops.at(live ? (t - T0) * 1.0 : 0);
    const hb = t > 1.15 && t < 1.3 ? Math.sin((t - 1.15) / 0.15 * Math.PI) * 0.012 : 0;
    S.cam([gap[0] - 0.04, 1.0 + hb, 1.0 - hb * 2], [gap[0] + 0.02, gap[1] - 0.01, 0], 31);
    S.focus(gap); S.update(t);
  } };
}
