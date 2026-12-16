// Paired cast study: scientist next to Kirito (proto/web3d/STUDIO417.md). bash tests/studio417.sh cast_scientist
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include src/animation/FaceActing417.js
//#include characters/earthkit417.js
//#include characters/scientist.js
globalThis.STUDY = { id: 'scientist', make: () => scientist417('SC'), neutral: 'normal, raised, dash', intent: 'wide, raised, shout', recoil: 'wide, sad, o', sign: { intent: { RH: [.55, -.05, 1.3], cR: .9, ixR: 1, lean: .15 }, recoil: { lean: -.1 } } };
//#include scenes/castStudyEarth.js
