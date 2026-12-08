// c3 s25 (2.0 s): his point of view, lying down, wide lens. Fade in from black and a focus pull (post): his eyes open on lamp
// light flickering on the rock ceiling, blurry, then sharp. Sound: dripping water. N7 "You wake up breathing."
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown, WALLX } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export async function build(E) {
  const S = caveSet(E, 's25', { kid: 'lie', nalu: 'sit', cave: { lampR: 15 } }); S.k.root.visible = false; E.scene.updateMatrixWorld(true); const H = S.head(S.k, 0.05);
  const { G } = K; const fl = (f) => 0.8 + 0.12 * Math.sin(f * 1.7) + 0.08 * Math.sin(f * 4.3 + 1);
  return { frames: 60, update(f) {
    S.update(f, { n: { look: [0, -0.4], smile: 0.1 } }); const N = S.head(S.n, 0.1);
    G.uNPL.value = Math.max(G.uNPL.value, 8); G.uPL.value[6].set(N.x - 1.0, 5.5, N.z + 0.4); G.uPLc.value[6].set(K.hex('#ffb060').multiplyScalar(4.0 * fl(f))); G.uPLr.value[6] = 15;
    const a = K.ease(Math.min(1, f / 59)); 
    S.cam([N.x - 1.0, 0.22, N.z + 0.25], [N.x - 0.3 + 0.35 * a, 2.4 - 0.5 * a, N.z - 0.05], 62, [N.x, 2.0, N.z]);
  } };
}
