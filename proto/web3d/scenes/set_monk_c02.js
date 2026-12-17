// set_monk_c02: study views of sets/grandpa_house.js (0-3) and sets/ramen_shop.js (3-6), plus the childhood flat (6-8).
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include sets/tartarus/kit.js
//#include sets/childhood_flat.js
//#include sets/grandpa_house.js
//#include sets/ramen_shop.js
{
const w = globalThis.testFilm ? 640 : 1280, h = w * 9 / 16; gl.setSize(w, h, false); cv.width = w; cv.height = h;
const grade = compose417(w, h), CF = buildChildhoodFlat(), GH = buildGrandpaHouse(), RS = buildRamenShop();
window.renderFrame = t => { const s = t < 3 ? GH : t < 6 ? RS : CF; for (const x of [CF, GH, RS]) x.show(x === s);
  GH.shoji(t > 1 ? 1 : 0); GH.tv(t > 2 ? 1 : 0); RS.wipe(1); RS.write({ words: [{ text: 'MANY', t0: 0, t1: .5, strike: .6 }, { text: 'ONE', t0: .8, t1: 1.2, strike: 1.3 }, { text: 'NONE', t0: 1.5, t1: 1.9 }], circle: 2.0 }, 5); CF.mode('evening');
  s.env(); s.live(t);
  const v = Math.floor(t * 2) % 6, C = s === GH ? [GH.cams.wide, GH.cams.door, GH.cams.table, GH.cams.frame, [V3(4.25, 2.0, .75), V3(4.25, .5, .65), 35], GH.cams.wide][v] : s === RS ? [RS.cams.medium, RS.cams.wide, RS.cams.insertCard, RS.cams.tile, RS.cams.medium, RS.cams.wide][v] : [CF.cams.wide, CF.cams.table, CF.cams.mirror, CF.cams.wide][v % 4];
  look(C[0], C[1], C[2]); grade(t, 0); };
window.renderFrame(0); window.DUR = 8; window.READY = true;
}
