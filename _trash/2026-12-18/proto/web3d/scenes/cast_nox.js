// Cast study: Nox next to Kirito (c05-c07: toned, suit wear .6). 4 neutral (deadpan, goggles up), 5 intent (goggles down, wrench raised for the
// two-tap check, cube glowing), 6 recoil (the sad turn: ears drop, head down, hands together).
//#include lib/castStudy417.js
//#include characters/nox.js
const NX0 = { hz: .9, LF: [.09, .13], RF: [-.08, -.13], cL: .35, cR: .35, LH: [.05, .36, .7], RH: [.05, -.36, .7], poleL: [-.3, .9, -.4], poleR: [-.3, -.9, -.4] };
castStudy417({
  height: 1.45, kirito: { wear: .6, build: 'toned' },
  make: home => nox417('NX', { home }),
  poses: { neutral: tkAt(0, NX0), cadence: .8, stride: .8, walkBase: { hz: .88, LH: [.05, .36, .72], RH: [.05, -.36, .72], poleL: [-.3, .9, -.4], poleR: [-.3, -.9, -.4] },
    intent: tkAt(0, { ...NX0, lean: .08, hp: .12, RH: [.32, -.16, 1.05], cR: .95, LH: [.28, .12, .92], cL: .6, poleR: [-.2, -.9, -.6] }),
    recoil: tkAt(0, { ...NX0, lean: .12, hp: .32, slump: .6, LH: [.38, .1, .82], RH: [.38, -.1, .82], cL: .5, cR: .5 }) },
  face: (a, st, t) => {
    a.face = st === 'intent' ? 'normal, raised, smirk' : st === 'recoil' ? 'normal, sad, grim' : 'normal, level, dash';
    a.live = { blink: t > 4.55 && t < 4.65 ? 1 : 0, goggles: st === 'intent' ? 1 : 0, ears: st === 'recoil' ? 1 : undefined, gaze: st === 'recoil' ? [0, -1] : [0, 0] };
    a.wrenchAt = st === 'intent' ? 'R' : 'belt'; a.cubeGlow = st === 'intent' ? 1 : .25;
  },
});
