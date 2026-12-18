// kael: former military commander, Kirito's mentor (BIBLE §5). Design sheet:
// role: the gruff giant across the corridor; acts with stillness (chin-points, one raised brow, crossed arms). Recurs to the end of the film.
// centre of gravity: high, in a narrow chest; he stands tall and loose, weight on one hip; moves slowly, then once, very fast.
// proportions: 8 ft (root scale 1.4 on Kirito's rig), very long thin limbs, narrow chest, small waist, long head with a long jaw,
//   big three-knuckle hands, long narrow feet. silhouette at thumbnail: a tall thin "Y" with a long chin; reads apart from Kirito by height and jaw.
// colour: slate blue-grey skin, warm brass badge = the one accent; pale amber eyes.
// expression: narrow heavy-lidded eyes under a ridge brow; a pale scar runs across the LEFT eye from brow to cheek (the eye under it is fine);
//   default frown, one brow rises for approval; anger = the ridge drops and the jaw sets.
// garment: grey prison jumpsuit with the sleeves torn off at the shoulder (frayed edge), suit open at the collar; the brass rank badge
//   cracked in half and held by one pin on his left chest. Memory variant (opt.memory): a full military coat, high collar, epaulettes, intact badge.
//   Brother variant (opt.brother): younger and slimmer, no scar, no badge (ghost only).
// signature gesture: chin-point; two-finger salute (planted later); walk: long slow strides, heel first, arms hang loose.
// Contract: kael417(id, { home, keys, memory, brother, scale }) -> tkActor; per frame a.face = 'eyes, brows, mouth', a.live = { open, blink, brow, gaze }.

