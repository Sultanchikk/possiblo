// c4 s88 — MS, whip-pan. MONTAGE: he jams himself into a crack in the cliff.
import * as K from '/core/kit.js'; import { abyss, CLIFF_Z, CRACK_X } from '/scenes/lib/c4/abyss4.js'; import { UP, blendPose } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export const SQUEEZE = Object.assign({}, UP.stand, { spine: [0.05, 0, 0], neck: [0, -0.5, 0], head: [0, -0.3, 0], shL: [-0.25, 0, 0.35], shR: [-0.25, 0, -0.35], elL: [-1.9, 0, 0], elR: [-1.9, 0, 0], hipL: [-0.2, 0, -0.05], knL: [0.4, 0, 0] });
export async function build(E) {
  const { camera } = E; const A = abyss(E, { cliff: true }); const k = A.k;
  return { frames: 30, update(f) { const t = 100 + f / 30; A.update(t); const u = K.ease(Math.min(1, f / 16));
    k.set(blendPose(Object.assign({}, UP.stand, { shL: [-1.4, 0, -0.4], shR: [-0.6, 0, 0.6], hipL: [-0.9, 0, 0], knL: [0.9, 0, 0] }), SQUEEZE, u));
    k.root.position.set(CRACK_X + 1.6 * (1 - u), 0.15 * (1 - u), CLIFF_Z + 1.4 - 1.85 * u); k.root.rotation.set(0, Math.PI / 2 * u + 0.4 * (1 - u), 0); k.ground(0); k.face({ open: 1, mouth: 0.4 });
    A.sharkAt([9 + 3 * (1 - u), 2.6, CLIFF_Z + 13], Math.PI * 0.8, t, { jaw: 0.3 });
    const pan = f < 7 ? (7 - f) / 7 : 0; camera.fov = FOV(30); camera.position.set(2.4, 1.3, CLIFF_Z + 4.4); camera.lookAt(CRACK_X + 5 * pan * pan, 1.1, CLIFF_Z - 0.2); camera.updateMatrixWorld(); } };
}
