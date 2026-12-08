// c8 s43 (84.6-90.0 s, 162 f; scene time f = output frame + 38): wide, slow crane up. Under water Kirito and Pipi swim down together into the blue; the camera rises
// through the surface into the sunrise over a calm sea and holds. Card "possiblo" from the surface break to the end (post, output f 46-161); N12 at output f 99.
import * as K from '/core/kit.js'; import { castUW, hipsAt, P0, shelf } from '/scenes/lib/c8/cast_uw.js'; import { swimK, underLook } from '/scenes/lib/c8/uw.js'; import { SUN } from '/scenes/lib/c8/dawn.js';
import { POSES } from '/scenes/lib/kirito.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G } = E; const C = castUW(E); const { U, k, p, b } = C; shelf(scene); b.root.visible = true; camera.fov = 52;
  const sunDir = SUN.clone().normalize(); let under = true;
  return { frames: 162, update(fo) {
    const f = fo + 38;   // cut to fit the chunk to 90.0 s: starts as they leave the rocks, the end hold is shorter
    const t = f / 30; G.uTime.value = 266 + t;
    // the two dive away, side by side, head down-forward
    const d = K.ease(Math.min(1, f / 150)), g = new THREE.Vector3(P0.x - 0.3, P0.y - 0.5 - 7 * d, P0.z - 1 - 6 * d);
    k.set(Object.assign({}, POSES.stand, swimK(t * 3.6, 0.2))); k.curl('L', 0.2); k.curl('R', 0.2); k.root.rotation.set(2.0, Math.PI, 0); k.root.position.set(0, 0, 0); hipsAt(k, g.clone().add(new THREE.Vector3(-0.5, 0, 0)));
    p.set(swimK(t * 4.4 + 1, 0.1)); p.curl('L', 0.2); p.curl('R', 0.2); p.root.rotation.set(2.0, Math.PI, 0); p.root.position.set(0, 0, 0); hipsAt(p, g.clone().add(new THREE.Vector3(0.6, 0.25, 0.2)));
    k.face({ brow: 0.0, open: 1 }); p.face({ smile: 0.5 });
    b.root.position.set(K.lerp(P0.x + 14, P0.x - 10, f / 236), P0.y - 6, P0.z - 14); b.root.rotation.set(0, Math.PI + 0.1, 0); b.swim(t * 0.8, 0.6);
    // camera: hang, rise, break the surface (fast through the water line), rise to 2.6 m, tilt to the sun
    const r1 = K.ease(Math.min(1, Math.max(0, (f - 20) / 90))), y = f < 110 ? K.lerp(-4.0, -0.35, r1) : K.lerp(0.4, 2.6, K.ease(Math.min(1, (f - 110) / 70)));
    const look = K.ease(Math.min(1, Math.max(0, (f - 50) / 90)));
    const cp = new THREE.Vector3(P0.x + 1.0, y, P0.z + 4.0); camera.position.copy(cp);
    const tDown = new THREE.Vector3(P0.x - 0.2, P0.y - 3, P0.z - 3), tSun = cp.clone().addScaledVector(sunDir, 50);
    camera.lookAt(tDown.clone().lerp(tSun, look)); camera.updateMatrixWorld();
    const nowUnder = y < 0; if (nowUnder !== under) { under = nowUnder; underLook(E, under, U); }
    U.update(t, camera);
  } };
}
