// Cast study: the Warden (2 x Kirito) next to Kirito (jumpsuit_417). 4 neutral, 5 intent (fist cocked, slit bright), 6 recoil.
//#include lib/castStudy417.js
//#include characters/warden.js
const W0 = { hz: .82, lean: .12, LF: [.1, .2], RF: [-.1, -.2], RH: [.12, -.34, .62], LH: [.12, .34, .62], cL: 1, cR: 1, poleL: [-.4, .6, -.6], poleR: [-.4, -.6, -.6] };
castStudy417({
  height: 3.6,
  make: home => warden417('W', { home }),
  poses: { neutral: tkAt(0, W0), cadence: 2.2, stride: 1.1, walkBase: { hz: .8, lean: .14 },
    intent: tkAt(0, { ...W0, lean: .3, twist: -.5, hz: .76, LF: [.3, .2], RF: [-.2, -.2], RH: [-.15, -.42, 1.25], LH: [.45, .2, 1.0] }),
    recoil: tkAt(0, { ...W0, lean: -.25, hp: -.3, hz: .8, LF: [.05, .2], RF: [-.35, -.2], RH: [.25, -.5, 1.1], LH: [.25, .5, 1.1] }) },
  face: (a, st, t) => { a.slit = st === 'intent' ? 1.3 : st === 'recoil' ? .3 + .7 * (Math.sin(t * 30) > 0) : .8 + .2 * Math.sin(t * 5); },
});
