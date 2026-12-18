// characters/director.js: the Director of Helix Dynamics (tartarus c02, c03, c10). Original build on the 417 rig (earthkit417).
// Design sheet
// - Role: the antagonist on Earth; low, unhurried, amused; never shouts until c10_s034.
// - Centre of gravity: high and still; chest up, shoulders back, pelvis tucked: "perfect posture" even when he leans back.
// - Proportions: 1.06 x Kirito; long neck, slightly long head (long jaw), narrow waist in a fitted jacket.
// - Silhouette at thumbnail size: a tall charcoal wedge (broad shoulders, cutaway jacket tails) under a silver swept-back helmet of hair.
// - Expression range: half-lidded calm, a thin closed smile (smiles at charts "like at a child's drawing"), a flat stare; anger only later.
// - Garment construction: charcoal pinstripe three-piece suit: jacket with peaked lapels and a short cutaway skirt, waistcoat V with
//   four buttons, white shirt collar and cuffs, slate tie with the silver planet tie pin (the accent; the Helix planet rhymes with it),
//   a white pocket square; flat-front trousers with a crease; polished black oxfords.
// - Material response: wool reads matte with a pin stripe; the hair and the pin catch hard silver highlights.
// - Signature gesture: two taps on the tie pin with the index finger; steeples his long manicured fingers.
// - Walk rhythm: slow, even, heel-first, arms swing little (hands half closed), head level.
function director417(who = 'D') {
  const C = EK.C, cloth = EK.cloth;
  const suitT = cloth('suit', '#ffffff', { pin: '#d8dce8', weave: 1, rep: [4, 4], speck: 500 });
  const suit = C('#4a4e5a', '#1c1e25', '#30333c', .55, suitT), suitDark = C('#3a3d47', '#16181e', '#272a32', .5, suitT);
  const shirt = C('#eef0f6', '#a6acbe', null, .5), tie = C('#3b4a66', '#141b2b', '#26314a', .7);
  const silver = C('#e4e8f0', '#7e8596', '#b4bbca', 1.2), hairT = texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(70,76,92,.55)'; c.lineWidth = 2; for (let i = 0; i < 30; i++) { c.beginPath(); c.moveTo(0, i * 9 + 3); c.bezierCurveTo(w * .3, i * 9 - 4, w * .7, i * 9 + 6, w, i * 9 + 1); c.stroke(); } });
  const hair = C('#aeb3bf', '#4c5160', '#7d8392', .7, hairT);
  const D = {
    s: 1.06, skin: ['#211d24', '#0b0a0f'], head: { sc: [1, .95, 1.07] }, neck: [.15, .044],
    chest: [.27, .4, .6, .085, .34], top: suit, sleeveR: .09, cuffMat: shirt, pants: suitDark, pantR: [.092, .074, .066, .056],
    shoeMat: C('#17161b', '#050507', '#0f0f13', 1.3), shoe: [.118, .046, .043], soleMat: flatM('#0a0a0c'),
    face: {
      mats: EK.faceMats('#f4efe6', '#f4efe6', '#16121c', '#ffffff', '#b07a7a'),
      eyeR: .027, eyeH: .62, eyeX: .068, eyeY: .012, pupil: .52, lid: .3, lidLine: 1, browW: .046, browY: -.004, browArch: .004, browDrop: .006, browT: .012,
      mouthY: -.108, mouthW: 1.55, line: .014,
      lines: [quad([-.056, -.068], [-.064, -.082], [-.06, -.094]), quad([.056, -.068], [.064, -.082], [.06, -.094])],      // short smile folds: the 50s
    },
    build(o, k) {
      // hair: slicked back, silver, a clean hairline high on the forehead
      // hair: combed straight back into a sleek silver wave that sits behind the skull (a silhouette of its own, never a helmet line)
      o.hairTop = k.shell(R_HEAD * 1.022, hair, 0, Math.PI * 2, 0, .9); o.head.add(o.hairTop); o.hairTop.scale.set(1, .95, 1.07); o.hairTop.rotation.y = -.5;
      const wave = k.oval(.17, .17, .1, hair, .7, (x, y, z) => [x, y * (1 - .25 * Math.max(0, -x) / .17), z + .06 * Math.max(0, -x) / .17]); wave.position.set(-.12, 0, .12); wave.rotation.y = .55; o.head.add(wave);
      for (let i = 0; i < 5; i++) { const lock = k.oval(.07, .03, .022, hair, .5); lock.position.set(-.17 - .01 * Math.abs(i - 2), (i - 2) * .055, .1 - .012 * Math.abs(i - 2)); lock.rotation.set(0, .55, (i - 2) * .25); o.head.add(lock); }
      for (const sd of [-1, 1]) { const temple = k.oval(.03, .012, .05, hair, .5); temple.position.set(-.02, sd * .2, .02); temple.rotation.x = sd * .3; o.head.add(temple); }
      // ears
      for (const sd of [-1, 1]) { const ear = k.oval(.022, .012, .036, k.skin, .6); ear.position.set(-.01, sd * .203, -.01); o.head.add(ear); }
      // shirt V, waistcoat, lapels, tie, pin, pocket square, buttons (children of the chest: they bend with it)
      const front = (w0, w1, h, z, mat, x) => { const m = k.plate([[-w0 / 2, 0], [w0 / 2, 0], [w1 / 2, -h], [-w1 / 2, -h]], .006, mat, .45); m.position.set(x, 0, z); o.chest.add(m); return m; };
      front(.15, .03, .24, .3, shirt, .128);
      const vest = front(.2, .02, .3, .19, suitDark, .134);
      for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.007, 8, 6), C('#2a2c33', '#0c0c10')); b.position.set(.145, 0, .1 - i * .06); o.chest.add(b); }
      const knot = k.M2(new THREE.BoxGeometry(.032, .034, .03), tie, .5); knot.position.set(.142, 0, .285); o.chest.add(knot);
      const tb = k.plate([[-.015, 0], [.015, 0], [.022, -.13], [-.022, -.13]], .007, tie, .5); tb.position.set(.134, 0, .27); o.chest.add(tb);
      o.pin = new THREE.Group(); o.chest.add(o.pin); o.pin.position.set(.152, 0, .19);
      const planet = new THREE.Mesh(new THREE.SphereGeometry(.011, 16, 12), silver); planet.layers.enable(2); o.pin.add(planet);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(.019, .0028, 6, 28), silver); ring.rotation.set(Math.PI / 2, .5, .3); ring.layers.enable(2); o.pin.add(ring);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(.004, .05, .004), silver); o.pin.add(bar);
      for (const sd of [-1, 1]) {   // peaked lapels: a long flap from the shoulder to the waist button, the peak pointing up and out
        // lapel: from the waist button up along the V to a peak under the collar
        const lap = k.plate([[0, 0], [sd * .02, 0], [sd * .11, .2], [sd * .135, .27], [sd * .1, .25], [sd * .085, .29], [sd * .06, .28], [sd * .015, .02]].map(([a, b]) => [a, b]), .008, suit, .55, .002);
        lap.position.set(.137, 0, -.2); o.chest.add(lap);
        const sq = new THREE.Mesh(new THREE.ConeGeometry(.018, .03, 3).rotateZ(Math.PI), shirt); if (sd > 0) { sq.position.set(.137, .12, .18); o.chest.add(sq); }
        const pk = k.M2(new THREE.BoxGeometry(.006, .075, .01), suit, .4); pk.position.set(.14, sd * .12, -.18); o.chest.add(pk);
      }
      const jb = new THREE.Mesh(new THREE.SphereGeometry(.009, 8, 6), C('#22232a', '#08080a')); jb.position.set(.15, 0, -.2); o.chest.add(jb);
      // the cutaway jacket skirt over the hips and the collar
      o.tails = k.skirt(.2, .235, .2, C('#4a4e5a', '#1c1e25', '#30333c', .55, suitT), .5); o.collar = k.M2(new THREE.TorusGeometry(.068, .018, 10, 36, Math.PI * 1.4).rotateZ(Math.PI * .8), suit, .6); o.collar.position.set(-.02, 0, .3); o.chest.add(o.collar);
      // manicured nails, pale
      const nail = C('#cfc5c8', '#7a6e74', null, .6); for (const s of ['L', 'R']) for (let i = 0; i < 4; i++) { const n = o['nl' + i + s]; if (n) { n.material = nail; n.visible = true; } }
    },
    pose(o, J) { place(o.tails, J.hip.clone().add(ap(J.Mp, 0, 0, .03)), J.Mp); },
  };
  return EK.person(who, D);
}
