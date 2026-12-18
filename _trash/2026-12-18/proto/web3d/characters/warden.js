// warden: the station's mechanical armour (BIBLE §5), twice Kirito's height. Design sheet:
// role: the boss of Part 1 and 9; a small scared alien pilots it from inside (c09_s029), so the armour is a cockpit with limbs.
// centre of gravity: high and forward in the chest block; it plants its feet wide and moves from the hips like a forklift.
// proportions (Kirito units, root scale 2): a deep wedge chest, shoulders as two engine blocks, a small sunk helmet, long gorilla forearms with
//   hydraulic fists, short thick legs on wide splayed feet. silhouette at thumbnail: a black anvil with one red slit.
// expression: one red visor slit that pulses with each syllable; tilt of the helmet; steam from the joints when it strains.
// construction: gunmetal plates with weld seams and hazard chevrons, exposed pistons (chrome rod in a dark sleeve) on biceps, forearms and calves,
//   the Helix stamp (invented: a double helix around a planet ring) on the left shoulder, rivets, red status lights.
// material: heavy painted steel with chipped edges to bright metal, rubber hoses, chrome; signature gesture: knuckles grind together before a strike;
// walk rhythm: slow, two beats per step (foot lands, then weight lands), each step 0.9 s, the hips drop on the weight beat.
// Contract: warden417(id, { home, keys }) -> tkActor (scale 2); per frame a.slit = 0..1 (visor brightness), a.steam = 0..1.

