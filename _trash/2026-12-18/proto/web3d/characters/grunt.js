// grunt: the mess-hall giant (BIBLE §5; c04_s010-s012, c07_s002). Design sheet:
// role: bored rock-skinned heavyweight who takes Kirito's tray and flicks him across the room; one word ("Was.").
// centre of gravity: very low and forward, in a huge boulder torso that rises above the shoulder line (a hump); he never hurries.
// proportions: root scale 2.15 on Kirito's rig (about 2.2x Kirito with the hump; Kirito's head reaches his belt), a tiny head sunk
//   in front of the hump, slab forearms twice as thick as the upper arms, huge slab hands with one long index finger, stubby legs in torn grey trousers.
// silhouette at thumbnail: a mountain with a pebble on the front; reads apart from prisoner_rock by the hump, the tiny head and the darker basalt.
// colour: dark basalt grey-brown with pale mineral veins; tiny pale eyes; no glow (he is calm, not angry).
// expression: two small dot eyes under a flat brow shelf, half-lidded (bored); a wide crack mouth; chewing = the jaw slab grinds.
// garment: a prison top stretched tight, seams split on the sides, the sleeves gone; the number "G-1" stencilled on the hump.
// signature gesture: the one-finger flick (index curled under the thumb, then snaps); scratches tallies on the table with a fingernail.
// walk rhythm: very slow, each step 1.1 s; the hump rolls side to side.
// Contract: grunt417(id, { home, keys }) -> tkActor; per frame a.face = 'eyes, brows, mouth', a.live = { open, blink }, a.chew = 0..1.

