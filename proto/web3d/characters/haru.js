// haru: Kirito's friend in monk_crush (BIBLE §5 `haru`). Design sheet (STUDIO417: an original hero-quality build at Kirito's finish):
// role: 19, the sarcastic one; organises everybody's life through his phone; the group-date plotter. Never without the phone in a hand.
// centre of gravity: slightly behind the hips, a lazy slouch: pelvis forward, shoulders back and one dropped; weight on one leg; he leans
//   on things (door frames, counters, Ben) with one shoulder rather than stand on his own.
// proportions: 1.0 x Kirito's rig (tkActor scale), slim-average: a touch narrower in the shoulders than Kirito, long forearms; the head a
//   narrower oval (.92 / .9 / 1.0 of R_HEAD) with a slightly pointed chin; small ears, a steel stud in his left ear.
// silhouette at thumbnail: a CROWN OF SPIKES (11 swept-back points + a forward quiff) on top of an orange box with a hood lump on the back,
//   one arm always up with a phone. Kirito = round bald head; Yuna = ponytail; Ben = huge + beanie; Haru = spikes + raised phone.
// colour: the channel's dark skin; very dark warm brown hair with a copper rim and cream-amber sheen streaks; ORANGE hoodie (his accent)
//   with a burnt-orange lining and ribs; dark indigo jeans; chunky white-and-grey sneakers; a graphite phone case.
// expression range: narrow half-lidded cocky eyes (heavy flat upper lid, small pupils) that open wide only in shock; sharp angular cream
//   brows, the left one always a little higher; a one-sided smirk as the default mouth (his left corner up, a dimple tick); mouths dash,
//   smile, smirk, o, talk (lip-sync open), frown, grin (open crescent, no teeth), zigzag (anger, clean, no teeth); eyes normal (half-lidded),
//   half (bored), wide, closed, happy (^^), rage; brows level, raised (one higher), frown (a sharp V), sad.
// garment construction: a boxy jersey hoodie: drop-shoulder seams, a kangaroo pocket with stitched openings, the hood lying folded on his
//   back (its rim rolled, a burnt-orange lining showing), a crossed neckline with two metal eyelets and two cream drawstrings with aglets,
//   ribbed cuffs pushed up the forearm, a ribbed hem band, a small white "signal bars" print on the chest; slim dark jeans (side seams,
//   faded knees, a single turn-up); chunky sneakers (thick two-tone sole, toe cap, laces, heel tab).
// material response: matte skin; hair with a copper rim and fixed anime sheen streaks; soft jersey (fine weave, faded patches); denim weave;
//   rubber soles; the phone screen self-lit (it lights his face in the dusk shots).
// signature gesture: the phone held up at someone's nose (screen first); leaning on a door frame with one shoulder, ankles crossed.
// walk rhythm: loose, slightly bouncy steps (cadence .95 of Kirito's), the head tipped to the phone, the free hand in the pocket; the
//   drawstrings swing and the hood bounces on his back, the spikes flick after the head on stops.
//
// Contract: haru417(id = 'HA', { home, keys, scale }) -> tkActor.
//   a.face = 'eyes, brows, mouth' (eyes normal|half|wide|closed|happy|rage, brows level|raised|frown|sad, mouth dash|smile|smirk|o|talk|frown|grin|zigzag);
//   a.live = { blink 0..1, gaze [x, y], open 0..1 (lip-sync) }; a.phone = 'R' | 'L' | null (which hand holds it; null hides it);
//   a.phoneScreen(fn(ctx, w, h)) redraws the 256x512 screen; a.o.phone.g = the phone group (world placement after tkPose).
//   haruHead(a) = world head centre (cameras). HARU_POSE.* = pose presets in his own units (phoneUp at someone's nose, lean on a frame, etc.).
//   Live parts (pure in t, from his pose history fkHistory): drawstrings (spring chains), hood (lag), hem (ring drape with lag), 5 long
//   spikes (spring lag after the head). If a scene moves a.root over time, set a.rootAt = t => V3 so the history includes it.
//
// Plan (docs/MODULE_RULES.md §2): a) strings: fkChain k 210 -> 90, c 10, gravity-blended rest, colliders torso capsule + pocket slab;
//   spikes: one virtual 12 cm lock lagged after the head (k 260, c 12) -> rotation about each spike root, gain per spike; hood: fkSpring of the
//   neck point (k 90, c 8) -> a pitch / roll about the neckline; hem: fkHem rows with lag x q. b) only Haru's own meshes. c) the shoulder
//   narrowing re-solves the arm to the same wrist (no hand slide); strings and hem are pushed out of the body and kept at length.

const HA = { HX: R_HEAD * .92, HY: R_HEAD * .9, HZ: R_HEAD * 1.0 };
function haruHead(a) { return a.o.head.getWorldPosition(V3()); }

