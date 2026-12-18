// set_bedroom: test stills of sets/bedroom.js (c07_s020-021). t = 0, 1, 2 ... picks a camera from TESTS.
//#include sets/bedroom.js
K_BLIND = false; if (typeof K_BAND !== 'undefined') K_BAND = false; if (typeof CALM !== 'undefined') CALM = 1;
DUR = 4;
bedroomBuild();
const B = BEDROOM.bed, C = BEDROOM.clock;
const TESTS = [
  // 0 c07_s020 top-down on the bed (as in c07)
  { cam: [B.clone().add(V3(1.0, -1.25, 2.0)), B.clone().add(V3(0.0, 0.35, 0.5)), 30] },
  // 1 c07_s021 the alarm clock insert
  { cam: [C.clone().add(V3(0.16, -0.34, 0.2)), C.clone().add(V3(0, 0, 0.09)), 50] },
  // 2 wide from the door corner: window, bed, desk, door line
  { cam: [BEDROOM.o.clone().add(V3(1.3, -1.5, 1.6)), BEDROOM.o.clone().add(V3(-0.6, 0.6, 0.6)), 22] },
  // 3 from the bed toward the door: the warm line under it
  { cam: [BEDROOM.o.clone().add(V3(-0.9, 1.0, 1.0)), BEDROOM.o.clone().add(V3(1.6, -0.75, 0.5)), 24] },
];
function renderFrame(t) {
  cache.clear(); const i = Math.min(TESTS.length - 1, Math.floor(t)), T = TESTS[i];
  bedroomShow(true); look(...T.cam); cam.updateMatrixWorld(); bedroomLive(t);
  gl.render(scene, cam);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
  bedroomGrade(i + 1);
}
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
