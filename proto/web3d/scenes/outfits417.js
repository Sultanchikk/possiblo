// outfits417: Kirito's c02 outfits side by side on the study stage (live hoodie, ramen apron, little Kirito): 0-2 stand and turn,
// 2-4 walk toward the lens (hem, sleeves, strings and the apron lag), 4-6 the kid nods and winks with both eyes. Cameras: wide, then close-ups.
//#include lib/castStudyMonk417.js
//#include src/animation/Robe417.js
//#include src/animation/Hoodie417.js
//#include characters/kirito_outfits417.js
{
const w = globalThis.testFilm ? 640 : 1280, h = w * 9 / 16;
gl.setSize(w, h, false); cv.width = w; cv.height = h;
const grade = monkStage417(w, h);
const st = (x, e = {}) => P({ hz: .915, lean: 0, twist: 0, hp: 0, LH: [.06, .23, .704], RH: [.06, -.23, .704], LF: [x + .085, .114], RF: [x - .085, -.114], hx: x, idle: 1, stepH: .1, calm: 1, ...e });
const walk = (t0) => { const k = [[t0, st(0)]]; for (let i = 0; i < 6; i++) { const x = .34 * (i + 1), s = i % 2 ? 1 : -1;
  k.push([t0 + .3 * (i + 1), st(x - .17, { LF: [x + (s > 0 ? .17 : -.17), .1], RF: [x + (s > 0 ? -.17 : .17), -.1], lean: .07, twist: s * .17, RH: [.06 + s * .22, -.22, .72], LH: [.06 - s * .22, .22, .72], hp: .02 })]); }
  k.push([t0 + 2.1, st(2.04, { lean: -.05 }), 'back'], [t0 + 2.4, st(2.04)]); return k; };
KEYS.KH = [[0, st(0)], [1.0, st(0, { yaw: .9, twist: .2 }), 'back'], [1.9, st(0)], ...walk(2.0)];
KEYS.KA = [[0, st(0, { RH: [.3, -.12, .95], LH: [.3, .12, .95], cR: .5, cL: .3, lean: .15 })], [.4, st(0, { RH: [.38, -.02, .93], LH: [.3, .12, .95], cR: .5, lean: .2 }), 'io'], [.8, st(0, { RH: [.3, -.2, .95], LH: [.3, .12, .95], cR: .5, lean: .15 }), 'io'],
  [1.2, st(0, { RH: [.38, -.02, .93], LH: [.3, .12, .95], cR: .5, lean: .2 }), 'io'], [1.9, st(0)], ...walk(2.0)];
KEYS.LK = [[0, st(0)], [4.2, st(0)], [4.4, st(0, { hp: .25 }), 'out'], [4.6, st(0, { hp: -.05 }), 'back'], [4.8, st(0, { hp: .25 }), 'out'], [5.0, st(0, { hp: 0 }), 'back'], [6, st(0)]];
const face = t => ({ state: 'serious', open: 1, ...kiritoSaccade417(t) });
const kidFace = t => (t > 5.2 && t < 5.6 ? { state: 'serious', open: 0 } : { state: 'surprised', open: 1, ...kiritoSaccade417(t, 3) });
const KH = kiritoOutfit417('KH', face, { outfit: 'hoodie', home: [V3(-1.2, 0, 0), -Math.PI / 2] });
const KA = kiritoOutfit417('KA', face, { outfit: 'ramen_apron', home: [V3(0, 0, 0), -Math.PI / 2] });
const LK = kiritoOutfit417('LK', kidFace, { outfit: 'hoodie', kid: true, home: [V3(1.2, 0, 0), -Math.PI / 2] });
window.renderFrame = t => {
  cache.clear();
  for (const K of [KH, KA, LK]) { if (t >= 2 && t < 4.5) HOME[K.id][1] = -Math.PI / 2; K.draw(t); }
  if (t < 2) look(V3(0, -4.6, 1.2), V3(0, 0, .85), 30);
  else if (t < 4.5) look(V3(0, -5.2, 1.0), V3(0, -1.0, .8), 30);
  else { const hc = LK.head(); look(hc.clone().add(V3(0, -1.4, 0)), hc, 40); }
  grade(t, 0);
};
window.renderFrame(0); window.DUR = 6; window.READY = true;
}
