// set_lake: test stills of sets/lake.js (bx-fx). t = 0, 1, 2 ... picks a camera from SHOTS.
//#include sets/lake.js
K_BLIND = false; K_BAND = false; CALM = 1;   // absorb_touch: real eyes, no head band, calm stance
let CH;
HOME.K = [V3(0.1, 2.6, 0.6), Math.PI / 2 + 0.6];
KEYS = { K: [[0, P({ LH: [0.03, 0.22, 0.86], RH: [0.03, -0.22, 0.86], twist: 0, lean: 0.03, idle: 1, poleL: [-0.2, 1, -0.4], poleR: [-0.2, -1, -0.4] })], [9, P({ twist: 0, lean: 0.03 })]] };
const SHOTS = [
  [V3(3.6, -6.5, 1.5), V3(-0.4, 4, 0.9), 24, true],       // c03_s019 wide: the jetty, Kirito at the end (for scale), the lake, the far shore
  [V3(-1.2, -5.0, 0.95), V3(-4.5, -2.6, 0.5), 28, false],  // the bank: reeds, lily pads, dragonflies
  [V3(0.5, 6.5, 13.0), V3(-0.8, 0.5, 0), 24, false],        // c03_s021 high over the water: jetty, boat, shallows, reeds and the bank in frame
];
function renderFrame(t) {
  cache.clear(); const i = clamp(Math.floor(t), 0, SHOTS.length - 1), [p, tg, lens, kir] = SHOTS[i], k = t - i;
  for (const n in CH[0].o) if (CH[0].o[n] && CH[0].o[n].isObject3D) CH[0].o[n].visible = kir; if (kir) { poseChar(CH[0], t); for (const n of ['band', 'tail1', 'tail2']) CH[0].o[n].visible = false; }
  lakeLive(t); look(p.clone().add(V3(0.05 * k, 0, 0)), tg, lens);
  gl.render(scene, cam); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
    lakeOverlay(t, { dragonflies: i === 1 }); lakeGrade(i + 9);
}
lakeBuild(); CH = [makeChar('K')];
renderFrame(0);
window.renderFrame = renderFrame; DUR = SHOTS.length; window.DUR = DUR; window.READY = true;
