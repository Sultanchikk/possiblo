// Paired cast study: a Helix soldier next to Kirito (proto/web3d/STUDIO417.md). bash tests/studio417.sh cast_helix_soldier
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include src/animation/FaceActing417.js
//#include characters/earthkit417.js
//#include characters/helix_soldier.js
globalThis.STUDY = {
  id: 'helix_soldier', make: () => { const c = helixSoldier417('HS0', 0); c.aim = .5; return c; },
  neutral: 'normal, level, dash', intent: 'normal, level, dash', recoil: 'normal, level, dash',
  rest: { hp: 0, lean: .02, RH: [.3, -.15, 1.15], cR: 1, LH: [.4, .05, 1.2], cL: 1 },   // rifle up at port arms
  sign: { intent: { RH: [.35, -.1, 1.45], LH: [.6, -.02, 1.45], hp: .05 }, recoil: { lean: -.1, hp: -.15 } },   // shoulders the rifle; recoils from a hit
};
//#include scenes/castStudyEarth.js
