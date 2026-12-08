// c7 scene B (s17-s27): the exosuit punch. Kirito stands where he rose (sceneA spot), facing the rail (+z, yaw 0.35).
// Suit S comes up behind him (-z side), facing the same way, and swings its right fist into his back.
//   const B = sceneB(E) -> {A, D, k, S, K0, fw, side, DY, say, kStand(extra), suit(p), others}
// suit(p): p = {wind 0..1, punch 0..1, lean, broken 0..1 (right elbow folded backwards), y}
import * as K from '/core/kit.js'; import { sceneA } from '/scenes/lib/c7/sceneA.js'; import { exosuit } from '/scenes/lib/stubs/fleet.js';   // PLACEHOLDER: switch to /scenes/lib/fleet.js
import { EXO, exoWalk } from '/scenes/lib/c7/poses.js'; import { ccd } from '/scenes/lib/c7/ik.js'; import { POSES } from '/scenes/lib/kirito.js';
const { THREE } = K;
export { exoWalk };
export function sceneB(E, opts = {}) {
  const A = sceneA(E, { suits: opts.others === false ? [] : [[-9.0, 25.5, 0.25], [-4.2, 25.0, 0.05]] }); const k = A.k, DY = A.DY;
  const K0 = k.root.position.clone(); K0.y = 0; const yaw = 0.35, fw = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw)), side = new THREE.Vector3(fw.z, 0, -fw.x);
  A.n.set({}); A.nPose({ neck: [-0.15, 0, 0], head: [0, 0, 0] }); A.n.face({ open: 0.06, blink: 1 });
  const ZERO = Object.fromEntries(['hips', 'spine', 'chest', 'neck', 'head', 'shL', 'shR', 'elL', 'elR', 'wrL', 'wrR', 'hipL', 'hipR', 'knL', 'knR', 'anL', 'anR', 'toeL', 'toeR'].map(n => [n, [0, 0, 0]]));
  const kStand = (x = {}) => { k.set(Object.assign({}, ZERO, POSES.stand, { shL: [0, 0, 0.1], shR: [0, 0, -0.1], elL: [-0.15, 0, 0], elR: [-0.15, 0, 0] }, x)); k.root.position.copy(K0); k.root.rotation.y = x.yaw ?? yaw; k.ground(DY); k.root.updateMatrixWorld(true); };
  kStand(); k.curl('L', 0.85); k.curl('R', 0.85); k.vein(0.6);
  const S = exosuit(E.scene); const SP = K0.clone().addScaledVector(fw, -1.55).addScaledVector(side, -0.35); S.root.position.set(SP.x, DY, SP.z); S.root.rotation.y = yaw;
  const suit = (p = {}) => { const w = p.wind || 0, u = p.punch || 0, br = p.broken || 0, P = JSON.parse(JSON.stringify(EXO.idle));
    P.shR = [0.1 + 0.9 * w - 2.0 * u, 0, 0.12 + 1.5 * w]; P.elR = [-0.5 - 1.0 * w + 0.85 * u + 2.1 * br, 0, 0]; P.waist = [0, 0.55 * w - 0.75 * u, 0]; P.torso = [0.25 * u + (p.lean || 0), 0, 0];
    P.shL = [0.1 - 0.4 * w + 0.5 * u, 0, -0.25]; P.elL = [-0.9, 0, 0]; P.knL = [0.15 + 0.25 * u, 0, 0]; P.hipL = [-0.12 - 0.3 * u, 0, 0]; P.hipR = [-0.12 + 0.2 * u, 0, 0]; P.y = (p.y || 0) - 0.06 * u; P.claw = 1; S.set(P);
    if (u > 0 && !br) { const T = k.J.chest.getWorldPosition(new THREE.Vector3()).addScaledVector(fw, -0.3 * (1 - u) - 0.2); T.y += 0.05; ccd([S.J.shR, S.J.elR], S.J.wrR, T, 10, Math.min(1, u * 1.2)); } };
  suit(); 
  return { A, D: A.D, k, S, K0, fw, side, DY, yaw, say: A.say, kStand, suit, wp: A.wp };
}
