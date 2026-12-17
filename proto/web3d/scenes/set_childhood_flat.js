// set_childhood_flat: study views of sets/childhood_flat.js (evening 0-3, night 3-5).
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include sets/tartarus/kit.js
//#include sets/childhood_flat.js
{
const w = globalThis.testFilm ? 640 : 1280, h = w * 9 / 16; gl.setSize(w, h, false); cv.width = w; cv.height = h;
const grade = compose417(w, h), CF = buildChildhoodFlat();
window.renderFrame = t => { CF.mode(t < 3 ? 'evening' : 'night'); CF.door(t >= 1.5 && t < 2.5 ? 1 : t >= 3 ? .45 : 0); CF.wardrobe(t >= 2 && t < 3 ? 1 : 0, (t % 1)); CF.calendar(t >= 2.5 && t < 3 ? (t - 2.5) * 14 : 0); CF.tail(t >= 4 ? 1 : 0);
  CF.env(); CF.live(t);
  const v = Math.floor(t) % 5, C = [CF.cams.wide, CF.cams.mirror, [V3(3.0, 1.0, 1.4), V3(4.6, 2.3, 1.2), 28], [V3(2.4, .3, 1.3), V3(3.6, 4.2, 1.1), 30], [V3(1.4, 2.6, 1.1), V3(1.4, 4.2, 1.4), 30]][v];
  look(C[0], C[1], C[2]); grade(t, 0); };
window.renderFrame(0); window.DUR = 5; window.READY = true;
}
