// tartarus c05 block C (included by scenes/tartarus_c05.js): the montage, s018-s030.
// Marks: cell 417 (corridor set): x -3.74..-2.3, y 3..5.6, back wall (tally) at y 5.6, ceiling z 2.4; Kirito scratches standing at (-2.85, 5.05) facing +Y.
// The med pod (MP): bed top z .72 along X, head end at +X; lying Kirito = root on the bed surface (z .72) at x -.95, yaw PI (legs toward -X), torso leaned back flat.
// The chamber (GC, marks from block B): the jog line J0 (-2.9, -2.4) along yaw .62; the 5G fall: feet F5 (-.5, -1.5), yaw .62, chest about (.48, -.78).
const SPOON = M(new THREE.CylinderGeometry(.007, .007, .17, 6).rotateX(Math.PI / 2), steelM, .002); SPOON.visible = false; PROPS.push(SPOON);
const CAL = (() => { const pages = [1, 2, 3, 4, 5, 6].map(n => texCanvas(256, 320, (c, w2, h2) => { c.fillStyle = '#ece6d6'; c.fillRect(0, 0, w2, h2); c.fillStyle = '#8a2a22'; c.fillRect(0, 0, w2, 64); c.fillStyle = '#f4efe2'; c.font = '700 40px "DejaVu Sans", sans-serif'; c.textAlign = 'center'; c.fillText('CYCLE ' + n, w2 / 2, 46);
    c.strokeStyle = 'rgba(40,36,30,.5)'; c.lineWidth = 2; for (let i = 0; i <= 7; i++) { c.beginPath(); c.moveTo(14 + i * 32.6, 80); c.lineTo(14 + i * 32.6, 300); c.stroke(); } for (let j = 0; j <= 5; j++) { c.beginPath(); c.moveTo(14, 80 + j * 44); c.lineTo(242, 80 + j * 44); c.stroke(); }
    c.strokeStyle = 'rgba(160,30,24,.85)'; c.lineWidth = 3; const r = rng(n); for (let k = 0; k < 30; k++) { const x = 14 + (k % 7) * 32.6, y = 80 + Math.floor(k / 7) * 44; c.beginPath(); c.moveTo(x + 6, y + 8); c.lineTo(x + 27, y + 36); c.moveTo(x + 27, y + 8); c.lineTo(x + 6, y + 36); c.stroke(); } }));
  const back = new THREE.Mesh(new THREE.PlaneGeometry(.3, .375), cel417('#ffffff', '#8a8680', null, 0, pages[0])), flip = new THREE.Group(), page = new THREE.Mesh(new THREE.PlaneGeometry(.3, .375).translate(0, -.1875, 0), cel417('#ffffff', '#8a8680', null, 0, pages[0]));
  page.material.side = THREE.DoubleSide; flip.add(page); scene.add(back, flip); back.visible = flip.visible = false;
  const tape = M(new THREE.BoxGeometry(.08, .005, .03), cel417('#d8cfa8', '#6a6450', null, 0), 0); scene.add(tape); tape.visible = false; PROPS.push(back, flip, tape);
  return (pos, u) => { const n = clamp(u * 6, 0, 5.999), i = Math.floor(n), f = ss((n - i) / .35);   // pos: top centre on the wall (wall faces -Y)
    back.visible = flip.visible = tape.visible = true; back.position.copy(pos).add(V3(0, -.004, -.1875)); back.rotation.set(Math.PI / 2, 0, 0); back.material.uniforms && 0;
    const setMap = (m, t) => { if (m.material.userData.U) m.material.userData.U.uMap && (m.material.userData.U.uMap.value = t); m.material.map = t; m.material.needsUpdate = true; };
    setMap(back, pages[Math.min(5, i + 1)]); setMap(page, pages[i]); flip.position.copy(pos).add(V3(0, -.008, 0)); flip.rotation.set(Math.PI / 2 - f * 2.6, 0, 0); page.visible = i < 5 || f < 1; tape.position.copy(pos).add(V3(0, -.01, .005)); }; })();
const cellLight = T => { CB.night(T, { cell: 1.6, kael: .4 }); };
const CELL_BACK = V3(-3.02, 5.6, 1.2);
// standing scratch: Kirito at the back wall, the bent spoon in the right hand, scratching at a wall point that ticks every `dt`
function kScratch(T, sp, dt = .18) { const ph = (T % dt) / dt, wp = V3(sp.x, 5.585, sp.z - .06 * ss(ph)); K.root.position.set(sp.x + .12, 5.2, 0); const wl = loc(K, wp);
  use(K, sp.x + .12, 5.2, Math.PI / 2, [[0, P_STAND({ hp: .1, lean: .1, wR: [wl.x, wl.y, wl.z, 1], cR: 1, LH: [.15, .3, 1.0], cL: .4 })]]); K.face = 'determined'; K.motion = false;
  return () => { SPOON.visible = true; const wr = K.W.wrR; SPOON.position.copy(wr.clone().lerp(wp, .55)); SPOON.lookAt(wp); SPOON.rotateX(Math.PI / 2); }; }
