// Set check for tartarus c02: t = view index (stills). Kirito (office) stands in each set for scale.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/earthkit417.js
//#include sets/tartarus/kit.js
//#include sets/tartarus/apartment.js
//#include sets/tartarus/shop.js
//#include sets/tartarus/pharmacy.js
//#include sets/tartarus/street.js
//#include sets/tartarus/helix.js
const wS = 1280, hS = 720; gl.setSize(wS, hS, false); cv.width = wS; cv.height = hS;
K_BLIND = K_BAND = false; CALM = 1;
const fin = compose417(wS, hS);
const SETS = { apt: apartmentSet(), shop: shopSet(), ph: pharmacySet(), st: streetSet(), off: helixOfficeSet(), top: helixTopSet(), dir: directorOfficeSet() };
for (const k in SETS) SETS[k].root.position.x += 0;
shopTag(SETS.shop, '6.49'); pharmacyClock(SETS.ph, 12);
apartmentClock(SETS.apt, '6:00'); apartmentLaptop(SETS.apt, 'upload', .37);
const KC = kirito417('K', 'office', () => 'idle');
KEYS.K = [[0, P({ hz: .9, lean: .02, twist: 0, hp: 0, LF: [.06, .11], RF: [-.06, -.11], LH: [.05, .24, .70], RH: [.05, -.24, .70] })]];
const VIEWS = [
  ['apt', [2.0, 1.6, 0], -2.4, [3.6, .4, 1.6], [1.4, 2.6, .9], 22],
  ['apt', [2.0, 1.6, 0], -2.4, [.5, 1.6, .9], [.25, 2.12, .55], 50],
  ['apt', [2.0, 1.6, 0], -2.4, [2.2, 3.2, 1.7], [3.85, 3.0, 1.3], 28],
  ['apt', [5.0, 2.6, 0], 0, [4.4, 2.6, 1.6], [5.9, 2.6, 1.5], 24],
  ['apt', [2.0, 1.6, 0], -2.4, [1.0, 3.3, 2.2], [3.1, 0, 1.0], 20],
  ['shop', [0, 2, 0], 1.57, [0, .2, 1.6], [0, 4, 1.2], 18],
  ['shop', [.3, 1.6, 0], 0, [.45, 2.0, 1.45], [.69, 2.0, 1.41], 40],
  ['ph', [-.6, 1.2, 0], 1.57, [-2.2, .6, 1.5], [.5, 3.5, 1.3], 20],
  ['ph', [-.6, 1.2, 0], 1.57, [.5, 3.6, 1.5], [1.4, 0, 1.6], 20],
  ['st', [-6, 5, .15], -1.57, [-2, -5.5, 1.7], [-4, 5, 2.5], 18],
  ['st', [2, 5, .15], -1.57, [2, -6, 1.5], [6, 6, 4], 14],
  ['off', [-1.9, -.7, 0], 1.57, [-4.5, -4.5, 1.7], [-1.9, .1, .9], 20],
  ['top', [4, 0, 0], 0, [-1, -.8, 1.6], [18, .6, 1.2], 20],
  ['dir', [0, 4.95, 0], -1.57, [1.2, 1.2, 1.5], [0, 4.3, 1.1], 20],
];
window.renderFrame = t => {
  cache.clear(); const v = VIEWS[Math.min(Math.floor(t), VIEWS.length - 1)];
  for (const k in SETS) SETS[k].root.visible = k === v[0];
  HOME.K = [V3(...v[1]), v[2]]; poseChar(KC, t);
  scene.background = hex('#0a0c10'); scene.fog = null;
  look(V3(...v[3]), V3(...v[4]), v[5]); fin(t, 0);
};
window.DUR = VIEWS.length; window.READY = true;
