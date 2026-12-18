// Paired cast study: jogger next to Kirito (proto/web3d/STUDIO417.md). bash tests/studio417.sh cast_jogger
// 4 neutral, 5 intent (glance at the watch), 6 recoil (two fingers to the earbud, nod-smile); 7-9 walk, stop, turn; 10.0-11.0 extra: the run cycle.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include src/animation/FaceActing417.js
//#include characters/earthkit417.js
//#include characters/jogger.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
globalThis.STUDY = { id: 'jogger', make: () => jogger417('JG'),
  neutral: 'normal, level, dash', intent: 'normal, frown, grim', recoil: 'happy, level, smile',
  rest: { lean: .05, hp: -.03, cL: .55, cR: .55 },
  sign: { intent: JOGGER_POSES.watch, recoil: JOGGER_POSES.bud } };
//#include scenes/castStudyEarth.js
joggerRunKeys(KEYS.JG, 10.0, 1.84, 8, { dir: -1 });
window.DUR = 12.3;
