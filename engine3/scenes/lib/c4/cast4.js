// Chunk-4 adapter over the tribe asset (lib/tribe.js, owner c3). Chunk-4 poses are written in Kirito's convention
// (arms hang straight down at rest); the tribe rig binds in a slight A-pose (arms out by A = 0.2 rad).
// set() composes each shoulder rotation with the bind correction so the same pose tables work on both rigs.
import * as K from '/core/kit.js'; import { tribesman } from '/scenes/lib/tribe.js'; const { THREE } = K;
const A = 0.2, C = { shL: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, A)), shR: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, -A)) };
export function tribe4(scene, kind = 'nalu', opts = {}) {
  const t = tribesman(scene, kind, opts), set0 = t.set;
  t.set = (P = {}) => { const Q = Object.assign({ shL: [0, 0, 0], shR: [0, 0, 0] }, P); set0(Q); for (const n of ['shL', 'shR']) t.J[n].quaternion.multiply(C[n]); };
  t.set({}); return t;
}
