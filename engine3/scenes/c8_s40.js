// c8 s40 (76.4-78.4 s, 60 f): two-shot underwater, warm light from above, 35 mm, camera low. Pipi, treading water in front of Kirito,
// looks up at him: "Will you teach me the punch?" (pipi_03 from f 12). Slow push-in. Bubbles.
import * as K from '/core/kit.js'; import { castUW, hipsAt, P0, shelf } from '/scenes/lib/c8/cast_uw.js'; import { treadK } from '/scenes/lib/c8/uw.js'; import { POSES } from '/scenes/lib/kirito.js';
import { LIPS8 } from '/scenes/lib/c8/lips_c8.js'; const { THREE } = K;
export function pair(C, t, o = {}) {   // shared two-shot staging for s40-s42
  const { k, p } = C;
  k.set(Object.assign({}, POSES.stand, treadK(t))); k.curl('L', 0.3); k.curl('R', 0.3); k.root.rotation.set(0, Math.PI / 2 - 0.35, 0); k.root.position.set(0, 0, 0);
  hipsAt(k, new THREE.Vector3(P0.x - 0.75, P0.y + Math.sin(t * 2.2) * 0.03, P0.z));
  p.set(treadK(t * 1.3 + 1)); p.curl('L', 0.3); p.curl('R', 0.3); p.root.rotation.set(0, -Math.PI / 2 + 1.0, 0); p.root.position.set(0, 0, 0);
  hipsAt(p, new THREE.Vector3(P0.x + 0.25, P0.y + 0.4 + Math.sin(t * 2.8 + 1) * 0.04, P0.z + 0.15));
  const pn = o.pn ?? -0.18; p.J.neck.rotation.set(pn, 0, 0); p.J.head.rotation.set(pn * 0.5, 0, 0);   // absolute: treadK does not reset these      // looking up at him (tribe: negative x = chin up)
  k.J.neck.rotation.set(o.kn ?? -0.1, 0, 0); k.J.head.rotation.set(0, 0, 0);
}
export const lip = (L, i) => i >= 0 && i < L.length ? L[i] : 0;
export async function build(E) {
  const { scene, camera, G } = E; const C = castUW(E); const { U, k, p, b } = C; shelf(scene); C.fill(new THREE.Vector3(P0.x + 0.2, P0.y + 1.6, P0.z + 2.2)); b.root.visible = false; camera.fov = 44;
  return { frames: 60, update(f) {
    const t = f / 30; G.uTime.value = 257.8 + t; pair(C, t);
    p.face({ open: lip(LIPS8.pipi_03, f - 12), smile: 0.25, brow: 0.35, look: [-0.3, 0.6], blink: f == 50 || f == 51 ? 1 : 0 }); k.face({ brow: 0.02, open: 1, lookX: 0.4, lookY: -0.5 });
    if (f % 10 === 3) { const h = new THREE.Vector3(); p.J.head.getWorldPosition(h); U.emit(h.add(new THREE.Vector3(-0.1, 0.02, 0.06)), 2, { t0: t, dur: 0.05, size: 0.016, spread: 0.03 }); }
    const u = K.ease(f / 59); camera.position.set(P0.x - 0.1, P0.y + 0.05, P0.z + K.lerp(3.6, 3.1, u)); camera.lookAt(P0.x - 0.15, P0.y + 0.4, P0.z); camera.updateMatrixWorld(); U.update(t, camera);
  } };
}
