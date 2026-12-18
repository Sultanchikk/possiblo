// c01_s026 (0.9 s) Nana behind the ropes, in profile, face soft (bible: never sharp and close before chunk 13); focus on the hearing
// aid and the coin waiting between her thumb and finger; two coins already lie on the steel ring step below her.
import { stage } from '/scenes/c01/_c01.js';
import { act } from '/scenes/lib/moves2d.js';
export const SFX = [[0.0, "crowd_through_water", -8]];
export async function build(E) {
  const S = await stage(E, { set: 'corner', close: false, nana: true, nppm: 1500 }); S.phase(1.85, {}, { dx: -0.25 });
  const a = S.A.anchors.nana, coin = act([[0, 'drop_coin', { release: 99 }]], { turn: 1 }).at(0.8);
  S.nana.set(Object.assign({ face: 'normal, level, dash', hearingAids: true, wristWrap: true }, coin, { turn: 1 }));
  const hd = S.nana.head();
  return { frames: 27, update(f) { const t = f / 30, cam = [a[0] + 0.82, hd[1] + 0.02, a[2] + 0.5];
    S.cam([cam[0], cam[1] - 0.005 * t, cam[2]], [hd[0] + 0.06, hd[1] - 0.12, hd[2]], 34); S.nana.face(E.camera);
    S.focus([hd[0] - 0.02, hd[1], hd[2]]); S.update(t); S.nana.face(E.camera);
  } };
}
