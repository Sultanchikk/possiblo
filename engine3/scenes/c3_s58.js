// c3 s58 (2.1 s): close on Kirito, low, slow push-in. A real smile, the first one (kid face: eyes squeeze up). K5 "I'll show you. Promise."
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown, seatAt, EDGE, WALLX } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K; import { sandDrawing } from '/scenes/lib/c3/sand.js';
export async function build(E) {
  const S = caveSet(E, 's58', { kid: 'edge', toa: 'edge', focus: [EDGE[0], 0, EDGE[2] - 1] });
  const D = [EDGE[0] + 0.5, 0.0, EDGE[2] - 0.9];                                       // the drawing on the wet sand between them
  S.k.root.position.set(D[0] - 0.62, 0, D[2]); S.k.root.rotation.y = Math.PI / 2; S.k.set(KIDP.sand); sitDown(S.k);
  S.t.root.position.set(D[0] + 0.62, 0, D[2]); S.t.root.rotation.y = -Math.PI / 2; S.t.set(POSES.sitCross); sitDown(S.t, 0, 0.1); E.scene.updateMatrixWorld(true);
  S.k.set(Object.assign({}, KIDP.sand, { spine: [0.45, 0, 0], shR: [-1.15, 0, -0.25], elR: [-0.15, 0, 0] })); sitDown(S.k); E.scene.updateMatrixWorld(true); const w = S.k.J.wrR.getWorldPosition(new THREE.Vector3()); const DC = [w.x + 0.12, 0, w.z], SD = sandDrawing(E.scene, DC, 1.0); S.k.set(KIDP.sand); sitDown(S.k); SD.reveal(1);
  const H = S.head(S.k, 0.02);
  return { frames: 63, update(f) {
    const z = 1.0 - 0.15 * K.ease(f / 62); S.update(f, { k: { sad: 0, lookX: 0.5, open: 0.9 - 0.4 * K.ease(Math.min(1, f / 20)) } }); S.cam([H.x + z * 0.8, H.y - 0.12, H.z + z * 0.6], [H.x, H.y, H.z], 30, D);
  } };
}
