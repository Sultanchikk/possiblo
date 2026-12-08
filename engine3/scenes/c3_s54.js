// c3 s54 (1.4 s): insert, long lens, static. His fingertip touches the drawn sun's rays. M4b "Nobody down here has."
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown, seatAt, EDGE, WALLX } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K; import { sandDrawing } from '/scenes/lib/c3/sand.js';
export async function build(E) {
  const S = caveSet(E, 's54', { kid: 'edge', toa: 'edge', focus: [EDGE[0], 0, EDGE[2] - 1] });
  const D = [EDGE[0] + 0.5, 0.0, EDGE[2] - 0.9];                                       // the drawing on the wet sand between them
  S.k.root.position.set(D[0] - 0.62, 0, D[2]); S.k.root.rotation.y = Math.PI / 2; S.k.set(KIDP.sand); sitDown(S.k);
  S.t.root.position.set(D[0] + 0.62, 0, D[2]); S.t.root.rotation.y = -Math.PI / 2; S.t.set(POSES.sitCross); sitDown(S.t, 0, 0.1); E.scene.updateMatrixWorld(true);
  S.k.set(Object.assign({}, KIDP.sand, { spine: [0.45, 0, 0], shR: [-1.15, 0, -0.25], elR: [-0.15, 0, 0] })); sitDown(S.k); E.scene.updateMatrixWorld(true); const w = S.k.J.wrR.getWorldPosition(new THREE.Vector3()); const DC = [w.x + 0.12, 0, w.z], SD = sandDrawing(E.scene, DC, 1.0); S.k.set(KIDP.sand); sitDown(S.k); SD.reveal(1);
  return { frames: 42, update(f) {
    const a = K.ease(Math.min(1, f / 20)); S.t.set(Object.assign({}, POSES.sitCross, { spine: [0.7 * a, 0, 0], shL: [-1.2 - 0.3 * a, 0, 0.1], shR: [-1.2 - 0.3 * a, 0, -0.1], elL: [-0.1, 0, 0], elR: [-0.1, 0, 0] })); sitDown(S.t, 0, 0.1); S.t.root.position.x = DC[0] + 0.62; S.t.root.position.z = DC[2] - 0.05; S.k.set(Object.assign({}, KIDP.sand, { shR: [0.3, 0, 0.35], elR: [-0.4, 0, 0] })); sitDown(S.k);
    S.update(f, { t: { look: [0, -0.8] } }); S.cam([DC[0] + 0.15, 0.6, DC[2] - 0.55], [DC[0], 0.02, DC[2]], 28, DC);
  } };
}
