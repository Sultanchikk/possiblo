// cafe_girl: the three girls at the group-date table (monk_crush c03_s010-s015, BIBLE §5 `cafe_girl` x3). Design sheet (STUDIO417):
// role: Haru's "study group": three friendly city girls at a café table with milkshakes; they wave, laugh, check phones, then stare at
//   Kirito's menu shield with one shared sweat drop. Silent. They must read as three different people at a glance (seeded GEOMETRY, not colours).
// centre of gravity: seated, upright and light; standing: weight on one hip, a soft knee.
// seed 0 "Mio": 0.94 x Kirito's rig; a heart-shaped face (wide cheekbones, narrow chin); a long straight BOB to the jaw with blunt bangs
//   (a live curtain of 19 spring columns joined into one sheet + a blunt hem tube; the bangs sway after the head); chestnut hair with a warm
//   angel ring; gentle droopy (tareme) eyes, hazel-green irises, thin long flat brows; a mint knit cardigan (her accent) over a cream blouse
//   V, pearl buttons, ribbed hem and cuffs; a beige pleated midi skirt (live drape, 24 knife pleats); white ankle socks, brown penny loafers.
// seed 1 "Rin": 0.9 (petite); a round face with full cheeks; TWIN LOW PIGTAILS tied with cobalt ribbon bows (her accent; the bows have live
//   tails), wispy bangs, two face-framing strands; deep teal hair; big round eyes with three highlights, blue-grey irises, thick short brows,
//   cream freckles, a ':3' cat smile with a tiny fang; a navy/white striped boat-neck tee with short sleeves; light-wash jeans with rolled
//   cuffs; white sneakers.
// seed 2 "Nana": 0.97 (tall); a long oval face with a defined chin; a CURLY HIGH BUN (curl lobes, sways on a spring) with loose corkscrew curls
//   at the temples and nape (live chains rendered as corkscrews); auburn hair; cat (tsurime) eyes with a winged liner, red-brown irises,
//   arched brows, fuller rose lips; a hot-pink fitted top (her accent) under an open washed-denim jacket (collar, flap pockets, stitching,
//   sleeves rolled to the elbow); a charcoal plaid A-line mini skirt (live drape); black chunky ankle boots.
// expression range (all): eyes normal|wide|half|blank|closed|happy|rage, brows level|up|raised|frown|sad, mouths dash|smile|grin|smirk|o|
//   talk|zigzag|pout|laugh; blush wash. Signature gestures: Mio the small two-finger wave, Rin the head-back laugh, Nana the phone check.
// walk rhythm: Mio small even steps; Rin quick bouncy steps; Nana long easy strides.
//
// Contract: cafeGirl417(id, seed = 0, { home, keys, scale }) -> tkActor. a.face = 'eyes, brows, mouth'; a.live = { blink, gaze, browL, browR,
//   open, blush }; cafeGirlHead(a) = world head centre. Props: a.phone = 'L'|'R'|null (phone in that hand), a.cup = 'L'|'R'|null (milkshake
//   glass in that hand), a.sip = 0..1 (the bendy straw top moves to her lips), a.seat = local z of a chair seat (the skirt rests on it) or null.
//   cafeCup417(mk?) builds a free milkshake glass for the table (scene prop). Poses: CAFE_POSE.stand / sit / sitWave / sitLaugh / sitPhone /
//   sitSip / sitStare (keys in her home frame; sit poses expect a seat top at z = .42 under the hip at hx = 0, facing +x).
// Include after characters/tartarus417_kit.js, characters/yuna.js, characters/girl417_kit.js.

