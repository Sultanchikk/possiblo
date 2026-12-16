// tartarus c08 block A (included by scenes/tartarus_c08.js): cell 417, year 99, s001-s005.
// Marks (sets/tartarus_corridor.js): cell 417 interior x -3.74..-2.30, y 3.0 (the bars) .. 5.6 (the tally back wall), ceiling 2.4; the bunk on the
// -X side (x -3.71..-3.09, y 3.5..5.5, top z .6); the cracked mirror on the +X wall at (-2.31, 4.3, 1.5) facing -X; the news screen hangs outside
// the bars at (-2.47, 2.74, 1.62); the guard's calendar on the wall piece across the corridor at (-4.02, -2.96, 1.55).
// The +X side wall is single-sided (it faces into the cell), so s001 shoots through it from the gap between cells (no cheat on the set).
const X4 = CB.x417;
// floor crack star under his palm (s001): a canvas decal that grows with each push
const crC = document.createElement('canvas'); crC.width = crC.height = 512; const crT = new THREE.CanvasTexture(crC); crT.colorSpace = THREE.SRGBColorSpace;
const CRACK = new THREE.Mesh(new THREE.PlaneGeometry(.7, .7), new THREE.MeshBasicMaterial({ map: crT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); CRACK.visible = false; scene.add(CRACK);
let crN = -1; const crackPaint = n => { if (n === crN) return; crN = n; const c = crC.getContext('2d'), r = rng(31); c.clearRect(0, 0, 512, 512); c.lineCap = 'round'; c.lineJoin = 'round';
  for (let k = 0; k < n; k++) { const arms = 4 + k * 2; for (let i = 0; i < arms; i++) { const a = r() * Math.PI * 2; let x = 256, y = 256; const L = 40 + k * 38 + r() * 30; c.beginPath(); c.moveTo(x, y);
      for (let s = 0; s < 5; s++) { x += Math.cos(a + (r() - .5) * .7) * L / 5; y += Math.sin(a + (r() - .5) * .7) * L / 5; c.lineTo(x, y); } c.strokeStyle = 'rgba(10,10,14,.92)'; c.lineWidth = 5 - k * .5; c.stroke(); c.strokeStyle = 'rgba(230,236,245,.5)'; c.lineWidth = 1.2; c.stroke(); } }
  if (n > 0) { c.fillStyle = 'rgba(8,8,12,.8)'; c.beginPath(); c.arc(256, 256, 10 + n * 6, 0, 7); c.fill(); } crT.needsUpdate = true; };
const NBR = CB.root.children.filter(m => m.isMesh && Math.abs(m.position.x - (X4 + 2.2)) < .05 && m.position.y > 3.4);   // the next +Y cell (box + bunk): hidden for the s001 side shot
RESETS.push(() => { for (const m of NBR) m.visible = true; MIR.rt.visible = MIR.frame.visible = MIR.crack.visible = true; CRACK.visible = false; TV.visible = true; CAL.visible = true; MIR.visible = true; CAL_TOP.rotation.set(Math.PI / 2, 0, 0); CAL_TOP.position.set(0, .02, .22); CAL_TOP.visible = true; });
// the planted palm in a rotated body (push-ups): world point -> root-local target for a root pitched forward about X by -th
const pitchLocal = (root, th, v, sc) => { const d = v.clone().sub(root).divideScalar(sc); const c = Math.cos(th), s = Math.sin(th); return [d.x, d.y * c - d.z * s, d.y * s + d.z * c, 1]; };
// ---------------------------------------------------------------- s001 (0-1.5) one-arm push-ups so fast the body blurs; the plate cracks push by push; push off, land standing
SH.c08_s001 = (T, u) => {
  CB.night(T, { kael: .3, cell: 2.2 }); CB.tallyFresh(null);
  const root = V3(X4 + .07, 3.42, 0), palm = V3(X4 + .27, 4.74, 0), PUSH = [.06, .3, .54, .78, .98], tOff = 1.1, tLand = 1.3;
  // th: body pitch from vertical (1.16 arm straight .. 1.33 chest near the floor); each push is a fast drop and a snap up
  let th = 1.16, n = 0; for (const tp of PUSH) if (u >= tp) n++;
  for (const tp of PUSH) { const q = (u - tp) / .2; if (q >= 0 && q < 1) th = 1.16 + .17 * Math.sin(Math.PI * Math.min(1, q * 1.25)) ** 1.5; }
  const off = ss((u - tOff) / (tLand - tOff));
  if (u < tOff) {
    use(K, root.x, root.y, Math.PI / 2, [[0, tkAt(0, { hz: .97, lean: 0, hp: -.35, LF: [0, .09], RF: [0, -.09], LH: [-.12, .14, .98], cL: .9, cR: .4, wR: pitchLocal(root, th, palm.clone().add(V3(0, 0, .03)), K.scale) })]]);
    K.root.rotation.x = -th; K.motion = false;
  } else {   // the push-off: the body swings up round the feet and lands standing, a small hop
    const th2 = 1.16 * (1 - off), hop = .22 * Math.sin(Math.PI * clamp((u - tOff) / (tLand - tOff + .05), 0, 1));
    use(K, root.x, root.y + .55 * off, Math.PI / 2, [[0, tkAt(0, { hz: .97 - .1 * off, lean: .05, hp: -.35 * (1 - off), LF: [0, .11], RF: [0, -.11], LH: [.05, .23, .8], RH: [.2 * (1 - off), -.24, 1.1 - .35 * off], cL: .5, cR: .5 })]], hop);
    K.root.rotation.x = -th2; K.motion = false;
  }
  K.face = Object.assign(KF.sample(T), { e: 'normal', b: 'level', m: 'dash' });
  crackPaint(n); CRACK.visible = n > 0; CRACK.position.set(palm.x, palm.y, .004);
  const push = ss(u / 1.5);
  for (const m of NBR) m.visible = false;
  lookF(V3(-.75 - .2 * push, 4.95, .32 + .03 * push), V3(X4 - .15, 4.3, .45 + .3 * off), 31 + 5 * push);
  const yr = wt('ninetynine', .2) || .55;
  return { set: 'corr', collision: { disableFloorClamp: true, ignoreBounds: true }, speed: .3,
    after: () => {
      for (const tp of PUSH) { const q = u - tp; if (q > 0 && q < .2) { const c = proj(palm); speedLines(1 - q / .2, c[0], c[1] - 80 * PX, Math.floor(tp * 100)); smear(0, -24 * PX * (1 - q / .2), 6); } }
      for (const tp of PUSH) { const q = u - tp - .1; if (q > 0 && q < .12) { const c = proj(palm); hitSpark(c[0], c[1], q, .65, 7); } }
      chalk('YEAR 99', .3, .2, 92, 1, -.04, ss((u - yr) / .45));
      if (u > tOff && u < tLand + .05) { const c = proj(K.W.hc); speedLines(.7, c[0], c[1], 7); }
      whipVert(ss((u - 1.38) / .12), -1);
    } };
};
// ---------------------------------------------------------------- s002 (1.5-4.09) two clocks: the Earth feed barely moves, the guard calendar flips so fast the pages tear off; he catches one blind
const PAGE_N = 18;
SH.c08_s002 = (T, u) => {
  CB.night(T, { kael: .25, cell: 1.4 }); CB.tallyFresh(null);
  const tFive = wt('five', 1.5) - 1.5, tCatch = 1.55, kp = V3(X4 + .02, 3.58, 0), catchPt = V3(X4 - .2, 3.32, 1.62);
  tvPaint(T, u > tFive + .1 ? 'APR 04' : 'APR 03', decay(u - tFive - .1, 1, 6)); TV.glow.intensity = 3.2 * (1 + .1 * Math.sin(T * 40));
  CAL.light.intensity = 6;
  // the top sheet flips up and tears off every .14 s; the torn pages swirl down the corridor; one comes through the bars edge-on into his hand
  const per = .14, flipQ = (u % per) / per, idx = Math.floor(u / per);
  CAL_TOP.material.map = CAL_T[idx % CAL_T.length]; CAL_UNDER.material.map = CAL_T[(idx + 1) % CAL_T.length]; CAL_TOP.rotation.set(Math.PI / 2 + 2.6 * eo(flipQ), 0, 0); CAL_TOP.material.opacity = 1;
  const calW = CAL.position.clone();
  for (let i = 0; i < PAGE_N; i++) { const t0 = .1 + i * .12, q = u - t0; const P = PAGES[i]; if (q < 0) continue; P.visible = true; P.material.map = CAL_T[(i + 3) % CAL_T.length];
    const r = rng(40 + i), side = r() - .5, life = 1.3 + r() * .6, k = clamp(q / life, 0, 1);
    if (i === 6) {   // the caught page: a straight edge-on flight between two bars into his hand
      const q2 = clamp(q / (tCatch - t0), 0, 1), p = calW.clone().add(V3(0, .1, .1)).lerp(catchPt, eo(q2)); p.z += .25 * Math.sin(Math.PI * q2);
      if (u >= tCatch) { P.visible = false; continue; } P.position.copy(p); P.rotation.set(Math.PI / 2, 0, Math.PI / 2 + 8 * q2 * (1 - q2)); P.scale.setScalar(.7); continue; }
    const p = calW.clone().add(V3(side * 2.4 * k + Math.sin(q * 6 + i) * .3, .2 + 2.3 * k, .3 + .6 * Math.sin(Math.PI * k) - 1.6 * k * k));
    P.position.copy(p); P.rotation.set(q * (5 + 3 * r()), q * (3 + 2 * r()), q * 4); P.scale.setScalar(.75); P.visible = k < 1 && p.y < 2.85; }
  const hand = u >= tCatch - .06;
  const base = { hz: .9, hp: .02, LH: [.04, .23, .7], cL: .4, cR: .4 };
  use(K, kp.x, kp.y, -Math.PI / 2, [[0, standP({ ...base, RH: [.05, -.23, .71] })], [tCatch - .1, standP({ ...base, RH: [.05, -.23, .72] })], [tCatch - .02, standP({ ...base, wR: wtgt(K, catchPt).slice(0, 3).concat(1), cR: .95 }), 'snap'], [tCatch + .5, standP({ ...base, wR: wtgt(K, catchPt.clone().add(V3(.08, .1, -.12))).slice(0, 3).concat(1), cR: .95 }), 'io']]);
  K.face = Object.assign(KF.sample(T), { e: 'normal', b: 'level', m: 'dash' }); K.live = { gaze: [0, 0] };
  const cp = V3(X4 + .02, 5.38, 1.5);
  lookF(cp, V3(X4 - .1, 1.0, 1.42), 31);
  return { set: 'corr', collision: { allowCollisionPairs: [] },
    post: () => { if (hand) { const P = PAGES[6]; P.visible = true; P.position.copy(K.W.wrR).add(V3(0, -.02, .04)); P.rotation.set(Math.PI / 2 - .3, 0, .2); P.scale.setScalar(.6); } },
    after: () => {
      const tvP = proj(TV.position.clone().add(V3(0, 0, .45))), caP = proj(calW.clone().add(V3(0, 0, .5)));
      const ch = ss((u - tFive + .2) / .35);
      if (ch > 0) { g.save(); g.globalAlpha = ch; g.strokeStyle = 'rgba(250,248,240,.95)'; g.lineWidth = 4 * PX; g.setLineDash([14 * PX, 9 * PX]); g.beginPath(); g.moveTo(w * .5, h * .08); g.lineTo(w * .5, h * .9 * ch); g.stroke(); g.restore(); }
      chalk('EARTH: < 5 YRS', .25, .12, 50, 1, -.03, ch); chalk('HERE: 99 YRS', .75, .12, 50, 1, .03, ss((u - tFive) / .35));
      if (u > tCatch - .02 && u < tCatch + .1) { const c = proj(catchPt); hitSpark(c[0], c[1], u - tCatch + .02, .65, 6); }
      // out: the pages fly at the lens (particle wipe of paper)
      const pw = ss((u - 2.15) / .44); if (pw > 0) { const r = rng(7); for (let i = 0; i < 26; i++) { const k = clamp(pw * 1.3 - r() * .3, 0, 1); if (k <= 0) continue; const x = w * (.5 + (r() - .5) * 1.6 * k), y = h * (.5 + (r() - .5) * 1.2 * k), s = (40 + 520 * k * k) * PX * (.6 + r() * .6);
        g.save(); g.translate(x, y); g.rotate((r() - .5) * 3 * k); g.fillStyle = '#efe7d4'; g.fillRect(-s / 2, -s * .6, s, s * 1.2); g.fillStyle = '#c8201a'; g.fillRect(-s / 2, -s * .6, s, s * .22); g.strokeStyle = '#0E1015'; g.lineWidth = 3 * PX; g.strokeRect(-s / 2, -s * .6, s, s * 1.2); g.restore(); } }
    } };
};
// ---------------------------------------------------------------- s003 (4.09-6.49) insert: he crushes the page and it turns to powder; the ghost of his thin Part 4 arm over the forearm
SH.c08_s003 = (T, u) => {
  CB.night(T, { kael: .25, cell: 2.4 }); CB.tallyFresh(null);
  const kp = V3(X4 - .02, 3.86, 0), tCrush = .55, tPow = .85, tGhost = Math.min(1.3, wt('century', 4.09) - 4.09 - .5);
  const grip = ss((u - tCrush) / .25), handP = V3(X4 - .08, 3.44, 1.42);
  use(K, kp.x, kp.y, -Math.PI / 2, [[0, standP({ hz: .9, LH: [.05, .23, .71], wR: wtgt(K, handP), cR: .25 })], [tCrush, standP({ hz: .9, LH: [.05, .23, .71], wR: wtgt(K, handP), cR: .3 })], [tCrush + .2, standP({ hz: .9, LH: [.05, .23, .71], wR: wtgt(K, handP.clone().add(V3(0, .01, -.01))), cR: 1 }), 'snap'],
    [tPow + .6, standP({ hz: .9, LH: [.05, .23, .71], wR: wtgt(K, handP.clone().add(V3(0, .01, -.01))), cR: .55, wfR: .15 }), 'io']]);
  K.face = 'normal, level, dash';
  lookF(V3(X4 + .52, 3.16, 1.3), handP.clone().add(V3(-.05, .05, .03)), 40);
  return { set: 'corr', collision: {},
    post: () => { const P = PAGES[6]; P.visible = u < tPow; P.material.map = CAL_T[1]; P.position.copy(K.W.wrR).add(V3(0, -.05, .02)); P.rotation.set(Math.PI / 2 - .2, .3 * grip, .4); P.scale.set(.55 * (1 - .75 * grip), .55 * (1 - .55 * grip), .55); },
    after: () => {
      // powder: grey-white dust pouring out of the fist and drifting toward the mirror side (+X)
      if (u > tPow) { const c = proj(K.W.wrR), r = rng(3), q = u - tPow; g.save(); for (let i = 0; i < 140; i++) { const d = r(), a = r(); const age = q - d * .6; if (age < 0) continue;
          const x = c[0] + (-.4 + a * .8) * 60 * PX + age * (120 + 260 * r()) * PX, y = c[1] + age * (70 + 120 * r()) * PX - age * age * 60 * PX; g.fillStyle = `rgba(225,222,212,${Math.max(0, .85 - age * .55)})`; g.beginPath(); g.arc(x, y, (1.2 + 2.2 * r()) * PX * (1 + age), 0, 7); g.fill(); } g.restore();
        if (q < .14) { const c2 = proj(K.W.wrR); hitSpark(c2[0], c2[1], q, .65, 9); } }
      // the ghost: his thin Part 4 forearm (half the width) laid over the real one, white outline
      const gk = ss((u - tGhost) / .3) * (1 - ss((u - 2.1) / .2)); if (gk > 0) { const a = proj(K.W.elR), b = proj(K.W.wrR), dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
        const r1 = proj(K.W.elR.clone().add(V3(0, 0, .03))), wid = Math.abs(r1[1] - a[1]) * .75 + 6 * PX; g.save(); g.globalAlpha = gk; g.strokeStyle = '#ffffff'; g.lineWidth = 3.2 * PX; g.shadowColor = 'rgba(255,255,255,.8)'; g.shadowBlur = 10 * PX; g.lineCap = 'round';
        for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(a[0] + nx * wid * sd, a[1] + ny * wid * sd); g.lineTo(b[0] + nx * wid * .7 * sd, b[1] + ny * wid * .7 * sd); g.stroke(); }
        g.beginPath(); g.arc(b[0], b[1], wid * .9, 0, 7); g.stroke(); g.restore(); }
      whipSide(ss((u - 2.25) / .15), 1);
    } };
};
// ---------------------------------------------------------------- s004 (6.49-8.93) the mirror's point of view (shot through the glass; the crack drawn on the lens):
// he lifts his intake photo beside his face, turning it; on "exactly the same" one white jaw outline traces his face and the photo; they match
const MIRW = () => MIR.getWorldPosition(V3());
function mirrorPOV(T) { MIR.rt.visible = MIR.frame.visible = MIR.crack.visible = false; MIR.light.intensity = 9; }
function crackOnLens(a = 1) { g.save(); g.globalAlpha = a; g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 2.4 * PX; g.shadowColor = 'rgba(255,255,255,.7)'; g.shadowBlur = 6 * PX; const r = rng(5); let x = w * .56; g.beginPath(); g.moveTo(x, 0); for (let y = 0; y <= h; y += h / 14) { x = w * .56 + (r() - .5) * 14 * PX; g.lineTo(x, y); } g.stroke();
  for (let k = 0; k < 5; k++) { const y0 = h * (.1 + .2 * k); g.beginPath(); g.moveTo(w * .56, y0); g.lineTo(w * .56 + (r() - .5) * 200 * PX, y0 + (r() - .5) * 90 * PX); g.stroke(); } g.restore(); }
const photoAt = (u, tw) => { PHOTO.visible = true; PHOTO.rotation.set(0, 0, Math.PI / 2 + tw); };   // the card faces +X (the mirror)
SH.c08_s004 = (T, u) => {
  CB.night(T, { kael: .2, cell: 1.3 }); CB.tallyFresh(null); mirrorPOV(T);
  const mw = MIRW(), kp = V3(mw.x - .62, mw.y - .04, 0), tSame = wt('exactly', 6.49) - 6.49;
  const ph = V3(mw.x - .44, mw.y + .21, 1.6);
  use(K, kp.x, kp.y, 0, [[0, standP({ hz: .9, hp: .02, RH: [.05, -.23, .71], wL: wtgt(K, ph.clone().add(V3(-.04, 0, -.16))), cL: .75 })], [.6, standP({ hz: .9, hp: .02, hyw: .05, RH: [.05, -.23, .71], wL: wtgt(K, ph.clone().add(V3(-.04, 0, -.1))), cL: .75 }), 'io'], [2.2, standP({ hz: .9, hp: .02, hyw: .02, RH: [.05, -.23, .71], wL: wtgt(K, ph.clone().add(V3(-.04, 0, -.11))), cL: .75 }), 'io']]);
  K.face = { e: 'normal', b: 'level', m: 'dash' }; K.live = { gaze: [0, 0], blink: 0 };
  const push = ss(u / 2.44);
  lookF(V3(mw.x + .3 - .25 * push, mw.y + .08, 1.62), V3(kp.x, mw.y + .1, 1.58), 32 + 8 * push);
  const tw = .4 * Math.sin(u * 1.6) * (1 - ss((u - tSame + .3) / .3));
  return { set: 'corr', collision: {},
    post: () => { photoAt(u, tw); PHOTO.position.copy(K.W.wrL).add(V3(.03, 0, .11)); },
    after: () => {
      crackOnLens(.9);
      const k = ss((u - tSame) / .5); if (k > 0) { const hc = K.o.head.getWorldPosition(V3()), c = proj(hc), R = Math.abs(proj(hc.clone().add(V3(0, 0, R_HEAD * K.scale * 1.02)))[1] - c[1]);
        const pcW = PHOTO.getWorldPosition(V3()), pc = proj(pcW.clone().add(V3(0, 0, .009))), pR = Math.abs(proj(pcW.clone().add(V3(0, 0, .009 + .029)))[1] - pc[1]);
        const jaw = (x, y, r2) => { g.save(); g.strokeStyle = '#ffffff'; g.lineWidth = 3 * PX; g.shadowColor = 'rgba(255,255,255,.8)'; g.shadowBlur = 10 * PX; g.beginPath(); g.arc(x, y, r2, Math.PI * .15, Math.PI * .15 + Math.PI * .7 * k); g.stroke(); g.restore(); };
        jaw(c[0], c[1], R); jaw(pc[0], pc[1], pR);
        if (k > .95) { g.save(); g.strokeStyle = 'rgba(255,255,255,.7)'; g.setLineDash([8 * PX, 6 * PX]); g.lineWidth = 2 * PX; g.beginPath(); g.moveTo(c[0] + R * .6, c[1] + R * .8); g.lineTo(pc[0] - pR * .6, pc[1] + pR * .8); g.stroke(); g.restore(); } }
    } };
};
SH.c08_s004.photo = true;
// ---------------------------------------------------------------- s005 (8.93-11.22) split: the photo eyes (scared) left, his eyes through the mirror (calm, unblinking) right;
// the crack is the seam; on "someone else" (the heartbeat) he flicks the photo away and it spins into the dark
const s005half = side => (T, u) => {
  CB.night(T, { kael: .2, cell: 1.3 }); CB.tallyFresh(null); mirrorPOV(T);
  const mw = MIRW(), kp = V3(mw.x - .62, mw.y - .04, 0), tFlick = wt('else', 8.93) - 8.93 + .05;
  const ph = V3(mw.x - .44, mw.y + .26, 1.6);
  use(K, kp.x, kp.y, 0, [[0, standP({ hz: .9, RH: [.05, -.23, .71], wL: wtgt(K, ph.clone().add(V3(-.04, 0, -.11))), cL: .75 })], [tFlick - .05, standP({ hz: .9, RH: [.05, -.23, .71], wL: wtgt(K, ph.clone().add(V3(-.07, .02, -.11))), cL: .8 })], [tFlick + .08, standP({ hz: .9, RH: [.05, -.23, .71], wL: wtgt(K, ph.clone().add(V3(-.12, .22, .0))), cL: .1, wfL: -.6 }), 'snap'], [tFlick + .6, standP({ hz: .9, RH: [.05, -.23, .71], LH: [.08, .25, .8], cL: .4 }), 'io']]);
  K.face = { e: 'normal', b: 'level', m: 'dash' }; K.live = { gaze: [0, 0], blink: 0 };
  return { set: 'corr', collision: {},
    post: () => { photoAt(u, 0); const p0 = K.W.wrL.clone().add(V3(.03, 0, .11));
      if (u < tFlick) PHOTO.position.copy(p0); else { const q = u - tFlick; PHOTO.position.copy(ph.clone().add(V3(-.1, .12, .02))).add(V3(-.5 * q, 1.5 * q, .2 * q - 1.3 * q * q)); PHOTO.rotation.set(9 * q, 3 * q, Math.PI / 2 + 14 * q); }
      if (side === 0) { const pc = (u < tFlick ? p0 : ph.clone().add(V3(-.1, .12, .02))).clone().add(V3(0, 0, .016)); lookF(pc.clone().add(V3(.2, 0, 0)), pc, 58); }
      else { const e = K.o.head.getWorldPosition(V3()).add(V3(.18, 0, .012)); lookF(V3(mw.x + .02, e.y, e.z), e, 34); } } };
};
SH.c08_s005 = (T, u) => s005half(0)(T, u);
SH.c08_s005.split = [s005half(0), s005half(1)];
SH.c08_s005.photo = true;
SH.c08_s005.after = (T, u) => {
  // the mirror crack runs exactly along the seam
  g.save(); g.strokeStyle = '#ffffff'; g.lineWidth = 3 * PX; g.shadowColor = 'rgba(255,255,255,.9)'; g.shadowBlur = 8 * PX; g.beginPath(); const r = rng(5); let x = w / 2; g.moveTo(x, 0); for (let y = 0; y <= h; y += h / 14) { x = w / 2 + (r() - .5) * 8 * PX; g.lineTo(x, y); } g.stroke();
  for (let k = 0; k < 4; k++) { const y0 = h * (.15 + .22 * k); g.beginPath(); g.moveTo(w / 2, y0); g.lineTo(w / 2 + (r() - .2) * 90 * PX, y0 + (r() - .5) * 60 * PX); g.stroke(); } g.restore();
  const tBeat = wt('else', 8.93) - 8.93; const hb = decay(u - tBeat, 1, 7); if (hb > 0) { g.save(); g.fillStyle = `rgba(0,0,0,${.35 * hb})`; g.fillRect(0, 0, w, h); g.restore(); }
};
