// c8 s28 (52.0-54.2 s, 66 f): underwater, side, 35 mm. The sail-wrapped body sinks into the dark blue; the warriors let go and
// stay above, fading into the fog; Biscuit's shape passes far behind. Static. Bubbles, silt. Choir + low-passed water (post).
import * as K from '/core/kit.js'; import { uw } from '/scenes/lib/c8/uw.js'; import { mourners, C } from '/scenes/lib/c8/mourn.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G } = E; const U = uw(E, { at: C, rays: 0.18 }); const M = mourners(scene);
  for (let i = 0; i < 14; i++) U.emit(new THREE.Vector3(C.x + (Math.random() - 0.5) * 3, -1.4, C.z + (Math.random() - 0.5) * 2), 2, { t0: i * 0.15, dur: 0.2, size: 0.025 });
  camera.fov = 44;
  return { frames: 66, update(f) {
    const t = f / 30; G.uTime.value = 232.2 + t; M.update(t + 14, 0.75);
    // the body keeps sinking past the warriors (who stop at ~2.3 m and rise again), slowly turning
    const d = 2.3 + t * 0.9 + t * t * 0.25; M.body.position.y = -d; M.body.rotation.z = 0.12 + t * 0.06;
    M.W.forEach((w, i) => { w.root.position.y += 0.1 * t; });
    camera.position.set(C.x - 5.6, -5.4, C.z + 3.0); camera.lookAt(C.x, -2.6, C.z); camera.updateMatrixWorld(); U.update(t, camera);
  } };
}