const KAEL_FACE = [flatM('#e7c98a'), flatM('#0b0d12'), flatM('#2a1f22'), flatM('#c9b7ae')];   // amber eye, ink, mouth, pale scar
function kael417(id = 'KA', opt = {}) {
  const mem = !!opt.memory, bro = !!opt.brother;
  const a = tkActor((o, mk) => {
    const skin = cel417(bro ? '#6f7f92' : '#647487', '#262c38', '#46505f', .7);
    const skinD = cel417('#4f5c6c', '#1a1e27', '#343c48', .5);
    const T = tkFabric('#8d939b', 777, { stains: 26, fade: 14, seams: [256] });
    const suit = mem ? cel417('#5d6a58', '#232a22', '#3f4a3c', .7, tkFabric('#5d6a58', 778, { stains: 6 })) : cel417('#9aa0a9', '#4a505a', '#737983', .8, T);
    const suitD = mem ? cel417('#454f42', '#181d17', '#2f372d', .6) : cel417('#777d87', '#353a43', '#565c66', .6, T);
    const brass = cel417('#d6a64a', '#5e3e14', '#9b6f2a', 1);
    // head: a tall cranium with a heavy brow ridge, a long jaw block, swept-back ear fins
    const HR = [R_HEAD * .72, R_HEAD * .66, R_HEAD * .8];   // cranium radii: smaller than Kirito's ball head relative to the body (a giant, not a mascot)
    o.head = mk.oval(HR[0], HR[1], HR[2], skin, 1, (x, y, z) => [x - (z > 0 ? .035 * (z / HR[2]) ** 2 : 0), y, z]);   // sloped back skull
    o.face = new THREE.Mesh(new THREE.BufferGeometry(), KAEL_FACE); o.head.add(o.face); o.face.scale.set(HR[0] / R_HEAD * 1.03, HR[1] / R_HEAD * 1.03, HR[2] / R_HEAD * 1.03);
    o.jaw = mk.oval(R_HEAD * .44, R_HEAD * .47, R_HEAD * .52, skin, .9, (x, y, z) => { const k = Math.max(0, -z / (R_HEAD * .52)); return [x + .02 * k, y * (1 - .42 * k), z]; }); o.head.add(o.jaw); o.jaw.position.set(.045, 0, -.12);   // long tapering jaw
    o.chinC = mk.oval(.03, .045, .028, skinD, .5); o.jaw.add(o.chinC); o.chinC.position.set(.06, 0, -.095);
    for (const sd of [-1, 1]) { const fin = mk.rbox(.22, .016, .065, .008, skinD, .6, (x, y, z) => [x, y, z * (1 - .8 * Math.max(0, -(x - .11)) / .22)]); o.head.add(fin); fin.position.set(-.09, sd * .125, .04); fin.rotation.set(0, .45, -sd * .55); o['fin' + sd] = fin; }   // swept-back ear fins
    o.neck = mk.cap(.16, .05, .046, skin);
    // torso: narrow chest, small waist; the top of the jumpsuit (or the memory coat)
    o.chest = mk.rbox(.23, .3, .62, .08, suit, 1, (x, y, z) => { const u = (z + .31) / .62; return [x * (.9 + .08 * u), y * (.74 + .3 * Math.max(0, u) ** 1.2), z]; });
    o.collar = mk.torus(.075, .017, suitD, .5); o.chest.add(o.collar); o.collar.position.set(.005, 0, .305); o.collar.scale.set(1.1, 1.25, 1);
    o.vneck = mk.oval(.012, .045, .07, skin, 0); o.chest.add(o.vneck); o.vneck.position.set(.106, 0, .25);   // the suit open at the collar
    o.belt = mk.torus(.135, .018, suitD, .5); o.chest.add(o.belt); o.belt.position.z = -.17; o.belt.scale.set(.85, 1.08, 1);
    tkDecal(o.chest, tkStencil(mem ? '' : 'C-112', { w: 256, h: 128, seed: 41 }), .2, .1, [-.118, 0, .12], [Math.PI / 2, 0, -Math.PI / 2]);
    // the rank badge on his left chest: a brass disc with a star; cracked in half and held by one pin (intact in memory)
    o.badge = new THREE.Group(); o.chest.add(o.badge); o.badge.position.set(.125, .085, .15); o.badge.rotation.set(0, .2, 0);
    { const half = (k) => { const G = new THREE.CylinderGeometry(.034, .034, .008, 24, 1, false, k ? Math.PI : 0, Math.PI); G.rotateZ(Math.PI / 2); return mk.geom(G, brass, .35); };
      o.bA = half(0); o.bB = half(1); o.badge.add(o.bA, o.bB);
      const star = texCanvas(128, 128, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = '#3a240a'; c.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 20 : 46, an = -Math.PI / 2 + i * Math.PI / 5; c.lineTo(w / 2 + Math.cos(an) * r, h / 2 + Math.sin(an) * r); } c.fill(); });
      o.star = tkDecal(o.badge, star, .05, .05, [.0055, 0, 0]);
      o.pin = mk.tube(.004, .004, .02, cel417('#d9dde2', '#5a5f68', null, .8), .2); o.badge.add(o.pin); o.pin.rotation.set(0, Math.PI / 2, 0); o.pin.position.set(-.004, .0, .02);
      if (!mem) { o.bB.rotation.x = -.32; o.bB.position.set(.002, -.006, -.012); }
      if (bro) o.badge.visible = false; }
    o.pelvis = mk.oval(.12, .145, .115, suit, .8);
    for (const s of ['L', 'R']) {
      o['shp' + s] = mk.oval(.075, .07, .06, mem ? suit : skin, .8);
      if (mem) { o['ep' + s] = mk.rbox(.13, .07, .02, .01, suitD, .5); o['ua' + s] = mk.cap(.29, .055, .048, suit); o['fa' + s] = mk.cap(.27, .05, .042, suit); o['cuff' + s] = mk.torus(.042, .012, suitD, .4); }
      else { o['ua' + s] = mk.cap(.29, .045, .037, skin); o['fa' + s] = mk.cap(.27, .044, .031, skin);
        o['fray' + s] = mk.geom(new THREE.CylinderGeometry(.068, .074, .05, 14, 1, true).rotateX(Math.PI / 2), suit, .5);   // torn sleeve stub, frayed edge
        const P = o['fray' + s].geometry.attributes.position, rr = rng(s === 'L' ? 5 : 6); for (let i = 0; i < P.count; i++) if (P.getZ(i) > 0) P.setZ(i, P.getZ(i) + (rr() - .3) * .03); o['fray' + s].geometry.computeVertexNormals(); }
      o['elb' + s] = mk.oval(.04, .04, .036, mem ? suit : skinD, .5);
      buildHand(o, s, skin, skin, (l, a1, b1, m) => mk.cap(l * 1.12, a1 * 1.05, b1 * 1.05, m), (a1, b1, c1, m, ol, sq, off) => mk.oval(a1 * 1.08, b1 * 1.02, c1 * 1.05, m, .78, sq, off)); o['gcf' + s].visible = false;
      o['tg' + s] = mk.cap(.4, .082, .066, suit); o['sh' + s] = mk.cap(.38, .062, .052, suit);
      o['ank' + s] = mk.torus(.056, .015, suitD, .45);
      o['ft' + s] = mk.oval(.13, .046, .04, mem ? cel417('#1d1f22', '#060708', null, .6) : skinD, .85, (x, y, z) => [x, y * (1 - .25 * Math.max(0, x / .13)), z < 0 ? z : z * (.8 - .3 * x / .13)], [.055, 0, -.03]);
    }
    if (mem) { o.coat = mk.rbox(.27, .34, .5, .08, suit, .9, (x, y, z) => { const u = (z + .25) / .5; return [x, y * (.95 + .25 * (1 - u)), z]; }); }
    return (J, t) => {
      place(o.head, J.hc.clone().add(ap(J.Mh, -.005, 0, -.04)), J.Mh);
      const lv = a.live || {};
      tkFace(o.face, { eyeR: .03, eyeH: .6, eyeX: .066, eyeY: .028, pupil: .55, iris: 1, sclera: 0, brow: 0, mouthY: -.115, mouthW: .056, mouthC: 1, lids: .3, lw: .018,
        extra: (F, { b }) => {
          if (!bro) F.stroke([[.04, .1], [.07, .045], [.095, -.02], [.108, -.06]], .011, .008, 3, .0052);   // the scar over his LEFT eye (+u), brow to cheek
          const by = .075 + (b === 'raised' ? .016 : b === 'frown' ? -.008 : 0) + (lv.brow || 0) * .012;
          for (const sd of [-1, 1]) { const up = b === 'raised' && sd > 0 ? .012 : 0;   // one raised brow = his applause
            F.stroke(quad([sd * .025, by - (b === 'frown' ? .012 : 0)], [sd * .068, by + .006 + up], [sd * .11, by - .004 + up * .5]), .026, .014, 1, .0047); } } }, a.face || 'normal, frown, grim', lv);
      segPlace(o.neck, J.neck.clone().sub(ap(J.Mc, 0, 0, .06)), J.hc.clone().sub(ap(J.Mh, 0, 0, R_HEAD * .7)));
      place(o.chest, J.hip.clone().add(ap(J.Mc, 0, 0, .22)), J.Mc); place(o.pelvis, J.hip, J.Mp);
      if (o.coat) place(o.coat, J.hip.clone().add(ap(J.Mp, 0, 0, -.05)), J.Mp);
      for (const [s, sd] of [['L', 1], ['R', -1]]) {
        const sh = J['sh' + s], el = J['el' + s], wr = J['wr' + s], d = d0(wr.clone().sub(el));
        place(o['shp' + s], sh.clone().add(ap(J.Mc, 0, sd * .01, .005)), J.Mc);
        segPlace(o['ua' + s], sh, el); segPlace(o['fa' + s], el, wr); o['elb' + s].position.copy(el);
        if (o['fray' + s]) segPlace(o['fray' + s], sh.clone().sub(d0(el.clone().sub(sh)).multiplyScalar(.01)), el);
        if (o['ep' + s]) place(o['ep' + s], sh.clone().add(ap(J.Mc, 0, sd * .01, .06)), J.Mc);
        if (o['cuff' + s]) { o['cuff' + s].position.copy(wr.clone().addScaledVector(d, -.02)); o['cuff' + s].quaternion.setFromUnitVectors(ZUP, d); }
        poseHand(o, s, sd, J, d);
        segPlace(o['tg' + s], J['hj' + s], J['kn' + s]); segPlace(o['sh' + s], J['kn' + s], J['an' + s]);
        o['ank' + s].position.copy(J['an' + s].clone().add(V3(0, 0, .02))); o['ank' + s].quaternion.setFromUnitVectors(ZUP, d0(J['kn' + s].clone().sub(J['an' + s])));
        place(o['ft' + s], J['an' + s].clone().add(V3(0, 0, -.025)), tkFeetBasis(J));
      }
      return J;
    };
  }, { id, home: opt.home, keys: opt.keys, scale: opt.scale ?? (bro ? 1.25 : 1.4) });
  a.face = 'normal, frown, grim'; a.live = {};
  return a;
}
