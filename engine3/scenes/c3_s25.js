// c3 s25 (2.0 s): his point of view, lying down, wide lens. Fade in from black and a focus pull (post): his eyes open on lamp
// light flickering on the rock ceiling, blurry, then sharp. Sound: dripping water. N7 "You wake up breathing."
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown, WALLX } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's25', { kid: 'lie', nalu: 'sit', cave: { lampR: 15 } }); S.k.root.visible = false; E.scene.updateMatrixWorld(true); const H = S.head(S.k, 0.05);
  return { frames: 60, update(f) {
    S.update(f, { n: { look: [0, -0.4], smile: 0.1 } }); const N = S.head(S.n, 0.1); S.cam([H.x, H.y + 0.05, H.z], [N.x + 0.3, N.y + 0.35, N.z], 62, [H.x + 1, 1.0, H.z]);
  } };
}
