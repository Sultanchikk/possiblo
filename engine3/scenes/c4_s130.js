// c4 s130 — CU, low, 50 mm, static. Trawler overhead, he notices something above and looks up.
import * as K from '/core/kit.js'; import { liftWorld, KP } from '/scenes/lib/c4/lift5.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) { const { camera } = E; const L = liftWorld(E); const H = new THREE.Vector3();
  return { frames: 42, update(f) { const t = 65 + f / 30, u = K.ease(Math.max(0, Math.min(1, (f - 10) / 12))); L.B.update(t); const P = L.pose(1); P.neck = [0.15 + 0.35 * u, 0, 0]; P.head = [0.1 + 0.3 * u, 0, 0];
    L.place(P, { boat: 'hands', lift: 1 }); L.k.curl('L', 0.9); L.k.curl('R', 0.9); L.k.face({ open: 1, brow: 0.3 * u, lookY: 0.2 + 0.6 * u }); L.k.head.getWorldPosition(H);
    camera.fov = FOV(50); camera.position.set(H.x + 0.55, H.y - 0.5, H.z - 1.05); camera.lookAt(H.x, H.y + 0.05, H.z); camera.updateMatrixWorld(); } }; }
