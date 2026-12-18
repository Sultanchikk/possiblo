// Paired cast study: Elena next to Kirito (proto/web3d/STUDIO417.md). bash tests/studio417.sh cast_elena
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include src/animation/FaceActing417.js
//#include characters/earthkit417.js
//#include characters/elena.js
globalThis.STUDY = {
  id: 'elena', make: () => elena417('EL'),
  neutral: 'normal, level, dash', intent: 'normal, frown, grim', recoil: 'happy, raised, smirk',
  rest: { hp: .05, lean: .04 },                                       // forward over the hips
  sign: { intent: { RH: [.42, -.05, 1.3], cR: .2, lean: .12 }, recoil: { hyw: .3, lean: -.03, hp: -.05 } },   // the jab of the heel of the hand (pins a photo); the dry laugh
};
//#include scenes/castStudyEarth.js
