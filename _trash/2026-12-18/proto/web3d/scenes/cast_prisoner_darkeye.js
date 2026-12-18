// Cast study: prisoner_darkeye next to Kirito. 4 neutral (still stare), 5 intent (lids narrow, head tilts), 6 recoil (head pulls back).
//#include lib/castStudy417.js
//#include characters/prisoner_darkeye.js
const DE0 = { hz: .9, lean: .12, hp: -.1, LF: [.08, .11], RF: [-.08, -.11], cL: .3, cR: .3, RH: [.04, -.22, .66], LH: [.04, .22, .66] };
castStudy417({
  height: 1.95, kirito: { wear: 0, build: 'slim' },
  make: home => prisonerDarkeye417('DE', { home }),
  poses: { neutral: tkAt(0, DE0), stride: 1.2, walkBase: { hz: .88, lean: .1 }, intent: tkAt(0, { ...DE0, hr: .3 }), recoil: tkAt(0, { ...DE0, lean: -.05, hp: .1 }) },
  face: (a, st, t) => { a.live = { blink: st === 'intent' ? .7 : 0, gaze: [0, 0] }; },
});
