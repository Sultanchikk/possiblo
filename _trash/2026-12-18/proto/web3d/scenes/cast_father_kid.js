// Paired cast study: father_kid next to Kirito (proto/web3d/STUDIO417.md). bash tests/studio417.sh cast_father_kid
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include src/animation/FaceActing417.js
//#include characters/earthkit417.js
//#include characters/father_kid.js
globalThis.STUDY = { id: 'father_kid', make: () => father417('FA'), neutral: 'normal, sad, dash', intent: 'happy, level, smile', recoil: 'wide, raised, o', sign: { intent: { LH: [.05, .2, 1.55], RH: [.05, -.2, 1.55], cL: .8, cR: .8 }, recoil: { lean: -.1, hp: .1 } } };
//#include scenes/castStudyEarth.js