function helixLogo(c, cx, cy, R, col = '#e9ecef') {   // the invented Helix stamp: two strands twisting around a planet ring
  c.save(); c.strokeStyle = col; c.lineWidth = R * .12; c.lineCap = 'round';
  c.beginPath(); c.ellipse(cx, cy, R * 1.05, R * .34, -.35, 0, Math.PI * 2); c.stroke();
  for (const ph of [0, Math.PI]) { c.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40, y = cy - R + 2 * R * u, x = cx + Math.sin(u * Math.PI * 2 + ph) * R * .45; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
  c.lineWidth = R * .07; for (let i = 1; i < 8; i++) { const u = i / 8, y = cy - R + 2 * R * u, x1 = cx + Math.sin(u * Math.PI * 2) * R * .45, x2 = cx + Math.sin(u * Math.PI * 2 + Math.PI) * R * .45; c.beginPath(); c.moveTo(x1, y); c.lineTo(x2, y); c.stroke(); }
  c.restore();
}
function warden417(id = 'W', opt = {}) {
  const a = tkActor((o, mk) => {
    const T = tkPlate('#4a5059', 77, { chips: 120, rivets: [[.08, .08], [.92, .08], [.08, .92], [.92, .92], [.5, .08]] });
    const steel = cel417('#5f6670', '#1c1f24', '#3a3f47', .9, T), dark = cel417('#33373e', '#0b0c0f', '#1d2025', .7, T);
    const chrome = cel417('#dfe4ea', '#4a5260', '#9aa3ae', 1), hose = cel417('#1d1e22', '#050506', null, .6);
    const hazard = texCanvas(256, 64, (c, w, h) => { c.fillStyle = '#d9a31c'; c.fillRect(0, 0, w, h); c.fillStyle = '#16171a'; for (let x = -h; x < w; x += 40) { c.beginPath(); c.moveTo(x, h); c.lineTo(x + 20, h); c.lineTo(x + 20 + h, 0); c.lineTo(x + h, 0); c.fill(); }
      const r = rng(3); for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(60,60,60,${r() * .6})`; c.fillRect(r() * w, r() * h, 2 + r() * 6, 1 + r() * 3); } });
    // helmet sunk between the shoulders: a rounded bucket with the visor slit
    o.head = mk.rbox(.36, .34, .3, .09, steel, 1.2); o.head.scale.set(1, 1, 1);
    o.slit = new THREE.Mesh(new THREE.BoxGeometry(.02, .26, .028), new THREE.MeshBasicMaterial({ color: hex('#ff2a2a'), toneMapped: false })); o.slit.position.set(.182, 0, .01); o.slit.layers.enable(2); o.head.add(o.slit);
    o.brow = mk.rbox(.1, .36, .06, .02, dark, .8); o.head.add(o.brow); o.brow.position.set(.15, 0, .07); o.brow.rotation.y = .3;
    o.jaw = mk.rbox(.18, .28, .08, .03, dark, .8); o.head.add(o.jaw); o.jaw.position.set(.1, 0, -.11);
    for (const sd of [-1, 1]) { const g2 = mk.rbox(.05, .02, .14, .008, dark, .5); o.head.add(g2); g2.position.set(.12, sd * .155, -.03); }
    o.slitLight = new THREE.PointLight(hex('#ff3030'), 0, 3.5, 2); o.head.add(o.slitLight); o.slitLight.position.set(.3, 0, 0);
    // chest: a deep wedge, chevron belly plate, reactor grille, red status lights
    o.chest = mk.rbox(.52, .64, .62, .09, steel, 1.2, (x, y, z) => { const u = (z + .31) / .62; return [x * (.8 + .35 * u) + (u > .5 ? .05 * (u - .5) : 0), y * (.72 + .38 * u), z]; });
    o.belly = mk.rbox(.06, .36, .2, .02, cel417('#ffffff', '#6b5a20', null, .2, hazard), .6); o.chest.add(o.belly); o.belly.position.set(.21, 0, -.2);
    o.grille = mk.rbox(.05, .22, .16, .02, dark, .6); o.chest.add(o.grille); o.grille.position.set(.27, 0, .08);
    for (let i = 0; i < 5; i++) { const s2 = mk.rbox(.012, .2, .012, .004, chrome, 0); o.grille.add(s2); s2.position.set(.028, 0, -.06 + i * .03); }
    o.status = [-.2, -.24].map(y => { const l = new THREE.Mesh(new THREE.SphereGeometry(.014, 10, 8), flatM('#ff3b30', 2)); l.layers.enable(2); o.chest.add(l); l.position.set(.25, y, .2); return l; });
    o.backpack = mk.rbox(.22, .5, .46, .06, dark, 1); o.chest.add(o.backpack); o.backpack.position.set(-.32, 0, .06);
    for (const sd of [-1, 1]) { const ex = mk.tube(.04, .05, .14, chrome, .5); o.backpack.add(ex); ex.position.set(-.04, sd * .16, .2); }
    o.pelvis = mk.rbox(.36, .46, .2, .06, dark, 1);
    o.hipPlate = mk.rbox(.06, .42, .2, .03, steel, .8);
    o.mounts = [];
    for (const s of ['L', 'R']) {
      o['pa' + s] = mk.rbox(.34, .26, .26, .08, steel, 1.1, (x, y, z) => [x, y, z > 0 ? z * 1.1 : z * .7]);   // shoulder engine block
      o['pav' + s] = mk.rbox(.18, .2, .04, .01, dark, .6); o['pa' + s].add(o['pav' + s]); o['pav' + s].position.set(0, 0, .14);
      o['ua' + s] = mk.cap(.27, .085, .075, dark); o['bi' + s] = mk.rbox(.16, .16, .2, .04, steel, .9);
      o['fa' + s] = mk.cap(.24, .1, .12, steel); o['gaunt' + s] = mk.rbox(.24, .2, .22, .05, steel, 1);
      o['fist' + s] = mk.rbox(.18, .19, .17, .05, dark, 1); o['knk' + s] = mk.rbox(.05, .2, .06, .02, chrome, .6); o['fist' + s].add(o['knk' + s]); o['knk' + s].position.set(.1, 0, .03);
      o['thumb' + s] = mk.rbox(.08, .06, .06, .02, dark, .7); o['fist' + s].add(o['thumb' + s]); o['thumb' + s].position.set(.04, s === 'L' ? .1 : -.1, -.04);
      o['tg' + s] = mk.cap(.4, .12, .1, dark); o['tgp' + s] = mk.rbox(.2, .2, .26, .05, steel, .9);
      o['kn' + s] = mk.oval(.11, .11, .1, steel, .9); o['sh' + s] = mk.cap(.36, .1, .12, steel);
      o['ft' + s] = mk.rbox(.36, .22, .12, .04, dark, 1); o['toe' + s] = mk.rbox(.1, .24, .07, .03, steel, .7); o['ft' + s].add(o['toe' + s]); o['toe' + s].position.set(.16, 0, -.02);
      // pistons: [from part, to part], a dark sleeve and a chrome rod that slides
      for (const k of ['arm', 'fore', 'calf']) { o['pS' + k + s] = mk.tube(.03, .03, 1, hose, .5); o['pR' + k + s] = mk.tube(.017, .017, 1, chrome, .4); }
    }
    { const c = texCanvas(256, 256, (cc, w, h) => { cc.clearRect(0, 0, w, h); helixLogo(cc, w / 2, h / 2, 80); }); tkDecal(o.paL, c, .2, .2, [.0, .0, .142], [0, 0, Math.PI / 2]); }
    tkDecal(o.chest, tkStencil('W-01', { w: 256, h: 128, seed: 12 }), .16, .08, [.0, .0, .0], [Math.PI / 2, 0, -Math.PI / 2]).position.set(-.2, .2, .22);
    const piston = (s, k, A, B) => { const L = A.distanceTo(B), sl = o['pS' + k + s], rd = o['pR' + k + s]; segPlace(sl, A, B); sl.scale.set(1, 1, L * .55); segPlace(rd, B, A); rd.scale.set(1, 1, L * .6); };
    return (J, t) => {
      place(o.head, J.hc.clone().add(ap(J.Mc, .06, 0, -.09)), J.Mh);
      const slit = a.slit ?? 1; o.slit.material.color.setRGB(1, .16, .16).multiplyScalar(.25 + 1.2 * slit); o.slitLight.intensity = 2.4 * slit;
      place(o.chest, J.hip.clone().add(ap(J.Mc, 0, 0, .25)), J.Mc); place(o.pelvis, J.hip.clone().add(ap(J.Mp, 0, 0, -.02)), J.Mp);
      place(o.hipPlate, J.hip.clone().add(ap(J.Mp, .2, 0, -.06)), mul(J.Mp, Ry(-.15)));
      for (const st of o.status) st.material.color.setRGB(1, .23, .19).multiplyScalar(1 + Math.max(0, Math.sin(t * 6)));
      for (const [s, sd] of [['L', 1], ['R', -1]]) {
        const sh = J['sh' + s].clone().add(ap(J.Mc, 0, sd * .1, .02)), el = J['el' + s], wr = J['wr' + s], d = d0(wr.clone().sub(el));
        place(o['pa' + s], sh.clone().add(ap(J.Mc, -.02, sd * .04, .06)), mul(J.Mc, Rx(-sd * .2)));
        segPlace(o['ua' + s], sh, el); o['bi' + s].position.copy(sh.clone().lerp(el, .5)); o['bi' + s].quaternion.setFromUnitVectors(ZUP, d0(el.clone().sub(sh)));
        segPlace(o['fa' + s], el, wr); o['gaunt' + s].position.copy(el.clone().lerp(wr, .62)); o['gaunt' + s].quaternion.setFromUnitVectors(ZUP, d);
        const Z = ap(J.Mc, 0, 0, 1); Z.addScaledVector(d, -Z.dot(d)); d0(Z); const Yb = Z.clone().cross(d);
        place(o['fist' + s], wr.clone().addScaledVector(d, .1), new THREE.Matrix4().makeBasis(d, Yb, Z));
        piston(s, 'arm', sh.clone().add(ap(J.Mc, .08, 0, -.05)), el.clone().addScaledVector(d, .06).add(ap(J.Mc, .07, 0, 0)));
        piston(s, 'fore', el.clone().add(ap(J.Mc, -.06, 0, .04)), wr.clone().add(ap(J.Mc, -.07, 0, .02)));
        segPlace(o['tg' + s], J['hj' + s], J['kn' + s]); o['tgp' + s].position.copy(J['hj' + s].clone().lerp(J['kn' + s], .45).add(ap(J.Mp, .06, sd * .03, 0))); o['tgp' + s].quaternion.setFromUnitVectors(ZUP, d0(J['kn' + s].clone().sub(J['hj' + s])));
        o['kn' + s].position.copy(J['kn' + s].clone().add(ap(J.Mp, .05, 0, 0))); segPlace(o['sh' + s], J['kn' + s], J['an' + s]);
        piston(s, 'calf', J['kn' + s].clone().add(ap(J.Mp, -.08, 0, -.05)), J['an' + s].clone().add(ap(J.Mp, -.1, 0, .06)));
        const air = J.p.air; let fd = J.fdir.clone(); fd.z *= air; fd.normalize(); let upf = V3(0, 0, 1).lerp(ap(J.Mp, 1, 0, 0), air); const sidef = upf.clone().cross(fd).normalize(); upf = fd.clone().cross(sidef).normalize();
        place(o['ft' + s], J['an' + s].clone().addScaledVector(fd, .06).addScaledVector(upf, -.04), new THREE.Matrix4().makeBasis(fd, sidef, upf));
      }
      return J;
    };
  }, { id, home: opt.home, keys: opt.keys, scale: opt.scale ?? 2.0, inkScale: 1.4 });
  a.slit = 1;
  return a;
}
