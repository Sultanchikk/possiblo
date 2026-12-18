// characters/jogger.js: the runner on the park path (tartarus c11 s019: "A jogger passes"). Original build on the 417 rig (earthkit417).
// Design sheet
// - Role: the city that kept living while he was gone: a man on his morning run who passes the couple without a glance.
// - Centre of gravity: high and forward over the balls of the feet; chest proud, chin level; the run leans from the ankles, not the waist.
// - Proportions: 1.03 x Kirito; long thin legs (thin tights), a narrow chest, a TALL EGG head (taller than wide, flat at the sides),
//   long neck; small fists.
// - Silhouette at thumbnail size: a tall egg with a band across the forehead, a boxy short gilet over thin black legs, shorts flaring
//   over the tights; reads apart from every coat-wearer in the park by the thin legs and bare narrow lines.
// - Expression range: level, narrow eyes (lid .25), a small open "o" while breathing on the run, a short nod-smile (smile) when someone
//   is in his way, puffed-cheek blow (o) after a sprint.
// - Garment construction: a fitted deep-navy long-sleeve base layer with thumb-hole cuffs; over it a sleeveless CORAL running gilet
//   (the one accent: also the shoe soles) with a centre zip, a zipped chest pocket on his LEFT, a reflective strip across the back;
//   charcoal running shorts with a split hem over black calf tights; grey-white running shoes with coral soles; a grey sweatband.
// - Asymmetric detail: a phone armband on the LEFT upper arm; a black sports watch on the RIGHT wrist; white wireless earbuds in both ears.
// - Material response: the base layer smooth with a faint knit; the gilet's ripstop has a fine grid; the reflective strip is flat white.
// - Signature gesture: two fingers to the RIGHT earbud (skips a track) mid-stride; a glance at the watch (pose JOGGER_POSES.watch).
// - Walk/run rhythm: high cadence (about 3 steps/s), short flight, forearms swing at 90 degrees, fists loose; walking he bounces on
//   the toes and shakes out his hands.
// Contract: jogger417(who = 'JG') -> EK person { who, o, root, s, poseVisual(J, t) }; ch.faceAt = t => FaceActing417 sample.
//   joggerRunKeys(K, t0, x0, n, opt) appends a run cycle to KEYS[who] (rig units; opt: { L stride, T step time, dir +1|-1, y lane, base })
//   and returns the end time. Poses: JOGGER_POSES.watch (glance at the right wrist), .bud (two fingers to the right earbud).
const JOGGER_POSES = {
  watch: { hp: .28, lean: .06, RH: [.32, .02, 1.18], cR: .55, prR: 1.3, LH: [.2, .22, .95], cL: .6, hyw: -.25 },
  bud: { RH: [.0, -.12, 1.52], cR: .3, ixR: 1, poleR: [-.4, -1, .2], hyw: .1, hr: -.08, LH: [.12, .22, .95], cL: .6 },
};
function joggerRunKeys(K, t0, x0, n, opt = {}) {
  const L = opt.L ?? .62, T = opt.T ?? .3, dir = opt.dir ?? 1, y0 = opt.y ?? 0, yaw = dir > 0 ? 0 : Math.PI, base = opt.base || {};
  const side = s => y0 + dir * s * .09;                                            // L foot on the body's left of the line of travel
  const pos = i => x0 + dir * i * L, ft = i => (i % 2 === 0 ? 'L' : 'R');
  for (let i = 0; i < n; i++) {
    const front = ft(i), back = ft(i + 1), sF = front === 'L' ? 1 : -1, fwdArm = front === 'L' ? 'R' : 'L';
    const arms = s => ({ [s + 'H']: [s === fwdArm ? .26 : -.1, (s === 'L' ? 1 : -1) * .2, s === fwdArm ? 1.08 : .95], ['c' + s]: .6 });
    // contact: front foot lands, the back foot is still behind; hips low
    const contact = P(Object.assign({ yaw, hy: dir * y0, hz: .8, lean: .16, hp: -.04, twist: -sF * .16, roll: sF * .02, idle: 0, stepH: 0, calm: 1,
      [front + 'F']: [pos(i), side(sF)], [back + 'F']: [pos(i - 1), side(-sF)], poleL: [-.25, .4, -1], poleR: [-.25, -.4, -1] }, arms('L'), arms('R'), base));
    contact.hx = dir * (pos(i) - dir * L * .3);   // hx/hy are in the body's facing frame (yaw), the feet in the home frame
    // passing / flight: the back foot swings through high under the hips; the whole body is at its highest
    const pass = P(Object.assign({}, contact, { hz: .92, twist: 0, roll: 0, [back + 'F']: [pos(i) + dir * L * .02, side(-sF)], [back + 'Fz']: .26, [front + 'Fz']: .02 }, arms('L'), arms('R'),
      { LH: [.08, .2, 1.0], RH: [.08, -.2, 1.0] }, base));
    pass.hx = dir * (pos(i) + dir * L * .25);
    K.push([t0 + i * T, contact, 'out'], [t0 + i * T + T * .5, pass, 'io']);
  }
  return t0 + n * T;
}
function jogger417(who = 'JG') {
  const C = EK.C, cloth = EK.cloth;
  const base = C('#26304e', '#0c1020', '#1a2238', .55, cloth('jbase', '#ffffff', { weave: 1, rep: [5, 5], speck: 400, seed: 1901 }));
  const coral = C('#f0644a', '#7a1e10', '#c04430', .7, cloth('ripstop', '#ffffff', { check: '#000', rep: [6, 6], speck: 300, seed: 1902 }));
  const tights = C('#1a1a20', '#060608', '#121216', .8), shorts = C('#45484f', '#16181c', '#30333a', .5, cloth('jshorts', '#ffffff', { weave: 1, rep: [3, 3], seed: 1903 }));
  const white = C('#f2f2f0', '#9a9ca4', null, .5), black = C('#18181c', '#050506', null, .6);
  const D = {
    s: 1.03, skin: ['#1c181c', '#08070a'], head: { sc: [.93, .9, 1.12] }, neck: [.15, .04],
    chest: [.22, .35, .54, .08, .34], top: base, sleeveR: .07, pants: tights, pantR: [.072, .058, .05, .042],
    shoeMat: C('#d8dade', '#7a7e88', '#a8acb4', .6), soleMat: flatM('#e0583e'), shoe: [.118, .046, .048], lace: C('#26304e', '#0c1020'),
    cuffMat: C('#1a2238', '#080a14'),
    face: {
      mats: EK.faceMats('#efeae0', '#efeae0', '#14101a', '#ffffff', '#a07070'),
      eyeR: .022, eyeH: .7, eyeX: .056, eyeY: .02, pupil: .62, lid: .22, lidLine: 1, browW: .036, browY: .01, browT: .011, browDrop: -.004,
      mouthY: -.105, mouthW: .95, line: .013, nose: [[.006, -.034], [.012, -.054], [.002, -.06]],
    },
    build(o, k) {
      // close-cropped hair with a hard part on his left; the sweatband over it
      const hairM = C('#141014', '#040304', '#0c090c', .6);
      o.hair = k.shell(R_HEAD * 1.018, hairM, 0, Math.PI * 2, 0, .95); o.hair.scale.set(.93, .9, 1.12); o.hair.rotation.y = -.35; o.head.add(o.hair);
      o.band = k.M2(new THREE.TorusGeometry(R_HEAD * .9, .016, 8, 44), C('#8a8e96', '#3a3c42', null, .4, cloth('terry', '#ffffff', { speck: 2500, rep: [8, 1], seed: 1904 })), .5);
      o.band.scale.set(.94, .92, 1.5); o.band.position.set(.006, 0, .065); o.band.rotation.y = .12; o.head.add(o.band);
      for (const sd of [-1, 1]) { const ear = k.oval(.022, .012, .034, k.skin, .6); ear.position.set(-.012, sd * .19, -.02); o.head.add(ear);
        const bud = k.oval(.014, .012, .016, white, .5); bud.position.set(-.0, sd * .2, -.03); o.head.add(bud);
        const stem = k.cap(.025, .005, .004, white, .3); stem.position.set(.004, sd * .2, -.05); stem.rotation.x = sd * .2; o.head.add(stem); }
      // the coral gilet over the base layer: a second, boxier shell, open at the arms, zip, LEFT chest pocket, reflective back strip
      o.gilet = k.torso(.245, .375, .46, .09, coral, .12); o.gilet.position.z = .015; o.chest.add(o.gilet);
      const zip = k.M2(new THREE.BoxGeometry(.008, .012, .44), C('#2a2a2e', '#0a0a0c'), .3); zip.position.set(.124, 0, .02); o.chest.add(zip);
      const pull = k.boxR(.006, .014, .03, .003, C('#d8dade', '#7a7e88'), .3); pull.position.set(.13, 0, .2); o.chest.add(pull);
      const pk = k.plate([[-.045, 0], [.045, 0], [.045, -.06], [-.045, -.06]], .006, C('#d85238', '#6a1a0c'), .4); pk.position.set(.122, .08, .16); o.chest.add(pk);
      const pz = k.M2(new THREE.BoxGeometry(.004, .07, .005), C('#2a2a2e', '#0a0a0c'), .2); pz.position.set(.13, .08, .155); o.chest.add(pz);
      const refl = k.M2(new THREE.BoxGeometry(.006, .3, .03), flatM('#f4f4f0'), .2); refl.position.set(-.126, 0, .08); o.chest.add(refl);
      o.collar = k.tube(.07, .072, .05, coral, .5); o.collar.position.z = .24; o.chest.add(o.collar);
      // shorts: a waistband shell + one short leg per thigh with a split hem
      o.shortsTop = k.skirt(.17, .185, .1, shorts, .35, .6, .78);
      for (const s of ['L', 'R']) { o['sht' + s] = k.tube(.085, .092, .15, shorts, .6, 24, true); o['sht' + s].material.side = THREE.DoubleSide; }
      // the LEFT armband with the phone; the RIGHT wrist watch
      o.arm = new THREE.Group(); scene.add(o.arm);
      const strap = k.tube(.08, .078, .06, black, .5); strap.position.z = -.03; o.arm.add(strap);
      const ph = k.boxR(.07, .018, .11, .006, C('#202228', '#08080a', null, .8), .4); ph.position.set(0, .083, 0); o.arm.add(ph);
      const scr = k.M2(new THREE.BoxGeometry(.055, .004, .09), flatM('#3a4a6a'), 0); scr.position.set(0, .093, 0); o.arm.add(scr);
      o.watch = new THREE.Group(); scene.add(o.watch);
      const wb = k.M2(new THREE.TorusGeometry(.06, .011, 8, 24), black, .4); o.watch.add(wb);
      const face = k.boxR(.036, .014, .036, .005, black, .4); face.position.set(0, .066, 0); o.watch.add(face);
      const lcd = k.M2(new THREE.BoxGeometry(.026, .004, .026), flatM('#7ab8a8'), 0); lcd.position.set(0, .074, 0); o.watch.add(lcd);
    },
    pose(o, J, t) {
      place(o.shortsTop, J.hip.clone().add(ap(J.Mp, 0, 0, .05)), J.Mp);
      for (const s of ['L', 'R']) { const d = J['kn' + s].clone().sub(J['hj' + s]).normalize(); o['sht' + s].position.copy(J['hj' + s]).addScaledVector(d, -.04); o['sht' + s].quaternion.setFromUnitVectors(ZUP, d); }
      // a basis along the limb: local Z = limb direction, local Y = the given outward direction (the phone / the watch face sit on +Y)
      const basis = (obj, pos, z, yHint) => { const y = yHint.clone().addScaledVector(z, -yHint.dot(z)).normalize(), x = y.clone().cross(z); obj.position.copy(pos); obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); };
      basis(o.arm, J.shL.clone().lerp(J.elL, .45), J.elL.clone().sub(J.shL).normalize(), ap(J.Mc, 0, 1, 0));
      const dR = J.wrR.clone().sub(J.elR).normalize(); basis(o.watch, J.wrR.clone().addScaledVector(dR, -.045), dR, V3(0, 0, 1).applyQuaternion(o.glR.quaternion));
    },
  };
  return EK.person(who, D);
}
