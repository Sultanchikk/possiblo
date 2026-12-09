// c7 scene A (s05-s15): Nalu on his back by the rail, Kirito kneeling at his head, right hand under it. Same placement as s05.
//   const A = sceneA(E, opts) -> {D, k, n, HP (Nalu head), say(E, mouth), nPose(extra), kPose(extra), place()}
import * as K from '/core/kit.js'; import { deck, kKneel, NALU } from '/scenes/lib/c7/deck.js'; import { kirito } from '/scenes/lib/kirito.js';
const { THREE } = K;
export const POINT_R = { mid0R: [0, 0, -1.5], mid1R: [0, 0, -1.45], mid2R: [0, 0, -0.55], rng0R: [0, 0, -1.5], rng1R: [0, 0, -1.45], rng2R: [0, 0, -0.55], pnk0R: [0, 0, -1.5], pnk1R: [0, 0, -1.45], pnk2R: [0, 0, -0.55], th0R: [0.3, 0, -0.8], th1R: [0.2, 0, -0.3] };
export function sceneA(E, opts = {}) {
  const D = deck(E, Object.assign({ nalu: 'back', net: false }, opts)); const DY = D.DY, n = D.nalu;
  n.root.updateMatrixWorld(true); const HP = new THREE.Vector3(); n.J.head.getWorldPosition(HP);
  const k = kirito(E.scene); const KX = HP.x - 0.62, KZ = HP.z + 0.05; k.root.rotation.y = Math.PI / 2 + 0.25;
  const say = ((E, mo = 0) => k.face(Object.assign({}, E, { mouth: mo })));
  const nPose = (x = {}) => n.set(Object.assign({}, NALU.onBack, { neck: [-0.3, -0.3, 0], head: [-0.1, -0.6, 0] }, x));
  const kPose = (x = {}, hold = true) => {
    const P = kKneel(1, 0.8); P.shR = [-0.55, 0, 0.2]; P.elR = [-0.35, 0, 0]; P.spine = [0.45, 0, 0]; P.head = [0.45, 0, 0]; Object.assign(P, x);
    k.set(P); k.curl('L', 0.5); k.curl('R', 0.3); k.root.position.set(KX, 0, KZ); k.ground(DY);
    if (hold) { k.root.updateMatrixWorld(true); const w = new THREE.Vector3(); k.J.wrR.getWorldPosition(w); k.root.position.x += HP.x - w.x - 0.05; k.root.position.z += HP.z - w.z + 0.02; k.ground(DY); }
    k.root.updateMatrixWorld(true);
  };
  nPose(); kPose(); k.vein(0.15);
  return { D, DY, k, n, HP, say, nPose, kPose, wp: (o, name) => { const v = new THREE.Vector3(); o.J[name].getWorldPosition(v); return v; } };
}
