// tartarus c09 block B (included by scenes/tartarus_c09.js): s008 the collar hold, s013 the barrier, s014 the tally wall, s015 the storage room,
// s016 the trade of blows. Fight contacts per docs/MOTION_RULES.md §4b (user 2026-12-16: "удары точнее, чтобы зритель видел удар"):
// every contact is filmed side-on (camera perpendicular to the hit line, at contact height), the hand/elbow/knee touches the target in frame,
// a 2-3 frame hit-stop (hitClock), a brush spark on the contact point, an impact frame on the biggest hits, an exponential shake after contact.
// Fight axis along X at y 0; cell 417's door at x -3.3 (y 3), the storage room behind its tally wall (y 5.6 .. 9.4).
// ---------------------------------------------------------------- scene props for this block: the security barrier, the broken tally wall, the storage room
const decay = (q, amp, k = 9) => q > 0 ? amp * Math.exp(-q * k) : 0;   // exponential camera shake from a contact
const BARX = -.6;
const BAR = new THREE.Group(); scene.add(BAR); BAR.visible = false; const BARS = [];
{ const m = cel417('#9ea6b2', '#2a2e36', '#5f6670', .8), fr = cel417('#d9a31c', '#5a4410', null, .3);
  for (let i = 0; i < 17; i++) { const y = -2.4 + i * .3, b = M(new THREE.CylinderGeometry(.03, .03, 2.5, 8).rotateX(Math.PI / 2).translate(0, 0, 1.25), m, .003); b.position.set(BARX, y, 0); b.userData.y = y; BAR.add(b); BARS.push(b); }
  for (const z of [.05, 2.5]) { const r = M(new THREE.BoxGeometry(.12, 5.0, .1), fr, .004); r.position.set(BARX, 0, z); BAR.add(r); }
  for (const z of [.9, 1.7]) { const r = M(new THREE.BoxGeometry(.06, 5.0, .05), m, .003); r.position.set(BARX, 0, z); BAR.add(r); BAR.userData['rail' + z] = r; } }
const barrier = (k, y0 = 0, broke = 0, T = 0) => { BAR.visible = true; BARS.forEach((b, i) => { const f = Math.exp(-((b.userData.y - y0) ** 2) / .35), brk = broke > 0 && Math.abs(b.userData.y - y0) < .5;
    b.position.set(BARX - 1.1 * k * f + (brk ? -2.2 * broke : 0), b.userData.y + (brk ? (b.userData.y - y0) * 1.6 * broke : 0), brk ? Math.max(0, .9 * broke - 4.9 * Math.max(0, broke - .15) ** 2) : 0);
    b.rotation.set(brk ? broke * 2.2 * Math.sign(b.userData.y - y0 + .01) : 0, -k * f * .9 - (brk ? broke * 1.3 : 0), 0); });
  for (const z of [.9, 1.7]) { const r = BAR.userData['rail' + z]; r.visible = broke <= 0; r.position.x = BARX - .6 * k; } };
// the tally wall of 417 breaks: the wall plane hides, a frame of four fragments keeps the edges (with their marks), a hole in the middle
const HOLE = { c: V3(C417, 5.6, 1.15), w: .9, h: 1.3 };
const WALLB = new THREE.Group(); scene.add(WALLB); WALLB.visible = false;
{ const cw = 1.44, ch = 2.4, x0 = C417 - cw / 2, mat = CB.tallyMat, d = .08;
  const piece = (xa, xb, za, zb) => { const m = M(new THREE.BoxGeometry(xb - xa, d, zb - za), mat, .004); m.position.set((xa + xb) / 2, 5.6 + d / 2, (za + zb) / 2); WALLB.add(m); return m; };
  const hx0 = HOLE.c.x - HOLE.w / 2, hx1 = HOLE.c.x + HOLE.w / 2, hz0 = HOLE.c.z - HOLE.h / 2, hz1 = HOLE.c.z + HOLE.h / 2;
  piece(x0, x0 + cw, 0, hz0); piece(x0, x0 + cw, hz1, ch); piece(x0, hx0, hz0, hz1); piece(hx1, x0 + cw, hz0, hz1);
  // jagged teeth round the hole
  const r = rng(91); for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, rx = HOLE.w / 2, rz = HOLE.h / 2, t = M(tkRockGeo(.09 + r() * .06, .05, .08 + r() * .05, 900 + i, 0, .3), mat, .003);
    t.position.set(HOLE.c.x + Math.cos(a) * rx * .96, 5.6 + .03, HOLE.c.z + Math.sin(a) * rz * .96); WALLB.add(t); } }
