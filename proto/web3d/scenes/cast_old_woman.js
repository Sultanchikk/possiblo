// Paired cast study: old_woman next to Kirito (proto/web3d/STUDIO417.md). bash tests/studio417.sh cast_old_woman
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include src/animation/FaceActing417.js
//#include characters/earthkit417.js
//#include characters/old_woman.js
globalThis.STUDY = { id: 'old_woman', make: () => oldWoman417('W'), neutral: 'normal, sad, smile', intent: 'normal, raised, dash', recoil: 'wide, sad, o', sign: { intent: { RH: [.25, -.05, .95], cR: .1, puR: 1, LH: [.25, .05, .95], cL: .5 }, recoil: { lean: -.05, hp: .12 } } };
//#include scenes/castStudyEarth.js
