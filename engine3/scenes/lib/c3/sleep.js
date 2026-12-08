// c3 s60-s61: the boys asleep on one mat by a lamp, Toa's arm thrown over Kirito's face.
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POSES, KIDP } from '/scenes/lib/c3/cavekit.js'; import { aim } from '/scenes/lib/c3/nalu.js'; const { THREE } = K;
export const MAT = SPOTS.mat;
export function sleepSet(E, sid, o = {}) {
  const S = caveSet(E, sid, Object.assign({ kid: 'lie', toa: 'edge', focus: MAT }, o));
  { const cover = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.03, 1.2), S.C.M.mat); cover.position.set(MAT[0], 0.05, MAT[2]); cover.rotation.y = 0.2; E.scene.add(cover); }   // hides z-fighting with an overlapping random mat
  S.k.root.rotation.set(-Math.PI / 2, 0, 0); S.k.root.position.set(MAT[0] - 0.22, 0.09, MAT[2] + 0.05); S.k.set(Object.assign({}, KIDP.lie, { head: [0, 0.25, 0] }));
  S.t.root.rotation.set(-Math.PI / 2, 0, 0.4); S.t.root.position.set(MAT[0] + 0.26, 0.1, MAT[2] + 0.12);
  S.t.set(Object.assign({}, POSES.stand, { shL: [0, 0, -1.95], elL: [0, 0, 0], shR: [0, 0, -0.25], head: [0, -0.3, 0], hipL: [0, 0, 0.12] }));
  E.scene.updateMatrixWorld(true); const a = S.head(S.k, 0), b = S.head(S.t, 0); S.k.root.position.z += b.z - a.z - 0.02;
  E.scene.updateMatrixWorld(true); { const fc = S.head(S.k, 0); fc.y += 0.09; const r = aim(S.t, 'L', fc, Object.assign({}, POSES.stand, { shR: [0, 0, -0.25], head: [0, -0.3, 0], hipL: [0, 0, 0.12] }), -1.4); }
  S.zz = f => ({ k: { open: 0, blink: 1 }, t: { blink: 1, open: 0.15 + 0.15 * Math.max(0, Math.sin(f * 0.11)) } });   // Toa snores
  return S;
}