const CHUNKS = []; { const r = rng(92); for (let i = 0; i < 26; i++) { const s = .08 + r() * .16, m = M(new THREE.BoxGeometry(s * 1.4, .06, s), CB.tallyMat, .003); m.visible = false; scene.add(m); m.userData.v = V3((r() - .5) * 2.4, 2.5 + r() * 3, (r() - .2) * 2.2); m.userData.w = V3(r() * 9, r() * 9, r() * 9); m.userData.p = V3(HOLE.c.x + (r() - .5) * HOLE.w * .8, 5.62, HOLE.c.z + (r() - .5) * HOLE.h * .8); CHUNKS.push(m); } }
const chunksAt = (q, slow = 1) => CHUNKS.forEach(m => { m.visible = q > 0; if (!m.visible) return; const t = q * slow, p = m.userData.p.clone().addScaledVector(m.userData.v, t); p.z = Math.max(.03, p.z - 4.9 * t * t); m.position.copy(p); m.rotation.set(m.userData.w.x * t, m.userData.w.y * t, m.userData.w.z * t); });
const wallBroken = on => { CB.tallyWall.visible = !on; WALLB.visible = on; };
// the storage room behind the tally wall: crates in stacks, shelves, one caged lamp; crates burst on impact (s015)
const STORE = new THREE.Group(); scene.add(STORE); const CRATES = [];
{ const deck2 = cel417('#6a6f78', '#1d2026', '#454a53', 0, tkPlate('#7a7f88', 93, { chips: 80 })), wallM = cel417('#5d636c', '#1a1c21', '#3a3f47', 0, tkPlate('#6b717b', 94, { rivets: [[.1, .1], [.9, .1], [.1, .9], [.9, .9]] }));
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 3.8), deck2); fl.position.set(C417, 7.55, .001); fl.receiveShadow = true; STORE.add(fl);
  const bw = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.6), wallM); bw.position.set(C417, 9.45, 1.3); bw.rotation.x = Math.PI / 2; bw.rotation.y = Math.PI; STORE.add(bw);
  for (const sd of [-1, 1]) { const sw = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 2.6), wallM); sw.position.set(C417 + sd * 2.3, 7.55, 1.3); sw.rotation.set(Math.PI / 2, -sd * Math.PI / 2, 0); STORE.add(sw); }
  const ce = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 3.8), wallM); ce.position.set(C417, 7.55, 2.6); ce.rotation.x = Math.PI; STORE.add(ce);
  const crT = (s, seed) => texCanvas(256, 256, (c, w2, h2) => { const r = rng(seed); c.fillStyle = '#8a7a5a'; c.fillRect(0, 0, w2, h2); c.strokeStyle = 'rgba(0,0,0,.5)'; c.lineWidth = 8; c.strokeRect(6, 6, w2 - 12, h2 - 12); c.beginPath(); c.moveTo(6, 6); c.lineTo(w2 - 6, h2 - 6); c.stroke(); c.fillStyle = 'rgba(240,236,226,.9)'; c.font = '900 34px "DejaVu Sans Mono", monospace'; c.fillText(s, 20, 140); for (let i = 0; i < 200; i++) { c.fillStyle = `rgba(0,0,0,${r() * .2})`; c.fillRect(r() * w2, r() * h2, 3 + r() * 8, 1 + r() * 3); } });
  const tex = ['RATIONS', 'BEDDING', 'SPARE', 'R-7', 'GREY P.'].map((s, i) => crT(s, 940 + i)), r = rng(95);
  const spots = [[-1.4, 6.3], [-.8, 6.2], [-1.6, 7.2], [-.6, 7.1], [.3, 6.6], [.9, 6.4], [1.4, 7.4], [-1.9, 8.3], [-1.0, 8.5], [.2, 8.3], [1.2, 8.6], [.6, 7.6]];
  spots.forEach(([dx, y], i) => { const s = .5 + r() * .25, stack = i % 3 === 0 ? 2 : 1; for (let k = 0; k < stack; k++) { const b = M(new THREE.BoxGeometry(s, s, s), cel417('#ffffff', '#4a4030', null, .2, tex[(i + k) % tex.length]), .007);
      b.position.set(C417 + dx, y, s / 2 + k * s); b.rotation.z = (r() - .5) * .4; STORE.add(b); b.userData.home = b.position.clone(); b.userData.rot = b.rotation.z; b.userData.v = V3((r() - .5) * 3, (r() - .1) * 3.5, 1.5 + r() * 3); CRATES.push(b); } });
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(.08, 10, 8), flatM('#ffd890', 2.2)); lamp.position.set(C417, 7.6, 2.45); lamp.layers.enable(2); STORE.add(lamp);
  STORE.userData.light = new THREE.PointLight(hex('#ffcf90'), 7, 7, 1.6); STORE.userData.light.position.set(C417, 7.6, 2.3); STORE.add(STORE.userData.light); }
