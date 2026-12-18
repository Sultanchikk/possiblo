// prisoner_rock: rock-skinned inmates (Grunt's kind, smaller and varied; BIBLE §5). Design sheet:
// role: the heavy runners of the stampede; their feet crack plates (c01_s004 stomp). centre of gravity: low, in a boulder chest; walks with stiff knees.
// proportions: 1.15-1.35 x Kirito; a boulder torso, a small head sunk forward under a stone brow, thick stone forearms ending in slab hands,
//   short legs in the station's grey trousers (torn at the shin where the stone bulges through), flat stone feet.
// silhouette: a triangle on its point-down tip: big round shoulders, small head, short legs. colour accent: warm sandstone skin.
// expression: tiny amber eyes deep under the brow ridge; the mouth is a crack that grinds open for a shout; anger = the brow ridge drops.
// garment: the grey prison top with the sleeves ripped off (stone arms bare), inmate number stencilled on the back; material: grainy stone with cracks.
// signature gesture: knuckle slabs knock together; walk rhythm: heavy, slow, each foot lands flat with a thud.
// Contract: prisonerRock417(id, { home, keys, seed, scale, lod }) -> tkActor; per frame a.face = 'eyes, brows, mouth' and a.live = { open, blink }.

const ROCK_FACE = [flatM('#ffb347', 1.6), flatM('#1a120c'), flatM('#2a1a10')];   // amber eye glow, dark, mouth crack
function prisonerRock417(id, opt = {}) {
  const seed = opt.seed ?? 1, r = rng(1300 + seed * 17), low = opt.lod === 'low';
  const hue = ['#9c8a76', '#8d8478', '#a08a70', '#857a6c'][seed % 4];
  const a = tkActor((o, mk) => {
    const ST = tkStoneTex(70 + seed), stone = cel417(hue, '#3c3129', '#6a5c4e', .9, ST), stoneD = cel417('#6e6254', '#231b15', '#463a30', .7, ST);
    const { suit, suitD } = tkSuitMats(500 + seed);
    o.head = mk.geom(tkRockGeo(R_HEAD * .78, R_HEAD * .8, R_HEAD * .74, 10 + seed, 1, .22), stone, .9);
    o.face = new THREE.Mesh(new THREE.BufferGeometry(), ROCK_FACE); o.head.add(o.face); o.face.scale.setScalar(.82); o.face.position.x = .01;
    o.browR = mk.geom(tkRockGeo(.06, .15, .04, 30 + seed, 1, .35), stoneD, .7); o.head.add(o.browR); o.browR.position.set(.115, 0, .05);
    o.neck = mk.cap(.06, .08, .085, stone, .7);
    o.chest = mk.geom(tkRockGeo(.21, .27, .33, 50 + seed, 1, .14), stone, 1);
    o.top = mk.rbox(.36, .46, .34, .08, suit, 1, (x, y, z) => { const u = (z + .17) / .34; return [x, y * (.82 + .22 * u), z]; });   // sleeveless prison top
    tkDecal(o.top, tkStencil(`R-${300 + seed * 7}`, { w: 256, h: 128, seed }), .2, .1, [-.184, 0, .05], [Math.PI / 2, 0, -Math.PI / 2]);
    o.plates = [0, 1, 2, 3].map(i => mk.geom(tkRockGeo(.1, .12, .07, 70 + seed * 5 + i, 0, .35), stoneD, .7));
    o.pelvis = mk.oval(.15, .19, .13, suit);
    for (const s of ['L', 'R']) {
      o['ua' + s] = mk.geom(tkRockGeo(.08, .08, .17, 90 + seed + (s === 'L' ? 1 : 2), 1, .2), stone, .8);
      o['fa' + s] = mk.geom(tkRockGeo(.085, .085, .16, 95 + seed + (s === 'L' ? 1 : 2), 1, .24), stone, .8);
      o['slab' + s] = mk.geom(tkRockGeo(.09, .075, .06, 120 + seed + (s === 'L' ? 1 : 2), 0, .2), stoneD, .8);   // slab hand: palm block
      o['fing' + s] = mk.geom(tkRockGeo(.06, .07, .04, 130 + seed, 0, .2), stoneD, .7); o['thb' + s] = mk.geom(tkRockGeo(.03, .03, .045, 140 + seed, 0, .2), stoneD, .6);
      o['tg' + s] = mk.cap(.38, .11, .095, suit); o['sh' + s] = mk.cap(.34, .085, .075, suit);
      o['shin' + s] = mk.geom(tkRockGeo(.07, .08, .1, 150 + seed + (s === 'L' ? 1 : 2), 1, .25), stone, .7);
      o['ft' + s] = mk.geom(tkRockGeo(.15, .085, .055, 160 + seed + (s === 'L' ? 1 : 2), 1, .18), stoneD, .9);
    }
    const mid = (A, B, m, f = .5) => { m.position.copy(A.clone().lerp(B, f)); m.quaternion.setFromUnitVectors(ZUP, d0(B.clone().sub(A))); };
    return (J, t) => {
      place(o.head, J.hc.clone().add(ap(J.Mc, .05, 0, -.09)), mul(J.Mh, Ry(.12)));   // sunk forward under the shoulders
      tkFace(o.face, { eyeR: .021, eyeH: .75, eyeX: .062, eyeY: .012, pupil: 0, brow: 0, mouthY: -.075, mouthW: .05, mouthC: 2, lids: .2, lw: .02 }, a.face || 'normal, frown, grim', a.live || {});
      o.browR.position.z = .05 + (/frown|rage/.test(a.face || '') ? -.012 : /raised/.test(a.face || '') ? .012 : 0);
      segPlace(o.neck, J.neck.clone().sub(ap(J.Mc, 0, 0, .08)), J.hc.clone().add(ap(J.Mc, .05, 0, -.2)));
      place(o.chest, J.hip.clone().add(ap(J.Mc, 0, 0, .3)), J.Mc); place(o.top, J.hip.clone().add(ap(J.Mc, 0, 0, .22)), J.Mc); place(o.pelvis, J.hip, J.Mp);
      o.plates.forEach((pl, i) => { const sd = i % 2 ? -1 : 1; place(pl, J.neck.clone().add(ap(J.Mc, i < 2 ? .02 : -.06, sd * (i < 2 ? .16 : .1), i < 2 ? -.02 : .03)), mul(J.Mc, Rx(-sd * .5))); });
      for (const [s, sd] of [['L', 1], ['R', -1]]) {
        const sh = J['sh' + s].clone().add(ap(J.Mc, 0, sd * .05, 0)), el = J['el' + s], wr = J['wr' + s], d = d0(wr.clone().sub(el));
        mid(sh, el, o['ua' + s]); mid(el, wr, o['fa' + s], .55);
        const Z = ap(J.Mc, 0, sd, 0); Z.addScaledVector(d, -Z.dot(d)); d0(Z); const Y = Z.clone().cross(d), B = new THREE.Matrix4().makeBasis(d, Y, Z), c = J.p['c' + s] ?? .4;
        place(o['slab' + s], wr.clone().addScaledVector(d, .06), B);
        const fd = d.clone().applyAxisAngle(Y, c * 1.6); o['fing' + s].position.copy(wr.clone().addScaledVector(d, .12).addScaledVector(fd, .035)); o['fing' + s].quaternion.setFromRotationMatrix(B); o['fing' + s].rotateY(c * 1.6);
        o['thb' + s].position.copy(wr.clone().addScaledVector(d, .06).addScaledVector(Y, -sd * .07)); o['thb' + s].quaternion.setFromUnitVectors(ZUP, d);
        segPlace(o['tg' + s], J['hj' + s], J['kn' + s]); segPlace(o['sh' + s], J['kn' + s], J['an' + s]); mid(J['kn' + s], J['an' + s], o['shin' + s], .55);
        place(o['ft' + s], J['an' + s].clone().add(V3(0, 0, -.03)).addScaledVector(J.fdir, .06), tkFeetBasis(J));
      }
      return J;
    };
  }, { id, home: opt.home, keys: opt.keys, scale: opt.scale ?? (1.15 + .2 * r()) });
  a.face = 'normal, frown, grim'; a.live = {};
  return a;
}
