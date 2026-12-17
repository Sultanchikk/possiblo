// Set study for monk_crush classroom_hall (sets/classroom_hall.js), c03_s016 panel two and c03_s018: t = view index + fraction (live time 5 + fraction).
// Grey proxies mark the classmate (girlMark) and Kirito in the hiding gap (hideSpot) for scale and the hiding check only (the cast is the lead's).
// The classroom behind the 2-B door glass is the engine's classroom preset (src/interiors/Rooms.js, its lights removed).
// Views: 0 s018 medium (the can lands at 5.5: flap and shudder), 1 the s016 panel, 2 the sneakers insert (can in the tray), 3 the corridor wide.
//#include postprocessing/composer417.js
//#include postprocessing/composer417dof.js
//#include shaders/anime.js
//#include sets/tartarus/kit.js
//#include sets/monk_city_kit.js
//#include src/interiors/Rooms.js
//#include sets/classroom_hall.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
//#include scenes/lib/set_proxies_c03.js
const wS = 1280, hS = 720; gl.setSize(wS, hS, false); cv.width = wS; cv.height = hS;
anime.ink2 = true;
const fin = compose417dof(wS, hS);
const CH = buildClassroomHall(), A = CH.anchors;
standingProxy(A.girlMark, A.girlFacing, .95); standingProxy(A.hideSpot, A.hideFacing);
tkInk2(scene);
const VIEWS = ['s018', 's016', 'feet', 'corridor'];
CH.drop(5.5);
window.renderFrame = t => {
  const v = VIEWS[Math.min(Math.floor(t), VIEWS.length - 1)], cm = CH.cams[v], lt = 5 + (t % 1);
  CH.live(lt); tkInk2Tick(lt); CH.env();
  look(cm[0], cm[1], cm[2]); fin(lt, 0, { focus: cm[3], aperture: v === 'feet' ? .05 : .02 });
};
window.DUR = VIEWS.length; window.READY = true;