CB.root.add(STORE);
// a crate bursts: hide it, throw its planks (a pooled set of thin boxes), dust
const PLANKS = Array.from({ length: 60 }, (_, i) => { const m = M(new THREE.BoxGeometry(.5, .1, .025), cel417('#b89a6a', '#4a3416', null, .2), .002); m.visible = false; scene.add(m); return m; });
function burstCrates(T, t0, center, radius) { let used = 0; for (const b of CRATES) { const d = b.userData.home.distanceTo(center), tb = t0 + d * .08; if (d > radius || T < tb) { b.visible = true; b.position.copy(b.userData.home); b.rotation.set(0, 0, b.userData.rot); continue; }
    b.visible = false; const q = T - tb, R = rng(Math.round(b.userData.home.x * 100 + b.userData.home.y * 10));
    for (let k = 0; k < 5 && used < PLANKS.length; k++, used++) { const m = PLANKS[used], v = b.userData.v.clone().add(V3((R() - .5) * 2, (R() - .5) * 2, R() * 2)); m.visible = true;
      m.position.copy(b.userData.home).addScaledVector(v, q); m.position.z = Math.max(.02, b.userData.home.z + v.z * q - 4.9 * q * q); m.rotation.set(R() * 9 * q, R() * 9 * q, R() * 6 * q); }
    PUFF.burst(q, b.userData.home.clone().setZ(0), { count: 6, r0: .2, r1: .9, size: .18, life: .7, up: .2, seed: used + 7 }); } for (; used < PLANKS.length; used++) PLANKS[used].visible = false; }
