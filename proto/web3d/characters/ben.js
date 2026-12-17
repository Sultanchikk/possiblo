// ben: Kirito's friend in monk_crush (BIBLE §5 `ben`). Design sheet (STUDIO417: an original hero-quality build at Kirito's finish):
// role: 19, the huge gentle one; says little, says it softly, and is usually right (the Christmas photo). The friend who apologises to doors.
// centre of gravity: low and heavy, over the heels; a soft forward stoop of the upper back (he lives under ceilings), the belly a little
//   forward; he never hurries, every move starts late and finishes softly.
// proportions: 1.22 x Kirito's rig (tkActor scale), broad and round: shoulders 3.5 cm wider each side, a barrel chest and a soft belly, thick
//   arms; a head that is SMALL for the body (.88 of the role scale, round, full cheeks and a soft jowl) so the mass reads as body; BIG soft
//   hands (1.3 x, thick fingers); wide trouser legs, big boots.
// silhouette at thumbnail: a big rounded mountain with a knitted BEANIE (oatmeal, a fold-up cuff, a small pom on top) on a small round head;
//   the widest figure in any group shot. Kirito = round bald head; Haru = spikes + phone up; Ben = mountain + beanie.
// colour: the channel's dark skin; an oatmeal beanie with a darker cuff stripe; an oversized muted sage-green cable-knit sweater with
//   brown suede elbow patches; charcoal-brown wide trousers; tan-brown leather work boots with dark soles; a navy phone case.
// expression range: small round eyes under soft heavy lids (calm, sleepy, kind), soft round cream brows that tip up at the inner end
//   when he worries, a round button nose, apple-cheek arcs, a small smile as the default; mouths dash, smile, smirk, o, talk (lip-sync),
//   frown, grin (a small open crescent, no teeth), zigzag (anger, clean, no teeth); eyes normal (sleepy), half, wide, closed, happy, rage.
// garment construction: an oversized cable-knit crew-neck sweater: four cable columns down the front, a ribbed crew collar, dropped
//   shoulders, ribbed cuffs pushed to the wrist bone, a deep ribbed hem band that sits loose over the hips (live); oval suede patches on
//   the elbows; wide straight trousers breaking over the boots; lace-up work boots (shaft, toe cap, five laces, heel block, a thick lug sole);
//   a rib-knit beanie (ribs in the geometry, so the ink shows them), fold-up cuff, a blank stitched leather tag, a live pom.
// material response: matte skin; chunky wool (cable shadows, soft fuzz highlights); suede (matte, darker); oiled leather (a sheen);
//   rib knit on the beanie and cuffs; the phone screen self-lit (tiny in his hand).
// signature gesture: a small slow wave with a huge hand (only the hand moves, from the wrist, twice); ducks his head under door frames
//   (knees soft, chin down, a shoulder first) even when there is room.
// walk rhythm: slow heavy steps (cadence 1.2 of Kirito's), short stride for his size, a slight side-to-side roll; the pom bobs late on every
//   step and the sweater hem sways after his hips.
//
// Contract: ben417(id = 'BE', { home, keys, scale }) -> tkActor (scale 1.22).
//   a.face = 'eyes, brows, mouth' (eyes normal|half|wide|closed|happy|rage, brows level|raised|frown|sad, mouth dash|smile|smirk|o|talk|frown|grin|zigzag);
//   a.live = { blink 0..1, gaze [x, y], open 0..1 (lip-sync) }; a.phone = 'R' | 'L' | null; a.phoneScreen(fn(ctx, w, h)) redraws the screen.
//   benHead(a) = world head centre. BEN_POSE.* = pose presets (rest, waveA / waveB for the slow wave, duck under a frame, recoil).
//   Live parts (pure in t, from his pose history): the pom (spring chain), the sweater hem (ring drape with lag). Set a.rootAt = t => V3 when a
//   scene moves a.root over time.
//
// Plan (docs/MODULE_RULES.md §2): a) pom: fkChain one node, k 150, c 6 (underdamped: it bobs late), swing limit .55; hem: fkHem 4 rows,
//   lag = fkSpring(hip, k 110, c 8) x q; hands: poseHand then a uniform 1.3 scale about the wrist. b) only Ben's own meshes. c) the wider
//   shoulders re-solve each arm to the same wrist (no hand slide); the small head is lowered onto the neck by the radius difference (no gap);
//   the hem is pushed out of the pelvis and thighs and kept at length.

