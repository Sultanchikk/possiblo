// Set check for tartarus c10: t = view index (stills). Kirito (summit jacket / old coat) stands in each set for scale.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/earthkit417.js
//#include characters/kirito_earth_c10.js
//#include characters/tartarus417_kit.js
//#include sets/tartarus/kit.js
//#include sets/tartarus/summit.js
//#include sets/tartarus/c10sets.js
const wS = 1280, hS = 720; gl.setSize(wS, hS, false); cv.width = wS; cv.height = hS;
K_BLIND = K_BAND = false; CALM = 1;
anime.ink2 = true; INKC.set('#0E1015'); anime.outline = .0065; anime.edge = .9;
const fin = compose417(wS, hS);
const SETS = { su: summitSet(), ea: elenaSet(), cs: cafeSet(), sky: skylineSet(), kh: homeworldSet() };
const KC = kiritoEarth417('K', 'summit', () => 'idle');
KEYS.K = [[0, P({ hz: .9, lean: .02, twist: 0, hp: 0, LF: [.06, .11], RF: [-.06, -.11], LH: [.05, .24, .70], RH: [.05, -.24, .70] })]];
const VIEWS = [
  ['su', [0, -4, .48], 1.57, [0, -15, 4.5], [0, 8, 3.5], 18, 'summit'],
  ['su', [0, 9.0, 1.0], -1.57, [2.5, 3.5, 2.2], [0, 9.6, 1.9], 30, 'summit'],
  ['su', [0, 3.0, 0], 1.57, [0, 9.4, 2.4], [0, -6, 1.4], 22, 'summit_tee'],
  ['ea', [-1.6, 1.0, 0], 0, [2.6, .6, 1.6], [-.5, 3.2, 1.3], 22, 'coat_old'],
  ['ea', [0, 2.2, 0], 1.57, [-2.2, 1.0, 1.5], [.6, 4.4, 1.5], 24, 'coat_old'],
  ['cs', [-1.0, 1.5, 0], 1.57, [2.4, .5, 1.6], [-.5, 3.0, 1.2], 22, 'coat_old'],
  ['sky', [0, -40, 0], 0, [-6, -6, 4], [3, 30, 16], 20, 'coat_old'],
  ['kh', [0, 4, 0], 1.57, [-3.5, -.5, 2.2], [0, 12, 3], 20, 'coat_old'],
];
window.renderFrame = t => {
  cache.clear(); const v = VIEWS[Math.min(Math.floor(t), VIEWS.length - 1)];
  for (const k in SETS) { SETS[k].root.visible = k === v[0]; if (k === v[0]) SETS[k].root.userData.light(t, { house: .4, flash: .5 }); }
  KC.setOutfit(v[6]); HOME.K = [V3(...v[1]), v[2]]; poseChar(KC, t);
  scene.background = hex('#0a0c10'); scene.fog = null; tkLook('#ffffff', [.54, .58, .72], .15);
  look(V3(...v[3]), V3(...v[4]), Math.max(v[5], 29.4)); fin(t, 0);
};
window.DUR = VIEWS.length; window.READY = true;
