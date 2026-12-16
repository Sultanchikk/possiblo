// study: sets/cargo_elevator.js (c05). t 0 top of the shaft (amber), 1 gauge close at 10G mid-shaft, 2 deep (red) with the punishment landing, 3 tunnel landing; 4 crane shot without the cage.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include characters/kirito_jumpsuit417.js
//#include sets/cargo_elevator.js
//#include lib/tartarusVFX417.js
//#include lib/tartarusFight417.js
{
const w = W, h = H;
gl.setSize(w, h, false); cv.width = w; cv.height = h; gl.shadowMap.enabled = true;
K_BLIND = false; K_BAND = false; CALM = 1;
anime.ink2 = true; INKC.set('#0E1015'); anime.outline = .0065; anime.edge = .9; anime.grain = .026; anime.bloom = .4; anime.rim = 1;
const CE = cargoElevator(), grade = compose417(w, h), finishFx = vfxFinish(w, h);
const K = kiritoJumpsuit417({ home: [V3(), 0], wear: .3, build: 'slim' });
tkWarp(K, .045, [K.o.head]);
tkInk2(scene);
const V = [
  [V3(5.5, -6.5, 3.2), V3(0, 0, 1.2), 30, 0, null, [V3(.4, .3, 0), -1.9]],
  [V3(-1.2, -.3, 1.6), V3(-1.9, -1.35, 1.5), 32, .45, null, [V3(-.6, .6, 0), -2.4]],
  [V3(1.2, 1.2, 1.7), V3(0, -5, 1.4), 30, 1, 'punish', [V3(.2, -.9, 0), -1.57]],
  [V3(1.6, 1.1, 1.6), V3(-5, -.2, 1.1), 30, .7, 'tunnel', [V3(-1.4, .2, 0), 3.14]],
  [V3(.5, -3.2, 7), V3(3, 2, -9), 28, .3, null, null],
];
window.renderFrame = T => {
  cache.clear();
  const i = Math.min(4, Math.floor(T)), v = V[i];
  CE.cage.visible = i !== 4; CE.landing(v[4]); CE.gate(i === 2 || i === 3 ? 1 : 0); CE.gauge([2, 10, 20, 15, 5][i]); CE.cableStretch(i === 1 ? .8 : 0);
  CE.light(T, { depth: v[3] });
  K.root.visible = !!v[5]; if (v[5]) { K.root.position.copy(v[5][0]); HOME.K[1] = v[5][1]; } KEYS.K = [[0, tkAt(0, { idle: 1 })]]; K.face = 'idle';
  if (i === 4) { K.root.visible = true; K.root.position.set(5.5, 3, CE.ringZ(1)); HOME.K[1] = 1; }
  tkPose(K, T);
  look(v[0], v[1], v[2]);
  tkInk2Tick(T);
  grade(T, 0);
  finishFx(g, T);
};
window.renderFrame(0); window.DUR = 5; window.READY = true;
}
