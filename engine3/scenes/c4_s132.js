// c4 s132 — MS, 50 mm, track down. Biscuit nudges Pipi down with its nose.
import * as K from '/core/kit.js'; import { bottom } from '/scenes/lib/c4/bottom5.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; import { megalodon } from '/scenes/lib/creatures.js'; import { onShark } from '/scenes/lib/c4/duel4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) { const { camera, scene } = E; const B = bottom(E, { hero: null, snow: [0, 6, 0] }); const p = tribe4(scene, 'pipi'); p.root.scale.setScalar(0.86); const S = megalodon(scene); const A = { S }; const NV = new THREE.Vector3();
  const eye = E.addHalos([[0, 0, 0]], { size: 0.35, minPx: 5, col: '#ffc46a', intensity: 0 });
  const n = E.G.uNPL.value; E.G.uPLc.value[n].set(K.hex('#ffb060')); E.G.uPLr.value[n] = 5; E.G.uNPL.value = n + 1;
  return { frames: 72, update(f) { const t = 73 + f / 30, u = f / 71, y = 8 - 3 * u; B.update(t); const bump = Math.max(0, Math.sin(t * 3)) * 0.12;
    p.set({ shR: [-1.2 + 0.4 * Math.sin(t * 6), 0, 0.6], elR: [-0.3, 0, 0], shL: [-0.6, 0, -0.5], elL: [-0.3, 0, 0], hipL: [-0.3, 0, -0.1], hipR: [-0.1, 0, 0.1], knL: [0.5, 0, 0], knR: [0.4, 0, 0], spine: [-0.1, 0, 0] });
    p.root.position.set(0, y - bump, 0); p.root.rotation.set(0.1, 0.6, 0); p.face({ open: 0.15, smile: 0.9, brow: -0.2, look: [0.3, 0.4] });
    // nose just above Pipi's back, pointing down
    S.root.position.set(0, 0, 0); S.root.rotation.set(0, 0.6, -0.55, 'YXZ'); S.swim(t * 0.3, 0.1); S.jaw(0); S.root.updateMatrixWorld(true); NV.set(0.475 * 18, 0, 0); S.root.localToWorld(NV);
    S.root.position.set(0.05 - NV.x, y + 1.0 - bump * 0.5 - NV.y, 0.1 - NV.z); S.root.updateMatrixWorld(true);
    const e = onShark(A, 0.405, 0.022, 0.057); eye.position.copy(e); E.G.uPL.value[n].copy(e);
    camera.fov = FOV(50); camera.position.set(3.2, y + 0.6, 8.5); camera.lookAt(-0.6, y + 1.3, 0); camera.updateMatrixWorld(); } }; }
