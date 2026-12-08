// Kirito hanging from a helicopter skid: helpers shared by hook shots 23-25.
import * as K from '/core/kit.js'; import { kirito } from '/scenes/lib/kirito.js'; const { THREE } = K;
export const HANG = { shL: [-2.95, 0, 0.12], shR: [-2.95, 0, -0.12], elL: [-0.15, 0, 0], elR: [-0.15, 0, 0], spine: [-0.08, 0, 0], head: [0.25, 0, 0], neck: [0.1, 0, 0],
  hipL: [0.25, 0, 0.05], hipR: [-0.1, 0, -0.05], knL: [0.5, 0, 0], knR: [0.25, 0, 0], anL: [0.6, 0, 0], anR: [0.6, 0, 0] };
/** place k so the midpoint of its hands sits at world point P (just under the tube); facing across the tube (tube along local z of 'frame') */
export function hangFrom(k, P, yaw = Math.PI / 2, one = null) {
  k.root.rotation.set(0, yaw, 0); k.root.position.set(0, 0, 0); k.root.updateMatrixWorld(true);
  const a = new THREE.Vector3(), b = new THREE.Vector3(); k.J.wrL.getWorldPosition(a); k.J.wrR.getWorldPosition(b); const m = one === 'R' ? b : one === 'L' ? a : a.add(b).multiplyScalar(0.5);
  k.root.position.set(P.x - m.x, P.y - m.y - 0.06, P.z - m.z); k.root.updateMatrixWorld(true);
}
