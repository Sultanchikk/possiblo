// Cast study: prisoner_insect next to Kirito. 4 neutral, 5 intent (claws up, mandibles open, wings buzz), 6 recoil (stagger, antennae down).
//#include lib/castStudy417.js
//#include characters/prisoner_insect.js
const I0 = { hz: .9, lean: .22, hp: -.1, LF: [.08, .11], RF: [-.08, -.11], cL: .3, cR: .3, RH: [.2, -.2, .9], LH: [.2, .2, .9] };
castStudy417({
  height: 1.85,
  make: home => prisonerInsect417('I', { home, seed: 1 }),
  poses: { neutral: tkAt(0, I0), cadence: .8, stride: .9, walkBase: { lean: .2 },
    intent: tkAt(0, { ...I0, lean: .35, hz: .85, LF: [.2, .13], RF: [-.15, -.13], RH: [.4, -.25, 1.35], LH: [.4, .25, 1.4], cL: .8, cR: .8 }),
    recoil: tkAt(0, { ...I0, lean: -.25, hp: -.3, LF: [.05, .15], RF: [-.3, -.15], RH: [.1, -.35, 1.1], LH: [.15, .35, 1.2] }) },
  face: (a, st, t) => { a.face = st === 'intent' ? 'rage, frown, shout' : st === 'recoil' ? 'wide, raised, o' : 'normal, level, dash'; a.buzz = st === 'intent' || t > 7 ? 1 : 0; },
});
