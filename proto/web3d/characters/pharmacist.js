// characters/pharmacist.js: the pharmacist behind the glass (tartarus c02 s012; male, user 2026-12-16). Original build (earthkit417).
// Design sheet
// - Role: "company policy": avoids eye contact, eyes on the register; not cruel, ashamed.
// - Centre of gravity: shoulders rolled forward, head down toward the till, weight on the counter.
// - Proportions: 1.0 x Kirito; long oval head, narrow shoulders, long arms.
// - Silhouette: a white coat with a long hem, rectangular glasses, a neat side part.
// - Expression range: downcast eyes behind glasses, an apologetic tight mouth, a small moustache.
// - Garment construction: knee-length white lab coat (notched collar, two hip pockets, three buttons), teal shirt and dark knit tie,
//   a name tag "R. OKAFOR / PHARMACIST" with the Helix logo, navy trousers, black shoes.
// - Signature gesture: pushes his glasses up the nose with one knuckle before he speaks.
// - Walk rhythm: careful, short, hands near the body.
function pharmacist417(who = 'F') {
  const C = EK.C;
  const coat = C('#f2f4f8', '#9fa8bc', '#c8cedc', .45, EK.cloth('labcoat', '#ffffff', { weave: 1, rep: [3, 3], speck: 500 }));
  const teal = C('#3f8a8a', '#1a4646', null, .5), navy = C('#2b3550', '#10162a', null, .45), hair = C('#262228', '#0c0a0e', '#1a171c', .5), frame = C('#1c1c22', '#060608', null, 1);
  const D = {
    s: 1.0, skin: ['#1f1c21', '#0b0a0e'], head: { sc: [.97, .93, 1.08] }, neck: [.15, .042],
    chest: [.25, .37, .6, .08, .3], top: coat, sleeveR: .09, pants: navy, pantR: [.09, .074, .066, .055],
    shoeMat: C('#1e1e24', '#08080a', null, .9),
    face: {
      mats: EK.faceMats('#f3eee6', '#f3eee6', '#18141c', '#ffffff', '#a06a6a'),
      eyeR: .022, eyeH: .95, eyeX: .066, eyeY: .016, pupil: .6, browW: .032, browY: .006, browT: .011, mouthY: -.105, mouthW: 1.0, line: .013,
      extra(F, S, LW) { F.fan([[-.034, -.078], [0, -.074], [.034, -.078], [.03, -.086], [0, -.082], [-.03, -.086]], 0, .0045); },   // small moustache
    },
    build(o, k) {
      o.hair = k.shell(R_HEAD * 1.03, hair, 0, Math.PI * 2, 0, .95); o.hair.scale.set(.97, .93, 1.08); o.hair.rotation.y = -.36; o.head.add(o.hair);
      const part = k.oval(.11, .14, .035, hair, .5); part.position.set(.07, .04, .2); part.rotation.set(.25, -.3, 0); o.head.add(part);
      const back = k.shell(R_HEAD * 1.025, hair, -1.6, 3.2, .8, .9); back.scale.set(.97, .93, 1.08); o.head.add(back);
      for (const sd of [-1, 1]) { const ear = k.oval(.022, .012, .036, k.skin, .6); ear.position.set(-.01, sd * .195, -.01); o.head.add(ear); }
      const gl2 = k.glasses(o, frame, .036, .066, .016, .66); gl2.scale.set(1, .93, 1.08);
      // coat front: notched lapels and the shirt V
      const v = k.plate([[-.07, 0], [.07, 0], [.012, -.2], [-.012, -.2]], .006, teal, .45); v.position.set(.123, 0, .3); o.chest.add(v);
      const tb = k.plate([[-.011, 0], [.011, 0], [.018, -.18], [-.018, -.18]], .006, navy, .45); tb.position.set(.128, 0, .29); o.chest.add(tb);
      for (const sd of [-1, 1]) { const lap = k.plate([[0, 0], [sd * .02, 0], [sd * .1, .22], [sd * .12, .26], [sd * .09, .25], [sd * .08, .29], [sd * .05, .28]], .008, coat, .55, .002); lap.position.set(.127, 0, .02); o.chest.add(lap);
        const pk = k.M2(new THREE.BoxGeometry(.008, .1, .085), coat, .45); pk.position.set(.12, sd * .12, -.25); o.chest.add(pk); }
      for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.008, 8, 6), C('#dfe3ec', '#8a90a0')); b.position.set(.132, .0, -.02 - i * .1); o.chest.add(b); }
      const tagT = texCanvas(200, 80, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); helixLogo417(c, 30, 40, 18, '#2a3550'); c.fillStyle = '#1b2236'; c.font = 'bold 22px sans-serif'; c.fillText('R. OKAFOR', 58, 36); c.font = '15px sans-serif'; c.fillText('PHARMACIST', 58, 60); c.strokeStyle = '#2a3550'; c.lineWidth = 4; c.strokeRect(2, 2, w - 4, h - 4); });
      k.decal(tagT, .085, .034, o.chest, [.131, -.11, .17]);
      o.tail = k.skirt(.18, .24, .5, C('#f2f4f8', '#9fa8bc', '#c8cedc', .45, EK.cloth('labcoat', '#ffffff', { weave: 1, rep: [3, 3], speck: 500 })), .5, .7);
    },
    pose(o, J) { place(o.tail, J.hip.clone().add(ap(J.Mp, 0, 0, .04)), J.Mp); },
  };
  return EK.person(who, D);
}
