// c4 s18 — CU, side, eye level with his face on the rock, 85 mm, push-in. He clamps his mouth shut, eyes squeezed, holding his breath.
// BREATH COUNTER appears under the depth counter (post). Sound: heartbeat, muffled.
import * as K from '/core/kit.js'; import { shelfWorld } from '/scenes/lib/c4/shelf1.js'; const { THREE } = K;
export async function build(E) {
  const { camera } = E; const W = shelfWorld(E, { level: 0, puff: 0 }); const k = W.k; const hm = k.meshes.find(m => m.geometry && m.geometry.type === 'SphereGeometry'); const C = new THREE.Vector3();
  return { frames: 105, update(f) { const t = 3 + f / 30; W.update(60, { press: 0.5 + 0.3 * K.ease(f / 60), t }); k.face({ open: 1 - 0.75 * K.ease((f - 20) / 15) }); k.root.updateMatrixWorld(true); hm.getWorldPosition(C);
    const u = K.ease(f / 104); camera.fov = 22; camera.position.set(C.x + 0.1 - 0.05 * u, C.y + 0.02, C.z + 1.25 - 0.25 * u); camera.lookAt(C.x - 0.05, C.y - 0.02, C.z); camera.updateMatrixWorld(); } };
}
