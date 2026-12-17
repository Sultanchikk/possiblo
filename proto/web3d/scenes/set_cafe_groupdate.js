// Set study for monk_crush cafe_groupdate (sets/cafe_groupdate.js), the c03 group-date café: t = view index + fraction (live time = 5 + fraction).
// Grey proxies mark the six seats (Kirito, Haru, Ben; three girls) and the standing marks for scale and composition only (the cast is the lead's).
// Views: 0 c03_s010 wide from the back corner (door half open, afternoon), 1 c03_s011 outside the door, 2 c03_s012 reverse onto the table of six,
// 3 c03_s013 medium at the start of the time-lapse (u 0), 4 the same at the end (u 1, night, clock +2 h), 5 c03_s014 insert on the held menu,
// 6 c03_s015 two-shot with the water glass and the menu on the table (dusk u .45), 7 the s010 wide at night (u 1).
//#include postprocessing/composer417.js
//#include postprocessing/composer417dof.js
//#include shaders/anime.js
//#include sets/tartarus/kit.js
//#include sets/monk_city_kit.js
//#include sets/cafe_groupdate.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
//#include scenes/lib/set_proxies_c03.js
const wS = 1280, hS = 720; gl.setSize(wS, hS, false); cv.width = wS; cv.height = hS;
anime.ink2 = true;
const fin = compose417dof(wS, hS);
const CF = buildCafeGroupdate();
const A = CF.anchors, seatP = {};
for (const [k, [p, f]] of Object.entries(A.seats)) seatP[k] = seatedProxy(p, f, k === 'ben' ? 1.15 : k.startsWith('girl') ? .93 : 1);
const outsideK = standingProxy(A.doorOutside, V3(0, 1, 0)), arriveK = standingProxy(A.standByTable, V3(-.6, -1, 0).normalize());
tkInk2(scene);
const VIEWS = [['s010', 0, .5], ['s011', 0, 0], ['s012', .1, 0], ['s013', 0, 0], ['s013', 1, 0], ['s014', .2, 0], ['s015', .45, 0], ['s010', 1, 0]];
window.renderFrame = t => {
  const i = Math.min(Math.floor(t), VIEWS.length - 1), [v, u, door] = VIEWS[i], cm = CF.cams[v], lt = 5 + (t % 1);
  CF.timeOfDay(u); CF.clock(16.5 + u * 2); CF.door(door); CF.water(v === 's015'); CF.drinks(u > .5 ? [.3, .2, .5, .1, .4] : [1, 1, .9, 1, .8]);
  outsideK.visible = v === 's011'; arriveK.visible = v === 's012'; seatP.kirito.visible = v !== 's012';
  if (v === 's013' || v === 's014') CF.menuAt(A.menuHold, V3(0, 1, 0));
  else CF.menuOnTable();
  CF.live(lt); tkInk2Tick(lt); CF.env();
  look(cm[0], cm[1], cm[2]); fin(lt, 0, { focus: cm[3], aperture: v === 's014' ? .05 : .025 });
};
window.DUR = VIEWS.length; window.READY = true;
