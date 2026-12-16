// characters/commuter.js: Earth background people in winter coats (tartarus c02 s003, s007, s008, s009, s014; reused later).
// Design sheet (one role, seeded builds; each seed is a whole person, not a palette swap)
// - Role: the tired city: they wait in line, stamp their feet, step out of his way, flinch at the limo.
// - Seeds pick a body (height 0.9-1.08, chest width, head shape), a coat cut (long overcoat, puffer with quilted rings, short
//   parka with a fur hood, trench with a belt), headwear (beanie with a cuff, flat cap, hood up, bare with hair), a scarf or a
//   high collar, gloves, colours from a muted winter range (one accent each), and a prop (umbrella, shopping bag, phone, none).
// - Centre of gravity: hunched against the cold, hands in pockets or arms crossed; breath steam (scene fx).
// - Expression range: tired level eyes, sad brows, small mouths; a startled o.
// - Signature gesture: stamping feet and blowing into the hands.
// - Walk rhythm: brisk, head down.
function commuter417(who, seed = 0) {
  const C = EK.C, r = rng(500 + seed * 37), pick = a => a[Math.floor(r() * a.length)];
  const coats = [['#5a4a3e', '#22180f'], ['#3e4a5a', '#141c26'], ['#6a6e72', '#26282c'], ['#4a3a4e', '#1a121e'], ['#2e3a32', '#0e1610'], ['#7a5a3a', '#2e1e0e'], ['#384048', '#10141a']];
  const accents = ['#c84a3a', '#d8b040', '#3a8ac8', '#8ac84a', '#c86ab0', '#e8e0d0'];
  const cut = seed % 4, [cb, cs] = coats[(seed * 3 + 1) % coats.length], acc = accents[(seed * 5 + 2) % accents.length];
  const coatT = EK.cloth('cm' + seed, '#ffffff', { weave: 1, rep: [3, 3], speck: 900, wear: 1, check: cut === 0 && seed % 3 === 0 ? '#000' : null });
  const coat = C(cb, cs, null, .5, coatT), coat2 = C(cb, cs, null, .5, coatT), trou = C(pick(['#2a2c34', '#3a342e', '#24262a']), '#0c0c10'), accM = C(acc, '#2a2020', null, .5);
  const s = .92 + r() * .16, wide = cut === 1 ? .06 : r() * .03;
  const D = {
    s, skin: [pick(['#1e1a1e', '#221d20', '#1a181c']), '#0a090c'], head: { sc: [1, .96 + r() * .1, .94 + r() * .12] }, neck: [.1, .045],
    chest: [.27 + wide, .4 + wide, .58, .1, .15 + r() * .1], top: coat, sleeveR: .095 + wide * .5, pants: trou, pantR: [.09, .075, .068, .056],
    shoeMat: C(pick(['#2a2420', '#1a1a1e', '#4a3a2a']), '#0a0806'), shoe: [.11, .05, .05], hands: cut === 1 || seed % 2 ? C('#2a2a30', '#0a0a0e') : null,
    face: {
      mats: EK.faceMats('#f0ebe2', '#f0ebe2', '#16121a', '#ffffff', '#a07070'),
      eyeR: .02 + r() * .008, eyeH: .75 + r() * .3, eyeX: .058 + r() * .014, eyeY: .004, pupil: .55 + r() * .1, lid: r() * .2, browW: .03 + r() * .015, browT: .012 + r() * .006, mouthY: -.095, mouthW: .9 + r() * .5, line: .014, bags: r() < .4,
    },
    build(o, k) {
      // headwear
      const hw = seed % 5;
      if (hw === 0 || hw === 3) { const bm = C(acc, '#2a1a1a', null, .4, EK.cloth('knitb' + seed, '#ffffff', { weave: 1, rep: [4, 4] })); const b = k.shell(R_HEAD * 1.06, bm, 0, Math.PI * 2, 0, 1.25); o.head.add(b);
        const cuff = k.M2(new THREE.TorusGeometry(R_HEAD * 1.04, .025, 8, 40), bm, .5); cuff.position.z = .07; o.head.add(cuff);
        if (hw === 3) { const pom = k.oval(.05, .05, .05, C('#f0ece4', '#9a9488'), .5); pom.position.z = R_HEAD * 1.08; o.head.add(pom); } }
      else if (hw === 1) { const capM = C('#4a4038', '#1a1410', null, .5, EK.cloth('tweed' + seed, '#ffffff', { weave: 1, check: '#000', rep: [3, 3] })); const c2 = k.shell(R_HEAD * 1.05, capM, 0, Math.PI * 2, 0, .95); c2.scale.set(1.05, 1, .8); c2.position.z = .03; o.head.add(c2);
        const brim = k.oval(.1, .14, .012, capM, .5); brim.position.set(.18, 0, .085); brim.rotation.y = .25; o.head.add(brim); }
      else if (hw === 2) { const hood = k.shell(R_HEAD * 1.12, coat2, Math.PI * 1.25, Math.PI * 1.5, 0, 2.2); o.head.add(hood);
        const fur = k.M2(new THREE.TorusGeometry(R_HEAD * 1.02, .03, 8, 40), C('#d8ccb8', '#7a6e5c', null, .3, EK.cloth('fur', '#ffffff', { speck: 3000, rep: [6, 1] })), .5); fur.rotation.y = Math.PI / 2 - .2; fur.position.set(.11, 0, 0); fur.scale.set(1, 1.0, 1.15); o.head.add(fur); }
      else { const hm = C(pick(['#2a2428', '#5a4632', '#c8c4c0']), '#0c0a0c', null, .5); const h = k.shell(R_HEAD * 1.03, hm, 0, Math.PI * 2, 0, 1.0); h.rotation.y = -.4; o.head.add(h); }
      // coat cut
      if (cut === 1) for (let i = 0; i < 4; i++) { const q = k.M2(new THREE.TorusGeometry(.19 + wide, .03, 8, 36), coat, .5); q.scale.set(.75, 1.1, 1); q.position.z = .2 - i * .13; o.chest.add(q); }
      if (cut !== 1) o.tail = k.skirt(.2 + wide, .26 + wide, cut === 2 ? .18 : .5, coat2, .35, .7);
      if (cut === 3) { const belt = k.M2(new THREE.TorusGeometry(.18 + wide, .016, 6, 36), coat, .5); belt.scale.set(.8, 1.12, 1); belt.position.z = -.2; o.chest.add(belt); }
      if (seed % 2 === 0) { const sc = k.M2(new THREE.TorusGeometry(.08, .035, 10, 30), accM, .6); sc.position.z = .3; o.chest.add(sc);
        const end = k.boxR(.03, .07, .2, .012, accM, .5); end.geometry.translate(0, 0, -.1); end.position.set(.14, .05, .25); o.chest.add(end); k.swing(end, 5); }
      else { const col = k.tube(.13, .12, .09, coat, .6); col.position.z = .27; o.chest.add(col); }
      for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.009, 8, 6), C('#1a1414', '#050404')); b.position.set(D.chest[0] / 2 + .004, .03, .15 - i * .11); o.chest.add(b); }
      o.prop = null;
      if (seed % 6 === 4) { o.prop = new THREE.Group(); scene.add(o.prop); const bag = k.boxR(.08, .24, .3, .01, C('#e8e2d4', '#9a9282', null, .3), .5); bag.position.z = -.17; o.prop.add(bag); }
    },
    pose(o, J) { if (o.tail) place(o.tail, J.hip.clone().add(ap(J.Mp, 0, 0, .04)), J.Mp); if (o.prop) { o.prop.position.copy(o.glR.position); o.prop.quaternion.setFromRotationMatrix(J.Y); } },
  };
  return EK.person(who, D);
}
