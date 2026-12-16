// Paired cast study: park_kid (the hopscotch girl, seed 0) next to Kirito (proto/web3d/STUDIO417.md). bash tests/studio417.sh cast_park_kid
// 4 neutral, 5 intent (crouches and chalks a square, tongue out), 6 recoil (startled o); 7-9 walk, stop, turn; 10.5 extra: hop on one foot, grin.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include src/animation/FaceActing417.js
//#include characters/earthkit417.js
//#include characters/park_kid.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
globalThis.STUDY = { id: 'park_kid', make: () => { const c = parkKid417('PK', 0); c.grin = t => t > 9.95 ? 1 : 0; return c; },
  neutral: 'normal, raised, smile', intent: 'normal, level, smirk', recoil: 'wide, raised, o',
  rest: { lean: .06, hp: .06 },
  sign: { intent: PARK_KID_POSES.crouch, recoil: { lean: -.14, hp: -.12, LH: [.15, .3, .95], RH: [.15, -.3, .95], cL: .1, cR: .6 } } };
//#include scenes/castStudyEarth.js
KEYS.PK.push([9.95, at(1.84, Object.assign({}, PARK_KID_POSES.hop, { yaw: -Math.PI / 2, hx: 0, hy: 1.84, LF: [1.89, .1], RF: [1.77, -.1] }))], [10.25, at(1.84, Object.assign({}, PARK_KID_POSES.hop, { yaw: -Math.PI / 2, hx: 0, hy: 1.84, hz: .9, LF: [1.89, .1], RF: [1.77, -.1] }))]);
window.DUR = 11;
// extra 11.0 / 11.5: seeds 1 (cap, windbreaker) and 2 (curly mop, vest) beside seed 0, front and three-quarter
{ const kids = [1, 2].map(sd => { const c = parkKid417('PK' + sd, sd); c.root.visible = false; EK.home(c, V3(.75 + sd * .55, 0, 0), -Math.PI / 2); KEYS['PK' + sd] = [[0, at(0, { lean: .06, hp: .06 })]];
    const F = new FaceActing417({ fps: 30, shots: [] }, c.who, { keys: [{ t: 0, face: sd === 1 ? 'happy, raised, smile' : 'normal, raised, o' }] }); c.faceAt = t => F.sample(t); return c; });
  const rf0 = window.renderFrame;
  window.renderFrame = t => { const x = t >= 11; for (const c of kids) c.root.visible = x; if (!x) return rf0(t);
    cache.clear(); const yw = t >= 11.5 ? -Math.PI / 4 : 0; HOME.K[0].set(-.75, 0, 0); HOME.K[1] = -Math.PI / 2 + yw; HOME.PK[0].set(.75 / CS.s, 0, 0); HOME.PK[1] = -Math.PI / 2 + yw;
    for (const c of kids) HOME[c.who][1] = -Math.PI / 2 + yw;
    poseChar(KS, 0); poseChar(CS, 0); for (const c of kids) poseChar(c, t); look(V3(.3, -5.2, 1.0), V3(.3, 0, .75), 30); finishS(t, 0); };
}
window.DUR = 12;
