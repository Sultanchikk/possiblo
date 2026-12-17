// girl_class: the classmate in the school corridor (monk_crush c03_s016, c03_s018, BIBLE §5 `girl_class`). Design sheet (STUDIO417):
// role: a sunny classmate who says "hi" with a small wave and keeps smiling at the vending machine Kirito dove behind. Silent, unbothered.
// centre of gravity: light, a little forward, on the balls of her feet; she leans in a touch when she waves.
// proportions: 0.92 x Kirito's rig; a round soft face (.9/.88/.9 of R_HEAD) with full cheeks and a small chin; slim, short torso, long legs.
// silhouette at thumbnail: a SHORT LAYERED cut with real volume (a rounded crown, pointed layers at the jaw and nape) + one ahoge antenna
//   strand on top, a backpack on her back, a pleated knee skirt; the GREEN hair clip and ribbon tie are her only colour accent.
// colour: dark skin; cocoa-brown hair (its own value against the dark face) with a warm angel ring; a white shirt, a navy knit sweater
//   vest, a grey plaid pleated skirt, navy knee socks, black loafers; a grey backpack with a white star charm; green clip + ribbon tie.
// expression range: round bright eyes (deep green irises, two highlights), soft medium brows with a gentle upward inner tilt (friendly),
//   a small mouth with a soft lower lip; eyes normal|wide|half|closed|happy|blank|rage, mouths dash|smile|grin|smirk|o|talk|pout|laugh|zigzag.
// garment construction: the vest: rib-knit body with a V-neck and ribbed hem over the shirt (collar points out over the vest, cuffs at
//   the wrists); a green ribbon bow at the collar; the skirt: 20 knife pleats, a live drape; the backpack: padded shell with a zip,
//   two shoulder straps, a top loop, and a live keychain charm on a spring; knee socks with a ribbed top; penny loafers.
// material response: matte skin; knit ribs; cotton; poly-plaid pleats; nylon backpack with a soft sheen; the clip a glossy plastic.
// signature gesture: the small hand-at-the-shoulder wave (wrist rocking, palm out) with a head tilt; walk rhythm: brisk light steps.
//
// Contract: girlClass417(id = 'GC', { home, keys, scale }) -> tkActor; a.face = 'eyes, brows, mouth'; a.live = { blink, gaze, browL, browR,
//   open, blush }; girlClassHead(a) = world head centre. Poses (home frame): GC_POSE.stand, GC_POSE.wave(k) (k = 0..1 wrist rock),
//   GC_POSE.waveL(k) (the same wave with her left hand), GC_POSE.straps (both thumbs under the backpack straps).
// Include after characters/tartarus417_kit.js, characters/yuna.js, characters/girl417_kit.js.

