// Set study for tartarus c11 park_autumn: t = view index (stills). Kirito (hoodie, for scale only; the film uses his sweater) stands by the bench.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/earthkit417.js
//#include sets/tartarus/kit.js
//#include sets/park_autumn.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
const wS = 1280, hS = 720; gl.setSize(wS, hS, false); cv.width = wS; cv.height = hS;
K_BLIND = K_BAND = false; CALM = 1; anime.ink2 = true;
const fin = compose417(wS, hS);
const PA = parkAutumn();
const KC = kirito417('K', 'hoodie', () => 'idle');
tkInk2(scene);
KEYS.K = [[0, P({ hz: .9, lean: .02, twist: 0, hp: 0, LF: [.06, .11], RF: [-.06, -.11], LH: [.05, .24, .70], RH: [.05, -.24, .70] })]];
// [camera key, Kirito pos, yaw, car u, signal walk, scatter time, chalk scuff, sun elevation]
const VIEWS = [
  ['s001', [1.3, 1.25, 0], -1.57, -1, false, 1e9, 0, 14],
  ['bench', [1.3, 1.25, 0], -1.57, -1, false, 1e9, 0, 14],
  ['gate', [8.6, -7.5, 0], -1.57, .35, false, 1e9, 0, 14],
  ['cross', [7.6, -13.6, 0], -1.57, .62, true, 1e9, .5, 14],
  ['sunwalk', [3, -.3, 0], 3.14, -1, false, 4.6, 0, 14],
  ['crane', [3, -.3, 0], 3.14, -1, false, 4.8, 1, 14],
];
window.renderFrame = t => {
  cache.clear(); const v = VIEWS[Math.min(Math.floor(t), VIEWS.length - 1)], cm = PA.cams[v[0]];
  HOME.K = [V3(...v[1]), v[2]]; poseChar(KC, t);
  PA.car(v[3]); PA.signal(v[4]); PA.chalk(v[6], 11); PA.pigeons(5 + (t % 1), v[5]); PA.light(5 + (t % 1), { sunEl: v[7] });
  tkInk2Tick(t); scene.background = PA.bg; scene.fog = PA.fog;
  look(V3(...cm[0]), V3(...cm[1]), cm[2]); fin(t, 0);
};
window.DUR = VIEWS.length; window.READY = true;
