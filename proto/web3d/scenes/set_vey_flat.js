// set_vey_flat: test stills of sets/vey_flat.js (c06_s008). t = 0, 1, 2 ... picks a camera from TESTS.
//#include sets/vey_flat.js
K_BLIND = false; if (typeof K_BAND !== 'undefined') K_BAND = false; if (typeof CALM !== 'undefined') CALM = 1;
DUR = 4;
const TESTS = [
  // 0 c06_s008: low from under the kitchen table toward the sink (mother there, Vey by the table)
  { cam: [V3(-0.05, 0.62, 0.3), V3(-0.1, 2.4, 1.15), 19] },
  // 1 a wider look from the doorway corner: the clock, the table, the sink, the TV glow behind
  { cam: [V3(1.35, 0.25, 1.55), V3(-0.6, 2.0, 1.1), 20] },
  // 2 close: the dripping tap and the clock (inserts)
  { cam: [V3(-0.05, 2.05, 1.25), V3(-0.2, 2.62, 1.05), 40] },
  // 3 reverse toward the doorway: the TV flicker in the living room
  { cam: [V3(-1.2, 2.3, 1.4), V3(1.8, 0.8, 1.0), 22] },
];
function renderFrame(t) {
  cache.clear(); const i = Math.min(TESTS.length - 1, Math.floor(t)), T = TESTS[i];
  look(...T.cam); cam.updateMatrixWorld(); veyLive(t);
  gl.render(scene, cam);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
  veyGrade(i + 1);
}
veyBuild();
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
