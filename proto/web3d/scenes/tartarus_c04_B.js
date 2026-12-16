// tartarus c04 block B (included by scenes/tartarus_c04.js): the mess hall and the first week, s006-s015. Fights per docs/MOTION_RULES.md §4b.
// Marks (mess hall, Z up, the hatch at +X): s006 at the hatch (9.8, -1.6) facing -X; s007 the aisle y -3.1 from x 8.2 to 6.2 heading -X;
// s008 the heavyweights' table y 4.8; s009-s012 his seat (3.0, table row -1.6, bench y -2.42), Grunt in the aisle behind him; s013 the -X wall panel;
// s014 the middle aisle y 0. Screen direction: the flick throws him screen-right (+Y for a +X camera), the four-arm throws him screen-left (-X).
const PASTE = Array.from({ length: 8 }, (_, i) => { const m = M(new THREE.SphereGeometry(.022 + (i % 3) * .008, 8, 6), pasteM, .003); m.visible = false; return m; });
function pasteSplash(T, t0, at, seed = 1) { const R = rng(seed); PASTE.forEach((m, i) => { const q = T - t0, v = V3((R() - .5) * 1.2, (R() - .5) * 1.2, .9 + R() * 1.1); if (q < 0 || q > .6) { m.visible = false; return; }
  const p = at.clone().addScaledVector(v, q).add(V3(0, 0, -4.9 * q * q)); if (p.z < .01) p.z = .01; m.visible = true; m.position.copy(p); m.scale.set(1, 1, p.z < .02 ? .3 : 1); }); }
function tally2D(g2, x, y, n, s, a = 1) { if (a <= 0 || n <= 0) return; g2.save(); g2.globalAlpha = a; g2.lineCap = 'round';
  for (const [col, lw] of [['rgba(14,16,21,.6)', s * .2], ['rgba(250,250,245,.95)', s * .09]]) { g2.strokeStyle = col; g2.lineWidth = lw;
    for (let i = 0; i < n; i++) { const b = Math.floor(i / 5), k = i % 5, bx = x + b * s * 1.5; g2.beginPath(); if (k < 4) { g2.moveTo(bx + k * s * .26, y); g2.lineTo(bx + k * s * .26 + s * .03, y + s); } else { g2.moveTo(bx - s * .12, y + s * .85); g2.lineTo(bx + s * .95, y + s * .12); } g2.stroke(); } }
  g2.restore(); }
