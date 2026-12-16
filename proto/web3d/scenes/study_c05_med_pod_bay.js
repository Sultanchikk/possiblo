// study: sets/med_pod_bay.js (c05). t 0 top-down on the hero pod (lid shut), 1 macro muscle half knit, 2 monitor (lid open), 3 wide with arms stitching.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include characters/kirito_jumpsuit417.js
//#include sets/med_pod_bay.js
//#include lib/tartarusVFX417.js
//#include lib/tartarusFight417.js
{
const w = W, h = H;
gl.setSize(w, h, false); cv.width = w; cv.height = h; gl.shadowMap.enabled = true;
K_BLIND = false; K_BAND = false; CALM = 1;
anime.ink2 = true; INKC.set('#0E1015'); anime.outline = .0065; anime.edge = .9; anime.grain = .026; anime.bloom = .4; anime.rim = 1;
const MP = medPodBay(), grade = compose417(w, h), finishFx = vfxFinish(w, h);
const K = kiritoJumpsuit417({ home: [V3(), 0], wear: .3, build: 'slim' });
tkWarp(K, .045, [K.o.head]);
tkInk2(scene);
const V = [
  [V3(.25, -.45, 3.0), V3(.15, 0, .7), 32, [V3(1.3, .9, 0), -2.5]],
  [V3(.22, -.42, 1.3), V3(0, 0, 1.05), 34, null],
  [V3(1.6, -2.4, 1.5), V3(.55, -.95, 1.3), 32, [V3(1.5, -.6, 0), 1.2]],
  [V3(4.9, -4.3, 2.3), V3(-1.5, 1.2, .9), 29.5, [V3(2.6, -.4, 0), 0]],
];
window.renderFrame = T => {
  cache.clear();
  const i = Math.min(3, Math.floor(T)), v = V[i];
  MP.lid([0, 0, 1, 1][i]); MP.arms(T, [0, 1, 0, 1][i]); MP.muscle(i === 1 ? .5 : -1, T);
  MP.monitor(i === 2 ? ['TISSUE REPAIR: 100%', 'RETURN TO WORK.'] : ['REPAIR IN PROGRESS', 'DAY 212'], i === 2 ? '#7dff9a' : '#7fe0ff');
  MP.light(T, { door: i === 3 ? 1 : .4 });
  K.root.visible = !!v[3]; if (v[3]) { K.root.position.copy(v[3][0]); HOME.K[1] = v[3][1]; } KEYS.K = [[0, tkAt(0, { idle: 1 })]]; K.face = 'idle';
  tkPose(K, T);
  look(v[0], v[1], v[2]);
  tkInk2Tick(T);
  grade(T, 0);
  finishFx(g, T);
};
window.renderFrame(0); window.DUR = 4; window.READY = true;
}