const BE = { k: .88, HX: R_HEAD * .88 * .98, HY: R_HEAD * .88 * 1.02, HZ: R_HEAD * .88 * .95, HAND: 1.3 };
function benHead(a) { return a.o.head.getWorldPosition(V3()); }

// ---------------------------------------------------------------- the face (his own design)
function benFaceMats() {   // 0 sclera, 1 ink, 2 cream lines, 3 mouth inside, 4 tongue, 5 muted (nose shadow), 6 highlight
  return [flatM('#f4efe6'), flatM('#07060a'), flatM('#ece3d6'), flatM('#3a0f1a'), flatM('#e8849a'), flatM('#4a3c48'), flatM('#ffffff')];
}
function benFace(mesh, words, live = {}) {
  const [e = 'normal', b = 'level', m = 'smile'] = (words || 'normal, level, smile').split(',').map(s => s.trim());
  const F = new Face(), CR = 2, INK = 1;
  const ex = .062, ey = -.004, R = .021 * (e === 'wide' ? 1.25 : 1), ry = R * 1.05;
  const blink = clamp(live.blink || 0, 0, 1), gz = live.gaze || [0, 0];
  const lid0 = e === 'wide' ? 0 : e === 'half' ? .55 : e === 'rage' ? .45 : .3;   // normal = sleepy, soft heavy lids
  const lid = Math.max(lid0, blink);
  for (const sd of [-1, 1]) {
    const cx = sd * ex, slope = e === 'rage' ? -sd * .6 : b === 'sad' ? sd * .4 : 0;
    const lidAt = u => ey + ry - 2 * ry * lid + (u - cx) * slope * .5;
    if (e === 'closed' || e === 'happy' || lid > .9) {
      const up = e === 'happy' ? 1 : -1;
      F.stroke(quad([cx - R * 1.25, ey - .002 * up], [cx, ey + .013 * up], [cx + R * 1.25, ey - .002 * up]), .01, .01, CR, .0042);
    } else {
      F.fan(ell(cx, ey, R, ry, 26).map(([u, v]) => [u, Math.min(v, lidAt(u))]), 0, .004);
      const pr = R * (e === 'wide' ? .45 : .62), uc = cx + gz[0] * R * .35, vc = ey - ry * .1 + gz[1] * ry * .3;
      const clip = ([u, v]) => { const du = (u - cx) / R, dv = (v - ey) / ry, dd = Math.hypot(du, dv); if (dd > .93) { u = cx + (u - cx) * .93 / dd; v = ey + (v - ey) * .93 / dd; } return [u, Math.min(v, lidAt(u) - .001)]; };
      F.fan(ell(uc, vc, pr, pr * 1.06, 20).map(clip), INK, .0052);
      if (vc + pr * .6 < lidAt(uc)) F.fan(ell(uc - sd * pr * .3, vc + pr * .4, pr * .28, pr * .28, 10), 6, .0058);
      // the soft heavy lid: a rounded cream crease over the eye (not ink: his lids are soft), the lid edge in ink
      F.stroke(quad([cx - R * 1.15, lidAt(cx - R * 1.15) + .001], [cx, lidAt(cx) + .0035], [cx + R * 1.15, lidAt(cx + R * 1.15) + .001], 10), .0055, .0055, INK, .0056);
      F.stroke(quad([cx - R * 1.05, lidAt(cx) + .011], [cx, lidAt(cx) + .016], [cx + R * 1.05, lidAt(cx) + .011], 10), .0042, .0042, CR, .0044);
    }
    F.stroke(quad([cx - R * .9, ey - ry - .006], [cx, ey - ry - .01], [cx + R * .9, ey - ry - .006], 8), .0035, .0035, CR, .0043);   // soft lower lid
    // soft round brows: short thick sausages, the inner end lifts when he worries (sad), drops for anger
    let yi = .056, yo = .054, arch = .008;
    if (b === 'raised') { yi += .012; yo += .012; arch = .011; }
    else if (b === 'frown' || e === 'rage') { yi -= .012; yo += .004; arch = .002; }
    else if (b === 'sad') { yi += .014; yo -= .004; arch = .004; }
    if (e === 'wide') { yi += .008; yo += .008; }
    const ui = cx - sd * .022, uo = cx + sd * .03;
    sausage417(F, quad([ui, yi], [(ui + uo) / 2, (yi + yo) / 2 + arch], [uo, yo], 10), .0125, CR, .0046);
    // apple-cheek arcs
    F.stroke(quad([cx + sd * .012, -.048], [cx + sd * .03, -.056], [cx + sd * .036, -.045], 8), .004, .004, CR, .0043);
  }
  // a round button nose: a soft U under a small shadow
  F.fan(ell(0, -.04, .013, .01, 18), 5, .0041);
  F.stroke(quad([-.013, -.038], [0, -.054], [.013, -.038], 10), .0048, .0048, CR, .0045);
  // mouth: small
  const my = -.086, open = clamp(live.open || 0, 0, 1), T = .0085;
  const lips = (w, h) => { F.fan(ell(0, my - h * .3, w + .0045, h + .0045, 24), CR, .0042); F.fan(ell(0, my - h * .3, w, h, 24), 3, .0047);
    if (h > .011) F.fan(ell(0, my - h * .95, w * .55, h * .35, 14).map(([u, v]) => [u, Math.max(v, my - h * 1.25)]), 4, .0051); };
  if (m === 'talk' || (open > .12 && m !== 'o' && m !== 'zigzag')) {
    if (open < .12) sausage417(F, quad([-.014, my + .002], [0, my - .004], [.014, my + .002], 8), T, CR, .0044);
    else lips(.014 - .002 * open, .004 + .015 * open);
  } else if (m === 'o') lips(.009, .011);
  else if (m === 'smile') sausage417(F, quad([-.022, my + .007], [0, my - .009], [.022, my + .007], 12), T, CR, .0044);
  else if (m === 'smirk') sausage417(F, quad([-.018, my - .002], [.004, my - .008], [.024, my + .008], 12), T, CR, .0044);
  else if (m === 'grin') { F.fan(quad([-.026, my + .006], [0, my - .028], [.026, my + .006], 16).concat(quad([.022, my + .008], [0, my + .002], [-.022, my + .008], 10)), CR, .0042);
    F.fan(quad([-.02, my + .004], [0, my - .021], [.02, my + .004], 16).concat(quad([.017, my + .005], [0, my], [-.017, my + .005], 10)), 3, .0047); F.fan(ell(0, my - .013, .009, .004, 14), 4, .0051); }
  else if (m === 'frown') sausage417(F, quad([-.02, my - .008], [0, my + .004], [.02, my - .008], 12), T, CR, .0044);
  else if (m === 'zigzag') sausage417(F, Array.from({ length: 7 }, (_, i) => [-.027 + i * .009, my + (i % 2 ? .006 : -.005)]), T, CR, .0044);
  else sausage417(F, quad([-.015, my], [0, my - .0015], [.015, my], 8), T, CR, .0044);   // dash
  setGeo(mesh, F.vs, F.fs, F.mi);
}

