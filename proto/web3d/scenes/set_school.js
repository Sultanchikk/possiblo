// set_school: test stills of sets/school.js (bx-fx). t = 0, 1, 2 ... picks a camera from SHOTS.
//#include sets/school.js
K_BLIND = false; K_BAND = false; CALM = 1;   // absorb_touch: real eyes, no head band, calm stance
let CH;
HOME.K = [V3(0.2, 7.5, 0), Math.PI / 2 - 0.2];
KEYS = { K: [[0, P({ LH: [0.03, 0.22, 0.86], RH: [0.03, -0.22, 0.86], twist: 0, lean: 0.03, idle: 1, poleL: [-0.2, 1, -0.4], poleR: [-0.2, -1, -0.4] })], [9, P({ twist: 0, lean: 0.03 })]] };
const SHOTS = [
  [V3(0.6, 2.0, 1.5), V3(-0.2, 20, 1.2), 22, true],        // c03_s001 wide: down the corridor, sun at the far end, Kirito for scale
  [V3(-1.2, 12.6, 0.5), V3(0.6, 9.6, 1.6), 20, false],     // c03_s002 low at the classroom door
  [V3(1.0, 21.0, 1.6), V3(-0.4, 4, 1.0), 26, false],       // reverse toward the near end: lockers, bench, bin
];
function renderFrame(t) {
  cache.clear(); const i = clamp(Math.floor(t), 0, SHOTS.length - 1), [p, tg, lens, kir] = SHOTS[i], k = t - i;
  for (const n in CH[0].o) if (CH[0].o[n] && CH[0].o[n].isObject3D) CH[0].o[n].visible = kir; if (kir) { poseChar(CH[0], t); for (const n of ['band', 'tail1', 'tail2']) CH[0].o[n].visible = false; }
  schoolLive(t); look(p.clone().add(V3(0, 0.1 * k, 0)), tg, lens);
  gl.render(scene, cam); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0); schoolOverlay(t, { dragonflies: i === 1 }); schoolGrade(i + 7);
}
schoolBuild(); CH = [makeChar('K')];
renderFrame(0);
window.renderFrame = renderFrame; DUR = SHOTS.length; window.DUR = DUR; window.READY = true;
