// c8 s41 (78.4-80.3 s, 57 f): close on Kirito, low, 50 mm (her eyeline). Level brows, the hint of a smile in the eyes:
// "First you learn to stand." (kirito_09 from f 6). A small nod on "stand". Static. Bubbles, silt.
import * as K from '/core/kit.js'; import { kMouth } from '/scenes/lib/c8/kmouth.js'; import { LIPS8 } from '/scenes/lib/c8/lips_c8.js'; import { castUW, P0, shelf } from '/scenes/lib/c8/cast_uw.js'; import { pair } from '/scenes/c8_s40.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G } = E; const C = castUW(E); const { U, k, p, b } = C; shelf(scene); C.fill(new THREE.Vector3(P0.x + 0.2, P0.y + 1.6, P0.z + 2.2)); b.root.visible = false; camera.fov = 28;
  return { frames: 57, update(f) {
    const t = f / 30; G.uTime.value = 259.8 + t; pair(C, t);
    const nod = f > 30 && f < 46 ? Math.sin((f - 30) / 16 * Math.PI) * 0.12 : 0; k.J.neck.rotation.x += 0.05 + nod;
    k.face({ brow: 0.0, open: 0.85, lookX: 0.35, lookY: -0.45, blink: f == 22 || f == 23 ? 1 : 0 }); { const Lm = LIPS8.kirito_09, im = f - 6; kMouth(k, im >= 0 && im < Lm.length ? Lm[im] : 0); } p.face({ smile: 0.3, look: [-0.3, 0.6], brow: 0.3 });
    const h = new THREE.Vector3(); k.J.head.getWorldPosition(h);
    camera.position.set(h.x + 1.3, h.y - 0.55, h.z + 1.0); camera.lookAt(h.x, h.y + 0.05, h.z); camera.updateMatrixWorld(); U.update(t, camera);
  } };
}
