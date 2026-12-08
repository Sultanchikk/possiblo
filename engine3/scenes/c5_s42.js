// c5 s42 (1.6 s): CU, 85 mm, static. Nalu's hand settles on Kai's shoulder. Kai covers it with his own. [SILENT]
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import { caveShot, reach } from '/scenes/lib/c5/stage.js'; const { THREE } = K;
const KA = [-1.0, 0, 1.0], NA = [-0.55, 0, 0.42];
export const build = caveShot(48, { crowd: false, caveOpts: { lampR: 4.8 }, halo: 0.4, key: { at: [0.2, 1.6, 1.4], r: 3 },
  cast: { kai: { kind: 'kai', at: KA, yaw: 0, face: () => ({ brow: 0.2 }), pose: () => C5.POSES.stand },
    nalu: { kind: 'nalu', at: NA, yaw: 0, face: () => ({ brow: 0.1 }), pose: () => C5.POSES.stand } },
  update(t, A) { const s = new THREE.Vector3(); A.kai.root.updateMatrixWorld(true); A.kai.J.shR.getWorldPosition(s); s.y += 0.06; s.z -= 0.02;
    const h0 = new THREE.Vector3(); A.nalu.J.wrL.getWorldPosition(h0); const k = K.ease(Math.min(1, t / 0.6)); reach(A.nalu, ['shL', 'elL'], 'wrL', h0.clone().lerp(s, k));
    A.nalu.J.wrL.rotation.x = 0.5 * k; A.nalu.curl('L', 0.45 * k);
    const k2 = K.ease(Math.min(1, Math.max(0, (t - 0.75) / 0.5))), h1 = new THREE.Vector3(); A.kai.J.wrL.getWorldPosition(h1); const tgt = s.clone().add(new THREE.Vector3(-0.1, 0.0, 0.12)); reach(A.kai, ['shL', 'elL'], 'wrL', h1.lerp(tgt, k2)); A.kai.J.wrL.rotation.set(0, 0, -1.3 * k2); A.kai.curl('L', 0.4 * k2); },
  cam(c, t, A) { const s = new THREE.Vector3(); A.kai.J.shR.getWorldPosition(s); c.fov = 20; c.position.set(s.x + 1.2, s.y + 0.3, s.z + 1.9); c.lookAt(s.x + 0.1, s.y + 0.0, s.z); } });
