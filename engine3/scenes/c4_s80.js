// c4 s80 — THE LANDING FRAME, level 4 (6,000 m), same camera as s05. The adult lands, pressed down only to one knee; a small puff.
import * as K from '/core/kit.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; import { landing4, landingCam } from '/scenes/lib/c4/landing4.js'; import { UP, blendPose } from '/scenes/lib/c4/hero4.js';
const HIT = 8;
export async function build(E) {
  const W = landing4(E, { level: 3, at: [-0.9, 0, -0.35], yaw: 1.35 }); const KN = Object.assign({}, UP.knee, { shR: [-0.3, 0, 0.3], elR: [-0.2, 0, 0], neck: [0.25, 0, 0], head: [0.15, 0, 0] });
  const pf = D4.puff(E, [[-0.9, 0.05, -0.35], [-0.55, 0.05, -0.05], [-1.15, 0.05, 0.0]], { f0: HIT, spread: 0.6, up: 0.25, n: 1400, col: '#9fb0c8', col2: '#4a5a70', seed: 80, haze: 120 });
  return { frames: 48, update(f) { const t = 30 + f / 30; W.update(t);
    const u = Math.min(1, f / HIT), drop = f < HIT ? 1.8 * (1 - u * u) : 0, a = K.ease(Math.min(1, Math.max(0, (f - HIT - 14) / 16)));
    W.place(f < HIT ? UP.squat : blendPose(KN, Object.assign({}, KN, { neck: [-0.15, 0, 0], head: [-0.1, 0, 0] }), a), drop); W.k.face({ open: 1, lookY: 0.3 * a });
    pf.update(f); landingCam(E.camera, f >= HIT && f < HIT + 4 ? (HIT + 4 - f) * 0.006 : 0, f); } };
}
