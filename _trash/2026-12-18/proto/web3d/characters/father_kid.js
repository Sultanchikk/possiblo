// characters/father_kid.js: a father with his kid on his shoulders in the queue (tartarus c02 s008-s009). Two full builds, one role.
// Design sheet
// - Role: the decent family in the cold: he lifts the kid out of the slush; both flinch at the limo.
// - Father: 1.06 x Kirito, broad soft build, short beard (dot field), beanie, a green work parka with big flap pockets and a
//   reflective stripe, jeans, work boots. Gesture: hands round the kid's shins, a bounce to keep him warm.
// - Kid: 0.52 x Kirito, big round head, a yellow raincoat with the hood up (two ear bumps), red boots, mittens on a string.
//   Gesture: drums on the father's beanie; points at things. Faces: huge round eyes, an o of wonder.
// - Silhouettes: a tall tower of two people (one shape) in the queue: unmistakable at thumbnail size.
// - Walk rhythm: father slow and careful (slush); the kid's legs swing.
function father417(who = 'FA') {
  const C = EK.C;
  const parkaT = EK.cloth('parka', '#ffffff', { weave: 1, wear: 1, rep: [3, 3], speck: 1200 });
  const parka = C('#4e5e3a', '#1c2412', '#36442a', .5, parkaT), jeans = C('#3e5272', '#16203a', '#2a3a58', .45, EK.cloth('denim', '#ffffff', { weave: 1, rep: [4, 4], speck: 1500 }));
  const D = {
    s: 1.06, skin: ['#1f1b1e', '#0a090c'], head: { sc: [1.03, 1.02, .97] }, neck: [.1, .055],
    chest: [.31, .45, .58, .11, .12, .15], top: parka, sleeveR: .1, pants: jeans, pantR: [.1, .085, .076, .064],
    shoeMat: C('#6a4a2a', '#2a1a0a', '#4a3218', .5), shoe: [.12, .056, .055], lace: C('#e0c070', '#6a5020'), hands: C('#3a3a32', '#121210'),
    face: { mats: EK.faceMats('#f2ede4', '#f2ede4', '#16121a', '#ffffff', '#a07070'), eyeR: .023, eyeH: .85, eyeX: .065, eyeY: .01, pupil: .58, browW: .04, browT: .017, mouthY: -.098, mouthW: 1.1, line: .015, stubble: 1, crow: 1 },
    build(o, k) {
      const bm = C('#c8642a', '#4a200a', null, .4, EK.cloth('fbeanie', '#ffffff', { weave: 1, rep: [5, 5] })); const b = k.shell(R_HEAD * 1.06, bm, 0, Math.PI * 2, 0, 1.2); o.head.add(b);
      const cuff = k.M2(new THREE.TorusGeometry(R_HEAD * 1.045, .028, 8, 40), bm, .5); cuff.position.z = .08; o.head.add(cuff);
      for (const sd of [-1, 1]) { const pk = k.boxR(.05, .12, .12, .015, parka, .6); pk.position.set(.16, sd * .12, -.15); o.chest.add(pk);
        const fl = k.M2(new THREE.BoxGeometry(.055, .125, .03), parka, .4); fl.position.set(.165, sd * .12, -.08); o.chest.add(fl); }
      const stripe = k.M2(new THREE.TorusGeometry(.2, .012, 6, 40), C('#e8e8e0', '#9a9a90', null, 1), .3); stripe.scale.set(.8, 1.12, 1); stripe.position.z = .02; o.chest.add(stripe);
      const zip = k.M2(new THREE.BoxGeometry(.008, .012, .5), C('#3a3a32', '#121210'), .3); zip.position.set(.158, 0, 0); o.chest.add(zip);
      const col = k.tube(.14, .13, .1, parka, .6); col.position.z = .26; o.chest.add(col);
      o.tail = k.skirt(.22, .25, .16, C('#4e5e3a', '#1c2412', '#36442a', .5, parkaT), .3, .6);
    },
    pose(o, J) { place(o.tail, J.hip.clone().add(ap(J.Mp, 0, 0, .04)), J.Mp); },
  };
  return EK.person(who, D);
}
function kid417(who = 'KD') {
  const C = EK.C;
  const rain = C('#f2c418', '#8a6400', '#c8a010', .6, EK.cloth('rain', '#ffffff', { speck: 300, rep: [2, 2] }));
  const D = {
    s: .52, skin: ['#211d21', '#0a090c'], head: { sc: [1.08, 1.08, 1.02] }, neck: [.06, .05],
    chest: [.3, .42, .5, .14, .05, .2], top: rain, sleeveR: .1, pants: C('#2a3a6a', '#0e1630'), pantR: [.1, .09, .085, .075],
    shoeMat: C('#d8342a', '#6a0e0a', '#a8241c', .7), shoe: [.12, .065, .07], hands: C('#3a7ac8', '#143060'),
    face: { mats: EK.faceMats('#f4efe8', '#f4efe8', '#18121c', '#ffffff', '#e08a8a'), eyeR: .034, eyeH: 1.1, eyeX: .072, eyeY: .0, pupil: .6, browW: .03, browY: .02, browT: .013, mouthY: -.085, mouthW: .8, line: .016, cheek: 1 },
    build(o, k) {
      const hood = k.shell(R_HEAD * 1.13, C('#f2c418', '#8a6400', '#c8a010', .6), Math.PI * 1.22, Math.PI * 1.56, 0, 2.3); hood.material.side = THREE.DoubleSide; o.head.add(hood);
      for (const sd of [-1, 1]) { const ear = k.oval(.05, .04, .05, rain, .6); ear.position.set(-.02, sd * .13, .2); o.head.add(ear); }
      for (let i = 0; i < 3; i++) { const t2 = k.boxR(.02, .05, .025, .006, C('#3a3a44', '#101014'), .3); t2.position.set(.152, 0, .15 - i * .12); o.chest.add(t2); }
      o.tail = k.skirt(.22, .27, .2, C('#f2c418', '#8a6400', '#c8a010', .6), .2, .6);
    },
    pose(o, J) { place(o.tail, J.hip.clone().add(ap(J.Mp, 0, 0, .03)), J.Mp); },
  };
  return EK.person(who, D);
}
