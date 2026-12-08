// c3 s55 (2.4 s): two-shot, knee height, normal lens, static. Toa looks up from the sand. T2 "Is it hot? Like the lamp?"
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown, seatAt, EDGE, WALLX } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K; import { sandDrawing } from '/scenes/lib/c3/sand.js';
export async function build(E) {
  const S = caveSet(E, 's55', { kid: 'edge', toa: 'edge', focus: [EDGE[0], 0, EDGE[2] - 1] });
  const D = [EDGE[0] + 0.5, 0.0, EDGE[2] - 0.9];                                       // the drawing on the wet sand between them
  S.k.root.position.set(D[0] - 0.62, 0, D[2]); S.k.root.rotation.y = Math.PI / 2; S.k.set(KIDP.sand); sitDown(S.k);
  S.t.root.position.set(D[0] + 0.62, 0, D[2]); S.t.root.rotation.y = -Math.PI / 2; S.t.set(POSES.sitCross); sitDown(S.t, 0, 0.1); E.scene.updateMatrixWorld(true);
  S.k.set(Object.assign({}, KIDP.sand, { spine: [0.45, 0, 0], shR: [-1.15, 0, -0.25], elR: [-0.15, 0, 0] })); sitDown(S.k); E.scene.updateMatrixWorld(true); const w = S.k.J.wrR.getWorldPosition(new THREE.Vector3()); const DC = [w.x + 0.12, 0, w.z], SD = sandDrawing(E.scene, DC, 1.0); S.k.set(KIDP.sand); sitDown(S.k); SD.reveal(1);
  return { frames: 72, update(f) {
    const up = K.ease(Math.min(1, f / 12)); S.t.J.neck.rotation.x = 0.35 * (1 - up); S.update(f, { t: { look: [-0.6, -0.5 + 0.6 * up] }, k: { lookX: 0.6 } }); S.cam([D[0], 0.45, D[2] + 2.3], [D[0], 0.42, D[2]], 40, D);
  } };
}