// ---------------------------------------------------------------- s018 (44.10-48.77) the tally wall fills with half a year; the calendar flips six cycles; intercut on the beats: Stand (46.40) / Fall (47.40) / Stand again (48.00)
SH.c05_s018 = (T, u) => {
  if (T < 46.4) {
    const f = .02 + .14 * ss((T - 44.2) / 2.1); TALLY(f, 0, 0, 0, 3); cellLight(T);
    const sp = V3(-2.62 + .05 * Math.sin(T * 3.3), 5.585, .95 + .08 * Math.cos(T * 2.1)), post = kScratch(T, sp, .16);
    CAL(V3(-3.45, 5.59, 1.8), (T - 44.15) / 2.2);
    lookF(V3(-3.4, 4.05, 1.35), V3(-3.15, 5.6, 1.3), 30);
    return { set: 'corr', post };
  }
  chamberBase(T, 'beam', { dial: 3, screen: '3G', lever: 1, wrap: 34 }); GC.crate.position.set(KC.x, KC.y, 0);
  use(KA, KC.x, KC.y, Math.PI - .35, [[0, kaelSit({ RH: [.25, -.1, .98], cR: .9 })]]); KA.face = 'normal, frown, grim'; KA.live = { blink: blinkAt(T, 4), gaze: [.4, -.5] };
  const shk = .02 * Math.sin(T * 41);
  if (T < 47.4) {   // Stand: from the knee all the way up, shaking (side angle)
    use(K, KM.x, KM.y, KMY, [[46.4, P_KNEE({ hp: .3 })], [46.75, P_KNEE({ hz: .62, lean: .3, LH: [.3, .2, .42], RH: [.28, -.2, .4] }), 'out'], [47.15, P_STAND({ hz: .84 + shk, lean: .25, hp: .3, LH: [.15, .3, .6], RH: [.15, -.3, .6] }), 'out']]);
    K.face = 'angry'; K.motion = false;
    lookF(V3(KM.x - 2.2, KM.y - 2.2, 1.0), V3(KM.x, KM.y, .95), 30);
    return { set: 'gc' };
  }
  if (T < 48.0) {   // Fall: from above
    const tF = 47.55, fall = clamp((T - tF) / .12, 0, 1);
    use(K, KM.x, KM.y, KMY, [[0, P_STAND({ hz: .84, lean: .3, hp: .35 })], [tF, P_STAND({ hz: .82, lean: .35, hp: .4 })], [tF + .08, P_LIE({ hyw: .9 }), 'snap']]); K.motion = false;
    if (fall > 0) tip(K, KMY, Math.PI / 2 * .985 * ei(fall), .13 * fall); K.face = T < tF ? 'angry' : 'surprised';
    const sq = T - tF - .12; if (sq > 0) PUFF.burst(sq, KM.clone().addScaledVector(fwdOf(KMY), .9), { count: 18, r0: .3, r1: 1.5, size: .1, life: .6, up: .04, flat: 1, seed: 51 });
    const cp = KM.clone().addScaledVector(fwdOf(KMY), .9); lookF(V3(cp.x + .3, cp.y - .3, 3.9).add(shake(T, decay(sq, .05, 10))), V3(cp.x + .4, cp.y, 0), 24);
    return { set: 'gc' };
  }
  // Stand again: push-up -> knee -> up (low front angle)
  use(K, KM.x, KM.y, KMY, [[48.0, P_PUSH({ hz: .2, lean: 1.5, hp: -.5 })], [48.25, P_PUSH({ hz: .46, lean: 1.22 }), 'out'], [48.5, P_KNEE({ hp: .35 }), 'out'], [48.77, P_STAND({ hz: .8, lean: .3, hp: .4, LH: [.2, .3, .6], RH: [.2, -.3, .6] }), 'out']]);
  K.face = 'angry'; K.motion = false;
  lookF(KM.clone().addScaledVector(fwdOf(KMY), 1.7).add(V3(0, 0, .35)), KM.clone().add(V3(0, 0, .7)), 30);
  return { set: 'gc' };
};
// lying on the pod bed (root on the bed surface, torso leaned back flat, legs straight along the bed; facing -X so the head is at +X)
const POD_ROOT = V3(-.1, 0, .72);   // yaw PI: legs toward -X, the torso leans back so the head lies at +X
const P_BED = (e = {}) => tkAt(0, { hz: .1, lean: -1.48, hp: -.1, LF: [.88, .12], RF: [.88, -.12], LFz: .02, RFz: .02, LH: [-.1, .33, .76], RH: [-.1, -.33, .76], cL: 1, cR: 1, idle: 0, ...e });
function kPod(T, e = {}) { use(K, POD_ROOT.x, POD_ROOT.y, Math.PI, [[0, P_BED({ hyw: .1 * Math.sin(T * 1.1), LH: [-.1, .33, .76 + .02 * Math.sin(T * 1.9)], ...e })]], POD_ROOT.z); K.motion = false; }
// ---------------------------------------------------------------- s019 (48.77-50.27) top-down: he lies in the glowing blue pod gritting his teeth, gripping its edges
SH.c05_s019 = (T, u) => {
  MP.light(T); MP.lid(0); MP.arms(T, false); MP.muscle(-1, T); MP.monitor(['TISSUE REPAIR: 12%'], '#7fd8ff');
  kPod(T, { cL: .9 + .1 * Math.sin(T * 13), cR: .9 + .1 * Math.sin(T * 11), hp: -.12 + .02 * Math.sin(T * 17) }); K.face = 'angry';
  lookF(V3(-.1, -.25, 3.0), V3(-.1, 0, .72), 26, Math.PI / 2);
  return { set: 'pods' };
};
// ---------------------------------------------------------------- s020 (50.27-53.13) macro: thin robotic arms stitch a torn muscle with threads of light; the fibres knit like a zipper; a white outline ghost of the muscle
SH.c05_s020 = (T, u) => {
  MP.light(T); MP.lid(0); MP.arms(T, true); const q = ss((T - 50.45) / 2.4); MP.muscle(q, T); MP.monitor(['TISSUE REPAIR: ' + Math.round(12 + 70 * q) + '%'], '#7fd8ff');
  const mp = MP.musclePos;
  lookF(mp.clone().add(V3(.05 + .03 * u, -.46 + .04 * u, .16)), mp.clone().add(V3(0, 0, -.01)), 42);
  return { set: 'pods', after: () => { const a = proj(mp.clone().add(V3(-.2, 0, 0))), b = proj(mp.clone().add(V3(.2, 0, 0))), k = .55 + .25 * Math.sin(T * 4); g.save(); g.strokeStyle = `rgba(255,255,255,${k})`; g.lineWidth = 2 * PX; g.shadowColor = '#fff'; g.shadowBlur = 8 * PX;
      const cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2, L = Math.hypot(b[0] - a[0], b[1] - a[1]) * .62, an = Math.atan2(b[1] - a[1], b[0] - a[0]);
      for (const s of [1, .7, .4]) { g.beginPath(); g.ellipse(cx, cy, L, L * .3 * s, an, 0, 7); g.stroke(); } g.restore(); } };
};
// ---------------------------------------------------------------- s021 (53.13-55.80) close on the pod monitor: it turns green: "TISSUE REPAIR: 100%. RETURN TO WORK."; the Helix logo in the corner
SH.c05_s021 = (T, u) => {
  MP.light(T); MP.lid(0); MP.arms(T, false); MP.muscle(-1, T);
  const pc = Math.min(100, Math.round(86 + 14 * ss((T - 53.2) / .9))), green = T > 54.2;
  MP.monitor(green ? ['TISSUE REPAIR: 100%', T > 55.1 ? 'RETURN TO WORK.' : ''] : ['TISSUE REPAIR: ' + pc + '%'], green ? '#7dff9a' : '#7fd8ff');
  kPod(T); K.face = 'serious';
  const mp = MP.monitorPos; lookF(mp.clone().add(V3(.35, -.95, .05)), mp.clone().add(V3(0, 0, 0)), 34);
  return { set: 'pods' };
};
// ---------------------------------------------------------------- s022 (55.80-60.66) the lid opens, he sits up (cut on action), hops down, rolls the healed shoulder, walks out through the white ghost skeleton with its red LIMIT line; in the chamber he slams the lever himself
SH.c05_s022 = (T, u) => {
  const tLid = 55.85, tUp = 56.0, tCut = 56.55, tCut2 = 58.95;
  if (T < tCut) {
    MP.light(T); MP.lid(ss((T - tLid) / .35)); MP.arms(T, false); MP.muscle(-1, T); MP.monitor(['TISSUE REPAIR: 100%', 'RETURN TO WORK.'], '#7dff9a');
    use(K, POD_ROOT.x, POD_ROOT.y, Math.PI, [[0, P_BED()], [tUp, P_BED()], [tUp + .3, P_BED({ lean: .15, hp: .1, LH: [.15, .3, .82], RH: [.15, -.3, .82], cL: .5, cR: .5 }), 'out']], POD_ROOT.z); K.motion = false; K.face = 'determined';
    lookF(V3(.7, -2.0, 1.35), V3(-.3, 0, .95), 30);
    return { set: 'pods' };
  }
  if (T < tCut2) {   // floor level: off the pod's -Y edge, stand, shoulder roll, turn, firm steps toward the exit (+X) through the ghost skeleton
    MP.light(T); MP.lid(1); MP.arms(T, false); MP.muscle(-1, T); MP.monitor(['TISSUE REPAIR: 100%', 'RETURN TO WORK.'], '#7dff9a');
    const x0 = -.25, y0 = -.42, roll = 57.35, tTurn = 57.72, tW = 57.95;
    if (T < tW) {   // home A: facing -Y (the camera side)
      const sitE = sitP(.72, 1, { LF: [.3, .13], RF: [.3, -.13], LH: [.15, .24, .62], RH: [.15, -.24, .62], cL: .7, cR: .7 });
      const st = (e = {}) => P_STAND({ hx: .3, LF: [.32, .15], RF: [.28, -.15], ...e });
      use(K, x0, y0, -Math.PI / 2, [[0, sitE], [tCut + .1, sitE], [tCut + .35, st({ hz: .82, lean: .2 }), 'in'], [tCut + .6, st(), 'out'],
        [roll, st({ hz: .9, hp: -.05 })], [roll + .22, st({ hz: .9, hp: .1, hyw: .35, shrug: .8, RH: [-.12, -.3, .95], cR: .3 }), 'out'], [tTurn - .1, st({ hz: .9 }), 'out'],
        [tTurn + .2, tkAtYaw(.3, Math.PI / 2, { hz: .9, LF: [.186, .085], RF: [.414, -.085] }), 'out']]);
    } else use(K, x0, y0 - .3, 0, [[tW, tkAt(0, { hz: .9 })], ...tkWalk(tW, 0, 7, .55, .27, { hz: .9, lean: .1 })]);
    K.face = 'determined';
    const hx = T < tW ? x0 : x0 + Math.min(3.5, (T - tW) / .27 * .55);
    lookF(V3(2.8, -.3, 1.45), V3(hx + .2, -.72, 1.0), 30);
    return { set: 'pods', after: () => { const fp = proj(V3(1.25, -.72, 0)), hp2 = proj(V3(1.25, -.72, 1.75)), a = ss((T - 57.9) / .3) * (1 - ss((T - 58.82) / .12)); ghostSkeleton(fp[0], fp[1], fp[1] - hp2[1], .85 * a, 0, .72); } };
  }
  // the chamber: he walks in to the panel and slams the lever down himself
  const lu = ss((T - 59.95) / .17); chamberBase(T, 'lamps', { dial: T > 60.15 ? 3 : 1, screen: T > 60.15 ? '3G' : '', lever: lu, wrap: 40, lamps: 1 });
  const g0 = GC.leverGrip(0), g1 = GC.leverGrip(1), root = V3(g0.x - .3 - 1.1, g0.y + .18, 0);
  K.root.position.copy(root); const l0 = loc(K, g0), l1 = loc(K, g1);
  use(K, root.x, root.y, 0, [...tkWalk(tCut2, 0, 2, .55, .3, { hz: .9, lean: .1 }), [59.75, tkAt(1.1, { hz: .9, lean: .1, wR: [l0.x, l0.y, l0.z, .85], cR: .8 })], [59.95, tkAt(1.1, { hz: .9, lean: .12, wR: [l0.x, l0.y, l0.z, 1], cR: 1 }), 'out'],
    [60.12, tkAt(1.1, { hz: .82, lean: .25, wR: [l1.x, l1.y, l1.z, 1], cR: 1 }), 'snap'], [60.66, tkAt(1.1, { hz: .84, lean: .2, wR: [l1.x, l1.y, l1.z, 1], cR: 1 }), 'out']]);
  K.face = 'determined';
  const lg = GC.leverGrip(lu), sq = T - 60.12; if (sq > 0) PUFF.burst(sq, V3(root.x + 1.1, root.y, .02), { count: 14, r0: .2, r1: 1.4, size: .08, life: .5, up: 0, flat: 1, seed: 53 });
  lookF(V3(root.x + .1, root.y - 2.2, 1.45).add(shake(T, decay(sq, .04, 10))), V3(g0.x - .3, g0.y, 1.25), 30);
  return { set: 'gc', after: () => { if (sq > 0 && sq < .25) { const c = proj(lg); hitSpark(c[0], c[1], sq, .6, 54); } } };
};
// ---------------------------------------------------------------- s023 (60.66-62.14) four ultra-fast cuts: in the pod, out of the pod, falling, in the pod; the pod display ticks DAY 211, 212, 213
SH.c05_s023 = (T, u) => {
  const i = Math.min(3, Math.floor((T - 60.66) / .37)), day = ['DAY 211', 'DAY 211', 'DAY 212', 'DAY 213'][i];
  if (i === 0 || i === 3) { MP.light(T); MP.lid(0); MP.arms(T, true); MP.muscle(-1, T); MP.monitor([day, 'TISSUE REPAIR'], '#7fd8ff'); kPod(T, { cL: 1, cR: 1 }); K.face = 'angry';
    lookF(i ? V3(.5, -.7, 1.65) : V3(-.1, -.25, 3.0), i ? V3(.2, 0, .9) : V3(-.1, 0, .72), i ? 30 : 26, i ? 0 : Math.PI / 2); return { set: 'pods', after: () => { const c = proj(MP.monitorPos); tkChalk(g, day, w * .78, h * .16, 70 * PX, 1, -.05, 1); } }; }
  if (i === 1) { MP.light(T); MP.lid(1); MP.arms(T, false); MP.muscle(-1, T); MP.monitor([day, 'RETURN TO WORK.'], '#7dff9a');
    use(K, 1.0, -.9, 0, tkWalk(60.9, 0, 3, .5, .12, { hz: .9, lean: .15 })); K.face = 'determined'; lookF(V3(2.8, -2.6, 1.1), V3(1.3, -.8, .9), 28); return { set: 'pods', after: () => tkChalk(g, day, w * .78, h * .16, 70 * PX, 1, -.05, 1) }; }
  chamberBase(T, 'lamps', { dial: 3, screen: '3G', lever: 1, wrap: 40, lamps: 1 });
  const tF = 61.45; use(K, KM.x, KM.y, KMY, [[0, P_STAND({ hz: .84, lean: .3, hp: .3 })], [tF, P_LIE({ hyw: .9 }), 'snap']]); K.motion = false; tip(K, KMY, Math.PI / 2 * .985 * ei((T - 61.4) / .1), .13 * clamp((T - 61.4) / .1, 0, 1)); K.face = 'surprised';
  lookF(V3(KM.x - 2.0, KM.y - 1.8, 1.0), V3(KM.x + .4, KM.y + .2, .5), 30);
  return { set: 'gc', after: () => tkChalk(g, day, w * .78, h * .16, 70 * PX, 1, -.05, 1) };
};
// heavy walk at 3 G: each contact key, then a knee buckle 0.12 s later, head down
function heavyWalk(t0, x0, n, step, dt, base = {}) { const Kk = []; for (const [t, p, e] of tkWalk(t0, x0, n, step, dt, { hz: .88, lean: .16, hp: .14, ...base }, .08, .1)) { Kk.push([t, p, e]); Kk.push([t + Math.min(.14, dt * .3), { ...p, hz: p.hz - .045, lean: p.lean + .05 }, 'out']); } return Kk; }
// ---------------------------------------------------------------- s024 (62.14-63.67) "Year two.": the tally wall (a third full), then wide: he walks the full length of the 3G room along a chalk line; Kael raises a brow and tears his bread in half
SH.c05_s024 = (T, u) => {
  if (T < 62.62) { TALLY(.33, 0, 0, 0, 2); cellLight(T); lookF(V3(-2.75, 3.75, 1.25), V3(-3.02, 5.6, 1.2), 30); return { set: 'corr', after: () => tkChalk(g, 'YEAR 2', w * .2, h * .2, 80 * PX, ss((T - 62.25) / .12), -.08, 1) }; }
  chamberBase(T, 'lamps', { dial: 3, screen: '3G', lever: 1, wrap: 40, lamps: 1 });
  const L0 = V3(-3.6, -1.2, 0), yaw = 0;
  use(K, L0.x, L0.y, yaw, heavyWalk(62.62, 1.2, 4, .56, .25)); K.root.position.x = L0.x + 1.2 * 0; K.face = 'determined';
  const tTear = 63.2;
  use(KA, KC.x, KC.y, Math.PI - .35, [[0, kaelSit({ RH: [.3, -.08, .9], LH: [.3, .08, .9], cR: .9, cL: .9 })], [tTear, kaelSit({ RH: [.3, -.08, .9], LH: [.3, .08, .9], cR: .9, cL: .9 })], [tTear + .1, kaelSit({ RH: [.28, -.24, .92], LH: [.28, .24, .92], cR: .9, cL: .9 }), 'snap']]);
  KA.face = T > 63.0 ? 'normal, raised, grim' : 'normal, frown, grim'; KA.live = { blink: 0, gaze: [-.4, -.2], brow: T > 63.0 ? 1 : 0 };
  CHLINE.visible = true; const ln = 5.4; CHLINE.scale.set(ln, 1, 1); CHLINE.position.set(L0.x + 1.2 + ln / 2 - .2, L0.y, .005);
  lookF(V3(-.6, -4.25, 2.3), V3(-.4, -.6, .6), 24);
  return { set: 'gc', post: () => { const tr = T > tTear; BREAD.visible = true; BREAD.position.copy(KA.W.wrR).add(V3(0, 0, .04)); BREAD.scale.set(tr ? .55 : 1, 1, 1); CRUST.visible = tr; CRUST.position.copy(KA.W.wrL).add(V3(0, 0, .04)); CRUST.scale.setScalar(1.4); },
    after: () => { const e = proj(V3(L0.x + 1.2 + ln - .2, L0.y, .05)); tkChalk(g, '✓', e[0], e[1] - 30 * PX, 70 * PX, ss((T - 63.4) / .12), 0, 1); } };
};
// ---------------------------------------------------------------- s026 (63.67-66.06) "Year five." orbit: he jogs, wobbly, arms pumping; Kael throws a crust at the back of his head; he speeds up. Chalk laps on the floor
const J0 = V3(-2.9, -2.4, 0), JY = .62;
SH.c05_s026 = (T, u) => {
  chamberBase(T, 'lamps', { dial: 3, screen: '3G', lever: 1, wrap: 40, lamps: 2 });
  const tThrow = 64.72, tHit = 65.02;
  const slow = tkRun(63.67, 0, 7, .62, .2, { hz: .84, lean: .3, roll: .06 }), fast = tkRun(tHit + .02, 7 * .31, 6, .78, .16, { hz: .82, lean: .42 });
  use(K, J0.x, J0.y, JY, [...slow.filter(k => k[0] < tHit), ...fast]); K.face = T < tHit ? 'determined' : 'surprised';
  if (T > tHit + .25) K.face = 'angry';
  use(KA, KC.x, KC.y, Math.PI - .35, [[0, kaelSit({ RH: [.25, -.1, .98], cR: .9 })], [tThrow - .2, kaelSit({ RH: [-.1, -.25, 1.15], cR: .9, twist: -.2 })], [tThrow, kaelSit({ RH: [.6, -.05, 1.15], cR: .2, twist: .15 }), 'snap'], [tThrow + .5, kaelSit({ RH: [.3, -.1, .98], cR: .7 }), 'out']]);
  KA.face = 'normal, frown, grim'; KA.live = { blink: blinkAt(T, 5), gaze: [-.3, -.1] };
  chalkAt(CHLAP, -1.4, -3.4, .3);
  const orb = -1.9 + 1.3 * eio(u / 2.39), c = V3(-.2, -.9, 0);
  return { set: 'gc', post: () => { const kh = K.W.hc, p0 = KA.W.wrR;
      if (T > tThrow && T < tHit) { const q = (T - tThrow) / (tHit - tThrow), p = p0.clone().lerp(kh.clone().add(V3(-.1, 0, .05)), q).add(V3(0, 0, .5 * Math.sin(Math.PI * q))); CRUST.visible = true; CRUST.position.copy(p); }
      else if (T >= tHit && T < tHit + .5) { const q = T - tHit; CRUST.visible = true; CRUST.position.copy(kh.clone().add(V3(-.3 * q, -.4 * q, 1.2 * q - 4.9 * q * q))); }
      const kp = K.W.hip.clone(); kp.z = 0; lookF(inRoom(kp.clone().add(V3(Math.cos(orb) * 3.0, Math.sin(orb) * 3.0, 0))).add(V3(0, 0, 1.4)), kp.clone().add(V3(0, 0, .8)), 26); },
    after: () => { if (T > tHit && T < tHit + .2) { const p = proj(K.W.hc.clone().add(V3(0, 0, .1))); hitSpark(p[0], p[1], T - tHit, .4, 55); } tkChalk(g, 'YEAR 5', w * .2, h * .18, 80 * PX, ss((T - 63.7) / .12), -.08, 1); } };
};
// ---------------------------------------------------------------- s027 (66.06-67.56) "Year seven.": the tally crawls over the corner onto the next wall (time-lapse)
SH.c05_s027 = (T, u) => {
  const q = ss(u / 1.3); TALLY(lerp(.7, .97, q), lerp(0, .22, q), 0, 0, 3); cellLight(T);
  lookF(V3(-2.62, 4.0, 1.15), V3(-2.4, 5.55, 1.25), 29.5);
  return { set: 'corr', after: () => tkChalk(g, 'YEAR 7', w * .2, h * .2, 80 * PX, ss((T - 66.1) / .12), -.08, 1) };
};
// ---------------------------------------------------------------- s028 (67.56-69.92) "Gravity: five G." Kael pulls the lever again; mid-stride Kirito slams face first; the plates crack in a star (impact frame)
const F5 = V3(-.5, -1.5, 0), Y5 = .62, CH5 = F5.clone().addScaledVector(fwdOf(Y5), 1.2);
SH.c05_s028 = (T, u) => {
  const tPull = 67.6, tHit = 67.82, hs = hitClock(T, [tHit], .1);
  chamberBase(T, 'lamps', { dial: T < tPull ? 3 : 3 + 2 * eo((T - tPull) / .3), screen: T > 68.76 ? '5G' : '3G', lever: T < tPull ? 0 : ss((T - tPull) / .12), wrap: 40, lamps: 2 });
  GC.crack(0, CH5.x, CH5.y, .95, T < tHit ? 0 : eo((T - tHit) / .08));
  KA.root.position.set(KAP.x + .1, KAP.y - .2, 0); const lg = loc(KA, GC.leverGrip(T < tPull ? 0 : ss((T - tPull) / .12)));
  use(KA, KAP.x + .1, KAP.y - .2, -.2, [[0, kaelBase({ wR: [lg.x, lg.y, lg.z, 1], cR: 1, hyw: -.6 })], [tPull + .12, kaelBase({ wR: [lg.x, lg.y, lg.z, 1], cR: 1, hyw: -.8, hz: .76, lean: .5 }), 'snap'], [68.4, kaelBase({ wR: [lg.x, lg.y, lg.z, 1], cR: 1, hyw: -.9, hz: .78, lean: .45 }), 'out']]);
  KA.face = 'normal, frown, grim'; KA.live = { blink: blinkAt(T, 3), gaze: [-.6, -.3] };
  const fall = clamp((hs - tPull - .06) / (tHit - tPull - .06), 0, 1);
  use(K, F5.x - .6, F5.y - .42, Y5, [...tkRun(67.0, 0, 6, .62, .2, { hz: .84, lean: .3 }).filter(k => k[0] < tPull + .06), [tPull + .08, P_LIE({ hyw: -.9, LH: [.3, .35, 1.25], RH: [.32, -.33, 1.25] }), 'snap']]);
  K.motion = false; K.freezeAt = hs; K.face = T < tPull ? 'determined' : 'surprised';
  if (fall > 0) { K.root.position.copy(F5); tip(K, Y5, Math.PI / 2 * .985 * ei(fall), .13 * fall); }
  const sq = T - tHit; if (sq > 0) { PUFF.burst(sq, CH5, { count: 22, r0: .3, r1: 1.8, size: .11, life: .8, up: .05, flat: 1, seed: 57 }); SPK.emit(sq, CH5.clone().add(V3(0, 0, .05)), { count: 20, speed: 2.2, dir: V3(0, 0, 1), cone: 1.4, life: .35, floor: .01, seed: 58 }); }
  lookF(V3(-1.6, -4.1, 1.35).add(shake(T, decay(sq, .1, 7))), V3(1.6, -.6, .7), 26);
  return { set: 'gc', after: () => { const c = proj(CH5); if (sq >= 0 && sq < .07) impactFrame(c[0], c[1], true, 59); if (sq > .05 && sq < .35) hitSpark(c[0], c[1], sq - .05, 1.3, 60);
      const sp = proj(GC.panelPos.clone().add(V3(-.05, 0, .3))); if (T > 68.76) tkChalk(g, '5G', sp[0], sp[1], 80 * PX, ss((T - 68.76) / .12), .1, 1); } };
};
// ---------------------------------------------------------------- s029 (69.92-71.56) floor level: his face, now angry, cheek on the cracked plate: "I hate you." The star crack flashes white for a frame
SH.c05_s029 = (T, u) => {
  chamberBase(T, 'lamps', { dial: 5, screen: '5G', lever: 1, wrap: 40, lamps: 2 }); GC.crack(0, CH5.x, CH5.y, .95, 1);
  kFlat(K, F5, Y5, T, { LH: [.3, .35, 1.25], RH: [.32, -.33, 1.25], cL: .8, cR: .8 }, -.9); K.face = KF.sample(T);
  return { set: 'gc', post: () => { const hc = K.W.hc, fd = faceDir(K); fd.z = Math.max(fd.z, .05); lookF(hc.clone().addScaledVector(fd.normalize(), 1.3).add(V3(0, 0, .05)), hc.clone(), 32, -ROLL14); },
    after: () => { if (T > 70.3 && T < 70.34) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .6; g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.restore(); } } };
};
// ---------------------------------------------------------------- s030 (71.56-76.56) low angle: Kael over him; crouches eye to eye ("Hate gets you up faster than hope"), rises ("Stand."); Kirito plants his palms, the plates bend, one knee, all the way up
SH.c05_s030 = (T, u) => {
  chamberBase(T, 'lamps', { dial: 5, screen: '5G', lever: 1, wrap: 40, lamps: 2 }); GC.crack(0, CH5.x, CH5.y, .95, 1);
  const fw = fwdOf(Y5), lf = leftOf(Y5), head = F5.clone().addScaledVector(fw, 1.72), kp = head.clone().addScaledVector(fw, .75);
  const tCr = 72.0, tUp = 75.0, tPalm = 72.6, tPush = 73.3, tKnee = 74.55, tStand = 75.8;
  const crouch = tkAt(0, { hz: .45, lean: .35, hp: .1, LF: [.3, .18], RF: [-.15, -.16], LH: [.32, .2, .88], RH: [.3, -.2, .86], cL: .7, cR: .7, idle: 1 });
  use(KA, kp.x, kp.y, Y5 + Math.PI, [[0, kaelCross({ hp: .45 })], [tCr, kaelCross({ hp: .45 })], [tCr + .4, crouch, 'out'], [tUp, crouch], [tUp + .5, kaelCross({ hp: .5 }), 'out']]);
  KA.face = T < 72.7 ? 'normal, raised, grim' : 'rage, frown, grim'; KA.live = { open: mouthOpen('kael', T), blink: blinkAt(T, 6), gaze: [0, -.5] };
  // Kirito: lies (palms by the shoulders) -> push-up -> knee -> up. The plates dent under the palms (cracks 1, 2).
  const palm = { LH: [.12, .32, 1.25], RH: [.12, -.32, 1.25], cL: .1, cR: .1 };
  if (T < tPush) { kFlat(K, F5, Y5, T, T < tPalm ? { LH: [.3, .35, 1.25], RH: [.32, -.33, 1.25], cL: .8, cR: .8 } : palm, -.9 + ss((T - 72.2) / .4) * .9); }
  else { use(K, F5.x + fw.x * .05, F5.y + fw.y * .05, Y5, [[tPush, P_PUSH({ hz: .2, lean: 1.5, hp: -.5 })], [tPush + .9, P_PUSH({ hz: .47, lean: 1.2 }), 'out'], [tKnee, P_KNEE({ hp: .35 }), 'out'], [tStand - .2, P_KNEE({ hp: .1, lean: .3 })], [tStand + .5, P_STAND({ hz: .86, hp: -.05, lean: .1 }), 'out'], [76.56, P_STAND({ hz: .87, hp: -.08 })]]); K.motion = false; }
  K.face = KF.sample(T); if (T > tPush && T < tStand + .3) K.face = 'angry';
  const pl = F5.clone().addScaledVector(fw, .75).addScaledVector(lf, .3), pr = F5.clone().addScaledVector(fw, .75).addScaledVector(lf, -.3);
  const dent = T < tPush ? 0 : 1 + .9 * ss((T - tPush) / 1.0); GC.crack(1, pl.x, pl.y, .35, dent); GC.crack(2, pr.x, pr.y, .35, dent);
  chalkAt(CH5G, F5.x + lf.x * 1.1 + fw.x * .4, F5.y + lf.y * 1.1 + fw.y * .4, Y5 + Math.PI / 2);
  const mid = F5.clone().addScaledVector(fw, 1.85), push = ss(u / 5);
  lookF(inRoom(mid.clone().addScaledVector(lf, -lerp(4.0, 3.6, push))).add(V3(0, 0, 1.0)), mid.clone().add(V3(0, 0, lerp(1.0, 1.15, ss((T - tKnee) / 1.2)))), 26);
  return { set: 'gc', after: () => { const a = ss((T - tPush) / .3) * (1 - ss((T - tStand) / .3)); if (a > 0) { const c = proj(K.W.hip.clone().add(V3(0, 0, .9))); g.save(); g.strokeStyle = `rgba(255,255,255,${a * .85})`; g.lineWidth = 3 * PX; g.shadowColor = '#fff'; g.shadowBlur = 10 * PX;
        for (let i = 0; i < 3; i++) { const x = c[0] + (i - 1) * 55 * PX, y = c[1] - 120 * PX + Math.sin(T * 9 + i) * 4 * PX; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 85 * PX); g.moveTo(x - 16 * PX, y + 66 * PX); g.lineTo(x, y + 85 * PX); g.lineTo(x + 16 * PX, y + 66 * PX); g.stroke(); } g.restore();
        tkChalk(g, '×5', c[0], c[1] - 150 * PX, 80 * PX, a, -.06, 1); } } };
};
