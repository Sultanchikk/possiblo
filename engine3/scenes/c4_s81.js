// c4 s81 — MS, low, 28 mm, tilt up. He stands in seconds and dusts sand off his shorts.
import * as K from '/core/kit.js'; import { riseWorld } from '/scenes/lib/c4/rise1.js'; import { adultKirito, UP, blendPose } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export const PAT = (t, a) => ({ shL: [0.15, 0, -0.35], shR: [0.15, 0, 0.35], elL: [-0.5 - 0.25 * Math.max(0, Math.sin(t * 16)) * a, 0, 0], elR: [-0.5 - 0.25 * Math.max(0, Math.sin(t * 16 + 1.6)) * a, 0, 0], wrL: [0, 0, -0.4], wrR: [0, 0, 0.4], neck: [0.35, 0, 0], head: [0.2, 0, 0] });
export async function build(E) {
  const { camera } = E; const W = riseWorld(E, { level: 3, hero: adultKirito, keys: [[0, 'knee'], [6, 'knee'], [18, 'stand']], curtain: { n: 1600, f0: 6, f1: 30, seed: 81 } });
  return { frames: 48, update(f) { const t = 40 + f / 30; W.update(f, t); const a = K.ease(Math.min(1, Math.max(0, (f - 20) / 6)));
    if (f > 18) W.k.set(blendPose(UP.stand, Object.assign({}, UP.stand, PAT(t, 1)), a)); W.k.ground(0); W.k.face({ open: 0.9, lookY: -0.4 * a });
    const u = K.ease(f / 47); camera.fov = FOV(28); camera.position.set(1.6, 0.25, 2.2); camera.lookAt(0, 0.35 + 1.05 * u, 0); camera.updateMatrixWorld(); } };
}
