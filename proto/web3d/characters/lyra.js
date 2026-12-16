// lyra: alien pilot, the team's driver (BIBLE §5, "she"). Design sheet:
// role: the fastest thing on screen; terse and teasing; catches without looking, a cup always in hand; flies Nox's ship from Part 9 on.
// centre of gravity: high and light, over the balls of the feet; she leans back with the weight on one hip, then moves before anyone else.
// proportions: 1.04 x Kirito's rig (a touch taller), slim and lean: narrow shoulders, small waist, long thin limbs, a LONG neck (the head rides
//   .045 above the rig head point), a small narrow head that tapers to a pointed chin, five swept-back head fins (one crest, two temple, two nape).
// silhouette at thumbnail: a thin upright line crowned by a backward-swept fan of fins; the bulky bomber jacket ends at the waist,
//   so the long legs read; apart from Kirito (round head) and Kael (giant) by the fins and the neck.
// colour: pale lilac-grey skin, darker violet fins; a faded teal jacket with a cream shearling collar; gold irises; a pewter wing badge.
// expression: almond eyes with gold irises under thin mobile brows, lids at a lazy third (teasing), a one-sided smirk by default; two short
//   violet stripes under each eye (her species' markings). anger = brows down and the lids narrow; surprise = brows up, eyes wide, small 'o'.
// garment: a battered teal bomber over the grey prison jumpsuit: front left open over the grey suit (zip line), ribbed waistband,
//   jacket sleeves rolled to the elbow (thick roll), the jumpsuit sleeve pushed up to mid-forearm, bare wrists; a name tape on the right chest,
//   a worn pewter wing badge (one wing tip chipped) on the left chest, a big faded emblem patch on the back (an invented swallow over a ring);
//   slim grey legs into tall flight boots with a strap.
// material response: matte skin, faded stained cotton twill (the jacket), soft shearling, dull pewter, scuffed leather boots, chipped enamel cup.
// signature gesture: a cup in one hand (a.cup = 'L' | 'R' | null), the other hand flicks a bolt; a blind catch; walk: long quick strides,
//   hips loose, almost no arm swing on the cup side.
// Contract: lyra417(id = 'LY', { home, keys, scale }) -> tkActor; a.face = 'eyes, brows, mouth' (as tkFace: normal|rage|wide|closed|happy,
//   level|frown|raised|sad, dash|o|shout|grim|zigzag|smile|smirk), a.live = { open, blink, brow, gaze }; a.cup = 'L' | 'R' | null.
//   The head sits above the rig head point: for cameras use lyraHead(a) (world centre of her head), not W.hc.

