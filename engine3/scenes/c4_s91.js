// c4 s91 — MWS, static. The sandal sinks past camera; he pats his singed brow line, eyebrows half gone.
import * as K from '/core/kit.js'; import { abyss, CLIFF_Z, CRACK_X } from '/scenes/lib/c4/abyss4.js'; import { SQUEEZE } from '/scenes/c4_s88.js'; import { sandal } from '/scenes/c4_s90.js'; import { blendPose } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera, scene } = E; const A = abyss(E, { cliff: true, shark: false }); const k = A.k; const S = sandal(); scene.add(S); S.scale.setScalar(1.3);
  return { frames: 60, update(f) { const t = 110 + f / 30; A.update(t); const p = K.ease(Math.min(1, Math.max(0, (f - 18) / 10)));
    const pat = Object.assign({}, SQUEEZE, { shR: [-2.3, 0.2, 0.25], elR: [-2.0 + 0.25 * Math.sin(t * 14), 0, 0], neck: [0.1, -0.3, 0] });
    k.set(blendPose(SQUEEZE, pat, p)); k.root.position.set(CRACK_X + 0.05, 0, CLIFF_Z - 0.3); k.root.rotation.set(0, Math.PI / 2 - 0.35 * p, 0); k.ground(0); k.face({ open: 0.85, singe: 1, lookY: 0.6 * p });
    const a = f / 60; S.position.set(CRACK_X + 0.9 - a * 0.3, 2.3 - a * 2.6, CLIFF_Z + 1.4); S.rotation.set(1.2 + a * 2, a, 0.4);
    camera.fov = FOV(35); camera.position.set(CRACK_X + 0.9, 1.35, CLIFF_Z + 2.6); camera.lookAt(CRACK_X, 1.2, CLIFF_Z - 0.3); camera.updateMatrixWorld(); } };
}
