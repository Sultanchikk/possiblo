// TEST SCENE (bx-sets): set gym_nana (lib/set_gym_nana.js). 6 shots of 2 s, no orbits, look-down under 45 degrees with standing cards;
// the one straight-down shot uses top-view drawings (docs/STYLE.md).
// A: evening, wide from the door corner: bag, ring, windows with the low sun on the boards (c02_s002).
// B: night, low beside the ring: one bulb over the canvas, street light through the window, Kirito alone at the bag (c05 night training).
// C: day, slow push toward the far wall: posters, the dusty photo being wiped, the calendar (c06/c11 photo beats).
// D: radio insert on the sill, the needle drifts and the volume knob turns (c02 radio).
// E: floor-level macro: the coin on the boards (coin beats).
// F: straight down over the floor between bag and ring, top views of Kirito and Nana (c03 drills from above).
import * as K from '/core/kit.js'; import { gymNana } from '/scenes/lib/set_gym_nana.js'; import { focusOn, topView, clipCheck } from '/scenes/lib/set_kit.js';
export const SHOTS = 6, SEG = 60;

export async function build(E) {
  const { camera } = E, A = gymNana(E, { time: 'evening', coin: true }), a = A.anchors;
  const kir = A.person({ opts: { pose: 'guard', turn: 0.4, bottom: 'pants', face: 'level', faceOver: { blink: true, mouth: 'grim' } }, pos: [a.bag[0] + 0.75, a.bag[2] + 0.45] });
  const nana = A.person({ opts: { pose: 'relaxed', kid: true, noBolt: true, badge: false, col: { h: '#7a6a5a', hL: '#9a8a78', hS: '#5a4a3e', hD: '#40352c', lining: '#30261f', accent: '#7a6a5a', pants: '#3a3440', pantsL: '#4a4450', pantsS: '#2a2430', pantsD: '#1c1820' } }, pos: [a.stool[0] + 0.2, a.stool[2] + 0.3], sM: 0.2 });
  const kT = topView(E, { opts: { pose: 'guard', heading: 0.4, light: 1 }, pos: [kir.card.position.x, kir.card.position.z] });
  const nT = topView(E, { sM: 0.2, opts: { pose: 'relaxed', heading: -2.2, col: { h: '#7a6a5a', hL: '#9a8a78', hS: '#5a4a3e', hD: '#40352c', pants: '#3a3440', pantsS: '#2a2430' } }, pos: [nana.card.position.x, nana.card.position.z] });
  let cur = -1;
  return { frames: SHOTS * SEG, update(f) {
    const s = Math.floor(f / SEG), u = (f % SEG) / (SEG - 1), t = f / 30, e = K.ease(u);
    if (s !== cur) { cur = s; const kp = s === 5 ? [-1.15, 0.45] : [a.bag[0] + 0.75, a.bag[2] + 0.45], np = s === 5 ? [-0.15, 1.15] : [a.stool[0] + 0.2, a.stool[2] + 0.3];
      kir.place(...kp); kT.place(...kp); nana.place(...np); nT.place(...np); A.setTime(['evening', 'night', 'day', 'evening', 'evening', 'day'][s]); A.photo({ dust: 1, wipe: 0 }); A.door(s === 0 ? 0.35 : 0); }
    let tgt = [kir.card.position.x, 1.1, kir.card.position.z]; camera.up.set(0, 1, 0); nana.card.visible = s === 0 || s === 5;
    A.bag.set(Math.sin(t * 2.2) * 0.05 * (s === 1 ? 1 : 0.3), Math.cos(t * 1.7) * 0.03);
    if (s === 0) { camera.fov = 52; camera.position.set(K.lerp(-4.0, -3.7, e), 1.55, 2.7); camera.lookAt(0.8, 0.9, -1.4); tgt = [a.bag[0], 1.1, a.bag[2]]; }
    else if (s === 1) { camera.fov = 42; camera.position.set(K.lerp(-0.2, -0.45, e), 0.75, 2.55); camera.lookAt(-1.9, 1.0, -0.4); }
    else if (s === 2) { camera.fov = 40; camera.position.set(-1.05, 1.62, K.lerp(0.0, 2.1, e)); camera.lookAt(-1.25, 1.62, 3.2); tgt = a.photo; A.photo({ wipe: Math.min(1, Math.max(0, u * 1.4 - 0.2)) }); A.calendar(Math.floor(u * 12)); }
    else if (s === 3) { camera.fov = 30; const r = a.radio; camera.position.set(r[0] + K.lerp(0.25, 0.18, e), r[1] + 0.12, r[2] + 0.7); camera.lookAt(r[0], r[1], r[2]); tgt = r; A.radio({ needle: 0.3 + 0.25 * e, knob: e }); }
    else if (s === 4) { camera.fov = 34; const c = a.coin; camera.position.set(c[0] + 0.05 + K.lerp(-0.1, -0.08, e), 0.04, c[2] + 0.1); camera.lookAt(c[0] + 0.05, 0.0, c[2] - 0.02); tgt = [c[0] + 0.05, 0.006, c[2] - 0.02]; }
    else { camera.fov = 50; const cx = -0.7, cz = 0.75; camera.position.set(cx + 0.02, K.lerp(2.45, 2.3, e), cz + 0.01); camera.up.set(0, 0, -1); camera.lookAt(cx, 0, cz); tgt = [cx, 0, cz]; }
    camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    kT.show(camera, kir); if (s === 0 || s === 5) nT.show(camera, nana); else nT.card.visible = false;
    kir.face(camera); nana.face(camera); A.update(t); clipCheck(E.scene, [{ P: kir, name: 'kirito' }, { P: nana, name: 'nana' }], { label: 'f' + f }); focusOn(E, ...tgt);
  } };
}