// ---------------------------------------------------------------- the face (his own design)
function haruFaceMats() {   // 0 sclera, 1 ink, 2 cream lines, 3 mouth inside, 4 tongue, 5 muted (nose), 6 pupil highlight
  return [flatM('#f4efe6'), flatM('#07060a'), flatM('#ece3d6'), flatM('#3a0f1a'), flatM('#e8849a'), flatM('#4a3c48'), flatM('#ffffff')];
}
function haruFace(mesh, words, live = {}) {
  const [e = 'normal', b = 'level', m = 'smirk'] = (words || 'normal, level, smirk').split(',').map(s => s.trim());
  const F = new Face(), CR = 2, INK = 1;
  const ex = .066, ey = .006, R = .031 * (e === 'wide' ? 1.05 : 1), ry = R * (e === 'wide' ? 1.05 : .78);
  const blink = clamp(live.blink || 0, 0, 1), gz = live.gaze || [0, 0];
  const lid0 = e === 'wide' ? .02 : e === 'half' ? .52 : e === 'rage' ? .46 : .34;   // normal = the cocky half-lid
  const lid = Math.max(lid0, blink);
  for (const sd of [-1, 1]) {
    const cx = sd * ex, left = sd > 0;
    const slope = e === 'rage' ? -sd * .5 : e === 'wide' ? 0 : sd * .1;   // the lid tilts down at the outer corner a touch (lazy)
    const lidAt = u => ey + ry - 2 * ry * lid + (u - cx) * slope * .5;
    if (e === 'closed' || e === 'happy' || lid > .9) {
      const up = e === 'happy' ? 1 : -1;
      F.stroke(quad([cx - R * 1.1, ey - .003 * up], [cx, ey + .014 * up], [cx + R * 1.1, ey - .003 * up]), .011, .011, CR, .0042);
    } else {
      F.fan(ell(cx, ey, R * 1.08, ry, 30).map(([u, v]) => [u, Math.min(v, lidAt(u))]), 0, .004);
      const pr = R * (e === 'wide' ? .34 : .44), uc = cx + gz[0] * R * .45 - sd * .003, vc = ey - ry * .12 + gz[1] * ry * .3;
      const clip = ([u, v]) => { const du = (u - cx) / (R * 1.08), dv = (v - ey) / ry, dd = Math.hypot(du, dv); if (dd > .94) { u = cx + (u - cx) * .94 / dd; v = ey + (v - ey) * .94 / dd; } return [u, Math.min(v, lidAt(u) - .001)]; };
      F.fan(ell(uc, vc, pr, pr * 1.1, 20).map(clip), INK, .0052);
      if (vc + pr * .7 < lidAt(uc)) F.fan(ell(uc + sd * pr * .25, vc + pr * .42, pr * .3, pr * .3, 10), 6, .0058);
      // the heavy upper lid: a thick ink bar along the lid line, longer at the outer corner (a flick)
      const L = []; for (let i = 0; i <= 12; i++) { const u = cx - sd * R * 1.15 + sd * R * 2.45 * i / 12; L.push([u, lidAt(u) + .0022 - (i > 10 ? (i - 10) * .0018 : 0)]); }
      F.stroke(L, .0085, .0105, INK, .0056);
      F.stroke(quad([cx - R * .7, ey - ry - .004], [cx, ey - ry - .007], [cx + R * .7, ey - ry - .004], 8), .0035, .0035, CR, .0043);   // a faint lower-lid line
    }
    // sharp angular brows: three points, a hard peak two thirds out; the left one rides higher (his tell)
    let yi = .07, yp = .083, yo = .075;
    if (b === 'raised') { if (left) { yi += .016; yp += .024; yo += .016; } else { yi += .004; yp += .006; yo += .002; } }
    else if (b === 'frown' || e === 'rage') { yi -= .016; yp -= .004; yo += .002; }
    else if (b === 'sad') { yi += .012; yp += .004; yo -= .008; }
    else if (left) { yp += .004; yo += .003; }
    if (e === 'wide') { yi += .01; yp += .012; yo += .01; }
    const ui = cx - sd * .03, up = cx + sd * .016, uo = cx + sd * .042;
    F.stroke([[ui, yi], [lerp(ui, up, .5), lerp(yi, yp, .55)], [up, yp], [uo, yo]], .0125, .0035, CR, .0046);
  }
  // nose: a small angular tick
  F.stroke([[.008, -.032], [-.002, -.05], [-.009, -.051]], .0055, .004, 5, .0044);
  // mouth
  const my = -.09, open = clamp(live.open || 0, 0, 1), T = .0085;
  const lips = (w, h) => { F.fan(ell(.002, my - h * .3, w + .0045, h + .0045, 24), CR, .0042); F.fan(ell(.002, my - h * .3, w, h, 24), 3, .0047);
    if (h > .012) F.fan(ell(.002, my - h * .95, w * .55, h * .35, 14).map(([u, v]) => [u, Math.max(v, my - h * 1.25)]), 4, .0051); };
  if (m === 'talk' || (open > .12 && m !== 'o' && m !== 'zigzag')) {
    if (open < .12) sausage417(F, quad([-.016, my - .002], [.004, my - .006], [.022, my + .002], 8), T, CR, .0044);
    else lips(.017 - .003 * open, .004 + .018 * open);
  } else if (m === 'o') lips(.01, .013);
  else if (m === 'smirk') { sausage417(F, quad([-.024, my - .004], [.006, my - .011], [.031, my + .011], 14), T, CR, .0044);
    F.stroke([[.033, my + .016], [.038, my + .006]], .005, .003, CR, .0045); }   // the dimple tick at the high corner
  else if (m === 'smile') sausage417(F, quad([-.028, my + .008], [0, my - .012], [.03, my + .01], 14), T, CR, .0044);
  else if (m === 'grin') { const P = quad([-.032, my + .008], [.002, my - .032], [.034, my + .012], 16).concat(quad([.028, my + .012], [.002, my + .002], [-.026, my + .008], 10));
    F.fan(P, CR, .0042); F.fan(quad([-.026, my + .005], [.002, my - .025], [.028, my + .008], 16).concat(quad([.024, my + .008], [.002, my], [-.022, my + .005], 10)), 3, .0047);
    F.fan(ell(.002, my - .016, .011, .005, 14), 4, .0051); }
  else if (m === 'frown') sausage417(F, quad([-.024, my - .01], [0, my + .004], [.024, my - .008], 12), T, CR, .0044);
  else if (m === 'zigzag') sausage417(F, Array.from({ length: 7 }, (_, i) => [-.03 + i * .01, my + (i % 2 ? .007 : -.005)]), T, CR, .0044);
  else sausage417(F, quad([-.018, my], [.002, my - .002], [.02, my + .001], 8), T, CR, .0044);   // dash
  setGeo(mesh, F.vs, F.fs, F.mi);
}

