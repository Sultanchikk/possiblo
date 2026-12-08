// c8 s36 (67.6-68.6 s, 30 f): underwater just below the surface, 28 mm, looking up. Splash entry: Kirito comes in head first
// through the bright surface, trailing a column of bubbles. Static. Splash -> muffled (post).
import * as K from '/core/kit.js'; import { castUW, hipsAt } from '/scenes/lib/c8/cast_uw.js'; import { POSES } from '/scenes/lib/kirito.js'; const { THREE } = K;
export const DIVE = { shL: [-3.0, 0, 0.12], shR: [-3.0, 0, -0.12], elL: [0, 0, 0], elR: [0, 0, 0], neck: [-0.2, 0, 0], hipL: [0.05, 0, -0.02], hipR: [0.05, 0, 0.02], anL: [0.7, 0, 0], anR: [0.7, 0, 0] };
export async function build(E) {
  const { camera, G } = E; const C = castUW(E, { bubbles: 600 }); const { U, k, p, b } = C; p.root.visible = false; b.root.visible = false;
  const E0 = new THREE.Vector3(21.5, 0, -39.0); camera.fov = 62;
  // entry burst + trail
  U.emit(E0.clone().add(new THREE.Vector3(0, -0.4, 0)), 90, { spread: 0.9, t0: 0.12, dur: 0.15, size: 0.05, rise: 1.6 });
  for (let i = 0; i < 30; i++) U.emit(new THREE.Vector3(E0.x, -0.5 - i * 0.12, E0.z - i * 0.03), 4, { spread: 0.35, t0: 0.15 + i * 0.022, dur: 0.05, size: 0.035, rise: 1.0 });
  return { frames: 30, update(f) {
    const t = f / 30; G.uTime.value = 249 + t; const d = Math.max(0, t - 0.1);
    k.set(Object.assign({}, POSES.stand, DIVE)); k.curl('L', 0.1); k.curl('R', 0.1); k.root.rotation.set(Math.PI * 0.88, 0, 0); k.root.position.set(0, 0, 0);
    hipsAt(k, new THREE.Vector3(E0.x, 1.3 - d * 5.2 + d * d * 1.2, E0.z - d * 0.9)); k.face({ brow: 0.04, open: 0.7 });
    camera.position.set(E0.x + 2.6, -3.4, E0.z + 2.4); camera.lookAt(E0.x, -0.9, E0.z - 0.4); camera.updateMatrixWorld(); U.update(t, camera);
  } };
}
