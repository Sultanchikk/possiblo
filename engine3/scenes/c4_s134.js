// c4 s134 — MS, 35 mm, static. He catches Pipi in one arm. M19.
import * as K from '/core/kit.js'; import { bottom } from '/scenes/lib/c4/bottom5.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; import { UP } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) { const { camera, scene } = E; const B = bottom(E, {}); const k = B.k; const p = tribe4(scene, 'pipi'); p.root.scale.setScalar(0.86); const EL = new THREE.Vector3(), WR = new THREE.Vector3(), H = new THREE.Vector3();
  const CATCH = 16;
  return { frames: 54, update(f) { const t = 80 + f / 30; B.update(t); const c = K.ease(Math.min(1, f / CATCH));
    k.set(Object.assign({}, UP.stand, { shR: [-0.6 - 0.1 * c, 0, 0.35], elR: [-0.6 - 1.0 * c, 0, 0], neck: [0.15, 0, 0], head: [0.1, -0.3, 0] })); k.root.position.set(0, 0, 0); k.root.rotation.set(0, 0.6, 0); k.ground(0); k.face({ open: 1, lookX: -0.4, lookY: 0.2 });
    k.root.updateMatrixWorld(true); k.J.elR.getWorldPosition(EL); k.J.wrR.getWorldPosition(WR); EL.add(WR).multiplyScalar(0.5);
    const fy = f < CATCH ? (1 - f / CATCH) * 2.2 : 0; p.set({ hipL: [-1.3, 0, -0.1], hipR: [-1.3, 0, 0.1], knL: [1.2, 0, 0], knR: [1.2, 0, 0], shL: [-2.8 * (f > CATCH + 6 ? 0.8 : 0.2), 0, -0.4], shR: [-0.6, 0, 0.6], elR: [-1.4, 0, 0], spine: [0.2, 0, 0] });
    p.root.position.set(EL.x, EL.y - 0.3 + fy, EL.z); p.root.rotation.set(0, 0.6 - Math.PI / 2, 0); p.face({ open: f > CATCH + 4 ? 0.5 : 0, smile: 1, brow: -0.2, look: [0.3, 0.3], tense: f < CATCH ? 1 : 0 });
    k.head.getWorldPosition(H); camera.fov = FOV(35); camera.position.set(H.x - 1.2, H.y - 0.3, H.z + 2.6); camera.lookAt(H.x + 0.1, H.y - 0.45, H.z); camera.updateMatrixWorld(); } }; }
