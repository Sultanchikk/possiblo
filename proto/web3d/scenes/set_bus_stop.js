// Set study for monk_crush bus_stop (sets/bus_stop.js), c03_s016-s024: t = view index + fraction (live time = 5 + fraction).
// Grey proxies mark Kirito and the girl for scale and composition only (the cast is the lead's); the pigeon is the film's pigeon417.
// Views: 0 s016 wide, 1 s017 medium on the girl (tally soft behind), 2 s020 tally insert at 44.6 marks (the hand adds marks), 3 s022 TALKS 0 and
// the pigeon pecking, 4 s023 the mirror pane behind Kirito, 5 s024 close on the underlined 47, 6 the s016 wide with the mirror pane off.
//#include postprocessing/composer417.js
//#include postprocessing/composer417dof.js
//#include shaders/anime.js
//#include sets/tartarus/kit.js
//#include sets/monk_city_kit.js
//#include sets/bus_stop.js
//#include characters/pigeon417.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
//#include scenes/lib/set_proxies_c03.js
function d0(v) { return v.lengthSq() > 1e-9 ? v.normalize() : v.set(1, 0, 0); }   // pigeon417 needs it (from characters/tartarus417_kit.js in film scenes)
const wS = 1280, hS = 720; gl.setSize(wS, hS, false); cv.width = wS; cv.height = hS;
anime.ink2 = true;
const fin = compose417dof(wS, hS);
const BS = buildBusStop(), A = BS.anchors;
const kMirror = standingProxy(A.mirrorStand, V3(0, 1, 0)), kTally = standingProxy(A.tallyStand, V3(.3, 1, 0).normalize()), girl = standingProxy(A.girlMark, V3(-.5, -1, 0).normalize(), .95);
const kShelter = standingProxy(A.shelterStand.clone().add(V3(.9, -.4, 0)), V3(-1, -.2, 0).normalize());
const PG = pigeon417({ perch: A.pigeonLedge, exit: A.pigeonLedge.clone().add(V3(-.6, 6, 4)), t0: 1e9, peck: 1.4, seed: 5 });
tkInk2(scene);
const VIEWS = [['s016', 47, 0], ['s017', 47, 0], ['s020', 44.6, 0], ['s022', 47, 0], ['s023', 47, 0], ['s024', 47, .8], ['s016', 47, 0]];
window.renderFrame = t => {
  const i = Math.min(Math.floor(t), VIEWS.length - 1), [v, n, ul] = VIEWS[i], cm = BS.cams[v], lt = 5 + (t % 1);
  BS.tally(n, { number: v === 's024' || v === 's020', underline: ul }); BS.mirror(i !== 6);
  kMirror.visible = v === 's023'; kTally.visible = v === 's024'; girl.visible = v === 's016' || v === 's017'; kShelter.visible = v === 's016';
  PG.update(lt); BS.live(lt); tkInk2Tick(lt); BS.env();
  look(cm[0], cm[1], cm[2]); fin(lt, 0, { focus: cm[3], aperture: v === 's016' ? .015 : .04 });
};
window.DUR = VIEWS.length; window.READY = true;
