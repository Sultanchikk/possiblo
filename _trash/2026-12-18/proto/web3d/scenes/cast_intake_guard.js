// Cast study: the intake desk guard next to Kirito. 4 neutral (bored, half lids), 5 intent (snort: cheeks puff, eyes shut), 6 recoil (looks up, sad brows).
//#include lib/castStudy417.js
//#include characters/intake_guard.js
const IG0 = { hz: .9, lean: -.06, LF: [.09, .14], RF: [-.09, -.14], cL: .4, cR: .4, RH: [.1, -.28, .72], LH: [.1, .28, .72] };
castStudy417({
  height: 1.85, kirito: { wear: 0, build: 'slim' },
  make: home => { const a = intakeGuard417('IG', { home }); a.o.helmet.position.set(1.4, -.6, .25); return a; },
  poses: { neutral: tkAt(0, IG0), intent: tkAt(0, { ...IG0, hp: .15 }), recoil: tkAt(0, { ...IG0, hp: -.12 }) },
  face: (a, st, t) => { a.face = st === 'intent' ? 'closed, level, dash' : st === 'recoil' ? 'normal, sad, dash' : 'normal, level, dash'; a.snort = st === 'intent' ? 1 : 0; a.live = { blink: 0 }; },
});
