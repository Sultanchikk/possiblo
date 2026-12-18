// Set study: junk_corner (c06). t 0 wide from the front, 1 reverse from the terminal, 2 low close at Kirito's crate, 3 porthole side.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include characters/kirito_jumpsuit417.js
//#include sets/junk_corner.js
//#include lib/tartarusVFX417.js
{
const w = W, h = Math.round(w * 9 / 16); gl.setSize(w, h, false); cv.width = w; cv.height = h; gl.shadowMap.enabled = true;
K_BLIND = false; K_BAND = false; CALM = 1;
anime.ink2 = true; INKC.set('#0E1015'); anime.outline = .0065; anime.edge = .9; anime.grain = .026; anime.bloom = .4; anime.rim = 1;
const JC = junkCorner(), grade = compose417(w, h);
const K = kiritoJumpsuit417({ home: [V3(), 0], wear: .5 });
const s = JC.seats.kirito; K.root.position.set(s.x, s.y, 0); HOME.K[1] = Math.PI * .45;
KEYS.K = [[0, tkAt(0, { hz: (s.z + .06), lean: .12, hp: .1, LF: [.42, .13], RF: [.42, -.13], LH: [.3, .2, .55], RH: [.3, -.2, .55], idle: 1 })]];
tkWarp(K, .045, [K.o.head]); tkInk2(scene); const finishFx = vfxFinish(w, h), paperFx = vfxPaper(w, h);
window.renderFrame = T => { cache.clear(); JC.light(T, { holo: 1 }); JC.term([{ t: 'ARCHIVE // SHIPPING' }, { t: '> open manifests' }], 1); K.face = 'idle'; tkPose(K, T);
  const c = [[V3(.3, -3.6, 1.7), V3(.1, 2.0, .9), 30], [V3(1.3, 3.4, 1.6), V3(-.4, .6, .8), 30], [V3(-1.2, -.6, .7), V3(-.4, .95, .9), 32], [V3(1.5, .5, 1.5), V3(-4.4, -1.2, 1.8), 30]][Math.floor(T) % 4];
  look(c[0], c[1], c[2]); grade(T, 0); finishFx(g, T); paperFx(g, T, 1); };
window.renderFrame(0); window.DUR = 4; window.READY = true;
}
