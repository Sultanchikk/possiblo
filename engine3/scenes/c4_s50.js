// c4 s50 — MS two-shot, 35 mm, static. Kai holds the baby out; Kirito takes him like a bomb, arms stiff.
import * as K from '/core/kit.js'; import { nursery, hold, MP, MOM } from '/scenes/lib/c4/nursery3.js'; import { blendPose, UP } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export const KAI2 = new THREE.Vector3(MOM.x + 0.42, 0, MOM.z + 0.6), KIR2 = new THREE.Vector3(MOM.x - 0.4, 0, MOM.z + 0.6);
export async function build(E) {
  const { camera } = E; const W = nursery(E); const { mom, kai, k, B } = W; E.GLOW.thresh = 0.86; E.GLOW.amount = 0.6;
  const hes = Object.assign({}, UP.stand, { shL: [-0.5, 0, 0.1], shR: [-0.5, 0, -0.1], elL: [-0.6, 0, 0], elR: [-0.6, 0, 0], spine: [-0.1, 0, 0] });
  return { frames: 60, update(f) { const t = 45 + f / 30; W.update(t, camera);
    mom.set(Object.assign({}, MP.kneelCradle, { shL: [0.1, 0, 0.1], shR: [0.1, 0, -0.1], elL: [-0.5, 0, 0], elR: [-0.5, 0, 0] })); mom.root.position.set(MOM.x, 0, MOM.z - 0.2); mom.root.rotation.y = 0; mom.ground(); mom.face({ smile: 0.8, look: [-0.2, -0.3] });
    const a = K.ease(Math.min(1, f / 22)), g = f >= 28 ? 1 : 0, b = K.ease(Math.min(1, Math.max(0, (f - 24) / 8)));
    kai.set(blendPose(blendPose(Object.assign({}, MP.standOffer, { shL: [-0.5, 0, -0.08], shR: [-0.5, 0, 0.08], elL: [-1.4, 0.3, 0], elR: [-1.4, -0.3, 0] }), MP.standOffer, a), Object.assign({}, MP.standOffer, { shL: [0.0, 0, 0.1], shR: [0.0, 0, -0.1], elL: [-0.4, 0, 0], elR: [-0.4, 0, 0] }), g * K.ease(Math.min(1, (f - 28) / 14))));
    kai.root.position.copy(KAI2); kai.root.rotation.y = -Math.PI / 2; kai.ground(); kai.face({ smile: 0.9, look: [-0.3, -0.2] });
    const sh = g ? 0.012 * Math.sin(t * 41) : 0;
    k.set(Object.assign(blendPose(hes, MP.bomb, b), g ? { shL: [-1.2 + sh, 0, -0.12], shR: [-1.2 - sh, 0, 0.12] } : {})); k.root.position.copy(KIR2); k.root.rotation.y = Math.PI / 2; k.ground(0);
    k.face({ open: 0.15 + 0.35 * b, wide: 0.5 + 0.5 * b, lookX: 0, lookY: -0.6 });
    if (g) hold(B, k, { head: 'R', faceUp: 0.9, out: 0.02, up: 0.0 }); else hold(B, kai, { head: 'L', out: 0.03 });
    B.b.face({ open: 0.2, smile: 0.5, look: [0, 0.5] });
    camera.fov = FOV(28); camera.position.set(MOM.x + 0.75, 1.05, MOM.z + 2.1); camera.lookAt(MOM.x - 0.05, 0.85, MOM.z + 0.45); camera.updateMatrixWorld(); } };
}
