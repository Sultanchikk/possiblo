// Chunk 4 s136-s142: back in the cave. Kirito (wet, black sand on his feet) stands at the pool edge; Nalu sits cross-legged by a lamp facing him.
import * as K from '/core/kit.js'; import { cave } from '/scenes/lib/cave.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; import { adultKirito, UP } from '/scenes/lib/c4/hero4.js'; import { POSES } from '/scenes/lib/tribe.js'; const { THREE } = K;
export const KIR = new THREE.Vector3(1.5, 0, 3.0), NALU = new THREE.Vector3(1.25, 0, 1.2), PIPI = new THREE.Vector3(2.15, 0, 3.15);
export function talk(E, { pipi = true } = {}) { const { scene } = E;
  const C = cave(E, { lampsAt: [[NALU.x - 0.9, 0, NALU.z - 0.3], [KIR.x + 1.6, 0, KIR.z - 1.0], [-2.5, 0, -3.0], [3.0, 0, -2.0], [-4.5, 0.55, -7.0], [3.5, 0.55, -7.2], [0, 1.15, -8.5], [7.5, 0, -3.4]] }); C.focus([KIR.x, 1.2, KIR.z - 0.9]);
  const k = adultKirito(scene); const n = tribe4(scene, 'nalu'); const p = pipi ? tribe4(scene, 'pipi') : null; if (p) p.root.scale.setScalar(0.86);
  // black bottom sand stuck on his feet
  const N = 340, S = E.addParticles(N, { col: '#202026', col2: '#050506', soft: 0.15 }), r = K.rnd(12), q = []; for (let i = 0; i < N; i++) q.push([i % 2, (r() - 0.5) * 0.1, r() * 0.07, (r() - 0.5) * 0.24, 0.01 + r() * 0.012]);
  const A = new THREE.Vector3();
  return { C, k, n, p, update(t, cam, { kp = UP.stand, nod = 0, kmouth = 0, nopen = 0, nsmile = 0, nbrow = 0, nlook = [0, 0.15] } = {}) { C.update(t, cam);
      k.set(Object.assign({}, kp, { neck: [nod * 0.35, 0, 0], head: [nod * 0.2, 0, 0] })); k.root.position.copy(KIR); k.root.rotation.set(0, Math.PI + 0.05, 0); k.ground(0); k.face({ open: 1, mouth: kmouth, lookY: -0.25, lookX: -0.1 }); k.curl('L', 0.3); k.curl('R', 0.3);
      n.set(Object.assign({}, POSES.sitCross, { neck: [-0.25, 0, 0], head: [-0.15, 0.03 * Math.sin(t * 0.7), 0] })); n.root.position.copy(NALU); n.root.rotation.set(0, 0.08, 0); n.ground && n.ground(0); n.face({ open: nopen, smile: nsmile, brow: nbrow, look: nlook, blink: (t % 3.7) < 0.1 ? 1 : 0 });
      if (p) { p.set(Object.assign({}, POSES.stand, { shR: [-0.3, 0, -0.3] })); p.root.position.copy(PIPI); p.root.rotation.set(0, Math.PI - 0.3, 0); p.ground(0); p.face({ open: 0, smile: 0.8, look: [-0.3, 0] }); }
      k.root.updateMatrixWorld(true); for (let i = 0; i < N; i++) { const [s, x, y, z, sz] = q[i]; (s ? k.J.anL : k.J.anR).getWorldPosition(A); S.pos[i * 3] = A.x + x; S.pos[i * 3 + 1] = 0.01 + y; S.pos[i * 3 + 2] = A.z + z; S.size[i] = sz; S.alpha[i] = 1; } S.commit(); } };
}
/** camera helpers: Nalu MCU / Kirito MCU (50 mm) */
export const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export function camNalu(T, camera, { mm = 50, push = 0, d = 1.25 } = {}) { const H = new THREE.Vector3(); T.n.head.getWorldPosition(H);
  camera.fov = FOV(mm); camera.position.set(H.x + 0.42, H.y + 0.12, H.z + d - push); camera.lookAt(H.x - 0.02, H.y - 0.02, H.z); camera.updateMatrixWorld(); return H; }
export function camKir(T, camera, { mm = 50 } = {}) { const H = new THREE.Vector3(); T.k.head.getWorldPosition(H);
  camera.fov = FOV(mm); camera.position.set(H.x - 0.35, H.y - 0.45, H.z - 1.5); camera.lookAt(H.x, H.y - 0.08, H.z); camera.updateMatrixWorld(); return H; }
