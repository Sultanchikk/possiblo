// c4 s109 — CU, fist on the nose, 35 mm, impact + shake. The punch; a white ring of water explodes outward (inverted frames + flash in post).
import * as K from '/core/kit.js'; import { abyss } from '/scenes/lib/c4/abyss4.js'; import { STANCE, PUNCH, HERO_YAW, SHARK_YAW, nose } from '/scenes/lib/c4/duel4.js'; import { blendPose } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export const HIT = 10;   // contact frame
export async function build(E) {
  const { camera } = E; const A = abyss(E, {}); const k = A.k; const WR = new THREE.Vector3(), EL = new THREE.Vector3(), FI = new THREE.Vector3();
  const N = 420, R = E.addParticles(N, { col: '#ffffff', col2: '#cfe8ff', soft: 0.5, additive: true }); const rr = K.rnd(3), ang = []; for (let i = 0; i < N; i++) ang.push([rr() * Math.PI * 2, 0.7 + rr() * 0.6, rr()]);
  const fl = E.addHalos([[0, 0, 0]], { size: 2.5, minPx: 30, col: '#ffffff', intensity: 0 });
  return { frames: 36, update(f) { const t = 209 + f / 30; A.update(t);
    const pu = K.ease(Math.min(1, f / HIT)); k.set(blendPose(STANCE, PUNCH, pu)); k.root.position.set(-0.25, 0, 0); k.root.rotation.set(0, HERO_YAW + 0.45, 0); k.ground(0); k.curl('L', 0.9); k.curl('R', 1); k.face({ open: 1, lookX: 0.1 });
    k.root.updateMatrixWorld(true); k.J.wrR.getWorldPosition(WR); k.J.elR.getWorldPosition(EL); FI.copy(WR).addScaledVector(WR.clone().sub(EL).normalize(), 0.09);
    // shark: coming in until contact, then the nose is shoved back and up
    const after = Math.max(0, f - HIT), push = 0.12 * after + 0.02 * after * after;
    const tgt = WR.clone(); if (f < HIT) { tgt.copy(FI); tgt.z -= (HIT - f) * 0.05; } else { k.root.updateMatrixWorld(true); }
    const sx = f < HIT ? FI.x : FI.x, sz = f < HIT ? FI.z - 0.05 - (HIT - f) * 0.12 : FI.z - 0.05 - push;
    nose(A, [sx + 0.1, FI.y - 0.02 + 0.03 * after, sz], SHARK_YAW + 0.03 * after, t * 1.6, { amp: 0.2, jaw: Math.max(0.1, 0.7 - after * 0.1), pitch: 0.02 * after });
    // ring of water: expands from the contact point in the plane facing the camera
    for (let i = 0; i < N; i++) { const [a, sp, j] = ang[i]; const rad = after > 0 ? (0.15 + after * 0.22 * sp) : 0; const o = after > 0 ? 1 : 0;
      R.pos[i * 3] = FI.x + Math.cos(a) * rad; R.pos[i * 3 + 1] = FI.y + Math.sin(a) * rad; R.pos[i * 3 + 2] = FI.z - 0.05 + (j - 0.5) * 0.1 * after; R.size[i] = 0.03 + 0.03 * j; R.alpha[i] = o * Math.max(0, 1 - after / 22) * (0.6 + 0.4 * j); } R.commit();
    fl.position.copy(FI); fl.material.uniforms.uI.value = f === HIT ? 3 : f === HIT + 1 ? 1.5 : Math.max(0, 0.8 - (f - HIT - 2) * 0.12) * (f > HIT ? 1 : 0);
    const sh = f >= HIT && f < HIT + 10 ? 0.06 * (1 - (f - HIT) / 10) : 0;
    camera.fov = FOV(35); camera.position.set(FI.x - 1.7 + sh * Math.sin(f * 7), FI.y + 0.25 + sh * Math.cos(f * 9), FI.z + 0.85); camera.lookAt(FI.x + 0.15, FI.y, FI.z - 0.15); camera.updateMatrixWorld(); } };
}
