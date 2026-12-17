// characters/grandpa.js: Kirito's grandfather (monk_crush c02, c06, c07, c12). Original build on earthkit417 (EK.person).
// Design sheet
// - Role: warm and sly; raises Kirito after the father leaves; a retired monk who once fell in love (his secret); winks at his bonsai.
// - Centre of gravity: low and forward, a rounded upper back, knees a little bent; small careful steps; hands often clasped behind.
// - Proportions: 0.82 x Kirito; a big bald egg-shaped head, narrow sloping shoulders, a slight belly under the cardigan, thin legs.
// - Silhouette: a bald dome with two huge white cloud eyebrows sticking out sideways, a long loose cardigan, the bead string loop.
// - Expression range: crinkled smiling eyes (default), one-eye wink, eyebrows up in delight, a wistful low brow, a sly smirk.
// - Garment construction: a knitted oatmeal cardigan (rib cuffs, rib hem, five wooden buttons, two patch pockets, one darned elbow) over
//   a dark collarless shirt; baggy brown trousers; straw slippers over white tabi socks; wooden prayer beads round the neck (until c06).
// - Material response: matte wool with a knit texture, soft cotton, polished dark wood beads with a warm highlight.
// - Signature gesture: snips the air with the tiny bonsai scissors, then winks; strokes an eyebrow.
// - Walk rhythm: 0.5 s small shuffling steps, arms behind the back.
// Contract: grandpa417(who = 'GP') -> EK person; ch.faceAt(t); ch.beads (true while he wears them), ch.scissors (true: in the right hand),
//   ch.browUp (0..1 raises the cloud brows).
function grandpa417(who = 'GP') {
  const C = EK.C;
  const knitT = texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) { c.fillStyle = `rgba(80,60,30,${.08 + .05 * ((x / 8 + y / 8) % 2)})`; c.beginPath(); c.ellipse(x + 4, y + 4, 2.6, 3.8, .3 * ((x / 8) % 2 ? 1 : -1), 0, 7); c.fill(); }
    c.fillStyle = 'rgba(60,40,20,.25)'; c.fillRect(0, 120, w, 3); });
  knitT.wrapS = knitT.wrapT = THREE.RepeatWrapping; knitT.repeat.set(3, 3);
  const card = C('#c9b48a', '#5e4a2a', '#937d55', .5, knitT), shirtM = C('#2e2a2c', '#0e0c0e'), trou = C('#6a4e36', '#2a1c10', '#4a3624', .4, EK.cloth('gptrou', '#ffffff', { weave: 1, wear: 1, rep: [3, 3] }));
  const wood = C('#7a4626', '#2c1408', '#54301a', 1.1), white = C('#f4f2ee', '#a9a6a0', '#d6d3cd', .6), straw = C('#d8bf7a', '#7a6430', null, .4);
  const D = {
    s: .82, skin: ['#221e22', '#0b090d'], head: { sc: [1.04, 1.0, 1.1] }, neck: [.09, .04],
    chest: [.28, .38, .54, .12, .2, .25], chestOff: [.02, .19], top: card, sleeveR: .092, cuffMat: card, pants: trou, pantR: [.098, .086, .08, .072],
    shoeMat: white, shoe: [.105, .045, .04],
    face: {
      mats: EK.faceMats('#f4efe8', '#f4efe8', '#1a141c', '#ffffff', '#c88a7a'),
      eyeR: .016, eyeH: .6, eyeX: .064, eyeY: .012, pupil: .7, lid: .38, lidLine: 1, noBrow: true, mouthY: -.1, mouthW: 1.0, line: .012, crow: 1, cheek: 1,
      lines: [quad([-.07, .1], [0, .108], [.07, .1]), quad([-.06, .118], [0, .125], [.06, .118]), quad([-.045, -.06], [-.055, -.08], [-.048, -.1]), quad([.045, -.06], [.055, -.08], [.048, -.1])],
    },
    build(o, k) {
      // the cloud eyebrows: two clusters of white puffs sticking out sideways past the head (his signature shape)
      o.brows = [];
      for (const sd of [-1, 1]) { const g = new THREE.Group(); g.position.set(.17, sd * .05, .07); o.head.add(g); o.brows.push(g);
        for (let i = 0; i < 7; i++) { const p = k.oval(.03 - .002 * i, .036 - .002 * i, .028 - .002 * i, white, .45); p.position.set(.01 - .016 * i, sd * (.02 + .03 * i), .012 * Math.sin(i * 1.9) + .006 * i); g.add(p); } }
      for (const sd of [-1, 1]) { const ear = k.oval(.03, .014, .048, k.skin, .6); ear.position.set(-.01, sd * .215, -.01); o.head.add(ear);
        const tuft = k.oval(.02, .02, .03, white, .3); tuft.position.set(-.06, sd * .2, -.03); o.head.add(tuft); }
      const shirtV = k.oval(.012, .06, .1, shirtM, .4); shirtV.position.set(.14, 0, .22); o.chest.add(shirtV);
      for (let i = 0; i < 5; i++) { const b = k.M2(new THREE.CylinderGeometry(.012, .012, .008, 14).rotateZ(Math.PI / 2), wood, .25); b.position.set(.148, .02, .18 - i * .085); o.chest.add(b); }
      for (const sd of [-1, 1]) { const pk = k.boxR(.012, .1, .09, .01, card, .5); pk.position.set(.14, sd * .1, -.18); o.chest.add(pk); }
      o.hemTail = k.skirt(.21, .235, .2, C('#c9b48a', '#5e4a2a', '#937d55', .5, knitT), .25, .7);   // the long cardigan below the waist (live)
      // wooden prayer beads round the neck (a swinging loop) — he gives them away in c06
      o.beadLoop = new THREE.Group(); o.chest.add(o.beadLoop); o.beadLoop.position.set(.06, 0, .3); k.swing(o.beadLoop, 3);
      for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2, b = k.oval(.011, .011, .011, wood, .2); b.position.set(.09 * Math.cos(a) + .05, .11 * Math.sin(a), -.12 - .12 * Math.cos(a)); o.beadLoop.add(b); }
      // the tiny bonsai scissors (ride the right hand)
      o.scissors = new THREE.Group(); scene.add(o.scissors);
      for (const sd of [-1, 1]) { const ring = k.M2(new THREE.TorusGeometry(.016, .004, 6, 16), C('#2a2a30', '#0a0a0e', null, 1), .2); ring.position.set(-.02, sd * .014, 0); ring.rotation.y = Math.PI / 2; o.scissors.add(ring);
        const blade = k.cap(.06, .004, .002, C('#c8ccd4', '#5a5e68', null, 1.4), .2); blade.rotation.y = Math.PI / 2; blade.position.set(.01, sd * .004, 0); o.scissors.add(blade); }
      for (const s of ['L', 'R']) { const sl = k.oval(.12, .05, .012, straw, .4); sl.position.set(.05, 0, -.066); o['ft' + s].add(sl); }
    },
    pose(o, J, t, k, ch) {
      place(o.hemTail, J.hip.clone().add(ap(J.Mp, .02, 0, .02)), J.Mp);
      const up = ch.browUp || 0, lag = EK.lagOf(who, t, 'hc');
      o.brows.forEach((g, i) => { const sd = i ? 1 : -1; g.position.z = .05 + .025 * up; g.rotation.set(sd * (lag.y * 3 + .05 * Math.sin(t * 1.3 + i)), 0, sd * .15 * up); });   // the brows flutter like clouds
      o.beadLoop.visible = ch.beads !== false;
      o.scissors.visible = !!ch.scissors; if (ch.scissors) { EK.ride(o.scissors, o.glR, [.06, .01, -.01], [0, 0, 0]); o.scissors.children.forEach((c, i) => { if (i > 1) c.rotation.z = (i % 2 ? 1 : -1) * .25 * Math.max(0, Math.sin(t * 9)); }); }
    },
  };
  const ch = EK.person(who, D); ch.beads = true; ch.scissors = false; ch.browUp = 0; return ch;
}
