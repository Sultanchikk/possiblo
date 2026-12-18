// characters/officer.js: the arrest-squad officer who shouts (tartarus c02 s037-s040). Original build on the 417 rig (earthkit417).
// Design sheet
// - Role: brash, loud, sure of himself; the face we see in the raid (the other five are `swat`, visors down).
// - Centre of gravity: low, wide stance, rifle shouldered, chin forward.
// - Proportions: 1.04 x Kirito; broad plate carrier, thick neck, square head in an open-face helmet.
// - Silhouette: a wide black block with a helmet dome, NVG mount and a rifle line with a red laser.
// - Expression range: narrowed eyes, heavy straight brows, a shouting mouth; a scar through the right brow.
// - Garment construction: black tactical shirt, plate carrier with three magazine pouches and a radio, shoulder straps with
//   velcro, the SILVER HELIX PATCH on the left sleeve (anchor 3), knee pads, black gloves, cargo trousers, laced boots.
// - Signature gesture: two-finger "eyes on me" point, then back to the grip.
// - Walk rhythm: heel-toe tactical glide, rifle level, knees soft.
function officer417(who = 'O', variant = 0) {
  const C = EK.C, r = rng(31 + variant * 7);
  const blackT = EK.cloth('tac', '#ffffff', { weave: 1, rep: [3, 3], speck: 1500, wear: 1 });
  const tac = C('#3a3e48', '#121419', '#262a32', .55, blackT), vest = C('#2c3038', '#0c0e12', '#1c1f26', .6, EK.cloth('vest', '#ffffff', { weave: 1, rep: [4, 4], wear: 1 }));
  const helm = C('#30343c', '#0e1014', '#20232a', .9), glove = C('#1c1d22', '#08080a', null, .6), boot = C('#1a1a1e', '#060608', null, .7), metal = C('#5a5e66', '#1a1c20', null, 1.1);
  const D = {
    s: 1.04, skin: ['#1d1a1e', '#0a090c'], head: { sc: [1.02, 1.0, .98] }, neck: [.11, .055],
    chest: [.3, .43, .6, .09, .2], top: tac, sleeveR: .095, pants: tac, pantR: [.1, .085, .078, .066], hands: glove,
    shoeMat: boot, shoe: [.12, .055, .06], lace: C('#3a3a40', '#101014'),
    face: {
      mats: EK.faceMats('#f2ede4', '#f2ede4', '#140f16', '#ffffff', '#9a6060'),
      eyeR: .024, eyeH: .6, eyeX: .066, eyeY: -.004, pupil: .62, lid: .18, browW: .044, browY: -.01, browT: .02, mouthY: -.1, mouthW: 1.3, line: .016,
      extra(F, S, LW) { F.stroke([[-.085, .085], [-.06, .05]], LW * .5, LW * .4, 0, .0046); },   // the scar through the brow
    },
    build(o, k) {
      // open-face helmet with a rim, rails and an NVG mount
      o.helm = k.shell(R_HEAD * 1.1, helm, 0, Math.PI * 2, 0, 1.15); o.head.add(o.helm); o.helm.rotation.y = -.18;
      const rim = k.M2(new THREE.TorusGeometry(R_HEAD * 1.1 * Math.sin(1.15), .011, 8, 48), helm, .5); rim.position.set(0, 0, R_HEAD * 1.1 * Math.cos(1.15)); o.helm.add(rim);
      for (const sd of [-1, 1]) { const rail = k.M2(new THREE.BoxGeometry(.12, .012, .03), metal, .4); rail.position.set(-.02, sd * .225, .07); o.head.add(rail); }
      const nvg = k.M2(new THREE.BoxGeometry(.03, .06, .045), metal, .5); nvg.position.set(.22, 0, .13); nvg.rotation.y = -.5; o.head.add(nvg);
      const strap = k.M2(new THREE.TorusGeometry(.19, .006, 6, 30, Math.PI), C('#202228', '#08080a'), .3); strap.rotation.set(Math.PI / 2, 0, Math.PI / 2); strap.position.set(-.02, 0, -.02); o.head.add(strap);
      // plate carrier, pouches, radio, shoulder straps
      const pc = k.boxR(.07, .36, .42, .02, vest, .8); pc.position.set(.13, 0, .0); o.chest.add(pc);
      const bk = k.boxR(.05, .36, .4, .02, vest, .8); bk.position.set(-.14, 0, .01); o.chest.add(bk);
      for (let i = 0; i < 3; i++) { const pch = k.boxR(.05, .085, .11, .01, vest, .6); pch.position.set(.18, (i - 1) * .1, -.12); o.chest.add(pch);
        const flap = k.M2(new THREE.BoxGeometry(.052, .087, .018), tac, .3); flap.position.set(.18, (i - 1) * .1, -.065); o.chest.add(flap); }
      const radio = k.boxR(.04, .05, .12, .01, C('#24262c', '#08080a'), .6); radio.position.set(.15, .14, .12); o.chest.add(radio);
      const ant = k.cap(.12, .005, .004, C('#111', '#000'), .3); ant.position.set(.15, .155, .17); o.chest.add(ant);
      for (const sd of [-1, 1]) { const st = k.boxR(.2, .05, .02, .008, vest, .5); st.position.set(0, sd * .14, .29); o.chest.add(st); }
      const nameT = texCanvas(200, 50, (c, w, h) => { c.fillStyle = '#2a2d34'; c.fillRect(0, 0, w, h); c.fillStyle = '#c8ccd4'; c.font = 'bold 34px sans-serif'; c.textAlign = 'center'; c.fillText('POLICE', w / 2, 38); });
      k.decal(nameT, .17, .043, o.chest, [.168, 0, .14]);
      // the silver Helix patch on the left sleeve (anchor 3): a round silver badge
      const patchT = texCanvas(128, 128, (c, w, h) => { c.fillStyle = '#1a1c22'; c.beginPath(); c.arc(64, 64, 62, 0, 7); c.fill(); c.strokeStyle = '#c8ced8'; c.lineWidth = 6; c.stroke(); helixLogo417(c, 64, 64, 34, '#e0e6ef'); });
      o.patch = new THREE.Mesh(new THREE.CircleGeometry(.04, 32), new THREE.MeshBasicMaterial({ map: patchT })); scene.add(o.patch);
      for (const s of ['L', 'R']) { o['knee' + s] = k.boxR(.08, .1, .12, .03, vest, .6); o['pouchL' + s] = null; }
      // rifle: receiver, barrel, stock, magazine, laser box with its beam (the scene shows o.beam)
      o.rifle = new THREE.Group(); scene.add(o.rifle);
      const gun = C('#26282e', '#08090b', '#16171b', 1.1);
      const rec = k.boxR(.26, .045, .07, .008, gun, .6); rec.position.set(.0, 0, 0); o.rifle.add(rec);
      const bar = k.cap(.32, .011, .011, gun, .5); bar.rotation.y = Math.PI / 2; bar.position.set(.12, 0, .012); o.rifle.add(bar);
      const hg = k.boxR(.2, .05, .055, .01, gun, .5); hg.position.set(.2, 0, .005); o.rifle.add(hg);
      const stock = k.boxR(.18, .04, .08, .01, gun, .5); stock.position.set(-.21, 0, -.02); o.rifle.add(stock);
      const mag = k.boxR(.05, .03, .14, .006, gun, .5); mag.position.set(.05, 0, -.08); mag.rotation.y = .2; o.rifle.add(mag);
      const grip = k.boxR(.035, .03, .1, .006, gun, .5); grip.position.set(-.06, 0, -.06); grip.rotation.y = -.3; o.rifle.add(grip);
      const sight = k.boxR(.06, .03, .04, .006, gun, .5); sight.position.set(.02, 0, .055); o.rifle.add(sight);
      const las = k.boxR(.05, .025, .025, .005, gun, .4); las.position.set(.25, -.035, .0); o.rifle.add(las);
      const torch = k.cap(.07, .016, .016, gun, .4); torch.rotation.y = Math.PI / 2; torch.position.set(.22, .035, .0); o.rifle.add(torch);
      o.lens = new THREE.Mesh(new THREE.CircleGeometry(.015, 16), new THREE.MeshBasicMaterial({ color: 0xffffff })); o.lens.rotation.y = Math.PI / 2; o.lens.position.set(.291, .035, 0); o.lens.layers.enable(2); o.rifle.add(o.lens);
      o.beam = new THREE.Mesh(new THREE.CylinderGeometry(.0025, .0025, 1, 6).rotateZ(Math.PI / 2).translate(.5, 0, 0), new THREE.MeshBasicMaterial({ color: 0xff2a2a, transparent: true, opacity: .8, depthWrite: false })); o.beam.layers.enable(2); o.beam.position.set(.276, -.035, 0); o.rifle.add(o.beam);
    },
    pose(o, J, t, k, ch) {
      const d = J.elL.clone().sub(J.shL).normalize(); o.patch.position.copy(J.shL.clone().addScaledVector(d, .09)).add(ap(J.Mc, 0, .093, 0));
      o.patch.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(ap(J.Mc, -1, 0, 0), d.clone().negate(), ap(J.Mc, 0, 1, 0)));
      for (const s of ['L', 'R']) { const kd = J['an' + s].clone().sub(J['kn' + s]).normalize(); o['knee' + s].position.copy(J['kn' + s]).add(J.fdir.clone().multiplyScalar(.06)); o['knee' + s].quaternion.setFromUnitVectors(ZUP, kd); }
      if (ch.rifleOn === false) { o.rifle.visible = false; return; } o.rifle.visible = true;
      // the grip in the right hand, the handguard toward the left hand
      const g = o.glR.position, f = o.glL.position, dir = f.clone().sub(g); if (dir.lengthSq() < 1e-4) dir.set(1, 0, 0); dir.normalize();
      const up = V3(0, 0, 1).addScaledVector(dir, -dir.z).normalize(), side = up.clone().cross(dir).normalize().negate();
      o.rifle.position.copy(g).addScaledVector(dir, .06).addScaledVector(up, .06); o.rifle.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(dir, side, up));
      o.beam.scale.x = ch.beamLen ? ch.beamLen(t) : 4; o.beam.visible = !!ch.laser;
    },
  };
  return EK.person(who, D);
}