const CAFE_LOOKS = [
  { name: 'Mio', scale: .94, D: [.9, .88, .92], shape: { chin: .34, chinP: 1.6, cheek: .02, crown: .03, chinFwd: .012 },
    hair: ['#7c4a33', '#2e160d', '#57311f'], ring: '#f4cfb0',
    face: { cols: { iris: ['#3b5226', '#a3b94e'], lip: '#b9566f', lipHi: '#eaa3b6', brow: '#e9dccb' },
      st: { R: .03, H: 1.32, tilt: -.13, almond: .1, iris: .78, hl: 2, lashW: [.005, .011], wing: [.1, -.3], flicks: 1, lower: 2, brow: { y: .078, len: 1.12, thick: .0082, arch: .002, tin: .003, flat: true }, nose: 'tick', mouthW: .92, lipK: 1 } } },
  { name: 'Rin', scale: .9, D: [.9, .9, .86], shape: { chin: .2, chinP: 2.2, cheek: .035, crown: .0, chinFwd: .008, chinDrop: .0 },
    hair: ['#2f6b73', '#0f2a2e', '#1d474d'], ring: '#b4f2f0',
    face: { cols: { iris: ['#2a3c66', '#7fa9da'], lip: '#c0607a', lipHi: '#f0b0c0', brow: '#e6eef0', extra: '#c99a78' },
      st: { R: .034, H: 1.2, ex: .066, tilt: 0, iris: .74, hl: 3, lashW: [.006, .012], wing: [.12, .4], flicks: 2, lower: 1, brow: { y: .082, len: .78, thick: .0125, arch: .004, flat: true }, nose: 'dot', mouthW: .9, lipK: .8, cat: true, fang: true,
        freckles: [[.05, -.042], [.062, -.036], [.074, -.044], [.086, -.037], [.058, -.052]] } } },
  { name: 'Nana', scale: .97, D: [.86, .84, .98], shape: { chin: .3, chinP: 1.8, cheek: .0, crown: .02, chinFwd: .016, chinDrop: .05, back: .04 },
    hair: ['#97432f', '#3a130c', '#66291c'], ring: '#ffd0c4',
    face: { cols: { iris: ['#4a1a14', '#b6553c'], lip: '#c94f6e', lipHi: '#f3a2b8', brow: '#f0dccd' },
      st: { R: .03, H: 1.12, ex: .063, tilt: .15, almond: .38, iris: .74, hl: 2, lashW: [.006, .016], wing: [.5, .55], flicks: 1, lower: 0, brow: { y: .08, len: 1.06, thick: .0092, arch: .013, tin: -.002 }, nose: 'button', mouthW: 1.02, lipK: 1.35 } } },
];
function cafeGirlHead(a) { return a.o.head.getWorldPosition(V3()); }
// ---- painted textures
function cafeKnit(seed, base = '#eef0ee') { return texCanvas(512, 512, (c, w, h) => { const r = rng(seed); c.fillStyle = base; c.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 8) { c.fillStyle = 'rgba(0,0,0,.09)'; c.fillRect(x, 0, 2, h); c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(x + 4, 0, 2, h); }   // knit ribs
  for (let y = 0; y < h; y += 6) for (let x = 0; x < w; x += 8) { c.fillStyle = `rgba(0,0,0,${.025 + r() * .03})`; c.beginPath(); c.ellipse(x + 4, y + 3, 3, 2.4, 0, 0, 7); c.fill(); }   // stitches
  for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,255,255,${r() * .2})`; c.fillRect(r() * w, r() * h, 1 + r() * 3, 1); } }); }   // fuzz
function cafeStripes() { return texCanvas(512, 512, (c, w, h) => { c.fillStyle = '#f1efe9'; c.fillRect(0, 0, w, h); c.fillStyle = '#22304f';
  for (let y = 0; y < h; y += 46) c.fillRect(0, y, w, 20); for (let y = 0; y < h; y += 2) { c.fillStyle = 'rgba(0,0,0,.035)'; c.fillRect(0, y, w, 1); } }); }
function cafeDenim(seed, base = '#d9e2ee') { return texCanvas(512, 512, (c, w, h) => { const r = rng(seed); c.fillStyle = base; c.fillRect(0, 0, w, h);
  for (let i = -h; i < w; i += 3) { c.strokeStyle = `rgba(0,0,0,${.04 + r() * .04})`; c.lineWidth = 1; c.beginPath(); c.moveTo(i, 0); c.lineTo(i + h, h); c.stroke(); }   // twill
  for (let i = 0; i < 14; i++) { const x = r() * w, y = r() * h, g2 = c.createRadialGradient(x, y, 0, x, y, 20 + r() * 70); g2.addColorStop(0, 'rgba(255,255,255,.22)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); }   // wash fades
  c.strokeStyle = 'rgba(60,40,20,.45)'; c.setLineDash([6, 4]); c.lineWidth = 2; for (const x of [w * .25, w * .75]) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } c.setLineDash([]); }); }
function cafePlaid() { return texCanvas(512, 512, (c, w, h) => { c.fillStyle = '#e6e6e8'; c.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 64) { c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(x, 0, 22, h); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(x + 40, 0, 3, h); }
  for (let y = 0; y < h; y += 64) { c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(0, y, w, 22); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(0, y + 40, w, 3); } }); }
// ---- a milkshake glass with whipped cream and a bendy straw (prop); g.userData.straw = { base, set(topW) } re-aims the straw to a point
function cafeCup417(mk = tkMk(1), flavour = '#f3b8cf') {
  const g = new THREE.Group(); scene.add(g);
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(.042, .03, .15, 24, 1, true).rotateX(Math.PI / 2).translate(0, 0, .075), new THREE.MeshBasicMaterial({ color: 0xdff2ff, transparent: true, opacity: .28, side: THREE.DoubleSide, depthWrite: false }));
  g.add(glass);
  const shake = mk.geom(new THREE.CylinderGeometry(.039, .028, .125, 24).rotateX(Math.PI / 2).translate(0, 0, .067), cel417(flavour, '#9c5a74', null, .3), .5); g.add(shake);
  const cream = mk.oval(.042, .042, .03, cel417('#fbf6ee', '#c9bfb2', null, .4), .5, (x, y, z) => { const a = Math.atan2(y, x); const k = 1 + .12 * Math.sin(a * 7); return [x * k, y * k, z + .012 * Math.cos(a * 7) * (z > 0 ? 1 : 0)]; }); cream.position.z = .152; g.add(cream);
  const cherry = mk.oval(.011, .011, .011, cel417('#d4243c', '#6e0d1c', null, .5), .4); cherry.position.set(.008, 0, .19); g.add(cherry);
  const rim = mk.torus(.042, .0025, cel417('#eaf6ff', '#9db2c2', null, .3), .3); rim.position.z = .15; g.add(rim);
  const straw = yuTube(mk, cel417('#f6f2ea', '#b9b0a4', null, .3), 18, 8, u => [.0045, .0045], .35); g.add(straw.mesh);
  const stripe = yuTube(mk, cel417('#2f6fe0', '#18397a', null, .3), 18, 6, u => [.0047, .0047 * .3], 0); g.add(stripe.mesh);
  g.userData.straw = { set(topL) {   // topL: straw top in the glass's local frame; the bendy joint sits 4 cm under it
    const b0 = V3(.012, .005, .03), b1 = V3(.012, .005, .2), bend = b1.clone().lerp(topL, .25); bend.z = Math.max(bend.z, .2);
    const pts = [b0, b0.clone().lerp(b1, .5), b1, bend, topL]; straw.update(pts);
    stripe.update(pts.map((p, i) => p.clone().add(V3(.0035, 0, 0)))); } };
  g.userData.straw.set(V3(.02, .01, .27));
  return g;
}
// ---- pose keys (her home frame; Kirito units)
const CAFE_SIT0 = { hz: .53, hx: 0, lean: .04, hp: .03, twist: 0, roll: 0, LF: [.42, .06], RF: [.43, -.07], stepH: 0, idle: 1, calm: 1,
  LH: [.3, .09, 1.06], RH: [.3, -.09, 1.06], cL: .3, cR: .3, prL: .9, prR: .9, poleL: [-.4, .9, -.4], poleR: [-.4, -.9, -.4] };   // hands resting on the table top (z .73)
const CAFE_POSE = {
  stand: [P({ hz: .9, hy: .02, roll: -.04, hr: .035, LF: [.1, .09], RF: [-.02, -.085], LH: [.08, .16, .73], RH: [.06, -.18, .72], cL: .4, cR: .45, poleL: [-.4, .8, -.3], poleR: [-.4, -.8, -.3], idle: 1, calm: 1 }),
    P({ hz: .905, hy: .028, roll: -.03, hr: -.05, lean: -.02, LF: [.08, .1], RF: [0, -.09], LH: [.14, .07, .78], RH: [.15, -.06, .79], cL: .5, cR: .45, poleL: [-.5, .9, -.2], poleR: [-.5, -.9, -.2], prL: .4, prR: .4, idle: 1, calm: 1 }),
    P({ hz: .9, hy: -.025, roll: .05, hr: .02, hyw: .08, LF: [.06, .11], RF: [-.06, -.1], LH: [.02, .2, .82], RH: [.05, -.17, .73], cL: .35, cR: .4, poleL: [-.6, .5, -.3], poleR: [-.4, -.8, -.3], idle: 1, calm: 1 })],
  sit: P(CAFE_SIT0),
  sitWave: P({ ...CAFE_SIT0, hr: .08, hyw: .1, RH: [.32, -.24, 1.24], cR: .2, ixR: 0, prR: -.2, poleR: [-.3, -1, -.4], LH: [.3, .07, 1.06] }),
  sitLaugh: P({ ...CAFE_SIT0, lean: -.1, hp: -.22, hr: .06, shrug: .35, LH: [.22, .08, 1.06], RH: [.24, -.05, 1.1], cR: .55, cL: .5, prR: .4 }),
  sitPhone: P({ ...CAFE_SIT0, lean: .14, hp: .34, LH: [.26, .07, 1.02], RH: [.27, -.03, 1.12], cR: .55, puR: .8, prR: 0, poleR: [-.6, -.8, -.4], wfR: -.2 }),
  sitSip: P({ ...CAFE_SIT0, lean: .12, hp: .2, LH: [.3, .09, 1.06], RH: [.24, -.03, 1.16], cR: .7, prR: 0, poleR: [-.5, -.9, -.5] }),
  sitStare: P({ ...CAFE_SIT0, lean: -.02, hp: -.03, shrug: .25, LH: [.3, .06, 1.06], RH: [.3, -.06, 1.06] }),
};
function cafeGirl417(id = 'CG', seed = 0, opt = {}) {
  const v = ((seed % 3) + 3) % 3, L = CAFE_LOOKS[v], rv = rng(seed * 977 + 13), jit = seed >= 3 ? (rv() - .5) * .04 : 0;
  const D = { HX: R_HEAD * L.D[0], HY: R_HEAD * L.D[1], HZ: R_HEAD * L.D[2] };
  let A = null;
  const a = tkActor((o, mk) => {
    const skin = cel417('#17161d', '#0b0c14', null, 1);
    const hair = cel417(L.hair[0], L.hair[1], L.hair[2], 1.2), hairIn = cel417(L.hair[1], L.hair[1], null, 0), ringM = flatM(L.ring); hairIn.side = THREE.BackSide;
    // ---- head and face (her own shape)
    o.head = gkHead(mk, D, skin, L.shape);
    gkFaceMesh(o, D, gkFaceMats(L.face.cols));
    o.neck = mk.cap(.17, .033, .03, skin);
    const HC = [D.HX * 1.11, D.HY * 1.13, D.HZ * 1.13];
    const upd = [];   // per-frame updaters (J, H, t)
    // ================================================================ hair
    if (v === 0) {   // straight bob + blunt bangs
      o.hair = gkCap(mk, hair, HC, (nx, ny, nz) => Math.min(nx - .1, .5 - .1 * ny * ny - nz), (x, y, z, nx, ny, nz) => [x * (1 + .06 * Math.max(0, -nx) * Math.max(0, nz)), y * (1 + .04 * Math.max(0, nz)), z]);
      o.head.add(o.hair); o.hair.position.set(-.004, 0, .004);
      o.bangG = new THREE.Group(); o.head.add(o.bangG); o.bangG.position.set(0, 0, D.HZ * .95); const bi = new THREE.Group(); o.bangG.add(bi); bi.position.set(0, 0, -D.HZ * .95);
      for (let i = 0; i < 9; i++) { const f = lerp(-.78, .78, i / 8), w = .05 + .012 * Math.cos(f * 2); bi.add(gkLock(mk, hair, D, f * .55, 1.25, f, .42 + .012 * Math.sin(i * 2.1), w, .014, 0, 1.1, .4, .1)); }   // blunt: all tips on one line above the brows
      o.ring = gkRing(o.head, HC, ringM, [[-2.4, -1.6], [-1.45, -.66], [-.52, .5], [.64, 1.42], [1.56, 2.38]], .7, .012);
      const COLS = 19, ROWS = 9;
      o.bob = gkSheet(mk, hair, hairIn, COLS, ROWS, .8);
      o.bobHem = yuTube(mk, hair, COLS * 2, 8, u => { const r = .011 * Math.min(1, Math.sin(Math.PI * u) * 3); return [Math.max(.002, r), Math.max(.002, r)]; }, .6);
      upd.push((J, H) => {
        gkSway(H, J, o.bangG);
        const grid = gkCurtain(H, { an0: 1.72, an1: 2 * Math.PI - 1.72, cols: COLS, rows: ROWS,
          anchor: (Jh, an) => gkHpt(Jh, HC[0] * .93 * Math.cos(an) - .01, HC[1] * .96 * Math.sin(an), HC[2] * .3),
          rest: an => { const rr = V3(Math.cos(an), Math.sin(an), 0); return [rr.clone().multiplyScalar(.42).add(V3(0, 0, -1)).normalize(), rr.clone().multiplyScalar(.12).add(V3(0, 0, -1)).normalize(), V3(0, 0, -1), rr.clone().multiplyScalar(-.45).add(V3(0, 0, -1)).normalize()]; },
          seg: .066, k0: 280, k1: 150, c: 14, g: [0, .1, .2, .25], lim: .42, colliders: Jh => gkHeadCols(Jh, D.HY * 1.12) });
        o.bob.update(grid);
        o.bobHem.update(grid.map(col => col[ROWS - 1]));
      });
    } else if (v === 1) {   // twin low pigtails, cobalt ribbons, wispy bangs, face-framing strands
      o.hair = gkCap(mk, hair, HC, (nx, ny, nz) => Math.max(Math.min(nx - .08, .52 - .18 * ny * ny - nz), lerp(-.55, -.15, clamp((nx + 1) / 1.1, 0, 1)) - nz), (x, y, z, nx, ny, nz) => [x, y * (1 + .05 * Math.max(0, nz) + .04 * Math.max(0, -nz)), z]);
      o.head.add(o.hair); o.hair.position.set(-.004, 0, .004);
      o.part = gkLock(mk, cel417(L.hair[1], L.hair[1], null, 0), D, 0, 1.0, Math.PI, 1.0, .006, 0, 0, 1.13, .3); o.head.add(o.part);   // the centre parting line
      o.bangG = new THREE.Group(); o.head.add(o.bangG); o.bangG.position.set(0, 0, D.HZ * .95); const bi = new THREE.Group(); o.bangG.add(bi); bi.position.set(0, 0, -D.HZ * .95);
      for (const [f0, f1, e1, w] of [[.12, -.1, .42, .046], [.05, .14, .44, .04], [-.25, -.42, .38, .044], [.32, .48, .37, .044], [-.48, -.72, .3, .04], [.55, .76, .3, .04], [.0, -.02, .5, .03]]) bi.add(gkLock(mk, hair, D, f0, 1.25, f1, e1, w, .014, 0, 1.1, .35));
      o.ring = gkRing(o.head, HC, ringM, [[-2.3, -1.5], [-1.36, -.6], [-.42, -.08], [.08, .44], [.6, 1.36], [1.5, 2.3]], .66, .012);
      o.tails = [1, -1].map(sd => ({ sd, tube: yuTube(mk, hair, 40, 14, (u, an) => { const r = .018 + .036 * Math.sin(Math.min(1, u / .3) * Math.PI / 2) * (1 - u) ** .45; const lobe = 1 + .14 * Math.cos(4 * an + 6 * u); return [Math.max(.002, r * lobe), Math.max(.002, r * .9 * lobe)]; }, .7),
        bow: [1, -1].map(kk => mk.oval(.032, .019, .011, cel417('#2f6fe0', '#14327a', '#2252b0', .5), .45, (x, y, z) => { const u = (x / .032 * kk + 1) / 2; return [x, y * (.45 + .75 * Math.sin(Math.PI * Math.min(1, u * 1.1)) ** .6) * (1 + .15 * Math.cos(y / .019 * 3)), z * (1 - .4 * Math.abs(y / .019))]; }, [kk * .03, 0, 0])), knot: mk.oval(.013, .013, .013, cel417('#2f6fe0', '#14327a', null, .5), .4),
        rib: [yuTube(mk, cel417('#2f6fe0', '#14327a', null, .5), 8, 6, u => [.011 * (1 - u * .3), .003], .35), yuTube(mk, cel417('#2f6fe0', '#14327a', null, .5), 8, 6, u => [.011 * (1 - u * .3), .003], .35)] }));
      o.frame = [1, -1].map(() => yuTube(mk, hair, 16, 8, u => { const r = Math.max(.002, .026 * (1 - u) ** .8); return [r * .45, r]; }, .55));
      upd.push((J, H) => {
        gkSway(H, J, o.bangG);
        for (const T of o.tails) { const sd = T.sd, anc = [-.05, sd * D.HY * .98, -.07];
          const rest = [V3(-.25, sd * .7, -.6), V3(-.12, sd * .35, -1), V3(-.05, sd * .12, -1), V3(0, sd * .04, -1), V3(.04, 0, -1), V3(.06, -sd * .03, -1), V3(.04, -sd * .05, -1)].map(q => q.normalize());
          const x = gkSim(H, { anchor: Jh => gkHpt(Jh, ...anc), frame: Jh => Jh.Mh, rest, seg: .052, k0: 300, k1: 110, c: 13, g: [0, .2, .4, .55, .65, .7, .72], lim: .55, cols: Jh => gkHeadCols(Jh, D.HY * 1.08) });
          T.tube.update(x);
          const dir = d0(x[1].clone().sub(x[0])), ax = d0(ap(J.Mh, 0, sd, 0).cross(dir)), base = x[0].clone().addScaledVector(dir, .012);
          T.knot.position.copy(base); T.knot.quaternion.setFromUnitVectors(ZUP, dir);
          { const sN = d0(ap(J.Mh, 0, sd, 0).addScaledVector(dir, -ap(J.Mh, 0, sd, 0).dot(dir))), Yb = sN.clone().cross(ax).normalize();   // lobes spread along ax, their flat faces out to the side
            T.bow.forEach((m, k) => { const kk = k ? -1 : 1; place(m, base.clone().addScaledVector(sN, .016), new THREE.Matrix4().makeBasis(ax, Yb, sN)); m.rotateZ(kk * .25); }); }
          T.rib.forEach((rb, k) => { const kk = k ? 1 : -1;
            rb.update(gkSim(H, { anchor: Jh => gkHpt(Jh, anc[0] - .01 + kk * .012, anc[1] + sd * .03, anc[2] - .03), frame: Jh => Jh.Mh, rest: [V3(kk * .3, sd * .3, -1).normalize(), V3(kk * .2, sd * .15, -1).normalize(), V3(kk * .1, 0, -1).normalize()], seg: .03, k0: 180, k1: 120, c: 8, g: [.3, .5, .7], lim: .8, cols: () => [] })); }); }
        o.frame.forEach((fr, k) => { const sd = k ? -1 : 1;
          fr.update(gkSim(H, { anchor: Jh => gkHpt(Jh, .12, sd * .14, .1), frame: Jh => Jh.Mh, rest: [V3(.25, sd * .1, -1).normalize(), V3(.18, 0, -1).normalize(), V3(.16, -sd * .05, -1).normalize(), V3(.14, -sd * .08, -1).normalize()], seg: .056, k0: 280, k1: 150, c: 13, g: [0, .1, .2, .3], lim: .45, cols: Jh => [{ k: 's', c: Jh.hc, r: D.HY * 1.0 }, { k: 's', c: Jh['sh' + (k ? 'R' : 'L')], r: .05 }] })); });
      });
    } else {   // curly high bun + loose corkscrew curls
      o.hair = gkCap(mk, hair, HC, (nx, ny, nz) => Math.max(Math.min(nx - .05, .62 - .16 * ny * ny - nz), lerp(-1.02, -.36, clamp((nx + 1) / 1.05, 0, 1)) - nz),
        (x, y, z, nx, ny, nz) => { const bump = 1 + .035 * ss((nz + .2) / .4) * ss((.35 - nx) / .3) * Math.sin(nx * 23 + ny * 7) * Math.sin(ny * 19 - nz * 11) * Math.sin(nz * 17 + nx * 5); return [x * bump, y * bump * 1.02, z * bump]; });
      o.head.add(o.hair); o.hair.position.set(-.004, 0, .004);
      o.bunG = new THREE.Group(); o.head.add(o.bunG); o.bunG.position.set(-.06, 0, D.HZ * 1.0);
      const br = rng(911);
      for (let i = 0; i < 16; i++) { const th = Math.acos(1 - 2 * (i + .5) / 16), ph = i * 2.399, R0 = .068, c = V3(R0 * Math.sin(th) * Math.cos(ph), R0 * Math.sin(th) * Math.sin(ph), R0 * Math.cos(th) * .85 + .055);
        const m = mk.oval(.034 + br() * .008, .03 + br() * .006, .028, hair, .55, (x, y, z) => [x, y, z + .006 * Math.sin(Math.atan2(y, x) * 3)]); m.position.copy(c); m.quaternion.setFromUnitVectors(ZUP, d0(c.clone().sub(V3(0, 0, .05)))); m.rotateZ(br() * 6); o.bunG.add(m); }
      const core = mk.oval(.07, .068, .062, hair, .6); core.position.set(0, 0, .055); o.bunG.add(core);
      o.scr = mk.torus(.05, .016, cel417('#ff5c9a', '#a8235a', '#d83f7c', .5), .45); o.scr.position.set(0, 0, .0); o.bunG.add(o.scr);   // pink scrunchie at the bun's base
      o.ring = gkRing(o.head, HC, ringM, [[-2.2, -1.4], [-1.2, -.5], [-.3, .3], [.5, 1.2], [1.4, 2.2]], .55, .011);
      o.bunRing = gkRing(o.bunG, [.09, .09, .1], ringM, [[-.6, .4], [.9, 1.8]], .6, .008, 1.0); for (const m of o.bunRing) m.position.z = .03;
      o.curls = [[.06, .16, .02, 1], [.06, -.16, .02, -1], [-.12, .1, -.12, 1], [-.14, -.04, -.14, -1], [-.11, -.13, -.11, 1]].map(([x, y, z, sd], k) => ({ x, y, z, sd, k,
        tube: yuTube(mk, hair, 40, 8, u => { const r = Math.max(.0018, .011 * (1 - u) ** .5); return [r, r * .8]; }, .5) }));
      upd.push((J, H) => {
        gkSway(H, J, o.bunG, [-.06, 0, D.HZ * 1.05], [-.3, 0, 1], { seg: .1, k: 200, c: 10, max: [.25, .25], gain: 1.2 });
        for (const C of o.curls) { const front = C.x > 0;
          const rest = front ? [V3(.1, C.sd * .15, -1), V3(.12, C.sd * .05, -1), V3(.1, 0, -1), V3(.12, -C.sd * .05, -1)] : [V3(-.3, C.sd * .1, -1), V3(-.2, 0, -1), V3(-.1, 0, -1), V3(0, 0, -1)];
          const x = gkSim(H, { anchor: Jh => gkHpt(Jh, C.x, C.y, C.z), frame: Jh => Jh.Mh, rest: rest.map(q => q.normalize()), seg: front ? .048 : .042, k0: 260, k1: 120, c: 10, g: [.05, .15, .3, .4], lim: .6, cols: Jh => gkHeadCols(Jh, D.HY * 1.05) });
          C.tube.update(gkCork(x, 40, 3.2, .011, C.k * 1.7)); }
      });
    }
    // ================================================================ body and outfit
    const TO = v === 0 ? { waist: 1, bust: 1 } : v === 1 ? { waist: .9, bust: .85, scale: [.98, .97, 1] } : { waist: 1.1, bust: 1.05 };
    if (v === 0) {   // mint cardigan over a cream blouse V, pearl buttons; pleated midi
      const KN = cafeKnit(321), mint = cel417('#4fcaa3', '#1d6b55', '#33a384', .6, KN), mintD = cel417('#3aa985', '#134b3c', null, .5, KN);
      const cream = cel417('#f2ece0', '#9a9284', '#cdc5b6', .4), pearl = cel417('#fbf8f1', '#b7b0a6', null, .8);
      o.chest = gkTorso(mk, mint, TO);
      o.collar = mk.torus(.06, .008, mintD, .4); o.chest.add(o.collar); o.collar.position.set(.004, 0, .25); o.collar.scale.set(1.2, 1.25, 1);
      o.vee = mk.rbox(.01, .1, .15, .004, cream, .5, (x, y, z) => [x - y * y * 1.1, y * clamp((z + .075) / .15, .04, 1), z]); o.chest.add(o.vee); o.vee.position.set(gkTorsoFront(TO, .17) + .002, 0, .175);
      o.veeEdge = [1, -1].map(sd => { const m = mk.rbox(.012, .012, .17, .005, mintD, .4); o.chest.add(m); m.position.set(gkTorsoFront(TO, .17) + .004, sd * .028, .175); m.rotation.x = sd * .31; return m; });
      for (let i = 0; i < 4; i++) { const z = .07 - i * .065, b = mk.oval(.007, .007, .007, pearl, .35); o.chest.add(b); b.position.set(gkTorsoFront(TO, z) + .004, 0, z); }
      o.hemBand = mk.torus(.1, .014, mintD, .4); o.chest.add(o.hemBand); o.hemBand.position.z = -.215; o.hemBand.scale.set(.86, 1.08, 1);
      for (const sd of [-1, 1]) { const pk = mk.rbox(.008, .06, .05, .004, mintD, .35); o.chest.add(pk); pk.position.set(gkTorsoFront(TO, -.15) + .002, sd * .06, -.15); }   // patch pockets
      o.pelvis = mk.oval(.112, .148, .11, cel417('#d8c9ad', '#7a6c55', null, .3), .8, (x, y, z) => [x * (1 + .06 * Math.max(0, -x / .112)), y * (1 - .1 * Math.max(0, z / .11)), z]);
      const SK = gkPleatTex(24, 4401), skirtM = cel417('#d9caac', '#7d6e55', '#ab9c80', .4, SK), skirtIn = cel417('#9d8f74', '#4f4535', null, 0, SK); skirtIn.side = THREE.BackSide;
      o.skirt = gkSheet(mk, skirtM, skirtIn, 33, 12, .7); o.skirtHem = yuTube(mk, cel417('#c2b394', '#6a5c45', null, .3), 66, 6, () => [.005, .005], .3);
      upd.push((J, H, t) => { const g2 = gkDrape(J, H, a, { an0: -Math.PI, an1: Math.PI, cols_n: 33, rows: 12, seg: .05, ring: [.084, .098, .085], flare: (q) => .05 + .08 * q, pleat: [.011, 12], saw: 24, pleatP: .5, seat: a.seat, t });
        o.skirt.update(g2); o.skirtHem.update(g2.map(c => c[11])); });
      for (const s of ['L', 'R']) {
        o['shp' + s] = mk.oval(.046, .046, .044, mint, .7); o['ua' + s] = mk.cap(.29, .047, .043, mint); o['fa' + s] = mk.cap(.25, .042, .036, mint);
        o['cuf' + s] = mk.torus(.035, .011, mintD, .4);
        gkHands(o, mk, s, skin);
        o['tg' + s] = mk.cap(.4, .063, .047, skin); o['sh' + s] = mk.cap(.37, .045, .033, skin);
        o['sock' + s] = mk.cap(.07, .037, .036, cel417('#f4f2ee', '#a4a09a', null, .3)); o['sockR' + s] = mk.torus(.037, .006, cel417('#e8e4dc', '#9a958c', null, .2), .3);
        o['ft' + s] = mk.oval(.112, .044, .036, cel417('#6b3e2c', '#2a140c', '#4c2a1d', .9), .85, (x, y, z) => [x, y * (1 - .25 * Math.max(0, x / .112)), z < 0 ? z * .7 : z * (.85 - .45 * Math.max(0, x / .112))], [.05, 0, -.03]);
        const st = mk.rbox(.03, .078, .01, .003, cel417('#5a3122', '#1e0e07', null, .5), .3); o['ft' + s].add(st); st.position.set(.085, 0, -.008); st.rotation.y = .35;
        const sl = mk.oval(.104, .038, .007, cel417('#2a1a12', '#0d0705', null, 0), .3); o['ft' + s].add(sl); sl.position.set(.05, 0, -.058);
      }
    } else if (v === 1) {   // striped boat-neck tee, short sleeves; light-wash jeans, rolled cuffs; white sneakers
      const STR = cafeStripes(), tee = cel417('#ffffff', '#9aa0b4', '#cfd3df', .5, STR), DN = cafeDenim(551), jean = cel417('#8fb0d6', '#3f5f86', '#6a8cb3', .5, DN), jeanD = cel417('#b6cbe4', '#5a7499', null, .4, DN);
      o.chest = gkTorso(mk, tee, TO);
      o.collar = mk.torus(.075, .007, cel417('#22304f', '#0d1426', null, .3), .35); o.chest.add(o.collar); o.collar.position.set(.004, 0, .247); o.collar.scale.set(1.05, 1.5, 1);   // boat neck
      o.pelvis = mk.oval(.112, .146, .11, jean, .8, (x, y, z) => [x * (1 + .06 * Math.max(0, -x / .112)), y * (1 - .1 * Math.max(0, z / .11)), z]);
      o.belt = mk.torus(.1, .011, cel417('#3b2e2a', '#140e0c', null, .4), .4); o.pelvis.add(o.belt); o.belt.position.z = .055; o.belt.scale.set(1.02, 1.36, 1);
      for (const s of ['L', 'R']) {
        o['shp' + s] = mk.oval(.05, .05, .046, tee, .7); o['slv' + s] = mk.cap(.12, .056, .052, tee); o['slvH' + s] = mk.torus(.05, .006, cel417('#22304f', '#0d1426', null, .3), .3);
        o['ua' + s] = mk.cap(.27, .036, .032, skin); o['fa' + s] = mk.cap(.28, .029, .021, skin);
        gkHands(o, mk, s, skin);
        o['tg' + s] = mk.cap(.4, .07, .056, jean); o['sh' + s] = mk.cap(.36, .052, .046, jean); o['cuf' + s] = mk.torus(.05, .015, jeanD, .4);
        o['ft' + s] = mk.oval(.12, .047, .042, cel417('#f7f6f2', '#a9a8a6', '#d8d7d3', .7), .85, (x, y, z) => [x, y * (1 - .2 * Math.max(0, x / .12)), z < 0 ? z * .6 : z * (.95 - .5 * Math.max(0, x / .12))], [.05, 0, -.026]);
        const so = mk.rbox(.25, .1, .022, .01, cel417('#e9e6df', '#8f8b84', null, .4), .5); o['ft' + s].add(so); so.position.set(.05, 0, -.052);
        for (let k = 0; k < 3; k++) { const la = mk.rbox(.008, .04, .006, .002, cel417('#c9c7c2', '#6d6b67', null, 0), .2); o['ft' + s].add(la); la.position.set(.07 + k * .02, 0, .0 - k * .005); la.rotation.y = .5; }
      }
    } else {   // hot-pink top under an open denim jacket; plaid mini; ankle boots
      const pink = cel417('#ff5c9a', '#9e2357', '#d8407c', .6, tkFabric('#ff5c9a', 661, { stains: 2, fade: 6, seams: [] }));
      const DN = cafeDenim(662, '#dfe6ee'), den = cel417('#5f7fa8', '#24364f', '#41597a', .5, DN), denD = cel417('#4f6b90', '#1b2a3e', null, .4, DN);
      o.chest = gkTorso(mk, pink, TO);
      o.collar = mk.torus(.052, .007, cel417('#d8407c', '#7a1a44', null, .3), .35); o.chest.add(o.collar); o.collar.position.set(.004, 0, .25); o.collar.scale.set(1.25, 1.3, 1);
      o.jacket = gkTorso(mk, den, Object.assign({}, TO, { scale: [1.12, 1.1, 1.0] }), (x, y, z) => { const open = x > .02 && Math.abs(y) < .05 + .07 * Math.max(0, (z - .05) / .2); return open ? [x * .35, y, z] : [x, y, z]; });
      o.jacket.position.set(-.004, 0, -.02); o.chest.add(o.jacket);
      for (const sd of [-1, 1]) {
        const lap = mk.rbox(.014, .05, .1, .006, denD, .5); o.chest.add(lap); lap.position.set(.088, sd * .072, .2); lap.rotation.set(sd * -.5, -.25, 0);   // collar points
        const back = mk.rbox(.05, .14, .035, .01, denD, .5); o.chest.add(back); back.position.set(-.075, 0, .24); back.rotation.y = -.5;
        const fp = mk.rbox(.012, .055, .045, .005, denD, .4); o.chest.add(fp); fp.position.set(gkTorsoFront(TO, .1, sd * .075) * 1.12 - .004, sd * .078, .1);   // flap pockets
        const bt = mk.oval(.006, .006, .004, cel417('#d6d9de', '#6d7178', null, .9), .3); o.chest.add(bt); bt.position.set(gkTorsoFront(TO, .1, sd * .075) * 1.12 + .004, sd * .078, .08); bt.rotation.y = Math.PI / 2;
      }
      o.jhem = mk.torus(.1, .013, denD, .45); o.chest.add(o.jhem); o.jhem.position.set(-.004, 0, -.2); o.jhem.scale.set(.98, 1.18, 1);
      o.pelvis = mk.oval(.112, .148, .11, cel417('#3a3a40', '#141418', null, .3), .8, (x, y, z) => [x * (1 + .06 * Math.max(0, -x / .112)), y * (1 - .1 * Math.max(0, z / .11)), z]);
      const PL = cafePlaid(), plaid = cel417('#4a4a55', '#18181d', '#30303a', .4, PL), plaidIn = cel417('#2a2a30', '#101014', null, 0, PL); plaidIn.side = THREE.BackSide;
      o.skirt = gkSheet(mk, plaid, plaidIn, 29, 7, .7); o.skirtHem = yuTube(mk, cel417('#2e2e36', '#0f0f12', null, .3), 58, 6, () => [.0045, .0045], .3);
      upd.push((J, H, t) => { const g2 = gkDrape(J, H, a, { an0: -Math.PI, an1: Math.PI, cols_n: 29, rows: 7, seg: .048, ring: [.084, .098, .085], flare: q => .3 + .1 * q, pleat: [.006, 7], pleatP: 1.5, seat: a.seat, t });
        o.skirt.update(g2); o.skirtHem.update(g2.map(c => c[6])); });
      const boot = cel417('#1c1b20', '#060608', '#121216', 1.1);
      for (const s of ['L', 'R']) {
        o['shp' + s] = mk.oval(.054, .054, .05, den, .7); o['ua' + s] = mk.cap(.27, .052, .048, den); o['roll' + s] = mk.torus(.046, .016, denD, .45);
        o['fa' + s] = mk.cap(.28, .029, .021, skin);
        gkHands(o, mk, s, skin);
        o['tg' + s] = mk.cap(.4, .064, .048, skin); o['sh' + s] = mk.cap(.3, .045, .036, skin);
        o['bs' + s] = mk.cap(.13, .05, .049, boot); o['bsR' + s] = mk.torus(.049, .008, cel417('#2b2a30', '#0b0b0d', null, .5), .3);
        o['ft' + s] = mk.oval(.115, .05, .044, boot, .85, (x, y, z) => [x, y * (1 - .2 * Math.max(0, x / .115)), z < 0 ? z * .6 : z * (.95 - .45 * Math.max(0, x / .115))], [.048, 0, -.024]);
        const so = mk.rbox(.24, .1, .028, .008, cel417('#2b2a30', '#0b0b0d', null, .3), .5); o['ft' + s].add(so); so.position.set(.05, 0, -.055);
        const hl = mk.rbox(.05, .08, .04, .008, cel417('#2b2a30', '#0b0b0d', null, .3), .5); o['ft' + s].add(hl); hl.position.set(-.04, 0, -.05);
      }
    }
    // ---- props: a phone and a milkshake glass she can hold
    o.phone = gkPhone(mk, ['#e9e4da', '#2f6fe0', '#1d1d22'][v], 70 + v);
    o.cup = cafeCup417(mk, ['#c9f0dd', '#f3b8cf', '#f8e0b8'][v]);
    // ---------------------------------------------------------------- per frame
    return (J, t) => {
      gkFeminine(J, .022);
      a._t = t;
      const lv = a.live || {}, H = gkHistory(a, J, t);
      place(o.head, J.hc, J.Mh);
      gkFace(o.face, L.face.st, a.face || 'normal, level, smile', lv);
      segPlace(o.neck, J.neck.clone().sub(ap(J.Mc, 0, 0, .04)), J.hc.clone().add(ap(J.Mh, 0, 0, -D.HZ * .55)));
      place(o.chest, J.hip.clone().add(ap(J.Mc, 0, 0, .245)), J.Mc);
      place(o.pelvis, J.hip, J.Mp);
      for (const f of upd) f(J, H, t);
      for (const [s, sd] of [['L', 1], ['R', -1]]) {
        const sh = J['sh' + s], el = J['el' + s], wr = J['wr' + s], d = d0(wr.clone().sub(el)), u = d0(el.clone().sub(sh));
        place(o['shp' + s], sh.clone().add(ap(J.Mc, 0, -sd * .004, 0)), J.Mc);
        if (v === 0) { segPlace(o['ua' + s], sh, el); segPlace(o['fa' + s], el, wr); o['cuf' + s].position.copy(wr.clone().addScaledVector(d, -.03)); o['cuf' + s].quaternion.setFromUnitVectors(ZUP, d); }
        else if (v === 1) { segPlace(o['slv' + s], sh.clone().addScaledVector(u, -.01), el); o['slvH' + s].position.copy(sh.clone().addScaledVector(u, .11)); o['slvH' + s].quaternion.setFromUnitVectors(ZUP, u); segPlace(o['ua' + s], sh, el); segPlace(o['fa' + s], el, wr); }
        else { segPlace(o['ua' + s], sh, el); o['roll' + s].position.copy(el.clone().addScaledVector(u, -.005)); o['roll' + s].quaternion.setFromUnitVectors(ZUP, u.clone().lerp(d, .5).normalize()); segPlace(o['fa' + s], el, wr); }
        poseHand(o, s, sd, J, d);
        segPlace(o['tg' + s], J['hj' + s], J['kn' + s]);
        const shin = d0(J['an' + s].clone().sub(J['kn' + s]));
        segPlace(o['sh' + s], J['kn' + s], J['an' + s].clone().addScaledVector(shin, -.012));
        if (v === 0) { segPlace(o['sock' + s], J['an' + s].clone().addScaledVector(shin, -.06), J['an' + s]); o['sockR' + s].position.copy(J['an' + s].clone().addScaledVector(shin, -.06)); o['sockR' + s].quaternion.setFromUnitVectors(ZUP, shin); }
        if (v === 1) { o['cuf' + s].position.copy(J['an' + s].clone().addScaledVector(shin, -.035)); o['cuf' + s].quaternion.setFromUnitVectors(ZUP, shin); }
        if (v === 2) { segPlace(o['bs' + s], J['an' + s].clone().addScaledVector(shin, -.12), J['an' + s]); o['bsR' + s].position.copy(J['an' + s].clone().addScaledVector(shin, -.12)); o['bsR' + s].quaternion.setFromUnitVectors(ZUP, shin); }
        place(o['ft' + s], J['an' + s].clone().add(V3(0, 0, -.022)), tkFeetBasis(J));
      }
      // props
      o.phone.visible = !!a.phone; if (a.phone) gkPhonePlace(o.phone, o, a.phone, a.phone === 'L' ? 1 : -1);
      o.cup.visible = !!a.cup;
      if (a.cup) { const P0 = gkPalm(o, a.cup), X = P0.X, Z = P0.Z, up = V3(0, 0, 1), side = up.clone().cross(X).normalize();   // the glass stays upright, held in the curled fingers
        const pos = P0.p.clone().addScaledVector(X, .035).addScaledVector(Z, -.045).add(V3(0, 0, -.07)); o.cup.position.copy(pos); o.cup.quaternion.identity();
        const mouth = J.hc.clone().add(ap(J.Mh, D.HX * 1.0, 0, -.09 * D.HZ / R_HEAD)), topL = mouth.clone().sub(pos).lerp(V3(.02, .01, .27), 1 - clamp(a.sip || 0, 0, 1));
        if (topL.length() > .42) topL.setLength(.42); o.cup.userData.straw.set(topL); void side; }
      return J;
    };
  }, { id, home: opt.home, keys: opt.keys, scale: (opt.scale ?? L.scale) * (1 + jit) });
  A = a; void A;
  a.face = 'normal, level, smile'; a.live = {}; a.phone = null; a.cup = null; a.sip = 0; a.seat = null; a.look = v;
  if (!opt.keys) KEYS[id] = [[0, CAFE_POSE.stand[v]]];
  return a;
}
