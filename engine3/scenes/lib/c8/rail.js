// c8 dawn, on the flagship's rail (the hook platform deck edge, z = D/2 + 0.8, rail top y = deckY + 1.6). Kirito sits on the rail, legs
// over the sea side (+z), Nalu's stone knife in his hands; Kai sits down next to him. The mourners float far below (lib/c8/mourn.js).
import * as K from '/core/kit.js'; import { dawn } from '/scenes/lib/c8/dawn.js'; import { mourners, C } from '/scenes/lib/c8/mourn.js'; import { kirito, POSES } from '/scenes/lib/kirito.js';
import { tribesman } from '/scenes/lib/tribe.js';
import { placeBone } from '/scenes/lib/c8/anim.js'; const { THREE } = K;
export const SIT = { hipL: [-1.45, 0, -0.12], hipR: [-1.45, 0, 0.12], knL: [1.35, 0, 0], knR: [1.25, 0, 0], anL: [0.3, 0, 0], anR: [0.3, 0, 0], spine: [0.25, 0, 0], chest: [0.12, 0, 0], neck: [0.15, 0, 0], head: [0.15, 0, 0],
  shL: [-0.55, 0, 0.32], shR: [-0.55, 0, -0.32], elL: [-1.1, 0.5, 0], elR: [-1.1, -0.5, 0] };
/** Nalu's stone knife: flint blade (faceted), cord-wrapped bone handle. Blade along +y. */
export function knife(parent) {
  const g = new THREE.Group(); parent.add(g); const flint = K.toon('#8a8478', '#3a3630', { mid: '#625d54', edge: 0.55 }), bone = K.toon('#e4d8bc', '#8a7e66'), cord = K.toon('#6a4a2a', '#2a1a0e');
  const sh = new THREE.Shape([[-0.018, 0], [0.02, 0], [0.026, 0.06], [0.016, 0.13], [0.002, 0.17], [-0.012, 0.12], [-0.022, 0.05]].map(([x, y]) => new THREE.Vector2(x, y)));
  const bl = K.tagMesh(new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.008, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.004, bevelSegments: 1 }), flint)); bl.position.set(0, 0.0, -0.004); g.add(bl);
  const hd = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.015, 0.11, 10), bone)); hd.position.y = -0.055; g.add(hd);
  for (let i = 0; i < 7; i++) { const c = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(0.016, 0.003, 5, 12), cord)); c.rotation.x = Math.PI / 2 + (i % 2 ? 0.2 : -0.2); c.position.y = -0.012 - i * 0.012; g.add(c); }
  return g;
}
export function railSet(E, opts = {}) {
  const { scene } = E; const W = dawn(E, { amp: opts.amp ?? 0.12 }); const M = mourners(scene); const R = W.R, Y = R.deckY + 1.6, Z = -(R.D / 2 + 0.8), X = 18;   // the -z rail faces the sunrise
  const k = kirito(scene); const kn = knife(k.J.wrR); kn.position.set(0.0, -0.1, 0.07); kn.rotation.set(0.2, 0.3, -1.45);
  const kai = tribesman(scene, 'kai'); kai.wet(0.6);
  const sitK = () => { k.set(Object.assign({}, POSES.stand, SIT)); k.curl('L', 0.75); k.curl('R', 0.8); k.root.rotation.y = Math.PI; k.root.position.set(0, 0, 0); placeBone(k, 'hips', new THREE.Vector3(X, Y + 0.22, Z - 0.05)); };
  return { W, M, R, k, kai, kn, X, Y, Z, sitK };
}
export const KSIT = { hipL: [-1.45, 0, -0.08], hipR: [-1.45, 0, 0.08], knL: [1.4, 0, 0], knR: [1.3, 0, 0], spine: [0.2, 0, 0], neck: [0.2, 0, 0], shL: [-0.4, 0, -0.2], shR: [-0.4, 0, 0.2], elL: [-0.9, 0, 0], elR: [-0.9, 0, 0] };
/** Kai: u = 0 standing on the deck behind the rail .. 1 sitting on the rail next to Kirito (x + 0.8) */
export function kaiSit(S, u) {
  const { kai, X, Y, Z } = S; const e = K.ease(u); const P = {}; for (const n of Object.keys(KSIT)) P[n] = KSIT[n].map(v => v * K.ease((u - 0.45) / 0.55));
  kai.set(P); kai.root.rotation.set(0, Math.PI - (1 - e) * 1.2, 0); kai.root.position.set(0, 0, 0); kai.root.updateMatrixWorld(true);
  const h = new THREE.Vector3(); kai.J.hips.getWorldPosition(h); const tgt = new THREE.Vector3(K.lerp(X + 1.6, X + 0.8, e), K.lerp(Y - 1.1 + 0.476 * kai.H, Y + 0.16, K.ease((u - 0.4) / 0.6)), K.lerp(Z + 1.3, Z - 0.02, e));
  kai.root.position.add(tgt.sub(h));
}
/** Kirito standing on the rail top: u 0 = crouched on the rail .. 1 = upright. yaw: 0 faces the deck (+z), π faces the sea/sun.
 *  extra: pose overrides (arms etc.). Feet (ankle midpoint) are kept on the rail pipe at x = X + dx. */
export function railStand(S, u, yaw = Math.PI, extra = {}, dx = 3.5) {   // dx 3.5: clear of the floodlight at x 17.3
  const { k, X, Y, Z } = S; const e = K.ease(u); const P = {};
  const A = POSES.crouch, B = { shL: [0.05, 0, 0.05], shR: [0.05, 0, -0.05], elL: [-0.15, 0, 0], elR: [-0.15, 0, 0], hipL: [0, 0, -0.03], hipR: [0, 0, 0.03] };
  for (const n of new Set([...Object.keys(A), ...Object.keys(B)])) { const a = A[n] || [0, 0, 0], b = B[n] || [0, 0, 0]; P[n] = a.map((v, i) => v + (b[i] - v) * e); }
  k.set(Object.assign({}, POSES.stand, P, extra)); k.root.rotation.set(0, yaw, 0); k.root.position.set(0, 0, 0); k.root.updateMatrixWorld(true);
  const a = new THREE.Vector3(), b = new THREE.Vector3(); k.J.anL.getWorldPosition(a); k.J.anR.getWorldPosition(b); a.add(b).multiplyScalar(0.5);
  k.root.position.set(X + dx - a.x, Y + 0.13 - a.y, Z - a.z); k.root.updateMatrixWorld(true);
}
