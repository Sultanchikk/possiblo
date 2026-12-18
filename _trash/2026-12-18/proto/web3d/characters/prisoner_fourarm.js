// prisoner_fourarm: four-armed inmates (BIBLE §5: broad, juggle crates, catch fists). Design sheet:
// role: the foreground hero of the c01 stampede and the "ignoring" gag (c01_s005: freezes with all four hands up, the guard walks past).
// centre of gravity: in a barrel chest, high; arms do the acting, the legs stay planted wide; runs with all four arms pumping out of phase.
// proportions: 1.12-1.2 x Kirito, a wide flat-topped head with three bony crest ridges, small ears, a heavy jaw; a barrel torso; the lower arm pair
//   grows from the ribs, a little shorter (0.85) than the upper pair. silhouette: an X of four arms around a box: unmistakable at thumbnail size.
// colour accent: brick-maroon skin. expression: small eyes with pupils under thick brows, a wide expressive mouth (shout, zigzag, o); lower hands mirror the mood.
// garment: a grey prison vest with four armholes (the lower pair torn out by hand, frayed), grey trousers; material: matte skin, cloth.
// signature gesture: counts on eight fingers / hands up in four directions; walk rhythm: rolling, the upper arms swing, the lower ones hang.
// Contract: prisonerFourarm417(id, { home, keys, seed, scale, lod }) -> tkActor; pose keys add L2H / R2H [fwd, left, up] and cL2 / cR2 for the lower pair.

