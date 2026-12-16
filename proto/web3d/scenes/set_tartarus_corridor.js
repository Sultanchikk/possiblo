// Set check for sets/tartarus_corridor.js: one view per second (alarm strobe), then the dark_sparks cell 417.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/tartarus417_kit.js
//#include characters/warden.js
//#include sets/tartarus_corridor.js
{
  const w = globalThis.testFilm ? 960 : 1280, h = w * 9 / 16;
  gl.setSize(w, h, false); cv.width = w; cv.height = h; gl.shadowMap.enabled = true;
  const CB = tartarusCorridor(), grade = compose417(w, h);
  window.renderFrame = t => {
    cache.clear(); const s = Math.floor(t);
    CB.counter(s === 0 ? 13999 : 14000); CB.doorHole(s === 2); CB.blast(s === 3 ? .4 : 0);
    if (s < 5) CB.alarm(t + .05, [0, 0, -5, 8, 0][s]); else CB.dark(t, [{ p: V3(1.6, 4.6, 2.0), k: 1 }, { p: V3(1.1, 5.0, 1.4), k: .7 }]);
    CB.chalk(s === 5 ? .7 : 0);
    if (s === 0) look(V3(-6, 0, 1.6), V3(20, 0, 2.1), 24);
    else if (s === 1) look(V3(.8, -1.2, .18), V3(.4, -3, .9), 18);
    else if (s === 2) look(V3(-3, -.8, 1.3), V3(-7, .2, 1.2), 22);
    else if (s === 3) look(V3(4, 1.6, .6), V3(9.5, -2.5, 2.2), 20);
    else if (s === 4) look(V3(2, -2.2, 3.1), V3(9, 0, 3.6), 22);
    else look(V3(1.38, 2.2, 1.3), V3(1.38, 5.6, 1.4), 16);
    grade(t, 0);
  };
  window.renderFrame(0); window.DUR = 6; window.READY = true;
}
