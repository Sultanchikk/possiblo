// Paired cast study: anchor next to Kirito (proto/web3d/STUDIO417.md). bash tests/studio417.sh cast_anchor
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include src/animation/FaceActing417.js
//#include characters/earthkit417.js
//#include characters/anchor.js
globalThis.STUDY = { id: 'anchor', make: () => anchor417('AN'), neutral: 'normal, level, smile', intent: 'normal, raised, dash', recoil: 'normal, sad, dash', sign: { intent: { LH: [.3, .1, .95], RH: [.3, -.1, .95] }, recoil: { hr: .15 } } };
//#include scenes/castStudyEarth.js
