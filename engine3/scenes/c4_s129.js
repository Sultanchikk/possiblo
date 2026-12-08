// c4 s129 — Extreme low, 20 mm, slow crane up. He lifts it over his head; a hundred glowing fish pour out like sparks. WIN.
import * as K from '/core/kit.js'; import { liftWorld, sparks, KP } from '/scenes/lib/c4/lift5.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) { const { camera } = E; const L = liftWorld(E); const SP = sparks(E); const C = new THREE.Vector3();
  return { frames: 72, update(f) { const t = 62 + f / 30, u = Math.min(1, f / 40); L.B.update(t); L.place(L.pose(u), { boat: f > 2 ? 'hands' : 'ground', lift: u }); L.k.curl('L', 0.9); L.k.curl('R', 0.9); L.k.face({ open: 1, lookY: 0.3 * u });
    L.sand.scale.set(1.2, 0.6 * (1 - 0.6 * u), 1); C.copy(L.T.root.position).add(new THREE.Vector3(0, 0.3, 0)); SP.update(f, 22, C);
    const c = K.ease(f / 71); camera.fov = FOV(20); camera.position.set(KP.x + 2.4, 0.12 + 0.9 * c, KP.z + 2.4); camera.lookAt(KP.x - 0.5, 1.0 + 1.8 * c, KP.z - 0.6); camera.updateMatrixWorld(); } }; }
