// Cast study: Kael next to Kirito (c04, slim, new jumpsuit). 4 neutral (grim), 5 intent (chin-point, one brow up), 6 recoil (rage, jaw set).
//#include lib/castStudy417.js
//#include characters/kael.js
const KA0 = { hz: .9, lean: -.03, hp: .06, LF: [.07, .13], RF: [-.09, -.1], cL: .45, cR: .45, RH: [.02, -.26, .66], LH: [.04, .25, .66], poleL: [-.3, .8, -.4], poleR: [-.3, -.8, -.4] };
castStudy417({
  height: 2.45, kirito: { wear: 0, build: 'slim' },
  make: home => kael417('KA', { home }),
  poses: { neutral: tkAt(0, KA0), cadence: 1.3, stride: 1.25, walkBase: { hz: .89, lean: .02 },
    intent: tkAt(0, { ...KA0, lean: .04, hp: -.18, hyw: .35 }),
    recoil: tkAt(0, { ...KA0, lean: .15, RH: [.35, -.2, 1.25], cR: 1, LH: [.1, .26, .7] }) },
  face: (a, st, t) => { a.face = st === 'intent' ? 'normal, raised, dash' : st === 'recoil' ? 'rage, frown, grim' : 'normal, frown, grim'; a.live = { blink: t > 4.6 && t < 4.7 ? 1 : 0 }; },
});
