// Chunk 4: THE LANDING FRAME for the adult (s80, s122, s123): the exact s05 camera (kid's head at (1.069, 0.169, 0)), a standing hero
// dropping into frame. Pose sequences are the shot's.
import * as K from '/core/kit.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; import { adultKirito } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
export const HEAD = new THREE.Vector3(1.069, 0.169, 0);
export function landingCam(camera, sh = 0, f = 0) { camera.fov = 42; camera.position.set(HEAD.x + 1.05 + Math.sin(f * 7.1) * sh, Math.max(0.09, HEAD.y - 0.06) + Math.cos(f * 5.3) * sh, HEAD.z + 0.95); camera.lookAt(HEAD.x - 0.7, HEAD.y + 0.02, HEAD.z - 0.1); camera.updateMatrixWorld(); }
export function landing4(E, { level = 3, hero = adultKirito, at = [0.35, 0, -0.15], yaw = 1.2 } = {}) {
  const { scene, G, addHalos } = E; const L = D4.look(E, level); const M = D4.mats(level); D4.shelf(M, { seed: 4 + level }); K.flush(scene);
  D4.lights(E, [[[2.2, 0.6, 1.2], L.glow, 4.5], [[-3.5, 2.5, -2.5], L.glow, 6], [[1.5, 2.5, 2.0], '#9fc6ff', 4]]);
  addHalos([[2.2, 0.6, 1.2], [2.6, 1.1, 0.4], [-3.5, 2.5, -2.5], [3.8, 2.0, -4]], { size: 0.25, minPx: 3, col: L.glow, intensity: 0.6 });
  const k = hero(scene); const sn = D4.snow(E, { c: [0, 1.5, 0], size: [10, 4, 8], col: L.snow });
  return { L, M, k, at, yaw, place(P, drop = 0) { k.set(P); k.root.position.set(at[0], 0, at[2]); k.root.rotation.set(0, yaw, 0); k.ground(0); k.root.position.y += drop; k.root.updateMatrixWorld(true); },
    update(t) { G.uTime.value = t; sn.update(t); } };
}
