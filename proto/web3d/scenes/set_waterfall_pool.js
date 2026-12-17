// Set study for monk_crush waterfall_pool (sets/waterfall_pool.js), c09_s009-c09_s021. t = view index + fraction (live time = 4 + fraction).
// Views: 0 s009 extreme wide, 1 s011 medium under the fall, 2 s012 the calm pool reflection + the dragonfly on his head, 3 s013 wide on the bank,
// 4 s015 the river track (u .5) + the fish jump, 5 s016 the one wide (him standing on the rock), 6 s019 wide, 7 s021 the splash at .45 s,
// 8 s011 at sun(.75) (time-lapse afternoon: the rock shadows have swung round), 9 close on the chalk rock, 10 reverse: from the fall down the gorge.
// Kirito soaked (characters/kirito_soaked417.js) sits cross-legged on the flat rock for scale; in views 5-6 he stands in the rice-ball shorts;
// view 4 shows the torn robe tumbling down the river (KS.robeTear along the calm pool and WP.riverPath()).
//#include postprocessing/composer417.js
//#include postprocessing/composer417dof.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include src/animation/Robe417.js
//#include src/animation/Hoodie417.js
//#include characters/kirito_outfits417.js
//#include characters/kirito_soaked417.js
//#include sets/tartarus/kit.js
//#include sets/monk_city_kit.js
//#include sets/waterfall_pool.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = globalThis.testFilm ? 640 : 1280, h = w * 9 / 16;
gl.setSize(w, h, false); cv.width = w; cv.height = h;
K_BLIND = K_BAND = false; CALM = 1;
cam.far = 4000; cam.near = .05; cam.updateProjectionMatrix();
const grade = compose417dof(w, h);
const WP = buildWaterfallPool();
WP.env();
const sit = (e = {}) => P({ hz: .25, lean: .02, twist: 0, hp: .02, LH: [.21, .035, .84], RH: [.21, -.035, .86], puL: 1, puR: 1, cL: .35, cR: .35,
  LF: [.25, .2], RF: [.25, -.2], idle: 1, stepH: 0, calm: 1, poleL: [-.3, .8, -.6], poleR: [-.3, -.8, -.6], ...e });
const st = (e = {}) => P({ hz: .915, lean: 0, twist: 0, hp: 0, LF: [.085, .114], RF: [-.085, -.114], LH: [.06, .23, .704], RH: [.06, -.23, .704], idle: 1, calm: 1, ...e });
const standing = t => t >= 5 && t < 7;
KEYS.K = [[0, sit()], [4.98, sit()], [5.0, st()], [6.98, st()], [7.0, sit()], [12, sit()]];
const face = t => standing(t) ? { state: 'surprised', open: 1, look: { brow: [.1, -.015, .012], mouth: 'o', mw: .011, mh: .014 } } : { state: 'serious', open: 0, look: { brow: [.08, 0, .004] } };
const K = kiritoSoaked417('K', face, { home: [WP.anchors.seat, 0], legs: t => standing(t) ? 'stand' : 'cross' });
const TEAR = K.robeTear(4.5 - 7.0, [V3(.9, -.2, 0), V3(3, -.3, 0), V3(5.4, 0, 0), V3(8.2, .2, 0), ...WP.riverPath(30, 0, .32)], { from: WP.anchors.seat.clone().add(V3(.1, 0, 1.0)), autoShorts: false });
WP.splash(4.0, WP.anchors.landing, 1); WP.fishJump(4.2);
const VIEWS = [WP.cams.s009, WP.cams.s011, WP.cams.s012, WP.cams.s013, WP.track015(.5), WP.cams.s016, WP.cams.s019, WP.cams.s021, WP.cams.s011,
  [WP.anchors.chalk.clone().addScaledVector(WP.anchors.chalkN, 2.6).add(V3(0, 0, .25)), WP.anchors.chalk, 40], [V3(-.6, .4, 3.2), V3(14, 1, -1), 24]];
window.renderFrame = t => {
  cache.clear();
  const vi = Math.min(Math.floor(t), VIEWS.length - 1), f = t % 1, lt = 4 + f;
  if (vi === 8) WP.sun(.75); else WP.morning();
  const kt = vi + .5;   // the rig clock: picks seated / standing per view
  K.show(vi !== 7); K.shorts(vi === 5 || vi === 6); TEAR.show(vi === 4); const J = K.draw(kt);
  const top = K.head().add(V3(0, 0, R_HEAD));
  WP.setHead(vi === 7 ? null : top, top.z - WP.anchors.seat.z);
  WP.flow(vi === 2 ? .15 : 1);
  WP.env(); const cm = VIEWS[vi]; look(cm[0], cm[1], cm[2]);
  WP.live(lt);
  WP.dragonfly(vi === 2 ? 2 + f : 0, vi === 2 ? top : null, 1.2);
  const foc = vi === 2 ? cam.position.distanceTo(WP.anchors.reflect) : vi === 1 || vi === 8 ? cam.position.distanceTo(top) : null;
  grade(lt, 0, foc ? { focus: foc, aperture: .05 } : null);
  void J;
};
window.renderFrame(0); window.DUR = VIEWS.length; window.READY = true;
}
