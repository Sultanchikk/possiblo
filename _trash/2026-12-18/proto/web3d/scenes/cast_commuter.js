// Paired cast study: commuter next to Kirito (proto/web3d/STUDIO417.md). bash tests/studio417.sh cast_commuter
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include src/animation/FaceActing417.js
//#include characters/earthkit417.js
//#include characters/commuter.js
globalThis.STUDY = { id: 'commuter', make: () => commuter417('C', 1), neutral: 'normal, sad, dash', intent: 'normal, level, dash', recoil: 'wide, raised, o', sign: { intent: { LH: [.22, .05, 1.25], RH: [.22, -.05, 1.25], cL: .5, cR: .5 }, recoil: { lean: -.12, hp: .1 } } };
//#include scenes/castStudyEarth.js