// seated crowd at the tables (background life): [x, y, yaw]; they eat (hand to mouth) on their own phase
const SEATS = [[2.0, -.78, -Math.PI / 2], [4.2, -.78, -Math.PI / 2], [6.6, -.78, -Math.PI / 2], [-1.2, -.78, -Math.PI / 2], [-4.4, -.78, -Math.PI / 2], [5.4, 2.42, -Math.PI / 2], [1.4, 2.42, -Math.PI / 2], [-2.6, 2.42, -Math.PI / 2], [7.2, -3.78, Math.PI / 2], [-3.6, -3.78, Math.PI / 2], [-5.8, -5.42, -Math.PI / 2], [6.2, -5.42, -Math.PI / 2]];
function seatedCrowd(T, skip = []) {
  SEATS.forEach(([x, y, yaw], i) => { const a = CROWD[i]; if (!a || skip.includes(i)) return; const k = a.scale, base = sitP(.52, k, { lean: .25, LH: [.32, .18, .62], RH: [.32, -.2, .62], cL: .6, cR: .7 }), eat = { ...base, RH: [.18, -.08, .98], cR: .9, hp: -.05 };
    const ks = [[0, base]]; for (let t = (i * .53) % 2.4; t < 92; t += 2.4 + (i % 3) * .4) ks.push([t, base], [t + .35, eat, 'out'], [t + .8, eat], [t + 1.05, base]);
    use(a, x, y, yaw, ks); a.face = 'normal, level, dash'; a.live = { open: AS.rms('narrator', T) > 2 ? 0 : (Math.sin(T * 6 + i) > .6 ? .4 : 0), blink: blinkAt(T, i + 2) }; });
}
// ---------------------------------------------------------------- s006 (14.23-16.60) at the hatch: the tray yanks his arm down, soup splashes, both hands haul it up
SH.c04_s006 = (T, u) => {
  const t0 = 14.23, tY = 14.36, tL = 14.6, tUp = 15.55, kp = V3(9.8, -1.6, 0);
  const base = { hz: .9, lean: .05, hp: .05, LH: [.05, .22, .7], RH: [.26, -.14, .92], cR: .8, puR: .9, idle: 1 };
  const yank = { ...base, hz: .86, lean: .22, hp: .3, RH: [.2, -.17, .44], cR: 1, puR: .6, twist: .2, roll: -.06 };
  const grab = { ...yank, LH: [.22, .05, .46], cL: 1, puL: .6, twist: .05, roll: 0 };
  const haul = { hz: .85, lean: -.12, hp: -.08, shrug: .6, LH: [.28, .13, .98], RH: [.28, -.13, .98], cL: 1, cR: 1, puL: .9, puR: .9, idle: 0 };
  const ks = [[0, tkAt(0, base)], [tY - .02, tkAt(0, base)], [tY + .04, tkAt(0, yank), 'snap'], [tL, tkAt(0, { ...yank, hz: .85 })], [tL + .08, tkAt(0, grab), 'snap'], [tL + .3, tkAt(0, { ...grab, hz: .82, lean: .1 })], [tUp, tkAt(0, haul), 'in'], [16.0, tkAt(0, { ...haul, hz: .845 })], [16.6, tkAt(0, { ...haul, hz: .85, lean: -.1 })]];
  use(K, kp.x, kp.y, Math.PI, ks); K.face = T < tY ? 'idle' : KF.sample(T); K.bandOn = true;
  MH.light(T); seatedCrowd(T);
  pasteSplash(T, tY + .03, kp.clone().add(V3(-.2, -.17, .5)), 3);
  const cp = V3(9.15, -4.55, 1.2), tgt = V3(9.75, -1.6, .92);
  lookF(cp.add(shake(T, decay(T - tY, .02, 12))), tgt, 32);
  CH2G.visible = T > 14.75; CH2G.position.set(kp.x, kp.y - .02, .004); CH2G.scale.setScalar(clamp((T - 14.75) / .3, .01, 1));
  return { set: 'mess', speed: 0, post: () => {
    const hands = T < tL ? K.W.wrR.clone() : K.W.wrL.clone().lerp(K.W.wrR, .5);
    TRAY.visible = true; TRAY.position.copy(hands).add(V3(-.06, 0, .03)); TRAY.rotation.set(T > tY && T < tL ? .25 : 0, 0, Math.PI / 2);
    if (T > tY + .03) TRAY.paste[1].visible = false;
    const gk = ss((T - 14.95) / .5) * (1 - ss((T - 16.4) / .2)); TRAYG.visible = gk > .02; TRAYG.position.copy(TRAY.position).add(V3(0, 0, .055 + .02 * (1 - gk))); TRAYG.rotation.copy(TRAY.rotation); },
    ghosts: [TRAYG],
    after: () => { if (T > tY && T < tY + .2) { const c = proj(K.W.wrR); hitSpark(c[0], c[1], T - tY, .35, 21); }
      FXL.sticker(T, { t0: 14.95, t1: 16.3, big: '2 × EARTH GRAVITY', cap: 'Tartarus rule', at: [w * .74, h * .66], ang: -.09, w: w * .32 }); } };
};
// ---------------------------------------------------------------- s007 (16.60-19.59) side track: the heavy walk across the hall, the ghost passenger on his back
const WALK7 = { x0: 8.4, y: -3.1, n: 4, step: .5, dt: .7, t0: 16.75 };
SH.c04_s007 = (T, u) => {
  const W7 = WALK7, carry = { LH: [.28, .13, .96], RH: [.28, -.13, .96], cL: 1, cR: 1, puL: .9, puR: .9, shrug: .4 };
  use(K, W7.x0, W7.y, Math.PI, [[0, tkAt(0, { hz: .86, lean: .14, hp: .15, ...carry })], ...heavyWalk(W7.t0, 0, W7.n, W7.step, W7.dt, carry).map(([t, p, e]) => [t, { ...p, ...carry, LH: carry.LH, RH: carry.RH }, e]), [W7.t0 + W7.n * W7.dt + .4, tkAt(W7.n * W7.step, { hz: .86, lean: .14, hp: .2, ...carry })]]);
  K.face = KF.sample(T); K.bandOn = true; MH.light(T); MH.nearWall.visible = false; seatedCrowd(T, [8, 9, 10, 11]);
  const W0 = rig('K', T), hip = V3(W7.x0, W7.y, 0).add(V3(-W0.hip.x * 0 - (W0.hip.clone().sub(V3()).length() > 0 ? 0 : 0), 0, 0));
  // the ghost passenger: a second slim build on his back (hips behind his shoulder blades, arms round his neck, knees round his waist), rocking with each step
  const kh = V3(W7.x0, W7.y, 0).add(V3(W0.hip.x, W0.hip.y, 0)), ph = Math.sin((T - W7.t0) / W7.dt * Math.PI);
  use(KG, kh.x + .22, kh.y, Math.PI, [[0, tkAt(0, { hz: .9, lean: .45, hp: .3, LH: [.36, .12, .98], RH: [.36, -.12, .98], cL: .6, cR: .6, LF: [.32, .2], RF: [.32, -.2], LFz: .25, RFz: .25, idle: 1 })]], .28 + .03 * Math.abs(ph));
  KG.root.rotation.set(0, .04 * ph, 0); KG.face = 'closed'; const gk = ss((T - 17.0) / .5) * (1 - ss((T - 19.3) / .25));
  const cx = kh.x - .1;
  lookF(V3(cx + .2, -6.15, 1.25), V3(cx, -3.1, 1.05), 30);
  for (let i = 0; i < W7.n; i++) { const tc = W7.t0 + (i + 1) * W7.dt; PUFF.burst(T - tc, V3(W7.x0 - (i + 1) * W7.step - .1, W7.y + (i % 2 ? -.1 : .1), 0), { count: 6, r0: .04, r1: .3, size: .05, life: .45, up: .02, flat: .9, seed: 30 + i }); }
  return { set: 'mess', speed: 0, ghosts: gk > .05 ? [KG] : [], post: () => { KG.root.visible = gk > .05;
    const hands = K.W.wrL.clone().lerp(K.W.wrR, .5); TRAY.visible = true; TRAY.position.copy(hands).add(V3(-.06, 0, .03)); TRAY.rotation.set(0, 0, Math.PI / 2); TRAY.paste[1].visible = false; } };
};
// ---------------------------------------------------------------- s008 (19.59-23.03) the heavyweights' table: a tray tossed and caught on a finger; an arm-wrestle slammed through the top
const HT = MH.gruntTable;
SH.c04_s008 = (T, u) => {
  const tToss = 20.25, tCatch = 21.05, tSlam = 21.62, grip = V3(4.6, 4.8, 1.18), down = V3(4.98, 4.8, .78);
  MH.light(T); MH.nearWall.visible = false; seatedCrowd(T, [5]); GR.root.visible = false;
  const sitB = (k, e = {}) => sitP(.56, k, { lean: .2, ...e });
  // R0: eats, tosses his full tray up, catches it on one finger, it spins there
  const r0p = V3(2.4, 5.82, 0), tossUp = { RH: [.45, -.12, 1.5], cR: .3, ixR: 1, hp: -.2 };
  use(R0, r0p.x, r0p.y, -Math.PI / 2, [[0, sitB(R0.scale, { RH: [.35, -.15, .72], cR: .7 })], [tToss - .2, sitB(R0.scale, { RH: [.38, -.12, .64], cR: .8 })], [tToss, sitB(R0.scale, { ...tossUp, RH: [.4, -.12, 1.25] }), 'snap'], [tCatch - .1, sitB(R0.scale, { RH: [.42, -.12, 1.15], cR: .9, ixR: 1, hp: -.3 })], [tCatch + .08, sitB(R0.scale, { RH: [.42, -.12, 1.1], cR: .9, ixR: 1, hp: -.25 }), 'out'], [23.1, sitB(R0.scale, { RH: [.42, -.12, 1.12], cR: .9, ixR: 1, hp: -.2 })]]);
  R0.face = T > tCatch ? 'happy, level, smile' : 'normal, level, dash'; R0.live = { open: T < tToss ? .3 * (Math.sin(T * 9) > 0) : 0 };
  // F0 vs R1: arm-wrestle, right hands on the grip point; the four-arm slams it down through the table top
  const sl = ss((T - tSlam + .05) / .05), tr = (T > 20.0 && T < tSlam - .05) ? .012 * Math.sin(T * 60) : 0, gp = grip.clone().lerp(down, sl).add(V3(tr, 0, 0));
  const f0p = V3(4.6, 5.82, 0), r1p = V3(4.6, 3.78, 0);
  use(F0, f0p.x, f0p.y, -Math.PI / 2, [[0, sitB(F0.scale, { lean: .3 })]]); use(R1, r1p.x, r1p.y, Math.PI / 2, [[0, sitB(R1.scale, { lean: .3 })]]);
  const fl = loc(F0, gp), rl = loc(R1, gp);
  KEYS.F0 = [[0, sitB(F0.scale, { lean: .3 + .1 * sl, wR: [fl.x, fl.y, fl.z, 1], cR: 1, LH: [.3, .25, .55], L2H: [.25, .3, .5], R2H: [.35, -.15, .58], cL: .7 })]];
  KEYS.R1 = [[0, sitB(R1.scale, { lean: .3 - .1 * sl, wR: [rl.x, rl.y, rl.z, 1], cR: 1, LH: [.3, .25, .58], cL: .8, hp: .1 * sl })]];
  F0.face = T > tSlam ? 'happy, level, teeth' : 'rage, frown, grim'; R1.face = T > tSlam ? 'wide, raised, shout' : 'rage, frown, zigzag';
  F0.freezeAt = R1.freezeAt = T > tSlam && T < tSlam + .1 ? tSlam : undefined;
  // Grunt at the far end, eating (sets him up for s010)
  use(GR, 7.95, 4.8, Math.PI, [[0, tkAt(0, { hz: .82, lean: .35, hp: .15, LH: [.45, .3, .62], RH: [.4, -.2, .9], cR: .6 })], [20.5, tkAt(0, { hz: .82, lean: .3, hp: .05, RH: [.25, -.06, 1.05], cR: .9, LH: [.45, .3, .62] })], [21.2, tkAt(0, { hz: .82, lean: .35, hp: .15, LH: [.45, .3, .62], RH: [.4, -.2, .9], cR: .6 })]]);
  GR.chew = Math.max(0, Math.sin(T * 8)); GR.live = { blink: blinkAt(T, 9) };
  // chalk under the table: one home-world number under each prisoner
  for (const [m, x, t0] of [[CHHW, 1.0, 19.9], [CH4, 2.4, 20.3], [CH6, 4.6, 20.7], [CH9, 7.6, 21.1]]) { m.visible = T > t0; m.position.set(x, 3.25, .004); m.scale.setScalar(clamp((T - t0) / .25, .01, 1)); }
  const cp = V3(7.6, .6, 1.8), tgt = V3(4.0, 4.9, 1.05);
  lookF(cp.add(shake(T, decay(T - tSlam, .03, 10))), tgt, 29.4);
  const pw = clamp((T - 22.62) / .41, 0, 1);
  return { set: 'mess', speed: 0, post: () => {
    // the tossed tray: on the table, then up in a spinning arc, then on R0's fingertip, spinning slowly
    const tp = V3(2.4, 5.2, .91), fin = R0.W.wrR.clone().add(V3(0, 0, .2));
    TRAY2.visible = true;
    if (T < tToss) { TRAY2.position.copy(T < tToss - .2 ? tp : R0.W.wrR.clone().add(V3(0, 0, .06))); TRAY2.rotation.set(0, 0, 0); }
    else if (T < tCatch) { const q = (T - tToss) / (tCatch - tToss); TRAY2.position.copy(R0.W.wrR.clone().lerp(fin, q)).add(V3(0, 0, 1.3 * Math.sin(Math.PI * q))); TRAY2.rotation.set(q * 7, q * 2, q * 4); }
    else { TRAY2.position.copy(fin); TRAY2.rotation.set(0, 0, (T - tCatch) * 7); }
    MH.gruntTable.top.material = MH.gruntTable.top.material; },
    after: () => {
      if (T > tSlam && T < tSlam + .3) { const c = proj(down); if (T < tSlam + .07) impactFrame(c[0], c[1], true, 4); hitSpark(c[0], c[1], T < tSlam + .1 ? .02 : T - tSlam - .08, .9, 8); }
      if (T > tSlam) { const c = proj(down.clone().add(V3(0, 0, .09))); g.save(); g.strokeStyle = '#0E1015'; g.lineWidth = 5 * PX; const R = rng(3); for (let k = 0; k < 7; k++) { const a = k / 7 * 6.28 + R(); g.beginPath(); g.moveTo(c[0], c[1]); g.lineTo(c[0] + Math.cos(a) * 70 * PX * (.6 + R()), c[1] + Math.sin(a) * 26 * PX * (.6 + R())); g.stroke(); } g.restore(); }
      if (pw > 0) tkPaperWipe(g, w, h, pw, w * .4, h * .55, 5); } };
};
// ---------------------------------------------------------------- s009 (23.03-24.99) close: he sits down with the tray; for a moment he is a paper cut-out that flutters in his neighbour's breath
const SEAT = V3(3.0, -2.3, 0);   // his root between the bench (y -2.42) and the table edge; seated hips over the bench
SH.c04_s009 = (T, u) => {
  const tPap = 23.95, tBr = 24.12;
  const sitK = sitP(.46, 1, { hx: -.13, LF: [.18, .12], RF: [.18, -.12], lean: .18, LH: [.2, .13, .62], RH: [.2, -.13, .62], cL: .9, cR: .9, puL: .8, puR: .8 });
  use(K, SEAT.x, SEAT.y, Math.PI / 2, [[0, tkAt(0, { hz: .74, lean: .3, LH: [.25, .13, .8], RH: [.25, -.13, .8], cL: 1, cR: 1 })], [23.45, sitK, 'out'], [24.9, { ...sitK, hp: .15 }]]);
  K.face = KF.sample(T); K.bandOn = true; MH.light(T); seatedCrowd(T);
  use(R2, 3.78, -2.42, Math.PI / 2, [[0, sitP(.5, R2.scale, { lean: .25, RH: [.3, -.12, .7] })], [tBr - .35, sitP(.5, R2.scale, { lean: .15, hp: -.15, shrug: .4, RH: [.3, -.12, .7] })], [tBr, sitP(.5, R2.scale, { lean: .3, hp: .1, hyw: .45, RH: [.3, -.12, .7] }), 'snap']]);
  R2.face = T > tBr - .35 && T < tBr + .4 ? 'closed, level, o' : 'normal, level, dash'; R2.live = { open: T > tBr && T < tBr + .4 ? .8 : 0 };
  const pap = ss((T - tPap) / .1) * (1 - ss((T - 24.72) / .12)), fl = Math.exp(-Math.max(0, T - tBr) * 4) * (T > tBr ? 1 : 0);
  if (pap > 0) { K.root.scale.set(1, lerp(1, .06, pap), 1); K.root.rotation.set(.12 * fl * Math.sin((T - tBr) * 30), 0, -.5 * fl * Math.sin((T - tBr) * 22) * pap); }
  if (T > tBr) PUFF.clump(T - tBr, V3(3.55, -2.3, 1.45), { count: 5, r: .08, size: .05, life: .45, seed: 51 });
  lookF(V3(3.05, -.45, 1.2), V3(3.15, -2.4, .95), 36);
  return { set: 'mess', speed: 0, paper: pap > .3 ? [K] : [], post: () => { TRAY.visible = true; const hands = K.W.wrL.clone().lerp(K.W.wrR, .5); TRAY.position.copy(T < 23.45 ? hands.add(V3(0, 0, .03)) : V3(3.0, -1.85, .83)); TRAY.rotation.set(0, 0, 0); TRAY.paste[1].visible = false; } };
};
// ---------------------------------------------------------------- s010 (24.99-26.99) low angle: Grunt plucks the tray out of his hands; he stands and turns to face him: his head reaches Grunt's belt
const GRP = V3(3.0, -3.98, 0);
const kStandFace = (e = {}) => tkAtYaw(0, Math.PI, { hz: .9, LF: [-.12, -.1], RF: [-.02, .12], LH: [.05, .22, .72], RH: [.05, -.22, .72], hp: -.32, idle: 1, ...e });
SH.c04_s010 = (T, u) => {
  const tPl = 25.15, tUp = 25.3, tTurn = 25.7;
  const sitK = sitP(.46, 1, { hx: -.13, LF: [.18, .12], RF: [.18, -.12], lean: .18, LH: [.25, .13, .78], RH: [.25, -.13, .78], cL: .9, cR: .9, puL: .8, puR: .8 });
  use(K, SEAT.x, SEAT.y, Math.PI / 2, [[0, sitK], [tPl, sitK], [tPl + .12, { ...sitK, LH: [.25, .13, .9], RH: [.25, -.13, .9], cL: .4, cR: .4, hp: -.25 }, 'snap'], [tUp + .35, tkAt(0, { hz: .9, LF: [.0, .12], RF: [.0, -.12], hp: -.3 }), 'out'], [tTurn + .3, kStandFace(), 'out'], [27, kStandFace({ hp: -.36 })]]);
  K.face = KF.sample(T); K.bandOn = true; MH.light(T); seatedCrowd(T);
  use(R2, 3.78, -2.42, Math.PI / 2, [[0, sitP(.5, R2.scale, { lean: .25, RH: [.3, -.12, .7] })], [25.3, sitP(.5, R2.scale, { lean: .1, hyw: .5, RH: [.3, -.12, .7] })]]); R2.face = 'wide, raised, dash';
  const tray0 = V3(3.0, -2.05, .98), gTrayUp = V3(3.0, -3.55, 2.55), tl = loc(GR, tray0.clone().add(V3(.1, 0, .02))), tu = loc(GR, gTrayUp);
  use(GR, GRP.x, GRP.y, Math.PI / 2, [[0, tkAt(0, { hz: .82, lean: .25, RH: [.3, -.3, .75], cR: .5, LH: [.2, .34, .68] })], [tPl - .3, tkAt(0, { hz: .78, lean: .5, wR: [tl.x, tl.y, tl.z + .05, 1], cR: .5, ixR: 1, LH: [.2, .34, .68] })], [tPl, tkAt(0, { hz: .78, lean: .5, wR: [tl.x, tl.y, tl.z, 1], cR: .2, ixR: .7, LH: [.2, .34, .68] })], [tPl + .55, tkAt(0, { hz: .82, lean: .2, wR: [tu.x, tu.y, tu.z, 1], cR: .3, ixR: .7, LH: [.2, .34, .68], hp: .35 }), 'out'], [27, tkAt(0, { hz: .82, lean: .2, wR: [tu.x, tu.y, tu.z, 1], cR: .3, ixR: .7, LH: [.2, .34, .68], hp: .45 })]]);
  GR.face = 'normal, level, dash'; GR.live = { blink: blinkAt(T, 4) };
  lookF(V3(.85, -2.7, .32), V3(3.0, -3.15, 1.9), 24);
  return { set: 'mess', speed: 0, post: () => { TRAY.visible = true; TRAY.paste[1].visible = false; const p = T < tPl ? K.W.wrL.clone().lerp(K.W.wrR, .5).add(V3(0, 0, .03)) : GR.W.wrR.clone().add(V3(0, .1, .05)); TRAY.position.copy(p); TRAY.rotation.set(T > tPl ? .15 : 0, 0, 0); },
    after: () => { const gw = proj(GR.W.hip.clone().add(V3(.95, 0, 0))), gfoot = proj(V3(GRP.x + .95, GRP.y, 0)), kh = proj(V3(GRP.x + .95, GRP.y, 1.75)), a = ss((T - 25.9) / .25);
      ghostHuman(gfoot[0], gfoot[1], gfoot[1] - kh[1], a * .9); tkChalk(g, '×3', gw[0] + 40 * PX, gw[1] - 60 * PX, 90 * PX, a, -.12, ss((T - 26.1) / .35)); } };
};
// ---------------------------------------------------------------- s011 (26.99-28.25) the flick: tiny wind-up, a 2-frame snap; he flies backward over the table in a clean arc, spins once, lands and slides
const tFlick = 27.4, FLY = { t0: tFlick + .1, t1: tFlick + .62, from: V3(3.0, -2.3, 0), to: V3(3.0, .05, 0), top: 1.6 };
let gruntFit = null;   // fitted once: Grunt's root so his index tip lands on Kirito's sternum at the contact frame
SH.c04_s011 = (T, u) => {
  const chest = V3(3.0, -2.43, 1.23), hs = hitClock(T, [tFlick], .1);
  // Kirito: facing Grunt; at the flick the chest caves, then the plank flight (root rotated about +X), lands on his back and slides
  use(K, SEAT.x, SEAT.y, Math.PI / 2, [[0, kStandFace({ hp: -.36 })], [tFlick, kStandFace({ hp: -.36 })], [tFlick + .05, kStandFace({ hp: .2, lean: -.4, LH: [-.1, .35, 1.1], RH: [-.1, -.35, 1.1] }), 'snap'], [FLY.t1, kStandFace({ hp: .1, lean: -.1, LH: [-.05, .3, 1.3], RH: [-.05, -.3, 1.3], LF: [-.05, -.05], RF: [.05, .08] })], [FLY.t1 + .1, kStandFace({ hz: .9, hp: .3, lean: .1, LH: [.1, .4, .7], RH: [.1, -.4, .7] }), 'snap']]);
  K.face = T < tFlick ? 'angry' : 'hit'; K.bandOn = true; MH.light(T); MH.nearWall.visible = false; seatedCrowd(T, [1, 2, 5]);
  // Grunt: the index curls under the thumb (load), a 2-frame snap at tFlick, the finger stays out through the hit-stop
  if (!gruntFit) { gruntFit = { dx: 0, dy: 0 }; let tgtL = loc(GR, chest);
    for (let it = 0; it < 4; it++) { use(GR, GRP.x + gruntFit.dx, GRP.y + gruntFit.dy, Math.PI / 2, [[0, tkAt(0, { hz: .74, lean: .62, hp: .4, wR: [tgtL.x, tgtL.y, tgtL.z, 1], cR: .9, ixR: 1, LH: [.25, .34, .7] })]]);
      tkPose(GR, 0); const tip = GR.root.localToWorld(GR.tipR.clone()), d = chest.clone().sub(tip); gruntFit.dx += d.x; gruntFit.dy += d.y; tgtL = loc(GR, chest); tgtL.z += d.z / GR.scale; gruntFit.tz = tgtL; } }
  const gf = gruntFit, at = gf.tz, gBase = { hz: .74, lean: .62, hp: .4, cR: .9, LH: [.25, .34, .7], wR: [at.x, at.y, at.z, 1] };
  use(GR, GRP.x + gf.dx, GRP.y + gf.dy, Math.PI / 2, [[0, tkAt(0, { ...gBase, lean: .5, wR: [at.x - .08, at.y, at.z + .02, 1], ixR: 0 })], [tFlick - .22, tkAt(0, { ...gBase, lean: .58, wR: [at.x - .06, at.y, at.z, 1], ixR: 0, cR: 1 })], [tFlick - .07, tkAt(0, { ...gBase, lean: .56, wR: [at.x - .1, at.y, at.z + .01, 1], ixR: 0, cR: 1 })], [tFlick, tkAt(0, { ...gBase, ixR: 1 }), 'snap'], [tFlick + .5, tkAt(0, { ...gBase, lean: .45, ixR: 1, hp: .3 }), 'out']]);
  GR.face = 'normal, level, dash'; GR.freezeAt = hs; K.freezeAt = T < FLY.t0 ? hs : undefined;
  // the flight: parabola from his hips to the landing spot, one full spin about the X axis, then a slide on his back with ease-out
  let slide = 0;
  if (T > FLY.t0) { const q = clamp((T - FLY.t0) / (FLY.t1 - FLY.t0), 0, 1), from = FLY.from, to = FLY.to;
    const hipZ = .95, P = from.clone().lerp(to, q); P.z = hipZ + FLY.top * 4 * q * (1 - q) - (hipZ - .2) * q;
    const spin = -(Math.PI * 2 + Math.PI / 2) * eo(q * 1.05);   // one spin and a quarter: he lands on his back
    if (T > FLY.t1) { slide = eo((T - FLY.t1) / .35) * .55; P.copy(to).add(V3(0, slide, .2)); }
    const R = new THREE.Quaternion().setFromAxisAngle(V3(1, 0, 0), T > FLY.t1 ? -Math.PI * .5 * (Math.PI * 2.5 / Math.PI / 2.5) : spin);
    K.root.quaternion.copy(R); K.root.position.copy(P.clone().sub(V3(0, 0, hipZ).applyQuaternion(R))); }
  // camera: from the +X side; static, then pans with the flight to the right
  const pan = ss((T - FLY.t0 + .05) / .45);
  lookF(V3(7.4, -1.6, 1.45).add(shake(T, decay(T - hs, .06, 9) * (T > tFlick ? 1 : 0))), V3(3.0, lerp(-2.6, -.4, pan), lerp(1.55, 1.0, pan)), 27);
  if (T > FLY.t1) { setGouge(gouges[0], -.0, -.0, 0); gouges[0].visible = true; gouges[0].position.set(3.0, FLY.to.y + slide / 2, .006); gouges[0].scale.set(.5, slide + .01, 1); PUFF.burst(T - FLY.t1, V3(3.0, FLY.to.y, 0), { count: 10, r0: .1, r1: .7, size: .1, life: .55, up: .05, flat: .85, seed: 61 }); }
  return { set: 'mess', speed: T > FLY.t0 && T < FLY.t1 ? .8 : 0, after: () => {
    const c = proj(chest);
    if (T >= tFlick && T < tFlick + .07) impactFrame(c[0], c[1], true, 11);
    hitSpark(c[0], c[1], T < tFlick + .1 ? .03 : T - tFlick - .07, 1.2, 11);
    if (T > FLY.t0 - .02) { const pts = []; for (let i = 0; i <= 24; i++) { const q = i / 24, P = FLY.from.clone().lerp(FLY.to, q); P.z = .95 + FLY.top * 4 * q * (1 - q) - .75 * q; pts.push(proj(P)); } dashedPath(pts, .85 * (1 - ss((T - 28.05) / .2)), clamp((T - FLY.t0) / (FLY.t1 - FLY.t0), .05, 1)); } } };
};
// ---------------------------------------------------------------- s012 (28.25-29.75) close: Grunt tips the whole tray into his mouth ("Was."), scratches a tally "1" on it, throws it away spinning
SH.c04_s012 = (T, u) => {
  const tTip = 28.3, tGone = 28.85, tScr = 29.05, tThrow = 29.5, gp = GRP.clone().add(V3(gruntFit ? gruntFit.dx : 0, gruntFit ? gruntFit.dy : 0, 0));
  MH.light(T); seatedCrowd(T);
  const hb = { hz: .82, lean: .15, hp: .05, LH: [.2, .34, .68], cL: .6 };
  use(GR, gp.x, gp.y, Math.PI / 2, [[0, tkAt(0, { ...hb, RH: [.32, -.05, 1.28], cR: .4, ixR: .7 })], [tTip, tkAt(0, { ...hb, RH: [.25, -.02, 1.32], cR: .4, ixR: .7, hp: -.4 })], [tGone, tkAt(0, { ...hb, RH: [.3, -.05, 1.15], cR: .4, ixR: .7, hp: -.1 })], [tScr, tkAt(0, { ...hb, RH: [.36, -.05, 1.05], cR: .4, ixR: .7, LH: [.36, .06, 1.08], cL: .9, ixL: 1, hp: .25 })], [tScr + .25, tkAt(0, { ...hb, RH: [.36, -.05, 1.05], cR: .4, LH: [.36, .04, 1.02], cL: .9, ixL: 1, hp: .25 })], [tThrow - .15, tkAt(0, { ...hb, RH: [.1, -.35, 1.2], cR: .4, hp: .1, twist: -.2 })], [tThrow, tkAt(0, { ...hb, RH: [.5, .1, 1.3], cR: .1, hp: .1, twist: .2 }), 'snap']]);
  GR.face = T < tGone ? 'normal, level, o' : 'normal, level, dash'; GR.live = { open: Math.max(mouthOpen('grunt', T), T > tTip && T < tGone ? .9 : 0), blink: 0 }; GR.chew = T > tGone ? Math.max(0, Math.sin((T - tGone) * 14)) : 0;
  GR.root.updateMatrixWorld(true);
  return { set: 'mess', speed: 0, post: () => {
    const hc = GR.W.hc, f = V3(0, 1, 0);
    lookF(hc.clone().add(V3(.75, 1.9, -.35)), hc.clone().add(V3(.15, .25, -.5)), 32);
    TRAY.visible = true; const hand = GR.W.wrR.clone(), q = ss((T - tTip) / (tGone - tTip));
    if (T < tThrow) { TRAY.position.copy(hand).add(V3(0, .14, .06)); TRAY.rotation.set(-1.1 * q, 0, 0); TRAY.paste.forEach(p => p.visible = q < .6); }
    else { const tt = T - tThrow; TRAY.position.copy(hand).add(V3(2.6 * tt, 1.2 * tt, .9 * tt)); TRAY.rotation.set(tt * 14, tt * 5, tt * 9); TRAY.paste.forEach(p => p.visible = false); }
    const tally = ss((T - tScr - .05) / .2);
    if (tally > 0 && T < tThrow) { MH._tl = MH._tl || (() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.03, .1), new THREE.MeshBasicMaterial({ color: '#f4f2ee' })); scene.add(m); return m; })(); MH._tl.visible = true; MH._tl.position.copy(TRAY.position).add(V3(.05, .02, .03)); MH._tl.scale.set(1, tally, 1); MH._tl.quaternion.copy(TRAY.quaternion); }
    else if (MH._tl) MH._tl.visible = false; },
    after: () => { if (T > tThrow) smear(30 * PX, 0, 6); } };
};
// ---------------------------------------------------------------- s013 (29.75-32.29) fight one: the punch, two arms catch the fist, two lift him, the throw into the wall; he bounces and slides down
SH.c04_s013 = (T, u) => {
  const kp = V3(-9.05, -3.2, 0), fp = V3(-7.85, -3.2, 0), tPunch = 30.35, tCatch = 30.42, tLift = 30.55, tThrow = 30.92, tWall = 31.2;
  const hs = hitClock(T, [tCatch, tWall], .07), ta = T < tWall ? hitClock(T, [tCatch], .07) : hs;
  const catchW = V3(-8.32, -3.2, 1.42), kc = loc(K, catchW);
  MH.light(T); MH.nearWall.visible = false; seatedCrowd(T);
  const guardK = { hz: .86, lean: .1, LH: [.25, .14, 1.15], RH: [.2, -.16, 1.05], cL: 1, cR: 1, LF: [.18, .13], RF: [-.18, -.13], idle: 0 };
  const flyP = q => kp.clone().add(V3(-1.55 * q, 0, .35 + .25 * Math.sin(Math.PI * q)));
  const kKeys = [[0, tkAt(0, guardK)], [tPunch - .32, tkAt(0, { ...guardK, twist: .35, RH: [-.05, -.2, 1.15], lean: .05 })], [tPunch, tkAt(.22, { ...guardK, LF: [.42, .13], twist: -.4, lean: .3, RH: [kc.x - .22, kc.y, kc.z - (.86 - .8), 1].slice(0, 3), cR: 1 }), 'snap'], [tLift, tkAt(.22, { ...guardK, LF: [.42, .13], twist: -.35, lean: .25, RH: [kc.x - .22, kc.y, kc.z - .06], cR: 1 })], [tThrow, tkAt(.22, { ...guardK, hz: .9, LF: [.3, .13], RF: [.1, -.13], twist: -.2, lean: .1, RH: [kc.x - .3, kc.y, kc.z], cR: 1 })], [tThrow + .08, tkAt(.22, { ...guardK, hz: .92, lean: -.3, LH: [.3, .35, 1.4], RH: [.3, -.35, 1.4], cL: .3, cR: .3, LF: [.4, .13], RF: [.45, -.13] }), 'snap'], [tWall, tkAt(.22, { ...guardK, hz: .92, lean: -.4, LH: [-.1, .4, 1.3], RH: [-.1, -.4, 1.3], cL: .2, cR: .2, LF: [.45, .13], RF: [.5, -.13] })], [tWall + .1, tkAt(.22, { ...guardK, hz: .9, lean: .2, hp: .5, LH: [.2, .3, .7], RH: [.2, -.3, .7], cL: .3, cR: .3 }), 'snap'], [31.95, tkAt(.22, { hz: .32, lean: .2, hp: .55, LF: [.55, .16], RF: [.5, -.2], LH: [.25, .3, .2], RH: [.25, -.3, .2], cL: .3, cR: .3, idle: 0 }), 'in']];
  use(K, kp.x, kp.y, 0, kKeys); K.face = T < tCatch ? 'angry' : T < tWall ? 'surprised' : 'hit'; K.bandOn = true; K.freezeAt = ta; K.motion = F0.motion = false;   // body slam on the exact frame (no chain delay), as c02
  // lift + flight + wall + slide down: root offsets on top of the keys
  if (T > tLift) { const lift = ss((T - tLift) / .3) * .32; K.root.position.z = T < tThrow ? lift : 0; }
  if (T > tThrow && T < tWall) { const q = (T - tThrow) / (tWall - tThrow), P = flyP(eo(q)); K.root.position.set(P.x, P.y, P.z); }
  if (T >= tWall) { const q = T - tWall, z = q < .07 ? .6 : Math.max(0, .6 - .6 * ss((q - .1) / .6)), bx = q < .07 ? 0 : .12 * Math.sin(Math.min(q - .07, .2) / .2 * Math.PI) * Math.exp(-q * 3); K.root.position.set(kp.x - 1.55 + bx, kp.y, z); }
  const fBase = { hz: .86, lean: .1, LH: [.35, .3, 1.0], RH: [.35, -.3, 1.0], L2H: [.25, .32, .55], R2H: [.25, -.32, .55], cL: .6, cR: .6, LF: [.15, .18], RF: [-.15, -.18], idle: 0 };
  const fc = loc(F0, catchW), kw = loc(F0, kp.clone().add(V3(.3, 0, .95 + .32)));
  use(F0, fp.x, fp.y, Math.PI, [[0, tkAt(0, fBase)], [tCatch - .06, tkAt(0, { ...fBase, wL: [fc.x, fc.y + .06, fc.z, 1], wR: [fc.x, fc.y - .06, fc.z, 1], cL: .3, cR: .3 })], [tCatch, tkAt(0, { ...fBase, lean: .2, wL: [fc.x, fc.y + .06, fc.z, 1], wR: [fc.x, fc.y - .06, fc.z, 1], cL: 1, cR: 1 }), 'snap'],
    [tLift, tkAt(0, { ...fBase, lean: .25, wL: [fc.x, fc.y + .06, fc.z, 1], wR: [fc.x, fc.y - .06, fc.z, 1], cL: 1, cR: 1, L2H: [kw.x, kw.y + .17, kw.z, 1].slice(0, 3), R2H: [kw.x, kw.y - .17, kw.z], cL2: 1, cR2: 1 })], [tThrow - .1, tkAt(0, { ...fBase, lean: -.1, twist: .4, wL: [fc.x + .1, fc.y + .06, fc.z + .2, 1], wR: [fc.x + .1, fc.y - .06, fc.z + .2, 1], L2H: [kw.x + .1, kw.y + .17, kw.z + .3], R2H: [kw.x + .1, kw.y - .17, kw.z + .3] })], [tThrow, tkAt(0, { ...fBase, lean: .45, twist: -.4, LH: [.7, .3, 1.2], RH: [.7, -.3, 1.2], L2H: [.6, .32, .9], R2H: [.6, -.32, .9], LF: [.45, .18] }), 'snap'], [32.3, tkAt(0, { ...fBase, lean: .2, LF: [.4, .18], RF: [-.1, -.18], LH: [.4, .3, 1.0], RH: [.3, -.3, 1.05] }), 'out']]);
  F0.face = T < tCatch ? 'normal, frown, grim' : 'happy, level, teeth'; F0.freezeAt = ta;
  MH.dentDecal.visible = T > tWall; MH.dentDecal.scale.setScalar(clamp((T - tWall) / .06, .2, 1));
  const cp = V3(-8.45, -6.75, 1.4), tgt = V3(-8.9, -3.2, 1.15);
  lookF(cp.add(shake(T, decay(T - tWall, .08, 9) + decay(T - tCatch, .015, 14))), tgt, 30);
  if (T > tWall) { PUFF.clump(T - tWall, V3(-10.85, -3.2, 1.3), { count: 8, r: .35, size: .14, life: .6, seed: 71 }); SPK.emit(T - tWall, V3(-10.85, -3.2, 1.3), { count: 26, speed: 3, dir: V3(1, 0, .3), cone: 1, life: .4, floor: .01, seed: 72 }); }
  if (T > tWall + .25) PUFF.burst(T - tWall - .6, V3(-10.6, -3.2, 0), { count: 7, r0: .1, r1: .5, size: .07, life: .45, up: .02, flat: .9, seed: 73 });
  return { set: 'mess', speed: T > tThrow && T < tWall ? .6 : 0, after: () => {
    const cc = proj(catchW), cw = proj(V3(-10.85, -3.2, 1.3));
    if (T > tCatch && T < tCatch + .25) hitSpark(cc[0], cc[1], T < tCatch + .07 ? .02 : T - tCatch - .05, .55, 13);
    if (T >= tWall && T < tWall + .07) impactFrame(cw[0], cw[1], true, 14);
    if (T > tWall && T < tWall + .3) hitSpark(cw[0], cw[1], T < tWall + .07 ? .03 : T - tWall - .05, 1.3, 15);
    if (T > tThrow && T < tWall + .1) { const pts = []; for (let i = 0; i <= 12; i++) pts.push(proj(flyP(i / 12).add(V3(0, 0, .6)))); strikeArc(pts.slice(0, Math.max(3, Math.round(13 * clamp((T - tThrow) / (tWall - tThrow), 0, 1)))), .7); }
    tkChalk(g, '0:02', w * .8, h * .2, 120 * PX, ss((T - 31.55) / .2), -.08, ss((T - 31.55) / .35)); } };
};
// ---------------------------------------------------------------- s014 (32.29-34.14) fight two: he steps up to the insect; one wing swats him; he spins off frame; whip-pan with him
SH.c04_s014 = (T, u) => {
  const kp = V3(-2.6, 0, 0), ip = V3(-.55, 0, 0), tSw0 = 33.0, tHit = 33.14, tOut = 33.75;
  const hs = hitClock(T, [tHit], .07);
  MH.light(T); MH.nearWall.visible = false; seatedCrowd(T, [3, 4, 6, 7]);
  const st = { hz: .88, lean: .1, LH: [.2, .14, 1.1], RH: [.18, -.16, 1.0], cL: 1, cR: 1, idle: 0 };
  use(K, kp.x, kp.y, 0, [[32.29, tkAt(0, { ...st, hz: .9 })], ...tkWalk(32.35, 0, 2, .45, .3, st).map(([t, p, e]) => [t, { ...p, LH: st.LH, RH: st.RH, cL: 1, cR: 1 }, e]), [tHit, tkAt(.9, { ...st, hp: -.1 })], [tHit + .05, tkAt(.9, { ...st, hp: .5, lean: -.3, twist: .9, LH: [-.1, .5, 1.3], RH: [.1, -.5, 1.4], cL: .2, cR: .2 }), 'snap']]);
  K.face = T < tHit ? 'angry' : 'hit'; K.bandOn = true; K.freezeAt = hs;
  if (T > tHit + .07) { const q = T - tHit - .07, d = eo(q / .6) * 3.2; K.root.position.set(kp.x - d * .85, kp.y - d * .5, .25 * Math.sin(Math.min(q / .5, 1) * Math.PI)); K.root.rotation.set(0, 0, q * 22); }
  use(I0, ip.x, ip.y, Math.PI, [[0, tkAt(0, { hz: .88, lean: .1, LH: [.15, .2, .8], RH: [.15, -.2, .8], idle: 1 })], [tSw0, tkAt(0, { hz: .86, lean: -.05, twist: -.5, LH: [.1, .25, .85], RH: [.1, -.2, .85] })], [tHit, tkAt(0, { hz: .84, lean: .2, twist: .6, LH: [.15, .25, .85], RH: [.15, -.2, .85] }), 'snap']]);
  I0.face = T > tHit ? 'happy, level, teeth' : 'normal, frown, grim'; I0.freezeAt = hs; I0.swatSide = 1;
  const sw = T < tSw0 ? 0 : T < tHit ? .15 * ss((T - tSw0) / (tHit - tSw0 - .07)) + .85 * ss((T - tHit + .07) / .07) : 1; I0.swat = T > tSw0 - .4 ? (T < tSw0 ? -.15 * ss((T - tSw0 + .4) / .4) : sw) : null;
  const whip = ss((T - tOut) / .3), cx = lerp(-1.6, -5.2, whip);
  lookF(V3(cx + .3, -3.7, 1.35).add(shake(T, decay(T - hs, .04, 10) * (T > tHit ? 1 : 0))), V3(cx, 0, 1.15), 30);
  return { set: 'mess', speed: whip * (1 - whip) * 3, post: () => {
    if (T > tSw0 - .05 && T < tHit + .25) { const m = I0.o.wings[0], tip = m.localToWorld(V3(.42, 0, 0)), pts = []; for (let i = 0; i < 10; i++) { const tt = Math.max(tSw0, Math.min(T, tHit) - (9 - i) * .012); pts.push(tip.clone()); } }
  }, after: () => {
    const c = proj(V3(kp.x + .9, 0, 1.55));
    if (T > tHit && T < tHit + .25) hitSpark(c[0], c[1], T < tHit + .07 ? .02 : T - tHit - .05, .9, 17);
    if (T > tSw0 && T < tHit + .3) { const pts = []; for (let i = 0; i <= 14; i++) { const a = lerp(2.3, .2, i / 14 * clamp((Math.min(T, tHit) - tSw0) / (tHit - tSw0), 0, 1)); pts.push(proj(ip.clone().add(V3(Math.cos(Math.PI - a) * -1.0 + .0, Math.sin(a) * 1.0 * 0 + Math.sin(Math.PI - a) * -.9, 1.45)))); } strikeArc(pts, .8 * (1 - ss((T - tHit) / .3))); }
    if (whip > 0 && whip < 1) smear(90 * PX * whip * (1 - whip) * 4, 0, 8);
    tkChalk(g, '0:01', w * .8, h * .2, 120 * PX, ss((T - 33.5) / .2) * (1 - whip), -.08, ss((T - 33.5) / .3)); } };
};
// ---------------------------------------------------------------- s015 (34.14-39.41) the first week: a darkeye only looks and he steps aside; then queue, work line, corridor: eyes on the floor, feet stomp past
SH.c04_s015 = (T, u) => {
  const sub = T < 35.6 ? 0 : T < 36.85 ? 1 : T < 38.1 ? 2 : 3;
  const headDown = { hz: .9, lean: .08, hp: .55, LH: [.05, .22, .72], RH: [.05, -.22, .72], idle: 1 };
  if (sub === 0) {   // corridor (day): the darkeye walks toward him, stares; he steps aside, eyes down; it passes
    CB.alarm(T, 12, { gain: 0, redGain: 0, lit: 1.05, fog: .02 });
    const kp = V3(11, 0, 0), tAside = 34.85;
    use(K, kp.x, kp.y, 0, [[0, tkAt(0, { hz: .9, hp: .05, LH: [.05, .22, .72], RH: [.05, -.22, .72], idle: 1 })], [tAside - .15, tkAt(0, { hz: .9, hp: .15 })], [tAside + .3, tkAtYaw(0, .0, { ...headDown, hx: -.02, hy: -.55, LF: [.0, -.45], RF: [.0, -.68] }, -.6), 'out'], [35.6, tkAtYaw(0, .0, { ...headDown, hy: -.55, LF: [.0, -.45], RF: [.0, -.68] }, -.6)]]);
    K.face = T < tAside ? 'surprised' : 'sad'; K.bandOn = true;
    const dx = q => 14.5 - 1.6 * q; use(DE, dx(0), .25, Math.PI, [[34.14, tkAt(0, { hz: .9, lean: .1, idle: 1 })], ...tkWalk(34.2, 0, 4, .48, .34, { hz: .9, lean: .12 })]);
    DE.live = { blink: T > 34.6 && T < 35.1 ? .7 : .1, gaze: [0, -.2] };
    lookF(V3(8.5, -2.0, 1.5), V3(12.2, 0, 1.45), 30);
    return { set: 'corr', speed: 0, after: () => tkChalk(g, '0:00', w * .2, h * .2, 110 * PX, ss((T - 35.0) / .2), .06, ss((T - 35.0) / .35)) };
  }
  // the floor montage: low camera, he stands with his eyes on the plates, feet of every shape stomp across the foreground
  const t0 = [0, 35.6, 36.85, 38.1][sub], set = ['corr', 'mess', 'rings', 'corr'][sub], q = T - t0;
  if (set === 'mess') { MH.light(T); MH.nearWall.visible = false; } else if (set === 'rings') IRG.light(T); else CB.alarm(T, 12, { gain: 0, redGain: 0, lit: 1.05 });
  const kp = sub === 1 ? V3(-4, -6.0, 0) : sub === 2 ? V3(-1.0, 2.6, 0) : V3(14, .3, 0), yaw = sub === 3 ? Math.PI : -Math.PI / 2;
  use(K, kp.x, kp.y, yaw, [[0, tkAt(0, { ...headDown, hp: .62 })], [t0 + .6, tkAt(0, { ...headDown, hp: .66, hyw: .05 })]]); K.face = 'sad'; K.bandOn = true;
  const f = fwdOf(yaw), lf = leftOf(yaw), walkers = [CROWD[sub * 3], CROWD[sub * 3 + 1], G[1]];
  walkers.forEach((a, i) => { const st = kp.clone().addScaledVector(f, .9 + i * .35).addScaledVector(lf, 2.4 + i * .6), wy = yaw - Math.PI / 2;
    use(a, st.x, st.y, wy, [[t0 - .3 - i * .25, tkAt(0, { hz: .88, lean: .1 })], ...tkWalk(t0 - .3 - i * .25, 0, 8, .55, .3, { hz: .88, lean: .12 })]); a.face = 'normal, level, dash'; if (a === G[1]) { a.visor = { lock: 0, aim: [0, 0], scan: .3, on: 1 }; a.batonVisible = true; } });
  const cp = kp.clone().addScaledVector(f, 2.6).addScaledVector(lf, -.35).add(V3(0, 0, .28));
  lookF(cp, kp.clone().add(V3(0, 0, 1.0)), 26);
  for (const [i, a] of walkers.entries()) for (let k = 0; k < 8; k++) { const tc = t0 - .3 - i * .25 + (k + 1) * .3; PUFF.burst(T - tc, kp.clone().addScaledVector(f, .9 + i * .35).addScaledVector(lf, 2.4 + i * .6 - (k + 1) * .55 * .5), { count: 4, r0: .04, r1: .25, size: .05, life: .35, up: .02, flat: .9, seed: 80 + i * 9 + k }); }
  return { set, speed: 0, after: () => { tally2D(g, w * .74, h * .72, [3, 5, 7][sub - 1], 70 * PX, ss(q / .2)); if (sub === 3 && T > 39.1) { g.save(); g.fillStyle = `rgba(120,124,132,${ss((T - 39.1) / .31)})`; g.fillRect(0, 0, w, h); g.restore(); } } };
};
