// c01_s028 (1.72 s) Kirito: "I hear you, Nana." Low angle, extreme close on his lips behind the mouthguard; only the lips move inside
// the frozen moment (lip-sync from the line: tools/lips.py -> scenes/data/lips_kirito_01.json).
import { stage, LIPMAP } from '/scenes/c01/_c01.js';
import { loadLips } from '/scenes/lib/anim2d.js';
export const SFX = [[0.0, "whisper_through_mouthguard", -10]];
export async function build(E) {
  const S = await stage(E, {}); S.close(true); S.phase(0); S.hair = 1; S.mguard = true; S.kirC.set({}, true); S.drops.at(0);
  const L = await loadLips('kirito_01');
  return { frames: 52, update(f) { const t = f / 30, sh = L.mouth[Math.min(L.mouth.length - 1, f)] || 'mm';
    S.kirC.set({ faceOver: { mouth: LIPMAP[sh] } }, true); const mo = S.headPt('kirC', 0.46, 0.4);
    S.cam([mo[0] - 0.02, mo[1] - 0.12, 0.62], [mo[0], mo[1] + 0.02, 0], 24); S.focus(mo); S.update(t);
  } };
}