const LYRA_FACE = [flatM('#f6f0f4'), flatM('#100a16'), flatM('#4a1f33'), flatM('#d8a63a'), flatM('#6c5888')];   // sclera, ink, mouth, gold iris, markings
function lyraHead(a) { return a.o.head.getWorldPosition(V3()); }
function lyra417(id = 'LY', opt = {}) {
  const a = tkActor((o, mk) => {
    const skin = cel417('#ad9fbb', '#47395a', '#7a6c8f', .7), fin = cel417('#7a6696', '#2a1f3c', '#54446e', .6);
    const T = tkFabric('#8d939b', 515, { stains: 18, fade: 10, seams: [256] });
    const suit = cel417('#a1a7b0', '#4d535d', '#777d87', .8, T), suitD = cel417('#7b818b', '#373c45', '#585e68', .6, T);
    const JT = tkFabric('#2f7a78', 516, { stains: 26, fade: 36, stain: '30,24,18', seams: [180, 330] });
    const jacket = cel417('#3d8a86', '#123a3a', '#25605d', .7, JT), jacketD = cel417('#2b6966', '#0b2828', '#1b4a48', .5, JT);
    const shear = cel417('#ddd2bb', '#6e6250', '#a89c86', .5), pewter = cel417('#aeb2b6', '#454a52', '#7d838a', .9);
    const boot = cel417('#4a3a2e', '#140e0a', '#2e241c', .5), strap = cel417('#2a201a', '#0a0705', null, .3);
    // ---- head: small, narrow, tall; a sloped back skull and a tapering pointed chin
    const HX = R_HEAD * .8, HY = R_HEAD * .72, HZ = R_HEAD * .92;
    o.head = mk.oval(HX, HY, HZ, skin, 1, (x, y, z) => { const k = Math.max(0, -z / HZ), up = Math.max(0, z / HZ); return [x + .012 * k - .03 * up * up, y * (1 - .38 * k * k), z * (1 + .06 * k)]; });
    o.face = new THREE.Mesh(new THREE.BufferGeometry(), LYRA_FACE); o.head.add(o.face); o.face.scale.set(HX / R_HEAD * 1.03, HY / R_HEAD * 1.04, HZ / R_HEAD * 1.02);
    // ---- fins: one blade shape (a swept, tapering curve), extruded thin; crest, temples, nape
    const finShape = new THREE.Shape(); finShape.moveTo(.07, 0); finShape.bezierCurveTo(.02, .09, -.14, .1, -.32, .045); finShape.bezierCurveTo(-.2, .0, -.12, -.03, -.08, -.04); finShape.lineTo(.07, 0);   // a broad leaf blade, tip swept back and down
    const finGeo = k => { const G = new THREE.ExtrudeGeometry(finShape, { depth: .012, bevelEnabled: true, bevelThickness: .004, bevelSize: .004, bevelSegments: 2, curveSegments: 14 });
      G.translate(0, 0, -.006); G.rotateX(Math.PI / 2); G.scale(k, k, k); G.computeVertexNormals(); return G; };
    o.fins = [];
    const addFin = (k, pos, rot) => { const m = mk.geom(finGeo(k), fin, .6); o.head.add(m); m.position.set(...pos); m.rotation.set(...rot, 'ZXY'); o.fins.push(m); return m; };
    addFin(1.25, [.0, 0, HZ * .82], [0, .1, 0]);
    for (const sd of [-1, 1]) { addFin(1.05, [-.01, sd * HY * .58, HZ * .6], [-sd * .32, .16, -sd * .06]); addFin(.8, [-.05, sd * HY * .74, HZ * .18], [-sd * .62, .26, -sd * .1]); }
    o.neck = mk.cap(.25, .05, .043, skin);
    o.throat = mk.oval(.012, .02, .03, skin, .3);
    // ---- torso: slim jumpsuit top under a short bomber jacket (rounded box, waist ends in a ribbed band)
    o.chest = mk.rbox(.22, .29, .56, .08, suit, 1, (x, y, z) => { const u = Math.max(0, (z + .28) / .56); return [x, y * (.78 + .26 * u ** 1.3), z]; });
    o.jacket = mk.rbox(.25, .32, .43, .09, jacket, 1, (x, y, z) => { const u = Math.max(0, (z + .215) / .43); return [x * (1 + .04 * u), y * (.86 + .18 * u ** 1.2), z]; });
    o.front = mk.rbox(.012, .07, .36, .005, suit, .5); o.jacket.add(o.front); o.front.position.set(.122, -.01, .01);   // the open front: grey suit and zip
    o.zipJ = mk.rbox(.006, .008, .34, .003, suitD, 0); o.front.add(o.zipJ); o.zipJ.position.set(.006, .0, 0);
    for (const sd of [-1, 1]) { const ed = mk.rbox(.016, .022, .38, .006, jacketD, .5); o.jacket.add(ed); ed.position.set(.124, -.01 + sd * .044, .0); ed.rotation.x = sd * .05; }
    o.collar = mk.torus(.09, .024, shear, .5, Math.PI * 2 - 1.1); o.jacket.add(o.collar); o.collar.position.set(-.008, 0, .215); o.collar.scale.set(1.12, 1.3, 1.1); o.collar.rotation.set(0, .2, .55, 'YXZ');   // open at the front
    o.band = mk.torus(.105, .022, jacketD, .45); o.jacket.add(o.band); o.band.position.z = -.2; o.band.scale.set(1.05, 1.32, 1);
    tkDecal(o.jacket, texCanvas(256, 80, (c, w, h) => { c.fillStyle = '#d7d0bf'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(40,30,20,.6)'; c.setLineDash([6, 5]); c.lineWidth = 3; c.strokeRect(5, 5, w - 10, h - 10);
      c.setLineDash([]); c.fillStyle = '#20323a'; c.font = '900 50px "DejaVu Sans Mono", monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('LYRA', w / 2, h / 2 + 2);
      c.fillStyle = 'rgba(60,40,20,.25)'; c.beginPath(); c.ellipse(w * .75, h * .6, 30, 16, .3, 0, 7); c.fill(); }), .09, .028, [.134, -.075, .11]);
    tkDecal(o.jacket, texCanvas(256, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = 'rgba(214,190,120,.92)'; c.beginPath(); c.arc(w / 2, h / 2, 118, 0, 7); c.fill();
      c.strokeStyle = 'rgba(60,40,30,.8)'; c.lineWidth = 5; c.setLineDash([9, 7]); c.beginPath(); c.arc(w / 2, h / 2, 110, 0, 7); c.stroke(); c.setLineDash([]);
      c.strokeStyle = '#7a2c2a'; c.lineWidth = 9; c.beginPath(); c.ellipse(w / 2, h * .62, 84, 26, -.2, 0, 7); c.stroke();   // the ring
      c.fillStyle = '#21323d'; c.beginPath(); c.moveTo(40, 120); c.quadraticCurveTo(110, 80, 128, 112); c.quadraticCurveTo(150, 70, 222, 64); c.quadraticCurveTo(170, 108, 150, 130);
      c.lineTo(176, 176); c.lineTo(132, 140); c.quadraticCurveTo(90, 132, 40, 120); c.fill();   // the swallow
      const r = rng(9); for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(255,255,255,${r() * .35})`; c.fillRect(r() * w, r() * h, 2 + r() * 6, 1 + r() * 2); } }), .2, .2, [-.13, 0, .06], [Math.PI / 2, 0, -Math.PI / 2]);
    // the wing badge: a single swept wing on a dot, one wing tip chipped off
    { const S = new THREE.Shape(); S.moveTo(-.006, -.006); S.quadraticCurveTo(.02, .0, .045, .016); S.lineTo(.04, .006); S.lineTo(.03, .004); S.lineTo(.034, -.002); S.quadraticCurveTo(.012, -.008, -.006, -.012); S.lineTo(-.006, -.006);
      const G = new THREE.ExtrudeGeometry(S, { depth: .004, bevelEnabled: false }); G.rotateX(Math.PI / 2).rotateZ(Math.PI / 2);
      G.scale(1.6, 1.6, 1.6); o.badge = mk.geom(G, pewter, .25); o.jacket.add(o.badge); o.badge.position.set(.127, .085, .11); o.badge.rotation.x = -.18;
      const dot = mk.geom(new THREE.CylinderGeometry(.009, .009, .005, 16).rotateZ(Math.PI / 2), pewter, .25); o.badge.add(dot); dot.position.set(0, -.016, 0); dot.scale.setScalar(1.5); }
    o.pelvis = mk.oval(.11, .135, .11, suit, .8);
    for (const s of ['L', 'R']) {
      o['shp' + s] = mk.oval(.07, .068, .058, jacket, .8);
      o['ua' + s] = mk.cap(.26, .054, .05, jacket); o['roll' + s] = mk.torus(.05, .022, jacketD, .45);
      o['sl' + s] = mk.cap(.12, .043, .04, suit); o['fa' + s] = mk.cap(.27, .036, .029, skin);
      buildHand(o, s, skin, skin, (l, a1, b1, m) => mk.cap(l * 1.08, a1 * .92, b1 * .92, m), (a1, b1, c1, m, ol, sq, off) => mk.oval(a1 * .95, b1 * .9, c1 * .95, m, .78, sq, off)); o['gcf' + s].visible = false;
      o['tg' + s] = mk.cap(.4, .07, .058, suit); o['sh' + s] = mk.cap(.38, .055, .046, suit);
      o['bt' + s] = mk.cap(.2, .056, .058, boot); o['bs' + s] = mk.torus(.06, .011, strap, .35);
      o['ft' + s] = mk.oval(.135, .045, .042, boot, .85, (x, y, z) => [x, y * (1 - .3 * Math.max(0, x / .135)), z < 0 ? z * .8 : z * (.85 - .35 * Math.max(0, x / .135))], [.055, 0, -.028]);
    }
    // ---- the cup: a chipped enamel tin mug with a dark rim and a loop handle
    o.cup = new THREE.Group(); scene.add(o.cup);
    { const enamel = cel417('#ded9cc', '#6a6658', '#a8a496', .5, tkPlate('#ded9cc', 77, { chips: 30 }));
      const body = mk.tube(.048, .043, .11, enamel, .55); o.cup.add(body); body.position.z = -.055;
      const band = mk.tube(.0485, .0475, .022, cel417('#c4552c', '#4a160a', null, .3), 0); o.cup.add(band); band.position.z = .01;
      const rim = mk.torus(.048, .006, cel417('#2e3e52', '#0c1018', null, .3), .25); o.cup.add(rim); rim.position.z = .055;
      const hdl = mk.torus(.03, .008, enamel, .3, Math.PI * 1.2); o.cup.add(hdl); hdl.rotation.set(Math.PI / 2, 0, Math.PI * .4, 'XYZ'); hdl.position.set(-.046, 0, .0); }
    return (J, t) => {
      const lv = a.live || {};
      place(o.head, J.hc.clone().add(ap(J.Mh, .012, 0, .045)), J.Mh);
      tkFace(o.face, { eyeR: .03, eyeH: .72, eyeX: .062, eyeY: .03, pupil: .58, iris: 3, sclera: 0, brow: .03, browY: .078, browC: 1, browW: .85, mouthY: -.088, mouthW: .034, mouthC: 2, lids: .33, lidW: 1.1, lw: .016,
        extra: (F, { e }) => { for (const sd of [-1, 1]) for (const k of [0, 1]) F.stroke([[sd * (.05 + k * .014), -.006 - k * .004], [sd * (.058 + k * .016), -.028 - k * .004]], .006, .004, 4, .0048);
          F.stroke([[.004, -.045], [.0, -.058]], .006, .006, 1, .0046);
          if (e !== 'closed') for (const sd of [-1, 1]) { const x0 = sd * (.062 + .03), y0 = .03 + .02; F.stroke([[x0 - sd * .006, y0 - .004], [x0 + sd * .008, y0 + .008]], .007, .003, 1, .0049); F.stroke([[x0 - sd * .002, y0 - .012], [x0 + sd * .014, y0 - .006]], .006, .003, 1, .0049); } } }, a.face || 'normal, level, smirk', lv);
      segPlace(o.neck, J.neck.clone().sub(ap(J.Mc, 0, 0, .05)), J.hc.clone().add(ap(J.Mh, 0, 0, .045 - HZ * .55)));
      place(o.throat, J.neck.clone().lerp(J.hc, .55).add(ap(J.Mh, .03, 0, 0)), J.Mh);
      place(o.chest, J.hip.clone().add(ap(J.Mc, 0, 0, .23)), J.Mc); place(o.jacket, J.hip.clone().add(ap(J.Mc, 0, 0, .3)), J.Mc); place(o.pelvis, J.hip, J.Mp);
      for (const [s, sd] of [['L', 1], ['R', -1]]) {
        const sh = J['sh' + s], el = J['el' + s], wr = J['wr' + s], d = d0(wr.clone().sub(el)), u = d0(el.clone().sub(sh));
        place(o['shp' + s], sh.clone().add(ap(J.Mc, 0, sd * .012, .008)), J.Mc);
        segPlace(o['ua' + s], sh, el); segPlace(o['fa' + s], el, wr); segPlace(o['sl' + s], el.clone().addScaledVector(d, -.01), wr);
        o['roll' + s].position.copy(el.clone().addScaledVector(u, -.012)); o['roll' + s].quaternion.setFromUnitVectors(ZUP, u.clone().add(d).normalize());
        poseHand(o, s, sd, J, d);
        segPlace(o['tg' + s], J['hj' + s], J['kn' + s]); segPlace(o['sh' + s], J['kn' + s], J['an' + s]);
        const sd2 = d0(J['kn' + s].clone().sub(J['an' + s]));
        segPlace(o['bt' + s], J['an' + s].clone().addScaledVector(sd2, -.02), J['kn' + s]);
        o['bs' + s].position.copy(J['an' + s].clone().addScaledVector(sd2, .1)); o['bs' + s].quaternion.setFromUnitVectors(ZUP, sd2);
        place(o['ft' + s], J['an' + s].clone().add(V3(0, 0, -.026)), tkFeetBasis(J));
      }
      o.cup.visible = a.cup === 'L' || a.cup === 'R';
      if (o.cup.visible) { const s = a.cup, sd = s === 'L' ? 1 : -1, wr = J['wr' + s], X = d0(wr.clone().sub(J['el' + s]));
        let Z = ap(J.Mc, 0, sd, 0); Z.addScaledVector(X, -Z.dot(X)); d0(Z);
        o.cup.position.copy(wr.clone().addScaledVector(X, .065).addScaledVector(Z, -.045)); o.cup.quaternion.setFromRotationMatrix(mul(J.Y, Rz(sd * 1.9))); }
      return J;
    };
  }, { id, home: opt.home, keys: opt.keys, scale: opt.scale ?? 1.04 });
  a.face = 'normal, level, smirk'; a.live = {}; a.cup = null;
  if (!opt.keys) KEYS[id] = [[0, tkAt(0, { hy: .025, roll: -.03, LF: [.06, .1], RF: [-.1, -.09], LH: [.06, .22, .7], RH: [.06, -.22, .7], cL: .3, cR: .35 })]];
  return a;
}
