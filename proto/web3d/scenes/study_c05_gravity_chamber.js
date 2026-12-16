// study: sets/gravity_chamber.js (c05). One camera per second; t 0 beam, 1 lamps (panel close), 2 red10 (cracks, wrappers, upgrade), 3 door (ceiling).
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include characters/kirito_jumpsuit417.js
//#include sets/gravity_chamber.js
//#include lib/tartarusVFX417.js
//#include lib/tartarusFight417.js
{
const w = W, h = H;
gl.setSize(w, h, false); cv.width = w; cv.height = h; gl.shadowMap.enabled = true;
K_BLIND = false; K_BAND = false; CALM = 1;
anime.ink2 = true; INKC.set('#0E1015'); anime.outline = .0065; anime.edge = .9; anime.grain = .026; anime.bloom = .4; anime.rim = 1;
const GC = gravityChamber(), grade = compose417(w, h), finishFx = vfxFinish(w, h);
const K = kiritoJumpsuit417({ home: [V3(), 0], wear: .3, build: 'slim' });
tkWarp(K, .045, [K.o.head]);
tkInk2(scene);
const V = [
  [V3(-1.2, -4.3, 1.5), V3(2.5, 1.2, 1.0), 30, { preset: 'beam' }, [V3(.6, .2, 0), 2.6]],
  [V3(3.0, .3, 1.5), V3(4.55, .7, 1.35), 32, { preset: 'lamps' }, [V3(3.6, -.6, 0), 0]],
  [V3(-3.2, 2.8, 2.6), V3(1.6, -1.5, .2), 30, { preset: 'red10' }, [V3(.2, -.4, 0), -.8]],
  [V3(2.6, 3.2, .9), V3(-.4, -4.6, 2.9), 29.5, { preset: 'door' }, [V3(.3, -2.6, 0), -2]],
];
window.renderFrame = T => {
  cache.clear();
  const i = Math.min(3, Math.floor(T)), v = V[i];
  GC.crackHide(); GC.upgrade(false);
  if (i === 0) { GC.dial(1); GC.screen(''); GC.lever(0); GC.dust(1); GC.wrappers(1); }
  if (i === 1) { GC.dial(3); GC.screen('3G'); GC.lever(.6); GC.dust(.35); GC.wrappers(12); }
  if (i === 2) { GC.dial(10); GC.screen('TEN G', '#ff5040'); GC.lever(1); GC.dust(0); GC.wrappers(40); GC.upgrade(true);
    GC.crack(0, .2, -.4, 1.1, 1.8); GC.crack(1, -1.6, 1.2, .7, .6); }
  if (i === 3) { GC.dial(5); GC.screen('5G'); GC.lever(1); GC.dust(0); GC.wrappers(30); GC.crack(0, 1.0, 1.0, 1.2, 1.5); GC.ceilCrack(0, -.3, -2.6, 1.0, 1); }
  GC.light(T, v[3]);
  K.root.visible = true; K.root.position.copy(v[4][0]); HOME.K[1] = v[4][1]; KEYS.K = [[0, tkAt(0, { idle: 1 })]]; K.face = 'idle';
  tkPose(K, T);
  look(v[0], v[1], v[2]);
  tkInk2Tick(T);
  grade(T, 0);
  finishFx(g, T);
};
window.renderFrame(0); window.DUR = 4; window.READY = true;
}
