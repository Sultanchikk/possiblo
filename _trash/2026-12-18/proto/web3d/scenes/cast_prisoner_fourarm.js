// Cast study: prisoner_fourarm next to Kirito. 4 neutral, 5 intent (four fists up, rage), 6 recoil (all four hands up: the c01_s005 gag).
//#include lib/castStudy417.js
//#include characters/prisoner_fourarm.js
const F0 = { hz: .88, lean: .06, LF: [.1, .16], RF: [-.1, -.16], cL: .35, cR: .35, RH: [.06, -.27, .72], LH: [.06, .27, .72], L2H: [.02, .42, .66], R2H: [.02, -.42, .66], cL2: .35, cR2: .35 };
castStudy417({
  height: 2.0,
  make: home => prisonerFourarm417('F', { home, seed: 1 }),
  poses: { neutral: tkAt(0, F0), walkBase: { L2H: [.02, .42, .66], R2H: [.02, -.42, .66], cL2: .35, cR2: .35 },
    intent: tkAt(0, { ...F0, lean: .2, hz: .84, LF: [.22, .17], RF: [-.18, -.17], RH: [.35, -.18, 1.32], LH: [.2, .2, 1.36], L2H: [.35, .15, 1.0], R2H: [.25, -.18, .98], cL: 1, cR: 1, cL2: 1, cR2: 1 }),
    recoil: tkAt(0, { ...F0, lean: -.12, hp: .05, RH: [.05, -.42, 1.62], LH: [.05, .42, 1.62], L2H: [.05, .55, 1.15], R2H: [.05, -.55, 1.15], cL: 0, cR: 0, cL2: 0, cR2: 0 }) },
  face: (a, st, t) => { a.face = st === 'intent' ? 'rage, frown, zigzag' : st === 'recoil' ? 'wide, raised, o' : 'normal, level, dash'; },
});
