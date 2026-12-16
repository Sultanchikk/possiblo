// tartarus c06 block A (included by scenes/tartarus_c06.js): s001-s005.
// Marks (sets/junk_corner.js): table centre TB (.2, 2.2); seats kael (-1.3, 1.85, .6), kirito (-.45, 1.2, .5), lyra (.95, 1.2, .5), nox (1.25, 2.4, .45);
// the terminal at (1.8, 3.0) facing (-.55, -.84); the pipe POST at (-2.05, 1.0) (the paste splats on it in s001).
// listener life: alternate two poses every ~1.6 s across the whole chunk (absolute keys; a held pose keeps breathing in MOTION)
const lifeKeys = (f, seed) => { const K2 = []; for (let t = 0, i = 0; t < 108; t += 1.3 + .7 * tkHash01(i + seed), i++) K2.push([t, f(i % 2 ? 1 : -1), 'io']); return K2; };
const kSit = (e = {}) => sitP(SEAT.kirito.z, 1, { RH: [.3, -.18, .6], LH: [.3, .18, .58], ...e });
const kaelSitC = (e = {}) => sitP(SEAT.kael.z, KA.scale, { lean: .2, hp: .2, LF: [.36, .14], RF: [.36, -.14], ...e });
const lyraSit = (e = {}) => sitP(SEAT.lyra.z, LY.scale, e);
const noxSit = (e = {}) => sitP(SEAT.nox.z, NX.scale, e);
const seatAt = (a, k, yaw, keys) => use(a, SEAT[k].x, SEAT[k].y, yaw ?? seatYaw(k), keys);
// the four at the crates: Kirito, Kael, Lyra, Nox in their base sit poses (used by several shots)
function crew(T, o = {}) {
  seatAt(K, 'kirito', null, o.K || [[0, kSit()]]); K.face = KF.sample(T);
  seatAt(KA, 'kael', null, o.KA || lifeKeys(t => kaelSitC({ lean: .2 + .04 * t, hyw: .1 * t }), 3)); KA.face = o.kaFace || 'normal, frown, grim'; KA.live = { blink: blinkAt(T, 2), gaze: [.2, -.1] };
  seatAt(LY, 'lyra', null, o.LY || lifeKeys(t => lyraSit({ hp: .05 * t, hyw: .12 * t, RH: [.3, -.2, .55 + .04 * t] }), 7)); LY.face = o.lyFace || 'normal, level, smirk'; LY.live = { blink: blinkAt(T, 4) };
  seatAt(NX, 'nox', o.nxYaw, o.NX || [[0, noxSit()]]); NX.face = o.nxFace || 'normal, level, dash'; NX.live = { blink: blinkAt(T, 6) };
}
// ---------------------------------------------------------------- s001 (0-1.54) the four on the crates; Lyra flicks paste, Kirito tilts without looking, it splats on the pipe
SH.c06_s001 = (T, u) => {
  const tFlick = .28, tPass = .5, tSplat = .66;
  const kp = SEAT.kirito, head = V3(kp.x + .1, kp.y + .12, 1.32), from = V3(SEAT.lyra.x - .22, SEAT.lyra.y + .05, 1.0), splat = V3(POST.position.x + .075, 1.06, 1.24);
  const Kk = [[0, kSit({ RH: [.32, -.1, .72], cR: .7 })], [tPass - .12, kSit({ RH: [.32, -.1, .72], cR: .7 })], [tPass - .04, kSit({ RH: [.32, -.1, .72], cR: .7, hr: -.38, hyw: .05 }), 'snap'], [tPass + .18, kSit({ RH: [.32, -.1, .72], cR: .7, hr: -.3 })], [tPass + .5, kSit({ RH: [.32, -.1, .72], cR: .7, hr: 0 }), 'out']];
  const flick = [[0, lyraSit({ RH: [.32, -.12, .75], cR: .6, LH: [.25, .2, .62] })], [tFlick - .14, lyraSit({ RH: [.2, -.18, .9], cR: .9, LH: [.25, .2, .62], wfR: .6 })], [tFlick, lyraSit({ RH: [.42, -.05, .95], cR: .2, LH: [.25, .2, .62], wfR: -.5 }), 'snap'], [tFlick + .5, lyraSit({ RH: [.38, -.08, .85], cR: .3, LH: [.25, .2, .62] }), 'out']];
  const bend = k => kaelSitC({ LH: [.34, .05 - .03 * k, .82 + .04 * k], RH: [.34, -.07 + .03 * k, .82 + .04 * k], cL: .95, cR: .95, wfL: .3 * k, wfR: -.3 * k, hp: .25 + .05 * k });
  const nxEat = T < .7 ? noxSit({ RH: [.12, -.06, .95], cR: .9 }) : noxSit({ RH: [.28, -.14, .7], cR: .9 });
  crew(T, { K: Kk, LY: flick, KA: [[0, bend(0)], [.6, bend(1), 'io'], [1.3, bend(.2), 'io']], NX: [[0, noxSit({ RH: [.28, -.14, .7], cR: .9 })], [.35, noxSit({ RH: [.1, -.06, .96], cR: .9 }), 'io'], [.9, noxSit({ RH: [.28, -.14, .72], cR: .9 }), 'io']], lyFace: 'normal, level, smirk', kaFace: 'normal, level, dash' });
  K.face = Object.assign(KF.sample(T), {});
  // the blob: a slight arc past his ear to the pipe, then the splat
  const path = q => from.clone().lerp(splat, q).add(V3(0, 0, .12 * Math.sin(Math.PI * q)));
  const qPass = from.distanceTo(head) / from.distanceTo(splat), q = (T - tFlick) / (tSplat - tFlick) ;
  BLOB.visible = T > tFlick && T < tSplat; if (BLOB.visible) { BLOB.position.copy(path(clamp(q, 0, 1))); BLOB.scale.set(1.3, .85, .85); }
  SPLAT.visible = T >= tSplat; if (SPLAT.visible) { SPLAT.position.copy(splat).add(V3(.002, 0, 0)); SPLAT.rotation.set(0, Math.PI / 2, 0); SPLAT.scale.setScalar(.5 + .5 * eo((T - tSplat) / .1)); }
  lookF(V3(1.05, 3.85, 2.05), V3(-.45, 1.35, .85), 29.4);
  return { set: 'junk', post: () => {
      SPOON.visible = true; SPOON.position.copy(KA.W.wrL.clone().lerp(KA.W.wrR, .5)); SPOON.rotation.set(0, 0, .3 + .5 * ss(T / 1.3));
      BOWL.visible = true; BOWL.position.set(SEAT.kael.x + .35, SEAT.kael.y + .05, .68); BREAD.visible = true; BREAD.position.copy(NX.W.wrR).add(V3(0, 0, .04));
      CUP.visible = true; CUP.position.set(SEAT.lyra.x - .3, SEAT.lyra.y + .35, .06); },
    after: () => { JC.light(T, { holo: .15 });
      if (T > tFlick + .04) { const pts = []; for (let i = 0; i <= 24; i++) { const qq = i / 24; if (qq > clamp(q, 0, 1)) break; pts.push(proj(path(qq))); }   // the outline ghost of the path, missing his head by a finger
        g.save(); g.setLineDash([10 * PX, 7 * PX]); g.lineWidth = 3 * PX; g.strokeStyle = `rgba(255,255,255,${.85 * (1 - ss((T - 1.2) / .3))})`; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); g.restore(); }
      if (T > tSplat && T < tSplat + .2) { const c = proj(splat); hitSpark(c[0], c[1], T - tSplat, .25, 11); } } };
};
// ---------------------------------------------------------------- s002 (1.54-3.93) cell 417 at night: among the tally marks a circle for Earth; one "?" per year fans out round it; push into the last
const QC = document.createElement('canvas'); QC.width = QC.height = 1024; const QT = new THREE.CanvasTexture(QC); QT.colorSpace = THREE.SRGBColorSpace;
const QPLANE = new THREE.Mesh(new THREE.PlaneGeometry(.9, .9), new THREE.MeshBasicMaterial({ map: QT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); scene.add(QPLANE); QPLANE.visible = false;
let qN = -1; const qPaint = (n, part) => { const key = n + ':' + part.toFixed(2); if (key === qN) return; qN = key; const c = QC.getContext('2d'); c.clearRect(0, 0, 1024, 1024); c.lineCap = 'round'; c.lineJoin = 'round';
  c.strokeStyle = 'rgba(250,250,245,.95)'; c.lineWidth = 9; c.beginPath(); c.arc(512, 512, 70, 0, 7); c.stroke(); c.fillStyle = 'rgba(90,150,255,.9)'; c.beginPath(); c.arc(512, 512, 30, 0, 7); c.fill();   // the blue dot of Earth in its circle
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + i / 26 * Math.PI * 2, rr = 200 + (i % 2) * 40, last = i === n - 1, k = last ? part : 1; c.save(); c.translate(512 + Math.cos(a) * rr, 512 + Math.sin(a) * rr); c.rotate(a + Math.PI / 2 + (tkHash01(i) - .5) * .4);
    c.font = '900 96px "DejaVu Sans", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 7; c.strokeStyle = 'rgba(250,250,245,.95)'; c.save(); c.beginPath(); c.rect(-60, -60, 120, 120 * k); c.clip(); c.strokeText('?', 0, 0); c.restore(); c.restore(); }
  QT.needsUpdate = true; };
SH.c06_s002 = (T, u) => {
  CB.night(T, { kael: .4, cell: 1.6 }); CB.tallyFresh(null);
  const n = Math.min(26, 1 + Math.floor(25 * eo(u / 1.9))), part = u < 1.9 ? ((u / 1.9 * 25) % 1) : clamp((u - 1.9) / .35, 0, 1);
  qPaint(n, part); const wallC = V3(CB.x417 - .1, 5.58, 1.35); QPLANE.visible = true; QPLANE.position.copy(wallC); QPLANE.rotation.set(Math.PI / 2, 0, 0);
  const a = -Math.PI / 2 + (n - 1) / 26 * Math.PI * 2, rr = (200 + ((n - 1) % 2) * 40) / 1024 * .9, last = wallC.clone().add(V3(-Math.cos(a) * rr, 0, -Math.sin(a) * rr));
  // only his hand with the spoon in frame: Kirito stands at the wall, the spoon tip on the last "?"
  const kp = V3(wallC.x + .32, 5.17, 0); use(K, kp.x, kp.y, Math.PI / 2 + .35, [[0, standP({ hz: .88, lean: .1, wR: [0, 0, 0, 0], LH: [.06, .23, .72] })]]); K.face = 'idle';
  const push = ss(u / 2.39);
  const tip = last.clone().add(V3(.012 * Math.sin(T * 26), -.02, .012 * Math.cos(T * 26)));
  KEYS.K = [[0, standP({ hz: .88, lean: .1, wR: wHand(K, tip.clone().add(V3(.04, -.15, -.03))), cR: .9, LH: [.06, .23, .72] })]];
  lookF(lv(V3(wallC.x - .25, 4.35, 1.3), last.clone().add(V3(-.12, -.5, 0)), push), lv(wallC.clone().add(V3(-.15, 0, -.05)), last, push), lerp(30, 40, push));
  return { set: 'corr', post: () => { SPOON.visible = true; SPOON.position.copy(K.W.wrR.clone().lerp(tip, .55)); SPOON.lookAt(tip); } };
};
// ---------------------------------------------------------------- s003 (3.93-6.91) memory flash: the allocation hologram from Part 2 in white lines; beads scatter into sparks
SH.c06_s003 = (T, u) => {
  scene.background = hex('#05070c'); scene.fog = null; const sc = clamp((u - 2.45) / .5, 0, 1);
  const drift = ss(u / 2.98); lookF(HS0.clone().add(V3(lerp(.6, .2, drift), lerp(-5.6, -5.0, drift), 1.4)), HS0.clone().add(V3(0, 0, .3)), 32);
  hsAlloc(T, { scatter: sc }); tkLook('#ffffff', [.5, .5, .5]);
  return { set: 'holo', noFinish: true, after: () => { holoGlow(0.45); glitch(T, .8 + sc); if (sc > 0) { const r = rng(9); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 160; i++) { const x = w * (.2 + .6 * r()) + (r() - .5) * w * sc, y = h * (.3 + .4 * r()) + (r() - .5) * h * sc * .8; g.fillStyle = `rgba(200,250,255,${(1 - sc) * .9})`; g.fillRect(x, y, 3 * PX, 3 * PX); } g.restore(); } } };
};
// ---------------------------------------------------------------- s004 (6.91-10.43) Nox pounds the ancient terminal: twice, the second boots it with a cough of dust; the cube glows in its side; "YEAR 26" on his crate
const TERM_POUND = [7.55, 8.25];
SH.c06_s004 = (T, u) => {
  const ny = yawTo(SEAT.nox, V3(1.8, 3.0, 0)), top = V3(1.66, 2.86, 1.1);
  const tp = (k) => wHand(NX, top.clone().add(V3(0, 0, k)));
  stage(NX, SEAT.nox.x, SEAT.nox.y, ny); const base = noxSit({ lean: .22, LH: [.3, .18, .62] });
  const NXk = [[0, base]];
  for (const tc of TERM_POUND) NXk.push([tc - .4, { ...base, cR: 1 }], [tc - .14, { ...base, wR: tp(.1), cR: 1, lean: .1 }, 'out'], [tc, { ...base, wR: tp(.0), cR: 1, lean: .3 }, 'snap'], [tc + .3, { ...base, wR: tp(.08), cR: 1, lean: .26 }, 'out']);
  NXk.push([TERM_POUND[1] + .9, base, 'io']);
  use(NX, SEAT.nox.x, SEAT.nox.y, ny, NXk); NX.face = T < TERM_POUND[1] ? 'normal, frown, dash' : 'wide, raised, o'; NX.live = { blink: blinkAt(T, 6) };
  JC.yearDecal.visible = true;
  const on = T > TERM_POUND[1] + .12; JC.term(on ? [{ t: 'HX-OS 0.9  (c) 2... ' }, { t: '> mount cube' }, { t: '> archive?', col: '#ffe08a' }] : [], on ? 1 : 0);
  { const np = V3(SEAT.nox.x, SEAT.nox.y, 0); lookF(np.clone().addScaledVector(leftOf(ny), -1.45).addScaledVector(fwdOf(ny), .45).add(V3(0, 0, 1.3)), np.clone().addScaledVector(fwdOf(ny), .3).add(V3(0, 0, .95)), 30); }
  const hs = hitClock(T, TERM_POUND, .06);
  return { set: 'junk', post: () => { NX.o.cube.visible = false; CUBE.visible = true; CUBE.position.set(1.55, 3.05, .78); CUBE.rotation.set(0, 0, .3); cubePaint(on ? .8 : .3); },
    after: () => { JC.light(T, { holo: 0 }); chalk('YEAR 26', .2, .82, 64, ss((T - 7.1) / .3), 'rgba(250,248,240,', -.05);
      for (const tc of TERM_POUND) if (T > tc && T < tc + .2) { const c = proj(top); hitSpark(c[0], c[1], T - tc, .3, 17); }
      if (T > TERM_POUND[1]) { const q = (T - TERM_POUND[1]) / 1.2; if (q < 1) { const c = proj(top.clone().add(V3(0, 0, .1))); g.save(); for (let i = 0; i < 18; i++) { const a = tkHash01(i) * 6.28, d = (30 + 140 * eo(q)) * PX * (.5 + tkHash01(i + 3)); g.fillStyle = `rgba(200,190,170,${.55 * (1 - q)})`; g.beginPath(); g.arc(c[0] + Math.cos(a) * d, c[1] + Math.sin(a) * d * .6 - 40 * PX * q, (14 + 22 * q) * PX * (.6 + tkHash01(i + 9)), 0, 7); g.fill(); } g.restore(); } } } };
};
// ---------------------------------------------------------------- s005 (10.43-19.71) close on Nox: goggles up, the grin, the grin falls on "mad"; behind him Lyra catches the drone by its fin without looking
SH.c06_s005 = (T, u) => {
  const tSnap = 10.43, tGog = 10.7, tFall = wt('actually', 16) + .1, tCatch = 13.2, tTurn = 13.8;
  const nPos = V3(SEAT.nox.x, SEAT.nox.y, 0), ny = yawTo(nPos, V3(-.4, 1.3, 0));
  const base = noxSit({ lean: .08, hp: -.05 });
  use(NX, nPos.x, nPos.y, ny, [[0, base], [tGog - .15, { ...base, RH: [.2, -.1, 1.15], cR: .4 }], [tGog + .2, { ...base, RH: [.12, -.06, 1.42], cR: .3, hp: -.15 }, 'snap'], [tGog + .6, { ...base, RH: [.28, -.16, .7] }, 'out'],
    [tFall - .1, { ...base, LH: [.28, .14, .75], RH: [.28, -.14, .75] }], [tFall + .3, { ...base, hp: .12, lean: .14, LH: [.3, .1, .62], RH: [.3, -.1, .62] }, 'io'], [19.7, { ...base, hp: .1, lean: .15, LH: [.3, .1, .62], RH: [.3, -.1, .62] }]]);
  NX.face = T < tGog + .2 ? 'normal, raised, dash' : T < tFall ? 'happy, raised, smile' : 'normal, sad, dash';
  NX.live = { open: mouthOpen('nox', T), blink: blinkAt(T, 6), goggles: T < tGog + .1 ? 1 : 0, ears: T < tFall ? 0 : .5 * ss((T - tFall) / .6) };
  // Lyra behind him: leans on the scrap stand, cup in her left hand; her right hand snaps up and catches the drone's fin without a look, turns it to the wall
  const lp = V3(2.55, 3.35, 0), lyaw = yawTo(lp, V3(1.0, 1.6, 0));
  const dronePath = t => t < tCatch ? V3(lerp(3.4, 2.6, (t - 10.43) / (tCatch - 10.43)), 2.95, 1.38 + .04 * Math.sin(t * 5)) : V3(2.6, 2.95, 1.38);
  const fin = dronePath(Math.min(T, tCatch)).add(V3(0, 0, .26));
  stage(LY, lp.x, lp.y, lyaw); const lb = standP({ hz: .9, lean: -.05, LH: [.25, .15, 1.05], cL: .9, RH: [.05, -.22, .7], LF: [.05, .14], RF: [-.12, -.08] });
  use(LY, lp.x, lp.y, lyaw, [[0, lb], [tCatch - .1, lb], [tCatch, { ...lb, wR: wHand(LY, fin), cR: 1 }, 'snap'], [tTurn, { ...lb, wR: wHand(LY, fin.clone().add(V3(.0, .02, 0))), cR: 1, twist: .2 }, 'out'], [tTurn + .5, { ...lb, wR: wHand(LY, fin.clone().add(V3(.0, .02, 0))), cR: 1, twist: .2 }], [tTurn + .9, lb, 'io']]);
  LY.face = 'normal, level, dash'; LY.live = { blink: blinkAt(T, 4), gaze: [-.5, 0] };
  Object.assign(__DR, { visible: true, pos: T < tTurn + .9 ? dronePath(T) : V3(2.6, 2.95, 1.38), aim: T < tTurn ? V3(-1, -.3, 0) : V3(.2, 1, 0), mood: T < tCatch ? 'calm' : 'grumpy', hover: T < tCatch ? 1 : .2 });
  LY.cup = 'L';
  JC.term([{ t: 'SHIPPING ARCHIVE', col: '#bffaff' }, { t: '· ACCESS GRANTED ·', col: '#9affc8' }, { t: '> 2,114,906 files' }], 1);
  const snap = eo((T - tSnap) / .12), head = V3(nPos.x, nPos.y, .45 + .95 * NX.scale);
  const camP = head.clone().addScaledVector(fwdOf(ny), lerp(1.8, 1.2, snap)).add(V3(0, 0, -.05)).addScaledVector(leftOf(ny), -.5);
  lookF(camP, head.clone().addScaledVector(leftOf(ny), .5).add(V3(0, 0, .1)), lerp(30, 31, snap));
  return { set: 'junk', after: () => { JC.light(T, { holo: 0, lamp: .9 });
      if (T > tCatch && T < tCatch + .15) { const c = proj(fin); hitSpark(c[0], c[1], T - tCatch, .2, 21); }
      if (T > 19.35) { const q = (T - 19.35) / .36, c = proj(JC.termPos()); g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(c[0], c[1], 0, c[0], c[1], w * (.1 + 1.2 * q * q)); gr.addColorStop(0, `rgba(200,255,255,${Math.min(1, q * 1.4)})`); gr.addColorStop(1, 'rgba(120,240,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.restore(); } } };
};
