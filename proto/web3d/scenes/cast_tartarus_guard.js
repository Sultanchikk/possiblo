// Cast study: tartarus_guard next to Kirito (jumpsuit_417). 4 neutral (scan), 5 intent (baton raised, lock), 6 recoil (hit, visor glitch).
//#include lib/castStudy417.js
//#include characters/tartarus_guard.js
const G0 = { hz: .86, lean: .1, LF: [.12, .16], RF: [-.12, -.16], cR: .92, cL: .4, RH: [.18, -.26, .82], LH: [.08, .25, .74] };
castStudy417({
  height: 1.95,
  make: home => tartarusGuard417('G', { home, seed: 1 }),
  poses: { neutral: tkAt(0, G0), walkBase: { cR: .92 },
    intent: tkAt(0, { ...G0, lean: .2, twist: -.45, hz: .8, LF: [.25, .16], RF: [-.2, -.16], RH: [-.12, -.3, 1.62], LH: [.3, .16, 1.15], cL: .9 }),
    recoil: tkAt(0, { ...G0, lean: -.32, hp: -.35, hz: .84, LF: [.0, .17], RF: [-.32, -.16], RH: [.15, -.4, 1.05], LH: [.1, .4, 1.15], cL: .2 }) },
  face: (a, st, t) => { a.visor = st === 'intent' ? { lock: 1, aim: [0, 0] } : st === 'recoil' ? { lock: .2, aim: [.5, -.3], on: Math.sin(t * 50) > 0 ? 1 : 0, tint: '#ff6a6a' } : { lock: .3, aim: [Math.sin(t * 2) * .6, 0], scan: (t * .8) % 1 }; },
});
