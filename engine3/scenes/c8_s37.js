// c8 s37 (68.6-71.6 s, 90 f): underwater looking up, 24 mm, sun shimmer above. Biscuit glides overhead with Pipi on his back; she
// waves. Kirito dives past them into the blue; the camera tilts down following him. God rays, silt. N10: "You could stay..."
import * as K from '/core/kit.js'; import { castUW, hipsAt, RIDE } from '/scenes/lib/c8/cast_uw.js'; import { DIVE } from '/scenes/c8_s36.js'; import { swimK } from '/scenes/lib/c8/uw.js'; import { POSES } from '/scenes/lib/kirito.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const C = castUW(E); const { U, k, p, b, seat, ry } = C; seat.add(p.root); p.root.position.set(0, 0, 0);
  U.beams.grp.children[7].visible = false;   // this shaft flashed a 1-frame white line at f12 (depth-discard gap behind the shark tail)
  camera.fov = 70;
  return { frames: 90, update(f) {
    const t = f / 30; G.uTime.value = 250 + t;
    b.root.position.set(K.lerp(12, 24, f / 89), -3.0, -40.5); b.root.rotation.set(0.22, 0.15, 0.04); b.swim(t * 0.8, 0.7); b.jaw(0.05);
    const wv = K.ease(Math.min(1, Math.max(0, (f - 6) / 10))) * (1 - K.ease((f - 60) / 14)); p.set(RIDE(t, wv)); p.curl('L', 0.9); p.curl('R', 0.2);
    p.face({ smile: 0.8 * wv, open: 0.2 * wv, look: [0.2, -0.6], brow: 0.2 });
    p.root.position.set(0, ry, 0); p.root.updateMatrixWorld(true); { const sp = new THREE.Vector3(); p.root.getWorldPosition(sp); C.fill(sp.add(new THREE.Vector3(1.0, 1.6, 2.6)), 5, '#ffe6c4'); }
    // Kirito: from the entry above, down and forward past the camera
    const u = f / 89; k.set(Object.assign({}, POSES.stand, u < 0.35 ? DIVE : swimK(t * 4, 0.6))); k.curl('L', 0.2); k.curl('R', 0.2);
    k.root.rotation.set(K.lerp(Math.PI * 0.85, Math.PI * 0.62, K.ease(u)), 0.3, 0); k.root.position.set(0, 0, 0);
    hipsAt(k, new THREE.Vector3(21.5 + 1.2 * u, -2.4 - 6.2 * K.ease(u), -39.5 - 2.5 * u)); k.face({ brow: 0.04, open: 0.9 });
    const cu = K.ease(f / 89); camera.position.set(K.lerp(23.2, 24.4, cu), K.lerp(-2.3, -6.0, cu), K.lerp(-35.8, -35.0, cu)); camera.lookAt(K.lerp(19, 22.5, cu), K.lerp(-2.6, -8.4, cu), K.lerp(-41.5, -41.5, cu)); camera.updateMatrixWorld(); U.update(t, camera);
  } };
}
