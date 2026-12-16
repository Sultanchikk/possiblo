// tartarus c04 block A (included by scenes/tartarus_c04.js): the intake ring, s001-s005.
// Marks: Kirito walks in from (2.0, -9.75) to the desk front (2.6, -7.55), yaw 1.30 (toward the desk and the balcony); the intake guard sits at
// (2.75, -5.7) facing -Y behind the desk; the Warden on the balcony at (0, 12.7, 9.6) facing -Y; the station guard G1 does the band and the tray.
const KYAW = 1.30, KSTART = V3(2.0, -9.75, 0), KWALK = 4, KSTEP = .56, KDT = .4, KT0 = -.25;
const KEND = KWALK * KSTEP;   // local x at the desk
const KIDLE = (x, e = {}) => tkAt(x, { hz: .9, lean: .06, hp: -.05, LH: [.05, .22, .7], RH: [.05, -.22, .7], cL: .5, cR: .5, idle: 1, ...e });
const kAtDesk = () => KSTART.clone().addScaledVector(fwdOf(KYAW), KEND);
// the intake guard: seated, typing with two fingers (wL/wR world targets on the keyboard), a snort, a look up never happens
const IGP = V3(2.75, -5.68, 0), KBD = V3(2.75, -6.22, 1.05);
function guardKeys(t0, t1, o = {}) {
  const base = sitP(.5, 1.05, { lean: .3, hp: .2, LF: [.36, .14], RF: [.36, -.14] }), out = [[0, base]];
  const kl = loc(IG, KBD.clone().add(V3(.09, 0, .03))), kr = loc(IG, KBD.clone().add(V3(-.09, 0, .03)));
  for (let t = t0, i = 0; t < t1; t += .1, i++) { const L = i % 2 === 0, up = .05 / 1.05;
    out.push([t, { ...base, wL: [kl.x, kl.y, kl.z + (L ? 0 : up), 1], wR: [kr.x, kr.y, kr.z + (L ? up : 0), 1], cL: .75, cR: .75, ixL: 1, ixR: 1 }, 'snap']); }
  return out;
}
function placeGuard(T, o = {}) {
  use(IG, IGP.x, IGP.y, -Math.PI / 2, guardKeys(0, 12, o)); stool.visible = true; stool.position.set(IGP.x, IGP.y + .05, 0);
  IG.o.helmet.position.copy(IR.helmetSpot); IG.o.helmet.rotation.set(0, 0, -.7); IG.o.helmet.visible = true;
  const s = AS.sentenceAt('guard', T); IG.live = { open: mouthOpen('guard', T), blink: blinkAt(T, 3) }; IG.face = o.face || 'normal, sad, dash'; IG.snort = o.snort || 0;
}
function placeKirito(T, keys) { use(K, KSTART.x, KSTART.y, KYAW, keys); K.face = KF.sample(T); }
const kWalkKeys = [[KT0 - .01, KIDLE(0, { hz: .88, lean: .16 })], ...heavyWalk(KT0, 0, KWALK, KSTEP, KDT), [KT0 + KWALK * KDT + .35, KIDLE(KEND)]];
// railing crowd: 3D low-LOD prisoners on floors 1-3, the far half of the ring (they face the centre, lean on the rail, look down)
const railSlots = IR.crowdSlots.filter(s => Math.sin(s[3] + Math.PI) > -.2 || Math.cos(s[3] + Math.PI) > .5).slice(0, CROWD.length);
function railCrowd(T, laugh = 0) {
  railSlots.forEach(([x, y, z, yaw], i) => { const a = CROWD[i]; if (!a) return;
    if (!laugh) { crowdLean(a, x, y, z, yaw); a.live = { open: 0, blink: blinkAt(T, i) }; return; }
    const ph = (i * .37) % 1, base = { hz: .88, lean: .36, hp: -.05, cL: 1, cR: 1, idle: 0 }, up = { ...base, LH: [.48, .24, 1.25], RH: [.48, -.24, 1.25] }, dn = { ...base, LH: [.5, .24, .98], RH: [.5, -.24, .98], hp: .1 };
    const ks = [[0, tkAt(0, dn)]]; for (let t = 3 + ph * .2; t < 5.8; t += .24) { ks.push([t, tkAt(0, up), 'out'], [t + .12, tkAt(0, dn), 'snap']); }   // bang the railing on the beat
    use(a, x, y, yaw, ks, z); a.face = 'happy, level, teeth'; a.live = { open: .5 + .4 * Math.sin(T * 18 + i), blink: 0 }; });
  IR.silWave(T, laugh);
}
// ---------------------------------------------------------------- s001 (0-1.5) extreme wide, crane rising; he walks in heavy; the guard types without looking up
SH.c04_s001 = (T, u) => {
  placeKirito(T, kWalkKeys); placeGuard(T); railCrowd(T);
  const e = eio(u / 1.5), cp = lv(V3(-3.4, -11.6, 1.2), V3(-4.6, -10.6, 7.4), e), tg2 = lv(V3(2.0, -8.0, 1.5), V3(2.4, -4.0, 6.4), e);
  lookF(cp, tg2, 22);
  IR.light(T); IR.counter(1); IR.screen([{ t: 'INMATE 417' }, { t: 'SPECIES: _' }], Math.floor(T * 3) % 2);
  // each heavy step: a dust puff from the sole
  for (let i = 0; i < KWALK; i++) { const tc = KT0 + (i + 1) * KDT, ft = KSTART.clone().addScaledVector(fwdOf(KYAW), .085 + (i + 1) * KSTEP).addScaledVector(leftOf(KYAW), i % 2 ? -.1 : .1);
    PUFF.burst(T - tc, ft, { count: 6, r0: .05, r1: .32, size: .06, life: .45, up: .02, flat: .9, seed: 10 + i }); }
  return { set: 'ring', speed: 0 };
};
// ---------------------------------------------------------------- s002 (1.5-3.0) close-up: snap zoom in; "Human." chin up, sweat; a tiny ghost human outline flashes beside him
SH.c04_s002 = (T, u) => {
  placeKirito(T, [[0, KIDLE(KEND, { hp: -.16 })], [2.0, KIDLE(KEND, { hp: -.2, hyw: -.04 })], [2.6, KIDLE(KEND, { hp: -.18, hyw: .03 })]]); placeGuard(T); railCrowd(T);
  IR.light(T); IR.screen([{ t: 'INMATE 417' }, { t: 'SPECIES: _' }], 1);
  const W0 = rig('K', T); K.root.updateMatrixWorld(true); const hc = K.root.localToWorld(W0.hc.clone()), f = fwdOf(KYAW), lf = leftOf(KYAW);
  const z = eo(u / .14), cp = hc.clone().addScaledVector(f, lerp(3.2, 1.25, z)).addScaledVector(lf, -.25).add(V3(0, 0, -.32));
  lookF(cp, hc.clone().add(V3(0, 0, -.12)), lerp(30, 42, z));
  const zoom = u < .14 ? (1 - u / .14) : 0;
  return { set: 'ring', speed: zoom * 1.4, after: () => {
    const p = proj(hc.clone().add(V3(0, 0, .17))), s2 = proj(hc.clone().add(V3(.02, 0, .12)).addScaledVector(lf, -.12));
    tkSweat(g, p[0] + 26 * PX, p[1] + 8 * PX, 13 * PX, ss((u - .2) / .2)); tkSweat(g, s2[0] - 40 * PX, s2[1] + 30 * PX, 9 * PX, ss((u - .5) / .2) * (1 - ss((u - 1.3) / .15)));
    const tw = wt('human', 1.4), ga = ss((T - tw) / .12) * (1 - ss((T - tw - .75) / .2));   // the ordinary human: tiny, against the twenty-floor ring
    ghostHuman(w * .14, h * .9, h * .2, ga * .9);
    if (zoom > 0) smear(0, 0); } };
};
// ---------------------------------------------------------------- s003 (3.0-5.72) wide over the guard's monitor; laughter, railing banging; the pebble hits his shoulder
const PEB0 = V3(4.4, -13.7, 10.7), tPeb0 = 3.55, tPebHit = 4.55;
SH.c04_s003 = (T, u) => {
  const tH = tPebHit;
  placeKirito(T, [[0, KIDLE(KEND, { hp: -.12 })], [tH - .02, KIDLE(KEND, { hp: -.12 })], [tH + .06, KIDLE(KEND, { hp: .1, hyw: -.25, roll: .04, twist: .15, RH: [.1, -.2, .74] }), 'snap'], [tH + .5, KIDLE(KEND, { hp: .0, hyw: -.1 }), 'out'], [5.4, KIDLE(KEND, { hp: -.3, hyw: .05 })]]);
  KF.add && 0;
  placeGuard(T, { face: T < 3.5 ? 'closed, level, dash' : T < 4.5 ? 'normal, level, smirk' : 'normal, sad, dash', snort: ss((T - 3.0) / .1) * (1 - ss((T - 3.4) / .2)) });
  railCrowd(T, 1);
  IR.light(T, { red: 30 * ss((T - 5.25) / .2) * (1 - ss((T - 5.68) / .05)) });
  const scr = T < 4.6 ? [{ t: 'INMATE 417' }, { t: 'SPECIES: HUMAN' }] : [{ t: 'INMATE 417' }, { t: 'SPECIES: HUMAN' }, { t: 'EST. SURVIVAL:', col: '#ffd0c0' }, { t: (T < 5.0 ? '7' : '7 DAYS'), col: '#ff6a50' }];
  IR.screen(scr, Math.floor(T * 3) % 2);
  // the pebble: tossed from the floor-3 rail, ballistic, ticks off his shoulder and bounces away
  const kp = kAtDesk(), sh = kp.clone().addScaledVector(leftOf(KYAW), -.16).add(V3(0, 0, 1.47));
  if (T >= tPeb0) { pebble.visible = true; const q = (T - tPeb0) / (tH - tPeb0);
    if (q < 1) { const vz = (sh.z - PEB0.z + 4.9 * (tH - tPeb0) ** 2) / (tH - tPeb0), tt = T - tPeb0; pebble.position.set(lerp(PEB0.x, sh.x, q), lerp(PEB0.y, sh.y, q), PEB0.z + vz * tt - 4.9 * tt * tt); }
    else { const tt = T - tH; pebble.position.copy(sh).add(V3(.6 * tt, -.5 * tt, 1.4 * tt - 4.9 * tt * tt)); if (pebble.position.z < .04) pebble.position.z = .04; }
    pebble.rotation.set(T * 9, T * 7, 0); }
  // camera: over the guard's shoulder past the monitor; at the end the red light sweeps and the camera tilts up the ring with it
  const tilt = ss((T - 5.2) / .52), cp = V3(1.85, -4.55, 2.2), tg2 = lv(V3(2.75, -8.0, 1.3), V3(1.6, -14, 9.5), tilt);
  lookF(cp.clone().add(shake(T, T > tH && T < tH + .2 ? .004 : 0)), tg2, 30 - 4 * tilt);
  return { set: 'ring', speed: tilt * .6, after: () => {
    if (T > tH && T < tH + .2) { const c = proj(sh); hitSpark(c[0], c[1], T - tH, .35, 5); }
    if (tilt > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(255,40,30,${.35 * Math.sin(Math.PI * tilt)})`; g.fillRect(0, h * (1 - tilt) - h * .3, w, h * .3); g.restore(); smear(0, 16 * PX * Math.sin(Math.PI * tilt), 6); } } };
};
// ---------------------------------------------------------------- s004 (5.72-10.52) low angle to the balcony (slow push); POV insert with target brackets; he turns away; push into the visor dot
const WDP = V3(0, 12.75, IR.PITCH * 3);
SH.c04_s004 = (T, u) => {
  const tPov0 = 7.05, tPov1 = 7.95, tTurn = 8.35;
  placeKirito(T, [[0, KIDLE(KEND, { hp: -.35 })], [7.0, KIDLE(KEND, { hp: -.38, hyw: .05 })], [9.6, KIDLE(KEND, { hp: -.3, hyw: -.04 })]]); placeGuard(T);
  railCrowd(T);
  const ws = tkAt(.25, { hz: .86, LH: [.25, .3, .9], RH: [.25, -.3, .9], LF: [.42, .18], RF: [.12, -.18], idle: 1, hp: .25 });
  use(WD, WDP.x, WDP.y, -Math.PI / 2, [[0, ws], [tTurn, ws], [tTurn + .45, { ...ws, hyw: .6, twist: .25, hp: .1, LF: [.36, .25], RF: [.2, -.12] }, 'out'], [tTurn + 1.0, { ...ws, hyw: .9, twist: .45, hp: 0, RF: [.36, -.02], LF: [.32, .3] }, 'out'], [10.6, { ...ws, hyw: 1.0, twist: .5, hp: -.05, RF: [.36, -.02], LF: [.32, .3] }]], WDP.z);
  WD.slit = .5 + 1.2 * AS.rms('warden', T) + (T < tTurn ? .3 : 0); WD.steam = T > tTurn && T < tTurn + 1.0 ? 1 : 0;
  IR.light(T, { bal: 5 + 4 * AS.rms('warden', T) });
  WD.root.updateMatrixWorld(true);
  if (T >= tPov0 && T < tPov1) {   // the visor's point of view: high angle down onto the tiny figure by the desk; the bracket locks and clears
    const kp = kAtDesk(); lookF(V3(.2, 11.2, 13.2), kp.clone().add(V3(0, 0, 1.0)), 60);
    return { set: 'ring', speed: 0, after: () => { const c = proj(kp.clone().add(V3(0, 0, .95))), q = (T - tPov0) / (tPov1 - tPov0), lock = eo(q / .35);
      g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(255,120,110,.55)'; g.fillRect(0, 0, w, h); g.restore();
      brackets(c[0], c[1], lerp(150, 42, lock) * PX, q < .8 ? 1 : (1 - q) / .2 * ((T * 20 | 0) % 2), '255,255,255', 3);
      g.save(); g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 2 * PX; for (let y = 0; y < h; y += 6 * PX) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } g.restore(); vignette(.6); } };
  }
  const push = ss((T - 5.72) / 4.8), late = ss((T - 10.15) / .37);
  const vis = WD.o.slit.getWorldPosition(V3());
  const cp = lv(V3(3.45, -9.15, 1.05), V3(1.9, -1.5, 3.4), push * .55).lerp(vis.clone().add(V3(0, -1.2, -.05)), late), tg2 = lv(V3(.4, 12.4, 10.9), vis, Math.max(late, push * .3));
  lookF(cp, tg2, lerp(34, 46, push) + 20 * late);
  return { set: 'ring', speed: late * .5, after: () => { if (T > tTurn && T < tTurn + .9) { const p = proj(WD.o.slit.getWorldPosition(V3()).add(V3(0, .5, -.6))); } } };
};
// ---------------------------------------------------------------- s005 (10.52-14.23) the laser burns the name off the plate -> "417"; the band clamps on; the tray is shoved; it drops
SH.c04_s005 = (T, u) => {
  const tBand = 12.14, tSnap = 12.72, tTray = 13.22, tShove = 13.48, tDrop = 13.96;
  IR.light(T, { laser: T < tBand ? 2.5 : 0 }); placeGuard(T); railCrowd(T);
  if (T < tBand) {   // macro on the plate, from above; the beam walks letter by letter, each letter goes up in smoke
    const q = (T - 10.52) / 1.55, bx = IR.plate(clamp(q, 0, 1)), lm = IR.laserBox; lm.updateMatrixWorld(true);
    const burn = lm.localToWorld(V3(bx * .36, 0, .014)), em = IR.emitter.getWorldPosition(V3());
    IR.beam.visible = q < 1; IR.beam.position.set(bx * .36, 0, .014); IR.beam.scale.set(1, 1, .126); IR.beam.lookAt && 0;
    const plateC = lm.localToWorld(V3(0, 0, .01));
    lookF(plateC.clone().add(V3(-.04, -.4, .17)), plateC.clone().add(V3(0, 0, .02)), 50);
    const n = 6; for (let i = 0; i < n; i++) { const ti = 10.52 + (i + .9) / n * .5 * 1.55, xi = lm.localToWorld(V3(((256 - n * 29 + i * 58 + 29) / 512 - .5) * .36, 0, .02));
      PUFF.clump(T - ti, xi, { count: 4, r: .02, size: .012, life: .55, seed: 40 + i }); SPK.emit(T - ti, xi, { count: 6, speed: .5, dir: V3(0, 0, 1), cone: .8, life: .25, floor: -1, seed: 60 + i }); }
    for (let i = 0; i < 3; i++) { const ti = 10.52 + (.5 + (i + .9) / 3 * .5) * 1.55; SPK.emit(T - ti, burn, { count: 5, speed: .4, dir: V3(0, 0, 1), cone: .7, life: .2, floor: -1, seed: 70 + i }); }
    return { set: 'ring', speed: 0, after: () => { if (q < 1) { const a = proj(em), b = proj(burn); g.save(); g.strokeStyle = 'rgba(255,90,60,.9)'; g.lineWidth = 3 * PX; g.shadowColor = '#ff3020'; g.shadowBlur = 14 * PX; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); g.restore(); hitSpark(b[0], b[1], .02 + (T * 7 % 1) * .05, .18, 9); } } };
  }
  IR.beam.visible = false; IR.plate(1);
  // Kirito offers the left wrist over the desk edge; G1 carries the band in both hands and snaps it on; the display lights "417" once
  const kp = kAtDesk(), f = fwdOf(KYAW), lf = leftOf(KYAW);
  const wrW = kp.clone().addScaledVector(f, .44).addScaledVector(lf, .08).add(V3(0, 0, 1.06)), wl = loc(K, wrW);
  const offer = KIDLE(KEND, { LH: [.44, .08, 1.06], cL: .35, prL: .2, hp: .18, hyw: .2 }), hold = KIDLE(KEND, { LH: [.3, .14, .95], RH: [.3, -.14, .95], cL: .8, cR: .8, puL: .8, puR: .8, hp: .1 });
  const tk = [[0, KIDLE(KEND)], [tBand - .3, offer], [tTray - .05, offer], [tShove + .02, hold, 'snap'], [tDrop - .02, { ...hold, hz: .89 }], [tDrop + .14, { ...hold, hz: .82, lean: .32, LH: [.38, .14, .55], RH: [.38, -.14, .55], hp: .35 }, 'snap']];
  placeKirito(T, tk); K.bandOn = T >= tSnap;
  if (T >= tSnap && T < tSnap + .9) K.display(T < tSnap + .1 ? '' : '417', 1.1 * (1 - ss((T - tSnap - .6) / .3)));
  const gp = wrW.clone().addScaledVector(f, .55).addScaledVector(lf, -.5); gp.z = 0;
  const gy = yawTo(gp, wrW), gW = (dz, side) => wrW.clone().addScaledVector(leftOf(gy), side * .07).add(V3(0, 0, dz));
  const gl0 = loc(G[0], gW(.02, 1)), gr0 = loc(G[0], gW(.02, -1));
  const gBase = tkAt(0, { hz: .88, lean: .25, hp: .25, cL: .7, cR: .7 });
  const gk = [[0, { ...gBase, wL: [gl0.x - .25, gl0.y, gl0.z - .1, 1], wR: [gr0.x - .25, gr0.y, gr0.z - .1, 1] }], [tSnap - .12, { ...gBase, wL: [gl0.x, gl0.y, gl0.z + .03, 1], wR: [gr0.x, gr0.y, gr0.z + .03, 1] }], [tSnap, { ...gBase, wL: [gl0.x, gl0.y, gl0.z - .015, 1], wR: [gr0.x, gr0.y, gr0.z - .015, 1] }, 'snap'], [tSnap + .4, { ...gBase, lean: .1, wL: [gl0.x - .3, gl0.y, gl0.z - .2, 1], wR: [gr0.x - .3, gr0.y, gr0.z - .2, 1] }, 'out']];
  // tray shove: the guard swings the tray from his hip into Kirito's hands, pushes it into his chest (contact), lets go
  const chestW = kp.clone().addScaledVector(f, .32).add(V3(0, 0, 1.0)), tl0 = loc(G[0], chestW.clone().addScaledVector(lf, .14)), tr0 = loc(G[0], chestW.clone().addScaledVector(lf, -.14));
  if (T >= tTray - .3) gk.push([tTray, { ...gBase, lean: .1, wL: [tl0.x - .45, tl0.y, tl0.z - .15, 1], wR: [tr0.x - .45, tr0.y, tr0.z - .15, 1] }], [tShove, { ...gBase, lean: .35, wL: [tl0.x, tl0.y, tl0.z, 1], wR: [tr0.x, tr0.y, tr0.z, 1] }, 'snap'], [tShove + .35, { ...gBase, lean: .1, wL: [tl0.x - .35, tl0.y, tl0.z - .3, .0], wR: [tr0.x - .35, tr0.y, tr0.z - .3, 0] }, 'out']);
  use(G[0], gp.x, gp.y, gy, gk); G[0].visor = { lock: 1, aim: [0, .2], scan: 0, on: 1 }; G[0].batonVisible = false;
  const inBand = T >= tBand && T < tTray;
  if (inBand) { const cw = wrW.clone();
    lookF(cw.clone().addScaledVector(lf, .6).addScaledVector(f, .22).add(V3(0, 0, .16)), cw.clone().add(V3(0, 0, -.02)), 44);
    return { set: 'ring', speed: 0, post: () => { if (T < tSnap) { const a2 = G[0].W.wrL.clone().lerp(G[0].W.wrR, .5); BAND.visible = true; BAND.position.copy(a2.lerp(wrW, ss((T - tSnap + .25) / .25))); BAND.quaternion.setFromUnitVectors(ZUP, G[0].W.wrL.clone().sub(G[0].W.wrR).normalize()); } },
      after: () => { if (T > tSnap && T < tSnap + .2) { const c = proj(wrW); hitSpark(c[0], c[1], T - tSnap, .3, 12); } if (T > tSnap - .05 && T < tSnap + .12) { const c = proj(wrW); ring2(c[0], c[1], 40 * PX * (1 + (T - tSnap) * 8), .7 * (1 - (T - tSnap + .05) / .17)); } } };
  }
  // the tray: in the guard's hands, then Kirito's; at tDrop the weight yanks it down out of frame; whip-pan down with it
  const drop = ss((T - tDrop) / .12), cw = chestW.clone(), side = lf.clone().multiplyScalar(.9).addScaledVector(f, -.45).normalize();
  const cp = cw.clone().addScaledVector(side, 2.1).add(V3(0, 0, .35 - 1.1 * drop)), tg2 = cw.clone().add(V3(0, 0, .2 - 1.0 * drop));
  lookF(cp.add(shake(T, decay(T - tShove, .015, 14))), tg2, 34);
  return { set: 'ring', speed: drop * (1 - drop) * 4, post: () => {
    const hands = T < tShove ? G[0].W.wrL.clone().lerp(G[0].W.wrR, .5) : K.W.wrL.clone().lerp(K.W.wrR, .5);
    TRAY.visible = true; TRAY.position.copy(hands).add(V3(0, 0, .04)); TRAY.rotation.set(0, 0, KYAW + Math.PI / 2 + (T > tDrop ? .3 * drop : 0)); TRAY.rotateX(T > tDrop ? .25 * drop : 0); },
    after: () => { if (T > tShove && T < tShove + .2) { const c = proj(chestW); hitSpark(c[0], c[1], T - tShove, .5, 14); } if (drop > 0 && drop < 1) smear(0, 60 * PX * drop, 8); } };
};
