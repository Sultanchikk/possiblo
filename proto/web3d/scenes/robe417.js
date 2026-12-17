// robe417: study of Kirito's live novice robe (monk_crush) on the main model. 0-4.4 s seated cross-legged: meditate, the right hand
// rises to the ear, 2-frame self-slap, head snaps and settles, hand back to the lap (sleeve slides and swings, beads swing);
// 4.5-7 s standing: walk and a quick turn (skirt hem and sleeves lag and flare). Cameras: front 3/4, side, close.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include src/animation/Robe417.js
//#include characters/kirito_robe417.js
//#include sets/hall417.js
{
const w = globalThis.testFilm ? 640 : 1280, h = w * 9 / 16;
gl.setSize(w, h, false); cv.width = w; cv.height = h;
const air = hall417(w, h), grade = compose417(w, h);
K_BLIND = K_BAND = false; CALM = 1;
HOME.K = [V3(), 0];
const sit = (e = {}) => P({ hz: .25, lean: .02, twist: 0, hp: .02, LH: [.21, .035, .84], RH: [.21, -.035, .86], puL: 1, puR: 1, cL: .35, cR: .35, LF: [.25, .2], RF: [.25, -.2], idle: 1, stepH: 0, calm: 1,
  poleL: [-.3, .8, -.6], poleR: [-.3, -.8, -.6], ...e });
const stand = (x, e = {}) => P({ hz: .915, lean: 0, twist: 0, hp: 0, LH: [.06, .23, .704], RH: [.06, -.23, .704], LF: [x + .085, .114], RF: [x - .085, -.114], hx: x, idle: 1, stepH: .1, calm: 1, ...e });
const ear = sit({ RH: [.04, -.3, 1.55], puR: 0, prR: -.4, cR: .15, hp: .03 });
const K = [[0, sit()], [1.4, sit()], [2.2, sit({ RH: [.2, -.12, 1.2], puR: .3, cR: .25 }), 'io'], [2.35, sit({ RH: [.2, -.12, 1.21], puR: .3, cR: .25 })],
  [3.1, ear, 'out'], [3.4, add(ear, { RH: [.03, -.31, 1.57] })],
  [3.467, add(ear, { RH: [.1, -.25, 1.42], prR: -.9, wfR: -.2, cR: .05, hyw: .26, hr: .1 }), 'snap'],   // the strike: 2 frames
  [3.567, add(ear, { RH: [.11, -.255, 1.41], prR: -.9, wfR: -.2, cR: .05, hyw: .3, hr: .12 })],             // 3-frame hold on contact
  [3.75, add(ear, { RH: [.14, -.28, 1.45], hyw: -.05, hr: -.03 }), 'back'], [4.0, sit({ RH: [.18, -.12, 1.15], puR: .4 }), 'io'], [4.45, sit(), 'out'],
  [4.5, stand(-1.2)]];
for (let i = 0; i < 6; i++) { const x = -1.2 + .36 * (i + 1), sgn = i % 2 ? 1 : -1;
  K.push([4.8 + .3 * i, stand(x - .18, { LF: [x + (sgn > 0 ? 0 : -.36) * 0 + (sgn > 0 ? .18 : -.18), .1], RF: [x + (sgn > 0 ? -.18 : .18), -.1], lean: .06, twist: sgn * .16, RH: [.06 + sgn * .2, -.22, .72], LH: [.06 - sgn * .2, .22, .72] }), 'lin']); }
K.push([6.75, stand(1.02, { lean: -.06 }), 'back'], [7.2, stand(1.02)]);
KEYS.K = K;
const face = t => t > 3.44 && t < 3.75 ? { state: 'angry', open: 0, ...kiritoSaccade417(t) } : t >= 4.5 ? { state: 'serious', open: 1, ...kiritoSaccade417(t) } : { state: 'serious', open: 0 };
const KR = kiritoRobe417(face, { legs: t => t < 4.48 ? 'cross' : 'stand' });
window.renderFrame = t => {
  cache.clear(); air(t);
  const J = KR.draw(t);
  if (t < 4.48) { const v = t < 1.4 ? 0 : t < 3 ? 1 : 2;
    if (v === 0) look(V3(2.4, -1.5, .75), V3(0, 0, .5), 30);
    else if (v === 1) look(V3(.2, -2.6, .8), V3(0, 0, .6), 32);
    else look(V3(1.5, -.55, 1.0), V3(0, -.08, .85), 34); }
  else look(V3(J.hip.x + 1.2, -3.2, 1.0), V3(J.hip.x, 0, .9), 30);
  grade(t, 0);
};
window.renderFrame(0); window.DUR = 7.2; window.READY = true;
}
