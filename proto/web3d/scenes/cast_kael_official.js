// Paired cast study: kael_official (seed 0, the dignitary) next to Kirito (proto/web3d/STUDIO417.md). bash tests/studio417.sh cast_kael_official
// 4 neutral (hands folded), 5 intent (palms pressed, the slow bow), 6 recoil (the open palm raised to the memorial); 7-9 walk, stop, turn;
// 10.0 extra: the dignitary with four mourners (seeds 1-4), the TV memorial group of c11_s013 (Kael himself is a tkActor: not in this study).
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include src/animation/FaceActing417.js
//#include characters/earthkit417.js
//#include characters/kael_official.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
globalThis.STUDY = { id: 'kael_official', make: () => kaelOfficial417('KO', 0),
  neutral: 'normal, level, dash', intent: 'closed, sad, dash', recoil: 'normal, level, smile',
  rest: Object.assign({ lean: -.02, hp: -.02 }, OFFICIAL_POSES.fold),
  sign: { intent: OFFICIAL_POSES.bow, recoil: OFFICIAL_POSES.palm } };
//#include scenes/castStudyEarth.js
{ const crowd = [];
  for (let i = 1; i <= 4; i++) { const c = kaelOfficial417('KO' + i, i); c.root.visible = false; crowd.push(c);
    const pos = [[-1.1, 1.0], [-.4, 1.25], [1.2, 1.1], [1.9, .8]][i - 1]; EK.home(c, V3(pos[0], pos[1], 0), -Math.PI / 2 + [.2, .05, -.1, -.25][i - 1]);
    KEYS['KO' + i] = [[0, at(0, Object.assign({}, i % 2 ? OFFICIAL_POSES.fold : OFFICIAL_POSES.press, { hp: .1 + .05 * i }))]];
    const F = new FaceActing417({ fps: 30, shots: [] }, c.who, { keys: [{ t: 0, face: i % 2 ? 'closed, sad, dash' : 'normal, sad, dash' }] }); c.faceAt = t => F.sample(t); }
  const rf0 = window.renderFrame;
  window.renderFrame = t => {
    const grp = t >= 10; for (const c of crowd) c.root.visible = grp;
    if (!grp) return rf0(t);
    cache.clear(); HOME.K[0].set(-.75, 0, 0); HOME.K[1] = -Math.PI / 2; HOME.KO[0].set(.75 / CS.s, 0, 0); HOME.KO[1] = -Math.PI / 2 - .25;
    poseChar(KS, 0); poseChar(CS, 0); for (const c of crowd) poseChar(c, t);
    look(V3(0, -6.8, 1.6), V3(.3, .5, 1.1), 32); finishS(t, 0);
  };
}
window.DUR = 10.5;
