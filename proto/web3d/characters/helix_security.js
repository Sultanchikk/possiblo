// characters/helix_security.js: the Director's two corporate guards in the top-floor chase (tartarus c02 s031; echo c10_s032).
// Design sheet
// - Role: silent muscle in blazers; burst out of a side door, grab, tumble into the glass wall.
// - Two seeded builds, one role: variant 0 "bulky" (1.08, wide chest, flat-top), variant 1 "lanky" (1.1, narrow, shaved, long arms).
// - Centre of gravity: chest-first, shoulders forward; they lunge with the arms out.
// - Silhouette: dark navy blazer block, white collar line, a coiled earpiece wire behind the ear.
// - Expression range: blank stare (small pupils), a tight mouth; surprise when they fall.
// - Garment construction: single-breasted navy blazer with notch lapels and two buttons, white shirt, black tie, a Helix lapel pin,
//   charcoal trousers, black boots; the clear coiled earpiece.
// - Signature gesture: two fingers to the earpiece before they move.
// - Walk rhythm: heavy, even, arms held off the body.
function helixSecurity417(who, variant = 0) {
  const C = EK.C, bulky = variant === 0;
  const navyT = EK.cloth('blz' + variant, '#ffffff', { weave: 1, rep: [3, 3], speck: 700 });
  const navy = C('#2c3650', '#0f1424', '#1c2438', .55, navyT), white = C('#eef0f6', '#a6acbe'), tie = C('#141418', '#040406', null, .8), char = C('#33353c', '#121318', null, .4);
  const D = {
    s: bulky ? 1.08 : 1.1, skin: [bulky ? '#1c191d' : '#242025', '#0a090c'], head: { sc: bulky ? [1.04, 1.06, .95] : [.95, .9, 1.1] }, neck: bulky ? [.1, .062] : [.16, .04],
    chest: bulky ? [.32, .47, .6, .1, .3] : [.24, .36, .62, .07, .3], top: navy, sleeveR: bulky ? .102 : .082, cuffMat: white, pants: char, pantR: bulky ? [.104, .088, .078, .064] : [.085, .07, .062, .052],
    shoeMat: C('#16161a', '#050506', null, .8),
    face: {
      mats: EK.faceMats('#f2ede4', '#f2ede4', '#141016', '#ffffff', '#8a6060'),
      eyeR: bulky ? .02 : .022, eyeH: .8, eyeX: bulky ? .07 : .06, eyeY: .004, pupil: .42, browW: .04, browY: -.006, browT: bulky ? .02 : .012, mouthY: -.1, mouthW: bulky ? 1.3 : 1.0, line: .015,
      stubble: !bulky,
    },
    build(o, k) {
      if (bulky) { const top = k.boxR(.26, .3, .06, .02, C('#1a171c', '#070608'), .5); top.position.set(-.01, 0, .19); o.head.add(top); }
      for (const sd of [-1, 1]) { const ear = k.oval(.024, .013, .038, k.skin, .6); ear.position.set(-.005, sd * (bulky ? .222 : .195), -.01); o.head.add(ear); }
      k.earpiece(o, C('#c8d8e8', '#7890a8', null, 1), -1);
      const v = k.plate([[-.06, 0], [.06, 0], [.01, -.22], [-.01, -.22]], .006, white, .45); v.position.set(D.chest[0] / 2 - .003, 0, .3); o.chest.add(v);
      const tb = k.plate([[-.012, 0], [.012, 0], [.018, -.2], [-.018, -.2]], .006, tie, .45); tb.position.set(D.chest[0] / 2 + .002, 0, .29); o.chest.add(tb); k.swing(tb, 5);
      for (const sd of [-1, 1]) { const lap = k.plate([[0, 0], [sd * .02, 0], [sd * .09, .2], [sd * .11, .25], [sd * .08, .25], [sd * .06, .28]], .008, navy, .55, .002); lap.position.set(D.chest[0] / 2, 0, .02); o.chest.add(lap); }
      for (let i = 0; i < 2; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.009, 8, 6), C('#1a1e28', '#05060a')); b.position.set(D.chest[0] / 2 + .006, 0, -.02 - i * .1); o.chest.add(b); }
      const pinT = texCanvas(64, 64, (c) => { c.fillStyle = '#1a1c22'; c.beginPath(); c.arc(32, 32, 30, 0, 7); c.fill(); helixLogo417(c, 32, 32, 16, '#e0e6ef'); });
      k.decal(pinT, .028, .028, o.chest, [D.chest[0] / 2 + .01, .11, .14]);
      o.tail = k.skirt(D.chest[1] * .52, D.chest[1] * .56, .16, C('#2c3650', '#0f1424', '#1c2438', .55, navyT), .45, .6);
    },
    pose(o, J) { place(o.tail, J.hip.clone().add(ap(J.Mp, 0, 0, .03)), J.Mp); },
  };
  return EK.person(who, D);
}