// per-frame reset for this block's props
globalThis.c09ResetB = () => { BAR.visible = false; wallBroken(false); for (const m of CHUNKS) m.visible = false; for (const p of PLANKS) p.visible = false; for (const b of CRATES) { b.visible = true; b.position.copy(b.userData.home); b.rotation.set(0, 0, b.userData.rot); } };
const sideCam = (p, dist = 3, lens = 30, dz = 0, T = 0, sh = 0) => lookF(p.clone().add(V3(0, -Math.min(dist, 2.75 + p.y), dz)).add(shake(T, sh)), p, lens);   // never behind the corridor's -Y wall (y -3)
// ---------------------------------------------------------------- s008 (22.0-24.84) he holds the struggling guard off the floor by the collar at arm's length (Kael's hold), blinks, sets him down
SH.c09_s008 = (T, u) => {
  CB.alarm(T, -5);
  const kx = -4.9, g5 = G[4], col = V3(kx - .36, 0, 1.72), tDown = 24.05;
  const kHold = tkAt(0, { hz: .88, lean: -.04, RH: [.05, -.2, .74], cR: .4, LH: [.2, .2, 1.0], cL: .7 });
  stage(K, kx, 0, Math.PI);
  const hold = { ...kHold, wR: wHand(K, col), cR: .95 }, down = { ...kHold, wR: wHand(K, col.clone().add(V3(.26, 0, -.3))), cR: .95, lean: .02, hz: .9 };
  use(K, kx, 0, Math.PI, [[0, hold], [tDown - .1, hold], [tDown + .5, down, 'io'], [24.84, { ...down, cR: .4 }]]);
  // the guard: collar at the hand, feet off the floor, legs kicking, hands on Kirito's forearm; then set down on his backside
  const lift = T < tDown ? .2 : lerp(.2, 0, eio((T - tDown) / .5)), gx = col.x - .3;
  const kick = s => tkAt(0, { hz: .9, lean: -.32, hp: -.3, LF: [.12 * s, .1], RF: [-.12 * s, -.1], LFz: .12 + .1 * s, RFz: .12 - .1 * s, LH: [.38, .08, 1.48], RH: [.38, -.08, 1.46], cL: 1, cR: 1, idle: 0 });
  const gk = []; for (let t = 22.0, i = 0; t < tDown; t += .16, i++) gk.push([t, kick(i % 2 ? 1 : -1), 'snap']);
  gk.push([tDown + .5, tkAt(-.05, { hz: .34, lean: .3, hp: .15, LF: [.38, .14], RF: [.38, -.14], LH: [.12, .3, .35], RH: [.12, -.3, .35], cL: .5, cR: .5 }), 'out'], [24.84, tkAt(-.05, { hz: .34, lean: .28, hp: .3, LF: [.38, .14], RF: [.38, -.14], LH: [.12, .3, .35], RH: [.12, -.3, .35] })]);
  use(g5, gx, 0, 0, gk); g5.root.position.z = lift; g5.visor = { lock: .3, on: 1, aim: [Math.sin(T * 7) * .3, 0] }; g5.batonVisible = false; g5.motion = T < tDown ? false : undefined;
  lookF(V3(kx - .2, -2.7, .75).add(shake(T, .006)), V3(kx - .3, 0, 1.15), 29.4);   /* low: the gap under his boots reads */
  return { set: 'corridor', collision: { allowCollisionPairs: [['K.handR', 'G5.torso'], ['G5.handL', 'K.forearmR'], ['G5.handR', 'K.forearmR'], ['K.handR', 'G5.head']] },
    after: () => { if (T < tDown) { g.save(); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 2.5 * PX; for (const s of ['L', 'R']) { if (!g5.W) break; const a = S2(g5.W['an' + s]); for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(a[0] - 20 * PX, a[1] + (k - 1) * 9 * PX); g.lineTo(a[0] + 20 * PX, a[1] + (k - 1) * 9 * PX + (Math.sin(T * 30 + k) * 6 * PX)); g.stroke(); } } g.restore(); } } };
};
// ---------------------------------------------------------------- s013 (32.58-33.63) the amplified punch: through the barrier, a skid on his back to the door of 417
const T13 = 32.64, T13B = 32.9;
SH.c09_s013 = (T, u) => {
  CB.alarm(T, 0, { dead: () => true, gain: .35 });
  const A = hitClock(T, [T13], .1), k0 = 1.4, wx = 2.75;
  // the Warden's piston punch to the chest, then the follow-through
  const chest = V3(k0 + .02, 0, 1.28);
  stage(WD, wx, 0, Math.PI);
  const wP = tkAt(0, { hz: .82, lean: .3, twist: -.45, LF: [.22, .18], RF: [-.28, -.18], LH: [-.05, .3, .7] });
  use(WD, wx, 0, Math.PI, [[0, { ...wP, RH: [-.1, -.35, .95], cR: 1, lean: .1 }], [T13 - .05, { ...wP, RH: [-.2, -.4, .95], cR: 1, lean: .05, twist: .2 }], [T13, { ...wP, wR: wHand(WD, chest.clone().add(V3(.08, 0, 0))), cR: 1 }, 'snap'], [T13 + .4, { ...wP, wR: wHand(WD, chest.clone().add(V3(1.15, -.25, .05))), cR: 1, lean: .2 }, 'out']]);
  WD.freezeAt = A; WD.slit = 1.2; WD.steam = .6;
  // Kirito: the hit, then the plank flight on his back along -X, through the barrier, the skid
  const q = Math.max(0, A - T13), xFly = k0 - 7.6 * eo(q / .75), z = q <= 0 ? 0 : Math.max(.12, .9 * Math.sin(Math.min(1, q / .45) * Math.PI) * (1 - q / .9));
  if (q <= 0) use(K, k0, 0, 0, [[0, tkAt(0, { hz: .82, lean: .2, LH: [.25, .2, 1.1], RH: [.3, -.15, 1.15], cL: .9, cR: .9, LF: [.3, .14], RF: [-.2, -.14] })]]);
  else { use(K, xFly, 0, 0, [[0, lieP({ hz: (z + .18) / K.scale, hp: .3, LH: [-.1, .4, .9], RH: [-.1, -.4, .9], cL: .5, cR: .5 })]]); K.motion = false; }
  const through = clamp((BARX - xFly + .4) / 1.2, 0, 1);
  barrier(Math.min(through, .8), 0, through > .6 ? (through - .6) * 2.5 : 0, T);
  if (q > .35) for (let k = 0; k < 10; k++) { const tk = T13 + .1 + .35 + k * .06; if (T < tk) break; const xk = k0 - 7.6 * eo((tk - T13 - .1) / .75); SPK.emit(T - tk, V3(xk - .2, 0, .04), { count: 14, speed: 3, dir: V3(1, 0, .5), cone: .6, life: .4, floor: .01, seed: 500 + k }); }
  const camX = q <= 0 ? 2.0 : lerp(2.0, xFly + .6, ss(q / .25));
  lookF(V3(camX, -2.75, 1.3).add(shake(T, decay(T - T13 - .1, .08, 10))), V3(camX - .4, 0, 1.0), 29.4);
  return { set: 'corridor', speed: q > 0 && q < .5 ? .7 : 0, after: () => { const c = S2(chest); if (T >= T13 && T < T13 + .07) impactFrame(c[0], c[1], true, 13); hitSpark(c[0], c[1], T - T13, 1.3, 13);
      if (q > 0 && q < .7) { const pts = []; for (let i = 0; i <= 12; i++) { const qq = Math.max(0, q - .3 + .3 * i / 12); pts.push(V3(k0 - 7.6 * eo(qq / .75), 0, .8)); } SLASH[1].draw(pts, .45, .8 * (1 - q / .7)); } } };
};
// ---------------------------------------------------------------- s014 (33.63-35.03) he grabs Kirito and hurls him shoulder-first through the tally wall of 417; a hundred years of marks fly
const T14G = 33.85, T14T = 34.22, T14W = 34.5;
SH.c09_s014 = (T, u) => {
  CB.alarm(T, -3, { dead: () => true, gain: .35 });
  const kp = V3(-3.0, .4, 0), wp = V3(-2.15, .85, 0), A = hitClock(T, [T14W], .1);
  // the Warden: steps in, bends, grabs the collar, lifts, turns to the cell and hurls
  stage(WD, wp.x, wp.y, yawTo(wp, kp));
  const grabP = kp.clone().add(V3(0, 0, .45)), liftP = V3(-2.55, 1.6, 1.6), relP = V3(-3.0, 2.6, 1.45);
  const wB = tkAt(0, { hz: .78, lean: .45, LF: [.25, .18], RF: [-.2, -.18], LH: [.1, .3, .7] });
  use(WD, wp.x, wp.y, yawTo(wp, kp), [[0, { ...wB, RH: [.3, -.3, .7] }], [T14G, { ...wB, hz: .45, lean: .9, wR: wHand(WD, grabP), cR: .2 }, 'out'], [T14G + .08, { ...wB, hz: .45, lean: .9, wR: wHand(WD, grabP), cR: 1 }, 'snap'], [T14T - .05, { ...wB, lean: .1, hz: .84, wR: wHand(WD, liftP), cR: 1, twist: .4 }, 'io'], [T14T + .1, { ...wB, lean: .45, wR: wHand(WD, relP), cR: .3, twist: -.5 }, 'snap'], [35.03, { ...wB, lean: .35, RH: [.5, -.2, .9], cR: .5, twist: -.4 }, 'out']]);
  WD.slit = clamp(.55 + .8 * AS.rms('warden', T), 0, 1.4); WD.steam = .5;
  // Kirito: lying, lifted by the collar, then flying through the door, across the cell, through the wall into the storage room
  if (T < T14G) { use(K, kp.x, kp.y, 0, [[0, lieP({ hz: (.14) / K.scale + .12, hp: .2 })]]); }
  else if (T < T14T + .1) { const q = ss((T - T14G) / (T14T + .1 - T14G)), hp2 = lv(grabP, relP, q); use(K, hp2.x, hp2.y - .05, Math.PI / 2, [[0, tkAt(0, { hz: .9, lean: -.25, hp: -.2, air: 1, LFa: [.06, .1, -.84], RFa: [-.08, -.1, -.82], LH: [.25, .15, 1.2], RH: [.25, -.15, 1.25], cL: 1, cR: 1 })]]); K.root.position.z = Math.max(0, hp2.z - 1.55); K.motion = false; }
  else { const q = A - T14T - .1, path = s => { const p0 = relP.clone().add(V3(0, 0, -.3)), p1 = V3(C417, 5.6, 1.1), p2 = V3(C417 + .2, 7.2, .5); return s < 1 ? lv(p0, p1, s) : lv(p1, p2, Math.min(1, (s - 1) * 1.1)); };
    const s = q / ((T14W - T14T - .1)), p = path(s); use(K, p.x, p.y, Math.PI / 2, [[0, tkAt(0, { hz: .9, lean: .55, hp: .35, twist: .5, LF: [-.3, .12], RF: [-.45, -.1], LH: [-.2, .35, 1.1], RH: [.2, -.3, 1.4], cL: .8, cR: .8 })]]); K.root.position.z = Math.max(0, p.z - 1.0); K.root.rotation.x = -.5; K.motion = false; K.noCollide = true; }   // thrown through the wall: the script's wall-break
  const broke = A >= T14W; wallBroken(broke); chunksAt(broke ? (T - T14W) * .55 : 0);
  // camera: from the corridor through the open door for the grab and throw; at the wall hit, cut into the storage room looking back at the wall
  if (T < T14W) lookF(V3(-4.9, -2.5, 1.7).add(shake(T, .008)), V3(-2.5, 1.6, 1.2), 29.4);
  else lookF(V3(C417 + 1.2, 8.6, 1.25).add(shake(T, decay(T - T14W, .07, 9))), HOLE.c.clone().add(V3(.1, 0, 0)), 30);
  CB.chalk(1);
  return { set: 'corridor', collision: { allowCollisionPairs: [['W.handR', 'K.torso'], ['W.handR', 'K.head'], ['W.forearmR', 'K.torso'], ['W.forearmR', 'K.head'], ['K.forearmR', 'W.torso'], ['K.handR', 'W.torso']], grapple: [['W', 'K']], ignoreBounds: T > T14T }, speed: T > T14T && T < T14W + .2 ? .6 : 0,
    after: () => { const c = S2(HOLE.c); if (T >= T14W && T < T14W + .07) impactFrame(c[0], c[1], true, 14); hitSpark(c[0], c[1], T - T14W, 1.4, 14);
      if (T >= T14G && T < T14G + .2 && WD.W) { const h2 = S2(WD.W.wrR); hitSpark(h2[0], h2[1], T - T14G, .5, 15); } } };
};
// ---------------------------------------------------------------- s015 (35.03-36.08) the storage room: the crates burst like popcorn; he rises, rolls the shoulder, brushes a marked chunk off, walks back in
SH.c09_s015 = (T, u) => {
  CB.alarm(T, -3, { dead: () => true, gain: .3 }); wallBroken(true); chunksAt(.55 + (T - 35.03) * .2);
  const land = V3(C417 + .2, 7.4, 0), tB = 35.03;
  burstCrates(T, tB - .05, land.clone().setZ(.4), 1.3);
  const lie = lieP({ hz: .16 / K.scale + .1, hp: .2 }), kneel = tkAt(0, { hz: .5, lean: .5, LF: [.3, .14], RF: [-.25, -.14], LH: [.35, .2, .5], RH: [.2, -.25, .65] });
  const stand = tkAt(0, { hz: .9, LH: [.04, .24, .72], RH: [.04, -.24, .72] }), roll = { ...stand, hp: .1, hr: .35, LH: [.12, -.05, 1.25], cL: .6 };
  K.noCollide = T < 35.5;   // buried in the burst crates (script: the crates burst around him); the stale crate boxes stay out of his way
  use(K, land.x, land.y, -Math.PI / 2, [[0, lie], [35.3, lie], [35.5, kneel, 'out'], [35.68, stand, 'out'], [35.82, roll, 'io'], [36.0, { ...stand, hr: -.1 }, 'io'], [36.08, stand]]);
  K.face = 'rage, frown, grim';
  lookF(V3(C417 - .7, 5.75, 1.9).add(shake(T, decay(T - tB, .05, 8))), V3(C417 + .2, 7.6, 1.2), 29.4);
  return { set: 'corridor', kface: KF.sample(T), collision: { ignoreBounds: T < 35.5 } };
};
// ---------------------------------------------------------------- s016 (36.08-39.58) the trade of blows, a hit per cut: (a) the hammer fist he slips craters the floor; (b) his jumping elbow dents the chest
// plate (impact frame); (c) the knee throws him into the ceiling, he lands on his feet; (d) the Warden stands breathing hard, a shoulder plate hanging
const T16A = 36.5, T16B = 37.3, T16C = 38.08, T16L = 38.62;
const dentW = new THREE.Mesh(new THREE.PlaneGeometry(.45, .45), crackM); dentW.visible = false; scene.add(dentW);
SH.c09_s016 = (T, u) => {
  CB.alarm(T, -1, { dead: () => true, gain: .35 });
  wallBroken(true);
  const kx = -1.6, wx = -.1, A = hitClock(T, [T16A, T16B, T16C], .08);
  WD.slit = clamp(.55 + .8 * AS.rms('warden', T), 0, 1.4); WD.steam = .5 + .4 * (T > 38.85 ? 1 : 0);
  stage(WD, wx, 0, Math.PI); stage(K, kx, 0, 0);
  const wStand = tkAt(0, { hz: .84, lean: .15, LF: [.2, .18], RF: [-.2, -.18], LH: [.2, .3, .9], RH: [.2, -.3, .9], cL: 1, cR: 1 });
  const kG = tkAt(0, { hz: .84, LH: [.25, .2, 1.15], RH: [.3, -.15, 1.2], cL: .9, cR: .9, LF: [.25, .14], RF: [-.2, -.14] });
  if (T < 36.95) {   // (a) the hammer fist from above; he slips to his left (toward -Y? no: away from the lens, +Y) and the fist craters the floor where he stood
    const floorP = V3(wx - 1.0, 0, .04);   // the Warden (scale 2) drops to a knee: the fist reaches the floor 1.25 m ahead
    use(WD, wx, 0, Math.PI, [[0, { ...wStand, RH: [.0, -.3, 1.9], cR: 1, lean: 0 }], [T16A - .2, { ...wStand, RH: [-.15, -.25, 2.05], cR: 1, lean: -.05 }], [T16A, { ...wStand, wR: wHand(WD, floorP), cR: 1, lean: 1.05, hz: .34, LF: [.5, .2], RF: [-.35, -.2] }, 'snap'], [36.95, { ...wStand, wR: wHand(WD, floorP.clone().add(V3(0, 0, .05))), cR: 1, lean: 1.0, hz: .36, LF: [.5, .2], RF: [-.35, -.2] }]]);
    use(K, kx, 0, 0, [[0, kG], [T16A - .18, kG], [T16A - .08, { ...kG, hy: .55, LF: [.25, .7], RF: [-.2, .42], lean: .3, twist: .3 }, 'snap'], [36.95, { ...kG, hy: .55, LF: [.25, .7], RF: [-.2, .42] }]]);
    const tc = T16A + .08; crackA.visible = T >= tc; crackA.position.set(floorP.x, floorP.y, .006); crackA.scale.setScalar(1.6 * eo((T - tc) / .08));
    PUFF.burst(T - tc, floorP.clone().setZ(0), { count: 12, r0: .2, r1: 1.3, size: .22, life: .7, up: .15, flat: .8, seed: 61 }); SPK.emit(T - tc, floorP, { count: 50, speed: 4, dir: V3(0, 0, 1), cone: 1.2, life: .5, floor: .01, seed: 62 });
    WD.freezeAt = K.freezeAt = A;
    lookF(V3(kx - 2.3, -2.6, 1.25).add(shake(T, decay(T - tc, .06, 10))), V3(kx + .55, 0, .95), 29.4);   /* 3/4 from the corridor's -Y side: the fist, the floor and his slip in one frame */
    return { set: 'corridor', after: () => { const c = S2(floorP); hitSpark(c[0], c[1], T - tc, 1.1, 61); } };
  }
  if (T < 37.85) {   // (b) the jumping elbow into the chest plate: side view, the elbow touches the plate in frame
    const chestP = V3(wx - .52, 0, 1.95), tc = T16B + .08;
    use(WD, wx, 0, Math.PI, [[0, wStand], [T16B, wStand], [tc + .05, { ...wStand, lean: -.25, hz: .82, twist: .2 }, 'snap'], [37.85, { ...wStand, lean: -.15 }, 'out']]);
    const elbowK = { ...kG, hx: .45, LF: [.65, .14], RF: [.25, -.14], lean: .25, twist: -.6, RH: [.05, -.05, 1.55], cR: 1, LH: [.2, .25, 1.1] };
    use(K, kx, 0, 0, [[0, kG], [T16B - .25, { ...kG, hz: .72, lean: .3 }], [T16B, elbowK, 'snap'], [37.6, { ...elbowK, lean: .05 }, 'out'], [37.85, { ...kG, hx: .45, LF: [.65, .14], RF: [.25, -.14] }, 'out']]);
    const jump = T < T16B - .12 ? 0 : T < 37.6 ? Math.sin(clamp((T - T16B + .12) / .7, 0, 1) * Math.PI) * .55 : 0; K.root.position.z = jump;
    // fit the elbow to the plate: measure where the elbow is and put the contact there
    WD.freezeAt = K.freezeAt = A;
    dentW.visible = T >= tc; dentW.position.copy(chestP).add(V3(-.02, 0, 0)); dentW.rotation.set(Math.PI / 2, -Math.PI / 2, 0); dentW.scale.setScalar(eo((T - tc) / .06));
    sideCam(V3((kx + wx) / 2, 0, 1.6), 4.0, 29.4, .1, T, decay(T - tc, .07, 9));
    return { set: 'corridor', collision: { allowCollisionPairs: [['K.forearmR', 'W.torso'], ['K.handR', 'W.torso']] }, post: () => { if (K.W) { const e = K.W.elR; chestP.copy(e); } },
      after: () => { const c = S2(chestP); if (T >= tc && T < tc + .07) impactFrame(c[0], c[1], true, 16); hitSpark(c[0], c[1], T - tc, 1.2, 16);
        if (T > tc) for (let i = 0; i < 4; i++) { const q = T - tc - i * .03; if (q < 0 || q > .6) continue; const p = S2(chestP.clone().add(V3(.3 + q * 2, (i - 1.5) * .3, .4 * q - 2 * q * q))); g.save(); g.fillStyle = '#3a3f47'; g.strokeStyle = '#0e1015'; g.lineWidth = 2 * PX; g.beginPath(); g.rect(p[0] - 9 * PX, p[1] - 6 * PX, 18 * PX, 12 * PX); g.fill(); g.stroke(); g.restore(); } } };
  }
  if (T < 38.85) {   // (c) the knee: it lifts him into the ceiling (dust, a dent), he drops and lands on his feet in a crouch
    const kneeP = V3(kx + .3, 0, 1.05), tc = T16C + .08;
    use(WD, wx - .4, 0, Math.PI, [[0, wStand], [T16C - .2, { ...wStand, lean: -.05 }], [T16C, { ...wStand, lean: -.2, LF: [.25, .18], RF: [.85, -.18], RFz: 1.0 }, 'snap'], [38.5, { ...wStand, lean: -.1 }, 'out']]);
    const air = T < tc ? 0 : T < T16L ? Math.max(0, 2.35 * Math.sin(clamp((T - tc) / (T16L - tc), 0, 1) * Math.PI) - (T - tc > .27 ? 0 : 0)) : 0;
    const land = tkAt(0, { hz: .55, lean: .35, LH: [.35, .25, .45], RH: [.35, -.25, .45], LF: [.25, .2], RF: [-.2, -.2] });
    use(K, kx, 0, 0, [[0, kG], [T16C, { ...kG, lean: .3, hz: .8 }], [tc, { ...kG, lean: -.4, hp: -.3, LH: [.1, .4, 1.5], RH: [.1, -.4, 1.5], cL: .3, cR: .3 }, 'snap'], [T16L - .05, { ...kG, lean: .2, hz: .8, LF: [.2, .2], RF: [-.15, -.2] }], [T16L, land, 'snap'], [38.85, { ...land, hz: .65 }, 'out']]);
    K.root.position.z = Math.min(air, CB.HH - 1.95);
    WD.freezeAt = K.freezeAt = A;
    const tCeil = tc + .2; if (T > tCeil) { crackB.visible = true; crackB.position.set(kx, 0, CB.HH - .01); crackB.rotation.set(Math.PI, 0, 0); crackB.scale.setScalar(1.2 * eo((T - tCeil) / .08)); PUFF.clump(T - tCeil, V3(kx, 0, CB.HH - .2), { count: 8, r: .5, size: .2, life: .7, seed: 71 }); }
    PUFF.burst(T - T16L, V3(kx, 0, 0), { count: 10, r0: .2, r1: 1.1, size: .2, life: .6, up: .1, flat: .8, seed: 72 });
    lookF(V3(kx - 2.3, -2.6, 1.6 + Math.min(air, 1.5) * .4).add(shake(T, decay(T - tc, .06, 9) + decay(T - T16L, .03, 9))), V3(kx + .45, 0, 1.4 + Math.min(air, 1.5) * .5), 29.4);
    return { set: 'corridor', collision: { allowCollisionPairs: [['W.kneeR', 'K.torso'], ['W.thighR', 'K.torso']] }, after: () => { const c = S2(kneeP); hitSpark(c[0], c[1], T - tc, 1.0, 17); if (T > tCeil) { const d = S2(V3(kx, 0, CB.HH - .1)); hitSpark(d[0], d[1], T - tCeil, .9, 18); } } };
  }
  // (d) he stands breathing hard for the first time: chest heaving, steam from the joints, a shoulder plate hanging, the visor flickering; whip pan
  const heave = .5 + .5 * Math.sin(T * 9);
  use(WD, wx, 0, Math.PI, [[0, { ...wStand, lean: .25 + .05 * heave, hp: .1 }]]); WD.slit = (Math.sin(T * 37) > .2 ? 1 : .3); WD.steam = 1;
  use(K, kx, 0, 0, [[0, { ...kG, lean: .1 }]]);
  const whip = ss((T - 39.3) / .28);
  lookF(V3(wx - 1.5 + 2 * whip, -3.0, 2.2).add(shake(T, .006)), V3(wx + 4 * whip, 0, 2.3), 30);
  return { set: 'corridor', speed: whip * 2, post: () => { if (WD.o.paL) WD.o.paL.rotateX(.5); }, after: () => { if (whip > 0) smear(120 * PX * whip, 0, 8); } };
};
globalThis.c09Reset = () => { c09ResetB(); if (globalThis.c09ResetC) c09ResetC(); if (globalThis.c09ResetD) c09ResetD(); };
