// Set study for monk_crush city_crossing (sets/city_crossing.js): t = view index + fraction (live time = 5 + fraction).
// Views: 0 wide on the c04 crosswalk (s001/s018), 1 meet medium (s005-s012), 2 close (s002/s013), 3 side (s019), 4 down the street (s020),
// 5 the striped awning (s022), 6 watch insert height. Grey proxies mark Yuna (-1, -7.4) and Kirito (1, -7.6) for scale.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include sets/tartarus/kit.js
//#include src/vehicles/Fleet.js
//#include sets/city_crossing.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
const wS = 1280, hS = 720; gl.setSize(wS, hS, false); cv.width = wS; cv.height = hS;
anime.ink2 = true; cam.far = 400;
const fin = compose417(wS, hS);
const CC = buildCityCrossing();
CC.env(); CC.signal(7, true); CC.bag(0, 5.2); CC.takeaway(true, V3(-.6, -7.2, .002));
const pm = cel417('#6a6e78', '#2a2c34', '#4a4e58');
for (const [x, y, hh] of [[-1, -7.4, 1.62], [1, -7.6, 1.76]]) { const g0 = new THREE.Group(); g0.position.set(x, y, 0); const b = M(new THREE.CylinderGeometry(.17, .2, hh - .3, 12).rotateX(Math.PI / 2), pm, .006); b.position.z = (hh - .3) / 2; g0.add(b); const hd = M(new THREE.SphereGeometry(.13, 14, 10), pm, .006); hd.position.z = hh - .13; g0.add(hd); scene.add(g0); }
tkInk2(scene);
const VIEWS = ['wide', 'meetMedium', 'close', 'side', 'street', 'awning', 'insertWatch'];
window.renderFrame = t => {
  const cm = CC.cams[VIEWS[Math.min(Math.floor(t), VIEWS.length - 1)]], lt = 5 + (t % 1);
  CC.rainAt(cm[0].clone().lerp(cm[1], .4)); CC.live(lt); tkInk2Tick(lt); CC.env(); cam.far = 400;
  look(cm[0], cm[1], cm[2]); fin(lt, 0);
};
window.DUR = VIEWS.length; window.READY = true;
