// set_solar: test stills of sets/early_solar_system.js (c04_s025). t = 0, 1, 2 ... picks a test from TESTS.
//#include sets/early_solar_system.js
DUR = 5;
const TESTS = [
  // 0 before contact: planet B closing in, the young sun, the dust disc
  { hit: 0.06, cam: [V3(2, 9, 1.5), V3(-2.2, -0.5, 0), 24] },
  // 1 contact: the flash, crust lifting
  { hit: 0.14, cam: [V3(2.2, 10, 1.6), V3(-0.6, 0, 0), 24] },
  // 2 the break-up, pulling out: core chunks tumbling at the lens
  { hit: 0.6, cam: [V3(3, 16, 2.5), V3(0, 1.5, 0), 24] },
  // 3 close track on the hero chunk: the broken face with the crosshatch
  { hit: 0.7, close: true },
];
function renderFrame(t) {
  cache.clear(); const i = Math.min(TESTS.length - 1, Math.floor(t)), T = TESTS[i];
  if (T.close) { const p = solarHeroPos(T.hit); look(p.clone().add(V3(0.7, 1.9, -0.3)), p, 34); } else look(...T.cam);
  cam.updateMatrixWorld(); solarLive(t, T.hit);
  gl.render(scene, cam);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
  solarGrade(i + 1);
}
solarBuild();
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
