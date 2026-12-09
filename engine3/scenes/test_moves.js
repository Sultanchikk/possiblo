// Motion test for lib/moves2d.js: a sparring sequence on the rig (profile and 3/4 side by side) with the verbs' timing.
import { card } from '/scenes/lib/flat2d.js'; import { drawKiritoHoodie } from '/scenes/lib/kirito2d_hoodie.js'; import { act } from '/scenes/lib/moves2d.js';
const SEQ = [[0, 'guard'], [0.5, 'bounce', { dur: 0.9 }], [1.5, 'jab'], [2.1, 'jab'], [2.6, 'right_hand'], [3.5, 'slip'], [4.1, 'counter'], [4.9, 'duck'], [5.6, 'hook'],
  [6.3, 'roll_under'], [7.1, 'breathe_in'], [7.6, 'tilt_head'], [8.2, 'knockdown'], [9.6, 'get_up'], [11.2, 'film_phone'], [12.0, 'shine_penlight']];
export async function build(E) {
  const { scene, camera, INK, GLOW } = E; INK.on = false; GLOW.on = false; const HM = 9, A = act(SEQ);
  const draw = t => (g, W, H) => { g.fillStyle = '#cfc6dc'; g.fillRect(0, 0, W, H); const o = A.at(t), s = H * 0.075, foot = 1 + 5.55 * 0.95;
    g.fillStyle = '#2a2236'; g.font = `bold ${H * 0.03}px Helvetica`; g.fillText(`${t.toFixed(2)} s  ${SEQ.filter(q => q[0] <= t).pop()[1]}`, W * 0.03, H * 0.06);
    for (const [cx, turn] of [[W * 0.3, 1], [W * 0.7, 0.55]]) { g.fillStyle = 'rgba(40,20,60,0.25)'; g.fillRect(cx - 3 * s, H * 0.92, 6 * s, 3);
      drawKiritoHoodie(g, cx, H * 0.92 - foot * s, s, { bottom: 'pants', glove: '#3a2466', face: 'level', ...o, turn: turn + o.turn, faceOver: o.faceOver }); } };
  const C = card(scene, 16, HM, draw(0), { pos: [0, 0, 0], ppm: 120 });
  camera.fov = 40; camera.position.set(0, 0, HM / 2 / Math.tan(20 * Math.PI / 180)); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
  return { frames: 390, update(f) { C.userData.redraw(draw(f / 30)); } };
}
