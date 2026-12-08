// c4 s112 — CU, the shark's snout drifting (stunned, rolled over a little), 85 mm, slow push-in. CHALK dots + "HUNDREDS" in post.
import * as K from '/core/kit.js'; import { abyss } from '/scenes/lib/c4/abyss4.js'; import { nose, onShark } from '/scenes/lib/c4/duel4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const A = abyss(E, { hero: null }); E.G.uFogEnd.value = 40; const Y = -Math.PI / 2 + 0.6, d = new THREE.Vector3(Math.cos(Y), 0, -Math.sin(Y)), sd = new THREE.Vector3(-d.z, 0, d.x);
  return { frames: 108, update(f) { const t = 220 + f / 30, u = f / 107; A.update(t);
    nose(A, [0.3 * u, 3.0 + 0.1 * u, -6], Y, t * 0.1, { amp: 0.03, jaw: 0.0, roll: -0.25, pitch: 0.04 });
    const N = onShark(A, 0.475, 0, 0), C = N.clone().addScaledVector(d, -1.1).add(new THREE.Vector3(0, 0.35, 0)); const pu = K.ease(u);
    camera.fov = FOV(85); camera.position.copy(C).addScaledVector(sd, 9.5 - 1.5 * pu).addScaledVector(d, 2.5).add(new THREE.Vector3(0, 2.6, 0)); camera.lookAt(C); camera.updateMatrixWorld(); } };
}
