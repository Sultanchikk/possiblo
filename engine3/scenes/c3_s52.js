// c3 s52 (2.6 s): top-down on the wet sand, long lens, static. Kirito's finger draws a sun, a car, an ice cream cone
// (the grooves are drawn in post, following the fingertip). Sound: finger on sand.
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown, seatAt, EDGE, WALLX } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K; import { sandDrawing } from '/scenes/lib/c3/sand.js';
export async function build(E) {
  const S = caveSet(E, 's52', { kid: 'edge', toa: 'edge', focus: [EDGE[0], 0, EDGE[2] - 1] });
  const D = [EDGE[0] + 0.5, 0.0, EDGE[2] - 0.9];                                       // the drawing on the wet sand between them
  S.k.root.position.set(D[0] - 0.62, 0, D[2]); S.k.root.rotation.y = Math.PI / 2; S.k.set(KIDP.sand); sitDown(S.k);
  S.t.root.position.set(D[0] + 0.62, 0, D[2]); S.t.root.rotation.y = -Math.PI / 2; S.t.set(POSES.sitCross); sitDown(S.t, 0, 0.1); E.scene.updateMatrixWorld(true);
  S.k.set(Object.assign({}, KIDP.sand, { spine: [0.45, 0, 0], shR: [-1.15, 0, -0.25], elR: [-0.15, 0, 0] })); sitDown(S.k); E.scene.updateMatrixWorld(true); const w = S.k.J.wrR.getWorldPosition(new THREE.Vector3()); const DC = [w.x + 0.12, 0, w.z], SD = sandDrawing(E.scene, DC, 1.0); SD.reveal(1); const BC = new THREE.Box3().setFromObject(SD.grp).getCenter(new THREE.Vector3()); SD.reveal(0);
  return { frames: 78, update(f) {
    const g = SD.reveal(Math.min(1, f / 70)), tip = g.getWorldPosition(new THREE.Vector3());
    S.k.set(Object.assign({}, KIDP.sand, { spine: [0.45, 0, 0], shR: [-1.15 + 0.08 * Math.sin(f * 0.5), 0, -0.25 + 0.06 * Math.cos(f * 0.5)], elR: [-0.15, 0, 0] })); sitDown(S.k); S.k.setHand('R', { curl: [0, 1.3, 1.4, 1.4], thumb: 0.9 });
    S.update(f, { k: { lookY: -0.8 } }); S.cam([BC.x + 0.18, 1.05, BC.z + 0.04], [BC.x + 0.02, 0, BC.z + 0.02], 34, DC);
  } };
}
