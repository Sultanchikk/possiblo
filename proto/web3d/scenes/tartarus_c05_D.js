// tartarus c05 block D (included by scenes/tartarus_c05.js): the prisoners, Nox and Lyra, s031-s049.
// Marks: the work deck of the industrial rings (s031-s033, s035): railing at y -3, the panel wall at y 4. Dark corridor (s034): the corridor set, dark preset.
// Nox's junk corner (JC): Nox sits on a crate at NXP (.15, 1.55) facing NXY (toward -Y, a little +X); the drone rests on a crate top at DRN (.55, 1.0, .56);
// Kirito stands at KJ (1.75, -.05) facing Nox. The mess hall (MH): the middle aisle y 0 along X; Lyra walks +X; Kirito waits at (4.6, -.2).
const NXY = Math.atan2(2.2 - JC.seats.nox.y, .2 - JC.seats.nox.x), NXP = JC.seats.nox.clone().setZ(0).addScaledVector(fwdOf(NXY), .36),   /* root in front of his crate: seated hips sit back on it, standing he is clear of it */ DRN = V3(.45, 2.62, .9), KJ = V3(.55, .3, 0), KJY = Math.atan2(NXP.y - KJ.y, NXP.x - KJ.x);
const bot = (b, p, T) => { b.root.visible = true; b.pose(p, T); return b; };
const noxSit = (e = {}) => sitP(.45, .8, { hx: -.45, lean: .3, hp: .25, LF: [.32, .14], RF: [.34, -.12], LH: [.35, .16, .72], RH: [.36, -.14, .74], cL: .8, cR: .8, ...e });
function noxBase(T, o = {}) { NX.cubeGlow = .6 + .4 * Math.sin(T * 3); NX.tool = o.tool || { R: 'wrench', L: 'screwdriver' }; NX.wrenchAt = NX.tool.R === 'wrench' ? 'R' : NX.tool.L === 'wrench' ? 'L' : 'belt'; NX.gogFlare = o.flare ?? 0; NX.face = o.face || 'normal, level, dash';
  NX.live = { open: mouthOpen('nox', T), blink: blinkAt(T, 11), gaze: o.gaze || [0, -.4], ears: o.ears ?? 0, brow: o.brow ?? 0, goggles: o.gog ?? 0 }; }
function lyraBase(T, o = {}) { LY.cup = o.cup === undefined ? 'R' : o.cup; LY.wantBolt = o.bolt === undefined ? 'L' : o.bolt; LY.face = o.face || 'normal, level, smirk';
  LY.live = { open: mouthOpen('lyra', T), blink: blinkAt(T, 13), gaze: o.gaze || [0, 0], brow: o.brow ?? 0 }; }
// a bendable steel bar: a tube along a circular arc of fixed length (bend angle phi), rebuilt per frame; ends returned for the hands
const BENDM = cel417('#c8ccd2', '#4c525c', '#8e949d', .9); let bendMesh = null;
function bendBar(c, right, up, phi, len = 1.2) { const pts = [], n = 24, R = phi < 1e-3 ? 1e9 : len / phi;
  for (let i = 0; i <= n; i++) { const s = (i / n - .5) * len, a = s / R; const x = phi < 1e-3 ? s : R * Math.sin(a), y = phi < 1e-3 ? 0 : R * (1 - Math.cos(a)); pts.push(c.clone().addScaledVector(right, x).addScaledVector(up, y)); }
  if (bendMesh) { scene.remove(bendMesh); bendMesh.geometry.dispose(); } bendMesh = M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .024, 8), BENDM, .004); return [pts[0], pts[n]]; }
