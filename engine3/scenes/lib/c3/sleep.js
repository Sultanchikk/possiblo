// c3 s60-s61: the boys asleep on one mat by a lamp, Toa's arm thrown over Kirito's face.
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POSES, KIDP } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export const MAT = SPOTS.mat;
export function sleepSet(E, sid, o = {}) {
  const S = caveSet(E, sid, Object.assign({ kid: 'lie', toa: 'edge', focus: MAT }, o));
  { const cover = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.03, 2.4), S.C.M.mat); cover.position.set(MAT[0], 0.05, MAT[2]); cover.rotation.y = 0.2; E.scene.add(cover); }   // hides z-fighting with an overlapping random mat
  S.k.root.rotation.set(-Math.PI / 2, 0, 0); S.k.root.position.set(MAT[0] - 0.22, 0.09, MAT[2] + 0.05); S.k.set(Object.assign({}, KIDP.lie, { head: [0, 0.25, 0], shL: [0, 0, -0.1], shR: [0, 0, 0.1] }));
  S.t.root.rotation.set(-Math.PI / 2, 0, 0.4); S.t.root.position.set(MAT[0] + 0.26, 0.1, MAT[2] + 0.12);
  S.t.set(Object.assign({}, POSES.stand, { shL: [0, 0, -1.95], elL: [0, 0, 0], shR: [0, 0, -0.25], head: [0, -0.3, 0], hipL: [0, 0, 0.12] }));
  E.scene.updateMatrixWorld(true); const a = S.head(S.k, 0), b = S.head(S.t, 0); S.k.root.position.z += b.z - a.z - 0.02;
  E.scene.updateMatrixWorld(true); {                       // Toa's left arm thrown over Kirito's face: wrist on the face, elbow kept low (not up at the camera)
    const hb = new THREE.Box3().setFromObject(S.k.head), fc = hb.getCenter(new THREE.Vector3()); fc.y = hb.max.y + 0.01; fc.x += 0.06; fc.z += 0.07;   // wrist low-right of centre so the hand itself covers the face
    const base = Object.assign({}, POSES.stand, { shR: [0, 0, -0.25], head: [0, -0.3, 0], hipL: [0, 0, 0.1], hipR: [0, 0, -0.06], knL: [0.15, 0, 0], knR: [0.1, 0, 0], anL: [0, 0, 0], anR: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0] });
    const w = new THREE.Vector3(), e = new THREE.Vector3(); let best = null, bc = 1e9;
    for (let x = -3.0; x <= 0.6; x += 0.12) for (let z = -2.6; z <= 2.6; z += 0.12) for (let y = -1.2; y <= 1.2; y += 0.4) for (let el = -2.0; el <= 0.01; el += 0.25) {
      const P = Object.assign({}, base, { shL: [x, y, z], elL: [el, 0, 0] }); S.t.set(P); S.t.root.updateMatrixWorld(true); S.t.J.wrL.getWorldPosition(w); S.t.J.elL.getWorldPosition(e);
      const c = w.distanceTo(fc) + 0.6 * Math.max(0, e.y - fc.y) + 0.6 * Math.max(0, w.y - fc.y - 0.03); if (c < bc) { bc = c; best = P; } }
    S.t.set(best); S.t.curl('L', 0.35); S.armErr = bc; }
  S.zz = f => ({ k: { open: 0, blink: 1 }, t: { blink: 1, open: 0.15 + 0.15 * Math.max(0, Math.sin(f * 0.11)) } });   // Toa snores
  S.fill = (k = 1) => { const G = K.G; G.uNPL.value = Math.max(G.uNPL.value, 7); G.uPL.value[6].set(MAT[0] + 0.1, 1.4, MAT[2] + 0.1); G.uPLc.value[6].set(K.hex('#ffc890').multiplyScalar(1.8 * k)); G.uPLr.value[6] = 3.5; };   // soft lamp glow from above: no dark band down the bodies
  return S;
}
