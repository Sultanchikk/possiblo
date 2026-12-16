// characters/billionaire.js: the rich old man who buys youth (tartarus c06_s016, s019, s020). Original build (earthkit417).
// Design sheet
// - Role: the customer of the cell trade; smug, soft, never in a hurry. Silent; acts with a raised glass and a slow smile.
// - Centre of gravity: high in a round belly, shoulders back, chin up (he looks down at everything); weight sinks into the heels.
// - Proportions: 0.98 x Kirito; a broad egg-shaped head, a soft double chin, short neck, round belly under the robe, thin legs.
// - Silhouette: a wide wine-red silk robe with a shawl collar and a sash bow, slippers; a white combed-back crown of hair.
// - Expression range: heavy-lidded pleased eyes, a slow closed smile; young: the same smile on a smooth face, hair dark.
// - Garment construction: silk robe (sheen stripes, quilted shawl collar in gold, sash with a big bow and tassels), cream pyjama
//   trousers, velvet slippers with gold crests; a gold signet ring and a crystal glass of something gold in the right hand.
// - Signature gesture: raises the glass to nobody, tilts it, admires it before he drinks.
// - Walk rhythm: slow, wide 0.6 s steps, belly first.
// - Rejuvenation: ch.age (1 old .. 0 young) fades the face lines, darkens the hair and lifts the jowls (s019 "80... 60... 40").
function billionaire417(who = 'BL') {
  const C = EK.C;
  const silkT = texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); for (let i = 0; i < 18; i++) { const x = i * 15; const g2 = c.createLinearGradient(x, 0, x + 15, 0); g2.addColorStop(0, 'rgba(255,255,255,0)'); g2.addColorStop(.5, 'rgba(255,240,240,.5)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g2; c.fillRect(x, 0, 15, h); }
    c.fillStyle = 'rgba(120,40,50,.25)'; for (let y = 0; y < h; y += 32) for (let x = 0; x < w; x += 32) { c.beginPath(); c.arc(x + 16 + (y % 64 ? 16 : 0), y + 16, 5, 0, 7); c.fill(); } }); silkT.wrapS = silkT.wrapT = THREE.RepeatWrapping; silkT.repeat.set(2, 3);
  const robe = C('#8a2433', '#3a0c14', '#62182a', .9, silkT), gold = C('#e0b048', '#6a4a10', '#a8801e', 1.2), cream = C('#efe6d2', '#8a7e66', '#c0b498', .4);
  const hairM = C('#ecebee', '#8c8a92', '#c2c0c8', .7), slip = C('#3a1a2a', '#10060c', null, .6);
  const D = {
    s: .98, skin: ['#211d22', '#0b090d'], head: { sc: [1.04, 1.04, .98] }, neck: [.1, .05],
    chest: [.3, .4, .58, .12, .35, .2], top: robe, sleeveR: .1, pants: cream, pantR: [.085, .072, .065, .055],
    shoeMat: slip, shoe: [.115, .052, .04],
    face: {
      mats: EK.faceMats('#f4efe6', '#f4efe6', '#1a141c', '#ffffff', '#b07a6a'),
      eyeR: .021, eyeH: .8, eyeX: .064, eyeY: .02, pupil: .66, lid: .28, browW: .036, browY: .004, browT: .012, mouthY: -.1, mouthW: 1.1, line: .013, crow: 1, bags: 1,
      lines: [],
    },
    build(o, k) {
      o.hair = k.shell(R_HEAD * 1.035, hairM, 0, Math.PI * 2, 0, .95); o.hair.rotation.y = -.42; o.hair.scale.set(1.04, 1.04, .98); o.head.add(o.hair);   // combed-back crown, bare forehead
      o.quiff = k.oval(.09, .12, .045, hairM, .5); o.quiff.position.set(-.02, 0, .215); o.quiff.rotation.y = -.35; o.head.add(o.quiff);
      for (const sd of [-1, 1]) { const ear = k.oval(.024, .012, .04, k.skin, .6); ear.position.set(-.01, sd * .205, -.01); o.head.add(ear); }
      o.jowl = k.oval(.09, .12, .045, k.skin, .6); o.jowl.position.set(.08, 0, -.15); o.head.add(o.jowl);   // soft double chin
      o.belly = k.oval(.2, .22, .24, robe, .8); o.belly.position.set(.06, 0, -.12); o.chest.add(o.belly);
      // shawl collar (gold quilted) crossing into a V, sash with a bow and two tassels
      for (const sd of [-1, 1]) { const sc = k.boxR(.035, .07, .42, .02, gold, .55); sc.position.set(.14, sd * .07, .06); sc.rotation.set(sd * .38, -.12, 0); o.chest.add(sc); }
      const sash = k.M2(new THREE.TorusGeometry(.2, .022, 8, 32), gold, .5); sash.scale.set(1.02, 1.1, 1); sash.position.set(.05, 0, -.18); o.chest.add(sash);
      const bow = k.oval(.035, .06, .03, gold, .5); bow.position.set(.27, .05, -.18); o.chest.add(bow);
      for (const sd of [-1, 1]) { const end = k.boxR(.02, .03, .18, .01, gold, .4); end.geometry.translate(0, 0, -.08); end.position.set(.27, .05 + sd * .025, -.2); end.rotation.x = sd * .15; o.chest.add(end); k.swing(end, 4);
        const tas = k.oval(.018, .018, .03, gold, .3); tas.position.set(0, 0, -.18); end.add(tas); }
      o.tail = k.skirt(.24, .33, .52, C('#8a2433', '#3a0c14', '#62182a', .9, silkT), .45, .8);   // the robe skirt to the shin
      // the crystal glass (rides the right hand) and the signet ring
      o.glass = new THREE.Group(); scene.add(o.glass);
      const bowl = k.M2(new THREE.CylinderGeometry(.04, .028, .07, 16, 1, true).rotateX(Math.PI / 2), C('#e8f4ff', '#7a8ea0', null, 1.4), .3); bowl.material.side = THREE.DoubleSide; bowl.position.z = .09; o.glass.add(bowl);
      const drink = new THREE.Mesh(new THREE.CylinderGeometry(.034, .027, .04, 16).rotateX(Math.PI / 2), C('#f0b030', '#8a5a08', null, 1)); drink.position.z = .075; o.glass.add(drink);
      const stem = k.cap(.05, .006, .006, C('#e8f4ff', '#7a8ea0'), .2); stem.position.z = .03; o.glass.add(stem);
      const foot = k.M2(new THREE.CylinderGeometry(.03, .03, .005, 16).rotateX(Math.PI / 2), C('#e8f4ff', '#7a8ea0'), .2); o.glass.add(foot);
      o.ring = k.M2(new THREE.TorusGeometry(.012, .004, 6, 12), gold, .2);
    },
    pose(o, J, t, k, ch) {
      place(o.tail, J.hip.clone().add(ap(J.Mp, 0, 0, .05)), J.Mp);
      const age = ch.age ?? 1;
      o.hair.material.color.set('#ecebee').lerp(hex('#2a2228'), 1 - age); o.quiff.material.color.copy(o.hair.material.color);
      o.jowl.scale.set(1, 1, .4 + .6 * age); o.jowl.position.z = -.15 + .03 * (1 - age);
      D.face.lines = age > .15 ? [quad([-.075, .06], [-.0, .066 + .006 * age], [.075, .06]), quad([-.07, .075], [0, .081], [.07, .075]), quad([-.05, -.06], [-.06, -.08], [-.05, -.1]), quad([.05, -.06], [.06, -.08], [.05, -.1])].slice(0, Math.ceil(age * 4)) : [];
      D.face.crow = age > .4 ? 1 : 0; D.face.bags = age > .55 ? 1 : 0; D.face.lid = .12 + .16 * age;
      o.glass.visible = ch.glass !== false; if (o.glass.visible) { o.glass.scale.setScalar(1.5); o.glass.position.copy(o.glR.getWorldPosition(V3())).add(V3(0, 0, .02)); o.glass.rotation.set(ch.tilt || 0, 0, 0); }
      EK.ride(o.ring, o.glR, [.0, .03, .0], [0, 0, 0]);
    },
  };
  const ch = EK.person(who, D); ch.age = 1; return ch;
}
