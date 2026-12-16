// Set study: hangar (c09_s003, s034, s035). t 0 wide from the back corner to the open blast doors (tarp gone, alarm, engines on),
// 1 the open hatch (sill, lip, the robot doodle, Kael's lean-out point), 2 the tarp half off (u .5), doors shut, 3 low run lane toward the hatch.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include characters/nox_ship.js
//#include sets/hangar.js
//#include lib/tartarusVFX417.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = W, h = Math.round(w * 9 / 16); gl.setSize(w, h, false); cv.width = w; cv.height = h; gl.shadowMap.enabled = true;
K_BLIND = false; K_BAND = false; CALM = 1;
anime.ink2 = true; INKC.set('#0E1015'); anime.outline = .0065; anime.edge = .9; anime.grain = .026; anime.bloom = .4; anime.rim = 1;
const HG = hangar(), grade = compose417(w, h);
tkInk2(scene); const finishFx = vfxFinish(w, h), paperFx = vfxPaper(w, h);
window.renderFrame = T => { cache.clear(); const k = Math.floor(T) % 4;
  HG.tarp([1, 1, .5, 1][k]); HG.doors([.85, .85, 0, .6][k]);
  HG.light(T, { alarm: [1, 1, .0, 1][k], engine: [.8, .6, 0, .9][k], hatch: [1, 1, 0, 1][k], shake: k === 0 ? .01 : 0 });
  const H = HG.hatch, c = [[V3(-10.6, -6.4, 3.8), V3(3, .6, 2.2), 20], [V3(H.x - 1.6, H.y - 5.2, 1.6), V3(H.x + .5, H.y, 1.7), 30], [V3(6.5, -9.2, 4.2), V3(-.8, -.6, 1.4), 22], [V3(-1.2, -9.4, .9), V3(H.x + .6, H.y, 1.5), 24]][k];
  tkInk2Tick(T); look(c[0], c[1], c[2]); grade(T, 0); finishFx(g, T); paperFx(g, T, 1); };
window.renderFrame(0); window.DUR = 4; window.READY = true;
}
