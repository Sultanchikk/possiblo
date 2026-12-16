// warden_pilot: the small grey alien who pilots the Warden's armour from inside (BIBLE §5 `warden`, c09_s029-s032, c09_s044). Design sheet:
// role: the boss unmasked. Out of the suit he is small, frail and terrified: he lies among the pieces looking up (c09_s029), flinches from the
//   open hand (c09_s031), later drags himself to a console (c09_s044). He never fights; every gesture is a retreat.
// centre of gravity: high, in the big head; the thin body hangs under it, so he sways and over-corrects; knees always a little bent.
// proportions: about 0.7 of Kirito's height (root scale .62 on Kirito's rig), a big bulbous cranium (1.3 x Kirito's head radius, a domed bulb
//   swelling to the back), a thin stem neck, a narrow chest, stick limbs with bony knees and elbows, long four-fingered spidery hands, small boots.
// silhouette at thumbnail: a light bulb on a twig: the dome tipped back, two thin legs, the harness X across the chest; reads apart from the
//   Broker (tall, robe, long skull, lit collar) by size, the dome and the harness, and from Nox by thinness and the missing ears.
// colour: pale cool grey skin with faint mottling, dark gunmetal webbing, the Warden's steel and red on the chest plate; hazard yellow on the
//   cable bands and the ID tag is the one warm accent; large wet eyes: white sclera, deep violet-black irises with two highlights.
// expression: huge eyes under thin worried brows; a tiny mouth; three gill slits on each cheek that flare when he is scared (a.live.tremble).
//   Fear reads by wide eyes, trembling inner-raised brows, the small 'o' mouth and a fast shake of head and hands (a.live.tremble 0..1).
// garment: a pilot harness over a short grey under-brief: two shoulder straps over the top, a chest band and a waist belt with steel buckles,
//   leg loops; a steel chest plate (the Warden's paint) with three plug sockets; the plugs were yanked from the suit, so three cables hang
//   loose from it (a black hose, a red-banded and a yellow-banded line, each with a chrome plug) and fall with gravity onto him and the floor.
//   A dorsal plate with the spine port and a D-ring (where the suit's seat clipped in). Small rubber boots with a steel toe and an ankle strap.
// material response: matte skin, woven webbing, painted steel with chips (tkPlate), chrome plugs, the red status light on the plate.
// signature gesture: both hands pulled up to the chin, fingers curled; the head pulled down between the shoulders.
// walk rhythm: short, quick, uneven steps (cadence .75, stride .7), arms held in, the head bobbing a beat late.
// Contract: wardenPilot417(id = 'WP', { home, keys, scale }) -> tkActor; per frame a.face = 'eyes, brows, mouth'
//   (normal|wide|closed|rage|happy, level|sad|raised|frown, dash|o|grim|shout|zigzag|smile|smirk),
//   a.live = { open, blink, brow, gaze: [x, y], tremble 0..1 (fast small shake of head, hands, pupils and brows), tears 0..1 };
//   a.cables = 'hang' (default, gravity) | 'off' (hidden, e.g. still plugged inside the suit). a.warpSkip (the head): pass it to tkWarp's skip list.
//   WP_POSES.stand | cower | lie (propped on the hands, knees up, looking up) | lieFlat: P keys in Kirito units for KEYS[id].
//   Lying: put the root on the surface he lies on (z), yaw = the direction his feet point; the head lies toward -x of that yaw.

