// Yuna's city outfit (c03_s025, c04): yellow raincoat with the hood up, notebooks under the left arm, a phone in the right hand; next to Kirito.
// Stills: node render3d.mjs cast_yuna_city --stills <dir> 0.5 1.5 2.5 3.5 4.5 7.6 8.8 9.6
//#include lib/castStudyMonk417.js
//#include src/animation/Robe417.js
//#include characters/yuna.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
const YC0 = { hz: .9, hy: .02, roll: -.04, LF: [.1, .095], RF: [-.02, -.085], LH: [.08, .2, .8], RH: [.24, -.08, 1.08], cL: .6, cR: .55, poleL: [-.5, .9, -.2], poleR: [-.4, -.9, -.6], prR: -.6 };
castStudyMonk417({ height: 1.75 * .95, dur: 10, make: home => yuna417('YU', { home, outfit: 'city' }), head: a => yunaHead(a),
  poses: { neutral: tkAt(0, { ...YC0, hp: .22 }), intent: tkAt(0, { ...YC0, hp: .3, hyw: .3 }), recoil: tkAt(0, { ...YC0, lean: -.12, hp: -.05, shrug: .5 }), cadence: .85, stride: 1.05,
    walkBase: { hz: .9, hp: .2, LH: [.08, .2, .8], RH: [.24, -.08, 1.08], cL: .6, cR: .55, poleL: [-.5, .9, -.2], poleR: [-.4, -.9, -.6], prR: -.6 } },
  face: (a, st, t) => { a.face = st === 'recoil' ? 'wide, up, o' : 'normal, level, dash'; a.live = { gaze: [0, -.6] }; } });
