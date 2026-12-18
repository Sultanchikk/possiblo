// tartarus c07 block D (included by scenes/tartarus_c07.js): Level Nine, s010-s011 (s020-s038 follow when Nox, Lyra and the inmate exist).
// Marks (sets/level_nine.js): the elevator doors at (-6, -10); the intake board at (-10.5, -9.93); the pit railing y 9, the sphere at (0, 24, 3).
const BOLT = M(new THREE.CylinderGeometry(.09, .09, .55, 10).rotateX(Math.PI / 2), cel417('#9aa0a6', '#2b2e33', '#62676e', .8), .004); BOLT.visible = false; scene.add(BOLT);
const HOLE = new THREE.Mesh(new THREE.CircleGeometry(.16, 16), new THREE.MeshBasicMaterial({ map: texCanvas(128, 128, (c, w2, h2) => { c.clearRect(0, 0, w2, h2); c.fillStyle = '#050302'; c.beginPath(); c.arc(64, 64, 34, 0, 7); c.fill(); c.strokeStyle = 'rgba(255,140,60,.9)'; c.lineWidth = 6; c.stroke(); c.strokeStyle = 'rgba(0,0,0,.7)'; c.lineWidth = 3; for (let i = 0; i < 9; i++) { const a = i / 9 * 7; c.beginPath(); c.moveTo(64 + Math.cos(a) * 36, 64 + Math.sin(a) * 36); c.lineTo(64 + Math.cos(a) * 62, 64 + Math.sin(a) * 62); c.stroke(); } }), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }));
HOLE.visible = false; scene.add(HOLE);
// ---------------------------------------------------------------- s010 (21.27-23.96) floor-level low wide: a dropped bolt punches through the plate; "20 G"; the ghost under twenty copies; steam lies flat
SH.c07_s010 = (T, u) => {
  L9.light(T); L9.doors(0);
  const tB = wt('twenty', 21.3), tG = wt('earth\'s', 22.0) || tB + .9, bp = V3(.8, -3.4, 0);
  const q = eio((T - 21.27) / 2.69);
  lookF(V3(-1.6 + .5 * q, -9.0 + 1.6 * q, .32), V3(1.0, 8, 2.4), 30 + 3 * q);
  return { set: 'l9', speed: 0, post: () => {
    const fall = (T - (tB - .22)) / .22; if (fall > 0 && fall < 1) { BOLT.visible = true; BOLT.position.copy(bp).setZ(5.5 * (1 - fall * fall) + .2); }
    if (T > tB) { HOLE.visible = true; HOLE.position.copy(bp).setZ(.005); PUFF.burst(T - tB, bp.clone().setZ(.05), { count: 10, r0: .1, r1: .9, size: .07, life: .6, up: .005, flat: .97, seed: 401 }); SPK.emit(T - tB, bp.clone().setZ(.05), { count: 24, speed: 2.4, dir: V3(0, 0, 1), cone: 1.3, life: .35, floor: .01, seed: 402 }); } },
    after: () => {
      if (T >= tB && T < tB + .07) { const c = proj(bp); impactFrame(c[0], c[1], true, 41); }
      const hc = proj(bp.clone().add(V3(.6, 0, 0))); tkChalk(g, '20 G', Math.min(hc[0] + 60 * PX, w * .78), hc[1] - 30 * PX, 110 * PX, ss((T - tB - .15) / .15), -.07, ss((T - tB - .15) / .3));
      const ga = ss((T - tG) / .15) * (1 - ss((T - 23.6) / .25)); if (ga > 0) { const p = proj(V3(-1.3, -4.2, 0)), hh = 230 * PX, n = Math.round(20 * ss((T - tG) / .7)); ghostHuman(p[0], p[1], hh * (1 - .06 * ss((T - tG) / .7)), ga);
        for (let i = 0; i < n; i++) { g.save(); g.globalAlpha = ga * (.85 - i * .03); ghostHuman(p[0] + (i % 2 ? 1 : -1) * 9 * PX, p[1] - hh * .9 - i * hh * .085, hh * .22, ga * (.85 - i * .03)); g.restore(); } }
      FXL.sticker(T, { t0: tG + .1, t1: 23.9, big: '20 × EARTH GRAVITY', cap: 'Tartarus rule', at: [w * .74, h * .26], ang: -.08, w: w * .32 });
      const sw = (T - 23.5) / .46; if (sw > 0) { g.save(); const r = rng(5); for (let i = 0; i < 26; i++) { const y = h * (.45 + r() * .6), x = w * (1.4 - 2.2 * eio(sw)) + r() * w * .8, s2 = (200 + r() * 260) * PX; const gr = g.createRadialGradient(x, y, 0, x, y, s2); gr.addColorStop(0, 'rgba(240,220,210,.9)'); gr.addColorStop(1, 'rgba(240,220,210,0)'); g.fillStyle = gr; g.fillRect(x - s2, y - s2, 2 * s2, 2 * s2); } g.restore(); } } };
};
// ---------------------------------------------------------------- s011 (23.96-27.09) track along the intake board; one more name scratched out; the rock convict crawls past; "AVG. SURVIVAL: 3 WEEKS"
SH.c07_s011 = (T, u) => {
  L9.light(T); L9.doors(0);
  const tT = wt('toughest', 24.5), tW = wt('weeks', 26.3), q = (T - 23.96) / 3.13;
  const cx = -11.9 + 2.3 * q;
  lookF(V3(cx, -7.1, 1.4), V3(cx + .3, -9.93, 1.25), 30);
  // the rock convict drags himself past on his knees, right to left in front of the board
  const rx = -8.6 - 1.4 * ss((T - tT + .3) / 2.2), cr = tkAt(0, { hz: .5, lean: .95, hp: -.4, LF: [-.45, .22], RF: [-.6, -.22], LH: [.55, .25, .1], RH: [.4, -.25, .2], cL: 1, cR: 1, idle: 1 });
  use(R[0], rx, -8.55, Math.PI, [[0, cr], [24.8, tkAt(0, { ...cr, LH: [.35, .25, .15], RH: [.6, -.25, .1] })], [25.6, cr], [26.4, tkAt(0, { ...cr, LH: [.35, .25, .15], RH: [.6, -.25, .1] })], [27.1, cr]]); R[0].face = 'closed, sad, grim';
  return { set: 'l9', speed: 0, after: () => {
    // the burnt hand's scratch: one more name crossed out as we pass (board-space line)
    const s0 = V3(-11.6, -9.9, 1.95), s1 = V3(-10.9, -9.9, 1.96), sq = ss((T - 24.4) / .5); if (sq > 0) { const a = proj(s0), b = proj(s0.clone().lerp(s1, sq)); g.save(); g.strokeStyle = 'rgba(20,14,12,.95)'; g.lineWidth = 6 * PX; g.lineCap = 'round'; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 2 * PX; g.stroke(); g.restore(); }
    tkChalk(g, 'AVG. SURVIVAL: 3 WEEKS', w * .3, h * .2, 96 * PX, ss((T - tW + .2) / .15), -.04, ss((T - tW + .2) / .45)); } };
};
// ---------------------------------------------------------------- s022 (53.99-55.49) the turbine bursts; a housing slab flies at him; the spin-kick sends it back into the wall, where it sticks like a dart
const SLAB7 = M(new THREE.BoxGeometry(1.1, .08, .7), cel417('#8a8d92', '#24262a', '#55585d', .5, tkPlate('#82868b', 7401, { chips: 60 })), .006); SLAB7.visible = false; scene.add(SLAB7); SLAB7.castShadow = true;
SH.c07_s022 = (T, u) => {
  const tBurst = wt('machines', 54.0) + .05, tKick = wt('explode', 54.9), tWall = tKick + .14;
  L9.light(T, { bolts: 1.4 }); L9.housing(T < tBurst ? 1 : 0); L9.turbines[0].hous.visible = T < tBurst;
  const kp = V3(-4.6, .9, 0), ky = yawTo(kp, V3(-9, 5, 0));
  const st = tkAt(0, { hz: .86, lean: .15, LH: [.25, .24, 1.15], RH: [.2, -.22, 1.05], cL: 1, cR: 1, LF: [.15, .16], RF: [-.2, -.16], idle: 1 });
  use(K, kp.x, kp.y, ky, [[0, st], [tKick - .2, tkAt(0, { hz: .84, lean: .2, twist: .9, LH: [.1, .35, 1.1], RH: [-.1, -.3, 1.1], cL: 1, cR: 1, LF: [.1, .16], RF: [-.25, -.16] }), 'in'],
    [tKick, tkAt(0, { hz: .88, lean: -.35, twist: -1.3, LH: [.1, .45, 1.25], RH: [-.2, -.4, 1.0], cL: 1, cR: 1, LF: [0, .1], RF: [.62, -.05], RFz: 1.05 }), 'snap'],
    [tKick + .2, tkAt(0, { hz: .86, lean: -.2, twist: -.8, LH: [.1, .4, 1.2], RH: [-.1, -.35, 1.0], LF: [0, .1], RF: [.45, -.08], RFz: .6 }), 'out'], [55.49, tkAt(0, { ...st, twist: -.3 })]]);
  K.face = 'rage, frown, grim'; K.motion = false; K.freezeAt = hitClock(T, [tKick], .08);
  const P0 = V3(-8.2, 4.2, 2.1), Pk = kp.clone().add(V3(-.55, .55, 1.25)), Pw = V3(-13.85, 2.2, 2.6);
  lookF(V3(-.6, -3.3, 1.6).add(shake(T, decay(T - tBurst, .05, 7) + decay(T - tKick, .03, 12))), V3(-6.9, 2.8, 1.5), 30);
  return { set: 'l9', speed: 0, post: () => {
    SLAB7.visible = T > tBurst;
    if (T < tKick) { const q = clamp((T - tBurst) / (tKick - tBurst), 0, 1); SLAB7.position.copy(P0.clone().lerp(Pk, q)); SLAB7.rotation.set(q * 6, q * 3, q * 2); }
    else if (T < tWall) { const q = (T - tKick) / (tWall - tKick); SLAB7.position.copy(Pk.clone().lerp(Pw, q)); SLAB7.rotation.set(0, Math.PI / 2 - .25, .3); }
    else { SLAB7.position.copy(Pw); SLAB7.rotation.set(0, Math.PI / 2 - .25, .3); }
    if (T > tBurst) { PUFF.burst(T - tBurst, V3(-8.2, 4.4, 2.1), { count: 18, r0: .5, r1: 2.6, size: .4, life: 1.0, up: .3, flat: .3, seed: 421 }); SPK.emit(T - tBurst, V3(-8.2, 4.4, 2.1), { count: 60, speed: 6, dir: V3(1, -1, .4), cone: 1.4, life: .6, floor: .01, seed: 422 }); }
    if (T > tWall) { SPK.emit(T - tWall, Pw, { count: 30, speed: 3, dir: V3(1, 0, .2), cone: 1.2, life: .4, floor: .01, seed: 423 }); PUFF.clump(T - tWall, Pw, { count: 6, r: .4, size: .12, life: .6, seed: 424 }); } },
    after: () => {
      const fb = ss((T - tBurst) / .06) * Math.exp(-Math.max(0, T - tBurst - .06) * 3); if (fb > 0) { const c = proj(V3(-8.2, 4.4, 2.1)); g.save(); g.globalCompositeOperation = 'screen'; const gr = g.createRadialGradient(c[0], c[1], 0, c[0], c[1], w * .6); gr.addColorStop(0, `rgba(255,190,90,${.9 * fb})`); gr.addColorStop(1, 'rgba(255,90,20,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.restore(); }
      if (T >= tKick && T < tKick + .07) { const c = proj(Pk); impactFrame(c[0], c[1], true, 42); }
      if (T > tKick && T < tKick + .3) { const c = proj(Pk); hitSpark(c[0], c[1], T < tKick + .08 ? .03 : T - tKick - .05, 1.1, 43); }
      if (T > tKick - .02 && T < tWall + .12) { const pts = []; for (let i = 0; i <= 8; i++) pts.push(proj(Pk.clone().lerp(Pw, i / 8 * clamp((T - tKick) / (tWall - tKick), 0, 1)))); strikeArc(pts, .8); }
      const wf = (T - 55.33) / .16; if (wf > 0) { g.save(); g.fillStyle = `rgba(235,245,255,${Math.min(1, wf)})`; g.fillRect(0, 0, w, h); g.restore(); } } };
};
// ---------------------------------------------------------------- s025 (61.34-64.19) time-lapse on the tally wall of cell 417: bundles blur on; chalk rolls YEAR 41… 48… 53… 57 and stops on "kill"; the wall cracks
SH.c07_s025 = (T, u) => {
  CB.night(T);
  const tK = wt('kill', 63.5), q = clamp((T - 61.4) / (tK - 61.4), 0, 1), yr = Math.round(41 + 16 * eio(q));
  const kp = V3(-2.72, 4.92, 0), wall = 5.555, n = Math.floor(q * 9), sub = (q * 9) % 1, tip = V3(-3.2 + n * .1 + (sub < .8 ? (Math.floor(sub / .2) * .02) : .04), wall, 1.42 - (sub < .8 ? (sub % .2) / .2 * .14 : 0));
  const tw = tip.clone().sub(kp);
  use(K, kp.x, kp.y, Math.PI / 2, [[0, tkAt(0, { hz: .9, lean: .12, hp: .2, wR: [tw.x, tw.y - .1, tw.z - .02, 1], cR: .2, ixR: 1, LH: [.05, .24, .72], idle: 1 })]]); K.face = 'serious'; K.cadence = 2;
  lookF(V3(-2.95, 4.98, 1.5).add(shake(T, T > tK ? decay(T - tK, .02, 10) : .002)), V3(-3.0, 5.56, 1.38), 32);
  return { set: 'corr', speed: 0, after: () => {
    g.save(); g.strokeStyle = 'rgba(245,242,232,.95)'; g.lineCap = 'round'; g.lineWidth = 4 * PX;
    for (let b = 0; b <= Math.min(n, 8); b++) { const marks = b < n ? 5 : Math.min(5, Math.floor(sub / .2) + 1); for (let i = 0; i < Math.min(marks, 4); i++) { const xx = -3.2 + b * .1 + i * .02, a = proj(V3(xx, wall, 1.42)), c = proj(V3(xx, wall, 1.28)); g.beginPath(); g.moveTo(...a); g.lineTo(...c); g.stroke(); }
      if (marks === 5) { const a = proj(V3(-3.205 + b * .1, wall, 1.41)), c = proj(V3(-3.135 + b * .1, wall, 1.29)); g.beginPath(); g.moveTo(...a); g.lineTo(...c); g.stroke(); } }
    g.restore();
    smear(T < tK ? 6 * PX : 0, 0, T < tK ? 3 : 1);
    tkChalk(g, 'YEAR ' + yr, w * .7, h * .24, 120 * PX, 1, -.06, 1);
    if (T >= tK && T < tK + .1) impactFrame(w * .7, h * .24, true, 45);
    if (T > tK) { const c = [w * .7, h * .24], r = rng(57), k = ss((T - tK) / .12); g.save(); g.strokeStyle = 'rgba(10,8,8,.95)'; g.lineWidth = 4 * PX; for (let i = 0; i < 7; i++) { let x = c[0], y = c[1], a = i / 7 * 7 + r(); g.beginPath(); g.moveTo(x, y); for (let s2 = 0; s2 < 5; s2++) { a += (r() - .5) * .8; x += Math.cos(a) * 60 * PX * k; y += Math.sin(a) * 60 * PX * k; g.lineTo(x, y); } g.stroke(); } g.restore(); } } };
};
// ---------------------------------------------------------------- s027 (67.99-69.39) wordless, low angle: the dive under the falling beam, the catch on his shoulders, knees punch into the plates; reaction insert
SH.c07_s027 = (T, u) => {
  L9.light(T, { alarm: true, pulse: true });
  const tC = 68.59, BP = V3(3.0, 0, 0), ins = T > 68.98;
  const kp0 = V3(3.0, -2.6, 0), kp1 = V3(3.0, -.05, 0), dq = eo((T - 67.99) / .6);
  const kneel = tkAt(0, { hz: .6, lean: .25, hp: -.15, LH: [.05, .3, 1.25], RH: [.05, -.3, 1.25], cL: 1, cR: 1, LF: [.32, .16], RF: [-.32, -.16], shrug: .6 });
  use(K, kp0.x + (kp1.x - kp0.x) * dq, kp0.y + (kp1.y - kp0.y) * dq, Math.PI / 2, [[0, tkAt(0, { hz: .75, lean: .8, hp: .3, LH: [.5, .25, .9], RH: [.5, -.25, .9], LF: [.3, .15], RF: [-.5, -.15] })], [tC - .1, tkAt(0, { hz: .7, lean: .3, hp: -.1, LH: [.1, .3, 1.3], RH: [.1, -.3, 1.3], cL: .6, cR: .6, LF: [.3, .16], RF: [-.3, -.16] }), 'in'], [tC, kneel, 'snap'], [69.39, tkAt(0, { ...kneel, hz: .62 })]]);
  K.face = 'rage, frown, teeth'; K.motion = false; K.freezeAt = hitClock(T, [tC], .1);
  // five trapped prisoners crouched under it
  [[2.2, .7, -1.2], [3.9, .75, -1.9], [2.5, -.7, 1.3], [3.6, -.8, 1.9], [1.7, 0, 0]].forEach(([x, y, yw], i) => { const c = CROWD[i]; use(c, x, y, ins ? yawTo(V3(x, y, 0), V3(1.2, -1.3, 0)) : yw, [[0, tkAt(0, { hz: .45, lean: .6, hp: -.7, LH: [.2, .25, 1.0], RH: [.2, -.25, 1.0], cL: .3, cR: .3, LF: [.3, .16], RF: [-.2, -.16], idle: 1 })]]); c.face = 'wide, raised, o'; });
  if (!ins) lookF(V3(3.5, 3.4, .25).add(shake(T, decay(T - tC, .07, 8))), V3(3.0, -.7, 1.45), 30);
  else lookF(V3(1.2, -1.3, .45), V3(2.3, .7, .85), 36);
  return { set: 'l9', speed: !ins && T < tC ? .5 : 0, post: () => {
    L9.beam.visible = true; const bz = T < tC ? 1.3 + 5.5 * (1 - ((T - 67.99) / .6) ** 2) : 1.3 + (T < tC + .08 ? -.06 : 0);
    L9.beam.position.set(BP.x, BP.y + .02, Math.max(1.3, Math.min(7, bz) * 1)); L9.beam.rotation.set(0, T < tC ? .06 : 0, 0);
    if (T > tC) { PUFF.burst(T - tC, V3(3.0, -.05, .05), { count: 18, r0: .3, r1: 1.6, size: .12, life: .9, up: .03, flat: .9, seed: 427 }); SPK.emit(T - tC, V3(3.0, 0, 1.3), { count: 20, speed: 2, dir: V3(0, 0, 1), cone: 1.6, life: .4, floor: .01, seed: 428 }); } },
    after: () => {
      if (T >= tC && T < tC + .1) { const c = proj(V3(3.0, 0, 1.3)); impactFrame(c[0], c[1], true, 47); }
      if (!ins && T > tC) { const c = proj(V3(3.0, -.05, 0)), r = rng(27), k = eo((T - tC) / .1); g.save(); g.strokeStyle = 'rgba(12,8,6,.95)'; g.lineWidth = 5 * PX; for (let i = 0; i < 10; i++) { let a = i / 10 * 7 + r() * .3, x = c[0], y = c[1]; g.beginPath(); g.moveTo(x, y); for (let s2 = 0; s2 < 4; s2++) { a += (r() - .5) * .5; x += Math.cos(a) * 70 * PX * k; y += Math.sin(a) * 26 * PX * k; g.lineTo(x, y); } g.stroke(); } g.restore();
        const bc = proj(V3(1.5, -.2, 1.6)); tkChalk(g, '40 T', bc[0], bc[1] - 70 * PX, 110 * PX, ss((T - tC - .1) / .12), -.05, ss((T - tC - .1) / .25)); }
      if (ins) vignette(.55); } };
};
