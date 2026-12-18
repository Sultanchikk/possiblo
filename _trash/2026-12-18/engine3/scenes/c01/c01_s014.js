// c01_s014 (1.5 s) Nana: "Listen." From behind Nana's head, out of focus in the foreground; Kirito sharp in the ring beyond.
// Her mouth is never seen (bible: no sharp close face until chunk 13).
import { stage } from '/scenes/c01/_c01.js';
export const SFX = [[0.0, "crowd_through_water", -6]];
export async function build(E) {
  const S = await stage(E, { set: 'corner', close: false, nana: true }); S.phase(0); S.hair = 1; S.kir.set({}, true); S.drops.at(0);
  const a = S.A.anchors.nana, k = S.kir.head();
  S.nana.set({ back: true, turn: 0.35, pose: 'relaxed' });
  return { frames: 45, update(f) { const t = f / 30;
    const nh = [a[0], a[1] + 1.0, a[2]], cam = [nh[0] + 0.05, nh[1] + 0.1, nh[2] + 0.7];
    S.cam([cam[0] + 0.01 * t, cam[1], cam[2]], [k[0] - 0.5, k[1] - 0.3, k[2] + 0.4], 40); S.focus(k);
    S.nana.set({ tilt: 0.03 * Math.sin(t * 2) });
    S.update(t);
  } };
}
