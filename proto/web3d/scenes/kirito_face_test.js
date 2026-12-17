// kirito_face_test: head close-ups of the new Kirito model (characters/kiritoSlim417.js) on the Tartarus stack, one expression per second.
// Stills at t = 0..11 (expression ids from makeKiritoInk names): Neutral, Calm, Smirk, Grin, Angry, Shout, Determined, Surprised, Sad, Blushing, Happy, Laughing.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include characters/warden.js
//#include characters/kiritoSlim417.js
//#include sets/tartarus_corridor.js
//#include lib/tartarusVFX417.js
//#include lib/tartarusFight417.js
//#include src/animation/ProceduralAnimeMotionPipeline.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = W, h = Math.round(w * 9 / 16);
gl.setSize(w, h, false); cv.width = w; cv.height = h; gl.shadowMap.enabled = true;
K_BLIND = false; K_BAND = false; CALM = 1;
anime.ink2 = true; INKC.set('#0E1015'); anime.outline = .0065; anime.edge = .9; anime.grain = .026; anime.bloom = .4; anime.rim = 1;
const CB = tartarusCorridor(), grade = compose417(w, h);
const K = kiritoSlim417('K'); HOME.K = [V3(), 0];
K.root.traverse(m => { if (m.isMesh && !m.material.transparent && m.material.side !== THREE.BackSide) m.layers.enable(1); });
const MOTION = new ProceduralAnimeMotionPipeline();
tkInk2(scene);
const paperFx = vfxPaper(w, h), finishFx = vfxFinish(w, h);
KEYS.K = [[0, P({ ...tkNeutral })], [12, P({ ...tkNeutral })]];
const IDS = [1, 2, 6, 7, 11, 13, 14, 17, 31, 26, 37, 38];
K.poseVisual = (pv => (J, t) => { const r = pv(J, t); K.model.face(IDS[clamp(Math.floor(t + 1e-6), 0, IDS.length - 1)], 0, 0); return r; })(K.poseVisual);
window.renderFrame = T => {
  cache.clear();
  CB.alarm(T, 0); CB.counter(14000, 1); CB.blast(0); CB.doorBreak(-1);
  MOTION.begin(); MOTION.pose(K, T);
  const hc = K.W.hc;
  look(V3(hc.x + 1.25, hc.y - .75, hc.z - .02), V3(hc.x, hc.y, hc.z - .06), 50);   // 3/4 front, head and shoulders
  tkInk2Tick(T);
  grade(T, 0);
  finishFx(g, T);
  paperFx(g, T, 1);
};
window.renderFrame(0); window.DUR = 12; window.READY = true;
}
