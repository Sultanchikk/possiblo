// Paired cast study: billionaire next to Kirito (proto/web3d/STUDIO417.md). bash tests/studio417.sh cast_billionaire
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include src/animation/FaceActing417.js
//#include characters/earthkit417.js
//#include characters/billionaire.js
globalThis.STUDY = { id: 'billionaire', make: () => { const b = billionaire417('BL'); b.age = 1; return b; }, neutral: 'normal, level, smile', intent: 'normal, raised, smile', recoil: 'wide, raised, o', sign: { intent: { RH: [.28, -.12, 1.25], cR: .7, LH: [.1, .22, .72] }, recoil: { lean: -.05, hp: .12 } } };
//#include scenes/castStudyEarth.js
