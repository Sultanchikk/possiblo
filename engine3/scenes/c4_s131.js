// c4 s131 — POV up into the dark, 50 mm, static. A tiny shape sinking toward him: Pipi (6), cheeks puffed, waving; Biscuit's eye behind. M18.
import * as K from '/core/kit.js'; import { bottom } from '/scenes/lib/c4/bottom5.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) { const { camera, scene } = E; const B = bottom(E, { hero: null, snow: [0, 8, 0] }); const p = tribe4(scene, 'pipi'); p.root.scale.setScalar(0.86);
  const eye = E.addHalos([[0, 0, 0]], { size: 0.6, minPx: 6, col: '#ffc46a', intensity: 1.2 }), lamp = E.addHalos([[0, 0, 0]], { size: 1.4, minPx: 8, col: '#ff9a40', intensity: 0.25 });
  const n = E.G.uNPL.value; E.G.uPLc.value[n].set(K.hex('#ffb060')); E.G.uPLr.value[n] = 6; E.G.uNPL.value = n + 1;
  return { frames: 78, update(f) { const t = 70 + f / 30, u = f / 77; B.update(t); const y = 9.5 - 3 * u;
    p.set({ shR: [-2.8 + 0.35 * Math.sin(t * 8), 0, 0.3], elR: [-0.4, 0, 0], shL: [-0.4, 0, -0.5], hipL: [-0.4, 0, 0], hipR: [0.2, 0, 0], knL: [0.6, 0, 0], knR: [0.3, 0, 0] }); p.root.position.set(0.3, y, -0.2); p.root.rotation.set(0.5, 0.3, 0.1);
    p.face({ open: 0, smile: 0.4, brow: -0.1, look: [0, -0.6], tense: 1 });
    eye.position.set(1.3, y + 4.5, -1.5); lamp.position.copy(eye.position); E.G.uPL.value[n].set(1.0, y + 2.5, -1.0);
    camera.fov = FOV(50); camera.position.set(0, 1.7, 0.2); camera.up.set(0, 0, -1); camera.lookAt(0.3, 9, -0.3); camera.updateMatrixWorld(); } }; }
