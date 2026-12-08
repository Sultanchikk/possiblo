// c5 s20 (2.6 s): CU on Kai's hand over the drawing, 85 mm, low side angle, slow push-in. The hand shakes; sand on his fingers.
// (KAI2 continues over it, off his lips.)
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; const { THREE } = K; const FPS = 30;
export async function build(E) {
  const { scene, camera, G } = E; const C = C5.cave(E); const S = C5.sand(scene); const tip0 = S.draw(1, 0.5); const F = C5.finger(scene); F.rotation.y = Math.PI;
  G.uPL.value[6].set(C5.SAND[0] - 0.8, 0.5, C5.SAND[2] + 0.2); G.uPLc.value[6].set(K.hex('#ffb35a')); G.uPLr.value[6] = 2.2;
  camera.fov = 16;
  return { frames: 78, update(f) {
    const t = f / FPS; G.uTime.value = t; C.update(t);
    const tr = 0.004 * (Math.sin(t * 43) + 0.7 * Math.sin(t * 71 + 1.3)), tr2 = 0.003 * Math.sin(t * 57 + 0.4);
    F.position.set(tip0.x + tr, 0.05 + tr2, tip0.z + 0.04); F.rotation.set(0.12 + tr * 4, Math.PI, tr2 * 6);
    const p = K.ease(t / 2.6); camera.position.set(tip0.x - 1.15 + 0.15 * p, 0.26, tip0.z + 0.45 - 0.05 * p); camera.lookAt(tip0.x, 0.06, tip0.z + 0.08); camera.updateMatrixWorld();
  } };
}