// ---------------------------------------------------------------- a hair spike: a curved, flattened, tapered cone along +Z, with a sheen streak
function haruSpikeGeo(len, r0, bend, flat = .62, seg = 10, rings = 9) {
  const vs = [], fs = [], hs = [], hf = [], C = u => V3(bend * u * u * len, 0, u * len);
  for (let i = 0; i < rings; i++) { const u = i / (rings - 1), c = C(u), r = Math.max(.0008, r0 * (1 - u) ** 1.05 * (1 + .25 * Math.sin(u * Math.PI) * (1 - u)));
    for (let k = 0; k < seg; k++) { const an = 2 * Math.PI * k / seg; vs.push(V3(c.x + Math.cos(an) * r * flat, c.y + Math.sin(an) * r, c.z)); } }
  for (let i = 0; i < rings - 1; i++) for (let k = 0; k < seg; k++) { const a = i * seg + k, b = i * seg + (k + 1) % seg; fs.push([a, b, b + seg, a + seg]); }
  const tip = vs.length; vs.push(C(1).add(V3(bend * .02, 0, .002))); for (let k = 0; k < seg; k++) fs.push([(rings - 1) * seg + k, (rings - 1) * seg + (k + 1) % seg, tip]);
  const base = vs.length; vs.push(V3(0, 0, -.01)); for (let k = 0; k < seg; k++) fs.push([base, (k + 1) % seg, k]);
  // sheen: a thin strip on the spike's -x (front/upper) face from 18 % to 62 % of its length
  for (let i = 0; i <= 8; i++) { const u = .22 + .3 * i / 8, c = C(u), r = r0 * (1 - u) ** 1.05 * (1 + .25 * Math.sin(u * Math.PI) * (1 - u)), w = r * .16 * Math.sin(Math.PI * i / 8) + .0006;
    for (const d of [-1, 1]) hs.push(V3(c.x - r * flat - .0016, c.y + d * w + r * .25, c.z)); }
  for (let i = 0; i < 8; i++) hf.push([2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1]);
  return [geo(vs, fs), geo(hs, hf)];
}

// ---------------------------------------------------------------- pose presets (his own units; LH/RH in the role frame)
const HARU_POSE = {
  rest: { hz: .905, hy: -.02, roll: .05, hr: -.05, hp: .16, lean: -.03, slump: .1, LF: [.07, .1], RF: [-.04, -.1],
    LH: [.13, .1, .86], cL: .55, poleL: [-.6, .8, -.2], RH: [.25, -.09, 1.1], cR: .15, prR: -.4, poleR: [-.2, -.9, -.4] },   // left hand in the pocket, phone at chest, head down to it
  phoneUp: { hz: .91, hy: .01, roll: -.03, hr: .1, hp: -.04, lean: .06, LH: [.13, .1, .86], cL: .55, poleL: [-.6, .8, -.2],
    RH: [.45, -.08, 1.33], cR: .15, prR: -1.5, wfR: -1.2, poleR: [-.4, -.9, -.4], LF: [.12, .1], RF: [-.08, -.1] },   // screen first, at someone's nose
  lean: { hz: .9, hy: -.06, roll: .16, hr: -.14, hp: .05, lean: -.04, twist: .12, LH: [.1, .09, .86], cL: .55, poleL: [-.6, .8, -.2],
    RH: [.24, -.13, 1.06], cR: .15, prR: -.4, LF: [.1, .02], RF: [.02, -.06] },   // one shoulder on a frame (to his right), ankles nearly crossed
  recoil: { hz: .885, lean: -.15, hp: -.12, shrug: .55, LH: [.2, .2, 1.2], cL: .05, prL: 1.2, poleL: [-.5, .8, -.6], RH: [.16, -.1, 1.02], cR: .15, prR: -.1, poleR: [-.3, -.9, -.6], LF: [.02, .1], RF: [-.14, -.12] },
};

