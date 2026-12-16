// Paired cast study: the Director next to Kirito (proto/web3d/STUDIO417.md). bash tests/studio417.sh cast_director
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include src/animation/FaceActing417.js
//#include characters/earthkit417.js
//#include characters/director.js
globalThis.STUDY = {
  id: 'director', make: () => director417('D'),
  neutral: 'normal, level, dash', intent: 'happy, level, smile', recoil: 'normal, frown, grim',
  rest: { hp: .03, lean: -.01 },                                     // perfect posture: chest up, chin level
  sign: { intent: { RH: [.16, -.04, 1.17], cR: .8, ixR: 1, hp: -.04 }, recoil: { hyw: -.3, lean: -.04, hp: .08 } },   // taps the tie pin; turns his head away
};
//#include scenes/castStudyEarth.js
