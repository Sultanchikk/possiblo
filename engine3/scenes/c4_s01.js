// c4 s01 — WS, low at the water line, side, 28 mm, slow push-in. The cave-mouth ledge over black water. Nalu ties a stone to Kirito's waist.
import * as K from '/core/kit.js'; import { ledge, KID, NP } from '/scenes/lib/c4/ledge1.js'; import { UP } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
export async function build(E) {
  const { camera } = E; const W = ledge(E);
  return { frames: 54, update(f) { const t = 1 + f / 30, u = K.ease(f / 53);
    const tug = 0.06 * Math.max(0, Math.sin(t * 5.5));
    const nal = { pose: Object.assign({}, NP.kneelTie, { shL: [-1.25 + tug, 0, 0.3], shR: [-1.25 + tug, 0, -0.3], spine: [0.3 - tug, 0, 0] }) };
    camera.fov = 2 * Math.atan(12 / 28) * 180 / Math.PI * 0.82; camera.position.set(KID.x + 1.2 - 0.25 * u, -0.08, KID.z + 2.6 - 0.45 * u); camera.lookAt(KID.x + 0.25, 0.62, KID.z); camera.updateMatrixWorld();
    W.update(t, camera, { kid: { pose: UP.stand }, nal }); W.k.face({ open: 0.05, lookX: 0.6, lookY: -0.4 }); } };
}