const FOURARM_FACE = [flatM('#f3ece2'), flatM('#0c0709'), flatM('#ffffff'), flatM('#3a1012')];
function prisonerFourarm417(id, opt = {}) {
  const seed = opt.seed ?? 1, r = rng(2100 + seed * 19), low = opt.lod === 'low';
  const hue = ['#8e4a46', '#7e4650', '#965444', '#7a4a42'][seed % 4];
  const a = tkActor((o, mk) => {
    const skin = cel417(hue, '#331417', '#5e2c2c', 1), skinD = cel417('#6a3232', '#200a0c', '#401a1c', .8);
    const { suit, suitD } = tkSuitMats(900 + seed);
    o.head = mk.oval(R_HEAD * 1.08, R_HEAD * 1.02, R_HEAD * .9, skin, 1, (x, y, z) => [x, y * (z < 0 ? 1.06 : 1), z > .12 ? .12 + (z - .12) * .5 : z]);
    o.face = new THREE.Mesh(new THREE.BufferGeometry(), FOURARM_FACE); o.head.add(o.face); o.face.scale.set(1.12, 1.04, .94);
    o.crests = [0, 1, 2].map(i => { const m = mk.oval(.12 - i * .015, .018, .03, skinD, .5); o.head.add(m); m.position.set(.04 - i * .07, 0, .16 - i * .01); return m; });
    o.ears = [-1, 1].map(sd => { const m = mk.oval(.025, .03, .04, skin, .5); o.head.add(m); m.position.set(-.01, sd * .215, .0); return m; });
    o.jaw = mk.oval(.12, .16, .07, skin, .8); o.head.add(o.jaw); o.jaw.position.set(.06, 0, -.13);
    o.neck = mk.cap(.1, .07, .075, skin);
    o.chest = mk.rbox(.34, .46, .6, .12, suit, 1, (x, y, z) => { const u = (z + .3) / .6; return [x * (1 + .12 * Math.sin(u * Math.PI)), y * (.84 + .22 * Math.sin(u * Math.PI * .8)), z]; });
    tkDecal(o.chest, tkStencil(`Q-${700 + seed * 11}`, { w: 256, h: 128, seed: seed + 9 }), .22, .11, [-.182, 0, .14], [Math.PI / 2, 0, -Math.PI / 2]);
    o.fray = [-1, 1].map(sd => { const m = mk.torus(.06, .014, suitD, .4); o.chest.add(m); m.position.set(0, sd * .225, -.02); m.rotation.x = Math.PI / 2; return m; });
    o.pelvis = mk.oval(.15, .18, .12, suit);
    for (const s of ['L', 'R', 'L2', 'R2']) {
      const k = s.length > 1 ? .86 : 1;
      o['ua' + s] = mk.cap(.29 * k, .058 * k, .05 * k, skin); o['fa' + s] = mk.cap(.27 * k, .05 * k, .04 * k, skin);
      if (low) tkMitt(o, s, skin, mk, 1.1 * k);
      else { buildHand(o, s, skin, skin, (l, a1, b1, m) => mk.cap(l, a1 * 1.1, b1 * 1.1, m), (a1, b1, c1, m, ol, sq, off) => mk.oval(a1 * 1.1, b1 * 1.1, c1 * 1.1, m, .78, sq, off)); o['gcf' + s].visible = false; }
      if (s.length === 1) {
        o['shp' + s] = mk.oval(.09, .09, .07, suit);
        o['tg' + s] = mk.cap(.4, .1, .085, suit); o['sh' + s] = mk.cap(.38, .078, .068, suit);
        o['ft' + s] = mk.oval(.13, .065, .05, skinD, .9, (x, y, z) => [x, y, z < 0 ? z : z * .7], [.05, 0, -.03]);
      }
    }
    const pole2 = (J, sd) => ap(J.Mc, -.3, sd * .7, -.6);
    return (J, t) => {
      place(o.head, J.hc.clone().add(ap(J.Mc, 0, 0, -.02)), J.Mh);
      tkFace(o.face, { eyeR: .022, eyeH: 1.05, eyeX: .066, eyeY: .02, pupil: .55, brow: .042, browY: .07, browW: 1.7, mouthY: -.075, mouthW: .058, lids: .15 }, a.face || 'normal, level, dash', a.live || {});
      segPlace(o.neck, J.neck.clone().sub(ap(J.Mc, 0, 0, .04)), J.hc.clone().sub(ap(J.Mh, 0, 0, .16)));
      place(o.chest, J.hip.clone().add(ap(J.Mc, 0, 0, .23)), J.Mc); place(o.pelvis, J.hip, J.Mp);
      // the lower pair: shoulders on the ribs, own hand targets (keys L2H / R2H), slightly shorter
      const p = J.p;
      for (const [s, sd] of [['L2', 1], ['R2', -1]]) {
        const sh = J.hip.clone().add(ap(J.Mc, .0, sd * .2, .3)), tgt = p[s + 'H'] || [.02, sd * .42, .66];
        tkArm2(J, s, sh, tgt, pole2(J, sd), .86);
        if (p['c' + s] === undefined) p['c' + s] = .35;
      }
      for (const [s, sd] of [['L', 1], ['R', -1], ['L2', 1], ['R2', -1]]) {
        const shp = J['sh' + s].clone().add(ap(J.Mc, 0, sd * (s.length > 1 ? .02 : .05), 0)), el = J['el' + s], wr = J['wr' + s], d = d0(wr.clone().sub(el));
        segPlace(o['ua' + s], shp, el); segPlace(o['fa' + s], el, wr);
        if (low) tkPoseMitt(o, s, sd, J, 1.1); else poseHand(o, s, sd, J, d);
        if (s.length === 1) {
          place(o['shp' + s], J['sh' + s].clone().add(ap(J.Mc, 0, sd * .04, .01)), J.Mc);
          segPlace(o['tg' + s], J['hj' + s], J['kn' + s]); segPlace(o['sh' + s], J['kn' + s], J['an' + s]); place(o['ft' + s], J['an' + s], tkFeetBasis(J));
        }
      }
      return J;
    };
  }, { id, home: opt.home, keys: opt.keys, scale: opt.scale ?? (1.12 + .08 * r()) });
  a.face = 'normal, level, dash'; a.live = {};
  return a;
}
