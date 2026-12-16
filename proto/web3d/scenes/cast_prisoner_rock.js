// Cast study: prisoner_rock next to Kirito. 4 neutral (grim), 5 intent (stomp wind-up, rage), 6 recoil (shout).
//#include lib/castStudy417.js
//#include characters/prisoner_rock.js
const R0 = { hz: .84, lean: .14, LF: [.1, .17], RF: [-.1, -.17], cL: .6, cR: .6, RH: [.1, -.3, .7], LH: [.1, .3, .7], poleL: [-.3, .7, -.6], poleR: [-.3, -.7, -.6] };
castStudy417({
  height: 2.1,
  make: home => prisonerRock417('R', { home, seed: 1, scale: 1.25 }),
  poses: { neutral: tkAt(0, R0), cadence: 1.25, walkBase: { hz: .82, lean: .16 },
    intent: tkAt(0, { ...R0, lean: .1, hz: .86, RFz: .3, RF: [.18, -.18], LF: [-.05, .17], RH: [.25, -.45, 1.15], LH: [.25, .45, 1.15], cL: 1, cR: 1 }),
    recoil: tkAt(0, { ...R0, lean: -.2, hp: -.25, LF: [.1, .2], RF: [-.3, -.2], RH: [.3, -.25, 1.2], LH: [.3, .25, 1.25] }) },
  face: (a, st, t) => { a.face = st === 'intent' ? 'rage, frown, zigzag' : st === 'recoil' ? 'wide, raised, shout' : 'normal, frown, grim'; a.live = { blink: t > 4.6 && t < 4.7 ? 1 : 0 }; },
});
