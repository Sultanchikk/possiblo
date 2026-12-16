// Paired cast study: barista next to Kirito (proto/web3d/STUDIO417.md). bash tests/studio417.sh cast_barista
// 4 neutral (cup in the left hand, marker in the right), 5 intent (letters "KIRITO" on the cup, tongue at the corner),
// 6 recoil (holds the cup up beside his face and waves with the marker hand, as at the window in c11_s025); 7-9 walk, stop, turn.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include src/animation/FaceActing417.js
//#include characters/earthkit417.js
//#include characters/barista.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
globalThis.STUDY = { id: 'barista', make: () => { const c = barista417('BA'); c.writeU = t => t < 4.4 ? 0 : t > 5.3 ? 1 : (t - 4.4) / .9; return c; },
  neutral: 'normal, level, smile', intent: 'normal, frown, smirk', recoil: 'happy, raised, smile',
  rest: { LH: [.16, .22, .9], cL: .75, cR: .7 },
  sign: { intent: BARISTA_POSES.write, recoil: BARISTA_POSES.show } };
//#include scenes/castStudyEarth.js
{ const keep = KEYS.BA.filter(k => !(k[0] > 4.41 && k[0] < 5.41)), rest = keep[0][1], strokes = [];
  baristaWriteKeys(strokes, 4.4, 1.0, { hx: rest.hx, LF: rest.LF, RF: rest.RF, hz: rest.hz, twist: 0, idle: 1 });
  const waves = []; for (let i = 0; i < 4; i++) waves.push([5.75 + i * .2, add(rest, Object.assign({}, BARISTA_POSES.wave, { RH: [.14, -.38 + (i % 2 ? .1 : 0), 1.58] }))]);
  KEYS.BA = keep.concat(strokes, waves).sort((a, b) => a[0] - b[0]); }
