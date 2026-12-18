// tartarus c09 block A (included by scenes/tartarus_c09.js): s001 night, s002 the doors open, s003 the three-panel split, s004 the walk.
// Corridor marks (sets/tartarus_corridor.js): corridor along X, half width 3, ceiling 4.2; cell 417 = C4 at (-3.02, 3): interior x -3.74..-2.30,
// y 3..5.6, the bunk along the -X wall (centre (-3.40, 4.5), top z .6), the tally wall at y 5.6, the chalk plane on it at z 1.5;
// cells every 2.2 m on both walls (doors at x = 1.1 + 2.2 n); hangar toward -X (the crowd runs -X), the Warden's bay x 2.6..6.4 (-Y), blast door x 8.
const C417 = CB.x417, BUNK = V3(C417 - .38, 4.5, .6);
const yawTo = (from, to) => Math.atan2(to.y - from.y, to.x - from.x), fwdOf = yaw => V3(Math.cos(yaw), Math.sin(yaw), 0), leftOf = yaw => V3(-Math.sin(yaw), Math.cos(yaw), 0);
const eio = u => { u = clamp(u, 0, 1); return u < .5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2; };
const sitBunk = (e = {}) => tkAt(0, { hz: (BUNK.z + .06), lean: .12, hp: .1, LF: [.42, .13], RF: [.42, -.13], LH: [.3, .2, .62], RH: [.3, -.2, .62], idle: 1, ...e });
const stage = (a, x, y, yaw) => { a.root.visible = true; a.root.position.set(x, y, 0); HOME[a.id][1] = yaw; };
const wHand = (a, v, wgt = 1) => { const l = v.clone().sub(a.root.position).divideScalar(a.scale); return [l.x, l.y, l.z, wgt]; };   // world point -> rig target (root unrotated)
const lieP = (e = {}) => P({ ...tkNeutral, air: 1, pitch: -1.5, hz: .6, lean: 0, twist: 0, hp: .15, LFa: [0, .1, -.84], RFa: [0, -.1, -.84], LH: [.0, .24, .72], RH: [.0, -.24, .72], cL: .4, cR: .4, idle: .3, ...e });
const chalkS = (txt, x, y, size = 64, a = 1, col = 'rgba(250,248,240,', rot = 0) => { if (a <= 0) return; g.save(); g.translate(x * w, y * h); g.rotate(rot); g.font = `900 ${size * PX}px "DejaVu Sans", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineJoin = 'round'; g.strokeStyle = `rgba(14,16,21,${.85 * a})`; g.lineWidth = size * PX * .16; g.strokeText(txt, 0, 0); g.fillStyle = col + a + ')'; g.fillText(txt, 0, 0); g.restore(); };
const redFlash = (k) => { if (k <= 0) return; g.save(); g.globalCompositeOperation = 'source-over'; g.fillStyle = `rgba(200,10,20,${k})`; g.fillRect(0, 0, w, h); g.restore(); };
// ---------------------------------------------------------------- s001 (0-1.5) night: drift past sleeping cells to 417; he scratches the last mark and closes the final bundle; "100 YEARS"
SH.c09_s001 = (T, u) => {
  CB.night(T, { kael: 0, cell: 2.0 }); CB.kaelCell(false); CB.tallyFresh(null); CB.chalk(ss((u - .35) / .8));
  const kp = V3(C417 - .36, 5.12, 0), tip = V3(C417 - .12, 5.575, .98), tS = .55;
  stage(K, kp.x, kp.y, 0);
  const sit = sitBunk({ RH: [.3, -.2, .62] }), sc = k => ({ ...sit, wL: wHand(K, tip.clone().add(V3(.03 * k, -.06, .02 - .1 * k))), cL: .95, hp: -.05, hyw: .55 });
  use(K, kp.x, kp.y, 0, [[0, sc(0)], [tS - .1, sc(0)], [tS, sc(1), 'snap'], [tS + .35, { ...sit, LH: [.3, .22, .66] }, 'out'], [1.5, { ...sit, LH: [.3, .22, .66], hp: .1 }]]);
  K.display('', 0); K.bandOn = true;
  // neighbours asleep on their bunks (the bunk of every generic cell: x + .28, y +-5.2, top .55)
  [[-1.1, 1], [1.1, 1], [3.3, 1]].forEach(([x, sd], i) => { const a = CROWD[i]; use(a, x + .28, sd * 5.0, Math.PI / 2, [[0, lieP({ hz: (.55 + .14) / a.scale })]]); a.live = { open: 0, blink: 1, keep: 1 }; });
  const tr = ss(u / 1.5);
  lookF(V3(lerp(2.4, C417 + .35, tr), -1.7, 1.65), V3(lerp(1.4, C417 - .2, tr), 4.9, 1.05), lerp(32, 40, tr));
  return { set: 'corridor', post: () => { SPOON.visible = T < tS + .35; SPOON.position.copy(K.W.wrL.clone().lerp(tip, .5)); SPOON.lookAt(tip); },
    after: () => { redFlash(T > 1.43 ? .85 : 0); } };
};
const SPOON = M(new THREE.CylinderGeometry(.006, .006, .16, 6).rotateX(Math.PI / 2), cel417('#c8ccd2', '#4c525c', null, .9), .002); SPOON.visible = false;
// ---------------------------------------------------------------- s002 (1.5-6.17) every door slides open in a chain past the lens; prisoners step out, look round, run; he walks out of 417 against the flow
const DOOR_T0 = 1.62;
const doorOpenAt = d => DOOR_T0 + Math.max(0, 8 - d.x) * .065 + (d.sd > 0 ? 0 : .03);
SH.c09_s002 = (T, u) => {
  CB.alarm(T, T < 3.6 ? 2 : -2.5);
  for (const d of CB.doors) { const q = clamp((T - doorOpenAt(d)) / .18, 0, 1); d.door.rotation.z = d.ang * eo(q) + (q > 0 && q < 1 ? 0 : 0); }
  const n = Math.floor(14000 * clamp((T - 1.7) / 4.2, 0, 1) ** 2.2); CB.counter(Math.max(1, n), 0);
  // prisoners: step out of their doors, look round, then run -X (toward the hangar)
  const lanes = CROWD.slice(3);
  lanes.forEach((a, i) => { const dx = 1.1 + 2.2 * (i - 2), sd = i % 2 ? 1 : -1, tOut = doorOpenAt({ x: dx, sd }) + .15, tRun = tOut + .9 + (i % 3) * .2, y0 = sd * 3.5, y1 = sd * 1.25, st = Math.abs(y0 - y1) / 3 / a.scale, xe = 3 * st;
    // three real steps out of the cell (planted feet), a look round, then the run from the lane mark
    const outK = [[0, tkAt(0, { hz: .9 })], ...tkWalk(tOut, 0, 3, st, .22, { hz: .9 }, .14, .11), [tOut + .9, tkAt(xe, { hz: .9, hyw: .5 * sd, hp: -.1 }), 'io'], [tOut + 1.2, tkAt(xe, { hz: .9, hyw: -.5 * sd }), 'io']];
    if (T < tRun) { use(a, dx, y0, -sd * Math.PI / 2, outK); a.root.visible = T > tOut - .05; }
    else { use(a, dx, y1, Math.PI, runK(tRun, 30, 1.6, .16)); a.root.visible = dx - runPos(a, tRun, 1.6, .16)(T) > -6.3; }   // gone through the corridor-end gate
    a.face = 'normal, raised, o'; });
  // Kirito walks out of 417 (door at x -3.3, y 3) to the corridor centre, turns +X against the flow
  const tW = 3.75, p0 = V3(C417, 4.0, 0), L = 4 * .52, tTurn = tW + 4 * .45 + .05, pe = V3(p0.x, p0.y - L * K.scale, 0);
  if (T < tTurn) use(K, p0.x, p0.y, -Math.PI / 2, [[0, tkAt(0, { hz: .9 })], ...tkWalk(tW, 0, 4, .52, .45, { hz: .9 }, .1, .1)]);
  else { const turn = ss((T - tTurn) / .3); use(K, pe.x, pe.y, lerp(-Math.PI / 2, 0, turn), [[0, tkAt(0, { hz: .9, hyw: .3 * (1 - turn) })], ...tkWalk(tTurn + .32, 0, 6, .5, .45, { hz: .9 }, .1, .1)]); }
  K.display('', 0);
  // camera: a low dolly along the +Y doors flying open past the lens, then it turns to follow him
  const d1 = ss((T - 1.5) / 2.1), fol = ss((T - 3.5) / .9);
  const kx = K.root.position.x + (T > tTurn + .32 ? clamp((T - tTurn - .32) / .45, 0, 6) * .5 * K.scale : 0);
  const camA = V3(lerp(8, -.6, d1), .2, .95), tgtA = V3(lerp(4, -4.5, d1), 3.0, 1.25);
  const camB = V3(kx + 2.8, -.5, 1.35), tgtB = V3(kx - .2, .9, 1.25);
  lookF(lv(camA, camB, fol), lv(tgtA, tgtB, fol), 28);
  return { set: 'corridor', after: () => { if (u > 4.4) { const q = ss((u - 4.4) / .27); g.save(); g.fillStyle = '#05060a'; for (const x of [1 / 3, 2 / 3]) g.fillRect(w * x - 4 * PX * q, 0, 8 * PX * q, h); g.restore(); } } };
};
// ---------------------------------------------------------------- s004 (8.28-13.32) low, he walks at the lens and never slows; a squad rounds the corner; a swing hits air; the floor-plan ghost flicks across his path
SH.c09_s004 = (T, u) => {
  CB.alarm(T, -1);
  const x0 = -6.2, n = 10, st = .55, dt = .5, t0 = 8.35;
  const base = { hz: .9, LH: [.04, .24, .72], RH: [.04, -.24, .72] };
  const tSlip = 11.9, kWalk = [[0, tkAt(0, base)], ...tkWalk(t0, 0, n, st, dt, base, .1, .1)];
  // the slip: one step goes wide to his left and the head ducks right under the swing, then the walk goes on
  kWalk.forEach(k => { if (k[0] > tSlip - .1 && k[0] < tSlip + .45) k[1] = { ...k[1], hy: (k[1].hy || 0) - .25, lean: .3, hp: .3, twist: -.3, hz: .8, LF: [k[1].LF[0], k[1].LF[1] - .25], RF: [k[1].RF[0], k[1].RF[1] - .25] }; });
  use(K, x0, 0, 0, kWalk);
  const kx = x0 + clamp((T - t0) / dt, 0, n) * st * K.scale;
  // the squad: three guards round the corner ahead (from the bulkhead side gap y 1.4..3), the first swings and hits air
  const gs = G.slice(0, 3); gs.forEach((a, i) => { const gx = kx + 3.2 + i * .9, gy = [.7, 1.7, 2.3][i];
    if (i === 0) use(a, x0 + 4.9, .7, Math.PI, [[0, GUARD_IDLE], [tSlip - .3, tkAt(0, { hz: .88, RH: [-.2, -.3, 1.85], cR: .9, lean: -.1, twist: .4 })], [tSlip, tkAt(.25, { hz: .8, RH: [.7, .25, 1.25], cR: .9, lean: .35, twist: -.6, LF: [.45, .12] }), 'snap'], [tSlip + .5, tkAt(.3, { hz: .82, RH: [.6, .3, .9], cR: .9, lean: .45, twist: -.7, LF: [.5, .12] }), 'out']]);
    else use(a, x0 + 5.6 + i * .8, gy, Math.PI, [[0, GUARD_IDLE], ...tkWalk(10.2 + i * .2, 0, 4, .5, .5, marchBase, .12, .12)]);
    a.visor = { lock: 1, on: 1 }; a.batonVisible = true; a.root.visible = T > 10.0 + i * .2; });
  { const pts = []; G[0].root.updateMatrixWorld(true); for (let k = 10; k >= 0; k--) { const J = rig('G1', T - k / 75); pts.push(G[0].root.localToWorld(J.wrR.clone().add(J.wrR.clone().sub(J.elR).normalize().multiplyScalar(.5)))); }
    const sw = T > tSlip - .05 && T < tSlip + .35 ? 1 - ss((T - tSlip) / .35) : 0; if (sw > 0) SLASH[0].draw(pts, .16, sw, [1, 1, 1]); }   // the baton swoosh through the air where he was
  const camX = kx + 2.6 + .4 * ss(u / 5);
  if (T < 11.55) lookF(V3(camX, -.55, .42).add(shake(T, .006)), V3(kx - .4, .1, 1.3), 28);
  else lookF(V3(kx + .9, -2.7, 1.35).add(shake(T, T > tSlip && T < tSlip + .3 ? .02 : .006)), V3(kx + .9, .3, 1.35), 30);   // cut to the side: the swing and the slip read in profile
  return { set: 'corridor', after: () => {
      const k = Math.max(0, 1 - Math.abs(T - 9.9) / .45); if (k > 0) { g.save(); g.strokeStyle = `rgba(255,255,255,${.8 * k})`; g.lineWidth = 2 * PX; g.setLineDash([8 * PX, 6 * PX]);   // the floor plan he memorised: every guard route
        for (const [a2, b2] of [[[x0, -2.5, 0], [x0 + 12, -2.5, 0]], [[x0, 2.5, 0], [x0 + 12, 2.5, 0]], [[x0 + 2.2, -2.5, 0], [x0 + 2.2, 2.5, 0]], [[x0 + 6.6, -2.5, 0], [x0 + 6.6, 2.5, 0]], [[x0 + 4.4, 0, 0], [x0 + 9, 1.6, 0]]]) { const p1 = S2(V3(...a2)), p2 = S2(V3(...b2)); if (p1[2] > 1 || p2[2] > 1) continue; g.beginPath(); g.moveTo(p1[0], p1[1]); g.lineTo(p2[0], p2[1]); g.stroke(); } g.restore(); }
} };
};