// ---------------------------------------------------------------- s031 (76.56-78.77) the rock prisoner bends a steel bar into a knot like licorice and tosses it; sparks off the bar
SH.c05_s031 = (T, u) => {
  IRG.light(T); IRG.screen([], 0);
  const rp = V3(-.6, 1.6, 0), ry = -Math.PI / 2 + .25, fw = fwdOf(ry), lf = leftOf(ry), tB0 = 77.05, tB1 = 77.95, tToss = 78.35;
  const phi = 1.85 * Math.PI * eio((T - tB0) / (tB1 - tB0)), c = rp.clone().addScaledVector(fw, .42 * R0.scale).add(V3(0, 0, 1.2 * R0.scale)).add(V3(0, 0, -.1 * ss((T - tB0) / .9)));
  const right = lf.clone().negate(), up = V3(0, 0, 1);
  let ends = null; if (T < tB1 + .05) ends = bendBar(c, right, up, phi, .95); else if (bendMesh) bendMesh.visible = false;
  R0.root.position.copy(rp); const eL = ends ? loc(R0, ends[1]) : null, eR = ends ? loc(R0, ends[0]) : null;
  const hold = (e = {}) => tkAt(0, { hz: .84, lean: .18, hp: .25, LF: [.14, .18], RF: [-.14, -.18], cL: 1, cR: 1, ...e });
  const ks = T < tB1 + .05 ? [[0, hold({ wL: [eL.x, eL.y, eL.z, 1], wR: [eR.x, eR.y, eR.z, 1] })]] : [[0, hold({ LH: [.4, .05, 1.2], RH: [.4, -.05, 1.15] })], [tToss - .2, hold({ twist: .4, RH: [.0, -.35, 1.3], LH: [.3, .2, 1.0], cR: 1 })], [tToss, hold({ twist: -.5, RH: [.55, .25, 1.35], LH: [.25, .25, .95], cR: .2 }), 'snap'], [tToss + .4, hold({ twist: -.2, RH: [.3, -.1, 1.0], cR: .4 }), 'out']];
  use(R0, rp.x, rp.y, ry, ks); R0.face = T < tB0 ? 'normal, level, dash' : T < tB1 ? 'rage, frown, grim' : 'normal, level, smirk'; R0.live = { blink: blinkAt(T, 3) }; R0.motion = T < tB1 + .05 ? false : undefined;
  crowdUse(CROWD[2], 2.4, 2.2, -2.2, [[0, haulP(T * 3)]]); crowdUse(CROWD[3], -3.2, .6, .4, [[0, haulP(T * 3 + 1)]]);
  if (T > tB0 && T < tB1) for (let k = 0; k < 3; k++) SPK.emit((T - tB0 + k * .12) % .36, c.clone().addScaledVector(up, .1), { count: 6, speed: 1.6, dir: V3(0, 0, 1), cone: 1.5, life: .35, floor: .01, seed: 61 + k });
  lookF(V3(rp.x + 1.4, rp.y - 3.1, 1.6), V3(rp.x + .25, rp.y, 1.45), 30);
  return { set: 'rings', post: () => { if (T >= tB1 + .05) { const q = T - tToss; KNOT.visible = true; if (q < 0) KNOT.position.copy(R0.W.wrR).add(V3(0, 0, .05)); else KNOT.position.copy(R0.W.wrR.clone().add(V3(-3.2 * q, -1.2 * q, 2.4 * q - 9.8 * q * q))); KNOT.rotation.set(T * 7, T * 5, 0); KNOT.scale.setScalar(1.6); } } };
};
// ---------------------------------------------------------------- s032 (78.77-80.93) close at floor level: the knot lands at another prisoner's feet; he stomps it flat. Chalk label "STEEL"
SH.c05_s032 = (T, u) => {
  IRG.light(T); IRG.screen([], 0);
  const kp = V3(2.0, .3, 0), tLand = 78.98, tStomp = 80.05, fp = V3(1.6, .1, 0);
  const lift = ss((T - 79.5) / .35) * (1 - ss((T - tStomp + .06) / .06));
  use(F0, fp.x - .1, fp.y + .25, -Math.PI / 2 - .4, [[0, tkAt(0, { hz: .88, lean: .15, hp: .45, LH: [.15, .25, .7], RH: [.15, -.25, .7], L2H: [.2, .22, .55], R2H: [.2, -.22, .55], idle: 1 })], [79.5, tkAt(0, { hz: .86, lean: .2, hp: .5, LF: [.1, .16], RF: [-.08, -.15], LFz: 0, LH: [.15, .3, .75], RH: [.15, -.3, .75], idle: 1 })],
    [tStomp - .1, tkAt(0, { hz: .9, lean: -.05, hp: .55, LF: [.3, .16], RF: [-.08, -.15], LFz: .38, LH: [.0, .35, .9], RH: [.05, -.35, .85] }), 'out'], [tStomp, tkAt(0, { hz: .8, lean: .25, hp: .6, LF: [.3, .16], RF: [-.08, -.15], LFz: .0, LH: [.2, .35, .7], RH: [.2, -.35, .65] }), 'snap'], [80.93, tkAt(0, { hz: .82, lean: .2, hp: .55, LF: [.3, .16], RF: [-.08, -.15], LH: [.2, .3, .7], RH: [.2, -.3, .7] }), 'out']]);
  F0.face = T < tStomp ? 'normal, level, smirk' : 'normal, raised, smile'; F0.live = { blink: blinkAt(T, 4) };
  // the knot: falls in from screen-left, lands (bounce), rolls to a stop under his foot; flattened after the stomp
  const kn = fp.clone().addScaledVector(fwdOf(-Math.PI / 2 - .4), .3 * F0.scale), q = T - tLand;
  KNOT.visible = true; KNOT.scale.set(1.6, 1.6, T > tStomp ? .45 : 1.6);
  if (q < 0) { const a = (T - 78.77) / (tLand - 78.77); KNOT.position.set(kn.x - 1.4 * (1 - a), kn.y - .4 * (1 - a), .15 + 1.6 * (1 - a * a)); } else KNOT.position.set(kn.x, kn.y, (T > tStomp ? .05 : .15) + .2 * Math.abs(Math.sin(q * 9)) * Math.exp(-q * 6));
  KNOT.rotation.set(q < 0 ? T * 7 : 1.2, q < 0 ? T * 5 : .3, 0);
  const sq = T - tStomp; if (sq > 0) { PUFF.burst(sq, kn, { count: 14, r0: .1, r1: .9, size: .08, life: .6, up: .03, flat: 1, seed: 65 }); SPK.emit(sq, kn.clone().add(V3(0, 0, .05)), { count: 16, speed: 1.8, dir: V3(0, 0, 1), cone: 1.5, life: .3, floor: .01, seed: 66 }); }
  lookF(V3(kn.x + .25, kn.y - 1.25, .32).add(shake(T, decay(sq, .05, 10))), V3(kn.x, kn.y, .32), 30);
  return { set: 'rings', after: () => { const c = proj(kn.clone().add(V3(0, 0, .35))); tkChalk(g, 'STEEL', c[0] - 90 * PX, c[1] - 30 * PX, 56 * PX, ss((T - 79.1) / .15), -.12, ss((T - 79.1) / .35)); if (sq > 0 && sq < .25) hitSpark(c[0], c[1] + 30 * PX, sq, .8, 67); } };
};
// ---------------------------------------------------------------- s033 (80.93-82.57) a four-armed prisoner juggles four crates in perfect rhythm; white arcs trace the crates
SH.c05_s033 = (T, u) => {
  IRG.light(T); IRG.screen([], 0);
  const fp = V3(.4, 1.4, 0), fy = -Math.PI / 2, s = F0.scale, P = .9, f = fwdOf(fy), l = leftOf(fy);
  const H = [[.35, .32, 1.15], [.35, -.32, 1.15], [.32, -.26, .78], [.32, .26, .78]];   // hand slots: upper L, upper R, lower R, lower L (rig units)
  const hw = i => { const h2 = H[i]; return fp.clone().addScaledVector(f, h2[0] * s).addScaledVector(l, h2[1] * s).add(V3(0, 0, (h2[2] + .1) * s)); };
  const crateAt = (k, t) => { const ph = ((t / P + k / 4) % 1 + 1) % 1, seg = Math.floor(ph * 4), q = ph * 4 - seg, a = hw(seg), b = hw((seg + 1) % 4); const p = a.clone().lerp(b, q); p.z += 1.1 * Math.sin(Math.PI * q) * (seg % 2 ? .4 : 1); return [p, q]; };
  const handBob = i => { const ph = ((T / P + (4 - i) / 4) % 1 + 1) % 1; return .05 * Math.cos(ph * Math.PI * 2); };
  use(F0, fp.x, fp.y, fy, [[0, tkAt(0, { hz: .86, lean: .05, hp: .05, LF: [.15, .22], RF: [-.12, -.22], LH: [H[0][0], H[0][1], H[0][2] + handBob(0)], RH: [H[1][0], H[1][1], H[1][2] + handBob(1)], R2H: [H[2][0], H[2][1], H[2][2] + handBob(2)], L2H: [H[3][0], H[3][1], H[3][2] + handBob(3)], cL: .4, cR: .4, idle: 1 })]]);
  F0.face = 'happy, level, smile'; F0.live = { blink: blinkAt(T, 6), gaze: [0, .6] };
  CRATES4.forEach((c, k) => { const [p, q] = crateAt(k, T); c.visible = true; c.position.copy(p).add(V3(0, 0, -.21)); c.rotation.set(q * 2.2, q * 1.4, k); c.scale.setScalar(.55); });
  crowdUse(CROWD[3], -2.6, 1.0, -.3, [[0, tkAt(0, { hz: .9, lean: .05, hp: -.25, idle: 1 })]], 0, 'wide, raised, o');
  lookF(V3(fp.x + .9, fp.y - 4.0, 1.3), V3(fp.x, fp.y, 1.7), 28);
  return { set: 'rings', after: () => { g.save(); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 2.5 * PX; g.shadowColor = '#fff'; g.shadowBlur = 8 * PX; g.setLineDash([10 * PX, 7 * PX]);
      for (let k = 0; k < 4; k++) { g.beginPath(); for (let i = 0; i <= 10; i++) { const [p] = crateAt(k, T - .3 + i * .03), c = proj(p); i ? g.lineTo(c[0], c[1]) : g.moveTo(c[0], c[1]); } g.stroke(); } g.restore(); } };
};
// ---------------------------------------------------------------- s034 (82.57-84.79) near darkness: a darkeye prisoner walks a pitch-dark corridor, stepping over every obstacle; only the eyes catch a glint
SH.c05_s034 = (T, u) => {
  CB.night(T, { kael: 0, cell: 0, fog: .06 }); CB.tallyFresh(null); DARKL.intensity = 2.2;
  const y0 = -.3, x0 = -11.0, step = .62, dt = .36;
  const obs = [-10.0, -8.75, -7.5];   // obstacles across the floor (pipes, a crate, a chain heap)
  const walk = tkWalk(82.57, 0, 6, step, dt, { hz: .9, lean: .05 }).map(([t, p, e], i) => { const fx = x0 + (i + 1) * step; const over = obs.some(o => Math.abs(o - fx) < .45); return [t, { ...p, stepH: over ? .38 : .09 }, e]; });
  use(DE, x0, y0, 0, walk); DE.face = 'normal, level, dash'; DE.live = { blink: 0, gaze: [.3, 0] };
  CRATES4.forEach((c, k) => { c.visible = k < 2; c.scale.setScalar(k ? .45 : .7); c.position.set(obs[k * 2] ?? 0, y0 + (k ? .1 : -.05), 0); c.rotation.set(0, 0, .3 + k); });
  const cx = x0 + clamp((T - 82.57) / dt, 0, 6) * step * .85; DARKL.position.set(cx + 1.0, y0 - 1.2, 2.4);
  lookF(V3(cx + 3.0, y0 - 2.5, 1.35), V3(cx + .7, y0, 1.15), 26);
  return { set: 'corr', post: () => setChain([V3(obs[1] - .3, y0 - .3, .05), V3(obs[1], y0 + .1, .12), V3(obs[1] + .25, y0 - .2, .06), V3(obs[1] + .5, y0 + .2, .05)], 22),
    after: () => { g.save(); g.fillStyle = 'rgba(2,3,6,.55)'; g.fillRect(0, 0, w, h); g.restore();
      const hc = DE.W.hc, fwd = faceDir(DE); for (const sd of [-1, 1]) { const e = proj(hc.clone().add(V3(.09 * DE.scale, 0, 0)).addScaledVector(fwd, .1 * DE.scale).addScaledVector(leftOf(0), sd * .065 * DE.scale).add(V3(0, 0, .03))); g.save(); const gr = g.createRadialGradient(e[0], e[1], 0, e[0], e[1], 9 * PX); gr.addColorStop(0, 'rgba(235,245,255,.95)'); gr.addColorStop(1, 'rgba(160,190,255,0)'); g.fillStyle = gr; g.fillRect(e[0] - 10 * PX, e[1] - 10 * PX, 20 * PX, 20 * PX); g.restore(); } } };
};
// ---------------------------------------------------------------- s035 (84.79-87.43) he stands alone among the giants, the smallest figure in frame; a white ghost of three figures fades in around him, then disappears; he turns toward the junk corner
SH.c05_s035 = (T, u) => {
  IRG.light(T); IRG.screen([], 0);
  const kp = V3(.2, .6, 0), tTurn = 86.05;
  use(K, kp.x, kp.y, -Math.PI / 2, [[0, P_STAND({ hp: .05 })], [tTurn, P_STAND({ hp: .05 })], [tTurn + .25, P_STAND({ hyw: -1.0, twist: -.2, hp: 0 }), 'out']]); K.face = T < tTurn ? 'serious' : 'determined';
  const big = [[R0, -1.9, 1.8, -.3, 'w'], [F0, 2.3, 1.2, Math.PI + .2, 'h'], [I0, -3.0, -.4, .2, 'h'], [CROWD[0], 3.6, 2.6, Math.PI, 'w'], [CROWD[2], -.9, 2.9, -.2, 'h'], [CROWD[4], 1.4, 3.1, Math.PI - .4, 'h']];
  big.forEach(([a, x, y, yaw, kind], i) => { if (kind === 'w') use(a, x, y, yaw, tkWalk(84.79 + i * .2, 0, 6, .5, .45, { hz: .88 })); else use(a, x, y, yaw, [[0, haulP(T * 2.6 + i)]]); a.root.scale.setScalar(a.scale * 1.4); a.face = 'closed, frown, grim'; a.live = { blink: blinkAt(T, i) }; });
  const gh = T > 85.25 && T < 86.45 && (T < 85.45 || T > 86.25 ? Math.floor(T * 15) % 2 === 0 : true);
  use(KA, kp.x - 1.15, kp.y + .25, -Math.PI / 2 + .3, [[0, kaelCross({ hp: .2 })]]); use(NX, kp.x + .85, kp.y - .1, -Math.PI / 2 - .3, [[0, tkAt(0, { hz: .9, idle: 1, LH: [.1, .26, .7], RH: [.1, -.26, .7] })]]); use(LY, kp.x + .55, kp.y + .7, -Math.PI / 2 - .5, [[0, tkAt(0, { hz: .9, idle: 1, RH: [.25, -.2, 1.0], cR: .8 })]]);
  for (const a of [KA, NX, LY]) a.root.visible = gh; noxBase(T); lyraBase(T);
  lookF(V3(kp.x + .6, kp.y - 6.2, 2.4), V3(kp.x + .2, kp.y + .8, 1.4), 26);
  return { set: 'rings', ghosts: gh ? [KA, NX, LY] : [] };
};
// ---------------------------------------------------------------- s036 (87.43-92.47) Nox in his junk corner, three tools at once, repairing the drone; it beeps, then lasers his foot: "Ow!" He hops shaking the foot; "No. Bad drone. We talked about this."
SH.c05_s036 = (T, u) => {
  JC.light(T); JC.sketch(false); JC.ceilHole(false);
  const tZap = 87.44, tSit = 90.0;
  const hop = T > tZap && T < tSit ? Math.abs(Math.sin((T - tZap) * 9)) * .12 * (1 - ss((T - 89.2) / .5)) : 0;
  const sitK = noxSit({ LH: [.38, .16, .74], RH: [.4, -.12, .76] });
  const hopP = (e = {}) => tkAtYaw(.15, .5, { hz: .92, lean: .25, hp: .3, LF: [.12, .15], RF: [-.05, -.12], RFz: .35, LH: [.22, .02, .72], RH: [.22, -.1, .74], cL: 1, cR: 1, ...e });
  use(NX, NXP.x, NXP.y, NXY, [[0, sitK], [tZap, sitK], [tZap + .12, hopP(), 'snap'], [88.45, hopP({ RFz: .3 })], [88.55, tkAtYaw(.15, 0, { hz: .92, lean: .1, hp: .1, LF: [.12, .15], RF: [-.05, -.12], LH: [.3, .2, .8], RH: [.55, -.05, .95], cR: .9 }), 'out'],
    [89.6, tkAtYaw(.15, 0, { hz: .92, lean: .15, hp: .15, LF: [.12, .15], RF: [-.05, -.12], LH: [.3, .2, .8], RH: [.6, -.02, 1.02], cR: .9 }), 'out'], [89.85, tkAtYaw(.15, 0, { hz: .92, lean: .15, hp: .15, LF: [.12, .15], RF: [-.05, -.12], LH: [.3, .2, .8], RH: [.6, .06, .98], cR: .9 })], [90.1, tkAtYaw(.15, 0, { hz: .92, lean: .15, LF: [.12, .15], RF: [-.05, -.12], LH: [.3, .2, .8], RH: [.6, -.08, 1.0], cR: .9 })],
    [90.7, sitK, 'in'], [91.5, noxSit({ RH: [.5, -.02, .82], cR: .9 })], [91.62, noxSit({ RH: [.5, -.02, .76], cR: .9 }), 'snap'], [91.75, noxSit({ RH: [.5, -.02, .82], cR: .9 })], [91.87, noxSit({ RH: [.5, -.02, .76], cR: .9 }), 'snap']]);
  NX.root.position.z = hop;
  noxBase(T, { face: T < tZap ? 'normal, level, dash' : T < 88.4 ? 'wide, raised, o' : 'normal, frown, grim', ears: T > tZap && T < 88.5 ? -.3 : 0, gaze: T > 88.4 ? [.4, -.2] : [0, -.5] });
  const dz = T > tZap - .4 && T < tZap ? .04 * Math.sin(T * 40) : 0;
  ND.root.visible = true; ND.set(DRN.clone().add(V3(0, 0, dz + .02 * Math.sin(T * 2))), Math.PI * .8 + (T > 88.5 ? -.3 : 0), T); ND.screen(T < tZap ? 'happy' : null); ND.beep(T < tZap ? (Math.sin(T * 20) > 0 ? 1 : 0) : 0);
  lookF(V3(-.35 + .2 * ss(u / 5), 1.5 + .1 * ss(u / 5), 1.15), V3(1.3, 2.3, .8), 30);
  return { set: 'junk', post: () => { const foot = NX.W.anR; ND.laser(T > tZap - .06 && T < tZap + .1, foot.clone().add(V3(.03, 0, .02))); if (T > tZap) PUFF.clump((T - tZap) % 1.5, foot.clone().add(V3(0, 0, .05)), { count: 3, r: .05, size: .03, life: 1.5, seed: 69 }); },
    after: () => { if (T > tZap && T < tZap + .2) { const c = proj(NX.W.anR); hitSpark(c[0], c[1], T - tZap, .35, 70); } } };
};
// ---------------------------------------------------------------- s037 (92.47-93.97) close on Nox's goggles: he flips them down; the lenses reflect the drone and flare white. "This is Nox."
SH.c05_s037 = (T, u) => {
  JC.light(T); JC.sketch(false); JC.ceilHole(false);
  const tG = 92.72, gog = ss((T - tG) / .12);
  use(NX, NXP.x, NXP.y, NXY, [[0, noxSit({ LH: [.3, .14, 1.25], cL: .6 })], [tG - .1, noxSit({ LH: [.32, .1, 1.42], cL: .5 })], [tG + .1, noxSit({ LH: [.3, .08, 1.3], cL: .5 }), 'snap'], [tG + .45, noxSit(), 'out']]);
  noxBase(T, { gog, flare: ss((T - 93.05) / .08) * (1 - ss((T - 93.3) / .25)), face: 'normal, level, smirk', gaze: [.2, -.3] });
  ND.root.visible = true; ND.set(DRN.clone().add(V3(0, 0, .02 * Math.sin(T * 2))), Math.PI * .8, T); ND.screen('happy');
  return { set: 'junk', after: () => { const fl = NX.gogFlare; if (fl > 0) { const c = proj(NX.W.hc.clone().addScaledVector(faceDir(NX), .2 * NX.scale).add(V3(0, 0, .04))); for (const dx of [-1, 1]) { const gr = g.createRadialGradient(c[0] + dx * 55 * PX, c[1], 0, c[0] + dx * 55 * PX, c[1], 70 * PX); gr.addColorStop(0, `rgba(255,255,255,${fl})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(c[0] + dx * 55 * PX - 70 * PX, c[1] - 70 * PX, 140 * PX, 140 * PX); } } }, post: () => { const hc = NX.W.hc, f = faceDir(NX), push = ss(u / 1.5); lookF(hc.clone().addScaledVector(f, lerp(.9, .7, push)).addScaledVector(leftOf(NXY), .5).add(V3(0, 0, .12)), hc.clone().add(V3(0, 0, .04)), 40); } };
};
// ---------------------------------------------------------------- s038 (93.97-97.11) a white outline blueprint of a huge warship draws itself; the empire's flag behind it burns to ash; Nox's tiny signature
function warshipBlueprint(T, t0) {
  const q = clamp((T - t0) / 1.9, 0, 1), cx = w * .5, cy = h * .56, S = w * .38;
  g.save(); g.fillStyle = '#071021'; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(120,170,255,.16)'; g.lineWidth = 1 * PX; for (let x = 0; x < w; x += 32 * PX) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 32 * PX) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  // the flag behind (an invented banner: a split sun over three bars), burning away from the bottom up after 95.3
  const burn = ss((T - 95.2) / 1.4), fx = w * .5, fy = h * .3, fw = w * .44, fh = h * .34;
  if (burn < 1) { g.save(); g.beginPath(); const edge = fy + fh / 2 - burn * fh * 1.2; g.moveTo(fx - fw / 2, fy - fh / 2); g.lineTo(fx + fw / 2, fy - fh / 2); for (let i = 20; i >= 0; i--) { const x = fx - fw / 2 + i / 20 * fw; g.lineTo(x, edge + Math.sin(i * 2.3 + T * 9) * 9 * PX); } g.closePath(); g.clip();
    g.fillStyle = 'rgba(110,40,40,.55)'; g.fillRect(fx - fw / 2, fy - fh / 2, fw, fh); g.strokeStyle = 'rgba(255,220,200,.6)'; g.lineWidth = 3 * PX; g.beginPath(); g.arc(fx, fy - fh * .05, fh * .22, Math.PI, 0); g.stroke(); for (let i = 0; i < 3; i++) g.strokeRect(fx - fw * .3, fy + fh * (.12 + i * .11), fw * .6, fh * .05); g.restore();
    if (burn > 0) { const edge = fy + fh / 2 - burn * fh * 1.2; for (let i = 0; i < 40; i++) { const r = tkHash01(i * 3.1), x = fx - fw / 2 + r * fw, a = ((T * .8 + r) % 1); g.fillStyle = `rgba(255,${150 + 80 * r | 0},90,${1 - a})`; g.fillRect(x + Math.sin(T * 3 + i) * 6 * PX, edge - a * 120 * PX, 3 * PX, 3 * PX); } g.strokeStyle = 'rgba(255,170,90,.9)'; g.lineWidth = 3 * PX; g.beginPath(); for (let i = 0; i <= 20; i++) { const x = fx - fw / 2 + i / 20 * fw, y = edge + Math.sin(i * 2.3 + T * 9) * 9 * PX; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } }
  // the warship: hull, decks, towers, engine bells, gun turrets; drawn on stroke by stroke (progress q)
  const L = [[[-1, .02], [-.86, -.08], [.6, -.1], [.95, -.02], [1, .03], [.62, .1], [-.86, .1], [-1, .02]], [[-.6, -.1], [-.45, -.22], [.05, -.22], [.18, -.1]], [[-.38, -.22], [-.32, -.34], [-.14, -.34], [-.08, -.22]], [[-.26, -.34], [-.24, -.44], [-.2, -.44], [-.18, -.34]],
    [[-1, -.04], [-1.12, -.07], [-1.12, .09], [-1, .07]], [[-1, .1], [-1.1, .16], [-1.1, .2], [-.96, .14]], [[.2, -.1], [.25, -.16], [.4, -.16], [.45, -.1]], [[.3, -.16], [.52, -.2]], [[-.7, .1], [-.7, .16], [.4, .16], [.5, .1]], [[-.8, 0], [.85, 0]]];
  let total = 0; for (const p of L) total += p.length - 1; let drawn = q * total; g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 2.6 * PX; g.shadowColor = '#cfe0ff'; g.shadowBlur = 10 * PX; g.lineJoin = 'round';
  for (const pl of L) { if (drawn <= 0) break; g.beginPath(); g.moveTo(cx + pl[0][0] * S, cy + pl[0][1] * S); for (let i = 1; i < pl.length && drawn > 0; i++) { const f = Math.min(1, drawn); const a = pl[i - 1], b = pl[i]; g.lineTo(cx + (a[0] + (b[0] - a[0]) * f) * S, cy + (a[1] + (b[1] - a[1]) * f) * S); drawn -= 1; } g.stroke(); }
  g.shadowBlur = 0; g.fillStyle = `rgba(255,255,255,${.8 * ss((T - t0 - 1.6) / .3)})`; g.font = `italic 600 ${Math.round(20 * PX)}px "DejaVu Sans", sans-serif`; g.fillText('Nox', w * .82, h * .9); g.strokeStyle = g.fillStyle; g.lineWidth = 1.5 * PX; g.beginPath(); g.moveTo(w * .815, h * .91); g.lineTo(w * .88, h * .905); g.stroke();
  g.restore(); }
SH.c05_s038 = (T, u) => { lookF(V3(0, -10, 2), V3(0, 0, 2), 30); return { set: 'void', after: () => warshipBlueprint(T, 94.0) }; };
// ---------------------------------------------------------------- s039 (97.11-101.74) quick cuts of Nox's repairs: a toaster fires toast through the ceiling; a repaired vacuum with fists chases a guard
SH.c05_s039 = (T, u) => {
  JC.light(T); JC.sketch(false);
  if (T < 99.05) {
    const tFire = 97.75, tp = V3(-1.35, 3.62, .935); JC.ceilHole(T > tFire + .14);
    bot(TOAST, { x: tp.x, y: tp.y, z: tp.z, yaw: -Math.PI / 2, lever: T < 97.3 ? 0 : T < tFire ? ss((T - 97.3) / .15) : 0, toastZ: 0, glow: T > 97.3 && T < tFire ? 1 : 0 }, T);
    const q = T - tFire; TOASTS.forEach((t2, i) => { t2.visible = true; t2.position.set(tp.x + (i - .5) * .05, tp.y, q < 0 ? tp.z + .12 : tp.z + .12 + 18 * q); t2.rotation.set(0, 0, q > 0 ? q * 6 * (i ? 1 : -1) : 0); });
    if (q > .12) { PUFF.clump(q - .12, V3(tp.x, tp.y, 3.3), { count: 8, r: .3, size: .14, life: .9, seed: 71 }); SPK.emit(q - .12, V3(tp.x, tp.y, 3.3), { count: 14, speed: 2, dir: V3(0, 0, -1), cone: 1.2, life: .6, floor: .93, seed: 72 }); }
    use(NX, tp.x + .7, tp.y - .5, 2.52, [[0, tkAt(0, { hz: .92, lean: .1, hp: .2, LH: [.2, .25, .9], RH: [.35, -.1, 1.0], cR: .9, idle: 1 })], [tFire, tkAt(0, { hz: .9, lean: -.1, hp: -.6, LH: [.0, .35, 1.3], RH: [.1, -.35, 1.3], cR: .9 }), 'snap'], [98.6, tkAt(0, { hz: .9, lean: -.05, hp: -.7, LH: [.0, .35, 1.25], RH: [.1, -.35, 1.25], cR: .9 }), 'out']]);
    noxBase(T, { face: T < tFire ? 'normal, level, smirk' : 'wide, raised, o', ears: T > tFire ? -.3 : 0, gaze: T > tFire ? [0, .8] : [.4, -.2], tool: { R: 'screwdriver', L: 'none' } });
    const cam = T < tFire + .1 ? V3(tp.x + .3, tp.y - 2.4, 1.35) : V3(tp.x + .1, tp.y - 2.4, 1.0);
    lookF(T < tFire + .1 ? V3(tp.x + .65, tp.y - 2.6, 1.35) : cam, T < tFire + .1 ? V3(tp.x + .3, tp.y - .4, 1.0) : V3(tp.x, tp.y, 2.4), T < tFire + .1 ? 30 : 26);
    return { set: 'junk', after: () => { if (q > 0 && q < .3) { const a = proj(V3(tp.x, tp.y, tp.z + .12 + 18 * q)); g.save(); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 3 * PX; for (let i = 0; i < 7; i++) { const dx = (i - 3) * 9 * PX; g.beginPath(); g.moveTo(a[0] + dx, a[1] + 30 * PX); g.lineTo(a[0] + dx, a[1] + (90 + 40 * tkHash01(i)) * PX); g.stroke(); } g.restore(); } } };
  }
  JC.ceilHole(true); JC.vacuum.visible = false;
  // the vacuum chases a guard across the workshop floor (right to left, screen-left), fists punching the air
  const t0 = 99.05, gx = 2.8 - (T - t0) * 2.3, vx = gx + 1.6 + .25 * Math.sin(T * 3);
  use(G[0], gx, -.9, Math.PI, tkRun(t0 - .2, 0, 14, .9, .2, { hz: .82, lean: .45 })); G[0].root.position.x = 2.8 + .45; G[0].visor = { lock: 0, aim: [.6, .2], on: Math.sin(T * 30) > 0 ? 1 : .6, tint: '#ff6a6a' }; G[0].batonVisible = false;
  bot(VAC, { x: vx, y: -.85, yaw: Math.PI, armL: .5 + .5 * Math.sin(T * 14), armR: .5 + .5 * Math.sin(T * 14 + Math.PI), tilt: .05 * Math.sin(T * 9), sw: 1, smoke: .3 }, T);
  const cx = gx + .9;
  lookF(V3(cx + .4, -4.4, 1.3), V3(cx, -.8, 1.0), 26);
  return { set: 'junk', speed: .3 };
};
// ---------------------------------------------------------------- s040 (101.74-108.66) Nox and the hero: Nox keeps working without looking up, then points the screwdriver at him; tosses a scrap of metal; a chalk robot with fists on the bench
SH.c05_s040 = (T, u) => {
  JC.light(T); JC.sketch(true); JC.ceilHole(true);
  const tPt = 104.05, tPtEnd = 106.6, work = .03 * Math.sin(T * 9);
  const wrk = (e = {}) => noxSit({ LH: [.4, .1, .76 + work], RH: [.42, -.14, .78 - work], ...e });
  const toss = t => { const ph = ((t - 106.9) % .55 + .55) % .55, up = Math.sin(Math.PI * ph / .55); return { LH: [.35, .25, .85 + .25 * up], cL: up > .9 ? .3 : .8 }; };
  use(NX, NXP.x, NXP.y, NXY, [[0, wrk()], [tPt - .15, wrk({ RH: [.4, -.2, .9] })], [tPt + .05, noxSit({ LH: [.4, .1, .76], RH: [.62, -.22, 1.02], cR: .9, twist: -.35, hyw: 0 }), 'snap'], [tPtEnd, noxSit({ LH: [.4, .1, .76], RH: [.6, -.22, 1.0], cR: .9, twist: -.35 })], [tPtEnd + .3, wrk(), 'out'], [106.9, noxSit({ RH: [.42, -.14, .78], ...toss(T) })]]);
  noxBase(T, { face: T > tPt && T < tPtEnd ? 'normal, raised, dash' : 'normal, level, dash', gaze: [T > tPt && T < tPtEnd ? .6 : 0, -.5], tool: { R: 'screwdriver', L: T > 106.9 ? 'scrap' : 'wrench' } });
  ND.root.visible = true; ND.set(DRN.clone().add(V3(0, 0, .02 * Math.sin(T * 2))), Math.PI * .8, T); ND.screen(null); ND.beep(Math.sin(T * 3) > .9 ? 1 : 0);
  use(K, KJ.x, KJ.y, KJY, [[0, P_STAND({ hp: .15 })], [102.6, P_STAND({ hp: .2, hyw: .1, LH: [.15, .2, .95], RH: [.15, -.2, .92], cL: .9, cR: .9 }), 'out'], [tPt + .1, P_STAND({ hp: .1, lean: -.05, LH: [.15, .2, .95], RH: [.15, -.2, .92], cL: .9, cR: .9 }), 'out'], [107.2, P_STAND({ hp: .12, hyw: -.15 }), 'out']]);
  K.face = T < tPt ? 'serious' : T < 106.0 ? 'surprised' : 'determined';
  const two = T > 103.9 && T < 106.7, kcl = T >= 106.7;
  if (kcl) lookF(V3(1.55, 2.0, 1.35), V3(KJ.x, KJ.y, 1.3), 32); else lookF(two ? V3(-2.4, -.3, 1.45) : V3(-.3 + .1 * ss(u / 2), 1.5, 1.15), two ? V3(.9, 1.5, .9) : V3(1.3, 2.3, .8), 30);
  return { set: 'junk' };
};
// ---------------------------------------------------------------- the mess hall: Lyra's walk along the middle aisle (+X), seated prisoners for life
const LSEATS = [[-3.0, -.85, -Math.PI / 2], [-1.0, .85, Math.PI / 2], [2.6, -.85, -Math.PI / 2], [4.6, .85, Math.PI / 2], [6.4, -.85, -Math.PI / 2]];
function messLife(T, skip = []) { LSEATS.forEach(([x, y, yaw], i) => { if (skip.includes(i)) return; const a = CROWD[10 + i], base = sitP(.52, a.scale, { lean: .25, LH: [.32, .18, .62], RH: [.32, -.2, .62], cL: .6, cR: .7 }), eat = { ...base, RH: [.18, -.08, .98], cR: .9 };
  const ks = [[0, base]]; for (let t = (i * .7) % 2.4 + 100; t < 135; t += 2.6 + i * .3) ks.push([t, base], [t + .35, eat, 'out'], [t + .8, eat], [t + 1.05, base]); crowdUse(a, x, y, yaw, ks); a.live.blink = blinkAt(T, i + 2); }); }
const lyraWalk = (t0, x0, n, dt = .42, base = {}) => tkWalk(t0, x0, n, .58, dt, { hz: .9, lean: .02, RH: [.24, -.16, 1.02], cR: .85, LH: [.06, .23, .74], ...base }).map(([t, p, e]) => [t, { ...p, RH: [.24, -.16, 1.02], cR: .85, LH: p.LH }, e]);
const lyX = (T, t0, x0, n, dt = .42) => x0 + clamp((T - t0) / dt, 0, n) * .58;
// ---------------------------------------------------------------- s041 (108.66-110.16) a cup falls from a high shelf; Lyra catches it behind her back without looking, takes a sip, keeps walking
const SHELF = M(new THREE.BoxGeometry(1.4, .35, .05), cel417('#6f747c', '#24272c', '#4a4f57', .4), .005); SHELF.visible = false; PROPS.push(SHELF);
SH.c05_s041 = (T, u) => {
  MH.light(T); messLife(T, [1]);
  const tFall = 108.75, tCatch = 109.25, tSip = 109.6, sx = -1.6, sp = V3(sx, .55, 2.25);
  SHELF.visible = true; SHELF.position.set(sx, .9, 2.2);
  const catchK = { RH: [-.22, -.12, .95], cR: .9, prR: 1 }, sipK = { RH: [.3, -.05, 1.24], cR: .6 };
  use(LY, -3.4, 0, 0, [...lyraWalk(108.66, 0, 3, .42, { RH: [.06, -.23, .74], cR: .5 }).map(([t, p, e]) => [t, { ...p, RH: t > tCatch - .2 ? catchK.RH : [.06, -.23, .74], cR: .5 }, e]), [tCatch, tkAt(1.74, { hz: .9, LF: [1.82, .1], RF: [1.66, -.1], ...catchK }), 'snap'], [tSip, tkAt(1.74, { hz: .9, LF: [1.82, .1], RF: [1.66, -.1], ...sipK }), 'out'], ...lyraWalk(tSip + .1, 1.74, 2, .42).map(([t, p, e]) => [t, { ...p, ...sipK }, e])]);
  lyraBase(T, { cup: T > tCatch ? 'R' : null, bolt: null, face: T < tSip ? 'normal, level, dash' : 'happy, level, smirk', gaze: [.3, 0] });
  const q = T - tFall, tw = tCatch - tFall;
  if (T < tCatch) { CUPP.visible = true; const p = q < 0 ? sp : sp.clone().lerp(V3(-1.55, -.1, .95), clamp(q / tw, 0, 1)); if (q > 0) p.z = sp.z - (sp.z - .95) * (q / tw) ** 2; CUPP.position.copy(p); CUPP.rotation.set(q > 0 ? q * 9 : 0, q > 0 ? q * 4 : 0, 0); }
  lookF(V3(-1.2, -3.4, 1.5), V3(-1.6, 0, 1.4), 28);
  return { set: 'mess', after: () => { if (T > tFall) { const pts = []; for (let i = 0; i <= 12; i++) { const qq = Math.min(i / 12, clamp(q / tw, 0, 1)), p = sp.clone().lerp(V3(-1.55, -.1, .95), qq); p.z = sp.z - (sp.z - .95) * qq * qq; pts.push(proj(p)); } dashedPath(pts, .8 * (1 - ss((T - tCatch - .3) / .3)), 1); }
      if (T > tCatch && T < tCatch + .18) { const c = proj(LY.W.wrR); hitSpark(c[0], c[1], T - tCatch, .35, 73); } } };
};
// ---------------------------------------------------------------- s042 (110.16-115.89) memory in white outline: a tiny ship weaves through a spiral of lightning and crushing clouds and shoots out the other side. Chalk "GRAVITY STORM"
function storm(T, t0, ship, tally = 0) {
  g.save(); g.fillStyle = '#05060a'; g.fillRect(0, 0, w, h); const cx = w * .52, cy = h * .5;
  g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2 * PX; g.shadowColor = '#fff'; g.shadowBlur = 8 * PX;
  for (let arm = 0; arm < 4; arm++) { g.beginPath(); for (let i = 0; i <= 90; i++) { const r = 18 * PX + i * 4.4 * PX, a = arm * Math.PI / 2 + i * .07 - T * .9; const x = cx + Math.cos(a) * r * 1.45, y = cy + Math.sin(a) * r * .62; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  for (let k = 0; k < 9; k++) { const a = k * .7 + T * .5, r = (80 + 60 * tkHash01(k)) * PX; g.beginPath(); g.ellipse(cx + Math.cos(a) * r * 2, cy + Math.sin(a) * r * .7, 60 * PX, 22 * PX, a * .2, 0, 7); g.stroke(); }   // crushing clouds
  for (let k = 0; k < 3; k++) { const ph = (T * 2.3 + k * .37) % 1; if (ph > .25) continue; const a = k * 2.1 + Math.floor(T * 2.3 + k * .37) * 1.3, r0 = 30 * PX, r1 = 260 * PX; g.strokeStyle = `rgba(255,255,255,${1 - ph * 4})`; g.lineWidth = 3 * PX; g.beginPath();
    for (let i = 0; i <= 7; i++) { const r = r0 + (r1 - r0) * i / 7, j = (tkHash01(i + k * 9 + Math.floor(T * 2.3)) - .5) * 40 * PX; g.lineTo(cx + Math.cos(a) * r * 1.45 + j, cy + Math.sin(a) * r * .62 + j * .5); } g.stroke(); }   // lightning
  // the ship: a small arrowhead with a cockpit dot and an engine streak, on a weaving path through the spiral
  const [sx, sy, ang] = ship; g.translate(sx, sy); g.rotate(ang); g.scale(2.3, 2.3); { const gr = g.createRadialGradient(0, 0, 0, 0, 0, 40 * PX); gr.addColorStop(0, 'rgba(200,230,255,.45)'); gr.addColorStop(1, 'rgba(200,230,255,0)'); g.fillStyle = gr; g.fillRect(-40 * PX, -40 * PX, 80 * PX, 80 * PX); } g.strokeStyle = '#fff'; g.lineWidth = 2.5 * PX; g.shadowBlur = 12 * PX; g.beginPath(); g.moveTo(22 * PX, 0); g.lineTo(-14 * PX, -11 * PX); g.lineTo(-8 * PX, 0); g.lineTo(-14 * PX, 11 * PX); g.closePath(); g.stroke();
  g.beginPath(); g.arc(6 * PX, 0, 3 * PX, 0, 7); g.stroke(); g.beginPath(); g.moveTo(-10 * PX, 0); g.lineTo(-48 * PX, 0); g.stroke(); g.restore();
  tkChalk(g, 'GRAVITY STORM', w * .26, h * .14, 62 * PX, ss((T - t0 - .3) / .2), -.05, ss((T - t0 - .3) / .6)); if (tally) tkChalk(g, '||', w * .52, h * .14, 62 * PX, tally, -.05, tally); }
function shipPath(q, back = false) {   // q 0..1 -> screen [x, y, angle]: in from the left, weave through the eye, out to the right (back: a loop back and a second dive)
  const cx = w * .52, cy = h * .5; let x, y;
  if (!back) { x = lerp(-w * .1, w * 1.12, q); y = cy + Math.sin(q * 11) * h * .18 * Math.sin(Math.PI * q); }
  else { const a = Math.PI * 1.15 * q; x = w * 1.05 - Math.sin(a) * w * .25 - q * w * .95; y = cy - Math.cos(a) * h * .3 * (1 - q) + Math.sin(q * 13) * h * .1; }
  const d = .002, [x2, y2] = back ? (() => { const a = Math.PI * 1.15 * (q + d); return [w * 1.05 - Math.sin(a) * w * .25 - (q + d) * w * .95, cy - Math.cos(a) * h * .3 * (1 - q - d) + Math.sin((q + d) * 13) * h * .1]; })() : [lerp(-w * .1, w * 1.12, q + d), cy + Math.sin((q + d) * 11) * h * .18 * Math.sin(Math.PI * (q + d))];
  return [x, y, Math.atan2(y2 - y, x2 - x)]; }
SH.c05_s042 = (T, u) => { lookF(V3(0, -10, 2), V3(0, 0, 2), 30); return { set: 'void', after: () => storm(T, 110.16, shipPath(eio((T - 110.5) / 5.1))) }; };
// ---------------------------------------------------------------- s043 (115.89-117.39) "Twice.": the ship loops back and dives through again; chalk "||"
SH.c05_s043 = (T, u) => { lookF(V3(0, -10, 2), V3(0, 0, 2), 30); return { set: 'void', after: () => storm(T, 109, shipPath(eio((T - 115.89) / 1.45), true), ss((T - 116.0) / .2)) }; };
// ---------------------------------------------------------------- s044 (117.39-119.90) a turret's reticle tries to lock on Lyra; she sidesteps each lock before it closes; chalk race LYRA vs TARGET CPU
SH.c05_s044 = (T, u) => {
  MH.light(T); messLife(T, [0, 2, 4]);
  const steps = [117.95, 118.55, 119.15], side = i => (i % 2 ? -.45 : .45);
  const ks = lyraWalk(117.39, 0, 6, .42, {}); let yOff = 0; steps.forEach((t, i) => { if (T > t) yOff = lerp(yOff, side(i), ss((T - t) / .12)); });
  use(LY, -.6, yOff, 0, ks); lyraBase(T, { face: 'normal, level, smirk', gaze: [0, 0] });
  const lx = lyX(T, 117.39, -.6, 6);
  lookF(V3(lx + 1.6, -3.4, 1.55), V3(lx + .6, 0, 1.2), 30);
  return { set: 'mess', after: () => {
      const hc = proj(lyraHead(LY).clone().add(V3(0, 0, -.3)));
      steps.forEach((t, i) => { const q = (T - (t - .45)) / .45; if (q < 0 || q > 1.25) return; const prev = proj(V3(lx - .6 * (1 - q), i === 0 ? 0 : side(i - 1), 1.3)), size = lerp(120, 34, Math.min(q, 1)) * PX, x = q < 1 ? prev[0] : prev[0], y = prev[1];
        brackets(x, y, size, q < 1 ? .9 : .9 * (1 - (q - 1) * 4), q < 1 ? '255,255,255' : '255,90,80', 3); if (q > 1) { g.save(); g.strokeStyle = `rgba(255,90,80,${1 - (q - 1) * 4})`; g.lineWidth = 3 * PX; g.beginPath(); g.moveTo(x - 14 * PX, y - 14 * PX); g.lineTo(x + 14 * PX, y + 14 * PX); g.moveTo(x + 14 * PX, y - 14 * PX); g.lineTo(x - 14 * PX, y + 14 * PX); g.stroke(); g.restore(); } });
      const pr = ss((T - 117.5) / 2.2), bx = w * .08, by = h * .8;
      tkChalk(g, 'LYRA', bx + 70 * PX, by, 40 * PX, 1, 0, 1); tkChalk(g, 'TARGET CPU', bx + 110 * PX, by + 50 * PX, 40 * PX, 1, 0, 1);
      g.save(); g.strokeStyle = 'rgba(250,250,245,.9)'; g.lineWidth = 7 * PX; g.lineCap = 'round'; g.beginPath(); g.moveTo(bx + 240 * PX, by); g.lineTo(bx + 240 * PX + pr * w * .5, by); g.moveTo(bx + 240 * PX, by + 50 * PX); g.lineTo(bx + 240 * PX + pr * w * .33, by + 50 * PX); g.stroke(); g.restore(); } };
};
// ---------------------------------------------------------------- s045 (119.90-121.40) Lyra flicks a bolt at him: "Catch."
SH.c05_s045 = (T, u) => {
  MH.light(T); messLife(T, [0, 2, 4]);
  const lp = V3(2.6, 0, 0), tFlick = 120.32, kp = V3(4.6, -.2, 0);
  const sideK = { hz: .9, LF: [.12, .12], RF: [-.06, -.12], RH: [.24, -.16, 1.02], cR: .85, idle: 1 };
  use(LY, lp.x, lp.y, 0, [[0, tkAtYaw(0, -.4, { ...sideK, LH: [.25, .2, 1.0], cL: .5 })], [tFlick - .12, tkAtYaw(0, -.4, { ...sideK, LH: [.05, .3, 1.05], cL: .6, twist: .2 })], [tFlick, tkAtYaw(0, -.2, { ...sideK, LH: [.45, .05, 1.2], cL: .1, twist: -.2 }), 'snap'], [tFlick + .5, tkAtYaw(0, -.3, { ...sideK, LH: [.06, .23, .74], cL: .4 }), 'out']]);
  lyraBase(T, { bolt: T < tFlick ? 'L' : null, face: 'normal, level, smirk', gaze: [-.3, 0] });
  use(K, kp.x, kp.y, Math.PI, [[0, P_STAND({ hp: .05 })]]); K.face = 'serious';
  const q = (T - tFlick) / .5, bp = q > 0 ? lv(V3(lp.x + .3, lp.y + .1, 1.3), kp.clone().add(V3(.05, 0, 1.55)), Math.min(q, 1)) : null;
  lookF(V3(lp.x + .6, -2.4, 1.45), V3(lp.x + .5, 0, 1.3), 31);
  return { set: 'mess', post: () => { if (bp) { BOLTS[0].visible = true; BOLTS[0].position.copy(bp); BOLTS[0].rotation.set(T * 30, T * 20, 0); } },
    after: () => { if (bp) { const a = proj(V3(lp.x + .3, lp.y + .1, 1.3)), b = proj(bp); g.save(); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 4 * PX; g.lineCap = 'round'; g.shadowColor = '#fff'; g.shadowBlur = 8 * PX; g.beginPath(); g.moveTo(a[0] + (b[0] - a[0]) * .4, a[1] + (b[1] - a[1]) * .4); g.lineTo(b[0], b[1]); g.stroke(); g.restore(); } } };
};
// ---------------------------------------------------------------- s046 (121.40-123.36) close: the bolt bounces off his forehead right on the lightning mark (tink); he grabs at the air a second too late: "You could warn me first!"
SH.c05_s046 = (T, u) => {
  MH.light(T); messLife(T, [0, 2, 4]);
  const kp = V3(4.6, -.2, 0), tHit = 121.46, tGrab = 121.78, hs = hitClock(T, [tHit], .07);
  use(K, kp.x, kp.y, Math.PI, [[0, P_STAND({ hp: .05 })], [tHit, P_STAND({ hp: .05 })], [tHit + .06, P_STAND({ hp: -.32, lean: -.1, hyw: .15 }), 'snap'], [tGrab - .05, P_STAND({ hp: -.1 }), 'out'], [tGrab + .05, P_STAND({ hp: 0, RH: [.42, -.05, 1.5], cR: 1, LH: [.2, .2, .9] }), 'snap'], [122.6, P_STAND({ hp: .05, RH: [.2, -.12, 1.22], cR: .4, prR: .6 }), 'out']]);
  K.face = T < tHit ? 'serious' : KF.sample(T); K.freezeAt = hs; if (T > tHit && T < tGrab) K.face = 'surprised';
  return { set: 'mess', post: () => { const hc = K.W.hc, f = fwdOf(Math.PI), bolt = hc.clone().addScaledVector(f, .17).add(V3(0, .06, .12));
      const q = T - tHit; BOLTS[0].visible = true; if (q < 0) BOLTS[0].position.copy(bolt.clone().addScaledVector(f, -q * 9)); else BOLTS[0].position.copy(bolt.clone().addScaledVector(f, q * 2.4).add(V3(0, q * .8, 1.6 * q - 4.9 * q * q))); BOLTS[0].rotation.set(T * 30, T * 20, 0);
      lookF(hc.clone().addScaledVector(f, .95).add(V3(.0, .32, -.02)), hc.clone().add(V3(0, .03, .0)), 40); },
    after: () => { const c = proj(K.W.hc.clone().addScaledVector(fwdOf(Math.PI), .17).add(V3(0, .06, .12))); const q = T - tHit; if (q >= 0 && q < .035) impactFrame(c[0], c[1], true, 75); if (q > .03 && q < .25) hitSpark(c[0], c[1], q - .03, .5, 76);
      if (q > .02 && q < .5) { g.save(); g.font = `800 ${Math.round(40 * PX)}px "DejaVu Sans", sans-serif`; g.fillStyle = '#fff'; g.strokeStyle = '#0E1015'; g.lineWidth = 6 * PX; g.strokeText('tink', c[0] + 40 * PX, c[1] - 30 * PX); g.fillText('tink', c[0] + 40 * PX, c[1] - 30 * PX); g.restore(); } } };
};
// ---------------------------------------------------------------- s047 (123.36-126.32) close tracking: Lyra keeps walking, cup at her lips: "I did. I said 'catch.'" A third bolt spins between her fingers
SH.c05_s047 = (T, u) => {
  MH.light(T); messLife(T, [0, 2, 4]);
  use(LY, 3.0, 0, 0, lyraWalk(123.36, 0, 7, .42, {}).map(([t, p, e]) => [t, { ...p, RH: Math.sin(t * 2.3) > .3 ? [.26, -.08, 1.34] : [.38, -.16, 1.12], cR: .55, LH: [.32, .16, 1.04], cL: .5 }, e])); lyraBase(T, { face: 'normal, level, smirk', gaze: [-.5, 0], bolt: 'L' });
  const lx = lyX(T, 123.36, 3.0, 7);
  return { set: 'mess', post: () => { const hc = lyraHead(LY); lookF(hc.clone().add(V3(1.05, -.75, -.1)), hc.clone().add(V3(.05, 0, -.2)), 34); } };
};
// ---------------------------------------------------------------- s048 (126.32-128.28) medium tracking: he jogs after her rubbing his forehead: "After you threw it!" A red bump rises on the lightning mark
SH.c05_s048 = (T, u) => {
  MH.light(T); messLife(T, [0, 2, 4]);
  use(LY, 6.0, 0, 0, lyraWalk(126.32, 0, 5, .42, {}).map(([t, p, e]) => [t, { ...p, RH: [.24, -.16, 1.02], cR: .85 }, e])); lyraBase(T, { face: 'normal, level, smirk' });
  use(K, 3.6, -.25, 0, tkRun(126.32, 0, 8, .7, .23, { hz: .86, lean: .2, LH: [.25, .2, 1.4], cL: .6 }).map(([t, p, e]) => [t, { ...p, LH: [.12, .02, 1.55], cL: .6 }, e])); K.face = KF.sample(T);
  const kx = 3.6 + clamp((T - 126.32) / .23, 0, 8) * .35;
  lookF(V3(kx + .9, -2.9, 1.4), V3(kx + 1.1, -.1, 1.25), 30);
  return { set: 'mess', after: () => { const b = proj(K.W.hc.clone().addScaledVector(fwdOf(0), .16).add(V3(0, .05, .13))), r = (6 + 5 * ss((T - 126.4) / .8)) * PX; g.save(); g.fillStyle = '#d43c3c'; g.strokeStyle = '#0E1015'; g.lineWidth = 2.5 * PX; g.beginPath(); g.arc(b[0], b[1], r, Math.PI, 0); g.closePath(); g.fill(); g.stroke(); g.restore(); } };
};
// ---------------------------------------------------------------- s049 (128.28-131.32) close: Lyra turns ("Hm. Then you'd better get faster."), tosses a second bolt over her shoulder without looking; he catches it an inch from his eye: freeze frame
SH.c05_s049 = (T, u) => {
  MH.light(T); messLife(T, [0, 2, 4]);
  const lp = V3(8.0, 0, 0), kp = V3(6.6, -.15, 0), tToss = 130.25, tCatch = 130.6, frz = T > tCatch + .02;
  use(LY, lp.x, lp.y, 0, [[0, tkAtYaw(0, 0, { hz: .9, RH: [.3, -.05, 1.24], cR: .6, LH: [.3, .14, 1.05], cL: .5, idle: 1 })], [128.5, tkAtYaw(0, 0, { hz: .9, hyw: -.9, RH: [.3, -.05, 1.24], cR: .6, LH: [.3, .14, 1.05], cL: .5 }), 'out'], [tToss - .15, tkAtYaw(0, 0, { hz: .9, hyw: -.6, RH: [.3, -.05, 1.24], cR: .6, LH: [.15, .25, 1.35], cL: .5 })], [tToss, tkAtYaw(0, 0, { hz: .9, hyw: -.4, RH: [.3, -.05, 1.24], cR: .6, LH: [-.25, .2, 1.6], cL: .1 }), 'snap'], [tToss + .5, tkAtYaw(0, 0, { hz: .9, RH: [.3, -.05, 1.24], cR: .6, LH: [.06, .23, .74], cL: .4 }), 'out']]);
  lyraBase(T, { bolt: T < tToss ? 'L' : null, face: 'normal, level, smirk', gaze: [-.6, 0] }); LY.freezeAt = frz ? tCatch : undefined;
  use(K, kp.x, kp.y, 0, [[0, P_STAND({ hp: .05 })], [tCatch - .06, P_STAND({ hp: .0, RH: [.3, -.1, 1.3], cR: .3 })], [tCatch, P_STAND({ hp: -.05, lean: -.05, RH: [.34, -.02, 1.56], cR: 1 }), 'snap']]);
  K.face = T < tCatch ? 'serious' : 'surprised'; K.freezeAt = frz ? tCatch : undefined;
  const from = V3(lp.x - .25, lp.y + .15, 1.55), q = (T - tToss) / (tCatch - tToss);
  return { set: 'mess', post: () => { const to = K.W.wrR.clone().add(V3(.04, 0, .02)), p = q < 1 ? lv(from, to, clamp(q, 0, 1)).add(V3(0, 0, .25 * Math.sin(Math.PI * clamp(q, 0, 1)))) : to; if (q > 0) { BOLTS[1].visible = true; BOLTS[1].position.copy(p); BOLTS[1].rotation.set(frz ? 1 : T * 30, frz ? .5 : T * 20, 0); }
      const hc = K.W.hc; if (T < tToss + .05) { const fd = faceDir(LY); fd.z = 0; lookF(lyraHead(LY).clone().addScaledVector(fd.normalize(), 1.1).add(V3(0, 0, -.05)), lyraHead(LY).clone().add(V3(0, 0, -.12)), 34); } else lookF(hc.clone().add(V3(1.0, -.85, -.05)), hc.clone().lerp(K.W.wrR, .4), 34); },
    after: () => { if (frz) { desat(.6); const c = proj(BOLTS[1].position); g.save(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 3 * PX; g.beginPath(); g.arc(c[0], c[1], 34 * PX, 0, 7); g.stroke(); g.restore(); if (T < tCatch + .07) impactFrame(c[0], c[1], false, 77); } } };
};
