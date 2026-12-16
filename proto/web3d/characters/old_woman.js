// characters/old_woman.js: the old woman in the knitted scarf (tartarus c02 s011-s013; callbacks c06_s022, c10_s037: same scarf).
// Design sheet
// - Role: polite, quiet, too proud to argue; leaves empty-handed. The audience must remember her scarf.
// - Centre of gravity: low and forward; a rounded upper back (slump), short steps, weight on the front foot.
// - Proportions: 0.84 x Kirito; small round head, narrow sloping shoulders, thin wrists.
// - Silhouette: a small bell (knee-length coat flaring out) with a bun on top and the scarf ends hanging in front.
// - Expression range: small kind eyes behind round glasses, worried brows, a little hopeful smile that falls.
// - Garment construction: a worn brown wool coat (darned elbow, big buttons, one replaced), the red-and-cream knitted scarf
//   (zigzag band pattern, tassels), thick dark stockings, small black strap shoes, a cloth handbag on the forearm.
// - Signature gesture: counts coins into her palm with one shaking finger, twice.
// - Walk rhythm: slow 0.45 s steps, small, head down.
function oldWoman417(who = 'W') {
  const C = EK.C;
  const coatT = EK.cloth('wcoat', '#ffffff', { weave: 1, wear: 1, rep: [3, 3], speck: 1200 });
  const coat = C('#8a6648', '#3e2818', '#644530', .45, coatT), scarfT = EK.cloth('scarf', '#ffffff', { knit: ['#b8323a', '#f1e4cc'], rep: [1, 1], speck: 0 });
  const scarf = C('#ffffff', '#7a5a5a', '#c8a8a8', .3, scarfT), stock = C('#2a2628', '#0e0c0e'), hair = C('#c9c6c8', '#6a666c', '#9a969c', .5);
  const D = {
    s: .84, skin: ['#221e22', '#0c0a0e'], head: { sc: [1, 1.02, .98] }, neck: [.1, .04],
    chest: [.25, .36, .56, .09, .18, .1], top: coat, sleeveR: .088, pants: stock, pantR: [.075, .062, .055, .045], hem: false,
    shoeMat: C('#1a181c', '#060508', null, .8), shoe: [.1, .042, .038],
    face: {
      mats: EK.faceMats('#f4efe8', '#f4efe8', '#1c161e', '#ffffff', '#c87a7a'),
      eyeR: .02, eyeH: 1.0, eyeX: .062, eyeY: .016, pupil: .62, browW: .03, browY: .0, browT: .011, mouthY: -.09, mouthW: .95, line: .013, crow: 1, cheek: 1,
      lines: [quad([-.05, -.06], [-.058, -.075], [-.052, -.09]), quad([.05, -.06], [.058, -.075], [.052, -.09])],
    },
    build(o, k) {
      o.hair = k.shell(R_HEAD * 1.03, hair, 0, Math.PI * 2, 0, 1.05); o.hair.rotation.y = -.55; o.head.add(o.hair);
      const bun = k.oval(.075, .075, .06, hair, .6); bun.position.set(-.09, 0, .19); o.head.add(bun);
      const pin = k.cap(.1, .004, .004, C('#c8a040', '#6a5020'), .3); pin.position.set(-.08, -.05, .24); pin.rotation.set(0, 1.2, .3); o.head.add(pin);
      const gl2 = k.glasses(o, C('#c8a060', '#6a5028', null, 1), .03, .062, .016, 1);
      // the scarf: a thick wrapped roll round the neck plus two hanging ends with tassels
      o.scarfRoll = k.M2(new THREE.TorusGeometry(.085, .036, 12, 32), scarf, .7); o.scarfRoll.position.set(.0, 0, .3); o.chest.add(o.scarfRoll);
      for (const sd of [-1, 1]) { const end = k.boxR(.03, .07, .26, .012, scarf, .6); end.geometry.translate(0, 0, -.12); end.position.set(.12, sd * .05, .29 - (sd > 0 ? .03 : 0)); end.rotation.x = sd * .08; o.chest.add(end); k.swing(end, 5);
        for (let i = 0; i < 4; i++) { const ts = k.cap(.035, .006, .005, C('#f1e4cc', '#9a8a70'), .3); ts.position.set(0, (i - 1.5) * .016, -.25); ts.rotation.y = Math.PI; end.add(ts); } }
      for (let i = 0; i < 3; i++) { const b = k.M2(new THREE.CylinderGeometry(.016, .016, .01, 16).rotateZ(Math.PI / 2), i === 1 ? C('#2a2a30', '#0a0a0e') : C('#5a3a22', '#2a1a0a'), .3); b.position.set(.128, .0, -.0 - i * .1); o.chest.add(b); }
      o.coatTail = k.skirt(.2, .3, .4, C('#8a6648', '#3e2818', '#644530', .45, coatT), .3, .7);
      o.bag = new THREE.Group(); scene.add(o.bag);
      const bagBody = k.boxR(.06, .2, .16, .03, C('#4a5a48', '#1e2a1e', null, .4, EK.cloth('bag', '#ffffff', { weave: 1, rep: [2, 2] })), .6); o.bag.add(bagBody);
      const strap = k.M2(new THREE.TorusGeometry(.07, .008, 6, 20, Math.PI), C('#2a2018', '#100a06'), .4); strap.rotation.x = Math.PI / 2; strap.position.z = .08; o.bag.add(strap);
    },
    pose(o, J, t, k, ch) {
      place(o.coatTail, J.hip.clone().add(ap(J.Mp, 0, 0, .04)), J.Mp);
      const fa = J.elL.clone().lerp(J.wrL, .45); o.bag.position.copy(fa).add(V3(0, 0, -.12)); o.bag.quaternion.setFromRotationMatrix(J.Y);
      if (ch.shake) { const sh = ch.shake(t); for (let i = 0; i < 4; i++) for (const n of ['a', 'b']) { const m = o['f' + i + n + 'R']; if (m) m.rotateX(sh * Math.sin(t * 47 + i)); } }
    },
  };
  return EK.person(who, D);
}
