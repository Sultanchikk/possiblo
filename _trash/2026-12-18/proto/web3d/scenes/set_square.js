// set_square: test stills of sets/square.js (bx-fx). t = 0, 1, 2 ... picks a camera from SHOTS.
//#include sets/square.js
K_BLIND = false; K_BAND = false; CALM = 1;   // absorb_touch: real eyes, no head band, calm stance
let CH;
HOME.K = [V3(1.2, -3.2, 0), Math.PI / 2 + 0.2];
KEYS = { K: [[0, P({ LH: [0.03, 0.22, 0.86], RH: [0.03, -0.22, 0.86], twist: 0, lean: 0.03, idle: 1, poleL: [-0.2, 1, -0.4], poleR: [-0.2, -1, -0.4] })], [9, P({ twist: 0, lean: 0.03 })]] };
const SHOTS = [
  [V3(2.5, -11, 2.2), V3(0, 2, 2.0), 22, true],          // c01_s004 / c06 wide: the fountain, stalls, houses, the volcano above, Kirito for scale
  [V3(-4, -14, 16), V3(0, 0, 0.5), 22, false],           // c06_s001 crane: high over the stalls (look-down 45°)
  [V3(6.4, -6.2, 1.3), V3(1.0, -3.0, 1.2), 28, true],    // c06_s002 over the shoulder of the hardware stall (pans and keys in the foreground)
  [V3(0.8, -3.4, 0.35), V3(0, 0, 1.6), 20, false],       // low at the basin: spray against the sky
];
function renderFrame(t) {
  cache.clear(); const i = clamp(Math.floor(t), 0, SHOTS.length - 1), [p, tg, lens, kir] = SHOTS[i], k = t - i;
  for (const n in CH[0].o) if (CH[0].o[n] && CH[0].o[n].isObject3D) CH[0].o[n].visible = kir; if (kir) { poseChar(CH[0], t); for (const n of ['band', 'tail1', 'tail2']) CH[0].o[n].visible = false; }
  squareLive(t); look(p.clone().add(V3(0.05 * k, 0, 0)), tg, lens);
  gl.render(scene, cam); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
    squareOverlay(t, { dragonflies: i === 1 }); squareGrade(i + 5);
}
squareBuild(); CH = [makeChar('K')];
renderFrame(0);
window.renderFrame = renderFrame; DUR = SHOTS.length; window.DUR = DUR; window.READY = true;