const GRUNT_FACE = [flatM('#e8e2d2'), flatM('#0b0a09'), flatM('#1d1512')];
function grunt417(id = 'GR', opt = {}) {
  const a = tkActor((o, mk) => {
    const ST = tkStoneTex(911, '#d4cec4'), ST2 = tkStoneTex(912, '#cfc8bc');
    const stone = cel417('#7a716a', '#2b2622', '#544c46', .8, ST), stoneD = cel417('#5c544e', '#1a1613', '#3d3631', .6, ST2);
    const vein = texCanvas(256, 256, (c, w, h) => { const r = rng(913); c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(236,226,206,.8)'; c.lineCap = 'round';
      for (let i = 0; i < 9; i++) { c.lineWidth = 1 + r() * 2; c.beginPath(); let x = r() * w, y = r() * h; c.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (r() - .5) * 60; y += (r() - .5) * 60; c.lineTo(x, y); } c.stroke(); } });
    const { suit, suitD } = tkSuitMats(914, '#959ba4');
    // tiny head on the front of the hump: a flat-topped pebble with a brow shelf and a heavy jaw slab
    o.head = mk.geom(tkRockGeo(R_HEAD * .5, R_HEAD * .55, R_HEAD * .46, 915, 1, .12), stone, 1.3);
    o.face = new THREE.Mesh(new THREE.BufferGeometry(), GRUNT_FACE); o.head.add(o.face); o.face.scale.setScalar(.52); o.face.position.x = .008;
    o.shelf = mk.geom(tkRockGeo(.04, .1, .022, 916, 0, .2), stoneD, 1); o.head.add(o.shelf); o.shelf.position.set(.07, 0, .03);
    o.jawS = mk.geom(tkRockGeo(.07, .1, .04, 917, 0, .2), stoneD, 1); o.head.add(o.jawS); o.jawS.position.set(.05, 0, -.075);
    // the boulder torso: a hump rising behind and above the shoulders, a belly, plate clusters, mineral veins
    o.chest = mk.geom(tkRockGeo(.27, .33, .4, 918, 2, .12), stone, 1.1);
    o.hump = mk.geom(tkRockGeo(.24, .3, .24, 919, 1, .18), stone, 1.1); o.chest.add(o.hump); o.hump.position.set(-.1, 0, .3);
    tkDecal(o.hump, vein, .3, .3, [-.2, .05, .06], [Math.PI / 2, 0, -Math.PI / 2]);
    tkDecal(o.hump, tkStencil('G-1', { w: 256, h: 128, seed: 6 }), .22, .11, [-.238, -.02, .02], [Math.PI / 2, -.3, -Math.PI / 2]);
    o.top = mk.rbox(.46, .6, .4, .12, suit, 1, (x, y, z) => { const u = (z + .2) / .4; return [x, y * (.86 + .14 * u), z]; }); o.chest.add(o.top); o.top.position.set(.02, 0, -.08);
    for (const sd of [-1, 1]) { const split = mk.geom(tkRockGeo(.12, .02, .12, 920 + sd, 0, .3), stone, .6); o.top.add(split); split.position.set(0, sd * .3, .04); }   // stone bulging through the split seams
    o.plates = [0, 1, 2, 3, 4].map(i => mk.geom(tkRockGeo(.12, .14, .08, 930 + i, 0, .35), stoneD, .8));
    o.pelvis = mk.geom(tkRockGeo(.2, .25, .15, 940, 1, .1), suit, 1);
    for (const s of ['L', 'R']) {
      const k = s === 'L' ? 1 : 2;
      o['ua' + s] = mk.geom(tkRockGeo(.085, .085, .17, 950 + k, 1, .2), stone, .9);
      o['fa' + s] = mk.geom(tkRockGeo(.12, .12, .17, 955 + k, 1, .22), stone, .9);   // slab forearms, twice the upper arm
      o['palm' + s] = mk.geom(tkRockGeo(.085, .09, .045, 960 + k, 0, .15), stoneD, .9);
      o['fing' + s] = mk.geom(tkRockGeo(.06, .07, .035, 965 + k, 0, .18), stoneD, .8);   // three fingers as one block
      o['ix1' + s] = mk.cap(.06, .026, .024, stoneD, .7); o['ix2' + s] = mk.cap(.055, .024, .02, stoneD, .7);   // the flicking index finger
      o['thb' + s] = mk.cap(.06, .028, .024, stoneD, .7);
      o['tg' + s] = mk.cap(.38, .125, .11, suit); o['sh' + s] = mk.cap(.32, .1, .085, suit);
      o['shin' + s] = mk.geom(tkRockGeo(.08, .09, .12, 970 + k, 1, .25), stone, .8);
      o['ft' + s] = mk.geom(tkRockGeo(.17, .1, .06, 975 + k, 1, .18), stoneD, 1);
    }
    const mid = (A, B, m, f = .5) => { m.position.copy(A.clone().lerp(B, f)); m.quaternion.setFromUnitVectors(ZUP, d0(B.clone().sub(A))); };
    return (J, t) => {
      place(o.head, J.hc.clone().add(ap(J.Mc, .13, 0, -.17)), mul(J.Mh, Ry(.1)));   // sunk forward and down in front of the hump
      tkFace(o.face, { eyeR: .024, eyeH: .85, eyeX: .062, eyeY: .02, pupil: .55, iris: 1, sclera: 0, brow: 0, mouthY: -.075, mouthW: .08, mouthC: 1, lids: .45, lw: .03 }, a.face || 'normal, level, dash', a.live || {});
      o.jawS.position.z = -.075 - .015 * (a.chew || 0) - .02 * ((a.live || {}).open || 0);
      place(o.chest, J.hip.clone().add(ap(J.Mc, -.02, 0, .27)), J.Mc);
      place(o.pelvis, J.hip, J.Mp);
      o.plates.forEach((pl, i) => { const sd = i % 2 ? -1 : 1; place(pl, J.neck.clone().add(ap(J.Mc, i < 2 ? -.02 : i < 4 ? -.12 : -.2, i === 4 ? 0 : sd * (i < 2 ? .22 : .12), i < 2 ? .0 : i < 4 ? .12 : .1)), mul(J.Mc, Rx(-sd * .6))); });
      for (const [s, sd] of [['L', 1], ['R', -1]]) {
        const sh = J['sh' + s].clone().add(ap(J.Mc, -.02, sd * .09, -.02)), el = J['el' + s], wr = J['wr' + s], d = d0(wr.clone().sub(el));
        mid(sh, el, o['ua' + s]); mid(el, wr, o['fa' + s], .45);
        const Z = ap(J.Mc, 0, sd, 0); Z.addScaledVector(d, -Z.dot(d)); d0(Z); const Y = Z.clone().cross(d), B = new THREE.Matrix4().makeBasis(d, Y, Z);
        const c = J.p['c' + s] ?? .4, ix = J.p['ix' + s] ?? 0, pc = wr.clone().addScaledVector(d, .07);
        place(o['palm' + s], pc, B);
        const fd = d.clone().applyAxisAngle(Y, c * 1.7); o['fing' + s].position.copy(pc.clone().addScaledVector(d, .06).addScaledVector(fd, .03).addScaledVector(Y, sd * .025)); o['fing' + s].quaternion.setFromRotationMatrix(B); o['fing' + s].rotateY(c * 1.7);
        // index: curl k1/k2 from c, straightened by ix; it sits on the thumb side
        const ci = c * (1 - ix), k1 = ci * 1.3, k2 = ci * 1.9, p0 = pc.clone().addScaledVector(d, .07).addScaledVector(Y, -sd * .045);
        const d1 = d.clone().applyAxisAngle(Y, k1), p1 = p0.clone().addScaledVector(d1, .06); segPlace(o['ix1' + s], p0, p1);
        const d2 = d.clone().applyAxisAngle(Y, k1 + k2), p2 = p1.clone().addScaledVector(d2, .055); segPlace(o['ix2' + s], p1, p2); a['tip' + s] = p2;
        const tb0 = pc.clone().addScaledVector(Y, -sd * .07).addScaledVector(d, .01), tdir = d.clone().addScaledVector(Y, sd * (.4 + .6 * c)).normalize(); segPlace(o['thb' + s], tb0, tb0.clone().addScaledVector(tdir, .06));
        segPlace(o['tg' + s], J['hj' + s], J['kn' + s]); segPlace(o['sh' + s], J['kn' + s], J['an' + s]); mid(J['kn' + s], J['an' + s], o['shin' + s], .55);
        place(o['ft' + s], J['an' + s].clone().add(V3(0, 0, -.03)).addScaledVector(J.fdir, .07), tkFeetBasis(J));
      }
      return J;
    };
  }, { id, home: opt.home, keys: opt.keys, scale: opt.scale ?? 2.15 });
  a.face = 'normal, level, dash'; a.live = {}; a.chew = 0;
  return a;
}
