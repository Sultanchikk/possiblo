// c4 s96 — CU, his arms on the teeth, 50 mm, shake. Arms shaking, holding the jaw open.
import * as K from '/core/kit.js'; import { mouth, BRACE, FRONT } from '/scenes/lib/c4/mouth4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) {
  const { camera } = E; const M = mouth(E); const k = M.k; k.curl('L', 0.6); k.curl('R', 0.6); const W = new THREE.Vector3();
  return { frames: 36, update(f) { const t = 133 + f / 30; M.update(t); const sh = 0.04 * Math.sin(t * 37);
    k.set(Object.assign({}, BRACE, { shL: [-0.3, 0, -2.7 + sh], shR: [-0.3, 0, 2.7 - sh], elR: [-0.55 + sh, 0, 0] })); k.root.position.set(FRONT - 0.65, 0, 0); k.root.rotation.set(0, -Math.PI / 2, 0); k.ground(0.02); k.vein(0.9); k.face({ open: 1, mouth: 0.7 });
    k.root.updateMatrixWorld(true); k.J.wrR.getWorldPosition(W); const s = 0.012 * Math.sin(f * 7.3);
    camera.fov = FOV(50); camera.position.set(W.x - 0.9, W.y + 0.05 + s, W.z + 0.95); camera.lookAt(W.x + 0.15, W.y - 0.05 + s, W.z - 0.15); camera.updateMatrixWorld(); } };
}
