// Cast study: Kirito in jumpsuit_417 (year 100, athletic) next to the original 417 study build (white), same light and distance.
//#include lib/castStudy417.js
castStudy417({
  height: 1.75,
  make: home => { const a = tkActor(o => { const x = actor417('O'); Object.assign(o, x.o); return (J, t) => x.poseVisual(J, t); }, { id: 'O', home }); return a; },
  poses: { intent: tkAt(0, { lean: .25, twist: .4, hz: .82, LF: [.25, .14], RF: [-.2, -.14], RH: [.3, -.16, 1.25], LH: [.25, .16, 1.3], cL: 1, cR: 1 }),
           recoil: tkAt(0, { lean: -.2, hp: -.2, hz: .86, LF: [.05, .14], RF: [-.3, -.14], RH: [.05, -.25, 1.0], LH: [.1, .25, 1.1] }) },
});
