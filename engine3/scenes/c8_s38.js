// c8 s38 (71.6-73.8 s, 66 f): medium, underwater, 35 mm. Kirito slows and turns, treading water; behind, Biscuit glides past; Pipi has
// slid off his back and swims to Kirito, bubbles from her mouth. Static. N10 ends: "...with one hand."
import * as K from '/core/kit.js'; import { castUW, hipsAt, P0 } from '/scenes/lib/c8/cast_uw.js'; import { swimK, treadK } from '/scenes/lib/c8/uw.js'; import { POSES } from '/scenes/lib/kirito.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G } = E; const C = castUW(E); const { U, k, p, b } = C; C.fill(new THREE.Vector3(P0.x + 0.5, P0.y + 1.8, P0.z + 2.5), 6); camera.fov = 44;
  for (let i = 0; i < 8; i++) U.emit(new THREE.Vector3(0, 0, 0), 0);
  return { frames: 66, update(f) {
    const t = f / 30; G.uTime.value = 253 + t;
    b.root.position.set(K.lerp(P0.x - 16, P0.x + 6, f / 65), P0.y + 1.2, P0.z - 9); b.root.rotation.set(0, 0.08, 0); b.swim(t * 0.8, 0.7);
    // Kirito: last stroke, glide, then upright treading and turning toward her (+x)
    const s = K.ease(Math.min(1, f / 30)); const P = s < 1 ? swimK(t * 4, s) : treadK(t); k.set(Object.assign({}, POSES.stand, s < 1 ? Object.fromEntries(Object.entries(swimK(t * 4, s)).map(([n, v]) => [n, v.map((x, i) => x * (1 - s) + (treadK(t)[n] || [0, 0, 0])[i] * s)])) : P));
    k.curl('L', 0.3); k.curl('R', 0.3); k.root.rotation.set(K.lerp(1.3, 0, s), K.lerp(-0.4, Math.PI / 2 - 0.3, K.ease((f - 10) / 40)), 0); k.root.position.set(0, 0, 0);
    hipsAt(k, new THREE.Vector3(P0.x - 0.7 + 0.6 * (1 - s), P0.y + Math.sin(t * 2) * 0.03, P0.z)); k.face({ brow: 0.03, open: 1, lookX: 0.4 });
    // Pipi: swims in from the back right toward his front
    const v = K.ease(f / 65); p.set(swimK(t * 5, 0)); p.curl('L', 0.2); p.curl('R', 0.2);
    p.root.rotation.set(1.25 - 0.9 * v, -Math.PI / 2 - 0.5 + 0.3 * v, 0); p.root.position.set(0, 0, 0); hipsAt(p, new THREE.Vector3(K.lerp(P0.x + 3.4, P0.x + 0.7, v), P0.y + 0.6 - 0.6 * v, K.lerp(P0.z - 3.2, P0.z, v)));
    p.face({ smile: 0.6, look: [-0.5, 0.2], brow: 0.2 });
    if (f % 9 === 0) { const h = new THREE.Vector3(); p.J.head.getWorldPosition(h); U.emit(h.add(new THREE.Vector3(-0.08, 0.05, 0.08)), 3, { t0: t, dur: 0.1, size: 0.018, spread: 0.04 }); }
    camera.position.set(P0.x + 0.6, P0.y - 0.3, P0.z + 4.6); camera.lookAt(P0.x + 0.3, P0.y + 0.1, P0.z - 0.5); camera.updateMatrixWorld(); U.update(t, camera);
  } };
}
