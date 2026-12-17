// Set study for monk_crush street_lamp (sets/street_lamp.js), c03_s016 panel three and c03_s019: t = view index + fraction (live time 5 + fraction).
// Grey proxies mark the girl with the glove (girlMark) and Kirito at the post (end of walkLine) for scale only (the cast is the lead's).
// Views: 0 s019 overcast just before the bonk, 1 s019 at the wobble peak (hit at 5.0, frame at 5.12), 2 the s016 panel, 3 the lantern ringing,
// 4 the wide (geography), 5 s019 at dusk (lantern on), 6 the wide at dusk.
//#include postprocessing/composer417.js
//#include postprocessing/composer417dof.js
//#include shaders/anime.js
//#include sets/tartarus/kit.js
//#include sets/monk_city_kit.js
//#include sets/street_lamp.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
//#include scenes/lib/set_proxies_c03.js
const wS = 1280, hS = 720; gl.setSize(wS, hS, false); cv.width = wS; cv.height = hS;
anime.ink2 = true;
const fin = compose417dof(wS, hS);
const SL = buildStreetLamp(), A = SL.anchors;
standingProxy(A.girlMark, A.girlFacing, .95); standingProxy(A.walkLine[1], V3(1, 0, 0));
tkInk2(scene);
SL.hit(5.0, V3(1, 0, 0));
const VIEWS = [['s019', 'overcast', 4.9], ['s019', 'overcast', 5.12], ['s016', 'overcast', null], ['head', 'overcast', 5.2], ['wide', 'overcast', null], ['s019', 'dusk', null], ['wide', 'dusk', null]];
window.renderFrame = t => {
  const [v, mood, lt0] = VIEWS[Math.min(Math.floor(t), VIEWS.length - 1)], cm = SL.cams[v], lt = lt0 ?? 5 + (t % 1) + 3;
  SL.mood(mood); SL.live(lt); tkInk2Tick(lt); SL.env();
  look(cm[0], cm[1], cm[2]); fin(lt, 0, { focus: cm[3], aperture: v === 'head' ? .04 : .02 });
};
window.DUR = VIEWS.length; window.READY = true;
