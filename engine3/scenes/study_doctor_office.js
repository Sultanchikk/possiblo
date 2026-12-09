// TEST SCENE (bx-sets): set doctor_office (lib/set_doctor_office.js). Kirito (stand-in pose: sitting) in the exam chair, a small
// stand-in for Nana in the doorway. 4 shots of 2.5 s, no orbits, look-down under 45 degrees (docs/STYLE.md):
// A: low, facing Kirito; the bright doorway far behind with Nana soft in it (c10_s019, c10_s014e).
// B: over Kirito's shoulder toward the chart wall, slow push (c10_s016, c10_s017).
// C: his POV pans from the plant to the red extinguisher; the room is grey, the plant floods green, then the extinguisher pops red (c10_s014c-d).
// D: wide from the door corner: chart, window, desk, calendar (c10_s002, c09_s031).
import * as K from '/core/kit.js'; import { doctorOffice } from '/scenes/lib/set_doctor_office.js'; import { focusOn, clipCheck } from '/scenes/lib/set_kit.js';
export const SHOTS = 4, SEG = 75;

export async function build(E) {
  const { camera } = E, A = doctorOffice(E), ch = A.anchors.chair, dw = A.anchors.doorway;
  const kir = A.person({ opts: { pose: 'sit', turn: -0.45, back: false, bottom: 'pants', face: 'level', faceOver: { blink: true, mouth: 'grim' } }, pos: [ch[0], ch[2] + 0.02] });
  const nana = A.person({ opts: { pose: 'relaxed', kid: true, noBolt: true, badge: false, col: { h: '#7a6a5a', hL: '#9a8a78', hS: '#5a4a3e', hD: '#40352c', lining: '#30261f', accent: '#7a6a5a', pants: '#3a3440', pantsL: '#4a4450', pantsS: '#2a2430', pantsD: '#1c1820' } }, pos: [dw[0], dw[2] + 0.5], sM: 0.2, tint: [0.75, 0.78, 0.85] });
  A.seat(kir); let satState = -1;
  return { frames: SHOTS * SEG, update(f) {
    const s = Math.floor(f / SEG), u = (f % SEG) / (SEG - 1), t = f / 30, e = K.ease(u);
    let tgt = [ch[0], 1.1, ch[2]];
    const back = s === 1 || s === 3; kir.opts.back = back; nana.card.visible = s === 0;
    if (s === 0) { camera.fov = 40; camera.position.set(0.15, 0.55, K.lerp(-1.3, -1.1, e)); camera.lookAt(0.2, 1.0, 2.5); }
    else if (s === 1) { camera.fov = 38; camera.position.set(K.lerp(0.5, 0.45, e), 1.45, K.lerp(1.55, 1.3, e)); camera.lookAt(0, 1.35, -2.5); tgt = [0, 1.45, -2.5]; }
    else if (s === 2) { camera.fov = 45; const a = K.lerp(0.75, -0.7, K.ease(Math.min(1, u * 1.3))); camera.position.set(ch[0], 1.25, ch[2]); camera.lookAt(ch[0] - Math.sin(a) * 3, 1.05, ch[2] - Math.cos(a) * 3); tgt = [ch[0] - Math.sin(a) * 2.5, 1, ch[2] - Math.cos(a) * 2.5]; }
    else { camera.fov = 50; camera.position.set(K.lerp(1.6, 1.4, e), 1.7, 2.2); camera.lookAt(-0.6, 1.0, -1.2); tgt = [0, 1.0, 0.3]; }
    const want = s === 2 ? (u < 0.35 ? 0 : u < 0.75 ? 1 : 2) : 3;
    if (want !== satState) { satState = want; A.saturate(want === 3 ? { '*': 1, plant: 1, extinguisher: 1 } : { '*': 0, plant: want >= 1 ? 1 : 0, extinguisher: want >= 2 ? 1 : 0 }); }
    kir.card.visible = s !== 2;
    camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    if (back !== kir._back) { kir._back = back; kir.redraw(); }
    kir.face(camera); nana.face(camera); A.update(t); clipCheck(E.scene, [{ P: kir, name: 'kirito' }, { P: nana, name: 'nana' }], { skip: A.chairCards, label: 'f' + f }); focusOn(E, ...tgt);
  } };
}
