// c01_s009 (1.5 s) "You shut them anyway." Extreme close, static, level: the lids stay shut; one sweat drop frozen on the lashes.
import { stage } from '/scenes/c01/_c01.js';
export const SFX = [[0.5, "heartbeat", -4]];
export async function build(E) {
  const S = await stage(E, {}); S.close(true); S.phase(0); S.hair = 1; S.kirC.set({}, true); S.drops.at(0);
  return { frames: 45, update(f) { const t = f / 30, eye = S.headPt('kirC', 0.55, 0.02);
    const d = S.drops.list[0]; d.c.position.set(eye[0] + 0.012, eye[1] - 0.012, 0.06); d.c.scale.setScalar(2.2);
    S.kirC.set({ face: t < 0.12 ? 'closed, frown, grim' : 'closed, level, grim' });
    S.cam([eye[0] + 0.01, eye[1] - 0.01, 0.42], [eye[0] + 0.01, eye[1] - 0.01, 0], 18); S.focus([eye[0] + 0.012, eye[1] - 0.012, 0.06]);
    S.update(t); d.c.position.set(eye[0] + 0.012, eye[1] - 0.012, 0.06);
  } };
}
