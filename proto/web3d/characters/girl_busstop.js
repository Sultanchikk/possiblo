// girl_busstop: the commuter at the bus stop (monk_crush c03_s016-s017, BIBLE §5 `girl_busstop`). Design sheet (STUDIO417):
// role: a calm grown-up commuter who only wanted to know the time; she taps Kirito's shoulder, he bolts; she points at her watchless wrist
//   to the empty air, shrugs, and checks her phone instead. Silent.
// centre of gravity: tall and settled, weight on one hip, the bag hip; unhurried hands.
// proportions: 0.96 x Kirito's rig; a long elegant oval head (.84/.83/.97 of R_HEAD) with a slender pointed chin; a long neck line; slim.
// silhouette at thumbnail: a long COAT to below the knee (open, flaring), a LOW SIDE BRAID lying over her left shoulder onto the chest,
//   a chunky red scarf (her only colour accent), a shoulder bag at the right hip. Nobody else in the film has the braid + long coat.
// colour: dark skin; ash-blonde hair (its own light value against the dark face) with a cream angel ring; a greige wool coat, cream
//   turtleneck, black slim trousers, black ankle boots, a black leather bag with a silver clasp; the red scarf and a red hair tie.
// expression range: calm almond eyes, half-lidded at rest, grey-blue irises, long lower lashes, thin straight brows, a muted rose lip;
//   pearl drop earrings. Mouths dash|smile|smirk|o|talk|pout|zigzag|laugh; eyes normal|wide|half|closed|happy|blank|rage.
// garment construction: the coat: fitted wool body with notched lapels, two rows of three buttons, set-in sleeves with a cuff band,
//   a tie belt with live loose ends, the coat skirt a live drape open at the front; the scarf: two wraps round the neck, a loose knot
//   at her left collarbone, two live knit tails with fringe; the braid: three interleaved strands on one spring chain (8 segments),
//   gathered from the nape, a red tie and a loose tuft; middle-parted curtain bangs as two live face-framing locks.
// material response: matte skin; brushed wool (weave, pilling); chunky knit ribs; leather with a soft highlight; the phone screen glows.
// signature gesture: the double tap on her bare wrist + the shrug; walk rhythm: long unhurried strides, the braid swinging on every step.
//
// Contract: girlBusstop417(id = 'GB', { home, keys, scale }) -> tkActor; a.face = 'eyes, brows, mouth'; a.live = { blink, gaze, browL, browR,
//   open, blush }; a.phone = true|false (phone in her right hand); girlBusstopHead(a) = world head centre; girlBusstopTapPoint(a) = world tip of
//   her right index finger (for the shoulder contact). Poses (home frame): GB_POSE.stand / tap(reach) / wrist / shrug / phone.
// Include after characters/tartarus417_kit.js, characters/yuna.js, characters/girl417_kit.js.

