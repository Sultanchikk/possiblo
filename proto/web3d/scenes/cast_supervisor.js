// Paired cast study: supervisor next to Kirito (proto/web3d/STUDIO417.md). bash tests/studio417.sh cast_supervisor
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include src/animation/FaceActing417.js
//#include characters/earthkit417.js
//#include characters/supervisor.js
globalThis.STUDY = { id: 'supervisor', make: () => supervisor417('S'), neutral: 'normal, raised, dash', intent: 'normal, raised, o', recoil: 'wide, raised, o', sign: { intent: { LH: [.2, .15, 1.0], RH: [.22, -.05, 1.02], cR: .6 }, recoil: { lean: -.12, hp: .1 } } };
//#include scenes/castStudyEarth.js
