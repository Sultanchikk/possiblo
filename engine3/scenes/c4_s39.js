// c4 s39 — WS, side, 50 mm, static. He falls, gets up, falls.
import * as K from '/core/kit.js'; import { floorWorld, gait, bob, carry, runner, stepPuffs, ANCHOR_AT } from '/scenes/lib/c4/floor2.js'; import { UP, blendPose } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
function pivot(scene, k) { const p = new THREE.Group(); scene.add(p); p.add(k.root); return { p, set(x, z, a, yaw = Math.PI / 2) { p.position.set(x, 0, z); p.rotation.set(0, yaw, 0); p.rotateX(a); } }; }
export async function build(E) {
  const { camera, scene } = E; const W = floorWorld(E); const k = W.k, A = W.A; const pv = pivot(scene, k);
  const hits = [[18, 0.3], [56, 1.1]]; const pf = hits.map(([f, x], i) => D4.puff(E, [[x + 0.9, 0.05, 0], [x + 0.5, 0.05, 0.1], [x + 1.2, 0.05, -0.1]], { n: 1200, haze: 120, f0: f, spread: 0.7, up: 0.3, col: '#8d978f', seed: 60 + i }));
  const LIE = Object.assign({}, UP.stand, { shL: [-2.8, 0, -0.3], shR: [-2.8, 0, 0.3], elL: [-0.2, 0, 0], elR: [-0.2, 0, 0], neck: [-0.4, 0, 0], head: [-0.2, 0, 0] });
  return { frames: 60, update(f) { const t = 7 + f / 30; W.update(t);
    // 0-10 stumbling steps, 10-18 topples, 18-32 lies, 32-44 pushes up (reverse), 44-50 one step, 50-56 topples again
    let a = 0, x = 0, P = gait(f / 30 / 1.2 * 6.28, 'heavy', 0.6);
    if (f < 10) x = f * 0.03; else if (f < 18) { x = 0.3; a = (Math.PI / 2 - 0.08) * K.ease(((f - 10) / 8) ** 1.6); P = blendPose(P, LIE, (f - 10) / 8); }
    else if (f < 32) { x = 0.3; a = Math.PI / 2 - 0.08; P = LIE; } else if (f < 44) { x = 0.3; const u = K.ease((f - 32) / 12); a = (Math.PI / 2 - 0.08) * (1 - u); P = blendPose(LIE, UP.kneel, Math.sin(u * Math.PI) * 0.6); }
    else if (f < 50) { x = 0.3 + (f - 44) * 0.06; P = gait((f - 44) / 30 / 1.2 * 6.28, 'heavy', 0.7); } else { x = 0.66; a = (Math.PI / 2 - 0.08) * K.ease(Math.min(1, (f - 50) / 6) ** 1.6); P = blendPose(P, LIE, (f - 50) / 6); }
    k.set(P); k.root.position.set(0, 0, 0); k.root.rotation.set(0, 0, 0); k.ground(0); pv.set(x - 0.3, 0, a); k.face({ open: a > 1 ? 0.5 : 0.25, wide: a > 1 ? 1 : 0 }); carry(A, k); pf.forEach(p => p.update(f));
    camera.fov = FOV(50); camera.position.set(0.6, 0.6, 4.6); camera.lookAt(0.6, 0.45, 0); camera.updateMatrixWorld(); } };
}
