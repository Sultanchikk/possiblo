// characters/elena.js: Elena Ruiz, the journalist (tartarus c10, c11). Original build on the 417 rig (earthkit417).
// Design sheet
// - Role: Kirito's ally on Earth; serious, honest, a dry laugh; she has spent five years on this story. Talks with her hands.
// - Centre of gravity: forward and low over the hips, as if about to stand up from a desk; weight on one leg, the other heel lifted.
// - Proportions: 0.96 x Kirito; compact, square shoulders, a round head with a high messy bun held by a pencil, a strong straight brow.
// - Silhouette at thumbnail size: a short boxy jacket over slim trousers, the bun on top with a pencil through it, the camera-bag strap
//   crossing the chest diagonally; reads apart from the Director (tall wedge) and the reporters (blazers) by the bun and the strap.
// - Expression range: a level squint (thinking), brows pulled together (doubt), one raised brow (dry), a short lopsided smile (the laugh).
// - Garment construction: a short olive canvas jacket with patch pockets and rolled cuffs over a mustard knit top; dark slim trousers;
//   scuffed ankle boots; the camera-bag strap (brown leather) from the left shoulder to the right hip; in Part 11 a red scarf (a.scarf).
// - Material response: canvas reads matte with stitch lines; the knit has a ribbed texture; the leather strap catches a small highlight.
// - Signature gesture: pins photos hard (a jab with the heel of the hand); holds the mug in both hands; a pen behind the ear when she writes.
// - Walk rhythm: quick short steps, slightly pigeon-toed, the bag strap bouncing.
function elena417(who = 'EL') {
  const C = EK.C, cloth = EK.cloth;
  const canvasT = cloth('canvas', '#ffffff', { weave: 1, rep: [3, 3], speck: 600, seed: 1601 });
  const jacket = C('#6a7048', '#262a16', '#474c2e', .5, canvasT), knit = C('#c8a040', '#5a4416', '#8a6c28', .4, cloth('knit', '#ffffff', { weave: 1, rep: [6, 6], seed: 1602 }));
  const pants = C('#2a2c36', '#0e0f14', '#1c1d24', .45), leather = C('#6a4428', '#241408', '#4a2e18', .8), hairM = C('#2a1a14', '#0a0604', '#1a100a', .7);
  const D = {
    s: .96, skin: ['#2a2024', '#0c0a0e'], head: { sc: [1, 1, .98] }, neck: [.13, .042],
    chest: [.25, .37, .52, .08, .3], top: jacket, sleeveR: .086, pants, pantR: [.086, .07, .062, .052],
    shoeMat: C('#3a2a20', '#120a06', '#24180e', .9), shoe: [.1, .045, .05], soleMat: flatM('#0e0a08'),
    face: {
      mats: EK.faceMats('#14101a', '#f2ede4', '#1a1220', '#ffffff', '#b06a6a'),
      eyeR: .026, eyeH: .78, eyeX: .066, eyeY: .014, pupil: .55, lid: .2, lidLine: 1, browW: .05, browY: .004, browArch: .001, browDrop: .008, browT: .014,
      mouthY: -.1, mouthW: 1.3, line: .012,
    },
    build(o, k) {
      // hair: tied up into a high messy bun with a pencil through it; two loose strands at the temples
      o.hairTop = k.shell(R_HEAD * 1.02, hairM, 0, Math.PI * 2, 0, .85); o.head.add(o.hairTop); o.hairTop.rotation.y = -.6;
      o.bun = k.oval(.085, .085, .07, hairM, .7, (x, y, z) => [x + .01 * Math.sin(y * 40), y + .008 * Math.sin(z * 50), z]); o.bun.position.set(-.06, 0, .22); o.head.add(o.bun);
      const pencil = k.M2(new THREE.CylinderGeometry(.006, .006, .2, 6), C('#e8c040', '#6a5010'), .4); pencil.position.set(-.06, 0, .24); pencil.rotation.set(1.2, 0, .3); o.head.add(pencil);
      for (const sd of [-1, 1]) { const st = k.oval(.012, .008, .07, hairM, .4); st.position.set(.07, sd * .17, -.04); st.rotation.x = sd * .15; o.head.add(st); const ear = k.oval(.02, .012, .034, k.skin, .6); ear.position.set(-.01, sd * .2, -.01); o.head.add(ear); }
      // knit top in the V of the open jacket, patch pockets, the strap across the chest
      const v = k.plate([[-.1, 0], [.1, 0], [.03, -.3], [-.03, -.3]], .006, knit, .4); v.position.set(.126, 0, .29); o.chest.add(v);
      for (let i = 0; i < 6; i++) { const rib = k.M2(new THREE.BoxGeometry(.002, .14 - i * .018, .004), C('#a8842a', '#4a360e'), .2); rib.position.set(.131, 0, .26 - i * .045); o.chest.add(rib); }
      for (const sd of [-1, 1]) { const pk = k.plate([[-.045, 0], [.045, 0], [.045, -.07], [-.045, -.07]], .008, jacket, .45); pk.position.set(.13, sd * .1, -.08); o.chest.add(pk); }
      o.strap = k.M2(new THREE.BoxGeometry(.012, .035, .62), leather, .4); o.strap.position.set(.135, 0, .02); o.strap.rotation.x = .62; o.chest.add(o.strap);
      o.bag = k.oval(.09, .05, .07, leather, .6); o.bag.position.set(.06, -.2, -.28); o.chest.add(o.bag);
      o.collar = k.M2(new THREE.TorusGeometry(.07, .02, 10, 34, Math.PI * 1.3).rotateZ(Math.PI * .85), jacket, .6); o.collar.position.set(-.02, 0, .3); o.chest.add(o.collar);
      o.hem = k.skirt(.19, .2, .08, jacket, .45); for (const s of ['L', 'R']) { o['roll' + s] = k.M2(new THREE.TorusGeometry(.06, .016, 8, 26), jacket, .5); }
      // the red scarf (Part 11; hidden in c10)
      o.scarf = k.M2(new THREE.TorusGeometry(.085, .03, 10, 30), C('#c0262a', '#4a080a', '#861418', .6), .6); o.scarf.position.set(-.01, 0, .3); o.chest.add(o.scarf); o.scarf.visible = false;
      // the mug she always carries (ride the right hand when a.mugIn = 'R')
      o.mug = k.M2(new THREE.CylinderGeometry(.045, .04, .1, 14).rotateX(Math.PI / 2), C('#e8e4dc', '#7a7470', null, .4), .5); o.mug.visible = false;
    },
    pose(o, J, t, kit, ch) {
      place(o.hem, J.hip.clone().add(ap(J.Mp, 0, 0, .08)), J.Mp);
      for (const s of ['L', 'R']) { const d = J['wr' + s].clone().sub(J['el' + s]).normalize(); o['roll' + s].position.copy(J['wr' + s]).addScaledVector(d, -.07); o['roll' + s].quaternion.setFromUnitVectors(ZUP, d); }
      o.scarf.visible = !!ch.scarf; o.mug.visible = !!ch.mugIn;
      if (ch.mugIn) { const wr = J['wr' + ch.mugIn]; o.mug.position.copy(wr).add(ap(J.Mc, .07, 0, .03)); o.mug.quaternion.identity(); }
    },
  };
  return EK.person(who, D);
}
