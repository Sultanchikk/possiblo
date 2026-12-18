// Set check for sets/tartarus_space.js
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/tartarus417_kit.js
//#include sets/tartarus_space.js
{
  const w = globalThis.testFilm ? 960 : 1280, h = w * 9 / 16;
  gl.setSize(w, h, false); cv.width = w; cv.height = h;
  const TS = tartarusSpace(), grade = compose417(w, h);
  window.renderFrame = t => {
    cache.clear(); const s = Math.floor(t);
    if (s === 0) look(V3(-10, -62, 6), V3(16, 0, 2), 24);
    else if (s === 1) look(V3(-3, -24, 1.2), V3(-3, 0, 1.2), 20);
    else { const hp = TS.onBand(TS.aH + .12, -.3, 5); look(hp.add(V3(-2, -3, .5)), TS.onBand(TS.aH, -.2, 0), 22); }
    TS.update(t, { ghost: s === 0 ? .8 : 0, door: s === 2 ? .7 : 0 });
    grade(t, 0);
  };
  window.renderFrame(0); window.DUR = 3; window.READY = true;
}
