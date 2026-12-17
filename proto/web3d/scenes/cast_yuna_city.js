// Cast study: Yuna's city outfit (characters/yuna_city.js) next to Kirito in the hoodie, under the c04 rain light (city_crossing).
// t 0 front, 1 three-quarter, 2 profile, 3 back, 4 phone close-up, 5 watch close-up, 6 walking (mid stride).
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include characters/earthkit417.js
//#include characters/yuna.js
//#include characters/yuna_city.js
//#include sets/tartarus/kit.js
//#include sets/city_crossing.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
const wS = 1280, hS = 720; gl.setSize(wS, hS, false); cv.width = wS; cv.height = hS;
K_BLIND = K_BAND = false; CALM = 1; anime.ink2 = true;
const fin = compose417(wS, hS);
const CC = buildCityCrossing(); CC.env();
const YA = yunaCity417(yuna417("YA", { home: [V3(-.5, -7.5, .15), 0] }), { notes: true, phone: true, watchMin: 59 });
const K = kirito417('K', 'hoodie', () => 'idle'); HOME.K = [V3(.5, -7.6, .15).multiplyScalar(1), Math.PI];
KEYS.YA = [[0, tkAt(0, { hz: .9, LH: [.05, .2, .82], RH: [.22, -.08, 1.12], cL: .6, cR: .55, poleR: [-.3, -.9, -.4] })], [5.5, tkAt(0, { hz: .9, LH: [.05, .2, .82], RH: [.22, -.08, 1.12], cL: .6, cR: .55 })],
  ...tkWalk(6, 0, 6, .32, .28, { LH: [.05, .2, .82], RH: [.22, -.08, 1.12] })];
KEYS.K = [[0, P({ hz: .9, lean: .02, twist: 0, hp: 0, LF: [.06, .11], RF: [-.06, -.11], LH: [.12, .24, .78], RH: [.14, -.2, .8], cR: .8 })]];
tkInk2(scene);
window.renderFrame = t => { cache.clear(); const v = Math.floor(t), lt = v === 6 ? 6.45 : 1;
  const W = tkPose(YA, lt); poseChar(K, lt); CC.live(5 + t % 1); tkInk2Tick(t); CC.env();
  const hc = yunaHead(YA), c = hc.clone().add(V3(0, 0, -.6));
  const views = [[V3(2.4, -7.5, 1.1), c, 40], [V3(1.8, -9.3, 1.1), c, 40], [V3(-.5, -10.2, 1.1), c, 40], [V3(-3.2, -7.5, 1.1), c, 40],
    [hc.clone().add(V3(.5, -.25, -.05)), YA.o.phone.getWorldPosition(V3()), 50], [YA.o.watchFace.getWorldPosition(V3()).add(V3(.25, .15, .15)), YA.o.watchFace.getWorldPosition(V3()), 60], [V3(1.2, -10.5, 1.2), hc.clone().add(V3(0, 0, -.6)), 35]];
  const cm = v === 3 ? [V3(-3, -8.6, 1.0), c, 40] : v === 2 ? [V3(-.3, -11, 1.0), c, 38] : views[Math.min(v, 6)]; CC.rainAt(cm[0]); look(cm[0], cm[1], cm[2]); fin(t, 0); };
window.DUR = 7; window.READY = true;
