// Set study: cockpit (c09_s036-s042). t 0 from behind the seats forward (HUD brackets, the station outside, alarm), 1 the same with warp on
// (throttle slammed, sticker bobbing), 2 three-quarter on the pilot seat, throttle and sticker, 3 from the dash back to the seats and the grab pipe.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include characters/nox_ship.js
//#include sets/cockpit.js
//#include lib/tartarusVFX417.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = W, h = Math.round(w * 9 / 16); gl.setSize(w, h, false); cv.width = w; cv.height = h; gl.shadowMap.enabled = true;
K_BLIND = false; K_BAND = false; CALM = 1;
anime.ink2 = true; INKC.set('#0E1015'); anime.outline = .0065; anime.edge = .9; anime.grain = .026; anime.bloom = .4; anime.rim = 1;
const CP = cockpit(), grade = compose417(w, h);
tkInk2(scene); const finishFx = vfxFinish(w, h), paperFx = vfxPaper(w, h);
window.renderFrame = T => { cache.clear(); const k = Math.floor(T) % 4;
  CP.throttle([0, 1, .3, .3][k]); CP.doodle(T, [0, 1, .5, 0][k]);
  CP.hud(k === 1 ? { on: false } : { on: true, n: 40, label: 'PATROL', brackets: [[.3, .4, .12, 0], [.62, .32, .09, 1], [.78, .55, .07, 0], [.45, .62, .06, 0]] });
  CP.light(T, { warp: k === 1 ? 1 : 0, alarm: k === 1 ? 0 : .6, engine: k === 1 ? 1 : .5 });
  const c = [[V3(-1.25, 0, 1.55), V3(1.6, 0, 1.25), 20], [V3(-1.25, 0, 1.55), V3(1.6, 0, 1.25), 20], [V3(.25, -.78, 1.4), V3(.45, .35, .75), 20], [V3(1.0, -.1, 1.35), V3(-1.0, 0, 1.2), 18]][k];
  tkInk2Tick(T); look(c[0], c[1], c[2]); grade(T, 0); finishFx(g, T); paperFx(g, T, 1); };
window.renderFrame(0); window.DUR = 4; window.READY = true;
}
