// characters/anchor.js: the TV news anchor in the corner shop (tartarus c02 s006; the `anchor` role, seen on screens).
// Design sheet
// - Role: the calm face of "the world is running out": practised, polished, never blinks at bad news.
// - Centre of gravity: seated upright behind a desk, shoulders square to camera, hands stacked on papers.
// - Proportions: 1.0 x Kirito; oval head with a sleek chin-length bob, long neck.
// - Silhouette: the bob (a helmet of hair with a side parting and a flick at the ends), a red blazer with big shoulders.
// - Expression range: a professional half-smile, raised brows on "shortage", a quick sad tilt.
// - Garment construction: crimson blazer with a single button and notch lapels, cream silk blouse, a pearl stud in each ear,
//   a lapel mic clip.
// - Signature gesture: taps the paper stack square on the desk.
function anchor417(who = 'AN') {
  const C = EK.C;
  const red = C('#b8303e', '#4a0e16', '#86202c', .6, EK.cloth('anch', '#ffffff', { weave: 1, rep: [3, 3] })), cream = C('#f2e6cc', '#a89a7a'), hair = C('#3a2620', '#100806', '#24160f', .8);
  const D = {
    s: 1.0, skin: ['#241f22', '#0b0a0d'], head: { sc: [.97, .92, 1.08] }, neck: [.16, .04],
    chest: [.24, .4, .56, .08, .35], top: red, sleeveR: .088, pants: C('#1a1a22', '#08080c'), shoeMat: C('#1a1a1e', '#060608'),
    face: { mats: EK.faceMats('#f6f0e8', '#f6f0e8', '#18121c', '#ffffff', '#d06a7a'), eyeR: .026, eyeH: .9, eyeX: .066, eyeY: .016, pupil: .55, lidLine: 1, browW: .036, browArch: .01, browT: .011, mouthY: -.1, mouthW: 1.1, line: .014,
      extra(F) { for (const sd of [-1, 1]) for (let k2 = 0; k2 < 3; k2++) F.stroke([[sd * (.066 + .012 * (k2 - 1)), .045], [sd * (.07 + .016 * (k2 - 1)), .058]], .005, .003, 0, .0046); } },   // lashes
    build(o, k) {
      const bob = k.shell(R_HEAD * 1.07, hair, Math.PI * 1.15, Math.PI * 1.7, 0, 1.95); bob.scale.set(.97, .95, 1.08); o.head.add(bob);
      const top = k.shell(R_HEAD * 1.05, hair, 0, Math.PI * 2, 0, .9); top.scale.set(.97, .95, 1.08); top.rotation.y = -.25; o.head.add(top);
      const fringe = k.oval(.08, .13, .04, hair, .6); fringe.position.set(.15, .06, .14); fringe.rotation.set(.4, -.6, 0); o.head.add(fringe);
      for (const sd of [-1, 1]) { const flick = k.oval(.05, .03, .03, hair, .5); flick.position.set(-.02, sd * .2, -.17); o.head.add(flick);
        const pearl = new THREE.Mesh(new THREE.SphereGeometry(.011, 10, 8), C('#f8f4ee', '#b8b0a4', null, 1)); pearl.position.set(.0, sd * .2, -.06); o.head.add(pearl); }
      const v = k.plate([[-.07, 0], [.07, 0], [.0, -.18]], .006, cream, .45); v.position.set(.118, 0, .3); o.chest.add(v);
      for (const sd of [-1, 1]) { const lap = k.plate([[0, 0], [sd * .02, 0], [sd * .1, .2], [sd * .12, .24], [sd * .09, .24], [sd * .07, .28]], .008, red, .55, .002); lap.position.set(.122, 0, .02); o.chest.add(lap);
        const pad = k.oval(.1, .1, .05, red, .6); pad.position.set(0, sd * .2, .28); o.chest.add(pad); }
      const mic = k.cap(.025, .008, .008, C('#18181c', '#000'), .3); mic.position.set(.13, .07, .2); o.chest.add(mic);
    },
  };
  return EK.person(who, D);
}
