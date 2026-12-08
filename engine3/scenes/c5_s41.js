// c5 s41 (1.0 s): insert, 85 mm, static. A cord pulled tight around a forearm, the stone blade along it. [SILENT]
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import * as W from '/scenes/lib/c5/warriors.js'; import { caveShot, reach } from '/scenes/lib/c5/stage.js'; const { THREE } = K;
let B;
export const build = caveShot(30, { crowd: false, caveOpts: { lampR: 4.8 }, halo: 0.3, key: { at: [-2.2, 1.6, 1.2], r: 2.5 },
  cast: { man: { kind: 'warrior', opts: { weapon: null }, at: [-2.5, 0, 0], yaw: 0.3, pose: t => Object.assign(W.TIE(t * 0.5, 0), { shR: [-1.15, 0, -0.1], elR: [-0.7, 0, 0], spine: [0.1, 0, 0] }) } },
  setup(E, A) { B = W.blade(A.man); B.q0 = B.g.quaternion.clone(); },
  post(t, A) { // roll the blade round the forearm so its flat face is toward the lens (TIE's left hand sits on top of the arm)
    const cp = A.E.camera.position, w = new THREE.Vector3(), qe = new THREE.Quaternion(), rz = new THREE.Quaternion(); let best = -2, ba = 0;
    A.man.J.elR.getWorldQuaternion(qe); B.g.getWorldPosition(w); const to = cp.clone().sub(w).normalize();
    for (let a = 0; a < 6.28; a += 0.1) { rz.setFromAxisAngle(new THREE.Vector3(0, 0, 1), a); const up = new THREE.Vector3(0, 1, 0).applyQuaternion(B.q0.clone().multiply(rz)).applyQuaternion(qe); const d = up.dot(to); if (d > best) { best = d; ba = a; } }
    B.g.quaternion.copy(B.q0).multiply(rz.setFromAxisAngle(new THREE.Vector3(0, 0, 1), ba + 0.35)); },
  update(t, A) { const k = K.ease(Math.min(1, t / 0.5));
    { const e = new THREE.Vector3(), w = new THREE.Vector3(); A.man.J.elR.getWorldPosition(e); A.man.J.wrR.getWorldPosition(w); const tg = e.lerp(w, 0.3).add(new THREE.Vector3(0, 0.06 + 0.015 * Math.sin(t * 9), 0)); reach(A.man, ['shL', 'elL'], 'wrL', tg); A.man.curl('L', 0.7); } B.cords.forEach((c, i) => { const s = 1.2 - 0.4 * k; c.scale.set(s, s, 1); }); },
  cam(c, t, A) { const w = new THREE.Vector3(), e = new THREE.Vector3(); A.man.J.wrR.getWorldPosition(w); A.man.J.elR.getWorldPosition(e); const m = w.clone().add(e).multiplyScalar(0.5);
    const yw = A.man.root.rotation.y, sdv = new THREE.Vector3(Math.cos(yw) + 0.6 * Math.sin(yw), 0, -Math.sin(yw) + 0.6 * Math.cos(yw)).normalize();   /* off his right side, a little in front */
    c.fov = 14; c.position.copy(m).addScaledVector(sdv, 1.1).add(new THREE.Vector3(0, 0.6, 0)); c.lookAt(m); } });
