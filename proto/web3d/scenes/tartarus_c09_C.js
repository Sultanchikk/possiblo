// tartarus c09 block C (included by scenes/tartarus_c09.js): s018 the gravity panel, s019 20 G, s021 the bored blink, s022 the visor, s023 Level Nine
// flashes, s025 he stands, s026 the catch, s028 the suit splits, s029-s031 the pilot, the fist, the open hand, s032 he steps over and touches the marks.
// Marks: the duel at x -1.6 (Kirito, facing +X) and x -.1 (the Warden, facing -X); the gravity panel on the -Y wall at (.7, -2.93, 1.7) facing +Y;
// the wreck lies where the Warden stood, helmet toward +X (wardenWreck417, characters/warden_pilot.js); the pilot in its hollow.
const spring = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 - Math.exp(-6 * u * 1.6) * (Math.cos(9 * u * 1.6) + .66 * Math.sin(9 * u * 1.6));
const KD = V3(-1.6, 0, 0), WDP = V3(-.1, 0, 0);
const PANEL = new THREE.Group(); scene.add(PANEL); PANEL.position.set(.7, -2.93, 1.7); PANEL.rotation.z = Math.PI / 2; CB.root.add(PANEL);
{ PANEL.add(M(new THREE.BoxGeometry(.06, .7, .55), cel417('#5d636c', '#1a1c21', '#3a3f47', .5), .005));
  const gg = gGaugeC07(.2, 9); gg.position.set(.04, -.12, .05); gg.rotation.set(0, Math.PI / 2, 0); gg.rotateX(Math.PI / 2); PANEL.add(gg); PANEL.userData.g = gg;
  const grille = M(new THREE.BoxGeometry(.03, .18, .14), cel417('#2a2d33', '#0a0b0d', null, .3), .003); grille.position.set(.04, .2, .1); PANEL.add(grille); PANEL.userData.grille = grille;
  const crack = new THREE.Mesh(new THREE.PlaneGeometry(.5, .5), crackM); crack.position.set(.035, 0, -.05); crack.rotation.set(Math.PI / 2, Math.PI / 2, 0); crack.visible = false; PANEL.add(crack); PANEL.userData.crack = crack; }
