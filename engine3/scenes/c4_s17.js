// c4 s17 — CU, rock level, 50 mm, static. A kid drops a fish on his head on purpose; it bounces and flops off. Giggles in bubbles.
import * as K from '/core/kit.js'; import { shelfWorld } from '/scenes/lib/c4/shelf1.js'; import { fish } from '/scenes/lib/c4/fauna.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene } = E; const W = shelfWorld(E, { level: 0, puff: 0 }); const k = W.k;
  const hm = k.meshes.find(m => m.geometry && m.geometry.type === 'SphereGeometry'); const C = new THREE.Vector3(); W.update(60, { press: 0.6 }); k.root.updateMatrixWorld(true); hm.getWorldPosition(C);
  const R = hm.geometry.parameters.radius * 0.30 / 0.42 * 0 + 0.15; const F = fish(scene, { len: 0.32, col: '#c9a35b', shd: '#5a4220', belly: '#efe0b8' });
  return { frames: 42, update(f) { const t = 3 + f / 30; W.update(60, { press: 0.6, t }); k.face({ open: f < 12 ? 0.6 : 0.25 });
    // fish path: falls onto the top of the head (f 0-11), bounce, slides off toward the camera side and flops on the sand
    let p, rz; if (f < 12) { const u = f / 11; p = new THREE.Vector3(C.x + 0.05, C.y + R + 0.9 * (1 - u * u), C.z); rz = 0.3; }
    else { const a = (f - 12) / 30; p = new THREE.Vector3(C.x + 0.05 + a * 0.25, Math.max(0.05, C.y + R + 0.12 * Math.sin(Math.min(1, a * 2.2) * Math.PI) - a * a * 1.2), C.z + a * 0.3); rz = 0.3 + a * 4; }
    F.g.position.copy(p); F.g.rotation.set(0.2, 0.6, rz); F.update(t, f < 12 ? 0.2 : 1);
    camera.fov = 40; camera.position.set(C.x + 0.55, 0.22, C.z + 0.95); camera.lookAt(C.x - 0.05, C.y + 0.08, C.z); camera.updateMatrixWorld(); } };
}
