// Set study for monk_crush temple_hall (sets/temple_hall.js): t = view index + fraction (live time = 5 + fraction).
// Grey seated proxies mark Kirito (0, 0), Yuna (-1.15, .3) and the eight monks for scale and composition only (the cast is the lead's).
// Views: 0 front ECU (c01_s001/s012/s014/s017 master), 1 front one size wider, 2 side wide from his right 3/4 back (c01_s009),
// 3 floor tally insert (c01_s010, the 23rd stroke draws 5.0-5.4), 4 incense clock insert (c01_s011, ball drops at 5.3),
// 5 tilt up to the chalk beam (c01_s012 end), 6 toward the altar (geography).
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include sets/tartarus/kit.js
//#include sets/temple_hall.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
const wS = 1280, hS = 720; gl.setSize(wS, hS, false); cv.width = wS; cv.height = hS;
anime.ink2 = true;
const fin = compose417(wS, hS);
const TH = buildTempleHall();
TH.env(); TH.chalkTally(5.0, 5.4);
// scale proxies: seated figures (crossed legs disc, torso, head), flat grey, ink hulls
const proxyM = cel417('#6a6e78', '#2a2c34', '#4a4e58');
const seated = (x, y, h = 1) => { const g0 = new THREE.Group(); g0.position.set(x, y, .035);
  const legs = M(new THREE.SphereGeometry(1, 18, 10), proxyM, .006); legs.scale.set(.32 * h, .36 * h, .08 * h); legs.position.z = .08 * h; g0.add(legs);
  const torso = M(new THREE.CylinderGeometry(.13 * h, .17 * h, .5 * h, 14).rotateX(Math.PI / 2), proxyM, .006); torso.position.z = .4 * h; g0.add(torso);
  const head = M(new THREE.SphereGeometry(.12 * h, 18, 12), proxyM, .006); head.position.z = .8 * h; g0.add(head); scene.add(g0); return g0; };
seated(0, 0); seated(-1.15, .3, .93); for (const p of TH.anchors.monks) seated(p.x, p.y, .95 + .1 * Math.sin(p.x * 3 + p.y * 7));
tkInk2(scene);
const VIEWS = ['front', 'frontWide', 'side', 'tally', 'clock', 'beam', 'altar'];
window.renderFrame = t => {
  const v = VIEWS[Math.min(Math.floor(t), VIEWS.length - 1)], cm = TH.cams[v], lt = 5 + (t % 1);
  TH.incenseClock(lt, 5.3); TH.live(lt); tkInk2Tick(lt); TH.env();
  look(cm[0], cm[1], cm[2]); fin(lt, 0);
};
window.DUR = VIEWS.length; window.READY = true;
