// c4 s95 — MS, inside the mouth, low, 24 mm, static. Lit by glowing bacteria on the teeth: he is wedged upright, arms and legs braced.
import * as K from '/core/kit.js'; import { mouth, BRACE, FRONT } from '/scenes/lib/c4/mouth4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const M = mouth(E); const k = M.k; k.curl('L', 0.6); k.curl('R', 0.6);
  return { frames: 66, update(f) { const t = 130 + f / 30; M.update(t); const sh = 0.02 * Math.sin(t * 31);
    k.set(Object.assign({}, BRACE, { shL: [-0.3, 0, -2.7 + sh], shR: [-0.3, 0, 2.7 - sh] })); k.root.position.set(FRONT - 0.65, 0, 0); k.root.rotation.set(0, -Math.PI / 2, 0); k.ground(0.02); k.face({ open: 1, mouth: 0.5 + 0.3 * Math.max(0, Math.sin(t * 5)) });
    camera.fov = FOV(20); camera.position.set(-1.3, 0.45, 0.8); camera.lookAt(FRONT - 0.5, 1.35, 0); camera.updateMatrixWorld(); } };
}
