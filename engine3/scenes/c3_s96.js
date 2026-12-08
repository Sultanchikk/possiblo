// c3 s96 (1.0 s): low at the floor, wide lens, static, shake on the hit. Big moment: his fist hits the stone. Impact frames in post (hit at f12).
// Sound: heartbeat before, thud 1.
import * as K from '/core/kit.js'; import { edgeSet, NP } from '/scenes/lib/c3/nalu.js'; import { POSES, KIDP, EDGE, seatAt } from '/scenes/lib/c3/cavekit.js'; import { SPOTS } from '/scenes/lib/cave.js'; const { THREE } = K;
export async function build(E) {
  const S = edgeSet(E, 's96');
  return { frames: 30, update(f) { const t = f / 30;
    const a = f < 12 ? K.ease(Math.min(1, f / 9)) * (f < 9 ? 1 : 1 - (f - 9) / 3) : 0; S.fist(a); S.update(f, { k: { open: 0.8, sad: -0.2 } });
    const sh = f >= 12 && f < 20 ? 0.02 * Math.sin(f * 7) * (20 - f) / 8 : 0; const H = S.HIT; S.cam([H.x - 0.25, 0.1 + sh, H.z + 1.15], [H.x + 0.15, 0.42, H.z], 56, [H.x, 0, H.z]);
  } };
}