function girlClassHead(a) { return a.o.head.getWorldPosition(V3()); }
const GC0 = { hz: .9, hy: -.018, roll: .04, hr: -.06, hyw: 0, LF: [.08, .085], RF: [-.01, -.1], LH: [.07, .17, .73], RH: [.09, -.16, .74], cL: .45, cR: .4, poleL: [-.4, .8, -.3], poleR: [-.4, -.8, -.3], idle: 1, calm: 1 };
const GC_POSE = {
  stand: P(GC0),
  // the same wave with the left hand (for a camera on her right: the raised hand stays clear of her face)
  waveL: (k = 0) => P({ ...GC0, lean: .05, hr: .1, hp: .02, LH: [.16, .4 - .06 * k, 1.44], cL: .12, prL: -1.25 - .3 * k, poleL: [-.1, .5, -1], wfL: -.1 + .3 * k, RH: [.06, -.14, .8], cR: .55 }),
  straps: P({ ...GC0, LH: [.15, .085, 1.07], RH: [.15, -.085, 1.07], cL: .8, cR: .8, poleL: [-.3, .6, -1], poleR: [-.3, -.6, -1], prL: -.6, prR: -.6 }),
  wave: (k = 0) => P({ ...GC0, lean: .05, hr: -.12, hp: .02, RH: [.16, -.4 + .06 * k, 1.44], cR: .12, prR: -1.25 - .3 * k, poleR: [-.1, -.5, -1], wfR: -.1 + .3 * k, LH: [.06, .14, .8], cL: .55 }),
};
function girlClass417(id = 'GC', opt = {}) {
  const D = { HX: R_HEAD * .9, HY: R_HEAD * .88, HZ: R_HEAD * .9 };
  const a = tkActor((o, mk) => {
    const skin = cel417('#17161d', '#0b0c14', null, 1);
    const hair = cel417('#76604f', '#2a1d14', '#523f31', 1.15), ringM = flatM('#ffe9d6');
    const green = cel417('#28b46e', '#0e5532', '#1d8a53', .8);
    const KN = gcKnit(), navy = cel417('#2c3557', '#0d1122', '#1c2340', .5, KN), navyD = cel417('#232a47', '#090c18', null, .4, KN);
    const white = cel417('#f2f2ee', '#9da1aa', '#ccced3', .4), sock = cel417('#25294a', '#0b0d1c', null, .3);
    // ---- head and face
    o.head = gkHead(mk, D, skin, { chin: .22, chinP: 2.1, cheek: .028, crown: .02, chinFwd: .01, chinDrop: .01 });
    gkFaceMesh(o, D, gkFaceMats({ iris: ['#1f4a3a', '#62b38c'], lip: '#c05a74', lipHi: '#f2aabb', brow: '#efe2d3' }));
    o.FS = { R: .032, H: 1.27, ex: .064, tilt: -.03, iris: .78, hl: 2, lashW: [.006, .012], wing: [.14, .35], flicks: 2, lower: 1,
      brow: { y: .08, len: .95, thick: .0098, arch: .005, tin: .004 }, nose: 'tick', mouthW: .85, lipK: 1.1, my: -.088 };
    o.neck = mk.cap(.16, .032, .029, skin);
    // ---- hair: a full cap with volume at the crown and sides, layered locks, live nape/side layers, an ahoge, side-swept bangs + green clip
    const HC = [D.HX * 1.14, D.HY * 1.17, D.HZ * 1.16];
    o.hair = gkCap(mk, hair, HC, (nx, ny, nz) => Math.max(Math.min(nx - .12, .46 - .2 * ny * ny - nz), lerp(-.62, -.28, clamp((nx + 1) / 1.1, 0, 1)) - nz),
      (x, y, z, nx, ny, nz) => { const vol = 1 + .06 * Math.max(0, 1 - Math.abs(nz - .25) / .7) * Math.max(0, .6 - nx); return [x * vol, y * vol * (1 + .03 * Math.max(0, -nz)), z * (1 + .03 * Math.max(0, nz))]; });
    o.head.add(o.hair); o.hair.position.set(-.006, 0, .006);
    // layered locks: two rings around the back and sides, pointed tips at different lengths (ear and jaw / nape)
    for (let i = 0; i < 13; i++) { const f = lerp(1.4, 2 * Math.PI - 1.4, i / 12), e1 = (i % 2 ? -.42 : -.24) - .04 * Math.sin(i * 1.7);
      o.head.add(gkLock(mk, hair, D, f, .7, f + .05 * Math.sin(i), e1, .085, .014, 0, 1.14, .5)); }
    for (let i = 0; i < 9; i++) { const f = lerp(1.7, 2 * Math.PI - 1.7, i / 8); o.head.add(gkLock(mk, hair, D, f, .95, f - .04, .05 + .08 * (i % 3), .09, .01, 0, 1.13, .5)); }
    o.bangG = new THREE.Group(); o.head.add(o.bangG); o.bangG.position.set(0, 0, D.HZ * .95); const bi = new THREE.Group(); o.bangG.add(bi); bi.position.set(0, 0, -D.HZ * .95);
    for (const [f0, f1, e1, w, bnd] of [[-.55, .05, .45, .06, .1], [-.42, .28, .44, .058, .1], [-.3, .5, .4, .055, .08], [-.18, .7, .32, .05, .06], [-.1, .95, .2, .045, .04], [-.7, -.5, .3, .05, 0], [-.6, -.85, .18, .045, 0], [-.35, -.2, .5, .04, 0]])
      bi.add(gkLock(mk, hair, D, f0, 1.2, f1, e1, w, .016, bnd, 1.12, .4));
    o.clip = mk.rbox(.012, .058, .012, .004, green, .5); bi.add(o.clip);   // the bar clip pinning the bangs on her right temple
    { const p = V3(D.HX * 1.13 * Math.cos(.62) * Math.cos(-.62), D.HY * 1.13 * Math.cos(.62) * Math.sin(-.62), D.HZ * 1.13 * Math.sin(.62)); o.clip.position.copy(p); o.clip.lookAt(o.clip.position.clone().multiplyScalar(2)); o.clip.rotateZ(.9); }
    o.clip2 = mk.rbox(.01, .05, .01, .004, green, .4); bi.add(o.clip2); o.clip2.position.copy(o.clip.position).add(V3(-.006, -.004, -.018)); o.clip2.quaternion.copy(o.clip.quaternion); o.clip2.rotateZ(-.45);
    o.ring = gkRing(o.head, HC, ringM, [[-2.4, -1.6], [-1.45, -.7], [-.55, .25], [.4, 1.3], [1.45, 2.35]], .66, .013);
    o.layers = [[-.12, .13, -.15, 1], [-.15, 0, -.17, 0], [-.12, -.13, -.15, -1]].map(([x, y, z, sd]) => ({ x, y, z, sd,
      tube: yuTube(mk, hair, 10, 10, u => { const r = Math.max(.003, .05 * (1 - u) ** .9); return [r * .35, r]; }, .5) }));
    o.ahoge = yuTube(mk, hair, 16, 8, u => { const r = Math.max(.0015, .011 * (1 - u) ** .6); return [r, r * .5]; }, .45);
    // ---- shirt + vest torso, collar, ribbon tie
    o.chest = gkTorso(mk, navy, { waist: 1, bust: .9, scale: [1.02, 1.0, 1] });
    o.vee = mk.rbox(.01, .09, .13, .004, white, .45, (x, y, z) => [x - y * y * 1.1, y * clamp((z + .065) / .13, .05, 1), z]); o.chest.add(o.vee); o.vee.position.set(gkTorsoFront({ bust: .9, scale: [1.02] }, .18) + .002, 0, .185);
    for (const sd of [-1, 1]) { const ve = mk.rbox(.012, .013, .15, .005, navyD, .35); o.chest.add(ve); ve.position.set(gkTorsoFront({ bust: .9, scale: [1.02] }, .18) + .004, sd * .025, .18); ve.rotation.x = sd * .3;
      const cp = mk.rbox(.008, .045, .06, .004, white, .45, (x, y, z) => [x, y * (1 - .6 * Math.max(0, -z / .03)), z]); o.chest.add(cp); cp.position.set(.085, sd * .035, .245); cp.rotation.set(-sd * .9, -.55, 0); }
    o.shirtCol = mk.torus(.05, .009, white, .35); o.chest.add(o.shirtCol); o.shirtCol.position.set(.006, 0, .255); o.shirtCol.scale.set(1.15, 1.2, 1);
    o.bow = [1, -1].map(kk => { const m = mk.oval(.024, .015, .008, green, .4, (x, y, z) => { const u = (x / .024 * kk + 1) / 2; return [x, y * (.4 + .8 * Math.sin(Math.PI * Math.min(1, u * 1.05)) ** .6), z]; }, [kk * .022, 0, 0]); o.chest.add(m); m.position.set(.1, 0, .215); m.rotation.set(0, Math.PI / 2, 0); return m; });
    o.bowK = mk.oval(.009, .009, .007, green, .35); o.chest.add(o.bowK); o.bowK.position.set(.104, 0, .215);
    for (const sd of [-1, 1]) { const tl = mk.rbox(.006, .016, .05, .003, green, .3); o.chest.add(tl); tl.position.set(.101, sd * .01, .185); tl.rotation.x = sd * .3; }
    o.vhem = mk.torus(.1, .013, navyD, .4); o.chest.add(o.vhem); o.vhem.position.z = -.2; o.vhem.scale.set(.88, 1.06, 1);
    o.pelvis = mk.oval(.112, .146, .11, cel417('#6e707a', '#2c2e35', null, .3), .8, (x, y, z) => [x * (1 + .06 * Math.max(0, -x / .112)), y * (1 - .1 * Math.max(0, z / .11)), z]);
    const PT = gkPleatTex(20, 5501, { plaid: '40,140,90' }), plaid = cel417('#8e909a', '#3b3d45', '#64666f', .35, PT), plaidIn = cel417('#55575f', '#26272c', null, 0, PT); plaidIn.side = THREE.BackSide;
    o.skirt = gkSheet(mk, plaid, plaidIn, 31, 9, .7); o.skirtHem = yuTube(mk, cel417('#7a7c86', '#33353c', null, .3), 62, 6, () => [.0045, .0045], .3);
    // ---- backpack: shell, zip, straps, top loop, charm
    const nyl = cel417('#8a8f99', '#383c45', '#636872', .9), nylD = cel417('#6c717b', '#2a2d34', null, .6);
    o.pack = mk.rbox(.12, .27, .33, .05, nyl, .9, (x, y, z) => [x * (1 + .15 * Math.max(0, -x / .06)), y * (1 - .06 * Math.max(0, z / .165)), z]);
    o.pocket = mk.rbox(.04, .2, .13, .03, nylD, .6); o.pack.add(o.pocket); o.pocket.position.set(-.072, 0, -.07);
    tkDecal(o.pack, texCanvas(256, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(40,40,46,.8)'; c.lineWidth = 6; c.beginPath(); c.arc(w / 2, h * .62, w * .42, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
      c.setLineDash([5, 5]); c.lineWidth = 2; c.strokeStyle = 'rgba(230,230,235,.4)'; c.beginPath(); c.arc(w / 2, h * .62, w * .45, Math.PI * 1.05, Math.PI * 1.95); c.stroke(); }), .25, .28, [-.091, 0, .02], [Math.PI / 2, 0, -Math.PI / 2]);
    o.loop = mk.torus(.025, .006, nylD, .3, Math.PI); o.pack.add(o.loop); o.loop.position.set(-.01, 0, .165); o.loop.rotation.x = Math.PI / 2;
    o.straps = [0, 1].map(() => yuTube(mk, nylD, 12, 6, () => [.019, .005], .35));
    o.charmC = yuTube(mk, cel417('#c9ccd2', '#5f636b', null, 1), 6, 5, () => [.003, .003], .2);
    o.charm = mk.oval(.022, .006, .022, cel417('#fbfaf6', '#b3b0aa', null, .3), .45, (x, y, z) => { const an = Math.atan2(z, x), k = .62 + .38 * Math.cos(5 * an) ** 2; return [x * k, y, z * k]; });
    // ---- arms (white shirt sleeves), legs, knee socks, loafers
    for (const s of ['L', 'R']) {
      o['shp' + s] = mk.oval(.047, .047, .044, white, .7); o['ua' + s] = mk.cap(.29, .045, .041, white); o['fa' + s] = mk.cap(.26, .04, .034, white);
      o['cuf' + s] = mk.cap(.035, .036, .036, white);
      gkHands(o, mk, s, skin);
      o['tg' + s] = mk.cap(.4, .062, .047, skin); o['sh' + s] = mk.cap(.37, .046, .034, sock);
      o['sockT' + s] = mk.torus(.045, .008, sock, .35);
      o['ft' + s] = mk.oval(.11, .044, .036, cel417('#1d1c21', '#060607', '#141317', 1.1), .85, (x, y, z) => [x, y * (1 - .25 * Math.max(0, x / .11)), z < 0 ? z * .7 : z * (.85 - .45 * Math.max(0, x / .11))], [.05, 0, -.03]);
      const st = mk.rbox(.03, .078, .01, .003, cel417('#2a292f', '#0a0a0c', null, .6), .3); o['ft' + s].add(st); st.position.set(.085, 0, -.008); st.rotation.y = .35;
      const sl = mk.oval(.104, .038, .007, cel417('#3a383c', '#111013', null, 0), .3); o['ft' + s].add(sl); sl.position.set(.05, 0, -.058);
    }
    // ---------------------------------------------------------------- per frame
    return (J, t) => {
      gkFeminine(J, .02);
      a._t = t;
      const lv = a.live || {}, H = gkHistory(a, J, t);
      place(o.head, J.hc, J.Mh);
      gkFace(o.face, o.FS, a.face || 'normal, level, smile', lv);
      segPlace(o.neck, J.neck.clone().sub(ap(J.Mc, 0, 0, .04)), J.hc.clone().add(ap(J.Mh, 0, 0, -D.HZ * .55)));
      place(o.chest, J.hip.clone().add(ap(J.Mc, 0, 0, .245)), J.Mc);
      place(o.pelvis, J.hip, J.Mp);
      gkSway(H, J, o.bangG, [.1, 0, .17], [.55, 0, -.83], { max: [.16, .14] });
      const hcols = Jh => gkHeadCols(Jh, D.HY * 1.12);
      for (const L of o.layers) L.tube.update(gkSim(H, { anchor: Jh => gkHpt(Jh, L.x, L.y, L.z), frame: Jh => Jh.Mh, rest: [V3(L.x * 2, L.sd * .45, -1), V3(L.x, L.sd * .2, -1), V3(0, L.sd * .1, -1)].map(q => q.normalize()),
        seg: .045, k0: 320, k1: 200, c: 12, g: [0, .1, .2], lim: .5, cols: hcols }));
      o.ahoge.update(gkSim(H, { anchor: Jh => gkHpt(Jh, .02, -.02, HC[2] * .97), frame: Jh => Jh.Mh, rest: [V3(.3, -.1, 1), V3(.9, -.1, .4), V3(1, 0, -.5)].map(q => q.normalize()), seg: [.05, .04, .03], k0: 260, k1: 160, c: 9, g: [0, 0, .1], lim: .7, cols: () => [] }));
      // skirt
      const g2 = gkDrape(J, H, a, { an0: -Math.PI, an1: Math.PI, cols_n: 31, rows: 9, seg: .05, ring: [.084, .098, .085], flare: q => .2 + .08 * q, pleat: [.012, 10], saw: 20, pleatP: .5, seat: a.seat, t });
      o.skirt.update(g2); o.skirtHem.update(g2.map(c => c[8]));
      // backpack: follows the chest with a damped lag (it is heavier than the body)
      const lagP = gkSim(H, { anchor: Jh => Jh.neck.clone().add(ap(Jh.Mc, -.15, 0, -.05)), frame: Jh => Jh.Mc, rest: [V3(-.15, 0, -1).normalize()], seg: .24, k0: 160, k1: 160, c: 9, g: [0], lim: .2, cols: () => [] })[1];
      const top = J.neck.clone().add(ap(J.Mc, -.15, 0, -.05)), ax = d0(top.clone().sub(lagP)), fx = d0(ap(J.Mc, 1, 0, 0).addScaledVector(ax, -ap(J.Mc, 1, 0, 0).dot(ax))), sy = ax.clone().cross(fx);
      place(o.pack, top.clone().lerp(lagP, .62).addScaledVector(fx, -.02), new THREE.Matrix4().makeBasis(fx, sy, ax));
      o.straps.forEach((st, k) => { const sd = k ? -1 : 1, sh = J['sh' + (k ? 'R' : 'L')];
        st.update([top.clone().add(ap(J.Mc, .02, sd * .07, .02)), sh.clone().add(ap(J.Mc, -.02, -sd * .02, .045)), sh.clone().add(ap(J.Mc, .075, -sd * .01, -.02)), J.hip.clone().add(ap(J.Mc, .08, sd * .085, .3)), J.hip.clone().add(ap(J.Mc, -.03, sd * .11, .14)), top.clone().lerp(lagP, 1.05).add(ap(J.Mc, -.06, sd * .1, 0))]); });
      const cA = top.clone().lerp(lagP, .95).add(ap(J.Mc, -.09, .09, 0));
      const cx = gkSim(H, { anchor: Jh => { const tp = Jh.neck.clone().add(ap(Jh.Mc, -.15, 0, -.05)); return tp.lerp(tp.clone().add(ap(Jh.Mc, -.15 * .2, 0, -.24)), .95).add(ap(Jh.Mc, -.09, .09, 0)); }, frame: Jh => Jh.Mc, rest: [V3(0, 0, -1), V3(0, 0, -1)], seg: .03, k0: 120, k1: 100, c: 5, g: [.8, .8], lim: 1.2, cols: () => [] });
      o.charmC.update([cA, cx[1], cx[2]]); o.charm.position.copy(cx[2].clone().add(V3(0, 0, -.02))); o.charm.quaternion.setFromRotationMatrix(J.Mc);
      // limbs
      for (const [s, sd] of [['L', 1], ['R', -1]]) {
        const sh = J['sh' + s], el = J['el' + s], wr = J['wr' + s], d = d0(wr.clone().sub(el));
        place(o['shp' + s], sh.clone().add(ap(J.Mc, 0, -sd * .004, 0)), J.Mc);
        segPlace(o['ua' + s], sh, el); segPlace(o['fa' + s], el, wr); segPlace(o['cuf' + s], wr.clone().addScaledVector(d, -.04), wr.clone().addScaledVector(d, -.005));
        poseHand(o, s, sd, J, d);
        segPlace(o['tg' + s], J['hj' + s], J['kn' + s]);
        const shin = d0(J['an' + s].clone().sub(J['kn' + s]));
        segPlace(o['sh' + s], J['kn' + s].clone().addScaledVector(shin, .03), J['an' + s].clone().addScaledVector(shin, -.012));
        o['sockT' + s].position.copy(J['kn' + s].clone().addScaledVector(shin, .045)); o['sockT' + s].quaternion.setFromUnitVectors(ZUP, shin);
        place(o['ft' + s], J['an' + s].clone().add(V3(0, 0, -.022)), tkFeetBasis(J));
      }
      return J;
    };
  }, { id, home: opt.home, keys: opt.keys, scale: opt.scale ?? .92 });
  a.face = 'normal, level, smile'; a.live = {}; a.seat = null;
  if (!opt.keys) KEYS[id] = [[0, GC_POSE.stand]];
  return a;
}
let GC_KNIT = null;
function gcKnit() { return GC_KNIT || (GC_KNIT = texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#eeeeee'; c.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 8) { c.fillStyle = 'rgba(0,0,0,.14)'; c.fillRect(x, 0, 3, h); c.fillStyle = 'rgba(255,255,255,.1)'; c.fillRect(x + 4, 0, 2, h); }
  for (let y = 0; y < h; y += 6) { c.fillStyle = 'rgba(0,0,0,.05)'; c.fillRect(0, y, w, 1); } })); }
