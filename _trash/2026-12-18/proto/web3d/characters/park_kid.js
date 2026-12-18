// characters/park_kid.js: the kids of the autumn park (tartarus c11 s001, s002, s003, s012, s018, s024). Original build (earthkit417).
// Design sheet (one role, three seeded builds; each seed is a whole child, not a palette swap; differs from father_kid.js's kid:
// no raincoat, no hood, no round ball head, no red boots)
// - Role: the hopscotch girl who chalked the "20" on the last square; her friends chase pigeons and laugh at the man with the cups.
// - Centre of gravity: low and forward, always about to hop; weight on the balls of the feet, knees soft.
// - Proportions: 0.55 x Kirito; a WIDE, slightly flattened head (wider than tall), short neck, short torso, chubby limbs, big shoes.
// - Silhouette at thumbnail size: seed 0 = two high puff buns on the head (mouse ears read), an open cardigan that flares;
//   seed 1 = a backwards cap with the peak sticking out behind + a boxy windbreaker; seed 2 = a curly mop + a knitted vest.
// - Expression range: big wide-set eyes, freckles, a gap-toothed grin (the gap is a black notch in the white mouth), a tongue-out
//   concentration face (smirk + tongue dot) while she counts the squares; a startled o.
// - Garment construction: seed 0: rust knit cardigan (open front, two big toggle buttons, ribbed cuffs) over a cream/navy striped
//   top, navy leggings, white velcro sneakers with TEAL straps (the accent, repeated on the hair ties); a white plaster on the
//   LEFT knee and chalk dust on the RIGHT cuff (asymmetric). Seed 1: mustard windbreaker with a navy yoke, cargo shorts, socks.
//   Seed 2: green knitted vest over a white shirt with a round collar, brown cords.
// - Material response: knit reads matte and fuzzy (speck), the leggings smooth, the chalk powdery pink.
// - Props: a stick of pink chalk in the right hand (ch.chalk = true|false; it rides the palm, pinched between thumb and index).
// - Signature gesture: counts the squares with a pointing finger that bounces from square to square, then hops on one foot.
// - Walk rhythm: a skip (two quick steps, a little hop), arms swinging wide.
// Contract: parkKid417(who = 'PK', seed = 0) -> EK person { who, o, root, s, poseVisual(J, t) }; ch.faceAt = t => FaceActing417 sample;
//   ch.chalk (bool, default seed 0 only); ch.grin (0..1 or t => 0..1) swaps the mouth for the gap-toothed grin.
//   Poses in rig units: PARK_KID_POSES.crouch (draws on the ground), .hop (one foot up, arms out), .point (counting).
const PARK_KID_POSES = {
  crouch: { hz: .5, lean: .5, hp: .35, LF: [.14, .13], RF: [-.06, -.12], LH: [.32, .18, .62], RH: [.5, -.1, .14], cL: .3, cR: .7, ixR: .2, poleL: [-.2, .9, -.6], poleR: [-.3, -.6, -1] },
  hop: { hz: .86, lean: .1, hp: .05, LF: [.05, .1], RF: [-.12, -.1], RFz: .2, LH: [.05, .5, 1.0], RH: [.05, -.5, 1.0], cL: .1, cR: .5 },
  point: { hz: .82, lean: .18, hp: .25, LF: [.08, .11], RF: [-.06, -.11], RH: [.42, -.12, .75], cR: .85, ixR: 1, LH: [.05, .24, .7] },
};
function parkKid417(who = 'PK', seed = 0) {
  const C = EK.C, v = seed % 3; let CH = null;
  const teal = C('#2fb7a8', '#0d5a52', '#1f8c80', .6);
  const stripes = texCanvas(128, 128, (c, w, h) => { c.fillStyle = '#efe6d2'; c.fillRect(0, 0, w, h); c.fillStyle = '#2c3a66'; for (let y = 0; y < h; y += 32) c.fillRect(0, y, w, 12); });
  stripes.wrapS = stripes.wrapT = THREE.RepeatWrapping; stripes.repeat.set(2, 3);
  const knitT = EK.cloth('kidknit' + v, '#ffffff', { weave: 1, rep: [6, 6], speck: 2200, wear: 1 });
  const tops = [C('#b8522a', '#4a1a08', '#8a3a1a', .55, knitT), C('#e0a82a', '#6a4808', '#b8861c', .6, EK.cloth('wind', '#ffffff', { speck: 400, rep: [2, 2] })), C('#4e7a3a', '#1a3010', '#3a5c2a', .5, knitT)];
  const top = tops[v];
  const legs = [C('#2c3456', '#0c1024', null, .5), C('#6a6450', '#26221a', '#4a4636', .45, EK.cloth('cargo', '#ffffff', { weave: 1, rep: [3, 3] })), C('#6a4830', '#2a180c', '#4e3420', .45, EK.cloth('cord', '#ffffff', { pin: '#000', rep: [5, 5] }))][v];
  const D = {
    s: [.55, .58, .53][v], skin: ['#201c20', '#0a090c'], head: { sc: [1.06, 1.16, .94] }, neck: [.05, .05],
    chest: [.27, .38, .5, .12, .08, .12], chestOff: [0, .215], top, sleeveR: .085, cuffMat: v === 0 ? C('#9a4220', '#3a1404') : null,
    sleeveMat: v === 2 ? C('#f2f0ea', '#a8a49a', null, .5) : null,
    pants: legs, pantR: v === 1 ? [.1, .09, .06, .055] : [.085, .075, .07, .062],
    shoeMat: C('#f2f2f4', '#a0a2ae', null, .5), soleMat: v === 0 ? flatM('#1f8c80') : flatM('#3a3a44'), shoe: [.125, .06, .06], lace: v === 0 ? teal : null,
    face: {
      mats: EK.faceMats('#f4efe8', '#f4efe8', '#1a121c', '#ffffff', '#d88a7a'),
      eyeR: .03, eyeH: 1.05, eyeX: .082, eyeY: .006, pupil: .62, browW: .026, browT: .011, mouthY: -.082, mouthW: .75, line: .015,
      nose: quad([-.004, -.035], [.006, -.044], [.012, -.038], 6),
      extra(F, S, LW) {
        const fr = rng(17 + v); for (let i = 0; i < 9; i++) { const sd = i % 2 ? 1 : -1; F.fan(ell(sd * (.07 + fr() * .035), -.04 - fr() * .022, .0032, .0032, 6), 4, .0036); }   // freckles
        const gr = CH && CH.grin, g = typeof gr === 'function' ? gr(S._t ?? 0) : gr || 0;
        if (g > .5) { F.fan(quad([-.04, -.072], [0, -.118], [.04, -.072], 16), 0, .0044); F.fan([[-.006, -.073], [.006, -.073], [.006, -.09], [-.006, -.09]], 2, .0048); }   // the gap tooth
        if (S._tongue) F.fan(ell(.014, -.09, .008, .006, 10), 4, .0047);
      },
    },
    build(o, k) {
      const hairM = C('#1c1416', '#060405', '#120c0e', .6);
      if (v === 0) {   // two high puff buns, teal ties, a centre part
        o.hair = k.shell(R_HEAD * 1.025, hairM, 0, Math.PI * 2, 0, 1.25); o.hair.scale.set(1.06, 1.16, .94); o.hair.rotation.y = -.45; o.head.add(o.hair);
        for (const sd of [-1, 1]) { const bun = k.oval(.085, .085, .08, hairM, .7); bun.position.set(-.03, sd * .19, .19); o.head.add(bun);
          const tie = k.M2(new THREE.TorusGeometry(.05, .014, 8, 24), teal, .4); tie.position.set(-.03, sd * .15, .14); tie.rotation.x = sd * .7; o.head.add(tie); }
      } else if (v === 1) {   // a backwards cap, the peak behind, a tuft through the strap gap
        const capM = C('#2c3a66', '#0c1430', null, .5); o.cap = k.shell(R_HEAD * 1.06, capM, 0, Math.PI * 2, 0, 1.05); o.cap.scale.set(1.06, 1.16, .94); o.head.add(o.cap);
        const peak = k.oval(.12, .13, .012, capM, .5); peak.position.set(-.2, 0, .1); peak.rotation.y = -.3; o.head.add(peak);
        const btn = k.oval(.018, .018, .01, teal, .3); btn.position.z = R_HEAD * 1.06 * .94; o.head.add(btn);
        const tuft = k.oval(.03, .05, .035, hairM, .4); tuft.position.set(-.21, 0, .03); o.head.add(tuft);
      } else {   // a curly mop: a ring of small curls over a cap of hair
        o.hair = k.shell(R_HEAD * 1.03, hairM, 0, Math.PI * 2, 0, 1.2); o.hair.scale.set(1.06, 1.16, .94); o.head.add(o.hair);
        for (let i = 0; i < 34; i++) { const ring = i < 18 ? 0 : i < 30 ? 1 : 2, n = [18, 12, 4][ring], a = (i - [0, 18, 30][ring]) / n * Math.PI * 2 + ring * .4, rr = [.2, .13, .05][ring];
          if (ring === 0 && Math.cos(a) > .72) continue;   // keep the face clear
          const cu = k.oval(.05, .05, .045, hairM, .45); cu.position.set(Math.cos(a) * rr - .02, Math.sin(a) * rr * 1.1, [.1, .19, .235][ring] + .012 * Math.sin(i * 2.3)); o.head.add(cu); }
      }
      // a soft crew collar (the striped top / windbreaker / shirt) that hides most of the neck: kids have short necks
      o.crew = k.M2(new THREE.TorusGeometry(.062, .024, 10, 30), [C('#efe6d2', '#8a826e'), C('#2c3a66', '#0c1430'), C('#f2f0ea', '#a8a49a')][v], .5); o.crew.scale.set(1.05, 1.15, 1.1); o.crew.position.z = .262; o.chest.add(o.crew);
      for (const sd of [-1, 1]) { const ear = k.oval(.026, .014, .036, k.skin, .6); ear.position.set(-.01, sd * .232, -.02); o.head.add(ear); }
      if (v === 0) {   // striped top under the open cardigan; toggles; ribbed hem
        const front = k.plate([[-.09, 0], [.09, 0], [.08, -.42], [-.08, -.42]], .008, new THREE.MeshBasicMaterial({ map: stripes }), .3); front.position.set(.137, 0, .23); o.chest.add(front);
        for (const sd of [-1, 1]) { const band = k.boxR(.02, .035, .46, .01, C('#9a4220', '#3a1404'), .4); band.position.set(.14, sd * .095, .0); o.chest.add(band); }
        for (let i = 0; i < 2; i++) { const tg = k.cap(.035, .01, .01, C('#e8d8b0', '#7a6a48'), .3); tg.rotation.x = Math.PI / 2; tg.position.set(.156, .095, .08 - i * .14); o.chest.add(tg); }
        for (const sd of [-1, 1]) { const pk = k.boxR(.02, .08, .07, .01, top, .4); pk.position.set(.14, sd * .13, -.16); o.chest.add(pk); }
        o.tail = k.skirt(.19, .23, .12, C('#b8522a', '#4a1a08', '#8a3a1a', .55, knitT), .45, .6);
        o.plaster = k.boxR(.012, .05, .04, .006, C('#f0e6d8', '#9a8e7c'), .3); scene.add(o.plaster);   // the LEFT knee
        o.dust = k.M2(new THREE.TorusGeometry(.058, .012, 6, 20), C('#f2c8d8', '#a07888', null, .2), .2); scene.add(o.dust);   // chalk dust on the RIGHT cuff
      } else if (v === 1) {   // windbreaker: navy yoke, zip, kangaroo pocket; knee socks
        const yoke = k.M2(new THREE.TorusGeometry(.16, .04, 8, 36), C('#2c3a66', '#0c1430'), .5); yoke.scale.set(.85, 1.15, .7); yoke.position.z = .2; o.chest.add(yoke);
        const zip = k.M2(new THREE.BoxGeometry(.006, .012, .42), C('#d0d0d8', '#6a6a78'), .2); zip.position.set(.14, 0, .02); o.chest.add(zip);
        const pocket = k.boxR(.02, .2, .1, .01, top, .4); pocket.position.set(.135, 0, -.14); o.chest.add(pocket);
        o.tail = k.skirt(.2, .22, .09, C('#e0a82a', '#6a4808', '#b8861c', .6), 0, .6);
        for (const s of ['L', 'R']) { o['sock' + s] = k.tube(.06, .058, .14, C('#f2f0ea', '#a8a49a'), .4); }
      } else {   // knitted vest with a V, round white collar
        const vv = k.plate([[-.06, 0], [.06, 0], [0, -.14]], .008, C('#f2f0ea', '#a8a49a', null, .5), .4); vv.position.set(.137, 0, .3); o.chest.add(vv);
        for (const sd of [-1, 1]) { const cl = k.oval(.035, .045, .012, C('#f2f0ea', '#a8a49a'), .4); cl.position.set(.12, sd * .045, .29); cl.rotation.set(sd * .5, -.4, 0); o.chest.add(cl); }
        const rib = k.M2(new THREE.TorusGeometry(.17, .02, 6, 36), top, .4); rib.scale.set(.82, 1.12, 1); rib.position.z = -.2; o.chest.add(rib);
      }
      // the chalk stick: pink, worn at one end, a smudge of powder (rides the right palm)
      o.chalk = new THREE.Group(); scene.add(o.chalk);
      const stick = k.cap(.075, .011, .01, C('#f4a6c4', '#a05878', '#d886a6', .5), .4); stick.rotation.y = Math.PI / 2; stick.position.x = -.02; o.chalk.add(stick);
      const worn = k.oval(.008, .011, .011, C('#fbd8e6', '#b88aa0'), .2); worn.position.x = .056; o.chalk.add(worn);
    },
    pose(o, J, t, k, ch) {
      if (o.tail) place(o.tail, J.hip.clone().add(ap(J.Mp, 0, 0, .03)), J.Mp);
      if (o.plaster) { const kn = J.knL, d = J.anL.clone().sub(kn).normalize(); o.plaster.position.copy(kn).add(ap(J.Mp, .075, 0, 0)).addScaledVector(d, .03); o.plaster.quaternion.setFromRotationMatrix(J.Mp); }
      if (o.dust) { const d = J.wrR.clone().sub(J.elR).normalize(); o.dust.position.copy(J.wrR).addScaledVector(d, -.04); o.dust.quaternion.setFromUnitVectors(ZUP, d); }
      for (const s of ['L', 'R']) if (o['sock' + s]) { const d = J['an' + s].clone().sub(J['kn' + s]).normalize(); o['sock' + s].position.copy(J['kn' + s]).addScaledVector(d, .14); o['sock' + s].quaternion.setFromUnitVectors(ZUP, d); }
      o.chalk.visible = ch.chalk !== false && (ch.chalk === true || v === 0);
      if (o.chalk.visible) EK.ride(o.chalk, o.glR, [.075, .022, -.012], [0, 0, -.15]);
    },
  };
  const ch = EK.person(who, D); CH = ch;
  // the role's face sample carries the time and the concentration tongue (a smirk on her face = tongue out while counting)
  let raw = null; Object.defineProperty(ch, 'faceAt', { get: () => raw && (t => { const S = raw(t); S._t = t; S._tongue = S.look && S.look.mouth === 'smirk'; return S; }), set: f => { raw = f; } });
  ch.chalk = v === 0; ch.grin = 0;
  return ch;
}
