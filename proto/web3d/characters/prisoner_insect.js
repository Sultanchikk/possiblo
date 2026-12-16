// prisoner_insect: insect inmates (BIBLE §5: chitin, mandibles, buzzing wings). Design sheet:
// role: fast skittering runners; the "OWNED 2 PLANETS" mugshot (c01_s004). centre of gravity: high and forward, on narrow hips; quick small steps.
// proportions: 1.0-1.08 x Kirito but thin: a long tilted head, a narrow thorax and a pointed abdomen showing under the vest, thin limbs with spurs.
// silhouette: a forward-leaning hook with two antennae and wing blades on the back. colour accent: teal-green chitin with a bronze sheen.
// expression: huge glossy compound eyes (no brows) that narrow by a lid plate; mandibles open (o, shout) or clamp (grim); antennae lift (raised) or flatten (rage).
// garment: a grey prison vest over the thorax (inmate number), grey trousers; material: hard lacquered chitin, membrane wings with veins.
// signature gesture: rubs the mandibles with a claw; walk rhythm: fast, light, toes first, wings buzz when it runs.
// Contract: prisonerInsect417(id, { home, keys, seed, scale, lod }) -> tkActor; a.face = words, a.live = { open }, a.buzz = 0..1.

const INSECT_FACE = [flatM('#2b1218'), flatM('#07060a'), flatM('#f5efe4'), flatM('#7a2a30')];   // compound-eye red-black, dark, highlight, mouth
function prisonerInsect417(id, opt = {}) {
  const seed = opt.seed ?? 1, r = rng(1700 + seed * 13);
  const hue = ['#3f6f62', '#4a6a4a', '#36605e', '#55704f'][seed % 4];
  const a = tkActor((o, mk) => {
    const chit = cel417(hue, '#0f201c', '#25453c', 1.1), chitD = cel417('#294a40', '#08120f', '#183028', .9), bronze = cel417('#b0905a', '#3a2c14', '#6e5630', 1);
    const { suit, suitD } = tkSuitMats(700 + seed);
    o.head = mk.oval(R_HEAD * .92, R_HEAD * .78, R_HEAD * .86, chit, 1, (x, y, z) => [x * (1 + .25 * Math.max(0, -z / .2)), y * (1 - .25 * Math.max(0, -z / .2)), z]);
    o.face = new THREE.Mesh(new THREE.BufferGeometry(), INSECT_FACE); o.head.add(o.face); o.face.scale.set(.95, .9, .95);
    o.crown = mk.oval(.09, .12, .05, chitD, .6); o.head.add(o.crown); o.crown.position.set(-.02, 0, .15);
    o.mand = [-1, 1].map(sd => { const m = mk.geom(new THREE.ConeGeometry(.024, .11, 8).rotateX(Math.PI / 2).translate(0, 0, .055), bronze, .5); o.head.add(m); return m; });
    o.antG = [-1, 1].map(() => { const m = new THREE.Mesh(new THREE.BufferGeometry(), chitD); scene.add(m); return m; });
    o.neck = mk.cap(.1, .035, .035, chitD);
    o.chest = mk.oval(.14, .15, .24, chit, 1, (x, y, z) => [x, y * (1 - .2 * Math.max(0, z / .24)), z]);
    o.vest = mk.rbox(.26, .3, .36, .07, suit, 1, (x, y, z) => { const u = (z + .18) / .36; return [x, y * (.78 + .2 * u), z]; });
    tkDecal(o.vest, tkStencil(`B-${200 + seed * 13}`, { w: 256, h: 128, seed: seed + 5 }), .18, .09, [-.134, 0, .05], [Math.PI / 2, 0, -Math.PI / 2]);
    o.abd = mk.oval(.12, .12, .17, chitD, 1, (x, y, z) => [x, y, z]);
    o.rings = [0, 1, 2].map(i => { const t2 = mk.torus(.11 - i * .02, .01, bronze, .3); return t2; });
    const vein = texCanvas(256, 128, (c, w, h) => { c.clearRect(0, 0, w, h); const g2 = c.createLinearGradient(0, 0, w, 0); g2.addColorStop(0, 'rgba(210,235,230,.55)'); g2.addColorStop(1, 'rgba(210,235,230,.15)'); c.fillStyle = g2;
      c.beginPath(); c.ellipse(w * .5, h * .5, w * .49, h * .42, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(40,60,50,.8)'; c.lineWidth = 2; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(4, h * .5); c.quadraticCurveTo(w * .5, h * (.15 + i * .12), w - 6, h * (.3 + i * .07)); c.stroke(); } });
    o.wings = [0, 1, 2, 3].map(i => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.42, .14).translate(.21, 0, 0), new THREE.MeshBasicMaterial({ map: vein, transparent: true, side: THREE.DoubleSide, depthWrite: false })); scene.add(m); return m; });
    o.pelvis = mk.oval(.12, .14, .1, suit);
    for (const s of ['L', 'R']) {
      o['ua' + s] = mk.cap(.29, .035, .03, chit); o['fa' + s] = mk.cap(.28, .032, .022, chit);
      o['spur' + s] = mk.geom(new THREE.ConeGeometry(.018, .09, 6).rotateX(Math.PI / 2).translate(0, 0, .045), chitD, .4);
      o['gl' + s] = mk.oval(.03, .03, .03, chitD, .5); o['cl' + s] = [0, 1, 2].map(() => mk.geom(new THREE.ConeGeometry(.012, .07, 6).rotateX(Math.PI / 2).translate(0, 0, .035), chitD, .4));
      o['tg' + s] = mk.cap(.4, .07, .055, suit); o['sh' + s] = mk.cap(.38, .05, .045, suit);
      o['kspur' + s] = mk.geom(new THREE.ConeGeometry(.025, .1, 6).rotateX(Math.PI / 2).translate(0, 0, .05), chit, .4);
      o['ft' + s] = mk.oval(.11, .04, .035, chitD, .8, (x, y, z) => [x, y * (1 - .5 * Math.max(0, x / .11)), z], [.05, 0, -.03]);
      o['toe' + s] = mk.geom(new THREE.ConeGeometry(.02, .08, 6).rotateZ(-Math.PI / 2).translate(.04, 0, 0), chitD, .4);
    }
    const along = (m, A, B, f = 0) => { m.position.copy(A.clone().lerp(B, f)); m.quaternion.setFromUnitVectors(ZUP, d0(B.clone().sub(A))); };
    return (J, t) => {
      place(o.head, J.hc.clone().add(ap(J.Mc, .03, 0, -.02)), mul(J.Mh, Ry(.18)));
      const w = tkFaceWords(a.face), lv = a.live || {}, open = Math.max(lv.open || 0, w.m === 'o' ? .6 : w.m === 'shout' ? 1 : 0);
      tkFace(o.face, { eyeR: .058, eyeH: 1.35, eyeX: .085, eyeY: .03, pupil: 0, sclera: 0, brow: 0, mouthY: -.105, mouthW: .02, mouthC: 3, lids: w.e === 'rage' ? .35 : .05, lidW: 1.3,
        extra: (F) => { for (const sd of [-1, 1]) for (let i = 0; i < 6; i++) { const u = sd * .085 + (i % 3 - 1) * .022 - sd * .01, v = .05 + Math.floor(i / 3) * -.03; F.fan(ell(u, v, .0065, .0065, 6), 2, .0056); } } },
        w.m === 'shout' || w.m === 'o' ? `${w.e}, ${w.b}, dash` : a.face, lv);
      o.mand.forEach((m, i) => { const sd = i ? 1 : -1; m.position.set(.17, sd * .035, -.12); m.rotation.set(0, Math.PI / 2 + .35, 0); m.rotateX(sd * (.25 + open * .7)); });
      // antennae: two curved tubes that lift (raised), flatten (rage) and lag on head motion
      const lift = w.b === 'raised' ? .5 : w.e === 'rage' || w.b === 'frown' ? -.45 : 0, J0 = rig(a.id, Math.max(0, t - .1)), lag = J.hc.clone().sub(J0.hc).multiplyScalar(-1.2);
      [-1, 1].forEach((sd, i) => { const base = J.hc.clone().add(ap(J.Mh, .1, sd * .05, .16)), pts = [];
        for (let k = 0; k <= 6; k++) { const u = k / 6; pts.push(base.clone().add(ap(J.Mh, -.05 * u + .14 * u * u * (1 - lift), sd * .08 * u, .26 * u * (1 + lift * .4) - .1 * u * u)).addScaledVector(lag, u * u)); }
        o.antG[i].geometry.dispose(); o.antG[i].geometry = geo(...tubeGeo(pts, .007, 6, u => 1 - .5 * u)); });
      segPlace(o.neck, J.neck.clone().sub(ap(J.Mc, 0, 0, .05)), J.hc.clone().sub(ap(J.Mh, 0, 0, .12)));
      place(o.chest, J.hip.clone().add(ap(J.Mc, 0, 0, .32)), J.Mc); place(o.vest, J.hip.clone().add(ap(J.Mc, 0, 0, .3)), J.Mc);
      place(o.pelvis, J.hip, J.Mp); place(o.abd, J.hip.clone().add(ap(J.Mp, -.12, 0, .0)), mul(J.Mp, Ry(-.7)));
      o.rings.forEach((rg, i) => { place(rg, J.hip.clone().add(ap(J.Mp, -.14 - i * .05, 0, -.03 + i * .03)), mul(J.Mp, Ry(-.7))); });
      const buzz = a.buzz ?? 0, flap = buzz > 0 ? Math.sin(t * 2 * Math.PI * 14.7) : 0;   // 14.7 Hz aliases on 30 fps into a visible flutter
      o.wings.forEach((m, i) => { const sd = i % 2 ? -1 : 1, up = i < 2 ? .15 : -.1; m.position.copy(J.neck.clone().add(ap(J.Mc, -.15, sd * .04, -.12 + up)));
        m.quaternion.setFromRotationMatrix(mul(J.Mc, Rz(sd * (2.6 - .35 * buzz * flap)), Rx(sd * (.3 + .9 * buzz * (.5 + .5 * flap))), Ry(-up * 2)));
        m.material.opacity = 1 - .45 * buzz;
        if (a.swat != null && i === (a.swatSide > 0 ? 0 : 1)) {   // c04_s014: one wing swings forward round the body like a blade (a.swat 0 back .. 1 forward), grown to full span
          m.quaternion.setFromRotationMatrix(mul(J.Mc, Rz(sd * (2.6 - 2.45 * a.swat)), Rx(sd * (.25 - .2 * a.swat)), Ry(.05))); m.scale.setScalar(2.4); m.material.opacity = 1; }
        else m.scale.setScalar(1); });
      for (const [s, sd] of [['L', 1], ['R', -1]]) {
        const sh = J['sh' + s], el = J['el' + s], wr = J['wr' + s], d = d0(wr.clone().sub(el));
        segPlace(o['ua' + s], sh, el); segPlace(o['fa' + s], el, wr); along(o['spur' + s], el.clone().lerp(wr, .4), el.clone().lerp(wr, .4).add(ap(J.Mc, -.06, sd * .03, .05)));
        o['gl' + s].position.copy(wr); const c = J.p['c' + s] ?? .3, Z = ap(J.Mc, 0, sd, 0);
        o['cl' + s].forEach((cl, i) => { const spread = (i - 1) * .35, dir = d.clone().applyAxisAngle(Z.normalize(), spread * (1 - c)).applyAxisAngle(ap(J.Mc, 0, 0, 1).cross(d).normalize(), c * 1.4); along(cl, wr, wr.clone().add(dir)); });
        segPlace(o['tg' + s], J['hj' + s], J['kn' + s]); segPlace(o['sh' + s], J['kn' + s], J['an' + s]);
        along(o['kspur' + s], J['kn' + s], J['kn' + s].clone().add(ap(J.Mp, -.07, 0, .05)));
        const B = tkFeetBasis(J); place(o['ft' + s], J['an' + s], B); place(o['toe' + s], J['an' + s].clone().add(ap(B, .1, 0, -.04)), B);
      }
      return J;
    };
  }, { id, home: opt.home, keys: opt.keys, scale: opt.scale ?? (1.0 + .08 * r()) });
  a.face = 'normal, level, dash'; a.live = {}; a.buzz = 0;
  return a;
}
