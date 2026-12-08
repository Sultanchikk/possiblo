// c4 s41 — MS, side, 35 mm, static. MONTAGE: the anchor rolls off his back.
import * as K from '/core/kit.js'; import { floorWorld, gait, bob, carry, runner, stepPuffs, ANCHOR_AT } from '/scenes/lib/c4/floor2.js'; import { UP, blendPose } from '/scenes/lib/c4/hero4.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
function pivot(scene, k) { const p = new THREE.Group(); scene.add(p); p.add(k.root); return { p, set(x, z, a, yaw = Math.PI / 2) { p.position.set(x, 0, z); p.rotation.set(0, yaw, 0); p.rotateX(a); } }; }
export async function build(E) {
  const { camera, scene } = E; const W = floorWorld(E); const k = W.k, A = W.A; const pv = pivot(scene, k); const pf = D4.puff(E, [[0.7, 0.05, 0.55]], { n: 900, haze: 100, f0: 13, spread: 0.5, up: 0.25, col: '#8d978f' });
  const LIE = Object.assign({}, UP.stand, { shL: [-2.8, 0, -0.3], shR: [-2.8, 0, 0.3], neck: [-0.4, 0, 0] }); const C0 = new THREE.Vector3(), Q0 = new THREE.Quaternion();
  const end = new THREE.Vector3(0.75, 0.12, 0.7), endQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.2, 0.9, 1.5));
  return { frames: 21, update(f) { const t = 9 + f / 30; W.update(t); k.set(LIE); k.root.position.set(0, 0, 0); k.root.rotation.set(0, 0, 0); k.ground(0); pv.set(0, 0, Math.PI / 2 - 0.08);
    k.face({ open: 0.3, eyes: 0.4 }); carry(A, k); C0.copy(A.root.position); Q0.copy(A.root.quaternion); const u = K.ease(f / 13);
    A.root.position.lerpVectors(C0, end, u); A.root.position.y += Math.sin(u * Math.PI) * 0.12; A.root.quaternion.slerpQuaternions(Q0, endQ, u); pf.update(f);
    camera.fov = FOV(35); camera.position.set(0.6, 0.7, 2.6); camera.lookAt(0.6, 0.15, 0); camera.updateMatrixWorld(); } };
}