const WW = wardenWreck417({ pos: WDP.clone(), yaw: Math.PI, seed: 3 }); WW.root.visible = false;
const PL = wardenPilot417('WP', { home: [WW.pilot.pos, WW.pilot.yaw], keys: [[0, tkAt(0, WP_POSES.lie)]] }); PL.root.position.copy(WW.pilot.pos); PL.root.visible = false;
ALL.push(PL); PL.root.traverse(m => { if (m.isMesh && !m.material.transparent && m.material.side !== THREE.BackSide) m.layers.enable(1); }); tkWarp(PL, .06, [PL.warpSkip].filter(Boolean));
const DUST = cloud(500, 0xd8d0c4, 2.6);
const dustRain = (T, c, r = 2.2, hole = 0) => { const R = rng(301), pts = []; for (let i = 0; i < 500; i++) { const x = c.x + (R() - .5) * 2 * r, y = c.y + (R() - .5) * 2 * r, ph = R(), z = CB.HH - ((T * 3.2 + ph * 4) % 4.2); if (hole && Math.hypot(x - c.x, y - c.y) < hole) continue; pts.push(V3(x, y, z)); } setCloud(DUST, pts); };
const PLATE = M(new THREE.BoxGeometry(.9, .9, .03, 8, 8, 1), cel417('#7a7f88', '#1d2026', '#454a53', 0), .004); PLATE.visible = false; scene.add(PLATE);
const plate0 = PLATE.geometry.attributes.position.array.slice();
const bendPlate = k => { const P2 = PLATE.geometry.attributes.position; for (let i = 0; i < P2.count; i++) { const x = plate0[i * 3], y = plate0[i * 3 + 1]; P2.setZ(i, plate0[i * 3 + 2] - k * .09 * Math.max(0, 1 - (x * x + y * y) / .2)); } P2.needsUpdate = true; PLATE.geometry.computeVertexNormals(); };
globalThis.c09ResetC = () => { WW.root.visible = false; DUST.visible = false; PLATE.visible = false; PANEL.userData.crack.visible = false; PANEL.userData.g.set(.1); };
const kStand = (e = {}) => tkAt(0, { hz: .88, LH: [.06, .23, .72], RH: [.06, -.23, .72], ...e });
const kKneel = (e = {}) => tkAt(0, { hz: .5, lean: .3, hp: .35, LF: [.35, .14], RF: [-.35, -.14], LH: [.42, .22, .08], RH: [.3, -.25, .55], cL: .2, idle: 1, ...e });
const wStand2 = (e = {}) => tkAt(0, { hz: .84, lean: .15, LF: [.2, .18], RF: [-.2, -.18], LH: [.2, .3, .9], RH: [.2, -.3, .9], cL: 1, cR: 1, ...e });
const g20 = (T, k = 1) => { const r = rng(Math.floor(T * 15)); g.save(); g.globalAlpha = .18 * k; g.strokeStyle = '#ffffff'; g.lineWidth = 1.5 * PX; for (let i = 0; i < 40; i++) { const x = r() * w, y = r() * h, L = (30 + r() * 90) * PX; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + L); g.stroke(); } g.restore(); };   // downward speed lines
// ---------------------------------------------------------------- s018 (39.58-42.42) the panel cracks under his fist; the dial spins to its maximum: "20 G"
const T18 = 39.85;
SH.c09_s018 = (T, u) => {
  CB.alarm(T, .7, { dead: () => true, gain: .3 }); wallBroken(true);
  const pp = PANEL.getWorldPosition(V3()), wp = V3(.85, -1.86, 0);
  stage(WD, wp.x, wp.y, -Math.PI / 2);
  use(WD, wp.x, wp.y, -Math.PI / 2, [[0, wStand2({ RH: [.3, -.3, 1.4], cR: 1 })], [T18 - .25, wStand2({ RH: [-.05, -.3, 1.5], cR: 1, twist: .3 })], [T18, wStand2({ wR: wHand(WD, pp.clone().add(V3(-.12, .12, -.02))), cR: 1, lean: .3, twist: -.3 }), 'snap'], [42.42, wStand2({ wR: wHand(WD, pp.clone().add(V3(-.12, .14, -.02))), cR: 1, lean: .3, twist: -.3 })]]);
  WD.freezeAt = hitClock(T, [T18], .1); WD.slit = 1.2; WD.steam = .8;
  PANEL.userData.crack.visible = T > T18; PANEL.userData.crack.scale.setScalar(eo((T - T18) / .06));
  PANEL.userData.g.set(T < T18 ? .1 : .1 + .9 * spring((T - T18 - .1) / .8));
  PANEL.userData.grille.scale.setScalar(1 + .25 * AS.rms('system', T));
  lookF(pp.clone().add(V3(3.0, 1.25, -.1)).add(shake(T, decay(T - T18, .03, 10))), pp.clone().add(V3(-.3, .25, .05)), 30);   // from the -X side: the fist enters from the right, the dial stays clear (he stands at (.85, -1.86))
  return { set: 'corridor', collision: { allowCollisionPairs: [['W.handR', '*.*']], ignoreBounds: true }, after: () => { const c = S2(pp.clone().add(V3(0, .05, 0))); hitSpark(c[0], c[1], T - T18, .8, 18); if (T >= T18 && T < T18 + .07) impactFrame(c[0], c[1], true, 18);
      chalkS('20 G', .72, .28, 90, ss((T - 40.6) / .3), 'rgba(255,90,80,'); const k = ss((T - 40.6) / .5); if (k > 0) { g.save(); g.fillStyle = `rgba(200,20,20,${.18 * k})`; g.fillRect(0, 0, w, h); g.restore(); } } };
};
// ---------------------------------------------------------------- s019 (42.42-45.57) 20 G hits: the air ripples, the floor cracks in a spiderweb, dust falls straight down; he drops to one knee; the Warden leans over
const T19 = 42.75;
SH.c09_s019 = (T, u) => {
  CB.alarm(T, -1, { dead: () => true, gain: .3 }); wallBroken(true);
  stage(K, KD.x, KD.y, 0);
  use(K, KD.x, KD.y, 0, [[0, kStand({ LH: [.25, .2, 1.1], RH: [.3, -.15, 1.15], cL: .9, cR: .9 })], [T19, kStand({ hz: .82, lean: .2 }), 'snap'], [T19 + .35, kKneel(), 'snap'], [45.57, kKneel({ hp: .45 })]]);
  K.freezeAt = hitClock(T, [T19 + .35], .08);
  const wp = V3(WDP.x - .2, .15, 0);
  use(WD, wp.x, wp.y, Math.PI, [[0, wStand2()], [43.6, wStand2({ lean: .55, hz: .78, hp: .3 }), 'io'], [45.57, wStand2({ lean: .6, hz: .76, hp: .35 })]]);
  WD.slit = clamp(.55 + .8 * AS.rms('warden', T), 0, 1.4); WD.steam = .7;
  crackA.visible = T > T19; crackA.position.set(KD.x + .1, 0, .006); crackA.scale.setScalar(3.2 * eo((T - T19) / .15));
  const kneeP = V3(KD.x - .3, -.14, .004); PLATE.visible = true; PLATE.position.copy(kneeP); bendPlate(T > T19 + .35 ? spring((T - T19 - .35) / .4) : 0);
  dustRain(T, V3(KD.x + .7, 0, 0), 2.2); DUST.visible = T > T19;
  const tl = ss((u - 1.6) / 1.3);
  lookF(V3(KD.x - 2.4, -2.55, lerp(.35, .55, tl)).add(shake(T, decay(T - T19, .05, 7))), V3(KD.x + .6, .2, lerp(.8, 2.6, tl)), 29.4);
  return { set: 'corridor', after: () => { if (T > T19) g20(T, 1); const r = ss((T - T19) / .5) * (1 - ss((T - T19 - .6) / .5)); if (r > 0) { const c = S2(V3(KD.x, 0, .8)); for (let i = 0; i < 3; i++) ring2(c[0], c[1], (60 + 260 * ((T - T19) * 1.6 + i * .2)) * PX, r * .6, 3); }
      chalkS('20 G', .22, .86, 70, ss((T - T19 - .5) / .3) * .9, 'rgba(250,248,240,', -.08); } };
};
// ---------------------------------------------------------------- s021 (45.57-47.11) close on his hand flat on the floor, fingers relaxed; tilt to his face: not in pain, almost bored; a slow blink
SH.c09_s021 = (T, u) => {
  CB.alarm(T, -1, { dead: () => true, gain: .3 });
  use(K, KD.x, KD.y, 0, [[0, kKneel({ hp: .45 })], [46.5, kKneel({ hp: .2 }), 'io']]);
  K.face = 'normal, level, dash';
  dustRain(T, V3(KD.x, 0, 0), 1.6, .45); DUST.visible = true;
  const tilt = ss((u - .55) / .5);
  return { set: 'corridor', kface: T > 46.55 && T < 46.85 ? 'closed, level, dash' : 'normal, level, dash', post: () => { const hd = K.W.wrL, head = K.W.hc;
      lookF(lv(hd.clone().add(V3(.55, -.95, .4)), head.clone().add(V3(1.0, -.7, .05)), tilt), lv(hd.clone().add(V3(.05, 0, -.02)), head.clone().add(V3(0, 0, -.02)), tilt), 36); },
    after: () => { g20(T, .7); const k = ss((u - .9) / .3); if (k > 0) { g.save(); g.globalAlpha = .75 * k; g.strokeStyle = '#fff'; g.lineWidth = 3 * PX; g.beginPath(); g.arc(w * .82, h * .3, 70 * PX, Math.PI * .8, Math.PI * 2.2); g.stroke(); g.beginPath(); g.moveTo(w * .82, h * .3); g.lineTo(w * .82 + 60 * PX * Math.cos(-.4), h * .3 + 60 * PX * Math.sin(-.4)); g.stroke(); g.restore(); chalkS('LEVEL 9 · 20 G', .82, .48, 34, .85 * k, 'rgba(255,255,255,'); } } };
};
// ---------------------------------------------------------------- s022 (47.11-49.17) close on the visor: it narrows in satisfaction; the fist rises for the final blow
SH.c09_s022 = (T, u) => {
  CB.alarm(T, 0, { dead: () => true, gain: .3 });
  const wp = V3(WDP.x - .2, .15, 0);
  use(WD, wp.x, wp.y, Math.PI, [[0, wStand2({ lean: .6, hz: .76, hp: .35 })], [47.6, wStand2({ lean: .5, hz: .78, hp: .3 })], [48.3, wStand2({ lean: .45, hz: .8, hp: .3, RH: [-.1, -.35, 2.05], cR: 1, twist: .3 }), 'io'], [49.17, wStand2({ lean: .45, hz: .8, hp: .3, RH: [-.12, -.35, 2.1], cR: 1, twist: .3 })]]);
  WD.slit = 1.3; WD.steam = .6;
  return { set: 'corridor', post: () => { if (WD.o.slit) WD.o.slit.scale.y = 1 - .6 * ss((u - .2) / .5); const head = WD.W.hc;
      lookF(head.clone().add(V3(-1.45, -.55, -.55)).add(shake(T, .004)), head.clone().add(V3(0, 0, -.1)), 38); },
    after: () => { const k = ss((u - .2) / .4); if (k > 0 && WD.W) { const c = S2(WD.W.hc); g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(c[0], c[1], 0, c[0], c[1], 160 * PX); gr.addColorStop(0, `rgba(255,40,40,${.35 * k})`); gr.addColorStop(1, 'rgba(255,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.restore(); } } };
};
// ---------------------------------------------------------------- s023 (49.17-53.92) Level Nine years ago, three flashes in the kneeling-height pose: the beam, push-ups in a surge, asleep on a bending floor
const L9P = V3(0, 2, 0);
SH.c09_s023 = (T, u) => {
  L9.light(T, { blue: 1 }); const cut = u < 1.58 ? 0 : u < 3.16 ? 1 : 2;
  L9.beam.visible = cut === 0;
  if (cut === 0) {   // the beam drives him down: the beam and the hands sink together (hz .9 -> .62), the hands stay on its underside
    const hzN = lerp(.9, .62, ss((T - 49.17) / .75)), dz = .9 - hzN; L9.beam.position.set(L9P.x, L9P.y, 1.62 - dz); L9.beam.rotation.set(0, 0, .3); stage(K, L9P.x, L9P.y, -Math.PI / 2);
    const hb = tkAt(0, { hz: hzN, lean: 0, LF: [.3, .18], RF: [-.25, -.18], wL: wHand(K, L9P.clone().add(V3(-.28, .1, 1.42 - dz))), wR: wHand(K, L9P.clone().add(V3(.28, -.1, 1.42 - dz))), cL: 1, cR: 1 });
    use(K, L9P.x, L9P.y, -Math.PI / 2, [[0, hb]]); }
  if (cut === 1) { const pu = k => tkAt(0, { pitch: 1.35, air: 0, hz: .3 + .14 * k, lean: 0, hp: -.2, LF: [-.95, .12], RF: [-.95, -.12], LH: [.05, .25, 0], RH: [.05, -.25, 0], cL: .1, cR: .1 });
    stage(K, L9P.x, L9P.y, -Math.PI / 2); const ks = []; for (let t = 50.75, i = 0; t < 52.4; t += .4, i++) ks.push([t, pu(i % 2), 'io']); use(K, L9P.x, L9P.y, -Math.PI / 2, ks); }
  if (cut === 2) { stage(K, L9P.x, L9P.y, -Math.PI / 2); use(K, L9P.x, L9P.y, -Math.PI / 2, [[0, lieP({ hz: .16 / K.scale + .1, hp: .1 })]]); PLATE.visible = true; PLATE.position.copy(L9P).add(V3(0, .1, .004)); PLATE.scale.set(2, 2, 1); bendPlate(.6 + .2 * Math.sin(T * 1.5)); }
  K.face = cut === 2 ? 'closed, level, dash' : 'normal, level, dash';
  const cams = [[V3(1.6, .1, 1.0), V3(0, 2, 1.5)], [V3(1.8, .6, .6), V3(0, 2, .5)], [V3(1.5, .6, 1.4), V3(0, 2, .2)]][cut];
  lookF(cams[0], cams[1], 30);
  return { set: 'l9', kface: K.face, collision: { ignoreBounds: cut === 0 }, after: () => { const n = Math.round(42 * ss(u / 4.4)); chalkS(n + ' YEARS', .78, .14, 64, ss(u / .3)); const fl = [0, 1.58, 3.16].some(c => u > c && u < c + .08) ? 1 : 0; if (fl) { g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(0, 0, w, h); } } };
};
// ---------------------------------------------------------------- s025 (53.92-58.16) he straightens his back and stands; rolls his neck once; "That's it?..."; the Warden frozen, fist raised
SH.c09_s025 = (T, u) => {
  CB.alarm(T, -1, { dead: () => true, gain: .3 }); wallBroken(true);
  const stand = kStand({ hp: -.05 });
  use(K, KD.x, KD.y, 0, [[0, kKneel({ hp: .2 })], [54.2, kKneel({ hp: .1 })], [55.0, tkAt(0, { hz: .7, lean: .2, LF: [.2, .14], RF: [-.2, -.14], LH: [.3, .2, .6], RH: [.3, -.2, .6] }), 'io'], [55.6, stand, 'io'], [55.85, { ...stand, hr: .4, hp: .1 }, 'io'], [56.15, { ...stand, hr: -.4, hp: -.1 }, 'io'], [56.4, stand, 'io']]);
  const wp = V3(WDP.x - .2, .15, 0);
  use(WD, wp.x, wp.y, Math.PI, [[0, wStand2({ lean: .45, hz: .8, hp: .3, RH: [-.12, -.35, 2.1], cR: 1, twist: .3 })], [56.0, wStand2({ lean: .2, hz: .84, hp: .1, RH: [-.12, -.35, 2.1], cR: 1, twist: .3 }), 'io']]);
  WD.slit = 1.1; WD.steam = .5;
  dustRain(T, V3(KD.x + .5, 0, 0), 2.0, .5); DUST.visible = true;
  const push = ss(u / 4.24);
  return { set: 'corridor', post: () => { const head = K.W.hc; lookF(head.clone().add(V3(lerp(1.6, 1.15, push), -.95, .0)), head.clone().add(V3(0, 0, -.12)), 32); }, after: () => g20(T, .5) };
};
// ---------------------------------------------------------------- s026 (58.16-59.56) he steps, the Warden steps back, steps again; the punch: caught in one hand (impact frame); the gauntlet crumples
const T26 = 59.12;
SH.c09_s026 = (T, u) => {
  CB.alarm(T, -.5, { dead: () => true, gain: .3 }); wallBroken(true);
  const A = hitClock(T, [T26], .12);
  const kx = KD.x, catchP = V3(kx + .96, -.05, 1.48);   // between them: .48 ahead of his hips (hx .7), .7 ahead of the Warden's
  stage(K, kx, 0, 0);
  const k1 = kStand({ hx: .35, LF: [.45, .12], RF: [.25, -.12] }), k2 = kStand({ hx: .7, LF: [.8, .12], RF: [.55, -.12] });
  const kc = { ...k2, wR: wHand(K, catchP.clone().add(V3(-.05, 0, -.02))), cR: .95, lean: .12, twist: .25 };
  use(K, kx, 0, 0, [[0, kStand()], [58.45, k1, 'io'], [58.85, k2, 'io'], [T26 - .08, { ...k2, RH: [.3, -.1, 1.2], cR: .2 }], [T26, kc, 'snap'], [59.56, { ...kc, cR: 1 }]]);
  const wx = WDP.x - .6, w1 = wx + .45, w2 = wx + .9;
  stage(WD, wx, .15, Math.PI);
  use(WD, wx, .15, Math.PI, [[0, wStand2()], [58.6, wStand2({ hx: -.22, LF: [-.05, .18], RF: [-.4, -.18] }), 'io'], [58.9, wStand2({ hx: -.22, LF: [-.05, .18], RF: [-.4, -.18], RH: [-.1, -.35, 1.2], cR: 1 })], [T26, wStand2({ hx: -.22, LF: [-.05, .18], RF: [-.4, -.18], wR: wHand(WD, catchP), cR: 1, lean: .35, twist: -.4 }), 'snap'], [59.56, wStand2({ hx: -.22, LF: [-.05, .18], RF: [-.4, -.18], wR: wHand(WD, catchP), cR: 1, lean: .3, twist: -.35 })]]);
  K.freezeAt = WD.freezeAt = A; WD.slit = T > T26 ? (Math.sin(T * 40) > 0 ? 1.3 : .4) : 1; WD.steam = .6 + (T > T26 ? .4 : 0);
  const snap = ss((T - 59.35) / .2);
  lookF(V3(lerp(-.4, catchP.x + .1, snap), lerp(-2.7, -1.0, snap), lerp(1.4, 1.55, snap)).add(shake(T, decay(T - T26, .05, 9))), lv(V3(-.5, 0, 1.4), catchP, snap), lerp(29.4, 40, snap));
  return { set: 'corridor', collision: { allowCollisionPairs: [['K.handR', 'W.handR'], ['W.handR', 'K.handR']] }, post: () => { if (WD.o.glR && T > T26) WD.o.glR.scale.set(1, 1 - .25 * ss((T - T26) / .3), 1 - .2 * ss((T - T26) / .3)); },
    after: () => { const c = S2(catchP); if (T >= T26 && T < T26 + .07) impactFrame(c[0], c[1], true, 26); hitSpark(c[0], c[1], T - T26, 1.1, 26);
      if (T > T26 + .15) for (let i = 0; i < 3; i++) { const q = T - T26 - .15 - i * .07; if (q < 0 || q > .5) continue; const p = S2(catchP.clone().add(V3(.15 + q * .9, (i - 1) * .2, .2 + q - 3 * q * q))); g.save(); g.fillStyle = '#c8ccd2'; g.strokeStyle = '#0e1015'; g.lineWidth = 2 * PX; g.beginPath(); g.arc(p[0], p[1], 6 * PX, 0, 7); g.fill(); g.stroke(); g.restore(); } } };   // the pistons pop out
};
// ---------------------------------------------------------------- s028 (59.56-60.61) one blow to the chest plate (impact frame, radial lines); the whole suit splits open with a hiss of steam
const T28 = 59.82;
SH.c09_s028 = (T, u) => {
  CB.alarm(T, -.5, { dead: () => true, gain: .3 }); wallBroken(true);
  const A = hitClock(T, [T28], .15), kx = KD.x + .7 * .88, chestP = V3(WDP.x - .2 - .55, .15, 1.62);
  stage(K, kx, 0, 0);
  const kp = kStand({ hz: .84, lean: .25, twist: -.5, LF: [.35, .13], RF: [-.25, -.13], LH: [.15, .25, 1.1], cL: 1 });
  use(K, kx, 0, 0, [[0, { ...kp, RH: [-.1, -.25, 1.15], cR: 1, twist: .4 }], [T28 - .06, { ...kp, RH: [-.15, -.25, 1.2], cR: 1, twist: .45 }], [T28, { ...kp, wR: wHand(K, chestP.clone().add(V3(-.04, 0, 0))), cR: 1 }, 'snap'], [60.61, { ...kp, wR: wHand(K, chestP.clone().add(V3(-.04, 0, -.05))), cR: 1, lean: .2 }]]);
  K.freezeAt = A;
  const split = T < T28 + .15 ? -1 : ss((T - T28 - .15) / .5);
  if (split < 0) { use(WD, WDP.x - .2, .15, Math.PI, [[0, wStand2({ lean: .1 })]]); WD.freezeAt = A; WD.slit = 1.2; WD.steam = .6; }
  else { WW.root.visible = true; WW.update(T, { split, t0: T28 + .15, seed: 3, steam: 1 - split * .3 }); PL.root.visible = split > .7; if (PL.root.visible) { use(PL, WW.pilot.pos.x, WW.pilot.pos.y, WW.pilot.yaw, [[0, tkAt(0, WP_POSES.lie)]]); PL.root.position.copy(WW.pilot.pos); PL.face = 'wide, sad, o'; PL.live = { tremble: 1 }; } }
  lookF(V3(chestP.x - .4, -2.6, 1.45).add(shake(T, decay(T - T28, .07, 8))), V3(chestP.x + .3, .1, 1.1 - .4 * Math.max(0, split)), 29.4);
  return { set: 'corridor', collision: { allowCollisionPairs: [['K.handR', 'W.torso']] }, after: () => { const c = S2(chestP); if (T >= T28 && T < T28 + .1) impactFrame(c[0], c[1], true, 28); hitSpark(c[0], c[1], T - T28, 1.4, 28); } };
};
// the pilot, the wreck and the fist for s029-s032
function wreckOpen(T) { WW.root.visible = true; WW.update(T, { split: 1, t0: T28 + .15, seed: 3, visor: clamp((T - 60.61) / 1.0, 0, 1) }); }
// the pilot shivers and breathes fast (never a frozen body): small hp/shrug/hand keys every .5 s
const PL_SHIVER = (() => { const k = []; for (let t = 59.5, i = 0; t < 69; t += .5, i++) k.push([t, i % 2 ? { hp: WP_POSES.lie.hp + .1, shrug: .5, LH: [-.46, .29, .66], RH: [-.52, -.25, .58] } : { hp: WP_POSES.lie.hp - .05, shrug: .3, LH: [-.52, .26, .6], RH: [-.48, -.28, .63] }]); return k; })();
function pilotLie(T, e = {}) { PL.root.visible = true; use(PL, WW.pilot.pos.x, WW.pilot.pos.y, WW.pilot.yaw, PL_SHIVER.map(([t, d]) => [t, tkAt(0, { ...WP_POSES.lie, ...d, ...e }), 'io'])); PL.root.position.copy(WW.pilot.pos); }
const KOVER = V3(WDP.x - .2 - 1.05, 0, 0);
// ---------------------------------------------------------------- s029 (60.61-62.11) low on the floor: inside the broken armour he is small, grey and scared, looking up; the visor rolls away and dies
SH.c09_s029 = (T, u) => {
  CB.alarm(T, -.5, { dead: () => true, gain: .3 }); wallBroken(true); wreckOpen(T); pilotLie(T);
  PL.face = 'wide, sad, o'; PL.live = { tremble: 1, gaze: [-.4, .5] };
  use(K, KOVER.x, KOVER.y, 0, [[0, kStand({ RH: [.5, -.14, 1.3], cR: 1, lean: .15 })]]);
  const pp = WW.pilot.pos;
  lookF(pp.clone().add(V3(-.75, -1.15, .35)), pp.clone().add(V3(.4, .1, .45)), 29.4);
  return { set: 'corridor' };
};
// ---------------------------------------------------------------- s030 (62.11-63.61) close on the fist hanging over him, trembling; the broken tally wall behind
SH.c09_s030 = (T, u) => {
  CB.alarm(T, -.5, { dead: () => true, gain: .3 }); wallBroken(true); wreckOpen(T); pilotLie(T);
  use(K, KOVER.x, KOVER.y, 0, [[0, kStand({ RH: [.5, -.14, 1.25], cR: 1, lean: .18 })]]);
  return { set: 'corridor', post: () => { const f = K.W.wrR.clone().add(V3(.012 * Math.sin(T * 41), 0, .01 * Math.sin(T * 37))); lookF(f.clone().add(V3(-.2, -.8, -.25)), f.clone().add(V3(.15, .2, -.1)), 36); },
    after: () => vignette(.3 + .4 * ss(u / 1.5)) };
};
// ---------------------------------------------------------------- s031 (63.61-65.11) the hand opens; the face goes calm; he flinches, then opens his eyes
SH.c09_s031 = (T, u) => {
  CB.alarm(T, -.5, { dead: () => true, gain: .3 }); wallBroken(true); wreckOpen(T); pilotLie(T);
  const tO = 64.1; PL.face = T < tO + .3 ? 'closed, sad, grim' : 'normal, sad, o'; PL.live = { tremble: T < tO + .3 ? 1 : .3 };
  use(K, KOVER.x, KOVER.y, 0, [[0, kStand({ RH: [.5, -.14, 1.25], cR: 1, lean: .18 })], [tO, kStand({ RH: [.5, -.14, 1.25], cR: 1, lean: .18 })], [tO + .25, kStand({ RH: [.52, -.14, 1.22], cR: 0, lean: .15 }), 'out'], [65.0, kStand({ RH: [.2, -.2, 1.0], cR: .2, lean: .05 }), 'io']]);
  return { set: 'corridor', kface: T < tO ? 'rage, frown, grim' : 'normal, level, dash', post: () => { const head = K.W.hc; lookF(KOVER.clone().add(V3(1.7, -1.5, 1.45)), KOVER.clone().add(V3(.2, 0, 1.25)), 30); } };
};
// ---------------------------------------------------------------- s032 (65.11-67.15) he steps over him, walks into 417 and out through the hole; his palm runs across the last surviving marks; the bracelet 00:43
SH.c09_s032 = (T, u) => {
  CB.alarm(T, -2, { dead: () => true, gain: .3 }); wallBroken(true); wreckOpen(T); pilotLie(T);
  PL.face = 'normal, sad, o'; PL.live = { tremble: .3, gaze: [-.6, .3] };
  // the path: from over the pilot, -X along the corridor to the 417 door, then +Y into the cell to the hole (palm on the hole's right edge)
  // two legs on real steps with a cut between them: (1) he steps over the pilot and walks -X; (2) inside 417 he walks +Y to the hole, palm on its edge
  const p0 = KOVER.clone(), p2 = V3(C417 + .2, 3.6, 0), tS = 65.2, tC = 66.1, tT = 66.95;
  const edge = V3(HOLE.c.x + HOLE.w / 2 + .08, 5.56, 1.3), leg2 = T >= tC;
  const xe = 3 * .517, kb = kStand({ LH: [.06, .23, .72], RH: [.06, -.23, .72] });
  let along;
  if (!leg2) { along = p0; stage(K, p0.x, p0.y, Math.PI); use(K, p0.x, p0.y, Math.PI, [[0, kb], ...tkWalk(tS, 0, 3, .55, .3, { hz: .88 }, .12, .1)]); }
  else { along = p2; stage(K, p2.x, p2.y, Math.PI / 2);
    const rub = k => ({ ...kStand({ hx: xe, LF: [xe + .09, .12], RF: [xe - .09, -.12], LH: [.06, .23, .72] }), wR: wHand(K, edge.clone().add(V3(0, -.03, -.25 * k))), cR: 0, lean: .12 });
    use(K, p2.x, p2.y, Math.PI / 2, [[0, kb], ...tkWalk(tC, 0, 3, .517, .22, { hz: .88 }, .12, .1), [tT, rub(0), 'out'], [67.15, rub(.35), 'io']]); }
  K.display('00:43', 1); K.bandOn = true;
  const kxNow = leg2 ? p2 : V3(p0.x - Math.min(1.65, Math.max(0, T - tS) / .9 * 1.65), p0.y, 0);
  const cam = !leg2 ? [WW.pilot.pos.clone().add(V3(.7, -.8, .3)), V3(kxNow.x, kxNow.y, 1.0)] : [V3(C417 + .65, 3.4, 1.5), edge.clone().add(V3(-.3, 0, -.2))];
  lookF(cam[0], cam[1], 30);
  return { set: 'corridor', collision: { allowCollisionPairs: [['K.handR', '*.*']] }, after: () => { if (T > 66.6) { const c = S2(edge.clone().add(V3(0, 0, -.25 * ss((T - 66.6) / .5)))); g.save(); g.fillStyle = 'rgba(230,226,216,.8)'; for (let i = 0; i < 14; i++) { const qq = ((T * 2 + i * .17) % 1); g.fillRect(c[0] + (tkHash01(i) - .5) * 40 * PX, c[1] + qq * 120 * PX, 3 * PX, 3 * PX); } g.restore(); } } };
};
