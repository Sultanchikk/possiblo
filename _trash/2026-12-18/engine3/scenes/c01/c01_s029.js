// c01_s029 (1.64 s) "She can't hear you say it." From behind Nana's ear, the hearing aid sharp; a small whisper ring travels from the
// ring toward her and fades out before it reaches her.
import { stage, ease, ringPulse, fxCard } from '/scenes/c01/_c01.js';
export const SFX = [[0.0, "hearing_aid_hiss", -10]];
export async function build(E) {
  const S = await stage(E, { set: 'corner', close: false, nana: true, nppm: 1800 }); S.phase(1.85, {}, { dx: -0.25 });
  S.nana.set({ back: true, turn: 0.35, hearingAids: true });
  const hd = S.nana.head(), k = S.kir.head(), fx = fxCard(E, hd, 0.8, 0.8, 900);
  return { frames: 49, update(f) { const t = f / 30, u = t / 1.64;
    const cam = [hd[0] - 0.22, hd[1] + 0.08, hd[2] + 0.62]; S.cam([cam[0] + 0.01 * u, cam[1], cam[2]], [k[0], k[1] - 0.3, k[2]], 32); S.nana.face(E.camera);
    S.focus([hd[0] - 0.08, hd[1], hd[2]]);
    const q = Math.min(1, u * 1.3), p = [k[0] + (hd[0] - k[0]) * (0.35 + 0.4 * q), k[1] + (hd[1] - k[1]) * (0.35 + 0.4 * q), k[2] + (hd[2] - k[2]) * (0.35 + 0.4 * q)];
    fx.at(p); fx.face(E.camera); fx.paint((g, W, H) => ringPulse(g, [W / 2, H / 2], W * 0.4, Math.min(0.99, 0.15 + q * 0.85), 'rgba(200,225,255,1)', W * 0.012));
    S.update(t); S.nana.face(E.camera);
  } };
}
