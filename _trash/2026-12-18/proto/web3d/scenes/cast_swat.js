// Paired cast study: swat next to Kirito (proto/web3d/STUDIO417.md). bash tests/studio417.sh cast_swat
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include src/animation/FaceActing417.js
//#include characters/earthkit417.js
//#include characters/officer.js
//#include characters/swat.js
globalThis.STUDY = { id: 'swat', make: () => swat417('SW', 0), neutral: 'normal, level, dash', intent: 'normal, frown, dash', recoil: 'normal, raised, o', sign: { intent: { RH: [.25, -.12, 1.12], LH: [.55, -.02, 1.2], cR: .9, cL: .8, lean: .12, hp: .1 }, recoil: { lean: -.1, hp: -.1 } } };
//#include scenes/castStudyEarth.js
