// c4 s116 — MS, Pipi at the shark's nose, 35 mm, static. Pipi pats its nose. CHALK "BISCUIT" on its flank (post). M13.
import * as K from '/core/kit.js'; import { mouthWorld, MOUTH, tribe4 } from '/scenes/lib/c4/pets4.js'; import { nose } from '/scenes/lib/c4/duel4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera, scene } = E; const A = mouthWorld(E, { hero: null }); const p = tribe4(scene, 'pipi'); p.root.scale.setScalar(0.78);
  const PP = new THREE.Vector3(MOUTH.x + 0.6, 0, MOUTH.z + 1.6);
  return { frames: 99, update(f) { const t = 260 + f / 30; A.update(t);
    const pat = Math.max(0, Math.sin(t * 7)); p.set({ shR: [-2.3 - 0.35 * pat, 0, 0.15], elR: [-0.2 - 0.3 * pat, 0, 0], shL: [0.1, 0, -0.1], spine: [-0.08, 0, 0], neck: [-0.2, 0, 0], head: [-0.2, 0.15, 0] });
    p.root.position.copy(PP); p.root.rotation.set(0, Math.PI / 2 - 0.3, 0); p.ground(0); p.curl('R', 0.1); p.face({ open: 0.25, smile: 1, brow: -0.2, look: [0, 0.4] });
    nose(A, [PP.x + 0.55, 1.15, PP.z - 0.05], Math.PI, t * 0.4, { amp: 0.06, jaw: 0.08, pitch: -0.05 });   // nose toward -x, at her raised hand
    camera.fov = FOV(35); camera.position.set(PP.x + 1.2, 1.0, PP.z + 5.2); camera.lookAt(PP.x + 1.9, 1.15, PP.z - 0.3); camera.updateMatrixWorld(); } };
}
