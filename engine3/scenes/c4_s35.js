// c4 s35 — MS, low, 35 mm, static. Kirito heaves the anchor onto his shoulders and buckles under it. Rust flakes drift.
import * as K from '/core/kit.js'; import { floorWorld, carry, ANCHOR_AT } from '/scenes/lib/c4/floor2.js'; import { UP, blendPose } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene, addParticles } = E; const W = floorWorld(E); const k = W.k, A = W.A; const X = new THREE.Vector3(ANCHOR_AT[0] - 0.75, 0, ANCHOR_AT[2] + 0.75);
  const A0 = { p: A.root.position.clone(), q: A.root.quaternion.clone() }; const Ap = new THREE.Vector3(), Aq = new THREE.Quaternion();
  const N = 120, F = addParticles(N, { col: '#a2603a', col2: '#4a2a18', soft: 0.2 }), r = K.rnd(35), q = []; for (let i = 0; i < N; i++) q.push([r() - 0.5, r(), r() - 0.5, 0.004 + r() * 0.008, r() * 6.3]);
  const BUCK = { spine: [0.35, 0, 0], neck: [0.3, 0, 0], hipL: [-0.55, 0, -0.12], hipR: [-0.55, 0, 0.12], knL: [0.9, 0, 0], knR: [0.9, 0, 0], anL: [-0.35, 0, 0], anR: [-0.35, 0, 0],
    shL: [-0.9, 0, -1.3], shR: [-0.9, 0, 1.3], elL: [-1.75, 0, 0], elR: [-1.75, 0, 0] };
  const LIFT = Object.assign({}, UP.squat, { shL: [-0.9, 0, -0.1], shR: [-0.9, 0, 0.1], elL: [-0.3, 0, 0], elR: [-0.3, 0, 0] });
  return { frames: 72, update(f) { const t = 3 + f / 30; W.update(t);
    // 0-14 squat and grab, 14-30 heave up (anchor swings onto the shoulders), 30-44 stands, 44-60 buckles, shaking
    const up = K.ease((f - 14) / 16), st = K.ease((f - 30) / 14), bk = K.ease((f - 44) / 12);
    const P = f < 30 ? LIFT : blendPose(blendPose(LIFT, BUCK, st * 0.3 + 0.7), BUCK, bk); k.set(f < 14 ? LIFT : P);
    k.root.position.copy(X); k.root.rotation.y = -0.55; k.ground(0); k.root.rotation.z = 0.02 * Math.sin(t * 29) * bk;
    k.face({ open: 0.2 + 0.5 * up, wide: bk, sad: 0.3 * bk });
    carry(A, k); Ap.copy(A.root.position); Aq.copy(A.root.quaternion); const g = f < 14 ? 0 : up;
    A.root.position.lerpVectors(A0.p, Ap, g); A.root.quaternion.slerpQuaternions(A0.q, Aq, g);
    for (let i = 0; i < N; i++) { const [x, y0, z, s, ph] = q[i], a = (f - 16) / 30 - y0 * 0.5; if (a < 0) { F.alpha[i] = 0; continue; }
      F.pos[i * 3] = A.root.position.x + x * 0.8 + 0.05 * Math.sin(a * 3 + ph); F.pos[i * 3 + 1] = A.root.position.y + 0.3 - a * 0.25; F.pos[i * 3 + 2] = A.root.position.z + z * 0.8; F.size[i] = s; F.alpha[i] = Math.max(0, 0.9 - a * 0.4); }
    F.commit();
    camera.fov = 2 * Math.atan(12 / 35) * 180 / Math.PI; camera.position.set(X.x + 1.5, 0.45, X.z + 2.2); camera.lookAt(X.x - 0.1, 0.75, X.z); camera.updateMatrixWorld(); } };
}