// ---------------------------------------------------------------- pose presets (his own units)
const BEN_POSE = {
  rest: { hz: .9, slump: .35, lean: .05, hp: .12, hr: .03, LF: [.1, .13], RF: [-.06, -.13], LH: [.04, .29, .72], cL: .3, poleL: [-.3, .7, -.6],
    RH: [.2, -.22, .93], cR: .15, prR: -.3, poleR: [-.3, -.8, -.6] },   // phone low in the big hand, the other arm hanging
  waveA: { hz: .9, slump: .3, lean: .03, hp: .06, hr: .06, LF: [.1, .13], RF: [-.06, -.13], RH: [.2, -.22, .93], cR: .15, prR: -.3, poleR: [-.3, -.8, -.6],
    LH: [.14, .37, 1.38], cL: .08, prL: -1.45, wfL: .12, poleL: [-.2, 1, -.4] },   // the small slow wave with the free hand: forearm up, the palm to the friend
  waveB: { hz: .9, slump: .3, lean: .03, hp: .06, hr: .04, LF: [.1, .13], RF: [-.06, -.13], RH: [.2, -.22, .93], cR: .15, prR: -.3, poleR: [-.3, -.8, -.6],
    LH: [.15, .33, 1.39], cL: .08, prL: -1.45, wfL: -.12, poleL: [-.2, 1, -.4] },
  duck: { hz: .84, slump: .55, lean: .32, hp: .32, hr: .08, shrug: .3, twist: -.12, LF: [.14, .13], RF: [-.08, -.13], LH: [.12, .27, .76], cL: .3, RH: [.2, -.22, .9], cR: .15, prR: -.3 },
  recoil: { hz: .88, slump: .2, lean: -.1, hp: -.05, shrug: .7, LH: [.22, .14, 1.14], cL: .2, poleL: [-.4, .7, -.6], RH: [.22, -.16, 1.1], cR: .15, prR: -.2, poleR: [-.4, -.7, -.6], LF: [.04, .13], RF: [-.12, -.14] },
};

