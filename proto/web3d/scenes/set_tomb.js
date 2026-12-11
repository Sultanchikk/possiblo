// set_tomb: test stills of sets/kings_tomb.js (c04_s026-027). t = 0, 1, 2 ... picks a camera from TESTS.
//#include sets/kings_tomb.js
K_BLIND = false; if (typeof K_BAND !== 'undefined') K_BAND = false; if (typeof CALM !== 'undefined') CALM = 1;
DUR = 5;
const TESTS = [
  // 0 crane down the shaft: the top of the move
  { cam: [V3(0.15, -1.9, 4.5), V3(0.1, 1.0, 0.5), 20], lid: 0, tilt: 0 },
  // 1 the end of the crane: wide over the king, mourner places, torches, paintings
  { cam: [V3(0.6, -2.6, 2.3), V3(0.1, 1.6, 0.7), 20], lid: 0, tilt: 0 },
  // 2 insert at "dagger": the sky-iron dagger on the wrapped chest
  { cam: [V3(0.3, 0.8, 1.65), V3(0.15, 1.2, 0.92), 34], lid: 0, tilt: 0 },
  // 3 the lid slides over (half way)
  { cam: [V3(2.8, -1.2, 2.2), V3(0, 1.2, 0.8), 24], lid: 0.55, tilt: 0 },
  // 4 c04_s027: the balance scale, the dagger pan slammed down
  { cam: [V3(2.9, 1.15, 1.45), V3(2.9, 2.2, 1.2), 30], lid: 1, tilt: 1 },
];
function renderFrame(t) {
  cache.clear(); const i = Math.min(TESTS.length - 1, Math.floor(t)), T = TESTS[i];
  TOMB.lid = T.lid; TOMB.scaleTilt = T.tilt;
  look(...T.cam); cam.updateMatrixWorld();
  tombLive(t);
  gl.render(scene, cam);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
  tombGrade(i + 1);
}
tombBuild();
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
