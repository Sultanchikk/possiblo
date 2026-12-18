// Cast study: kael_soldier (memory troops) next to Kirito. 4 neutral (port arms), 5 intent (charge, rifle up), 6 recoil (guard variant knocked back).
//#include lib/castStudy417.js
//#include characters/kael_soldier.js
const KS0 = { hz: .88, lean: .1, LF: [.1, .14], RF: [-.1, -.14], cL: .9, cR: .9, RH: [.25, -.12, .85], LH: [.38, .1, 1.05] };
castStudy417({
  height: 2.2, kirito: { wear: 0, build: 'slim' },
  make: home => kaelSoldier417('KS', { home, seed: 1 }),
  poses: { neutral: tkAt(0, KS0), intent: tkAt(0, { ...KS0, lean: .35, RH: [.3, -.15, 1.1], LH: [.45, .1, 1.4] }), recoil: tkAt(0, { ...KS0, lean: -.3, RH: [.2, -.3, .7], LH: [.1, .35, .9] }) },
});