// ---------------------------------------------------------------- the build
function ben417(id = 'BE', opt = {}) {
  const a = tkActor((o, mk) => {
    const skin = cel417('#17161d', '#0b0c14', null, 1);
    const CABLE = texCanvas(512, 512, (c, w, h) => { const r = rng(913); c.fillStyle = '#e6e6e2'; c.fillRect(0, 0, w, h);   // cable knit: purl ground, four rope cables, fuzz
      for (let y = 0; y < h; y += 6) for (let x = 0; x < w; x += 6) { c.fillStyle = `rgba(0,0,0,${.05 + r() * .05})`; c.fillRect(x + (y / 6 % 2) * 3, y, 3, 3); }
      for (const cx of [64, 192, 320, 448]) { c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(cx - 34, 0, 6, h); c.fillRect(cx + 28, 0, 6, h);
        for (let y = -40; y < h; y += 56) { c.strokeStyle = 'rgba(0,0,0,.32)'; c.lineWidth = 7; c.beginPath(); c.moveTo(cx - 20, y); c.bezierCurveTo(cx - 20, y + 24, cx + 20, y + 30, cx + 20, y + 56); c.stroke();
          c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 4; c.beginPath(); c.moveTo(cx + 20, y + 4); c.bezierCurveTo(cx + 20, y + 22, cx - 20, y + 30, cx - 20, y + 52); c.stroke(); } }
      for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(255,255,255,${r() * .1})`; c.fillRect(r() * w, r() * h, 1 + r() * 3, 1); } });
    const KNIT = texCanvas(256, 256, (c, w, h) => { const r = rng(914); c.fillStyle = '#e6e6e2'; c.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 6) for (let x = 0; x < w; x += 6) { c.fillStyle = `rgba(0,0,0,${.05 + r() * .06})`; c.fillRect(x + (y / 6 % 2) * 3, y, 3, 3); } });
    const RIB = texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#ececec'; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 10) { c.fillStyle = 'rgba(0,0,0,.26)'; c.fillRect(x, 0, 4, h); } });
    RIB.wrapS = RIB.wrapT = THREE.RepeatWrapping; RIB.repeat.set(5, 1);
    CABLE.center.set(.5, .5); CABLE.rotation = Math.PI / 2;
    const sweat = cel417('#6f8a66', '#2c3d2a', '#4d6646', .6, CABLE), sweatK = cel417('#6a8461', '#283826', '#486042', .5, KNIT), ribM = cel417('#5f7a58', '#243422', '#425a3c', .45, RIB);
    const suede = cel417('#6a4a35', '#2a1a10', null, .2), trousers = cel417('#4e473d', '#1d1a15', '#363129', .5, tkFabric('#cfc9be', 915, { stains: 8, fade: 10, seams: [256] }));
    const trousersD = cel417('#3d372f', '#14120e', null, .3);
    const leather = cel417('#8a5a34', '#3a2210', '#68411f', .9), leatherD = cel417('#6a4326', '#28160a', null, .6), lug = cel417('#2a2622', '#0c0a08', null, .2), lace = cel417('#d9c9a4', '#6f6146', null, .2);
    const oat = cel417('#d6c9ad', '#a8997a', null, .5), oatD = cel417('#bcac8c', '#8c7d60', null, .4), tag = cel417('#7a5436', '#30200f', null, .4);
    // ---- head (small for his body): a round skull, full cheeks and a soft jowl
    o.head = mk.oval(BE.HX, BE.HY, BE.HZ, skin, 1, (x, y, z) => { const k = Math.max(0, -z / BE.HZ); return [x + .01 * k, y * (1 + .07 * Math.sin(k * Math.PI) - .1 * k ** 3), z * (1 - .03 * k)]; }, [0, 0, 0], 40, 24);
    o.face = new THREE.Mesh(new THREE.BufferGeometry(), benFaceMats()); o.head.add(o.face); o.face.scale.set(BE.HX / R_HEAD * 1.035, BE.HY / R_HEAD * 1.04, BE.HZ / R_HEAD * 1.02);
    for (const sd of [-1, 1]) { const ear = new THREE.Group(); o.head.add(ear); ear.position.set(-BE.HX * .08, sd * BE.HY * .97, -BE.HZ * .14); ear.rotation.set(0, 0, sd * .3, 'ZXY');
      const lobe = mk.oval(.012, .024, .033, skin, .6); ear.add(lobe); lobe.position.set(0, sd * .009, 0);
      const rim = mk.torus(.023, .0075, skin, .45, Math.PI * 1.3); ear.add(rim); rim.rotation.set(Math.PI / 2, 0, -sd * Math.PI * .65 + Math.PI / 2, 'XYZ'); rim.position.set(.003, sd * .01, 0); }
    // ---- beanie: a rib-knit dome (ribs in the geometry), a fold-up cuff, a blank leather tag, a live pom on top
    o.beanie = new THREE.Group(); o.head.add(o.beanie); o.beanie.rotation.y = -.12;   // worn a little back on the head
    const BH = [BE.HX * 1.1, BE.HY * 1.1, BE.HZ * 1.18], CZ = BE.HZ * .3;
    { const G = new THREE.BufferGeometry(), seg = 96, rings = 20, vs = [], fs = [];
      for (let i = 0; i <= rings; i++) { const v = i / rings, el = lerp(Math.asin(CZ / BH[2]) - .05, Math.PI / 2, v);
        for (let j = 0; j < seg; j++) { const an = 2 * Math.PI * j / seg, rib = 1 + .014 * (1 - v * v) * (.5 + .5 * Math.cos(an * 24)), slouch = 1 + .06 * Math.sin(v * Math.PI) * Math.max(0, -Math.cos(an));
          vs.push(V3(BH[0] * Math.cos(el) * Math.cos(an) * rib * slouch - .012 * v * v, BH[1] * Math.cos(el) * Math.sin(an) * rib, BH[2] * Math.sin(el) * (1 + .05 * v) + .004)); } }
      for (let i = 0; i < rings; i++) for (let j = 0; j < seg; j++) { const p = i * seg + j, q = i * seg + (j + 1) % seg; fs.push([p, q, q + seg, p + seg]); }
      o.dome = mk.geom(geo(vs, fs), oat, .7); o.beanie.add(o.dome); o.dome.receiveShadow = false; void G; }
    { const seg = 96, prof = [], vs = [], fs = [], hgt = .068, th = .022;   // the cuff: a rounded-rect profile swept around the head ellipse, 24 ribs
      for (let k = 0; k < 12; k++) { const a1 = k / 12 * Math.PI * 2; prof.push([th * .5 * Math.abs(Math.cos(a1)) ** .5 * Math.sign(Math.cos(a1)), hgt * .5 * Math.abs(Math.sin(a1)) ** .5 * Math.sign(Math.sin(a1))]); }
      for (let j = 0; j < seg; j++) { const an = 2 * Math.PI * j / seg, rib = 1 + .012 * (.5 + .5 * Math.cos(an * 24));
        for (const [dr, dz] of prof) { const rr = (1.06 + dr / BE.HX) * rib; vs.push(V3(BE.HX * rr * Math.cos(an) * Math.cos(.32), BE.HY * rr * Math.sin(an) * Math.cos(.32), CZ + hgt * .5 + dz - .004)); } }
      const P = prof.length; for (let j = 0; j < seg; j++) for (let k = 0; k < P; k++) { const a1 = j * P + k, b1 = j * P + (k + 1) % P, c1 = ((j + 1) % seg) * P + (k + 1) % P, d1 = ((j + 1) % seg) * P + k; fs.push([a1, d1, c1, b1]); }
      o.cuff = mk.geom(geo(vs, fs), oatD, .75); o.beanie.add(o.cuff); o.cuff.receiveShadow = false; }
    o.tagB = mk.rbox(.008, .04, .03, .004, tag, .3); o.beanie.add(o.tagB); o.tagB.position.set(BE.HX * 1.08, BE.HY * .42, CZ + .034); o.tagB.rotation.z = .4;
    tkDecal(o.tagB, texCanvas(64, 48, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(240,225,190,.85)'; c.lineWidth = 3; c.setLineDash([5, 4]); c.strokeRect(6, 6, w - 12, h - 12); }), .036, .026, [.0045, 0, 0]);
    { const G = new THREE.IcosahedronGeometry(.048, 2), P = G.attributes.position, r = rng(916);   // the pom: a fuzzy ball (tufts in the geometry)
      for (let i = 0; i < P.count; i++) { const v = V3(P.getX(i), P.getY(i), P.getZ(i)), n = v.clone().normalize(), k = 1 + .06 * Math.sin(n.x * 29 + 1) * Math.sin(n.y * 27 + 2) * Math.sin(n.z * 31) + .025 * r(); P.setXYZ(i, n.x * .048 * k, n.y * .048 * k, n.z * .048 * k); }
      G.computeVertexNormals(); o.pom = mk.geom(G, oat, .6); }
    // ---- neck (short, thick), sweater body, collar, hem
    o.neck = mk.cap(.12, .052, .05, skin);
    o.chest = mk.rbox(.31, .46, .6, .14, sweat, 1, (x, y, z) => { const u = (z + .3) / .6, bel = Math.exp(-(((u - .3) / .22) ** 2)), fr = Math.max(0, x / .15);
      return [x * (1 + .05 * Math.sin(u * Math.PI)) + .035 * fr * bel, y * (1 + .05 * Math.sin(u * Math.PI) - .06 * ss((u - .88) / .12)), z]; });   // a barrel chest and a soft belly
    o.collar = mk.torus(.085, .022, ribM, .5); o.chest.add(o.collar); o.collar.position.set(.01, 0, .292); o.collar.scale.set(1.18, 1.25, 1); o.collar.rotation.y = -.15;
    o.hem = fkHem(mk, ribM, cel417('#2c3a2a', '#141c13', null, 0), 28, 4); o.hem.inner.material.side = THREE.BackSide;
    o.pelvis = mk.oval(.14, .19, .12, trousers, .8);
    // ---- arms: dropped shoulders, oversized sleeves, suede elbow patches, ribbed cuffs, big hands
    for (const s of ['L', 'R']) {
      o['shp' + s] = mk.oval(.1, .095, .09, sweatK, .75);
      o['ua' + s] = mk.cap(.27, .086, .078, sweatK); o['fold' + s] = mk.torus(.07, .015, sweatK, .4);
      o['fa' + s] = mk.cap(.24, .076, .066, sweatK); o['cuf' + s] = mk.cap(.05, .06, .058, ribM, .55);
      o['patch' + s] = mk.oval(.048, .036, .012, suede, .35);
      o['wr' + s] = mk.cap(.05, .036, .034, skin);
      buildHand(o, s, skin, skin, (l, a1, b1, m) => mk.cap(l, a1 * 1.14, b1 * 1.12, m), (a1, b1, c1, m, ol, sq, off) => mk.oval(a1, b1 * 1.04, c1 * 1.12, m, .78, sq, off)); o['gcf' + s].visible = false;
      o['tg' + s] = mk.cap(.4, .108, .094, trousers); o['sh' + s] = mk.tube(.088, .092, .41, trousers, 1, 24);
      o['brk' + s] = mk.torus(.084, .012, trousersD, .35);   // the trouser break over the boot
      // work boot: shaft, foot, toe cap, heel block, laces, lug sole
      const ft = mk.oval(.15, .068, .06, leather, .85, (x, y, z) => [x, y * (1 - .15 * Math.max(0, x / .15) ** 2), z < 0 ? z * .6 : z * (1 - .55 * Math.max(0, x / .15))], [.05, 0, -.03]);
      o['ft' + s] = ft;
      o['shaft' + s] = mk.cap(.12, .064, .062, leather, .7);   // the boot shaft follows the shin (inside the trouser leg)
      const toe = mk.oval(.05, .062, .032, leatherD, .45, null, [.16, 0, -.048]); ft.add(toe);
      const sole = mk.rbox(.33, .14, .026, .01, lug, .6, (x, y, z) => [x, y * (1 - .25 * Math.max(0, x / .165) ** 2), z]); ft.add(sole); sole.position.set(.05, 0, -.073);
      const heel = mk.rbox(.08, .125, .02, .006, lug, .4); ft.add(heel); heel.position.set(-.07, 0, -.09);
      for (let i = 0; i < 5; i++) { const lx = .03 - i * .022, xr = (lx - .05) / .15, zt = -.03 + .06 * Math.sqrt(Math.max(0, 1 - xr * xr)) * (1 - .55 * Math.max(0, xr)) + .004 + Math.max(0, -lx) * .55;
        const l = mk.cap(.06, .005, .005, lace, .25); ft.add(l); l.position.set(lx, -.03, Math.min(zt, .085)); l.quaternion.setFromUnitVectors(ZUP, V3(.3 * (i % 2 ? 1 : -1), 1, 0).normalize()); }
    }
    o.phone = fkPhone(o, mk, '#2b3552', 7);
    // ---------------------------------------------------------------- per frame
    return (J, t) => {
      if (!J._be) { J._be = 1;   // broad shoulders: 3.5 cm out on each side, a little forward (the stoop); arms re-solved to the same wrist
        for (const [s, sd] of [['L', 1], ['R', -1]]) { const sh = J['sh' + s].clone().add(ap(J.Mc, .012, sd * .035, -.004)), wr = J['wr' + s], pole = J['el' + s].clone().sub(J['sh' + s].clone().lerp(wr, .5));
          const [el, w2] = ik(sh, wr, DIM.ua, DIM.fa, pole.lengthSq() > 1e-8 ? pole.normalize() : ap(J.Mc, -.3, sd * .5, -.8)); J['sh' + s] = sh; J['el' + s] = el; J['wr' + s] = w2; } }
      const lv = a.live || {};
      const H = fkHistory(a, t, J, 45);
      const hc = J.hc.clone().add(ap(J.Mh, 0, 0, -(R_HEAD - BE.HZ) * .95));   // the small head sits down on the neck
      place(o.head, hc, J.Mh);
      benFace(o.face, a.face || 'normal, level, smile', lv);
      segPlace(o.neck, J.neck.clone().sub(ap(J.Mc, 0, 0, .05)), hc.clone().add(ap(J.Mh, 0, 0, -BE.HZ * .5)));
      place(o.chest, J.hip.clone().add(ap(J.Mc, 0, 0, .215)), J.Mc);
      place(o.pelvis, J.hip, J.Mp);
      // the pom: one spring node above the crown, lagging after the head (bobs late on steps and nods)
      { const top = Jh => Jh.hc.clone().add(ap(Jh.Mh, 0, 0, -(R_HEAD - BE.HZ) * .95)).add(ap(Jh.Mh, -.02, 0, BH[2] * 1.05 + .006));
        const pts = fkChain(H, { anchor: top, frame: Jh => Jh.Mh, rest: [V3(-.15, 0, 1).normalize()], seg: .036, k0: 150, k1: 150, c: 6, g: [.12], lim: .55 });
        o.pom.position.copy(pts[1]); o.pom.quaternion.setFromRotationMatrix(J.Mh); }
      // the hem: deep rib band, loose over the hips, swaying after them
      { const lag = fkSpring(H, Jh => Jh.hip.clone().add(ap(Jh.Mc, 0, 0, -.06)), 110, 8).clampLength(0, .07);
        o.hem.update(J, { top: Jh => Jh.hip.clone().add(ap(Jh.Mc, .012, 0, -.02)), frame: Jh => Jh.Mc, rx: .148, ry: .208, len: .1, flare: .1, ribs: .003, lagK: 3,
          cols: Jh => [{ k: 's', c: Jh.hip.clone().add(ap(Jh.Mp, 0, .06, -.03)), r: .16 }, { k: 's', c: Jh.hip.clone().add(ap(Jh.Mp, 0, -.06, -.03)), r: .16 },
            { k: 'c', a: Jh.hjL, b: Jh.knL, r: .11 }, { k: 'c', a: Jh.hjR, b: Jh.knR, r: .11 }] }, lag); }
      // limbs
      for (const [s, sd] of [['L', 1], ['R', -1]]) {
        const sh = J['sh' + s], el = J['el' + s], wr = J['wr' + s], u = d0(el.clone().sub(sh)), d = d0(wr.clone().sub(el));
        place(o['shp' + s], sh.clone().add(ap(J.Mc, -.01, -sd * .015, .0)), J.Mc);
        segPlace(o['ua' + s], sh, el);
        o['fold' + s].position.copy(el.clone().addScaledVector(u, -.012)); o['fold' + s].quaternion.setFromUnitVectors(ZUP, u.clone().add(d).normalize());
        const cuffAt = wr.clone().addScaledVector(d, -.04);
        segPlace(o['fa' + s], el, cuffAt); segPlace(o['cuf' + s], cuffAt.clone().addScaledVector(d, -.03), cuffAt.clone().addScaledVector(d, .015));
        segPlace(o['wr' + s], cuffAt, wr);
        // the elbow patch on the point of the elbow (outside of the bend), lying on the sleeve
        { let out = u.clone().sub(d); if (out.lengthSq() < 1e-4) out = ap(J.Mc, -1, 0, 0); out.normalize(); const ax = u.clone().add(d).normalize(), nz = out.addScaledVector(ax, -out.dot(ax)).normalize();
          place(o['patch' + s], el.clone().addScaledVector(nz, .074).addScaledVector(ax, -.01), new THREE.Matrix4().makeBasis(ax, nz.clone().cross(ax), nz)); }
        poseHand(o, s, sd, J, d); fkHandScale(o, s, J, BE.HAND);
        segPlace(o['tg' + s], J['hj' + s], J['kn' + s]);
        const shin = d0(J['an' + s].clone().sub(J['kn' + s]));
        segPlace(o['sh' + s], J['kn' + s], J['an' + s].clone().addScaledVector(shin, .02));
        segPlace(o['shaft' + s], J['an' + s].clone().addScaledVector(shin, -.015), J['an' + s].clone().addScaledVector(shin, -.13));
        o['brk' + s].position.copy(J['an' + s].clone().addScaledVector(shin, .01)); o['brk' + s].quaternion.setFromUnitVectors(ZUP, shin);
        place(o['ft' + s], J['an' + s].clone().add(V3(0, 0, -.008)), tkFeetBasis(J));
      }
      const ph = a.phone; o.phone.g.visible = !!ph;
      if (ph) fkPhonePose(o.phone, o, ph, ph === 'L' ? 1 : -1, J, BE.HAND, [.06, 0, .042]);
      return J;
    };
  }, { id, home: opt.home, keys: opt.keys, scale: opt.scale ?? 1.22 });
  a.face = 'normal, level, smile'; a.live = {}; a.phone = 'R';
  a.phoneScreen = fn => a.o.phone.screen(fn);
  if (!opt.keys) KEYS[id] = [[0, tkAt(0, BEN_POSE.rest)]];
  return a;
}
