// set_town_night: test stills of sets/town.js (helper bx-sets). t = 0, 1, 2 ... picks a camera and a variant from TESTS.
//#include sets/town.js
K_BLIND = false; if (typeof K_BAND !== 'undefined') K_BAND = false; if (typeof CALM !== 'undefined') CALM = 1;   // absorb_touch: no head band (lead 2026-12-11); guarded until the core flag reaches this branch
K_FACE = [[[0, 'calm']], [0.5, 2.3, 4.1], []];
HOME.K = [V3(0.4, 6, townZ(6)), Math.PI / 2 + 0.05];
const KWALK = P({ twist: 0.1, lean: 0.06, hz: 0.82, hp: 0.02, hyw: -0.1, hr: 0.02, LF: [0.22, 0.1], RF: [-0.2, -0.1], LH: [0.08, 0.25, 0.8], RH: [0.02, -0.25, 0.79], idle: 0,
  poleL: [-0.2, 0.4, -1], poleR: [-0.2, -0.6, -1] });
KEYS = { K: [[0, KWALK], [30, KWALK]] };

// ---------------------------------------------------------------- test stills
const TESTS = [
  // 0 c01_s001-like: low on the wet asphalt behind Kirito, up the road to the volcano (lava)
  { v: 'lava', cam: [V3(0.9, 1.2, townZ(1.2) + 0.45), V3(-0.2, 60, townZ(60) + 9), 18], k: true },
  // 1 worm-eye from the road, roof edge for scale, the sky over the town (lava)
  { v: 'lava', cam: [V3(2.6, 20, townZ(20) + 0.25), V3(4.5, 34, townZ(34) + 14), 14], k: false },
  // 2 c06_s026 dusk: from the bottom of the main road, the volcano a dark wedge over the roofs
  { v: 'dusk', cam: [V3(-1.2, -10, townZ(-10) + 1.6), V3(0, 80, townZ(80) + 14), 24], k: false },
  // 3 c09_s016: high top-down over the town, almost a map (rain_red)
  { v: 'lava', cam: [V3(-34, -40, 58), V3(0, 160, 40), 24], k: false },
  // 4 c10_s004-like: curb height at the steel lamp post (the flickering one), rain (lava)
  { v: 'lava', cam: [V3(-3.1, 27.3, townZ(27) + 0.85), V3(-4.6, 28, townZ(28) + 5.2), 22], k: false },
  // 5 c13_s002 sunrise: along the main road
  { v: 'sunrise', cam: [V3(3.0, 0, townZ(0) + 1.8), V3(-2, 50, townZ(50) + 4), 22], k: false },
  // 6 dawn: wet road, lamps still on
  { v: 'dawn', cam: [V3(-2.0, 30, townZ(30) + 1.7), V3(1.5, 80, townZ(80) + 4), 24], k: false },
  // 7 volcano_crater: very low on the rim, the burnt tree, the magma lake (lava)
  { v: 'lava', cam: [V3(0, 0, 0), V3(0, 0, 0), 20], k: false, crater: true, cpos: [60, 20, 40, 20] },
  { v: 'lava', cam: [V3(0, 0, 0), V3(0, 0, 0), 20], k: false, crater: true, cpos: [33.5, 4, 1.8, 18] },
  // c10_s012a: from the gap between two houses (x -5.6), the house side wall left, the road with the giant (lava)
  { v: 'lava', cam: [V3(-5.6, 13.0, townZ(13) + 0.35), V3(-2.6, 20.2, townZ(20) + 1.6), 20], k: false },
];
let CH;
function renderFrame(t) {
  cache.clear(); const i = Math.min(TESTS.length - 1, Math.max(0, Math.floor(t))), T = TESTS[i];
  if (TOWN.light !== T.v || !renderFrame.done) { townSetVariant(T.v); renderFrame.done = true; }
  for (const k in CH[0].o) if (CH[0].o[k] && CH[0].o[k].isObject3D) CH[0].o[k].visible = T.k;
  if (T.k) { poseChar(CH[0], t); for (const n of ['band', 'tail1', 'tail2']) if (CH[0].o[n]) CH[0].o[n].visible = false; }
  if (T.crater) { const R0 = TOWN_LIVE.rim; { const cp = TOWN_VOLC.peak.clone().add(V3(T.cpos[0], T.cpos[1], 0)); cp.z = Math.max(TOWN_VOLC.peak.z, townTerrainH(cp.x, cp.y)) + T.cpos[2]; look(cp, TOWN_VOLC.peak.clone().add(V3(-6, -4, -9)), T.cpos[3]); } }
  else look(...T.cam);
  cam.updateMatrixWorld();
  townLive(t);
  gl.render(scene, cam);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
  townRain2d(i * 7 + 3); townGrade(i + 1);
}
buildTown(); buildVolcano(); townLights(); CH = [makeChar('K')];
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = TESTS.length; window.READY = true;
