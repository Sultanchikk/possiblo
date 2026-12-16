// Paired cast study: officer next to Kirito (proto/web3d/STUDIO417.md). bash tests/studio417.sh cast_officer
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include src/animation/FaceActing417.js
//#include characters/earthkit417.js
//#include characters/officer.js
globalThis.STUDY = { id: 'officer', make: () => officer417('O'), neutral: 'normal, frown, dash', intent: 'rage, frown, shout', recoil: 'wide, raised, o', sign: { intent: { RH: [.25, -.12, 1.12], LH: [.55, -.02, 1.2], cR: .9, cL: .8, lean: .1 }, recoil: { lean: -.1 } } };
//#include scenes/castStudyEarth.js
