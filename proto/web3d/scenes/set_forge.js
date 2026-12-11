// set_forge: test stills of sets/forge.js (helper bx-sets). t = 0, 1, 2 ... picks a camera and a variant from TESTS.
//#include sets/forge.js
K_BLIND = false; if (typeof K_BAND !== 'undefined') K_BAND = false; if (typeof CALM !== 'undefined') CALM = 1;   // absorb_touch: no head band (lead 2026-12-11); guarded until the core flag reaches this branch
K_FACE = [[[0, 'calm']], [0.6, 2.4, 4.4, 6.4], []];
HOME.K = [V3(2.3, 3.3, 0), -1.1];
const KSTAND = P({ twist: 0.05, lean: 0.03, hz: 0.83, hp: -0.02, LF: [0.06, 0.12], RF: [-0.04, -0.12], LH: [0.04, 0.24, 0.79], RH: [0.06, -0.24, 0.8],
  poleL: [-0.3, 0.5, -1], poleR: [-0.3, -0.5, -1], idle: 1 });
KEYS = { K: [[0, KSTAND], [30, KSTAND]] };

// ---------------------------------------------------------------- test: one still per t (camera, lens, variant, Kirito shown)
const TESTS = [
  // 0 establishing wide, evening fire: hearth left, anvil, the hammer on the nail, chalk wall, door right
  { v: 'fire', cam: [V3(2.6, 0.35, 1.55), V3(-0.6, 4.6, 1.2), 17], k: true },
  // 1 c07_s001: LOW behind the anvil toward the open door, night rain, blue door light
  { v: 'night_rain', cam: [V3(-1.25, 5.3, 0.78), V3(4.0, 1.8, 1.15), 20], k: true },
  // 2 insert: the sky-iron hammer on the bent nail, fire light
  { v: 'fire', cam: [V3(0.62, 5.0, 2.05), V3(0.2, 5.94, 2.02), 40], k: false },
  // 3 day: window shaft with dust, fire on the left; view across the anvil to the hearth
  { v: 'day', cam: [V3(3.0, 1.2, 1.4), V3(-1.4, 4.6, 1.0), 20], k: false },
  // 4 embers + oil lamp + blue broken door
  { v: 'embers', cam: [V3(-2.6, 0.7, 1.5), V3(2.0, 3.4, 1.0), 19], k: false },
  // 5 moon: slab across the floor and the chalk wall, red throb in the window
  { v: 'moon', cam: [V3(-1.6, 1.0, 1.6), V3(1.4, 5.8, 1.3), 19], k: false },
  // 6 dawn: grey shaft through the broken door, dead embers
  { v: 'dawn', cam: [V3(-2.2, 5.5, 1.55), V3(1.8, 2.0, 0.6), 19], k: true },
    // 7 top-down over the anvil, lantern swinging, fire from the frame edge
  { v: 'fire', cam: [V3(0.05, 4.05, 3.35), V3(0.2, 4.3, 0.5), 18], k: false },
  // 8 forge_exterior dusk: down the lane to the orange door, sparks from the chimney
  { v: 'ext_dusk', cam: [V3(FORGE_X1 + 4.6, -5.5, 1.5), V3(FORGE_X1 - 0.5, 3.4, 2.6), 22], k: false },
  // 9 forge_exterior night rain: the warm window square and the door, from across the lane
  { v: 'ext_night', cam: [V3(FORGE_X1 + 5.6, -2.0, 1.6), V3(FORGE_X1, 2.0, 2.0), 22], k: false },
  // 10 forge_cellar: the shaft of firelight down through the broken floor, jars, the ladder
  { v: 'cellar', cam: [V3(FORGE_TRAP.x + 1.3, FORGE_TRAP.y - 1.25, -1.5), V3(FORGE_TRAP.x - 0.3, FORGE_TRAP.y + 0.9, -1.4), 18], k: false },
  // 11 c07_s019: from the lane's far corner, the forge front, neighbour houses, mountains with the volcano dot
  { v: 'ext_night', cam: [V3(FORGE_X1 + 5.2, -8.3, 3.1), V3(FORGE_X1 + 0.8, 0.2, 1.4), 20], k: true },
];
let CH;
function renderFrame(t) {
  cache.clear(); const i = Math.min(TESTS.length - 1, Math.max(0, Math.floor(t))), T = TESTS[i];
  if (FORGE.light !== T.v || !renderFrame.done) { forgeSetVariant(T.v); renderFrame.done = true; }
  for (const k in CH[0].o) if (CH[0].o[k] && CH[0].o[k].isObject3D) CH[0].o[k].visible = T.k;
  if (T.k) { poseChar(CH[0], t); for (const n of ['band', 'tail1', 'tail2']) if (CH[0].o[n]) CH[0].o[n].visible = false; }
  FORGE_LIVE.front.visible = T.cam[0].y > FORGE_Y0 + 0.05 ? true : false; FORGE_LIVE.ceil.visible = true;
  look(...T.cam); cam.updateMatrixWorld();
  forgeLive(t);
  gl.render(scene, cam);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
  forgeGrade(i + 1);
}
buildForge(); buildForgeExterior(); buildForgeCellar(); forgeLights(); CH = [makeChar('K')];
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = TESTS.length; window.READY = true;