const WP_FACE = [flatM('#f3f5f2'), flatM('#0c0a12'), flatM('#2b1520'), flatM('#6a6f7a'), flatM('#d4eaf6'), flatM('#1d1528')];   // sclera, ink, mouth, gill, wet, iris
const WP_POSES = {
  stand: { hz: .875, lean: .1, hp: .18, shrug: .45, LF: [.08, .11], RF: [-.07, -.12], LH: [.16, .1, .98], RH: [.16, -.1, .95], cL: .7, cR: .75,
    poleL: [-.4, .9, -.5], poleR: [-.4, -.9, -.5], idle: 1 },
  cower: { hz: .78, lean: .32, hp: .45, shrug: .8, slump: .3, LF: [.1, .14], RF: [-.06, -.14], LH: [.22, .05, 1.22], RH: [.24, -.06, 1.27], cL: .55, cR: .6,
    poleL: [-.2, 1, -.3], poleR: [-.2, -1, -.3], idle: .5 },
  lie: { pitch: -1.12, air: 0, hz: .26, lean: 0, twist: 0, hp: .85, hyw: 0, shrug: .35, LF: [.5, .13], RF: [.46, -.15], LH: [-.5, .27, .62], RH: [-.5, -.27, .6],
    cL: .4, cR: .45, poleL: [.6, .5, -.4], poleR: [.6, -.5, -.4], idle: .2, calm: 1 },
  lieFlat: { pitch: -1.5, air: 1, hz: .17, lean: 0, twist: 0, hp: .55, LFa: [.02, .12, -.83], RFa: [.02, -.12, -.83], LH: [-.05, .3, .5], RH: [-.05, -.3, .5],
    cL: .3, cR: .3, poleL: [0, 1, .3], poleR: [0, -1, .3], idle: .2, calm: 1 },
};
function wpNoise(t, k) { return Math.sin(t * 83.1 + k * 1.7) * .55 + Math.sin(t * 57.3 + k * 4.1) * .3 + Math.sin(t * 131.7 + k * 2.3) * .15; }
function wardenPilot417(id = 'WP', opt = {}) {
  const a = tkActor((o, mk) => {
    const mott = texCanvas(256, 256, (c, w, h) => { const r = rng(4242); c.fillStyle = '#eceef0'; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 70; i++) { const x = r() * w, y = r() * h, rr = 4 + r() * 18, g2 = c.createRadialGradient(x, y, 0, x, y, rr); g2.addColorStop(0, `rgba(70,60,90,${.05 + r() * .08})`); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); } });
    const skin = cel417('#c2c4c9', '#4f5363', '#8a8e9b', .7, mott), skinD = cel417('#a9acb4', '#3d4150', '#767a87', .5);
    const brief = cel417('#5f636c', '#22252b', '#41454d', .5, tkFabric('#5f636c', 4301, { stains: 10, fade: 6 }));
    const web = cel417('#3b3e46', '#101114', '#262930', .5, tkFabric('#3b3e46', 4302, { stains: 4, fade: 4, seams: [128, 384] }));
    const PT = tkPlate('#4a5059', 77, { chips: 120, rivets: [[.08, .08], [.92, .08], [.08, .92], [.92, .92]] });
    const steel = cel417('#5f6670', '#1c1f24', '#3a3f47', .9, PT), dark = cel417('#33373e', '#0b0c0f', '#1d2025', .7, PT);
    const chrome = cel417('#dfe4ea', '#4a5260', '#9aa3ae', 1), rubber = cel417('#2a2b30', '#0a0a0c', '#1a1b1f', .5);
    const hose = cel417('#1d1e22', '#050506', null, .6), yel = cel417('#d9a31c', '#5a3f08', '#9a7212', .4), red = cel417('#b8342c', '#3e0e0a', '#7a201a', .4);
    // ---- head: an egg with a domed bulb swelling up and back; the face lives on the front ellipsoid
    const HX = R_HEAD * 1.2, HY = R_HEAD * 1.28, HZ = R_HEAD * 1.34;
    o.head = mk.oval(HX, HY, HZ, skin, 1, (x, y, z) => { const k = Math.max(0, -z / HZ), f = Math.max(0, -x / HX), up = Math.max(0, z / HZ + .25) / 1.25;
      return [x - .085 * f * up ** 1.5, y * (1 - .22 * k * k) * (1 + .06 * f * up), z + .075 * f ** .8 * Math.max(0, z / HZ) ** 2]; }, [0, 0, 0], 36, 22);   // one surface: the cranium bulb swells up and back; the lower face narrows to a small chin
    o.face = new THREE.Mesh(new THREE.BufferGeometry(), WP_FACE); o.head.add(o.face); o.face.scale.set(HX / R_HEAD * 1.02, HY / R_HEAD * 1.02, HZ / R_HEAD * 1.02);
    for (const sd of [-1, 1]) { const tb = mk.oval(.03, .018, .045, skinD, .5); o.head.add(tb); tb.position.set(-.02, sd * HY * .93, -.03); o['ear' + sd] = tb; }   // ear pits
    o.neck = mk.cap(.17, .028, .024, skin);
    // ---- torso: a narrow chest, a pot belly under the harness, a small under-brief
    o.chest = mk.oval(.095, .12, .2, skin, .9, (x, y, z) => { const u = (z + .2) / .4; return [x * (.85 + .2 * u), y * (.78 + .28 * Math.max(0, u) ** 1.3), z]; });
    o.belly = mk.oval(.085, .1, .1, skin, .7); o.chest.add(o.belly); o.belly.position.set(.012, 0, -.13);
    o.pelvis = mk.oval(.085, .11, .08, brief, .8);
    // harness: chest band, two shoulder straps over the top (front to back), a waist belt, buckles, leg loops
    o.band = mk.torus(.1, .011, web, .45); o.chest.add(o.band); o.band.position.set(.005, 0, .02); o.band.scale.set(1.02, 1.3, 1);
    o.bandBk = mk.rbox(.016, .05, .04, .006, chrome, .5); o.chest.add(o.bandBk); o.bandBk.position.set(.11, .055, .02);
    for (const sd of [-1, 1]) {
      const arc = mk.geom(new THREE.TorusGeometry(.1, .011, 8, 24, Math.PI).rotateX(Math.PI / 2), web, .45); o.chest.add(arc); arc.position.set(0, sd * .07, .145); arc.scale.set(1.02, 1, .6);
      const fr = mk.rbox(.014, .03, .14, .005, web, .45); o.chest.add(fr); fr.position.set(.1, sd * .07, .08); fr.rotation.y = .12;
      const bk = mk.rbox(.014, .03, .14, .005, web, .45); o.chest.add(bk); bk.position.set(-.098, sd * .065, .08); bk.rotation.set(sd * .35, -.1, 0);
      const ad = mk.rbox(.018, .04, .026, .006, chrome, .4); o.chest.add(ad); ad.position.set(.108, sd * .07, .135);   // strap adjusters
    }
    o.belt = new THREE.Group(); scene.add(o.belt);
    { const b = mk.torus(.1, .014, web, .45); o.belt.add(b); b.scale.set(.98, 1.18, 1);
      const bk = mk.rbox(.02, .05, .04, .008, chrome, .5); o.belt.add(bk); bk.position.set(.1, 0, 0);
      const tag = mk.rbox(.006, .03, .04, .003, yel, .3); o.belt.add(tag); tag.position.set(.07, -.075, -.03); tag.rotation.z = -.6; }
    // the chest plate: the Warden's steel, three sockets, a red status light, stencil
    o.plate = mk.rbox(.026, .14, .11, .012, steel, .8); o.chest.add(o.plate); o.plate.position.set(.112, 0, .06); o.plate.rotation.y = .1;
    o.sockets = [-.042, 0, .042].map((y, i) => { const s2 = mk.tube(.014, .016, .02, dark, .4); o.plate.add(s2); s2.rotation.y = Math.PI / 2; s2.position.set(.008, y, -.018);
      const ring = mk.torus(.014, .003, [hose, red, yel][i], .3); o.plate.add(ring); ring.rotation.y = Math.PI / 2; ring.position.set(.028, y, -.018); return s2; });
    o.led = new THREE.Mesh(new THREE.SphereGeometry(.007, 10, 8), flatM('#ff3b30', 1.6)); o.led.layers.enable(2); o.plate.add(o.led); o.led.position.set(.014, .05, .035);
    tkDecal(o.plate, tkStencil('W-01', { w: 256, h: 128, seed: 13 }), .07, .035, [.0135, -.02, .032]);
    // dorsal plate: the spine port and a D-ring
    o.dorsal = mk.rbox(.024, .1, .15, .01, dark, .7); o.chest.add(o.dorsal); o.dorsal.position.set(-.108, 0, .06);
    o.port = mk.torus(.026, .007, chrome, .4); o.dorsal.add(o.port); o.port.rotation.y = Math.PI / 2; o.port.position.set(-.014, 0, -.01);
    o.dring = mk.torus(.022, .005, chrome, .35, Math.PI * 1.3); o.dorsal.add(o.dring); o.dring.rotation.set(0, Math.PI / 2, Math.PI * .85); o.dring.position.set(-.016, 0, .075);
    // the loose cables: rebuilt every frame from the sockets, falling with gravity, kept out of the body and above the floor
    o.cab = [hose, red, yel].map(m => mk.geom(new THREE.BufferGeometry(), m === hose ? hose : cel417(m === red ? '#2a1c1e' : '#2c2a20', '#08070a', null, .5), .45));
    o.cabBand = [red, yel].map(m => mk.tube(.0125, .0125, .03, m, .3));
    o.plug = [0, 1, 2].map(() => { const p = mk.tube(.014, .012, .04, chrome, .4); const pin = mk.tube(.004, .004, .02, chrome, .2); p.add(pin); pin.position.z = .04; return p; });
    for (const s of ['L', 'R']) {
      o['shp' + s] = mk.oval(.042, .042, .038, skin, .7);
      o['ua' + s] = mk.cap(.29, .029, .024, skin); o['fa' + s] = mk.cap(.27, .025, .02, skin);
      o['elb' + s] = mk.oval(.03, .03, .028, skinD, .5);
      buildHand(o, s, skin, skin, (l, a1, b1, m) => mk.cap(l * 1.45, a1 * .74, b1 * .7, m), (a1, b1, c1, m, ol, sq, off) => mk.oval(a1 * .92, b1 * .86, c1 * .9, m, .78, sq, off));
      o['gcf' + s].visible = false;
      o['tg' + s] = mk.cap(.4, .042, .033, skin); o['sh' + s] = mk.cap(.38, .033, .025, skin);
      o['kn' + s] = mk.oval(.04, .038, .036, skinD, .6);
      o['loop' + s] = mk.torus(.05, .01, web, .4);
      o['ank' + s] = mk.torus(.04, .011, web, .4);
      o['ft' + s] = mk.oval(.1, .046, .042, rubber, .85, (x, y, z) => [x, y * (1 + .1 * Math.max(0, x / .1)), z < 0 ? z * .75 : z * (1 - .3 * Math.max(0, x / .1))], [.04, 0, -.02]);
      o['toe' + s] = mk.oval(.04, .044, .028, steel, .5); o['ft' + s].add(o['toe' + s]); o['toe' + s].position.set(.115, 0, -.022);
      o['sole' + s] = mk.rbox(.2, .085, .014, .006, cel417('#18181b', '#050506', null, .3), .5); o['ft' + s].add(o['sole' + s]); o['sole' + s].position.set(.045, 0, -.05);
    }
    const capsP = (p, A, B, r) => { const ab = B.clone().sub(A), u = clamp(p.clone().sub(A).dot(ab) / Math.max(ab.lengthSq(), 1e-9), 0, 1), q = A.clone().addScaledVector(ab, u), d = p.clone().sub(q), L = d.length();
      if (L < r) { if (L < 1e-6) d.set(0, 0, 1); else d.multiplyScalar(1 / L); p.copy(q.addScaledVector(d, r)); } };
    return (J, t) => {
      const lv = a.live || {}, w = tkFaceWords(a.face), tr = clamp(lv.tremble || 0, 0, 1);
      const jit = k => wpNoise(t, k) * tr;
      // head with tremble: a fast small shake about the neck
      const Mh = mul(J.Mh, Rx(jit(1) * .06), Ry(jit(2) * .04)), hcen = J.hc.clone().add(ap(J.Mh, .005, jit(3) * .006, HZ - R_HEAD * .97 + jit(4) * .004));
      place(o.head, hcen, Mh);
      const gaze = lv.gaze || [0, 0], g2 = [gaze[0] + jit(5) * .35, gaze[1] + jit(6) * .25];
      const sadLike = w.b === 'sad' || w.b === 'raised';
      tkFace(o.face, { eyeR: .05, eyeH: 1.22, eyeX: .088, eyeY: .004, pupil: .72, iris: 5, sclera: 0, brow: 0, mouthY: -.112, mouthW: .024, mouthC: 2, lids: .04, lw: .014,
        extra: (F, { e, b }) => {
          const by = .098 + (b === 'raised' ? .018 : b === 'frown' ? -.01 : 0) + (lv.brow || 0) * .012 + (e === 'wide' ? .012 : 0);
          for (const sd of [-1, 1]) {   // thin worried brows: sad/raised lift the inner ends, frown drops them; tremble shakes them
            const q = jit(10 + sd) * .006, inn = b === 'sad' ? .03 : b === 'raised' ? .012 : b === 'frown' ? -.016 : 0, out = b === 'sad' ? -.012 : b === 'frown' ? .006 : 0;
            F.stroke(quad([sd * .03, by + inn + q], [sd * .075, by + .008 + q * .5 + inn * .3], [sd * .122, by + out]), .015, .007, 1, .0047); }
          if (e !== 'closed' && e !== 'happy') for (const sd of [-1, 1]) {   // wet eyes: a second low highlight and a wet line on the lower lid
            const R = .05 * (e === 'wide' ? 1.18 : 1), ry = R * 1.22, pr = R * .72 * (e === 'wide' ? .7 : 1), cx = sd * .088, pu = cx + g2[0] * R * .4 - sd * .003, pv = .004 - ry * .05 + g2[1] * ry * .3;
            F.fan(ell(pu - sd * pr * .38, pv - pr * .42, pr * .13, pr * .13, 8), 0, .006);
            F.stroke(quad([cx - R * .7, .004 - ry * .86], [cx, .004 - ry * 1.04], [cx + R * .7, .004 - ry * .86]), .005, .005, 4, .005);
            const tears = clamp(lv.tears || 0, 0, 1); if (tears > .05) F.fan(ell(cx + sd * R * .55, .004 - ry * 1.05 - tears * .03, .007, .01 + tears * .006, 10), 4, .0052); }
          for (const sd of [-1, 1]) { const fl = 1 + .5 * tr + (e === 'wide' ? .25 : 0);   // three gill slits per cheek; they flare with fear
            for (let i = 0; i < 3; i++) F.stroke(quad([sd * .118, -.045 - i * .018], [sd * (.132 + .004 * fl), -.05 - i * .018], [sd * (.146 + .006 * fl), -.047 - i * .018]), .006 * fl, .003, 3, .0046); }
          for (const sd of [-1, 1]) F.fan(ell(sd * .01, -.072, .0035, .0055, 8), 3, .0046);   // two nostril dots
        } }, `${w.e}, ${sadLike ? 'level' : w.b === 'frown' ? 'level' : w.b}, ${w.m}`, { ...lv, gaze: g2 });
      segPlace(o.neck, J.neck.clone().sub(ap(J.Mc, 0, 0, .03)), hcen.clone().sub(ap(Mh, .02, 0, HZ * .72)));
      place(o.chest, J.hip.clone().add(ap(J.Mc, 0, 0, .27)), J.Mc); place(o.pelvis, J.hip.clone().add(ap(J.Mp, 0, 0, -.01)), J.Mp);
      place(o.belt, J.hip.clone().add(ap(J.Mp, .005, 0, .045)), J.Mp);
      o.led.material.color.setRGB(1, .23, .19).multiplyScalar(.8 + .8 * Math.max(0, Math.sin(t * 7)));
      const J2 = Object.assign({}, J);
      for (const [s, sd] of [['L', 1], ['R', -1]]) {
        const sh = J['sh' + s], el = J['el' + s], wr = J['wr' + s].clone().add(V3(jit(20 + sd) * .012, jit(22 + sd) * .012, jit(24 + sd) * .01)), d = d0(wr.clone().sub(el));
        J2['wr' + s] = wr;
        place(o['shp' + s], sh.clone().add(ap(J.Mc, 0, sd * .005, .005)), J.Mc);
        segPlace(o['ua' + s], sh, el); segPlace(o['fa' + s], el, wr); o['elb' + s].position.copy(el);
        poseHand(o, s, sd, J2, d);
        segPlace(o['tg' + s], J['hj' + s], J['kn' + s]); segPlace(o['sh' + s], J['kn' + s], J['an' + s]);
        o['kn' + s].position.copy(J['kn' + s].clone().add(ap(J.Mp, .012, 0, 0)));
        o['loop' + s].position.copy(J['hj' + s].clone().lerp(J['kn' + s], .2)); o['loop' + s].quaternion.setFromUnitVectors(ZUP, d0(J['kn' + s].clone().sub(J['hj' + s])));
        o['ank' + s].position.copy(J['an' + s].clone().add(V3(0, 0, .02))); o['ank' + s].quaternion.setFromUnitVectors(ZUP, d0(J['kn' + s].clone().sub(J['an' + s])));
        place(o['ft' + s], J['an' + s].clone().add(V3(0, 0, -.02)), tkFeetBasis(J));
      }
      // cables: from each socket out of the plate, then gravity; pushed out of the torso, belly, head and thighs; rest on the floor (z = 0, root surface)
      const show = a.cables !== 'off'; o.cab.forEach(m => m.visible = show); o.plug.forEach(m => m.visible = show); o.cabBand.forEach(m => m.visible = show);
      if (show) {
        o.chest.updateMatrixWorld(true); const inv = a.root.matrixWorld.clone().invert();
        const toRig = v => v.applyMatrix4(o.chest.matrixWorld).applyMatrix4(inv);
        const fwd = ap(J.Mc, 1, 0, 0), chestC = J.hip.clone().add(ap(J.Mc, 0, 0, .27)), bellyC = J.hip.clone().add(ap(J.Mc, .012, 0, .14));
        const caps = [[J.hip, J.neck, .118], [bellyC, bellyC, .105], [hcen, hcen, HZ * .9], [J.hjL, J.knL, .05], [J.hjR, J.knR, .05], [J.knL, J.anL, .04], [J.knR, J.anR, .04]];
        [-.042, 0, .042].forEach((y, i) => {
          const s0 = toRig(V3(.112 + .03, y, .06 - .018)), side = ap(J.Mc, 0, [.9, -.7, -1.2][i], 0), pts = [s0.clone()], N = 16, seg = (.3 + .05 * i) / N;
          let p = s0.clone();
          for (let k = 1; k <= N; k++) { const u = k / N, dir = fwd.clone().multiplyScalar(Math.max(0, 1 - u * 3.5)).add(V3(0, 0, -1).multiplyScalar(Math.min(1, u * 2.2))).addScaledVector(side, .6 + .1 * Math.sin(t * 1.3 + i));
            if (p.z < .03) dir.z = Math.max(dir.z, 0);   // on the floor: slide along it
            p = p.clone().addScaledVector(d0(dir), seg);
            for (const [A, B, r] of caps) capsP(p, A, B, r + .012);
            if (p.z < .012) p.z = .012; pts.push(p); }
          const [vs, fs] = tubeGeo(pts, .0085, 8); setGeo(o.cab[i], vs, fs, null);
          const n1 = pts[N], dl = d0(pts[N].clone().sub(pts[N - 2]));
          o.plug[i].position.copy(n1.clone().addScaledVector(dl, -.02)); o.plug[i].quaternion.setFromUnitVectors(ZUP, dl);
          if (i > 0) { const q = pts[3], dq = d0(pts[4].clone().sub(pts[2])); o.cabBand[i - 1].position.copy(q.clone().addScaledVector(dq, -.015)); o.cabBand[i - 1].quaternion.setFromUnitVectors(ZUP, dq); }
        });
      }
      return J;
    };
  }, { id, home: opt.home, keys: opt.keys, scale: opt.scale ?? .62 });
  a.face = 'normal, sad, dash'; a.live = { tremble: .3 }; a.cables = 'hang';
  a.warpSkip = [a.o.head];
  if (!opt.keys) KEYS[id] = [[0, tkAt(0, WP_POSES.stand)]];
  return a;
}

