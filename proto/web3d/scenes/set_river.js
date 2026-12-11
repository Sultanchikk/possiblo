// set_river: test stills of sets/river.js (helper bx-sets). t = 0, 1, 2 ... picks a camera and a variant from TESTS.
//#include sets/river.js
K_BLIND = false; if (typeof K_BAND !== 'undefined') K_BAND = false; if (typeof CALM !== 'undefined') CALM = 1;   // absorb_touch: no head band (lead 2026-12-11); guarded until the core flag reaches this branch
K_FACE = [[[0, 'calm']], [0.7, 2.6, 4.4], []];
HOME.K = [V3(4.2, -25, 0), Math.PI / 2 + 0.5];
const KST = P({ twist: 0.05, lean: 0.03, hz: 0.83, LF: [0.06, 0.12], RF: [-0.04, -0.12], LH: [0.05, 0.25, 0.8], RH: [0.04, -0.25, 0.79], poleL: [-0.3, 0.5, -1], poleR: [-0.3, -0.5, -1], idle: 1 });
KEYS = { K: [[0, KST], [30, KST]] };

// ---------------------------------------------------------------- test stills
const TESTS = [
  // 0 lava: wide from the south bank, low, the bridge and the steaming hill, the town above
  { v: 'lava', cam: [V3(7, -30, riverGroundH(7, -30) + 1.6), V3(-11, 2, 5), 20], k: true },
  // 1 c10_s022: low under the bridge end looking up at the parapet
  { v: 'lava', cam: [V3(11, -22, riverGroundH(11, -22) + 0.7), V3(2, -15, 6.2), 16], k: false },
  // 2 c06_s028 dusk: insert on the carved plaque on the parapet
  { v: 'dusk', cam: [V3(-5.6, 15.8, RIVER_DECK + 0.7), V3(-3.6, 17.6, RIVER_DECK + 0.45), 35], k: false },
  // 3 c12_s001 cooling: high crane view from above the bridge to the black hill in the river
  { v: 'cooling', cam: [V3(8, 12, 22), V3(-18, 0, 2), 22], k: false },
  // 4 c12_s031 dawn: low wide in the shallows, the hill and the bridge
  { v: 'dawn', cam: [V3(-52, -9, 0.8), V3(-14, 2, 6), 22], k: false },
  // 5 c13_s004 sunrise: mist off the river, the hill beside the bridge, moss
  { v: 'sunrise', cam: [V3(-3, -32, riverGroundH(-3, -32) + 1.5), V3(-14, 4, 5), 22], k: false },
  // 6 c10_s022 as built in c10: low at the bridge foot (Kirito at (-4.02, -21.3)), up the parapet face to Lilia on the deck
  { v: 'lava', cam: [V3(-6.32, -19.95, 4.13), V3(-3.53, -21.27, 5.97), 21], k: false },
  // 7 close over the parapet copings (as c12_s011): the stones fill the lower half of the frame (cooling)
  { v: 'cooling', cam: [V3(-3.0, 4.0, RIVER_DECK + 1.15), V3(-3.4, 8.0, RIVER_DECK + 1.3), 24], k: false },
  // 8 c11: the north-bank embankment lane behind the retaining wall (fight area x -13..-18, y 22..26), looking west along it (cooling)
  { v: 'cooling', cam: [V3(-9.5, 21.6, riverGroundH(-9.5, 21.6) + 1.5), V3(-22, 21.0, 4.8), 24], k: true },
  // 9 the lane from the river side, low over the railing (lava)
  { v: 'lava', cam: [V3(-12, 14, 3.0), V3(-16, 24, 5.6), 22], k: false },
];
let CH;
function renderFrame(t) {
  cache.clear(); const i = Math.min(TESTS.length - 1, Math.max(0, Math.floor(t))), T = TESTS[i];
  if (RIVER.light !== T.v || !renderFrame.done) { riverSetVariant(T.v); renderFrame.done = true; }
  for (const k in CH[0].o) if (CH[0].o[k] && CH[0].o[k].isObject3D) CH[0].o[k].visible = T.k;
  if (T.k) { HOME.K[0].z = riverGroundH(HOME.K[0].x, HOME.K[0].y); poseChar(CH[0], t); for (const n of ['band', 'tail1', 'tail2']) if (CH[0].o[n]) CH[0].o[n].visible = false; }
  look(...T.cam); cam.updateMatrixWorld();
  riverLive(t);
  gl.render(scene, cam);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
  riverRain2d(i * 7 + 3); riverGrade(i + 1);
}
buildRiver(); riverLights(); CH = [makeChar('K')];
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = TESTS.length; window.READY = true;
