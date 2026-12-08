// c3 s98 (1.4 s): low at the floor, static, shake on the hits. Again. Again. Knuckles bleed. Impact frames in post (hits at f8, f26).
// Sound: thuds 2, 3.
import * as K from '/core/kit.js'; import { edgeSet, NP } from '/scenes/lib/c3/nalu.js'; import { POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; import { SPOTS } from '/scenes/lib/cave.js'; const { THREE } = K;
export async function build(E) {
  const S = edgeSet(E, 's98');
  return { frames: 42, update(f) { const t = f / 30;
    const hit = (f0) => { const u = (f - (f0 - 8)) / 8; return u < 0 || u > 1.4 ? 0 : (u < 1 ? Math.sin(u * Math.PI / 2) : 1 - (u - 1) / 0.4); };
    const a = f < 8 ? 1 - f / 8 : (f < 26 ? hit(26) : 0); S.fist(Math.max(0, Math.min(1, a))); S.blood(f >= 26 ? 0.7 : (f >= 8 ? 0.35 : 0.15)); S.update(f, { k: { open: 0.8, sad: -0.3 } });
    const sh = (f >= 8 && f < 14) || (f >= 26 && f < 32) ? 0.02 * Math.sin(f * 7) : 0; const H = S.HIT; S.cam([H.x - 0.55, 0.1 + sh, H.z + 0.6], [H.x + 0.05, 0.22, H.z], 48, [H.x, 0, H.z]);
  } };
}
