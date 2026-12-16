// Cast study: level9_inmate next to Kirito (athletic, year 40). 4 neutral (hunched, twitching), 5 intent (the chain arm cocks, snarl), 6 recoil (head jerks back).
//#include lib/castStudy417.js
//#include characters/level9_inmate.js
const L90 = { hz: .82, lean: .38, hp: .25, LF: [.14, .16], RF: [-.12, -.16], cL: .9, cR: 1, RH: [.05, -.3, .55], LH: [.2, .22, .75] };
castStudy417({
  height: 1.8, kirito: { wear: .55 },
  make: home => level9Inmate417('L9I', { home }),
  poses: { neutral: tkAt(0, L90), stride: .9, walkBase: { hz: .8, lean: .35 }, intent: tkAt(0, { ...L90, RH: [-.25, -.35, 1.0], twist: .4 }), recoil: tkAt(0, { ...L90, lean: .1, hp: -.2 }) },
  face: (a, st, t) => { a.face = st === 'intent' ? 'rage, frown, shout' : 'rage, frown, snarl'; a.live = { blink: 0, gaze: [0, 0], twitch: 1 }; },
});
