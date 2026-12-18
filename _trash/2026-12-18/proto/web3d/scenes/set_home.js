// set_home: test stills of sets/home.js (bx-fx). t = 0, 1, 2 ... picks a camera from SHOTS.
//#include sets/home.js
K_BLIND = false; K_BAND = false; CALM = 1;   // absorb_touch: real eyes, no head band, calm stance
let CH;
HOME.K = [V3(0.05, 0.75, 0), -Math.PI / 2 - 0.25];
KEYS = { K: [[0, P({ LH: [0.03, 0.22, 0.86], RH: [0.03, -0.22, 0.86], twist: 0, lean: 0.03, idle: 1, poleL: [-0.2, 1, -0.4], poleR: [-0.2, -1, -0.4] })], [9, P({ twist: 0, lean: 0.03 })]] };
const SHOTS = [
  [V3(0.35, 4.3, 0.72), V3(0.0, 0.0, 1.0), 22, false],      // c02_s001: low, a six-year-old's height, down the hall to the front door
  [V3(-0.5, 1.9, 1.25), V3(2.4, 3.1, 0.95), 22, false],     // into the kitchen: kettle steaming, curtain, window sun
  [V3(0.22, 0.62, 0.38), V3(0.3, 0.02, 1.45), 18, false],   // c02_s003: his POV, low: the door huge, the handle at the top of frame
 [V3(0.1, 0.9, 1.5), V3(0.0, 4.6, 0.9), 22, false],        // reverse: down the hall to the living room, Kirito (17, for scale) by the door
  [V3(0.36, 0.42, 1.08), V3(0.3, 0.05, 1.04), 40, false],   // c01_s023 insert: the brass handle shining in the morning sun
];
function renderFrame(t) {
  cache.clear(); const i = clamp(Math.floor(t), 0, SHOTS.length - 1), [p, tg, lens, kir] = SHOTS[i], k = t - i;
  for (const n in CH[0].o) if (CH[0].o[n] && CH[0].o[n].isObject3D) CH[0].o[n].visible = kir; if (kir) { poseChar(CH[0], t); for (const n of ['band', 'tail1', 'tail2']) CH[0].o[n].visible = false; }
  homeLive(t); look(p.clone().add(V3(0.02 * k, 0, 0.01 * k)), tg, lens);
  gl.render(scene, cam); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
   homeOverlay(t, { dragonflies: i === 1 }); homeGrade(i + 1);
}
homeBuild(); CH = [makeChar('K')];
renderFrame(0);
window.renderFrame = renderFrame; DUR = SHOTS.length; window.DUR = DUR; window.READY = true;
