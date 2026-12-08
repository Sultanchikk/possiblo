// c4 s07 — MWS, low side, 35 mm, static. Base plate for the CHALK shot (post/c4_chalk.py draws arrows closing on his body
// from every side and "30 TONS"). He tries to push up and can't: tiny strain, nothing moves.
import * as K from '/core/kit.js'; import { shelfWorld } from '/scenes/lib/c4/shelf1.js'; import { pushOver } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
export async function build(E) {
  const { camera } = E; const W = shelfWorld(E, { level: 0, puff: 0 }); const k = W.k; const A = new THREE.Vector3(), B = new THREE.Vector3();
  W.update(60, { press: 0.6 }); k.root.updateMatrixWorld(true); k.J.head.getWorldPosition(A); k.J.hips.getWorldPosition(B);
  const mid = A.clone().lerp(B, 0.45), ax = B.clone().sub(A).setY(0).normalize(), side = new THREE.Vector3(-ax.z, 0, ax.x);
  if (side.dot(new THREE.Vector3(1, 0, 1)) < 0) side.negate();
  return { frames: 144, update(f) { const t = 2 + f / 30;
    const strain = Math.max(0, Math.sin((f - 20) / 124 * Math.PI)) * (0.5 + 0.5 * Math.sin(t * 2.2)) * 0.25;   // tries, fails
    W.update(60, { press: 0.6 + 0.3 * strain, lift: strain * 0.15, over: pushOver(strain * 0.15, { shake: strain * 0.2, t }), t });
    k.face({ open: 0.2 + strain });
    camera.fov = 2 * Math.atan(12 / 35) * 180 / Math.PI; camera.position.copy(mid).addScaledVector(side, 2.3); camera.position.y = 0.28;
    camera.lookAt(mid.x, 0.18, mid.z); camera.updateMatrixWorld(); } };
}
