// Cast study: Grunt next to Kirito (c04: slim, new jumpsuit). 4 neutral (bored), 5 intent (flick loaded: index under the thumb), 6 recoil (flick released).
//#include lib/castStudy417.js
//#include characters/grunt.js
const GR0 = { hz: .82, lean: .18, hp: .1, LF: [.1, .19], RF: [-.08, -.19], cL: .5, cR: .5, RH: [.12, -.36, .64], LH: [.12, .36, .64], poleL: [-.3, .9, -.5], poleR: [-.3, -.9, -.5] };
castStudy417({
  height: 3.7, kirito: { wear: 0, build: 'slim' },
  make: home => grunt417('GR', { home }),
  poses: { neutral: tkAt(0, GR0), cadence: 1.8, walkBase: { hz: .8, lean: .2 },
    intent: tkAt(0, { ...GR0, RH: [.42, -.2, .95], cR: .9, ixR: 0, pr: .5 }),
    recoil: tkAt(0, { ...GR0, RH: [.46, -.2, .97], cR: .9, ixR: 1 }) },
  face: (a, st, t) => { a.face = st === 'intent' ? 'normal, level, dash' : st === 'recoil' ? 'closed, level, dash' : 'normal, level, dash'; a.live = { blink: t > 4.6 && t < 4.7 ? 1 : 0 }; },
});
