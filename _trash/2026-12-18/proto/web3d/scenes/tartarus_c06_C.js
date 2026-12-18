// tartarus c06 block C (included by scenes/tartarus_c06.js): s016-s027, the cells trade, her file, the clock, the tally wall.
// Vignettes (built in tartarus_c06.js): POD under VIG (0, -60, 0), bed at local (0, .6), top z .5; PENT at (60, 0, 0), the clinic bed at
// local (.2, .6); CLK at (0, -90, 0) facing -Y. The memory void for s023 sits at MEMO (0, -120, 0).
const lieP = (e = {}) => P({ ...tkNeutral, air: 1, pitch: -1.5, hz: .6, lean: 0, twist: 0, hp: .15, LFa: [0, .1, -.84], RFa: [0, -.1, -.84], LH: [.0, .24, .72], RH: [.0, -.24, .72], cL: .4, cR: .4, idle: .3, ...e });
const POD_BED = VIG.position.clone().add(V3(0, .6, .5)), PENT_BED = PENT.position.clone().add(V3(.2, .6, .62)), MEMO = V3(0, -120, 0);
const armsWork = (arms, T, k = 1) => arms.forEach((a, i) => { a.rotation.set(Math.PI / 2 + .25 * Math.sin(T * 2.1 + i * 2) * k, 0, a.userData.sd * (.15 + .12 * Math.sin(T * 1.7 + i))); a.userData.j2.rotation.x = -.7 - .35 * Math.sin(T * 2.6 + i * 1.3) * k; });
// ---------------------------------------------------------------- s016 (48.67-55.86) the blue pod repairs a prisoner; it morphs into a golden clinic bed where a rich old man is treated by the same arms
const T_MORPH = wt('rich', 50) - .25, T_MIN = wt('minerals', 53) - .5;
SH.c06_s016 = (T, u) => {
  const gold = T >= T_MORPH, bed = gold ? PENT_BED : POD_BED;
  if (!gold) { use(R0, POD_BED.x, POD_BED.y + .15, -Math.PI / 2, [[0, lieP({ hz: (POD_BED.z + .14) / R0.scale, hp: .1 })]], 0); R0.face = 'closed, level, dash'; R0.live = { blink: 1 }; armsWork(POD.userData.arms, T);
    scene.background = hex('#0a1420'); scene.fog = null; POD.userData.glows.forEach((gw, i) => gw.material.opacity = .4 + .2 * Math.sin(T * 4 + i)); POD.userData.light.intensity = 8 + 2 * Math.sin(T * 5); tkLook('#cfe8ff', [.38, .46, .62], .15, '#bfe4ff'); }
  else { useEK(BL, V3(PENT_BED.x, PENT_BED.y + .15, 0), -Math.PI / 2, [[0, lieP({ hz: (PENT_BED.z + .14) / BL.s, hp: .05, LH: [.1, .24, .7], RH: [.1, -.24, .7] })]]); BL.age = 1; BL.glass = false; BL.faceAt = t => ({ open: .15, look: { mouth: 'curve', mw: .03, mc: .016 } });
    armsWork(PENT.userData.arms, T); scene.background = hex('#1a1008'); scene.fog = null; tkLook('#fff0d8', [.48, .42, .4], .15, '#ffe0a0'); }
  const push = ss(u / 7.19), side = V3(2.6 - .9 * push, -.9 + .3 * push, 1.5 - .25 * push);
  lookF(bed.clone().add(side), bed.clone().add(V3(0, .1, .25)), lerp(30, 34, push));
  return { set: gold ? 'pent' : 'pod', after: () => {
      const mq = (T - T_MORPH) / .4; if (mq > -1 && mq < 1) { const a = 1 - Math.abs(mq); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(255,250,235,${a * .9})`; g.fillRect(0, 0, w, h); const r = rng(16); for (let i = 0; i < 220; i++) { g.fillStyle = `rgba(255,240,200,${a})`; g.fillRect(r() * w, r() * h, 3 * PX, 3 * PX); } g.restore(); }
      const bq = ss((T - T_MIN) / .4); if (bq > 0) { const c = proj(bed.clone().add(V3(0, .2, .25))); g.save(); g.strokeStyle = `rgba(255,255,255,${.9 * bq})`; g.lineWidth = 3 * PX;   // the outline blueprint of the core: living cells, not ore
        for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28 + T * .3, rr = 46 * PX; g.beginPath(); g.arc(c[0] + Math.cos(a) * rr * .9, c[1] + Math.sin(a) * rr * .6, 16 * PX, 0, 7); g.stroke(); g.beginPath(); g.arc(c[0] + Math.cos(a) * rr * .9, c[1] + Math.sin(a) * rr * .6, 5 * PX, 0, 7); g.stroke(); }
        g.beginPath(); g.arc(c[0], c[1], 80 * PX, 0, 7); g.stroke();
        const rx = w * .8, ry = h * .22; g.beginPath(); g.moveTo(rx - 40 * PX, ry + 26 * PX); g.lineTo(rx - 22 * PX, ry - 24 * PX); g.lineTo(rx + 14 * PX, ry - 30 * PX); g.lineTo(rx + 40 * PX, ry + 4 * PX); g.lineTo(rx + 26 * PX, ry + 28 * PX); g.closePath(); g.stroke();   // a rock icon
        g.strokeStyle = `rgba(255,90,80,${bq})`; g.lineWidth = 7 * PX; g.beginPath(); g.moveTo(rx - 55 * PX, ry - 45 * PX); g.lineTo(rx + 55 * PX, ry + 45 * PX); g.stroke(); g.restore();
        chalk('≠ MINERALS', .8, .36, 52, bq, 'rgba(250,248,240,', -.04); } } };
};
// ---------------------------------------------------------------- s017 (55.86-57.99) macro: glowing cells divide inside the pod core, each with a tiny ID number
const CELLS = new THREE.Group(); VIG.add(CELLS); CELLS.position.set(6, 0, 1.2); const cellM = new THREE.MeshBasicMaterial({ color: 0x5fc8e8, transparent: true, opacity: .28, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
const nucM = new THREE.MeshBasicMaterial({ color: 0xe8ffff, toneMapped: false }), CELL_L = [];
for (let i = 0; i < 9; i++) { const c2 = new THREE.Group(); CELLS.add(c2); for (const sd of [-1, 1]) { const b = new THREE.Mesh(new THREE.SphereGeometry(.09, 20, 14), cellM); b.add(new THREE.Mesh(new THREE.SphereGeometry(.022, 10, 8), nucM)); b.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(.09, 1)), holoL(.6))); b.userData.sd = sd; c2.add(b); }
  c2.userData.p = V3((tkHash01(i) - .5) * .9, (tkHash01(i + 20) - .5) * .5, (tkHash01(i + 40) - .5) * .55); c2.userData.ph = tkHash01(i + 60); CELL_L.push(c2); }
SH.c06_s017 = (T, u) => {
  scene.background = hex('#041420'); scene.fog = null; tkLook('#cfe8ff', [.4, .5, .62]);
  CELL_L.forEach((c2, i) => { c2.position.copy(c2.userData.p).add(V3(0, 0, .02 * Math.sin(T * 2 + i))); const d = ss((u - c2.userData.ph * 1.2) / .7); c2.children.forEach(b => { b.position.set(b.userData.sd * .07 * d, 0, 0); b.scale.set(1 + .25 * d * (1 - d), 1 - .15 * d * (1 - d), 1); }); c2.rotation.z = c2.userData.ph * 6; });
  const sc = ss((u - 1.75) / .38); CELLS.scale.setScalar(1 + sc * 2);
  const cp = VIG.position.clone().add(CELLS.position); lookF(cp.clone().add(V3(.1, -1.25 + .1 * ss(u / 2), .15)), cp, 34);
  return { set: 'pod', noFinish: true, after: () => { holoGlow(.15); g.save(); g.font = `700 ${15 * PX}px "DejaVu Sans Mono", monospace`; g.fillStyle = `rgba(220,255,255,${.85 * (1 - sc)})`;
      CELL_L.forEach((c2, i) => { const p = proj(VIG.position.clone().add(CELLS.position).add(c2.position.clone().multiplyScalar(CELLS.scale.x))); g.fillText('ID ' + (40000 + i * 977 % 59999), p[0] + 26 * PX, p[1] - 22 * PX); }); g.restore(); } };
};
// ---------------------------------------------------------------- s018 (57.99-59.89) hologram: the Broker's ship loads tanks of glowing cells; a chalk arrow to an alien planet
SH.c06_s018 = (T, u) => {
  scene.background = hex('#03080c'); scene.fog = null; hsShip(T, { t0: 57.99 }); SHIP.scale.setScalar(1.6); tkLook('#bffaff', [.5, .5, .5]);
  useEK(BRK, HS0.clone().add(V3(-1.9, -2.9, 0)), Math.PI / 2 + .4, [[0, tkAt(0, { hz: .9, LH: [.1, .2, .8], RH: [.12, -.2, .8], idle: 1 })]]);
  lookF(HS0.clone().add(V3(1.4, -7.2, 1.5)), HS0.clone().add(V3(-.6, -1.2, .9)), 30);
  return { set: 'holo', noFinish: true, ghosts: [{ root: BRK.root, col: '#9ff4ff' }], after: () => { holoGlow(0.45); glitch(T, .4);
      const a = ss((u - .6) / .7), p0 = [w * .3, h * .45], p1 = [w * .88, h * .2]; if (a > 0) { g.save(); g.strokeStyle = 'rgba(250,248,240,.95)'; g.lineWidth = 6 * PX; g.lineCap = 'round'; const e = [lerp(p0[0], p1[0], a), lerp(p0[1], p1[1], a) - Math.sin(Math.PI * a) * 60 * PX]; g.beginPath(); g.moveTo(p0[0], p0[1]); g.quadraticCurveTo((p0[0] + e[0]) / 2, Math.min(p0[1], e[1]) - 80 * PX * a, e[0], e[1]); g.stroke();
        if (a > .95) { g.beginPath(); g.arc(p1[0] + 34 * PX, p1[1] - 10 * PX, 38 * PX, 0, 7); g.stroke(); g.beginPath(); g.ellipse(p1[0] + 34 * PX, p1[1] - 10 * PX, 60 * PX, 14 * PX, -.3, 0, 7); g.stroke(); } g.restore(); } } };
};
// ---------------------------------------------------------------- s019 (59.89-62.48) the penthouse: he raises a glass; his face smooths and gets younger; the age counter rolls back
SH.c06_s019 = (T, u) => {
  const bp = PENT.position.clone().add(V3(-.3, 2.2, 0)); const age = 1 - ss((u - .5) / 1.9);
  useEK(BL, bp, -Math.PI / 2 + .25, [[0, tkAt(0, { hz: .9, lean: -.05, RH: [.2, -.18, .95], cR: .7, LH: [.04, .24, .7], idle: 1 })], [60.4, tkAt(0, { hz: .9, lean: -.08, hp: -.12, RH: [.36, -.28, 1.3], cR: .7, LH: [.04, .24, .7], idle: 1 }), 'out'], [62.48, tkAt(0, { hz: .9, lean: -.08, hp: -.15, RH: [.37, -.27, 1.33], cR: .7, LH: [.04, .24, .7], idle: 1 })]]);
  BL.age = age; BL.glass = true; BL.tilt = .1 * Math.sin(T * 2); BL.faceAt = t => ({ open: 1, look: { mouth: 'curve', mw: .03, mc: .018, lid: .2 } });
  scene.background = hex('#1a1008'); scene.fog = null; tkLook('#fff0d8', [.48, .42, .4], .15, '#ffe0a0');
  const head = bp.clone().add(V3(0, 0, 1.64)); lookF(head.clone().add(V3(.6, -1.6, -.12)), head.clone().add(V3(.08, 0, -.25)), 32);
  return { set: 'pent', after: () => { const n = Math.round(lerp(40, 80, age)); chalk(String(n), .76, .2, 96, ss((u - .3) / .3), 'rgba(255,255,255,'); chalk('AGE', .76, .09, 40, ss((u - .3) / .3), 'rgba(255,255,255,'); } };
};
// ---------------------------------------------------------------- s020 (62.48-65.07) split screen: the Broker's long fingers and the billionaire's hand shake; the Helix logo forms in the seam
SH.c06_s020 = (T, u) => {
  const mid = PENT.position.clone().add(V3(-1.2, 1.0, 0)), tShake = 63.0;
  const hand = mid.clone().add(V3(0, 0, 1.08));
  useEK(BRK, mid.clone().add(V3(-.42, 0, 0)), 0, [[0, tkAt(0, { hz: .9, RH: [.2, -.2, .8], LH: [.04, .24, .7], idle: 1 })]]);
  useEK(BL, mid.clone().add(V3(.42, 0, 0)), Math.PI, [[0, tkAt(0, { hz: .9, RH: [.2, -.2, .8], LH: [.04, .24, .7], idle: 1 })]]); BL.age = .1; BL.glass = false; BL.faceAt = t => ({ open: 1, look: { mouth: 'curve', mw: .03, mc: .016 } });
  const shake = T > tShake ? .025 * Math.sin((T - tShake) * 14) * Math.exp(-(T - tShake) * 1.5) : 0;
  const hk = (p, sd) => [[0, tkAt(0, { hz: .9, RH: [.2, -.2, .8], LH: [.04, .24, .7], idle: 1 })], [tShake - .3, tkAt(0, { hz: .9, lean: .05, wR: [.38, -.05, 1.05, 1], cR: .5, LH: [.04, .24, .7], idle: 1 }), 'out']];
  KEYS[BRK.who] = hk(); KEYS[BL.who] = hk();
  const handW = hand.clone().add(V3(0, 0, shake));
  const wW = (p, v) => [v.x / p.s, v.y / p.s, v.z / p.s, 1];
  KEYS[BRK.who][1][1] = tkAt(0, { hz: .9, lean: .05, wR: wW(BRK, hand.clone().add(V3(-.08, 0, .06))), cR: .5, LH: [.04, .24, .7], idle: 1 });
  KEYS[BL.who][1][1] = tkAt(0, { hz: .9, lean: .05, wR: wW(BL, hand.clone().add(V3(.08, 0, .06))), cR: .5, LH: [.04, .24, .7], idle: 1 });
  KEYS[BRK.who].push([tShake, tkAt(0, { hz: .9, lean: .05, wR: wW(BRK, handW.clone().add(V3(-.03, 0, 0))), cR: .85, LH: [.04, .24, .7], idle: 1 }), 'snap']);
  KEYS[BL.who].push([tShake, tkAt(0, { hz: .9, lean: .05, wR: wW(BL, handW.clone().add(V3(.03, 0, 0))), cR: .85, LH: [.04, .24, .7], idle: 1 }), 'snap']);
  scene.background = hex('#1a1008'); scene.fog = null; tkLook('#fff0d8', [.48, .42, .4], .15, '#ffe0a0');
  lookF(hand.clone().add(V3(0, -2.4, .5)), hand.clone().add(V3(0, 0, .38)), 30);
  return { set: 'pent', after: () => { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(120,230,255,1)'; g.fillRect(0, 0, w / 2, h); g.globalCompositeOperation = 'source-over'; g.fillStyle = 'rgba(10,30,40,.35)'; g.fillRect(0, 0, w / 2, h);
      g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(255,215,140,1)'; g.fillRect(w / 2, 0, w / 2, h); g.restore();
      g.save(); g.fillStyle = 'rgba(255,255,255,.95)'; g.fillRect(w / 2 - 2 * PX, 0, 4 * PX, h); g.restore(); glitch(T, .3);
      const lg = ss((T - 63.4) / .6); if (lg > 0) { g.save(); g.globalAlpha = lg; g.shadowColor = '#bffaff'; g.shadowBlur = 26 * PX; helixLogo(g, w / 2, h * .2, 60 * PX * (.6 + .4 * lg), '#ffffff'); g.restore(); } } };
};
// ---------------------------------------------------------------- s022 (65.07-66.57) slow zoom on one photo: the woman in the knitted scarf; his scrolling hand stops dead
const HER_A = HER.userData.an, HER_DIR = V3(Math.cos(HER_A), Math.sin(HER_A), 0), KHER = RC.clone().addScaledVector(HER_DIR, 1.05);
SH.c06_s022 = (T, u) => {
  holoRing(T, { at: RC, n: 1, her: 1, dim: .75 });
  const tStop = 66.15, yaw = HER_A, base = standP({ lean: .08, LH: [.06, .23, .72] });
  const Kk = [[0, { ...base, RH: [.42, .2, 1.2], cR: .25, ixR: .6 }]]; for (let t = 65.07 + .2, i = 0; t < tStop; t += .22, i++) Kk.push([t, { ...base, RH: [.42, (i % 2 ? .2 : -.25), 1.2], cR: .25, ixR: .6 }, 'snap']);
  Kk.push([tStop, { ...base, RH: [.42, -.02, 1.2], cR: .25, ixR: .6 }, 'snap'], [66.57, { ...base, RH: [.42, -.02, 1.2], cR: .25, ixR: .6 }]);
  use(K, KHER.x, KHER.y, yaw, Kk); K.face = KF.sample(T);
  const ph = HER.getWorldPosition(V3()), push = ss((u - .9) / .6) * .7 + .3 * ss(u / 1.5);
  lookF(lv(KHER.clone().add(V3(0, 0, 1.85)).addScaledVector(HER_DIR, -.45).addScaledVector(leftOf(yaw), -.55), ph.clone().addScaledVector(HER_DIR, -.45), push), ph.clone().add(V3(0, 0, -.02)), lerp(32, 38, push));
  return { set: 'junk', post: () => ringFacing(), after: () => { JC.light(T, { holo: 1, lamp: .3 }); holoGlow(0.17); } };
};
// ---------------------------------------------------------------- s023 (66.57-68.32) memory in white lines: her hand counting coins under "FULL PACK · 89.00"; the coins fall through her fingers
const COINS = []; for (let i = 0; i < 5; i++) { const c3 = M(new THREE.CylinderGeometry(.016, .016, .004, 14).rotateX(Math.PI / 2), PM('#d8b860', '#6a5a30', null, 1.2), .002); c3.visible = false; COINS.push(c3); }
const PRICE = new THREE.Mesh(new THREE.PlaneGeometry(.8, .22), new THREE.MeshBasicMaterial({ map: holoTex(512, 140, (c, w2, h2) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w2, h2); c.fillStyle = '#0a0a0a'; c.fillRect(6, 6, w2 - 12, h2 - 12); c.fillStyle = '#ffffff'; c.font = '900 62px "DejaVu Sans Mono", monospace'; c.textAlign = 'center'; c.fillText('FULL PACK · 89.00', w2 / 2, 92); }), toneMapped: false })); scene.add(PRICE); PRICE.visible = false; PRICE.up.set(0, 0, 1);
SH.c06_s023 = (T, u) => {
  scene.background = hex('#06070a'); scene.fog = null; tkLook('#ffffff', [.5, .5, .5]);
  const base = tkAt(0, { hz: .88, lean: .2, hp: .35, LH: [.3, .02, 1.05], RH: [.3, -.07, 1.1], cL: .2, cR: .7, puL: 1, idle: 1 });
  useEK(OLD, MEMO, Math.PI / 2, [[0, base], [67.2, { ...base, RH: [.31, -.04, 1.09] }, 'io'], [67.6, { ...base, RH: [.3, -.07, 1.1] }, 'io'], [67.85, { ...base, LH: [.3, .02, 1.0], puL: .3 }, 'out']]);
  const palm = MEMO.clone().add(V3(-.02, .3 * OLD.s, 1.02 * OLD.s)), tDrop = 67.85;
  COINS.forEach((c3, i) => { c3.visible = true; const drop = T > tDrop + i * .05 ? (T - tDrop - i * .05) : 0; c3.position.copy(palm).add(V3((i % 3 - 1) * .02, (i % 2) * .02, .01 + i * .004 - 4.9 * drop * drop)); c3.rotation.set(drop * 9 * (i + 1), drop * 5, 0); });
  PRICE.visible = true; PRICE.position.copy(MEMO).add(V3(-.05, -.5, 1.42)); PRICE.lookAt(PRICE.position.clone().add(V3(0, 1, 0)));
  lookF(palm.clone().add(V3(.55, 1.25, .45)), palm.clone().add(V3(.15, 0, .25)), 32);
  return { set: 'void', ghosts: [OLD.root, ...COINS], noFinish: true, after: () => { holoGlow(0.3); if (u > 1.5) { const q = (u - 1.5) / .25; g.save(); g.strokeStyle = `rgba(255,255,255,${q})`; g.lineWidth = 4 * PX; g.strokeRect(w * (.5 - .4 * (1 - q)), h * (.5 - .4 * (1 - q)), w * .8 * (1 - q) + 2, h * .8 * (1 - q) + 2); g.restore(); } } };
};
// ---------------------------------------------------------------- s024 (68.32-72.91) her file opens: a date and a red PROCESSED stamp; slow pull back to the hero
const T_PROC = wt('processed', 71) + .1;
SH.c06_s024 = (T, u) => {
  holoRing(T, { at: RC, n: 1, her: 1, dim: .6 }); holoHerFile(T, { t0: 68.5, stamp: T_PROC });
  use(K, KHER.x, KHER.y, HER_A, [[0, standP({ lean: .05, LH: [.06, .23, .72], RH: [.3, -.1, 1.0], cR: .3 })], [70.0, standP({ LH: [.06, .23, .72], RH: [.08, -.22, .74], cR: .6 }), 'io']]); K.face = KF.sample(T);
  const ph = HER.getWorldPosition(V3()), fp = ph.clone().add(V3(0, 0, -.42)), pull = ss((u - 1.4) / 3.0);
  const side = leftOf(HER_A).multiplyScalar(-1), e0 = fp.clone().addScaledVector(HER_DIR, -.7).add(V3(0, 0, .08)), e1 = KHER.clone().addScaledVector(HER_DIR, -.7).addScaledVector(side, .8).add(V3(0, 0, 1.95));
  lookF(lv(e0, e1, pull), lv(fp, fp.clone().add(V3(0, 0, .2)), pull), lerp(34, 32, pull));
  return { set: 'junk', post: () => ringFacing(), after: () => { JC.light(T, { holo: 1, lamp: .25 }); holoGlow(0.17); } };
};
// ---------------------------------------------------------------- s025 (72.91-73.96) he does not move; the hologram flickers; Nox out of focus behind, ears down
SH.c06_s025 = (T, u) => {
  holoRing(T, { at: RC, n: 1, flick: 1, dim: .6 });
  use(K, KHER.x, KHER.y, HER_A, [[0, standP({ LH: [.06, .23, .72], RH: [.08, -.22, .74], cR: .6 })]]); K.face = KF.sample(T);
  const np = KHER.clone().addScaledVector(HER_DIR, -1.1).addScaledVector(leftOf(HER_A), .5); use(NX, np.x, np.y, HER_A, [[0, standP({ hp: .2 })]]); NX.face = 'normal, sad, dash'; NX.live = { ears: 1, blink: blinkAt(T, 6) };
  const head = KHER.clone().add(V3(0, 0, 1.45)); lookF(head.clone().addScaledVector(HER_DIR, 1.25).addScaledVector(leftOf(HER_A), -.2), head.clone().add(V3(0, 0, -.12)), 32);
  return { set: 'junk', post: () => ringFacing(), after: () => { JC.light(T, { holo: .6 + .4 * (Math.sin(T * 37) > 0), lamp: .25 }); holoGlow(0.17); vignette(.3 + .6 * ss(u / 1.05)); } };
};
// ---------------------------------------------------------------- s026 (73.96-76.57) the pharmacy clock: the second hand ticks once; its shadow falls like a tally mark
const T_TICK = 74.55;
SH.c06_s026 = (T, u) => {
  scene.background = hex('#d8dce2'); scene.fog = null; tkLook('#ffffff', [.55, .58, .66]);
  const sec = 7 + spring((T - T_TICK) / .25); CLK.userData.hand.rotation.y = sec / 60 * Math.PI * 2;
  const c0 = CLK.position.clone(); lookF(c0.clone().add(V3(.05, -1.25, .02)), c0, 34);
  return { set: 'clock', after: () => { const hc = proj(c0.clone().add(V3(0, -.03, 0))), a = sec / 60 * Math.PI * 2; const L = 300 * PX; g.save(); g.strokeStyle = 'rgba(20,24,30,.35)'; g.lineWidth = 8 * PX; g.lineCap = 'round'; g.beginPath(); g.moveTo(hc[0] + 14 * PX, hc[1] + 10 * PX); g.lineTo(hc[0] + 14 * PX + Math.sin(a) * L, hc[1] + 10 * PX - Math.cos(a) * L * .55); g.stroke(); g.restore(); } };
};
// ---------------------------------------------------------------- s027 (76.57-79.36) cell 417 at night: from the first mark the camera pulls back across walls and ceiling covered in tally marks; "26 YEARS" counts up
SH.c06_s027 = (T, u) => {
  CB.night(T, { kael: .3, cell: 2.2 }); CB.tallyFresh(null);
  const pull = ss(u / 2.6), wallP = V3(CB.x417 + .3, 5.58, .7);
  lookF(lv(wallP.clone().add(V3(-.05, -.35, .02)), V3(CB.x417 + .05, 3.15, 1.25), pull), lv(wallP, V3(CB.x417 - .05, 5.4, 1.85), pull), lerp(36, 29.4, pull));
  return { set: 'corr', after: () => { const n = Math.max(1, Math.round(26 * eo((u - .2) / 2.2))); chalk(n + (n === 1 ? ' YEAR' : ' YEARS'), .5, .82, 72, ss((u - .2) / .3)); if (u > 2.6) smear(-120 * PX * ss((u - 2.6) / .19), 0, 8); } };
};
