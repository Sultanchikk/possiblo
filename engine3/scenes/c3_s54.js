// c3 s54 (1.4 s): insert, long lens, static. His fingertip touches the drawn sun's rays. M4b "Nobody down here has."
import * as K from '/core/kit.js'; import { caveSet, SPOTS, POOL, WATER_Y, POSES, KIDP, sitDown, seatAt, EDGE, WALLX } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K; import { aim } from '/scenes/lib/c3/nalu.js'; import { sandDrawing } from '/scenes/lib/c3/sand.js';
export async function build(E) {
  const S = caveSet(E, 's54', { kid: 'edge', toa: 'edge', focus: [EDGE[0], 0, EDGE[2] - 1] });
  const D = [EDGE[0] + 0.5, 0.0, EDGE[2] - 0.9];                                       // the drawing on the wet sand between them
  S.k.root.position.set(D[0] - 0.62, 0, D[2]); S.k.root.rotation.y = Math.PI / 2; S.k.set(KIDP.sand); sitDown(S.k);
  S.t.root.position.set(D[0] + 0.62, 0, D[2]); S.t.root.rotation.y = -Math.PI / 2; S.t.set(POSES.sitCross); sitDown(S.t, 0, 0.1); E.scene.updateMatrixWorld(true);
  S.k.set(Object.assign({}, KIDP.sand, { spine: [0.45, 0, 0], shR: [-1.15, 0, -0.25], elR: [-0.15, 0, 0] })); sitDown(S.k); E.scene.updateMatrixWorld(true); const w = S.k.J.wrR.getWorldPosition(new THREE.Vector3()); const DC = [w.x + 0.12, 0, w.z], SD = sandDrawing(E.scene, DC, 1.0); S.k.set(KIDP.sand); sitDown(S.k); SD.reveal(1);
  E.scene.updateMatrixWorld(true); const sun = new THREE.Vector3(); for (let i = 0; i < 18; i++) sun.add(SD.segs[i].getWorldPosition(new THREE.Vector3())); sun.multiplyScalar(1 / 18); sun.y = 0.02;
  const B = Object.assign({}, POSES.sitCross, { spine: [0.55, 0, 0], neck: [0.3, 0, 0] }); S.t.set(B); S.t.root.position.x = sun.x + 0.42; S.t.root.position.z = sun.z + 0.05; sitDown(S.t, 0, 0.1); E.scene.updateMatrixWorld(true);
 const A = aim(S.t, 'L', sun.clone().add(new THREE.Vector3(0.05, 0.04, 0.02)), B), Bq = aim(S.t, 'R', sun.clone().add(new THREE.Vector3(0.05, 0.04, 0.02)), B);
  const near = (A.err < Bq.err ? A : Bq).pose, far = aim(S.t, A.err < Bq.err ? 'L' : 'R', sun.clone().add(new THREE.Vector3(0.3, 0.3, 0)), B).pose, side = A.err < Bq.err ? 'L' : 'R';
  const mix = (a, b, u) => { const o = {}; for (const k in a) o[k] = Array.isArray(a[k]) ? a[k].map((v, i) => v + ((b[k] || a[k])[i] - v) * u) : a[k]; return o; };
  S.k.set(Object.assign({}, KIDP.sand, { shR: [0.3, 0, 0.35], elR: [-0.4, 0, 0] })); sitDown(S.k);
  return { frames: 42, update(f) {
    const a = K.ease(Math.min(1, f / 22)); S.t.set(mix(far, near, a)); S.t.curl(side, 0.35);
    S.update(f, { t: { look: [0, -0.8] } }); S.cam([sun.x + 0.2, 0.55, sun.z - 0.55], [sun.x, 0.02, sun.z], 28, DC);
  } };
}