function girlBusstopHead(a) { return a.o.head.getWorldPosition(V3()); }
function girlBusstopTapPoint(a) { const o = a.o, f = o.f1bR || o.f0bR; a.root.updateMatrixWorld(true); const p = f.position.clone(); const d = ap(new THREE.Matrix4().makeRotationFromQuaternion(f.quaternion), 0, 0, 1); return a.root.localToWorld(p.addScaledVector(d, .036)); }
const GB0 = { hz: .9, hy: .025, roll: -.05, hr: .05, hyw: 0, LF: [.11, .09], RF: [-.03, -.09], LH: [.1, .15, .74], RH: [.03, -.2, .73], cL: .4, cR: .45, poleL: [-.4, .8, -.3], poleR: [-.4, -.8, -.3], idle: 1, calm: 1 };
const GB_POSE = {
  stand: P(GB0),
  // reach = how far in front (m) the shoulder she taps is; the right index points (ixR) and the hand lands at shoulder height of a person
  tap: (reach = .55, up = 1.43) => P({ ...GB0, lean: .1, hp: .05, hyw: .1, RH: [reach, -.08, up], cR: .85, ixR: 1, prR: -.4, poleR: [-.4, -1, -.3], LH: [.05, .15, .74] }),
  wrist: P({ ...GB0, lean: .02, hp: .12, hyw: -.05, hr: .1, LH: [.27, .06, 1.13], cL: .35, prL: 1.2, poleL: [-.4, .9, -.5], RH: [.29, .015, 1.2], cR: .85, ixR: 1, prR: .2, poleR: [-.5, -.9, -.4] }),
  wristTap: P({ ...GB0, lean: .02, hp: .12, hyw: -.05, hr: .1, LH: [.27, .06, 1.13], cL: .35, prL: 1.2, poleL: [-.4, .9, -.5], RH: [.28, .035, 1.16], cR: .85, ixR: 1, prR: .2, poleR: [-.5, -.9, -.4] }),
  shrug: P({ ...GB0, shrug: .85, hp: -.04, hr: .16, lean: -.03, LH: [.24, .36, 1.13], RH: [.24, -.36, 1.13], cL: .15, cR: .15, puL: 1, puR: 1, poleL: [-.6, .5, -.6], poleR: [-.6, -.5, -.6] }),
  phone: P({ ...GB0, lean: .06, hp: .38, hyw: 0, LH: [.2, .07, 1.0], cL: .5, RH: [.25, -.02, 1.1], cR: .55, puR: .85, prR: 0, wfR: -.25, poleR: [-.6, -.8, -.4], poleL: [-.5, .9, -.3] }),
};
function girlBusstop417(id = 'GB', opt = {}) {
  const D = { HX: R_HEAD * .84, HY: R_HEAD * .83, HZ: R_HEAD * .97 };
  const a = tkActor((o, mk) => {
    const skin = cel417('#17161d', '#0b0c14', null, 1);
    const hair = cel417('#bdae91', '#5e5038', '#8f7f62', 1.1), hairIn = cel417('#5e5038', '#3a3122', null, 0), ringM = flatM('#fff7e4'); hairIn.side = THREE.BackSide;
    const red = cel417('#d8323c', '#6d0f17', '#a82029', .5, gbKnit()), redD = cel417('#b8242e', '#4d0a10', null, .4);
    const WO = tkFabric('#9b8f7f', 8811, { stains: 5, fade: 12, seams: [128, 384] }), coat = cel417('#a39684', '#4a4237', '#776c5d', .5, WO), coatD = cel417('#8a7e6d', '#3a332a', '#61574a', .4, WO);
    const coatIn = cel417('#6e6457', '#2d2821', null, 0, WO); coatIn.side = THREE.BackSide;
    const black = cel417('#24232a', '#08080b', '#16161a', .8), leather = cel417('#2a2629', '#0a0809', '#1a1718', 1.2), silver = cel417('#dfe3e8', '#71767e', null, 1);
    // ---- head and face
    o.head = gkHead(mk, D, skin, { chin: .32, chinP: 1.7, chinDrop: .05, chinFwd: .014, cheek: 0, crown: .02, back: .05 });
    gkFaceMesh(o, D, gkFaceMats({ iris: ['#2f3f4f', '#8fb0c4'], lip: '#b25b6e', lipHi: '#e6a1b2', brow: '#efe4d0' }));
    o.FS = { R: .029, H: 1.18, ex: .062, tilt: .05, almond: .3, lid: .22, iris: .78, hl: 2, lashW: [.005, .012], wing: [.3, .25], flicks: 2, lower: 3,
      brow: { y: .077, len: 1.1, thick: .0072, arch: .003, tin: .001, flat: true }, nose: 'tick', mouthW: .95, lipK: 1.1, my: -.094 };
    o.neck = mk.cap(.18, .031, .028, skin);
    for (const sd of [-1, 1]) { const ear = mk.oval(.007, .007, .007, silver, .3); o.head.add(ear); ear.position.set(-.012, sd * D.HY * 1.0, -.07);
      const pearl = mk.oval(.0115, .0115, .013, cel417('#fbf8f2', '#b9b2a8', null, 1.2), .35); o.head.add(pearl); pearl.position.set(-.012, sd * D.HY * 1.02, -.1); }
    // ---- hair: cap with a middle parting, curtain bangs, the gathered side braid over her left shoulder
    const HC = [D.HX * 1.1, D.HY * 1.12, D.HZ * 1.1];
    o.hair = gkCap(mk, hair, HC, (nx, ny, nz) => Math.max(Math.min(nx - .12, .62 - .12 * ny * ny - nz + .25 * Math.max(0, .3 - Math.abs(ny))), lerp(-.55, -.2, clamp((nx + 1) / 1.1, 0, 1)) - nz),
      (x, y, z, nx, ny, nz) => [x * (1 + .05 * Math.max(0, -nx)), y * (1 + .03 * Math.max(0, nz)), z]);
    o.head.add(o.hair); o.hair.position.set(-.004, 0, .004);
    o.part = gkLock(mk, cel417('#5e5038', '#3a3122', null, 0), D, 0, .95, Math.PI * .8, 1.1, .005, 0, 0, 1.11, .3); o.head.add(o.part);
    for (const sd of [-1, 1]) { o.head.add(gkLock(mk, hair, D, sd * .05, 1.15, sd * .95, .55, .05, .012, sd * .05, 1.1, .4)); o.head.add(gkLock(mk, hair, D, sd * .3, 1.2, sd * 1.4, .3, .042, .01, 0, 1.1, .4)); o.head.add(gkLock(mk, hair, D, sd * .7, 1.1, sd * 2.0, .1, .04, .008, 0, 1.1, .4)); }   // the parted front sweeping back
    o.ring = gkRing(o.head, HC, ringM, [[-2.3, -1.5], [-1.3, -.55], [.55, 1.3], [1.5, 2.3]], .7, .011);
    o.curtain = [1, -1].map(() => yuTube(mk, hair, 18, 10, u => { const r = Math.max(.002, .034 * (1 - u) ** .8 * (.6 + .4 * Math.sin(Math.min(1, u * 3) * Math.PI / 2))); return [r * .4, r]; }, .55));
    o.gather = yuTube(mk, hair, 16, 14, u => { const r = .042 - .016 * u; return [r, r * .75]; }, .7);
    o.braid = [0, 1, 2].map(() => yuTube(mk, hair, 60, 10, u => { const r = Math.max(.003, .021 * (1 - .4 * u)); return [r, r * .82]; }, .5));
    o.btie = mk.torus(.016, .006, red, .35); o.tuft = yuTube(mk, hair, 10, 10, u => { const r = .012 + .012 * u - .02 * u * u; return [Math.max(.002, r), Math.max(.002, r * .8)]; }, .5);
    // ---- turtleneck, coat body, lapels, buttons, belt
    o.chest = gkTorso(mk, coat, { waist: 1.05, bust: 1, scale: [1.1, 1.08, 1] });
    o.turtle = mk.tube(.045, .05, .07, cel417('#efe8da', '#8f877a', null, .3, gbKnit()), .6); o.chest.add(o.turtle); o.turtle.position.set(.004, 0, .22);
    for (const sd of [-1, 1]) {
      const lap = mk.rbox(.012, .06, .16, .006, coatD, .5, (x, y, z) => [x, y * (1 - .5 * Math.max(0, -z / .08)), z]); o.chest.add(lap); lap.position.set(.098, sd * .052, .14); lap.rotation.set(sd * .42, -.18, 0);
      const notch = mk.rbox(.012, .05, .04, .005, coatD, .5); o.chest.add(notch); notch.position.set(.09, sd * .085, .225); notch.rotation.set(-sd * .6, -.3, 0);
      for (let i = 0; i < 3; i++) { const z = .06 - i * .075, b = mk.oval(.009, .009, .006, black, .35); o.chest.add(b); b.position.set(gkTorsoFront({ waist: 1.05, scale: [1.1] }, z, sd * .045) + .006, sd * .045, z); b.rotation.y = Math.PI / 2; }
    }
    o.belt = mk.torus(.1, .012, coatD, .4); o.chest.add(o.belt); o.belt.position.set(0, 0, -.17); o.belt.scale.set(.95, 1.1, 1);
    o.buckleKnot = mk.oval(.02, .022, .018, coatD, .4); o.chest.add(o.buckleKnot); o.buckleKnot.position.set(.085, -.05, -.17);
    o.beltEnds = [0, 1].map(() => yuTube(mk, coatD, 8, 6, u => [.014, .004], .35));
    o.pelvis = mk.oval(.112, .148, .11, black, .8, (x, y, z) => [x * (1 + .06 * Math.max(0, -x / .112)), y * (1 - .1 * Math.max(0, z / .11)), z]);
    const CC = 27, CR = 12;
    o.skirt = gkSheet(mk, coat, coatIn, CC, CR, .7);
    o.skirtHem = yuTube(mk, coatD, CC * 2, 6, () => [.006, .006], .3);
    o.placket = [0, 1].map(() => yuTube(mk, coatD, CR, 6, () => [.007, .007], .3));
    // ---- scarf: wraps, knot, two live tails
    o.wrap1 = mk.torus(.075, .028, red, .55); o.wrap2 = mk.torus(.068, .024, red, .5);
    o.knot = mk.oval(.034, .03, .032, red, .5);
    o.stails = [0, 1].map(() => yuTube(mk, red, 16, 8, u => [.036 * (1 - .15 * u), .011], .5));
    o.fringe = [0, 1].map(() => [0, 1, 2, 3].map(() => yuTube(mk, redD, 4, 5, u => [.004 * (1 - u * .5), .004], .25)));
    // ---- the shoulder bag (strap from her right shoulder, the bag at her right hip, swings on a spring)
    o.bag = mk.rbox(.06, .24, .19, .02, leather, .8, (x, y, z) => [x * (1 - .25 * Math.max(0, z / .095)), y * (1 - .06 * Math.max(0, -z / .095)), z]);
    o.flap = mk.rbox(.012, .23, .11, .006, leather, .5); o.bag.add(o.flap); o.flap.position.set(.032, 0, .045);
    o.clasp = mk.rbox(.008, .03, .016, .003, silver, .3); o.bag.add(o.clasp); o.clasp.position.set(.04, 0, -.01);
    tkDecal(o.bag, texCanvas(256, 200, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(200,190,180,.35)'; c.lineWidth = 3; c.setLineDash([7, 6]); c.strokeRect(12, 12, w - 24, h - 24); }), .23, .18, [.0305, 0, 0]);
    o.strap = yuTube(mk, leather, 16, 6, () => [.01, .0035], .35);
    // ---- arms (coat sleeves), legs (slim trousers), ankle boots
    for (const s of ['L', 'R']) {
      o['shp' + s] = mk.oval(.054, .054, .05, coat, .7); o['ua' + s] = mk.cap(.29, .052, .047, coat); o['fa' + s] = mk.cap(.25, .046, .04, coat);
      o['cuf' + s] = mk.torus(.039, .011, coatD, .4);
      gkHands(o, mk, s, skin);
      o['tg' + s] = mk.cap(.4, .064, .05, black); o['sh' + s] = mk.cap(.32, .046, .038, black);
      o['bs' + s] = mk.cap(.1, .046, .045, black); o['bsR' + s] = mk.torus(.046, .007, cel417('#34333a', '#101013', null, .5), .3);
      o['ft' + s] = mk.oval(.116, .046, .04, black, .85, (x, y, z) => [x, y * (1 - .3 * Math.max(0, x / .116)), z < 0 ? z * .6 : z * (.92 - .5 * Math.max(0, x / .116))], [.05, 0, -.026]);
      const so = mk.rbox(.23, .09, .016, .006, cel417('#3a383c', '#111013', null, .3), .5); o['ft' + s].add(so); so.position.set(.05, 0, -.052);
      const hl = mk.rbox(.04, .06, .045, .006, cel417('#3a383c', '#111013', null, .3), .5); o['ft' + s].add(hl); hl.position.set(-.035, 0, -.05);
    }
    o.phone = gkPhone(mk, '#c9c4bb', 41);
    // ---------------------------------------------------------------- per frame
    return (J, t) => {
      gkFeminine(J, .018);
      a._t = t;
      const lv = a.live || {}, H = gkHistory(a, J, t);
      place(o.head, J.hc, J.Mh);
      gkFace(o.face, o.FS, a.face || 'half, level, smile', lv);
      segPlace(o.neck, J.neck.clone().sub(ap(J.Mc, 0, 0, .04)), J.hc.clone().add(ap(J.Mh, 0, 0, -D.HZ * .55)));
      place(o.chest, J.hip.clone().add(ap(J.Mc, 0, 0, .245)), J.Mc);
      place(o.pelvis, J.hip, J.Mp);
      const cols = Jh => gkHeadCols(Jh, D.HY * 1.08, [{ k: 'c', a: Jh.hip.clone().add(ap(Jh.Mc, .02, 0, .2)), b: Jh.neck.clone().add(ap(Jh.Mc, .02, 0, -.07)), r: .135 }]);
      // curtain bangs
      o.curtain.forEach((c, k) => { const sd = k ? -1 : 1;
        c.update(gkSim(H, { anchor: Jh => gkHpt(Jh, .11, sd * .12, .15), frame: Jh => Jh.Mh, rest: [V3(.05, sd * .45, -1), V3(0, sd * .22, -1), V3(-.02, sd * .08, -1), V3(.02, 0, -1), V3(.03, -sd * .05, -1)].map(q => q.normalize()),
          seg: [.07, .06, .055, .05, .045], k0: 320, k1: 160, c: 13, g: [0, .1, .2, .3, .4], lim: .4, cols: Jh => [{ k: 's', c: Jh.hc, r: D.HY * 1.12 }, { k: 's', c: Jh['sh' + (k ? 'R' : 'L')], r: .06 }] })); });
      // the gathered hair and the braid (over her left shoulder)
      const ANC = [-.03, D.HY * .88, -.16];
      o.gather.update([gkHpt(J, -.15, -.05, -.07), gkHpt(J, -.13, .07, -.12), gkHpt(J, -.08, .15, -.15), gkHpt(J, ...ANC)]);
      const bx = gkSim(H, { anchor: Jh => gkHpt(Jh, ...ANC), frame: Jh => Jh.Mc, rest: [V3(.15, .55, -1), V3(.45, .35, -.8), V3(.7, -.05, -1), V3(.6, -.12, -1), V3(.4, -.08, -1), V3(.2, -.04, -1), V3(.08, 0, -1), V3(0, 0, -1)].map(q => q.normalize()),
        seg: .055, k0: 260, k1: 100, c: 12, g: [0, .25, .35, .45, .55, .65, .7, .72], lim: .7, cols });
      const bc = gkCurve(bx, 60);
      o.braid.forEach((s2, k) => s2.update(gkCork(bc.slice(0, 54), 60, 9, .013, k * 2 * Math.PI / 3)));
      const tieAt = bc[53], tdir = d0(bc[57].clone().sub(bc[50]));
      o.btie.position.copy(tieAt); o.btie.quaternion.setFromUnitVectors(ZUP, tdir);
      o.tuft.update([tieAt, bc[56], bc[59], bc[59].clone().addScaledVector(tdir, .03)]);
      // coat skirt (open at the front), placket edges
      const g2 = gkDrape(J, H, a, { an0: .3, an1: 2 * Math.PI - .3, cols_n: CC, rows: CR, seg: .052, ring: [.094, .108, .085], flare: q => .12 + .07 * q, pleat: [.006, 4], pleatP: 2, lag: 6, t, thighR: .09 });
      o.skirt.update(g2); o.skirtHem.update(g2.map(c => c[CR - 1])); o.placket[0].update(g2[0]); o.placket[1].update(g2[CC - 1]);
      // belt ends hang from the knot
      o.beltEnds.forEach((e, k) => e.update(gkSim(H, { anchor: Jh => Jh.hip.clone().add(ap(Jh.Mc, .1, -.05 + k * .015, .072)), frame: Jh => Jh.Mp, rest: [V3(.25, -.1 + k * .2, -1), V3(.1, 0, -1), V3(0, 0, -1)].map(q => q.normalize()),
        seg: .05, k0: 200, k1: 120, c: 9, g: [.3, .5, .6], lim: .8, cols: Jh => [{ k: 's', c: Jh.hip, r: .14 }, { k: 'c', a: Jh['hj' + (k ? 'L' : 'R')], b: Jh['kn' + (k ? 'L' : 'R')], r: .08 }] })));
      // scarf
      const nb = J.neck.clone().add(ap(J.Mc, .0, 0, -.03));
      o.wrap1.position.copy(nb); o.wrap1.quaternion.setFromRotationMatrix(mul(J.Mc, Ry(-.18))); o.wrap1.scale.set(1.1, 1.05, 1);
      o.wrap2.position.copy(nb.clone().add(ap(J.Mc, .005, 0, .04))); o.wrap2.quaternion.setFromRotationMatrix(mul(J.Mc, Ry(.12), Rx(.08)));
      const kp = J.neck.clone().add(ap(J.Mc, .1, .045, -.06)); o.knot.position.copy(kp); o.knot.quaternion.setFromRotationMatrix(J.Mc);
      o.stails.forEach((st, k) => { const sy = k ? -.02 : .03;
        const x = gkSim(H, { anchor: Jh => Jh.neck.clone().add(ap(Jh.Mc, .11, .045 + sy, -.08)), frame: Jh => Jh.Mc, rest: [V3(.3, sy * 3, -1), V3(.12, 0, -1), V3(.06, 0, -1), V3(.03, 0, -1), V3(0, 0, -1)].map(q => q.normalize()),
          seg: k ? .055 : .065, k0: 240, k1: 110, c: 11, g: [.2, .35, .5, .6, .65], lim: .7, cols: Jh => [{ k: 'c', a: Jh.hip.clone().add(ap(Jh.Mc, .03, 0, .15)), b: Jh.neck.clone().add(ap(Jh.Mc, .03, 0, -.08)), r: .135 }] });
        st.update(x); const end = x[x.length - 1], ed = d0(end.clone().sub(x[x.length - 2])), sid = d0(ap(J.Mc, 0, 1, 0).addScaledVector(ed, -ap(J.Mc, 0, 1, 0).dot(ed)));
        o.fringe[k].forEach((f, i) => { const b0 = end.clone().addScaledVector(sid, (i - 1.5) * .02); f.update([b0, b0.clone().addScaledVector(ed, .014), b0.clone().addScaledVector(ed, .028).addScaledVector(sid, (i - 1.5) * .003)]); }); });
      // bag on its strap: a 1-node spring from the right shoulder, held out of the hip and thigh
      const bagX = gkSim(H, { anchor: Jh => Jh.shR.clone().add(ap(Jh.Mc, -.01, .02, .05)), frame: Jh => Jh.Mc, rest: [V3(.02, -.12, -1).normalize()], seg: .52, k0: 90, k1: 90, c: 6, g: [.5], lim: .5,
        cols: Jh => [{ k: 's', c: Jh.hip.clone().add(ap(Jh.Mp, 0, -.06, 0)), r: .19 }, { k: 'c', a: Jh.hjR, b: Jh.knR, r: .12 }] })[1];
      const sAnchor = J.shR.clone().add(ap(J.Mc, -.01, .02, .05)), up = d0(sAnchor.clone().sub(bagX)), side = d0(ap(J.Mc, 0, -1, 0).addScaledVector(up, -ap(J.Mc, 0, -1, 0).dot(up))), fw = up.clone().cross(side).normalize();
      place(o.bag, bagX.clone().addScaledVector(up, -.08), new THREE.Matrix4().makeBasis(side, fw.clone().negate(), up));
      o.strap.update([sAnchor.clone().addScaledVector(ap(J.Mc, 0, 0, 1), .01), sAnchor.clone().lerp(bagX, .5).addScaledVector(side, .045), bagX.clone().addScaledVector(fw, .12), bagX.clone().addScaledVector(fw, .11).addScaledVector(up, -.05)]);
      // limbs
      for (const [s, sd] of [['L', 1], ['R', -1]]) {
        const sh = J['sh' + s], el = J['el' + s], wr = J['wr' + s], d = d0(wr.clone().sub(el));
        place(o['shp' + s], sh.clone().add(ap(J.Mc, 0, -sd * .004, 0)), J.Mc);
        segPlace(o['ua' + s], sh, el); segPlace(o['fa' + s], el, wr);
        o['cuf' + s].position.copy(wr.clone().addScaledVector(d, -.035)); o['cuf' + s].quaternion.setFromUnitVectors(ZUP, d);
        poseHand(o, s, sd, J, d);
        segPlace(o['tg' + s], J['hj' + s], J['kn' + s]);
        const shin = d0(J['an' + s].clone().sub(J['kn' + s]));
        segPlace(o['sh' + s], J['kn' + s], J['an' + s].clone().addScaledVector(shin, -.012));
        segPlace(o['bs' + s], J['an' + s].clone().addScaledVector(shin, -.1), J['an' + s]); o['bsR' + s].position.copy(J['an' + s].clone().addScaledVector(shin, -.1)); o['bsR' + s].quaternion.setFromUnitVectors(ZUP, shin);
        place(o['ft' + s], J['an' + s].clone().add(V3(0, 0, -.022)), tkFeetBasis(J));
      }
      o.phone.visible = !!a.phone; if (a.phone) gkPhonePlace(o.phone, o, 'R', -1);
      return J;
    };
  }, { id, home: opt.home, keys: opt.keys, scale: opt.scale ?? .96 });
  a.face = 'half, level, smile'; a.live = {}; a.phone = false;
  if (!opt.keys) KEYS[id] = [[0, GB_POSE.stand]];
  return a;
}
function gbKnit() { return GB_KNIT || (GB_KNIT = texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#eeeeee'; c.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 16) for (let y = 0; y < h; y += 10) { c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 2, y); c.lineTo(x + 8, y + 9); c.lineTo(x + 14, y); c.stroke(); }
  for (let x = 0; x < w; x += 16) { c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(x, 0, 2, h); } })); }
let GB_KNIT = null;
