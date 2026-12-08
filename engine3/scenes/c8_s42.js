// c8 s42 (80.3-84.6 s, 129 f): two-shot, slightly closer, 50 mm. Pipi: "How long does that take?" (pipi_04 from f 6);
// Kirito: "For me? Four months." (kirito_10 from f 66) with a small shrug. Biscuit glides past behind them. Very slow push-in.
// Chalk in post under them: "STAND-UP: 4 MONTHS" (TRACK 'mid' = the point between them, for the overlay).
import * as K from '/core/kit.js'; import { kMouth } from '/scenes/lib/c8/kmouth.js'; import { castUW, P0, shelf } from '/scenes/lib/c8/cast_uw.js'; import { pair, lip } from '/scenes/c8_s40.js'; import { track } from '/scenes/lib/c8/anim.js';
import { LIPS8 } from '/scenes/lib/c8/lips_c8.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G } = E; const C = castUW(E); const { U, k, p, b } = C; shelf(scene); C.fill(new THREE.Vector3(P0.x + 0.2, P0.y + 1.6, P0.z + 2.2)); camera.fov = 34;
  return { frames: 129, update(f) {
    const t = f / 30; G.uTime.value = 261.7 + t; pair(C, t);
    b.root.position.set(K.lerp(P0.x - 22, P0.x + 14, Math.min(1, Math.max(0, (f - 20) / 105))), P0.y + 1.5, P0.z - 11); b.root.rotation.set(0, 0.05, 0); b.swim(t * 0.8, 0.6);
    const sh = f > 70 && f < 92 ? Math.sin((f - 70) / 22 * Math.PI) : 0; k.J.shL.rotation.z += -0.25 * sh; k.J.shR.rotation.z += 0.25 * sh; 
    const sm = K.ease((f - 95) / 15); k.face({ brow: 0.0, open: 1 - 0.25 * sm, lookX: 0.4, lookY: -0.45, blink: f == 60 || f == 61 ? 1 : 0 }); { const Lm = LIPS8.kirito_10, im = f - 66; kMouth(k, im >= 0 && im < Lm.length ? Lm[im] : 0); }
    p.face({ open: lip(LIPS8.pipi_04, f - 6), smile: f > 100 ? 0.4 + 0.4 * K.ease((f - 100) / 15) : 0.2, brow: f > 66 && f < 100 ? 0.6 : 0.3, look: [-0.3, 0.6], blink: f == 40 || f == 41 ? 1 : 0 });
    if (f % 11 === 2) { const h = new THREE.Vector3(); p.J.head.getWorldPosition(h); U.emit(h.add(new THREE.Vector3(-0.1, 0.02, 0.06)), 2, { t0: t, dur: 0.05, size: 0.016, spread: 0.03 }); }
    const u = K.ease(f / 128); camera.position.set(P0.x - 0.15, P0.y + 0.15, P0.z + K.lerp(2.6, 2.25, u)); camera.lookAt(P0.x - 0.15, P0.y + 0.45, P0.z); camera.updateMatrixWorld(); U.update(t, camera);
    track('mid', f, new THREE.Vector3(P0.x - 0.15, P0.y - 0.55, P0.z), camera);
  } };
}
