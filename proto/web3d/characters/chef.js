// characters/chef.js: the ramen chef, Kirito's boss (monk_crush c02, c03, c05, c07). Original build on earthkit417 (EK.person).
// Design sheet
// - Role: silent, gruff, fair; communicates by shrugging and pointing with the ladle; points to grandpa's address on a napkin (c07).
// - Centre of gravity: low and wide, belly forward, feet planted apart; he turns from the hips like a heavy door.
// - Proportions: 1.0 x Kirito height, wide: a broad square head, a thick short neck, big forearms, short legs.
// - Silhouette: the knotted headband with two tails, a towel over the left shoulder, a wide white jacket with an apron, the ladle.
// - Expression range: a deep frown under heavy brows (default), a one-sided grunt-smile, eyes shut while tasting, a big shrug face.
// - Garment construction: white double-breasted cook's jacket (side buttons, rolled sleeves showing the forearms), navy apron with
//   broth stains, a twisted white-and-navy headband knotted at the front with tails, a striped towel, grey trousers, black clogs.
// - Material response: starched cotton (stiff folds), damp towel (heavy swing), brushed steel ladle with a bright glint.
// - Signature gesture: taps the ladle twice on the pot rim, then shrugs.
// - Walk rhythm: 0.6 s heavy steps, a slight side-to-side roll.
// Contract: chef417(who = 'CF') -> EK person; ch.faceAt(t); ch.ladle (true: in the right hand), ch.shrug (0..1).
function chef417(who = 'CF') {
  const C = EK.C;
  const cotton = EK.cloth('chefj', '#ffffff', { weave: 1, wear: 1, rep: [3, 3], stain: [.35, .7, .16] });
  const jacket = C('#f2f0ea', '#9a978f', '#ccc9c1', .5, cotton), apronM = C('#28324a', '#0c1020', '#1a2236', .4, EK.cloth('chefap', '#ffffff', { weave: 1, rep: [2, 2], stain: [.6, .4, .2] }));
  const band = C('#f4f2ee', '#8f8c86'), navy = C('#26304a', '#0a0e1a'), steel = C('#cdd2da', '#5a606c', '#9aa0aa', 1.6), trou = C('#55585e', '#1e2024', '#3a3d42', .4);
  const towelT = texCanvas(128, 128, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(40,60,120,.55)'; for (let y = 10; y < h; y += 24) c.fillRect(0, y, w, 6); });
  const towelM = C('#efece4', '#8a877f', null, .3, towelT);
  const D = {
    s: 1.0, skin: ['#211d22', '#0b090d'], head: { sc: [1.06, 1.12, .96] }, neck: [.06, .06],
    chest: [.34, .5, .56, .14, .12, .4], top: jacket, sleeve: 'short', sleeveR: .1, pants: trou, pantR: [.11, .095, .085, .075],
    shoeMat: C('#141216', '#050406', null, .7), shoe: [.12, .058, .05],
    face: {
      mats: EK.faceMats('#f2ece4', '#f2ece4', '#1a141c', '#ffffff', '#b07060'),
      eyeR: .016, eyeH: .7, eyeX: .068, eyeY: .014, pupil: .72, lid: .3, browW: .05, browY: .0, browT: .02, mouthY: -.105, mouthW: 1.3, line: .014, stubble: 1,
      nose: quad([.0, -.005], [.02, -.04], [-.01, -.05]),
    },
    build(o, k) {
      // twisted headband knotted at the front, two short tails that swing
      o.band = k.shell(R_HEAD * 1.035, band, 0, Math.PI * 2, 1.06, .34, .5); o.band.scale.set(1.06, 1.12, .96); o.head.add(o.band);   // a cloth strip that follows the skull
      const twist = k.shell(R_HEAD * 1.05, navy, 0, Math.PI * 2, 1.2, .07, .3); twist.scale.set(1.06, 1.12, .96); o.head.add(twist);
      const knot = k.oval(.03, .04, .028, band, .4); knot.position.set(.222, 0, .075); o.head.add(knot);
      o.tails = []; for (const sd of [-1, 1]) { const t2 = k.boxR(.012, .025, .07, .008, band, .3); t2.geometry.translate(0, 0, .03); t2.position.set(.22, sd * .02, .09); t2.rotation.set(sd * .6, -.4, 0); o.head.add(t2); o.tails.push(t2); }
      for (const sd of [-1, 1]) { const ear = k.oval(.028, .014, .045, k.skin, .6); ear.position.set(-.01, sd * .228, -.01); o.head.add(ear); }
      // double-breasted jacket: side buttons; the apron from the chest down with ties
      for (let i = 0; i < 6; i++) { const b = k.oval(.008, .008, .006, C('#dcd8cf', '#7a766e'), .2); b.position.set(.17, (i % 2 ? -1 : 1) * .07, .16 - Math.floor(i / 2) * .1); o.chest.add(b); }
      const bib = k.boxR(.012, .26, .22, .01, apronM, .5); bib.position.set(.17, 0, -.02); o.chest.add(bib);
      o.apron = k.skirt(.25, .3, .5, C('#28324a', '#0c1020', '#1a2236', .4, EK.cloth('chefap2', '#ffffff', { weave: 1, rep: [2, 2], stain: [.4, .5, .25] })), .6, .7, .5);
      // the towel over the left shoulder: front and back halves swing
      for (const fb of [1, -1]) { const tw = k.boxR(.015, .1, .26, .01, towelM, .4); tw.geometry.translate(0, 0, -.12); tw.position.set(fb * .1, .15, .3); o.chest.add(tw); k.swing(tw, 4); }
      // the ladle
      o.ladle = new THREE.Group(); scene.add(o.ladle);
      const handle = k.cap(.34, .008, .007, steel, .3); handle.rotation.y = Math.PI / 2; o.ladle.add(handle);
      const cup = k.M2(new THREE.SphereGeometry(.045, 16, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), steel, .4); cup.position.set(.35, 0, .02); cup.material.side = THREE.DoubleSide; o.ladle.add(cup);
    },
    pose(o, J, t, k, ch) {
      place(o.apron, J.hip.clone().add(ap(J.Mp, .04, 0, 0)), J.Mp);
      const lag = EK.lagOf(who, t, 'hc'); o.tails.forEach((t2, i) => { t2.rotation.x = (i ? 1 : -1) * (.6 + lag.y * 5); });
      o.ladle.visible = ch.ladle !== false; if (o.ladle.visible) EK.ride(o.ladle, o.glR, [.02, .0, -.01], [0, 0, 0]);
    },
  };
  const ch = EK.person(who, D); ch.ladle = true; return ch;
}
