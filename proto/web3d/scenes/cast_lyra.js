// Cast study: Lyra next to Kirito (c05-c07: toned, suit wear .6). 4 neutral (smirk, cup in the left hand, weight on one hip),
// 5 intent (teasing: brow up, flicks a bolt with the right hand), 6 recoil (a dodge: lean back, head turned, eyes wide).
//#include lib/castStudy417.js
//#include characters/lyra.js
const LY0 = { hy: .025, roll: -.03, LF: [.06, .1], RF: [-.1, -.09], LH: [.24, .14, 1.0], cL: .7, poleL: [-.4, .6, -.5], RH: [.06, -.22, .7], cR: .35 };
castStudy417({
  height: 1.85, kirito: { wear: .6, build: 'toned' },
  make: home => { const a = lyra417('LY', { home }); a.cup = 'L'; return a; },
  head: a => lyraHead(a),
  poses: { neutral: tkAt(0, LY0), cadence: .85, stride: 1.12, walkBase: { hz: .91, LH: [.24, .14, 1.0], cL: .7, poleL: [-.4, .6, -.5] },
    intent: tkAt(0, { ...LY0, hp: -.05, hyw: .2, RH: [.3, -.24, 1.2], cR: .6, poleR: [-.3, -.8, -.3] }),
    recoil: tkAt(0, { ...LY0, lean: -.14, twist: .3, hyw: -.45, hp: -.08, RH: [.02, -.32, .9], cR: .2 }) },
  face: (a, st, t) => {
    a.face = st === 'intent' ? 'normal, raised, smirk' : st === 'recoil' ? 'wide, raised, o' : 'normal, level, smirk';
    a.live = { blink: t > 4.5 && t < 4.6 ? 1 : 0, gaze: st === 'intent' ? [.6, 0] : [0, 0] };
  },
});
