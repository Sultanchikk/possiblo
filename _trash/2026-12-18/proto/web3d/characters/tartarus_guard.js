// tartarus_guard: the station's armoured guard (BIBLE §5). Design sheet:
// role: faceless enforcer in seeded squads; centre of gravity low and forward (armour weight), wide stance, lockstep march.
// proportions: 1.12 x Kirito, broad layered pauldrons, narrow waist under a plated belt, heavy boots; small round helmet with a dorsal ridge.
// silhouette at thumbnail: a shield-shaped wedge (wide shoulders, crest) with a stick baton; reads even as a black block.
// expression: no face; the visor carries it: white target brackets (scan wide, lock converge), a scan line; tilt and shoulders do the rest.
// garment: dark rubbered undersuit, gunmetal plates with chipped edges and red ID stripe, stencilled unit number on the left pauldron.
// material: matte steel, rubber, glassy visor; signature gesture: baton tapped twice into the off-hand palm; walk: lockstep, heels hard.
// Contract: tartarusGuard417(id, { home, keys, seed }) -> tkActor; per frame set a.visor = { lock: 0..1, aim: [u, v], scan: 0..1, on: 1 }.

function tartarusGuard417(id, opt = {}) {
  const seed = opt.seed ?? 1, r = rng(900 + seed * 31);
  const a = tkActor((o, mk) => {
    const plateT = tkPlate('#7b818b', 40 + seed, { chips: 70 });
    const plate = cel417('#9097a1', '#3b4049', '#646b75', .9, plateT), plateD = cel417('#5d636c', '#22262c', '#3c4148', .7, plateT);
    const under = cel417('#2b2e35', '#0d0e12', '#1a1c21', .8, tkFabric('#2b2e35', 60 + seed, { stains: 6, seams: [] }));
    const red = cel417('#c4373a', '#5a1214', '#8a2224', .6);
    // helmet + visor (the face)
    o.head = mk.oval(R_HEAD * 1.04, R_HEAD * .98, R_HEAD * 1.02, plate, 1, (x, y, z) => [x, y, z < -.12 ? z * .9 : z]);
    o.crest = mk.rbox(.26, .035, .06, .015, plateD, .7); o.head.add(o.crest); o.crest.position.set(-.02, 0, .2); o.crest.rotation.y = .12;
    o.chin = mk.rbox(.12, .2, .09, .03, plateD, .8); o.head.add(o.chin); o.chin.position.set(.11, 0, -.15); o.chin.rotation.y = -.35;
    const vc = document.createElement('canvas'); vc.width = 512; vc.height = 128; const vt = new THREE.CanvasTexture(vc); vt.colorSpace = THREE.SRGBColorSpace;
    o.visor = new THREE.Mesh(new THREE.SphereGeometry(R_HEAD * 1.075, 48, 16, Math.PI - 1.15, 2.3, Math.PI * .39, Math.PI * .22), new THREE.MeshBasicMaterial({ map: vt, toneMapped: false }));
    o.visor.rotation.set(Math.PI / 2, 0, 0); o.visor.rotation.order = 'XYZ'; o.visor.layers.enable(2); o.head.add(o.visor);
    o.visorRim = mk.torus(R_HEAD * 1.06, .012, plateD, .4, 2.4); o.head.add(o.visorRim); o.visorRim.rotation.set(0, 0, -1.2); o.visorRim.position.z = -.075;
    let last = '';
    o.paintVisor = (lock = 0, aim = [0, 0], scan = 0, on = 1, tint = '#ffffff') => {
      const key = [lock.toFixed(2), aim[0].toFixed(2), aim[1].toFixed(2), scan.toFixed(2), on, tint].join(); if (key === last) return; last = key;
      const c = vc.getContext('2d'), w = 512, h = 128; const gg = c.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, '#1b2430'); gg.addColorStop(.5, '#0a0e14'); gg.addColorStop(1, '#141b24');
      c.fillStyle = gg; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(160,200,255,.18)'; c.fillRect(0, 18, w, 6);   // glass highlight
      if (on) { const cx = w * .5 + aim[0] * 60, cy = h * .52 + aim[1] * 20, s = lerp(58, 16, lock), L = lerp(18, 12, lock);
        c.strokeStyle = tint; c.lineWidth = 6; c.shadowColor = tint; c.shadowBlur = 14;
        for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { c.beginPath(); c.moveTo(cx + sx * s, cy + sy * (s * .55 - L)); c.lineTo(cx + sx * s, cy + sy * s * .55); c.lineTo(cx + sx * (s - L), cy + sy * s * .55); c.stroke(); }
        if (lock > .9) { c.fillStyle = tint; c.beginPath(); c.arc(cx, cy, 5, 0, 7); c.fill(); }
        if (scan > 0) { c.globalAlpha = .55; c.fillRect(w * scan, 10, 4, h - 20); c.globalAlpha = 1; }
        c.shadowBlur = 0; }
      vt.needsUpdate = true;
    };
    o.paintVisor();
    o.neck = mk.cap(.1, .055, .055, under);
    // torso: chest plate over undersuit, layered pauldrons, plated belt with pouches
    o.chest = mk.rbox(.3, .4, .58, .07, under, 1, (x, y, z) => { const u = (z + .29) / .58; return [x, y * (.78 + .3 * u), z]; });
    o.cuirass = mk.rbox(.1, .36, .34, .04, plate, 1, (x, y, z) => [x + .03 * Math.cos(y * 6), y, z]); o.chest.add(o.cuirass); o.cuirass.position.set(.12, 0, .1);
    o.stripe = mk.rbox(.012, .36, .028, .006, red, 0); o.cuirass.add(o.stripe); o.stripe.position.set(.05, 0, .1);
    o.backplate = mk.rbox(.08, .36, .36, .04, plate, 1); o.chest.add(o.backplate); o.backplate.position.set(-.13, 0, .1);
    o.belt = mk.rbox(.32, .37, .08, .025, plateD, .9); o.chest.add(o.belt); o.belt.position.z = -.24;
    for (const y of [-.12, .12]) { const pch = mk.rbox(.06, .07, .07, .015, under, .6); o.belt.add(pch); pch.position.set(.17, y, -.01); }
    o.pelvis = mk.oval(.14, .17, .12, under);
    o.tasset = mk.rbox(.06, .3, .14, .02, plateD, .8);
    for (const s of ['L', 'R']) {
      o['pa' + s] = mk.oval(.095, .088, .07, plate, 1, (x, y, z) => [x, y, z < 0 ? z * .4 : z]);
      o['pa2' + s] = mk.oval(.085, .08, .05, plateD, .8, (x, y, z) => [x, y, z < 0 ? z * .4 : z]);
      o['ua' + s] = mk.cap(.29, .056, .05, under); o['fa' + s] = mk.cap(.26, .058, .05, plateD);
      o['elb' + s] = mk.oval(.05, .05, .045, plate, .7);
      buildHand(o, s, plateD, plateD, (l, a1, b1, m) => mk.cap(l, a1 * 1.15, b1 * 1.15, m), (a1, b1, c1, m, ol, sq, off) => mk.oval(a1 * 1.12, b1 * 1.15, c1 * 1.2, m, .78, sq, off)); o['gcf' + s].visible = false;
      o['tg' + s] = mk.cap(.4, .09, .078, under); o['th' + s + 'P'] = mk.rbox(.1, .12, .22, .03, plate, .8);
      o['kp' + s] = mk.oval(.06, .065, .07, plate, .8); o['sh' + s] = mk.cap(.36, .07, .07, plateD);
      o['ft' + s] = mk.rbox(.25, .12, .1, .035, cel417('#2a2d33', '#0b0c0f', '#1a1c20', .6), .9);
    }
    tkDecal(o.paL, tkStencil(`T-${10 + seed}`, { w: 256, h: 128, seed: seed + 2 }), .14, .07, [.0, .1, .03], [0, 0, Math.PI]);
    // baton: black grip, ribbed shaft, stun tip glow
    o.baton = new THREE.Group(); scene.add(o.baton);
    { const sh = mk.tube(.018, .016, .55, cel417('#26282e', '#08090b', null, .8)); o.baton.add(sh); sh.position.z = -.1;
      const tip = new THREE.Mesh(new THREE.SphereGeometry(.022, 12, 8), flatM('#cfe9ff', 2)); tip.position.z = .45; tip.layers.enable(2); o.baton.add(tip); o.batonTip = tip; }
    return (J, t) => {
      place(o.head, J.hc, J.Mh); segPlace(o.neck, J.neck.clone().sub(ap(J.Mc, 0, 0, .05)), J.hc.clone().sub(ap(J.Mh, 0, 0, R_HEAD * .8)));
      place(o.chest, J.hip.clone().add(ap(J.Mc, 0, 0, .21)), J.Mc); place(o.pelvis, J.hip, J.Mp); place(o.tasset, J.hip.clone().add(ap(J.Mp, .12, 0, -.06)), mul(J.Mp, Ry(-.25)));
      const v = a.visor || {}; o.paintVisor(v.lock || 0, v.aim || [0, 0], v.scan || 0, v.on ?? 1, v.tint || '#ffffff');
      for (const [s, sd] of [['L', 1], ['R', -1]]) {
        const sh = J['sh' + s], el = J['el' + s], wr = J['wr' + s], d = wr.clone().sub(el).normalize();
        const out = el.clone().sub(sh).normalize(); place(o['pa' + s], sh.clone().add(ap(J.Mc, 0, sd * .045, .01)), mul(J.Mc, Rx(-sd * .45)));
        place(o['pa2' + s], sh.clone().add(ap(J.Mc, 0, sd * .07, -.05)), mul(J.Mc, Rx(-sd * .7)));
        segPlace(o['ua' + s], sh, el); segPlace(o['fa' + s], el, wr); o['elb' + s].position.copy(el); poseHand(o, s, sd, J, d);
        segPlace(o['tg' + s], J['hj' + s], J['kn' + s]); segPlace(o['sh' + s], J['kn' + s], J['an' + s]);
        const dt = J['kn' + s].clone().sub(J['hj' + s]).normalize(); o['th' + s + 'P'].position.copy(J['hj' + s].clone().lerp(J['kn' + s], .5).add(ap(J.Mp, .07, 0, 0))); o['th' + s + 'P'].quaternion.setFromUnitVectors(ZUP, dt);
        o['kp' + s].position.copy(J['kn' + s].clone().add(ap(J.Mp, .06, 0, 0)));
        const air = J.p.air; let fd = J.fdir.clone(); fd.z *= air; fd.normalize(); let up = V3(0, 0, 1).lerp(ap(J.Mp, 1, 0, 0), air); const side = up.clone().cross(fd).normalize(); up = fd.clone().cross(side).normalize();
        place(o['ft' + s], J['an' + s].clone().addScaledVector(fd, .05).addScaledVector(up, -.03), new THREE.Matrix4().makeBasis(fd, side, up));
      }
      // baton in the right fist (thumb axis = baton), pitch from the forearm unless a.batonDir is given
      const fist = o.glR.position.clone(), X = d0(J.wrR.clone().sub(J.elR)), dir = a.batonDir ? a.batonDir.clone().normalize() : X.clone().lerp(ap(J.Mc, 0, 0, 1), .55).normalize();
      o.baton.position.copy(fist.addScaledVector(X, .01)); o.baton.quaternion.setFromUnitVectors(ZUP, dir); o.baton.visible = a.batonVisible ?? true;
      o.batonTip.material.color.setScalar(1).multiplyScalar(1.4 + .8 * Math.max(0, Math.sin(t * 40)) * (a.stun || 0));
      return J;
    };
  }, { id, home: opt.home, keys: opt.keys, scale: opt.scale ?? 1.12 });
  a.visor = { lock: 0, aim: [0, 0], scan: 0, on: 1 };
  return a;
}