// ======================================================================================== the Warden's wreck
// wardenWreck417({ pos, yaw, scale = 2, seed }) -> { root, pieces, pilot, update(t, { split, t0, seed, visor, steam }) }
// The Warden's armour (warden.js look: gunmetal plates, chips, rivets, hazard chevrons, chrome, rubber hoses, the Helix stamp, red slit) lying on
// its back and split open. Built in the warden's rig units inside a group scaled by `scale` (2 = the standing suit's size).
// Layout (wreck root frame, metres at scale 2): the body axis is +x: helmet at x ~ -1.4, chest tub x -1.0 .. .5, pelvis .5 .. .9, legs to x ~ 2.4;
//   the open front faces +z. The pilot lies IN the tub (the hollow): root at wreck.pilot.pos (world), yaw wreck.pilot.yaw, pose WP_POSES.lie
//   (feet toward +x, head toward the helmet). The tub's inner floor is at z = .14 m; the inner walls at x = -.9 and y = +-.5 m.
// update: split 0 = closed shell (chest halves shut over the tub, arms at the sides, legs together), 1 = halves flipped open onto the floor beside
//   the tub (insides up, vents steaming), arms, legs and pelvis shoved out and scattered (seeded), helmet tipped on its side, visor rolled away.
//   t0: the moment of the split (steam bursts and the pieces rock and settle after it); visor: 0 lit .. 1 dead (default: follows split past .8);
//   steam: 0..1 override of the steam strength. Every piece except the hinged halves slides on the floor (its lowest point snapped to z = 0).
function wwHelix(c, cx, cy, R, col = '#e9ecef') {
  c.save(); c.strokeStyle = col; c.lineWidth = R * .12; c.lineCap = 'round';
  c.beginPath(); c.ellipse(cx, cy, R * 1.05, R * .34, -.35, 0, Math.PI * 2); c.stroke();
  for (const ph of [0, Math.PI]) { c.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40, y = cy - R + 2 * R * u, x = cx + Math.sin(u * Math.PI * 2 + ph) * R * .45; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
  c.lineWidth = R * .07; for (let i = 1; i < 8; i++) { const u = i / 8, y = cy - R + 2 * R * u, x1 = cx + Math.sin(u * Math.PI * 2) * R * .45, x2 = cx + Math.sin(u * Math.PI * 2 + Math.PI) * R * .45; c.beginPath(); c.moveTo(x1, y); c.lineTo(x2, y); c.stroke(); }
  c.restore();
}
function wardenWreck417(opt = {}) {
  const S = opt.scale ?? 2, mk = tkMk(.7), before = new Set(scene.children);
  const T = tkPlate('#4a5059', 77, { chips: 120, rivets: [[.08, .08], [.92, .08], [.08, .92], [.92, .92], [.5, .08]] });
  const steel = cel417('#5f6670', '#1c1f24', '#3a3f47', .9, T), dark = cel417('#33373e', '#0b0c0f', '#1d2025', .7, T);
  const chrome = cel417('#dfe4ea', '#4a5260', '#9aa3ae', 1), hose = cel417('#1d1e22', '#050506', null, .6);
  const inner = cel417('#2a2d33', '#08090b', '#17191d', .4, tkPlate('#2a2d33', 79, { chips: 30 }));
  const pad = cel417('#3a3530', '#100e0c', '#24201c', .3, texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#e8e6e2'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 3;
    for (let x = 0; x <= w; x += 42) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } for (let y = 0; y <= h; y += 42) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    const r = rng(81); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(30,20,10,${r() * .25})`; c.beginPath(); c.arc(r() * w, r() * h, 4 + r() * 16, 0, 7); c.fill(); } }));
  const hazard = texCanvas(256, 64, (c, w, h) => { c.fillStyle = '#d9a31c'; c.fillRect(0, 0, w, h); c.fillStyle = '#16171a'; for (let x = -h; x < w; x += 40) { c.beginPath(); c.moveTo(x, h); c.lineTo(x + 20, h); c.lineTo(x + 20 + h, 0); c.lineTo(x + h, 0); c.fill(); }
    const r = rng(3); for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(60,60,60,${r() * .6})`; c.fillRect(r() * w, r() * h, 2 + r() * 6, 1 + r() * 3); } });
  const hazM = cel417('#ffffff', '#6b5a20', null, .2, hazard);
  const root = new THREE.Group(), G = new THREE.Group(); root.add(G); G.scale.setScalar(S);
  const pieces = {}, rest = {};
  const piece = (name, pos, rot = [0, 0, 0], grounded = true) => { const g = new THREE.Group(); g.position.set(...pos); g.rotation.set(...rot); G.add(g); pieces[name] = g;
    rest[name] = { p: g.position.clone(), q: g.quaternion.clone(), grounded }; return g; };
  const add = (g, m, pos = [0, 0, 0], rot = null) => { g.add(m); m.position.set(...pos); if (rot) m.rotation.set(...rot); return m; };
  const lieRot = [0, -Math.PI / 2, 0];   // standing part frame (z up, x front) -> lying on its back (front up, top toward -x)
  // ---- tub: the back half of the chest, an open shell; the hollow the pilot lies in (inner floor z .07, walls y +-.25, head wall x -.45)
  const tub = piece('tub', [0, 0, 0], [0, 0, 0], false);
  add(tub, mk.rbox(.76, .62, .07, .025, steel, 1), [-.12, 0, .035]);
  for (const sd of [-1, 1]) { add(tub, mk.rbox(.76, .05, .26, .02, steel, 1), [-.12, sd * .285, .13]);
    const rib = add(tub, mk.rbox(.56, .012, .03, .005, chrome, .4), [-.14, sd * .257, .2]);
    const hz = add(tub, mk.rbox(.3, .006, .06, .003, hazM, .3), [.06, sd * .3115, .16]);
    for (let i = 0; i < 4; i++) add(tub, mk.tube(.012, .012, .012, chrome, .3), [-.4 + i * .17, sd * .312, .22], [Math.PI / 2, 0, 0]);   // rivet heads
    }
  add(tub, mk.rbox(.05, .62, .26, .02, steel, 1), [-.475, 0, .13]);   // head wall (toward the helmet)
  add(tub, mk.rbox(.035, .52, .1, .015, steel, .8), [.245, 0, .05]);   // a low foot sill (the waist ring)
  add(tub, mk.rbox(.62, .48, .018, .008, pad, .4), [-.14, 0, .079]).userData.noCollide = true;   // padded seat lining on the inner floor
  { const con = add(tub, mk.rbox(.04, .3, .14, .015, dark, .6), [-.43, 0, .15]);   // cockpit console on the head wall: two small screens, a red lamp
    for (const [y, c] of [[-.07, '#7a1612'], [.07, '#2a3b2c']]) { const sc = new THREE.Mesh(new THREE.PlaneGeometry(.1, .07), new THREE.MeshBasicMaterial({ color: hex(c) })); con.add(sc); sc.rotation.set(Math.PI / 2, 0, Math.PI / 2); sc.position.set(.0205, y, .01); }
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(.012, 10, 8), flatM('#ff3b30', 1.5)); lamp.layers.enable(2); con.add(lamp); lamp.position.set(.02, 0, .055); pieces.lamp = lamp;
    for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { const sk = add(tub, mk.tube(.016, .018, .02, dark, .4), [-.25 + i * .07, sd * .252, .17], [sd * Math.PI / 2, 0, 0]);   // empty plug sockets on the walls
      const rr = add(tub, mk.torus(.017, .004, i ? chrome : hose, .3), [-.25 + i * .07, sd * .249, .17], [Math.PI / 2, 0, 0]); } }
  for (const sd of [-1, 1]) { const ln = [V3(-.4, sd * .24, .23), V3(-.3, sd * .235, .1), V3(-.1, sd * .24, .09), V3(.1, sd * .235, .12), V3(.2, sd * .24, .22)];   // cable bundles along the inner walls
    const [vs, fs] = tubeGeo(ln, .012, 8); add(tub, mk.geom(geo(vs, fs), hose, .4)); }
  tkDecal(tub, tkStencil('W-01', { w: 256, h: 128, seed: 12 }), .16, .08, [-.2, -.3115, .13], [Math.PI / 2, 0, Math.PI]);
  // ---- chest halves: shells hinged at the outer top edge of the tub (y +-.3, z .26); front plate up; flip outward 180 deg to lie insides-up
  for (const [nm, sd] of [['chestL', 1], ['chestR', -1]]) {
    const g = piece(nm, [0, sd * .3, .26], [0, 0, 0], false);   // origin = hinge
    const top = add(g, mk.rbox(.76, .3, .05, .03, steel, 1.1, (x, y, z) => [x, y, z + (z > 0 ? .02 * Math.max(0, 1 - (y / .15) ** 2) : 0)]), [-.12, -sd * .15, .195]);
    add(g, mk.rbox(.76, .05, .22, .02, steel, 1), [-.12, -sd * .025, .11]);   // outer skirt
    for (const x of [-.475, .235]) add(g, mk.rbox(.05, .3, .22, .02, steel, .9), [x, -sd * .15, .11]);   // end walls
    add(g, mk.rbox(.7, .012, .2, .004, dark, .5), [-.12, -sd * .295, .11]);   // seam lip (dark)
    // front details: hazard belly plate (foot end), reactor grille half, status light, chevron edge
    add(g, mk.rbox(.2, .2, .02, .01, hazM, .5), [.08, -sd * .14, .228]);
    const gr = add(g, mk.rbox(.18, .1, .02, .01, dark, .6), [-.25, -sd * .08, .228]);
    for (let i = 0; i < 4; i++) add(gr, mk.rbox(.16, .012, .012, .004, chrome, 0), [0, -.036 + i * .024, .012]);
    const st = new THREE.Mesh(new THREE.SphereGeometry(.014, 10, 8), flatM('#ff3b30', 2)); st.layers.enable(2); g.add(st); st.position.set(-.38, -sd * .2, .232); pieces[nm + 'Led'] = st;
    // insides (seen when open): ribs, a hose, two steam vent nozzles at the seam edge
    for (let i = 0; i < 3; i++) add(g, mk.rbox(.03, .24, .02, .008, inner, .4), [-.38 + i * .2, -sd * .15, .16]);
    add(g, mk.rbox(.7, .24, .012, .006, inner, .3), [-.12, -sd * .15, .166]);
    { const ln = [V3(-.42, -sd * .06, .15), V3(-.2, -sd * .1, .14), V3(0, -sd * .07, .15), V3(.18, -sd * .12, .14)]; const [vs, fs] = tubeGeo(ln, .014, 8); add(g, mk.geom(geo(vs, fs), hose, .4)); }
    g.userData.vents = [-.3, .05].map(x => { const n = add(g, mk.tube(.02, .026, .04, chrome, .4), [x, -sd * .265, .16], [0, 0, 0]); n.rotation.x = sd * Math.PI / 2; return n; });
  }
  // ---- helmet (lying, visor up) with an empty visor socket; the visor is its own piece
  { const h = piece('helmet', [-.68, 0, .18], lieRot);
    add(h, mk.rbox(.36, .34, .3, .09, steel, 1.2));
    add(h, mk.rbox(.1, .36, .06, .02, dark, .8), [.15, 0, .07], [0, .3, 0]);
    add(h, mk.rbox(.18, .28, .08, .03, dark, .8), [.1, 0, -.11]);
    for (const sd of [-1, 1]) add(h, mk.rbox(.05, .02, .14, .008, dark, .5), [.12, sd * .155, -.03]);
    add(h, mk.rbox(.02, .28, .04, .01, cel417('#0b0b0d', '#020203', null, 0), .4), [.172, 0, .01]);   // the empty socket (dark)
    const v = piece('visor', [-.68 + 0, 0, .18 + .19], [0, 0, 0], false);   // closed: in the socket (lying: front faces +z)
    const hous = add(v, mk.tube(.022, .022, .3, dark, .6), [0, -.15, 0], [-Math.PI / 2, 0, 0]);
    for (const y of [-.15, .15]) add(v, mk.tube(.026, .026, .02, chrome, .4), [0, y - (y > 0 ? .02 : 0), 0], [-Math.PI / 2, 0, 0]);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(.02, .26, .028), new THREE.MeshBasicMaterial({ color: hex('#ff2a2a'), toneMapped: false })); glass.layers.enable(2); v.add(glass); glass.position.set(0, 0, .014); glass.rotation.y = Math.PI / 2;
    v.userData.glass = glass; v.userData.light = new THREE.PointLight(hex('#ff3030'), 0, 2.2, 2); v.add(v.userData.light); v.userData.light.position.set(0, 0, .12); }
  // ---- shoulder blocks with the upper arm (Helix stamp on the left), gauntlets (forearm, gauntlet, fist)
  for (const [s, sd] of [['L', 1], ['R', -1]]) {
    const g = piece('shoulder' + s, [-.4, sd * .45, .13]);
    const pa = add(g, mk.rbox(.34, .26, .26, .08, steel, 1.1, (x, y, z) => [x, y, z > 0 ? z * 1.1 : z * .7]));
    add(pa, mk.rbox(.18, .2, .04, .01, dark, .6), [0, 0, .14]);
    if (s === 'L') { const c = texCanvas(256, 256, (cc, w, h) => { cc.clearRect(0, 0, w, h); wwHelix(cc, w / 2, h / 2, 80); }); tkDecal(pa, c, .2, .2, [0, 0, .1625], [0, 0, Math.PI / 2]); }
    const ua = add(g, mk.cap(.27, .085, .075, dark), [.12, 0, -.03], [0, Math.PI / 2, 0]);
    add(g, mk.rbox(.2, .16, .16, .04, steel, .9), [.26, 0, -.03]);
    const ga = piece('gauntlet' + s, [.18, sd * .5, .12]);
    add(ga, mk.cap(.24, .1, .12, steel), [-.12, 0, 0], [0, Math.PI / 2, 0]);
    add(ga, mk.rbox(.22, .24, .2, .05, steel, 1), [.03, 0, 0]);
    const fist = add(ga, mk.rbox(.17, .18, .19, .05, dark, 1), [.22, 0, -.01]);
    add(fist, mk.rbox(.06, .2, .05, .02, chrome, .6), [.07, 0, .07]);
    add(fist, mk.rbox(.06, .08, .06, .02, dark, .7), [-.02, sd * .1, .04]);
    const sl = add(ga, mk.tube(.03, .03, .2, hose, .5), [-.2, sd * .06, .1], [0, Math.PI / 2, 0]); add(ga, mk.tube(.017, .017, .16, chrome, .4), [-.02, sd * .06, .1], [0, Math.PI / 2, 0]);
  }
  // ---- pelvis plate, legs (thigh with plate, shin with knee and calf piston), boots (toes up)
  { const p = piece('pelvis', [.36, 0, .18], lieRot); add(p, mk.rbox(.36, .46, .2, .06, dark, 1)); add(p, mk.rbox(.06, .42, .2, .03, steel, .8), [.2, 0, -.02]); }
  for (const [s, sd] of [['L', 1], ['R', -1]]) {
    const th = piece('thigh' + s, [.66, sd * .13, .12]);
    add(th, mk.cap(.4, .12, .1, dark), [-.2, 0, 0], [0, Math.PI / 2, 0]);
    add(th, mk.rbox(.26, .2, .2, .05, steel, .9), [-.02, 0, .03]);
    const sh = piece('shin' + s, [1.05, sd * .14, .12]);
    add(sh, mk.oval(.11, .11, .1, steel, .9), [-.18, 0, .02]);
    add(sh, mk.cap(.34, .1, .12, steel), [-.16, 0, 0], [0, Math.PI / 2, 0]);
    add(sh, mk.tube(.03, .03, .2, hose, .5), [-.12, sd * .1, -.0], [0, Math.PI / 2, 0]); add(sh, mk.tube(.017, .017, .14, chrome, .4), [.06, sd * .1, -.0], [0, Math.PI / 2, 0]);
    const b = piece('boot' + s, [1.33, sd * .15, .18], lieRot);
    add(b, mk.rbox(.36, .22, .12, .04, dark, 1), [.06, 0, -.04]);
    add(b, mk.rbox(.1, .24, .07, .03, steel, .7), [.22, 0, -.06]);
    add(b, mk.rbox(.12, .2, .16, .04, steel, .8), [-.04, 0, .06]);
  }
  // ---- steam: soft sprites from the vents and the seam, bursting at t0 and thinning out
  const steamTex = texCanvas(128, 128, (c, w, h) => { const g2 = c.createRadialGradient(64, 64, 4, 64, 64, 62); g2.addColorStop(0, 'rgba(255,255,255,.95)'); g2.addColorStop(.55, 'rgba(240,242,246,.55)'); g2.addColorStop(1, 'rgba(240,242,246,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
  const puffs = Array.from({ length: 22 }, (_, i) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: steamTex, color: 0xeef0f4, transparent: true, opacity: 0, depthWrite: false })); root.add(sp); sp.userData.i = i; return sp; });
  // collect everything mk created into our pieces (mk adds to scene); keep the root in the scene
  scene.add(root); if (opt.pos) root.position.copy(opt.pos); root.rotation.z = opt.yaw || 0;
  const pilotLocal = V3(.0, 0, .088);   // the pilot's root in rig units (on the padded lining); world = root * S
  const easeO = u => 1 - (1 - clamp(u, 0, 1)) ** 3, easeIO = u => ss(clamp(u, 0, 1)), backO = u => { u = clamp(u, 0, 1); return 1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2; };
  let seedCache = null, J0 = null;
  const jitter = seed => { if (seedCache === seed) return J0; const r = rng(seed * 977 + 13); J0 = {}; for (const k in pieces) J0[k] = [r() - .5, r() - .5, r() - .5]; seedCache = seed; return J0; };
  const Q = new THREE.Quaternion(), E = new THREE.Euler(), BB = new THREE.Box3();
  const W = { root, pieces, S,
    pilot: { get pos() { root.updateMatrixWorld(true); return G.localToWorld(pilotLocal.clone()); }, get yaw() { return root.rotation.z; } },
    update(t, o = {}) {
      const split = clamp(o.split ?? 0, 0, 1), t0 = o.t0 ?? 0, js = jitter(o.seed ?? 1), age = Math.max(0, t - t0), on = split > .02 ? 1 : 0;
      const rock = on * Math.exp(-age * 2.4) * Math.sin(age * 15);
      const set = (k, dp, rot, uS = 1) => { const g = pieces[k], R0 = rest[k], j = js[k];
        g.position.copy(R0.p).add(V3(dp[0] + j[0] * .08 * uS, dp[1] + j[1] * .08 * uS, dp[2] || 0));
        E.set(rot[0] + rock * .03 * j[0], rot[1] + rock * .03 * j[1], rot[2] + j[2] * .35 * uS, 'ZYX'); Q.setFromEuler(E); g.quaternion.copy(Q).multiply(R0.q); };
      // arms move first (0 .. .6), the halves flip (.12 .. 1), the legs and pelvis slide (.05 .. .8), the helmet tips (.35 .. 1)
      const uA = easeIO(split / .7), uH = easeIO((split - .12) / .88), uL = easeIO((split - .05) / .85), uM = easeIO((split - .35) / .65);
      for (const [s, sd] of [['L', 1], ['R', -1]]) {
        set('shoulder' + s, [-.06 * uA, sd * .48 * uA], [sd * .25 * uA, 0, sd * .5 * uA], uA);
        set('gauntlet' + s, [.12 * uA, sd * .52 * uA], [sd * 1.2 * uA, 0, -sd * .35 * uA], uA);
        set('thigh' + s, [.12 * uL, sd * .34 * uL], [0, 0, sd * .45 * uL], uL);
        set('shin' + s, [.3 * uL, sd * .5 * uL], [sd * .5 * uL, 0, -sd * .3 * uL], uL);
        set('boot' + s, [.55 * uL, sd * .55 * uL], [sd * 1.45 * uL, 0, sd * .6 * uL], uL);
        // halves: rotate about the hinge (x axis) by up to 180 deg, then a small outward slide
        const g = pieces['chest' + s], ang = -sd * Math.PI * uH;
        g.position.copy(rest['chest' + s].p).add(V3(0, sd * .1 * easeO((split - .7) / .3), 0)); g.quaternion.setFromAxisAngle(V3(1, 0, 0), ang + rock * .02 * sd * (uH > .95 ? 1 : 0));
      }
      set('pelvis', [.34 * uL, .1 * uL], [0, 0, .5 * uL], uL);
      set('helmet', [-.05 * uM, -.32 * uM], [1.25 * uM, 0, .4 * uM], uM);
      // visor: in the socket until .3, drops off the brow to the floor (.3 .. .5), then rolls toward -x and +y (.5 .. 1), dying
      { const v = pieces.visor, R0 = rest.visor, uD = easeIO((split - .3) / .2), uR = easeO((split - .5) / .5), r = .026, dist = .55 * uR;
        const pDrop = V3(-.9, -.12, r), pRoll = pDrop.clone().add(V3(-.75 * dist, .66 * dist, 0)), hop = Math.sin(Math.PI * uD) * .12;
        v.position.copy(R0.p).lerp(pDrop, uD).add(V3(0, 0, hop)); if (uR > 0) v.position.copy(pRoll);
        const yawV = Math.atan2(-.66, .75), roll = dist / r + uD * 1.2;   // the housing's axis (local y) turns perpendicular to the roll path, then it spins about that axis
        v.quaternion.setFromAxisAngle(V3(0, 0, 1), yawV * uD).multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), roll));
        const dead = clamp(o.visor ?? clamp((split - .55) / .45, 0, 1), 0, 1), flick = dead > 0 && dead < 1 ? (Math.sin(t * 47) > .2 - dead ? 1 : .25) : 1, lit = (1 - dead) * flick;
        v.userData.glass.material.color.setRGB(1, .16, .16).multiplyScalar(.12 + 1.25 * lit); v.userData.light.intensity = 2.0 * lit; }
      // status lights die with the split; the cockpit lamp keeps blinking
      for (const s of ['L', 'R']) pieces['chest' + s + 'Led'].material.color.setRGB(1, .23, .19).multiplyScalar(split > .3 ? .15 : 1 + Math.max(0, Math.sin(t * 6)));
      pieces.lamp.material.color.setRGB(1, .23, .19).multiplyScalar(Math.sin(t * 5) > 0 ? 1.8 : .3);
      // floor contact: every grounded piece rests its lowest point on z = 0 of the wreck root (no floating, no sinking)
      root.updateMatrixWorld(true); const fz = root.getWorldPosition(V3()).z;
      for (const k in pieces) { if (!rest[k] || !rest[k].grounded) continue; const g = pieces[k]; BB.setFromObject(g, true); g.position.z += (fz - BB.min.z) / S; g.updateMatrixWorld(true); }
      const land = clamp((uH - .8) / .2, 0, 1);   // the halves: hinged while they swing, then they settle flat on the floor
      if (land > 0) for (const k of ['chestL', 'chestR']) { const g = pieces[k]; BB.setFromObject(g, true); g.position.z += (fz - BB.min.z) / S * land; g.updateMatrixWorld(true); }
      // steam: bursts from the vents and the opening seam at t0, then thin wisps
      const st = clamp(o.steam ?? (on * (.25 + .75 * Math.exp(-age / 1.6))), 0, 1);
      for (const sp of puffs) { const i = sp.userData.i, ph = ((age * (.55 + .1 * (i % 3)) + i / puffs.length) % 1), side = i % 2 ? 1 : -1, g = pieces[side > 0 ? 'chestL' : 'chestR'];
        const vent = g.userData.vents[(i >> 1) % 2]; vent.updateMatrixWorld(true); const src = vent.getWorldPosition(V3());
        const seam = i % 4 === 3 ? G.localToWorld(V3(-.3 + .4 * ((i * .37) % 1), 0, .3)) : src;
        sp.position.copy(root.worldToLocal(seam.clone())).add(V3(Math.sin(i * 2.1) * .25 * ph, Math.cos(i * 1.7) * .25 * ph, (.2 + 1.6 * ph) * (.6 + .4 * (i % 3) / 2)));
        const sc = (.18 + .9 * ph) * S * .5; sp.scale.set(sc, sc, 1); sp.material.opacity = st * Math.sin(Math.PI * ph) ** 1.2 * .75 * clamp((sp.getWorldPosition(V3()).distanceTo(cam.position) - .8 * S) / (1.2 * S), 0, 1);   /* puffs fade near the lens */ sp.visible = st > .01; }
    } };
  W.update(0, { split: 0 });
  return W;
}