// ---------------------------------------------------------------- the build
function haru417(id = 'HA', opt = {}) {
  const a = tkActor((o, mk) => {
    const skin = cel417('#17161d', '#0b0c14', null, 1);
    const hair = cel417('#4a2a1c', '#160b07', '#2f1a11', 1.35), sheen = flatM('#cf9a6c');   // very dark warm brown with a light rim; cream-amber streaks
    const HT = tkFabric('#e0e0e0', 811, { stains: 4, fade: 16, seams: [128, 384] });
    const hood = cel417('#f07a2a', '#9c3a10', '#cc5a1c', .7, HT), hoodD = cel417('#d0601c', '#7c2a08', '#a8481a', .5, HT), lining = cel417('#c2521c', '#6a2408', null, .3);
    const RIB = texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#ececec'; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 8) { c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(x, 0, 3, h); } });
    RIB.wrapS = RIB.wrapT = THREE.RepeatWrapping; RIB.repeat.set(6, 1);
    const rib = cel417('#dc6620', '#86300c', '#b24c16', .5, RIB);
    const JT = tkFabric('#cfd4e0', 812, { stains: 6, fade: 22, seams: [70, 440], stain: '200,210,230' });
    const jeans = cel417('#33405f', '#121828', '#232d45', .6, JT), jeansD = cel417('#283350', '#0c1120', null, .4, JT);
    const shoeW = cel417('#f2f0ea', '#8d8a84', '#c4c1ba', .4), shoeG = cel417('#8e939c', '#3d4048', null, .3), sole = cel417('#e4dfd3', '#7f7a6f', null, .2), soleD = cel417('#55585f', '#202227', null, .2);
    const steel = cel417('#d6dbe2', '#6a707a', null, 1.2), cream = cel417('#efe6d2', '#8f866f', null, .3);
    // ---- head and face
    o.head = mk.oval(HA.HX, HA.HY, HA.HZ, skin, 1, (x, y, z) => { const k = Math.max(0, -z / HA.HZ); return [x + .016 * k * k, y * (1 - .3 * k * k), z * (1 + .04 * k)]; }, [0, 0, 0], 40, 24);   // a narrower jaw, a slightly pointed chin
    o.face = new THREE.Mesh(new THREE.BufferGeometry(), haruFaceMats()); o.head.add(o.face); o.face.scale.set(HA.HX / R_HEAD * 1.03, HA.HY / R_HEAD * 1.04, HA.HZ / R_HEAD * 1.02);
    // ears (small C rims) and the stud in his left ear
    for (const sd of [-1, 1]) { const ear = new THREE.Group(); o.head.add(ear); ear.position.set(-HA.HX * .1, sd * HA.HY * .96, -HA.HZ * .1); ear.rotation.set(0, 0, sd * .4, 'ZXY');
      const lobe = mk.oval(.011, .02, .03, skin, .6); ear.add(lobe); lobe.position.set(0, sd * .008, 0);
      const rim = mk.torus(.02, .0065, skin, .45, Math.PI * 1.3); ear.add(rim); rim.rotation.set(Math.PI / 2, 0, -sd * Math.PI * .65 + Math.PI / 2, 'XYZ'); rim.position.set(.003, sd * .009, 0);
      if (sd > 0) { const stud = mk.oval(.0065, .0065, .0065, steel, .3); ear.add(stud); stud.position.set(.008, sd * .016, -.022); } }
    // hair cap: a close shell over the skull with a sharp hairline (high at the temples, a point at the centre front)
    const HC = [HA.HX * 1.06, HA.HY * 1.07, HA.HZ * 1.07];
    o.hair = mk.oval(HC[0], HC[1], HC[2], hair, .8, (x, y, z) => {
      const nx = x / HC[0], ny = y / HC[1], nz = z / HC[2];
      const saw = Math.abs(((ny * 4.2 + 10.5) % 1) - .5) * 2, line = .6 - .1 * Math.abs(ny) + .14 * Math.max(0, Math.abs(ny) - .55) - .14 * saw * (1 - ss((Math.abs(ny) - .55) / .2));   // a jagged fringe: 4 points over the forehead
      const face = nx > .08 && nz < line, low = nz < lerp(-.25, .3, clamp((nx + 1) / 1.1, 0, 1)) && Math.abs(ny) > .5 && nx > -.2;
      const saw2 = Math.abs(((Math.atan2(ny, -nx) * 2.4 + 10.5) % 1) - .5) * 2, nape = nx < .2 && nz < -.34 + .14 * saw2;   // a jagged nape line
      if (face || low || nape) { const k = .9; return [x * k, y * k, z * k]; }
      return [x, y, z]; }, [0, 0, .006], 48, 30);
    o.head.add(o.hair);
    // the crown of spikes: [azimuth (0 front, + his left), elevation, length, base r, bend, direction tweak [fwd, left, up], live gain]
    const SP = [[0, .98, .15, .05, .45, [.8, 0, .6], .5], [.42, .95, .15, .047, .45, [.55, .35, .75], .45], [-.42, .95, .15, .047, .45, [.55, -.35, .75], .45],
      [0, 1.3, .21, .056, .5, [-.3, 0, 1], 1], [.55, 1.18, .19, .052, .5, [-.45, .5, .8], .9], [-.55, 1.18, .19, .052, .5, [-.45, -.5, .8], .9],
      [1.25, .8, .17, .046, .55, [-.75, .65, .2], .6], [-1.25, .8, .17, .046, .55, [-.75, -.65, .2], .6], [2.15, .85, .19, .052, .6, [-.75, .5, .6], .8],
      [-2.15, .85, .19, .052, .6, [-.75, -.5, .6], .8], [Math.PI, .72, .2, .055, .6, [-.8, 0, .62], 1], [Math.PI, .2, .14, .048, .5, [-.9, 0, .1], .5]];
    o.spikes = SP.map(([f, el, len, r0, bend, dw, gain]) => {
      const root = V3(HC[0] * .92 * Math.cos(el) * Math.cos(f), HC[1] * .92 * Math.cos(el) * Math.sin(f), HC[2] * .92 * Math.sin(el) + .006);
      const piv = new THREE.Group(); o.head.add(piv); piv.position.copy(root);
      const dir = V3(...dw).normalize(), q = new THREE.Quaternion().setFromUnitVectors(ZUP, dir);
      const inner = new THREE.Group(); piv.add(inner); inner.quaternion.copy(q);
      // keep the bend in the plane of the sweep: rotate the spike about its own axis so +x bends toward the back of the head
      const side = V3(1, 0, 0).applyQuaternion(q), want = V3(-1, 0, 0).addScaledVector(dir, dir.x).normalize();
      inner.rotateZ(Math.atan2(side.clone().cross(want).dot(dir), side.dot(want)));
      const [G, GH] = haruSpikeGeo(len, r0, bend); const m = mk.geom(G, hair, .75); inner.add(m);
      const sh = new THREE.Mesh(GH, sheen); sh.material.side = THREE.DoubleSide; inner.add(sh);
      return { piv, gain, base: piv.quaternion.clone() }; });
    // ---- neck, hoodie body, pocket, print, hood, neckline, strings
    o.neck = mk.cap(.15, .036, .033, skin);
    o.chest = mk.rbox(.235, .335, .57, .095, hood, 1, (x, y, z) => { const u = (z + .285) / .57;   // boxy: straight sides, a soft chest, drop shoulders
      return [x * (.94 + .06 * Math.sin(u * Math.PI)) + .008 * Math.max(0, x / .12) * Math.exp(-(((u - .7) / .15) ** 2)), y * (.95 + .05 * ss((u - .2) / .5) - .07 * ss((u - .9) / .1)), z]; });
    o.pocket = mk.rbox(.016, .225, .135, .01, hoodD, .55, (x, y, z) => { const u = (z + .0675) / .135; return [x - y * y * 1.25, y * (1 - .18 * u), z]; });   // the kangaroo pocket: wider at the bottom
    o.chest.add(o.pocket); o.pocket.position.set(.113, 0, -.175);
    tkDecal(o.pocket, texCanvas(256, 160, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(70,24,4,.75)'; c.lineWidth = 4; c.setLineDash([8, 6]);
      c.beginPath(); c.moveTo(14, 10); c.lineTo(w - 14, 10); c.lineTo(w - 4, h - 12); c.lineTo(4, h - 12); c.closePath(); c.stroke(); c.setLineDash([]);
      c.fillStyle = 'rgba(60,18,2,.6)'; for (const sd of [-1, 1]) { c.beginPath(); const x0 = w / 2 + sd * w * .42; c.moveTo(x0, 22); c.lineTo(x0 + sd * 9, h - 26); c.lineTo(x0 + sd * 3, h - 26); c.lineTo(x0 - sd * 6, 22); c.fill(); } }), .2, .12, [.0095, 0, 0]);
    tkDecal(o.chest, texCanvas(128, 128, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = '#f7f2e8'; for (let i = 0; i < 4; i++) c.fillRect(18 + i * 24, 96 - i * 22, 16, 22 + i * 22);
      c.strokeStyle = '#f7f2e8'; c.lineWidth = 6; c.beginPath(); c.moveTo(14, 18); c.lineTo(110, 112); c.stroke(); }), .052, .052, [.122, .07, .13]);   // "no signal": four bars, struck out
    // neckline: a ribbed ring; the hood rim crosses over at the front, two eyelets
    o.collar = mk.torus(.078, .014, rib, .45); o.chest.add(o.collar); o.collar.position.set(-.004, 0, .282); o.collar.scale.set(1.15, 1.2, 1); o.collar.rotation.y = -.18;
    for (const sd of [-1, 1]) { const flap = mk.rbox(.012, .06, .07, .006, hood, .45); o.chest.add(flap); flap.position.set(.098, sd * .03, .246); flap.rotation.set(sd * .55, -.35, 0);
      const ey = mk.torus(.0065, .0022, steel, .25); o.chest.add(ey); ey.position.set(.108, sd * .034, .232); ey.rotation.y = Math.PI / 2 - .35; }
    // the hood lying down on the upper back: a soft folded shell, a rolled U-shaped rim around its opening, the burnt-orange lining inside
    //   the U, a centre seam; the whole hood hangs from a pivot at the back of the neckline (it bounces with lag, see poseVisual)
    o.hoodP = new THREE.Group(); o.chest.add(o.hoodP); o.hoodP.position.set(-.085, 0, .27);
    { const sh = mk.oval(.05, .155, .15, hood, .9, (x, y, z) => { const v = (z + .15) / .3; return [x * (.75 + .25 * v) - .035 * (1 - v) * (1 - v) + .02 * (y / .155) ** 2, y * (.62 + .38 * Math.sin(Math.min(1, v * 1.2) * Math.PI * .5)), z]; }, [-.035, 0, -.13]);
      o.hoodP.add(sh); o.hoodShell = sh;
      const U = [[.03, .1, .02], [-.02, .125, -.02], [-.07, .125, -.08], [-.09, .09, -.14], [-.098, .035, -.175], [-.1, 0, -.18]];
      const path = U.concat(U.slice(0, -1).reverse().map(([x, y, z]) => [x, -y, z])).map(v => V3(...v));
      const rimG = mk.geom(geo(...tubeGeo(path, .017, 12)), hoodD, .5); o.hoodP.add(rimG);
      const lin = mk.oval(.012, .095, .075, lining, .3, (x, y, z) => [x - .03 * (z / .075 + 1) ** 2 * .5, y * (1 - .35 * Math.max(0, -z / .075)), z]); o.hoodP.add(lin); lin.position.set(-.06, 0, -.075); lin.rotation.y = -.45;
      tkDecal(sh, texCanvas(64, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(70,24,4,.7)'; c.lineWidth = 5; c.setLineDash([10, 7]); c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, h); c.stroke(); }), .025, .16, [-.098, 0, -.16], [Math.PI / 2, 0, -Math.PI / 2]); }
    // drawstrings: live tubes, cream cord with plastic aglets
    o.strs = [0, 1].map(() => fkTube(mk, cream, 14, 8, () => [.0055, .0055], .35));
    o.aglet = [0, 1].map(() => mk.cap(.022, .0062, .0058, cel417('#cfc8b6', '#5d5848', null, .5), .3));
    // hem: a ribbed live band; the hoodie body ends inside it
    o.hem = fkHem(mk, rib, cel417('#7c2c0a', '#3a1204', null, 0), 26, 4); o.hem.inner.material.side = THREE.BackSide;
    o.pelvis = mk.oval(.1, .142, .108, jeans, .8);
    // ---- arms: drop shoulder, loose jersey sleeves (a fold at the elbow), ribbed cuffs pushed up, bare wrists
    for (const s of ['L', 'R']) {
      o['shp' + s] = mk.oval(.075, .07, .066, hood, .75);
      o['seam' + s] = mk.torus(.062, .004, hoodD, .25);
      o['ua' + s] = mk.cap(.27, .064, .058, hood); o['fold' + s] = mk.torus(.052, .012, hood, .4);
      o['fa' + s] = mk.cap(.19, .058, .05, hood); o['cuf' + s] = mk.cap(.045, .045, .043, rib, .55);
      o['wr' + s] = mk.cap(.1, .029, .024, skin);
      buildHand(o, s, skin, skin, (l, a1, b1, m) => mk.cap(l * 1.06, a1 * .86, b1 * .82, m), (a1, b1, c1, m, ol, sq, off) => mk.oval(a1 * .92, b1 * .86, c1 * .85, m, .78, sq, off)); o['gcf' + s].visible = false;
      o['tg' + s] = mk.cap(.4, .074, .062, jeans); o['sh' + s] = mk.cap(.37, .056, .048, jeans);
      o['knee' + s] = mk.oval(.06, .062, .05, jeans, .5);
      o['tu' + s] = mk.torus(.052, .011, jeansD, .4);   // the turn-up
      // chunky sneaker: white upper, grey panel, a thick two-tone sole, toe cap, laces, heel tab
      const ft = mk.oval(.13, .056, .052, shoeW, .85, (x, y, z) => [x, y * (1 - .22 * Math.max(0, x / .13) ** 2), z < 0 ? z * .55 : z * (.95 - .55 * Math.max(0, x / .13))], [.05, 0, -.026]);
      o['ft' + s] = ft;
      const sl = mk.oval(.142, .064, .02, sole, .55, (x, y, z) => [x, y * (1 - .18 * Math.max(0, x / .142) ** 2), z], [.05, 0, -.058]); ft.add(sl);
      const sl2 = mk.oval(.143, .065, .007, soleD, .3, null, [.05, 0, -.074]); ft.add(sl2);
      const pnl = mk.oval(.06, .058, .034, shoeG, .45, null, [-.02, 0, -.03]); ft.add(pnl);
      const toe = mk.oval(.04, .05, .024, shoeG, .4, null, [.142, 0, -.042]); ft.add(toe);
      const tab = mk.rbox(.012, .026, .04, .004, shoeG, .3); ft.add(tab); tab.position.set(-.062, 0, .012);
      for (const lx of [.005, .03, .055, .08]) { const xr = (lx - .05) / .13, zt = -.026 + .052 * Math.sqrt(Math.max(0, 1 - xr * xr)) * (.95 - .55 * Math.max(0, xr)) + .002, yh = .022 * (1 - .22 * Math.max(0, xr) ** 2);
        const lace = mk.cap(2 * yh, .0042, .0042, cel417('#41444c', '#15161a', null, .2), .25); ft.add(lace); lace.position.set(lx, -yh, zt); lace.quaternion.setFromUnitVectors(ZUP, V3(.25, 1, 0).normalize()); }
    }
    // ---- the phone
    o.phone = fkPhone(o, mk, '#2a2e36', 3);
    // ---------------------------------------------------------------- per frame
    const DT = FK_DT;
    return (J, t) => {
      if (!J._ha) { J._ha = 1;   // a slimmer shoulder line, 1.2 cm in on each side; the arm re-solved to the same wrist (no hand slide)
        for (const [s, sd] of [['L', 1], ['R', -1]]) { const sh = J['sh' + s].clone().add(ap(J.Mc, -.005, -sd * .012, -.006)), wr = J['wr' + s], pole = J['el' + s].clone().sub(J['sh' + s].clone().lerp(wr, .5));
          const [el, w2] = ik(sh, wr, DIM.ua, DIM.fa, pole.lengthSq() > 1e-8 ? pole.normalize() : ap(J.Mc, -.3, sd * .5, -.8)); J['sh' + s] = sh; J['el' + s] = el; J['wr' + s] = w2; } }
      const lv = a.live || {};
      const H = fkHistory(a, t, J, 45);
      place(o.head, J.hc, J.Mh);
      haruFace(o.face, a.face || 'normal, level, smirk', lv);
      segPlace(o.neck, J.neck.clone().sub(ap(J.Mc, 0, 0, .04)), J.hc.clone().add(ap(J.Mh, 0, 0, -HA.HZ * .55)));
      place(o.chest, J.hip.clone().add(ap(J.Mc, 0, 0, .225)), J.Mc);
      place(o.pelvis, J.hip, J.Mp);
      // spikes: a virtual lock (crown -> 12 cm up-back) lagged after the head; its offset in the head frame tips every spike about its root
      { const hp = (Jh, x, y, z) => Jh.hc.clone().add(ap(Jh.Mh, x, y, z)), rest = V3(-.35, 0, 1).normalize();
        const tip = fkChain(H, { anchor: Jh => hp(Jh, 0, 0, HA.HZ), frame: Jh => Jh.Mh, rest: [rest], seg: .12, k0: 260, k1: 260, c: 12, g: [0], lim: .35 })[1];
        const dv = tip.sub(J.hc).applyMatrix4(J.Mh.clone().transpose()).sub(V3(0, 0, HA.HZ).addScaledVector(rest, .12));
        const rx = clamp(dv.y / .1, -.3, .3), ry = clamp(-dv.x / .1, -.25, .25);
        for (const sp of o.spikes) { sp.piv.quaternion.copy(sp.base); sp.piv.rotation.x += rx * sp.gain; sp.piv.rotation.y += ry * sp.gain; } }
      // hood: lag of the neck point in the chest frame -> pitch (bounces on the back) and roll
      { const lag = fkSpring(H, Jh => Jh.neck, 90, 8).applyMatrix4(J.Mc.clone().transpose());
        o.hoodP.rotation.set(clamp(lag.y * 5, -.2, .2), clamp(-.08 + lag.z * 6 - lag.x * 3, -.3, .2), 0); }
      // drawstrings from the eyelets, over the chest and the pocket
      for (const [i, sd] of [[0, 1], [1, -1]]) {
        const anc = Jh => Jh.hip.clone().add(ap(Jh.Mc, .118, sd * .034, .232 + .225 - .005));
        const pts = fkChain(H, { anchor: anc, frame: Jh => Jh.Mc, rest: [V3(.35, sd * .04, -1).normalize(), V3(.12, -sd * .02, -1).normalize(), V3(.06, 0, -1).normalize(), V3(.03, sd * .03, -1).normalize()],
          seg: .045, k0: 210, k1: 90, c: 10, g: [.2, .4, .55, .7], lim: .8,
          cols: Jh => [{ k: 'c', a: Jh.hip.clone().add(ap(Jh.Mc, -.005, 0, .12)), b: Jh.hip.clone().add(ap(Jh.Mc, -.005, 0, .44)), r: .127 }, { k: 'c', a: Jh.hip.clone().add(ap(Jh.Mc, .1, -.08, .05)), b: Jh.hip.clone().add(ap(Jh.Mc, .1, .08, .05)), r: .042 }] });
        o.strs[i].update(pts);
        const n = pts.length, d = d0(pts[n - 1].clone().sub(pts[n - 2])); segPlace(o.aglet[i], pts[n - 1].clone().addScaledVector(d, -.004), pts[n - 1].clone().addScaledVector(d, .02));
      }
      // hem band with lag
      { const lag = fkSpring(H, Jh => Jh.hip.clone().add(ap(Jh.Mc, 0, 0, -.05)), 140, 9).clampLength(0, .06);
        o.hem.update(J, { top: Jh => Jh.hip.clone().add(ap(Jh.Mc, -.004, 0, -.01)), frame: Jh => Jh.Mc, rx: .108, ry: .157, len: .075, flare: .12, ribs: .002, lagK: 3,
          cols: Jh => [{ k: 's', c: Jh.hip.clone().add(ap(Jh.Mp, 0, .045, -.02)), r: .13 }, { k: 's', c: Jh.hip.clone().add(ap(Jh.Mp, 0, -.045, -.02)), r: .13 }] }, lag); }
      // limbs
      for (const [s, sd] of [['L', 1], ['R', -1]]) {
        const sh = J['sh' + s], el = J['el' + s], wr = J['wr' + s], u = d0(el.clone().sub(sh)), d = d0(wr.clone().sub(el));
        place(o['shp' + s], sh.clone().add(ap(J.Mc, -.005, -sd * .012, .004)), J.Mc);
        const sm = sh.clone().addScaledVector(u, .05); o['seam' + s].position.copy(sm); o['seam' + s].quaternion.setFromUnitVectors(ZUP, u);
        segPlace(o['ua' + s], sh, el);
        o['fold' + s].position.copy(el.clone().addScaledVector(u, -.01)); o['fold' + s].quaternion.setFromUnitVectors(ZUP, u.clone().add(d).normalize());
        const cuffAt = el.clone().addScaledVector(d, DIM.fa * .7);   // cuffs pushed up: 70 % down the forearm, bare wrist below
        segPlace(o['fa' + s], el, cuffAt); segPlace(o['cuf' + s], cuffAt.clone().addScaledVector(d, -.02), cuffAt.clone().addScaledVector(d, .025));
        segPlace(o['wr' + s], cuffAt, wr);
        poseHand(o, s, sd, J, d);
        segPlace(o['tg' + s], J['hj' + s], J['kn' + s]);
        const shin = d0(J['an' + s].clone().sub(J['kn' + s]));
        place(o['knee' + s], J['kn' + s].clone().addScaledVector(ap(J.Mp, 1, 0, 0), .012), J.Mp);
        segPlace(o['sh' + s], J['kn' + s], J['an' + s].clone().addScaledVector(shin, -.02));
        o['tu' + s].position.copy(J['an' + s].clone().addScaledVector(shin, -.045)); o['tu' + s].quaternion.setFromUnitVectors(ZUP, shin);
        place(o['ft' + s], J['an' + s].clone().add(V3(0, 0, -.012)), tkFeetBasis(J));
      }
      // the phone in its hand (fingers wrap it: a little curl is forced while holding)
      const ph = a.phone; o.phone.g.visible = !!ph;
      if (ph) { const sd = ph === 'L' ? 1 : -1; fkPhonePose(o.phone, o, ph, sd, J, 1, [.06, 0, .041]); }
      return J;
    };
  }, { id, home: opt.home, keys: opt.keys, scale: opt.scale ?? 1.0 });
  a.face = 'normal, level, smirk'; a.live = {}; a.phone = 'R';
  a.phoneScreen = fn => a.o.phone.screen(fn);
  if (!opt.keys) KEYS[id] = [[0, tkAt(0, HARU_POSE.rest)]];
  return a;
}
