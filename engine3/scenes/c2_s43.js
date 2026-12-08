// c2 s43 (104.4-106.2 s, 54 f): the hallway wall, wide: two long shadows slide across it from the front door. Static.
// The men come in through the front door; only their shadows are seen: real silhouettes of the walking 3D bodies (lib/c2/shadow.js),
// cast by the headlight spill. Cheat: the light sits steeper than a real headlight could (a grazing light smears the shapes) and the
// walkers themselves are not drawn.
import * as K from '/core/kit.js'; import { silent, twoMen } from '/scenes/lib/c2/night.js'; import { camMove, walk } from '/scenes/lib/c2/brshots.js';
import { castShadow } from '/scenes/lib/c2/shadow.js'; const { THREE } = K;
const LIGHT = [-2.5, 0.45, 2.2], WALL_Z = -3.425;
export async function build(E) {
  const { camera, G } = E; const S = silent(E); S.H.front.rotation.y = 1.2; S.patch.visible = false; S.shadows.forEach(d => d.visible = false);
  const pl = G.uNPL.value; G.uPL.value[pl].set(-3.0, 1.0, -2.9); G.uPLc.value[pl].set(0.9, 0.86, 0.72); G.uPLr.value[pl] = 3.2; G.uNPL.value = pl + 1;   // headlight spill
  const men = twoMen(E); men.forEach(m => castShadow(m.root, { light: LIGHT, n: [0, 0, 1], d: WALL_Z, col: '#2a2232', hideCaster: true }));   // the walkers themselves stay off screen
  return { frames: 54, update(f) { const t = f / 30; G.uTime.value = t; S.H.update(t); S.lt.scr.update(t);
    camMove(camera, [[1.0, 1.05, -2.25], [-1.2, 1.2, -3.5]], [[1.0, 1.05, -2.25], [-1.2, 1.2, -3.5]], 0, 72);
    men.forEach((m, i) => { const x = -3.3 + Math.max(0, t - i * 0.55) * 1.75; m.set(walk(x * 4.2, 1)); m.root.position.set(x, 0, -2.6 - i * 0.15); m.root.rotation.y = Math.PI / 2; }); } };
}
