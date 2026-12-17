// characters/father.js: Kirito's father, the peacock (monk_crush c02; at sixty in c11). Original build on earthkit417 (EK.person).
// Design sheet
// - Role: smooth, vain, a game-show host in his own kitchen; teaches the five-year-old "one is not enough", then leaves.
// - Centre of gravity: high in the chest, hips pushed forward, shoulders back; he leads with the chest and the hair.
// - Proportions: 1.1 x Kirito (tall), long legs, a V-shaped torso, a long neck; an egg-shaped head with a strong chin.
// - Silhouette: the big glossy hair wave + quiff on top, sunglasses pushed up on it, an open-collar shiny shirt with wide flared cuffs,
//   three gold chains, flared trousers, pointed shoes: readable as "peacock" at thumbnail size.
// - Expression range: a lazy confident half-lid smile (default), a smooth one-eyed wink (the left lid drops, the right brow lifts),
//   the open game-show grin, and (age 60) a tired flat mouth with sagging lids.
// - Garment construction: satin shirt with sheen stripes and a paisley-ish print (invented), one button open (no bare chest: the
//   shirt's under-layer shows), a big pointed collar spread over the lapels, flared cuffs with gold links; dark flared trousers with a
//   centre crease, a belt with a big buckle; pointed burgundy shoes.
// - Material response: satin = strong sheen stripes that move with the torso; gold = hard bright rim; hair = lacquered shine.
// - Signature gesture: finger guns; the game-show arms (both arms out, palms up); the comb run through the wave, then a wink.
// - Walk rhythm: a slow swagger, 0.55 s steps, shoulders rolling opposite the hips.
// Contract: father417(who = 'FA') -> EK person; ch.faceAt = t => FaceActing sample; ch.wink (0..1), ch.comb (true: comb in the right hand),
//   ch.age60 (0/1), ch.glassesOn (0: on the hair, 1: on the eyes).
function father417(who = 'FA') {
  const C = EK.C;
  const satinT = texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 16; i++) { const x = i * 16, g2 = c.createLinearGradient(x, 0, x + 16, 0); g2.addColorStop(0, 'rgba(255,255,255,0)'); g2.addColorStop(.5, 'rgba(255,250,255,.55)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g2; c.fillRect(x, 0, 16, h); }
    c.strokeStyle = 'rgba(70,20,90,.35)'; c.lineWidth = 3; for (let y = 0; y < h; y += 40) for (let x = (y / 40 % 2) * 20; x < w; x += 40) { c.beginPath(); c.moveTo(x, y + 6); c.bezierCurveTo(x + 16, y - 6, x + 22, y + 22, x + 6, y + 26); c.stroke(); } });
  satinT.wrapS = satinT.wrapT = THREE.RepeatWrapping; satinT.repeat.set(2, 2);
  const shirt = C('#c03a8a', '#4e0f3a', '#8a2466', 1.2, satinT), under = C('#f2d8e8', '#8a6a80', null, .4), gold = C('#f2c040', '#7a5208', '#b88a18', 1.4);
  const trou = C('#22232c', '#09090d', '#15161c', .6, EK.cloth('fatrou', '#ffffff', { weave: 1, rep: [3, 3] })), hairM = C('#1b1830', '#050409', '#0e0c1a', 1.6);
  const shoeM = C('#6a1a2a', '#22060c', '#44101a', 1.1), shade = C('#1a1a22', '#050508', null, 1.4), lens = C('#3a2a4a', '#0a0610', null, 1.8);
  const D = {
    s: 1.1, skin: ['#201c22', '#0a080c'], head: { sc: [1.0, .96, 1.06] }, neck: [.16, .043],
    chest: [.28, .42, .6, .1, .38, 0], top: shirt, sleeveR: .085, cuffMat: gold, pants: trou, pantR: [.085, .07, .07, .078],
    shoeMat: shoeM, shoe: [.135, .045, .04],
    face: {
      mats: EK.faceMats('#f6f0ea', '#f6f0ea', '#16121a', '#ffffff', '#c06a8a'),
      eyeR: .02, eyeH: .85, eyeX: .066, eyeY: .02, pupil: .62, lid: .32, lidLine: 1, browW: .04, browY: .006, browT: .013, mouthY: -.105, mouthW: 1.2, line: .013,
      nose: quad([.004, -.01], [.012, -.045], [-.004, -.055]),
      extra(F, S, LW) { const k = D._wink || 0; if (k > .5) F.stroke(quad([.066 - .03, .022], [.066, .008], [.066 + .03, .02]), LW, LW, 0, .0062); },   // the winking eye (his left, +u) drawn as a smooth curve
    },
    build(o, k) {
      // the hair: a lacquered cap + a big forward wave + a quiff curl; the wave is a swing piece (it bounces when he nods)
      o.hair = k.shell(R_HEAD * 1.04, hairM, 0, Math.PI * 2, 0, 1.0); o.hair.rotation.y = -.5; o.hair.scale.set(1.02, 1.02, 1.04); o.head.add(o.hair);
      o.wave = new THREE.Group(); o.head.add(o.wave); o.wave.position.set(.05, 0, .19);
      const wv = k.oval(.12, .15, .07, hairM, .6, (x, y, z) => [x + .03 * Math.sin(y * 18), y, z + .03 * Math.cos(x * 12)]); wv.position.set(.06, 0, .03); wv.rotation.y = -.35; o.wave.add(wv);
      const curl = k.M2(new THREE.TorusGeometry(.035, .016, 8, 20, Math.PI * 1.5), hairM, .5); curl.position.set(.16, -.03, .01); curl.rotation.set(Math.PI / 2, .3, 0); o.wave.add(curl);
      for (const sd of [-1, 1]) { const burn = k.oval(.02, .012, .06, hairM, .4); burn.position.set(.02, sd * .21, -.04); o.head.add(burn); const ear = k.oval(.024, .012, .04, k.skin, .6); ear.position.set(-.01, sd * .208, -.005); o.head.add(ear); }
      // sunglasses: a black frame with plum lenses, pushed up on the wave (or on the eyes)
      o.shades = new THREE.Group(); o.head.add(o.shades);
      for (const sd of [-1, 1]) { const l2 = k.oval(.006, .032, .024, lens, .5); l2.position.set(0, sd * .066, 0); o.shades.add(l2); }
      const bridge = k.cap(.05, .005, .005, shade, .3); bridge.rotation.x = Math.PI / 2; bridge.position.set(.004, .025, .01); o.shades.add(bridge);
      for (const sd of [-1, 1]) { const arm = k.cap(.17, .004, .004, shade, .3); arm.rotation.set(0, -Math.PI / 2, 0); arm.position.set(-.005, sd * .1, .01); o.shades.add(arm); }
      // the open collar: a pointed collar spread wide, the under-layer showing in the V, three gold chains of different lengths
      for (const sd of [-1, 1]) { const col = EK.plate([[0, 0], [.085, -.02], [.12, -.11], [.03, -.03]], .008, shirt, .5); col.position.set(.12, sd * .045, .28); col.rotation.set(0, .25, sd * .5); col.scale.y = sd; o.chest.add(col); }
      const vee = k.oval(.012, .06, .1, under, .4); vee.position.set(.14, 0, .2); o.chest.add(vee);
      o.chains = [];
      for (let i = 0; i < 3; i++) { const ch = k.M2(new THREE.TorusGeometry(.075 + .018 * i, .0045 + .001 * i, 6, 40), gold, .35); ch.scale.set(.8, 1, 1.25 + .2 * i); ch.position.set(.12, 0, .25 - .045 * i); ch.rotation.set(0, Math.PI / 2 - .25, 0); o.chest.add(ch); k.swing(ch, 3 + i); o.chains.push(ch); }
      const pend = k.oval(.02, .02, .028, gold, .4); pend.position.set(.0, 0, -.13); o.chains[2].add(pend);
      for (let i = 0; i < 4; i++) { const b = k.oval(.008, .008, .004, gold, .2); b.position.set(.142, 0, .1 - i * .085); o.chest.add(b); }
      const belt = k.M2(new THREE.TorusGeometry(.19, .018, 8, 40), C('#1a1214', '#050304'), .5); belt.scale.set(.75, 1.05, 1); belt.position.set(.0, 0, -.27); o.chest.add(belt);
      const buckle = k.boxR(.012, .07, .045, .006, gold, .4); buckle.position.set(.145, 0, -.27); o.chest.add(buckle);
      o.tail = k.skirt(.2, .21, .1, C('#c03a8a', '#4e0f3a', '#8a2466', 1.2, satinT), 0, .5);   // the untucked shirt tail just below the belt
      // the comb (rides the right hand)
      o.comb = new THREE.Group(); scene.add(o.comb);
      const spine = k.boxR(.13, .012, .03, .004, C('#d8a040', '#6a4a10', null, .9), .3); o.comb.add(spine);
      for (let i = 0; i < 12; i++) { const tooth = k.cap(.03, .002, .002, C('#d8a040', '#6a4a10'), .1); tooth.position.set(-.055 + i * .01, 0, -.025); o.comb.add(tooth); }
    },
    pose(o, J, t, k, ch) {
      place(o.tail, J.hip.clone().add(ap(J.Mp, 0, 0, .02)), J.Mp);
      const on = ch.glassesOn || 0; o.shades.position.set(lerp(.11, .185, on), 0, lerp(.21, .02, on)); o.shades.rotation.set(0, lerp(-.55, 0, on), 0);
      const lag = EK.lagOf(who, t, 'hc'); o.wave.rotation.set(lag.y * 4, -lag.x * 3 - .02 * Math.sin(t * 2), 0);   // the wave bounces after the head
      D._wink = ch.wink || 0; const a60 = ch.age60 || 0; o.wave.scale.set(1, 1, 1 - .5 * a60); for (const c of o.chains) c.material.color.set('#f2c040').lerp(hex('#8a7a5a'), a60);
      o.comb.visible = !!ch.comb; if (ch.comb) EK.ride(o.comb, o.glR, [.05, .02, -.01], [0, 0, Math.PI / 2]);
    },
  };
  const ch = EK.person(who, D); ch.wink = 0; ch.comb = false; ch.age60 = 0; ch.glassesOn = 0; return ch;
}
