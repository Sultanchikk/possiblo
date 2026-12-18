// characters/kael_official.js: the dignitary beside Kael on the news from his home world, and the crowd round the new memorial
// (tartarus c11 s013 "Kael went home", n = 10 on the café TV). Original build on the 417 rig (earthkit417); NOT Kael (characters/kael.js):
// a different person of a neighbouring culture.
// Design sheet (one role; seed 0 is the dignitary, seeds 1+ are mourners of the same people, each its own build)
// - Role: the home world taking its soldier back: a grave elder who stands at Kael's side and honours the memorial; a quiet authority.
// - Centre of gravity: very upright and high, the weight even on both feet, hands folded; every move slow and ceremonial.
// - Proportions: 1.22 x Kirito (seed 0; mourners 1.1-1.3); a SHORT, BROAD DOMED head (wider than tall, the opposite of Kael's long jaw),
//   a bony FAN CREST standing up behind the skull like a half-open shell with ridges; a thick short neck; a long body in a floor-length robe.
// - Skin: dusky lavender-grey with darker crest ridges (Kael is slate blue: the two read apart at once); three pale dots on the brow
//   (a mark of his people, not an insignia).
// - Silhouette at thumbnail size: a tall bell (the robe) topped by a fan: a "candle with a shell"; Kael beside him is a thin tall Y.
// - Expression range: heavy-lidded calm (lid .35), a slow blink, the brow ridge lowers in grief, a small closed smile of respect;
//   eyes pale green-white with dark pupils.
// - Garment construction: a deep PLUM floor-length robe with a high standing collar and wide bell sleeves with dark cuffs; a dark sash at
//   the waist; a pale BONE stole with a stepped border over the LEFT shoulder only, falling to the knee in front and behind; soft dark boots.
// - Accent and asymmetric detail: one JADE disc clasp holding the stole on the left shoulder (seed 0 only); the stole is one-sided.
// - Material response: the robe a soft matte weave, the stole a stiff painted border, the jade glossy (high rim).
// - Signature gesture: palms pressed together at the chest, then a slow bow from the hips (OFFICIAL_POSES.bow); an open palm raised
//   toward the memorial (OFFICIAL_POSES.palm).
// - Walk rhythm: slow, gliding, short steps hidden under the robe, the sleeves swinging late.
// Contract: kaelOfficial417(who = 'KO', seed = 0) -> EK person { who, o, root, s, poseVisual(J, t) }; ch.faceAt = t => FaceActing417 sample.
//   Poses (rig units): OFFICIAL_POSES.fold (rest: hands folded at the waist), .press (palms together at the chest), .bow, .palm.
const OFFICIAL_POSES = {
  fold: { LH: [.2, .06, .86], RH: [.2, -.06, .86], cL: .45, cR: .45, prL: .3, prR: .3, poleL: [-.2, 1, -.6], poleR: [-.2, -1, -.6] },
  press: { LH: [.25, .015, 1.17], RH: [.25, -.015, 1.17], cL: .05, cR: .05, prL: -1.5, prR: -1.5, poleL: [-.4, 1, -.5], poleR: [-.4, -1, -.5] },
  bow: { lean: .42, hp: .3, hz: .88, LH: [.36, .015, 1.0], RH: [.36, -.015, 1.0], cL: .05, cR: .05, prL: -1.5, prR: -1.5, poleL: [-.4, 1, -.5], poleR: [-.4, -1, -.5] },
  palm: { RH: [.4, -.12, 1.5], cR: 0, prR: -1.4, wfR: -.5, LH: [.2, .06, .86], cL: .45, hp: -.06, poleR: [-.3, -1, -.3] },
};
function kaelOfficial417(who = 'KO', seed = 0) {
  const C = EK.C, cloth = EK.cloth, v = Math.max(0, seed | 0), r = rng(4170 + v * 31), dign = v === 0;
  const robes = [['#5a2a4a', '#1e0818', '#40183a'], ['#4a5660', '#161c22', '#343e48'], ['#7a5a2e', '#2a1a08', '#5a4020'], ['#3e4e3a', '#121a10', '#2c3a28'], ['#5e4e6a', '#1e1628', '#463a52']];
  const rc = robes[dign ? 0 : 1 + (v - 1) % 4];
  const robeT = cloth('robe' + v, '#ffffff', { weave: 1, rep: [3, 6], speck: 1200, seed: 4171 + v });
  const robe = C(rc[0], rc[1], rc[2], .5, robeT), robe2 = C(rc[0], rc[1], rc[2], .5, robeT), cuffM = C('#1e1420', '#06040a', null, .6);
  const skinBase = dign ? '#8a7c98' : ['#857892', '#7e7290', '#8e8098', '#7a6e88'][v % 4];
  const skin = [skinBase, '#2e2638', '#5e5270'], ridge = C('#5e5070', '#1e1828', '#40364e', .8);
  const borderT = texCanvas(64, 256, (c, w, h) => { c.fillStyle = '#e4dccb'; c.fillRect(0, 0, w, h); c.fillStyle = '#6a3a50'; for (let y = 0; y < h; y += 32) { c.fillRect(0, y, 10, 16); c.fillRect(w - 10, y + 16, 10, 16); c.fillRect(10, y + 8, 8, 8); c.fillRect(w - 18, y + 24, 8, 8); } });
  const s = dign ? 1.22 : 1.1 + r() * .2, crest = dign ? 0 : v % 3;
  const D = {
    s, skin, skinRim: .8, head: { sc: [1.06, 1.12, .9] }, neck: [.07, .07],
    chest: [.27, .42, .58, .1, .16], top: robe, sleeveR: .11, pants: C('#2a2028', '#0a080a'), pantR: [.09, .08, .07, .062],
    shoeMat: C('#2a2028', '#0a080c', '#1c161c', .6), shoe: [.12, .052, .05], hands: null, cuffMat: null,
    face: {
      mats: EK.faceMats('#1c1424', '#dcecc8', '#141018', '#ffffff', '#ece4f0'),
      eyeR: .025, eyeH: .78, eyeX: .074, eyeY: .02, pupil: .5, lid: .35, lidLine: 1, noBrow: 1, mouthY: -.098, mouthW: 1.25, line: .015,
      extra(F, S, LW) {
        const tilt = (S.look && S.look.brow ? S.look.brow[1] : 0) || 0, by = .062 + (S.brow || 0) * .25;
        F.stroke(quad([-.13, by - .006], [0, by + .01 - tilt * .3], [.13, by - .006], 16), .02, .02, 0, .0044);                   // the brow ridge: one line across, lowers in grief
        for (const [u, vv] of [[0, .12], [-.03, .1], [.03, .1]]) F.fan(ell(u, vv, .008, .008, 10).reverse(), 4, .0046);            // the three pale brow dots
        F.stroke([[-.012, -.03], [0, -.045], [.012, -.03]], LW * .6, LW * .6, 0, .004);                                         // two nostril marks
      },
    },
    build(o, k) {
      // the fan crest behind the dome (seed 0: tall and full; crowd: low fan / twin blades / a ridged cap)
      const sc = D.head.sc;
      if (crest === 0) { const g = new THREE.Group(); o.head.add(g); g.position.set(-.1, 0, .03); g.rotation.y = -.3;   // a shell fan: plate + ridges lying on it + a pale rim
        const R = dign ? .3 : .24, fanM = C('#5a4a6c', '#1c1426', '#3e3250', .9);
        const fan = k.M2(new THREE.CylinderGeometry(R, R, .03, 40, 1, false, -Math.PI * .46, Math.PI * .92).rotateZ(Math.PI / 2), fanM, .8); g.add(fan);
        const rim = k.M2(new THREE.TorusGeometry(R, .016, 8, 40, Math.PI * .92).rotateZ(Math.PI * .04).rotateX(Math.PI / 2).rotateZ(Math.PI / 2), C('#b8a8c8', '#5a4a6a'), .4); g.add(rim);
        for (let i = 0; i < 7; i++) { const a = -Math.PI * .4 + i * Math.PI * .8 / 6; for (const sx of [-1, 1]) { const rb = k.cap(R * .8, .011, .007, C('#3a2e48', '#100a16'), .3); rb.geometry.translate(0, 0, R * .08); rb.position.x = sx * .017; rb.rotation.x = -a; g.add(rb); } } }
      else if (crest === 1) for (const sd of [-1, 1]) { const b = k.oval(.2, .022, .055, ridge, .7); b.position.set(-.2, sd * .11, .08); b.rotation.set(sd * .35, -.35, 0); o.head.add(b); }
      else for (let i = 0; i < 4; i++) { const rr = k.M2(new THREE.TorusGeometry(R_HEAD * (.95 - i * .1), .012, 6, 36, Math.PI).rotateX(Math.PI / 2), ridge, .4); rr.rotation.z = Math.PI / 2; rr.position.set(-.03 - i * .03, 0, 0); rr.scale.set(1, sc[1], sc[2]); rr.rotation.y = -.3 - i * .25; o.head.add(rr); }
      for (const sd of [-1, 1]) { const ear = k.oval(.03, .01, .05, C(skin[0], skin[1]), .5); ear.position.set(-.03, sd * .235, .0); ear.rotation.x = sd * .35; o.head.add(ear); }
      // robe: high standing collar, bell sleeves (dark cuffs), sash, the floor-length skirt
      o.collar = k.tube(.11, .1, .12, robe, .6); o.collar.position.set(.0, 0, .25); o.chest.add(o.collar);
      const placket = k.M2(new THREE.BoxGeometry(.008, .02, .52), cuffM, .2); placket.position.set(.137, 0, .02); o.chest.add(placket);
      o.sash = k.M2(new THREE.TorusGeometry(.19, .035, 8, 40), C('#1e1420', '#06040a', '#120c14', .6), .5); o.sash.scale.set(.76, 1.1, 1); o.sash.position.z = -.2; o.chest.add(o.sash);
      for (const sideK of ['L', 'R']) { o['bell' + sideK] = k.tube(.07, .115, .15, robe2, .6, 28, true); o['bell' + sideK].material.side = THREE.DoubleSide;
        o['bellIn' + sideK] = k.tube(.068, .11, .148, C(rc[1], '#000000'), 0, 28, true); o['bellIn' + sideK].material.side = THREE.BackSide; }
      o.robe = k.skirt(.22, .36, .66, C(rc[0], rc[1], rc[2], .5, robeT), 0, .7, .8);
      // the stole over the LEFT shoulder only, front and back, with the jade clasp (dignitary only)
      if (dign) {
        const stoleM = new THREE.MeshBasicMaterial({ map: borderT }), stoleC = C('#e4dccb', '#8a8070', '#b8ae9a', .5, borderT);
        o.stoleF = k.plate([[-.055, 0], [.055, 0], [.06, -.7], [-.06, -.7]], .01, stoleC, .45); scene.add(o.stoleF);
        o.stoleB = k.plate([[-.055, 0], [.055, 0], [.06, -.62], [-.06, -.62]], .01, stoleC, .45); scene.add(o.stoleB);
const over = k.boxR(.28, .115, .022, .008, stoleC, .4); over.position.set(-.005, .13, .3); o.chest.add(over);   // the stole lies flat across the left shoulder
        o.jade = k.M2(new THREE.CylinderGeometry(.036, .036, .014, 24).rotateZ(Math.PI / 2), C('#3aa088', '#0c3a2e', '#24705e', 1.3), .4); o.jade.position.set(.14, .135, .25); o.chest.add(o.jade);
        const hole = k.M2(new THREE.TorusGeometry(.012, .004, 6, 16).rotateY(Math.PI / 2), C('#a8e0cc', '#3a6a5a'), 0); hole.position.set(.15, .135, .25); o.chest.add(hole);
      }
    },
    pose(o, J, t) {
      place(o.robe, J.hip.clone().add(ap(J.Mp, 0, 0, .08)), J.Mp);
      for (const s of ['L', 'R']) { const d = J['wr' + s].clone().sub(J['el' + s]).normalize();
        o['bell' + s].position.copy(J['wr' + s]).addScaledVector(d, -.13); o['bell' + s].quaternion.setFromUnitVectors(ZUP, d.clone().add(V3(0, 0, -.25)).normalize());
        o['bellIn' + s].position.copy(o['bell' + s].position); o['bellIn' + s].quaternion.copy(o['bell' + s].quaternion); }
      if (o.stoleF) { place(o.stoleF, J.neck.clone().add(ap(J.Mc, .135, .13, -.02)), mul(J.Mc, Rx(.04)));
        place(o.stoleB, J.neck.clone().add(ap(J.Mc, -.14, .13, -.02)), mul(J.Mc, Rz(Math.PI), Rx(-.04))); }
    },
  };
  const ch = EK.person(who, D); ch.seed = v;
  return ch;
}
