// tartarus c07 block A (included by scenes/tartarus_c07.js): s001-s006. Year forty: the carry, the mess hall, the protection line, the camera feed, the guards.
// Marks: cell 417 tally wall y 5.58 (corridor set); the rings deck: Kirito's carry route y 1.4, x -5 -> 4 (+X, left to right for a camera at -Y);
// the workers along the panel wall (y 3.2) and the railing (y -2.2); the guards' pillar at (-1.6, -.9); the crooked pipe on the panel wall at (3.6, 3.82, 1.25).
// Mess hall: his walk lane y -5.9 along the -Y wall (the line pressed flat at y -6.72), Grunt on the far bench of table y -4.6 at x 3.3 facing +Y;
// the protection aisle y 0 (he walks -X toward a low camera), offerings at x 2.9.

// soft focus: blur a feathered ellipse of the finished frame around a world point (the background actor), r in px
const softCv = document.createElement('canvas'); softCv.width = w; softCv.height = h; const softG = softCv.getContext('2d');
function softFocus(v, rx, ry, px = 7) {
  const [cx, cy] = proj(v); softG.clearRect(0, 0, w, h); softG.save(); softG.filter = `blur(${px * PX}px)`; softG.drawImage(cv, 0, 0); softG.restore();
  softG.globalCompositeOperation = 'destination-in'; const gr = softG.createRadialGradient(cx, cy, 0, cx, cy, 1); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(.7, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  softG.save(); softG.translate(cx, cy); softG.scale(rx, ry); softG.translate(-cx, -cy); softG.fillStyle = gr; softG.fillRect(cx - 1, cy - 1, 2, 2); softG.restore(); softG.globalCompositeOperation = 'source-over';
  g.drawImage(softCv, 0, 0); }
function shadowWipe(u) { if (u <= 0) return; const x = w * (1.3 - 1.9 * eio(u)); g.save(); const gr = g.createLinearGradient(x - w * .35, 0, x + w * .35, 0); gr.addColorStop(0, 'rgba(6,5,8,0)'); gr.addColorStop(.35, 'rgba(6,5,8,.96)'); gr.addColorStop(.65, 'rgba(6,5,8,.96)'); gr.addColorStop(1, 'rgba(6,5,8,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.restore(); }
function whipDown(u, dir = 1) { if (u <= 0) return; smear(0, dir * 60 * PX * u, 9); g.save(); g.fillStyle = `rgba(10,10,14,${.55 * u})`; g.fillRect(0, 0, w, h); g.restore(); }
function whipSide(u, dir = 1) { if (u <= 0) return; smear(dir * 80 * PX * u, 0, 9); g.save(); g.fillStyle = `rgba(10,10,14,${.5 * u})`; g.fillRect(0, 0, w, h); g.restore(); }
function irisClose(u, cx = w / 2, cy = h / 2) { if (u <= 0) return; const R0 = Math.hypot(w, h) * .6, r = R0 * (1 - eio(u)); g.save(); g.fillStyle = '#050506'; g.beginPath(); g.rect(0, 0, w, h); g.moveTo(cx + r, cy); for (let i = 6; i >= 0; i--) { const a = i / 6 * Math.PI * 2 + u * 1.2; g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } g.fill('evenodd'); g.restore(); }
// the carry pose: the component on the right shoulder, right hand up on its rim, left arm swinging low
const CARRY = { RH: [.02, -.34, 1.72], cR: .7, shrug: .25, LH: [.04, .25, .7], cL: .5 };
function compOnShoulder(scale = .82) { COMP.visible = true; COMP.scale.setScalar(scale); const sh = K.W.shR, yaw = HOME.K[1]; COMP.position.copy(sh).add(V3(0, 0, .08)).addScaledVector(leftOf(yaw), -.08); COMP.rotation.set(0, 0, yaw); }
// ---------------------------------------------------------------- s001 (0-2.85) macro: the nail closes a bundle of five; "YEAR 40"; hard pull-out into the rings: the carry, "≈ 1 CAR"
SH.c07_s001 = (T, u) => {
  const tCut = .8;
  if (T < tCut) {   // cell 417: the fingernail scratches the slash over four strokes
    CB.night(T);
    const kp = V3(-2.98, 4.92, 0), a0 = V3(-3.08, 5.56, 1.47), a1 = V3(-2.92, 5.56, 1.33), q = eio((T - .12) / .5), tip = a0.clone().lerp(a1, q);
    const tw = tip.clone().sub(kp);
    use(K, kp.x, kp.y, Math.PI / 2, [[0, tkAt(0, { hz: .9, lean: .12, hp: .2, wR: [tw.x, tw.y - .1, tw.z - .02, 1], cR: .2, ixR: 1, LH: [.05, .24, .72], idle: 1 })]]);
    K.face = 'serious'; K.cadence = 2;
    lookF(V3(-2.62, 5.08, 1.5), V3(-3.0, 5.56, 1.4), 38);
    return { set: 'corr', after: () => {
      g.save(); g.strokeStyle = 'rgba(245,242,232,.95)'; g.lineCap = 'round'; g.lineWidth = 5 * PX;
      for (let i = 0; i < 4; i++) { const xx = -3.06 + i * .04, p0 = proj(V3(xx, 5.555, 1.48)), p1 = proj(V3(xx, 5.555, 1.33)); g.beginPath(); g.moveTo(...p0); g.lineTo(...p1); g.stroke(); }
      const s0 = proj(a0), s1 = proj(tip); g.lineWidth = 6 * PX; g.beginPath(); g.moveTo(...s0); g.lineTo(...s1); g.stroke(); g.restore();
      tkChalk(g, 'YEAR 40', w * .73, h * .26, 120 * PX, ss((T - .38) / .15), -.06, ss((T - .38) / .3)); } };
  }
  IRG.light(T);
  const kp = V3(-3.6, 1.4, 0), KY = 0, step = .62, dt = .38, t0 = .62;
  use(K, kp.x, kp.y, KY, [...kWalk(t0, 0, 7, step, dt, { ...CARRY, lean: .02 })]); K.face = 'serious';
  // workers stop hauling and watch him pass
  const WK = [[-2.4, 3.1, -1.9], [-.6, 3.3, -1.6], [1.2, 3.0, -1.5], [2.9, 3.25, -1.4], [-7.6, -1.9, .9], [4.6, -2.0, 2.3]];
  WK.forEach(([x, y, yw], i) => { const c = CROWD[i]; use(c, x, y, yw, [[0, tkAt(0, { hz: .86, lean: .35, hp: .3, LH: [.42, .18, .5], RH: [.42, -.18, .5], cL: 1, cR: 1, idle: 1 })], [1.1 + i * .12, tkAt(0, { hz: .88, lean: .3, hp: .3, LH: [.42, .18, .5], RH: [.42, -.18, .5], cL: 1, cR: 1 })], [1.35 + i * .12, tkAt(0, { hz: .91, lean: .05, hp: -.05, hyw: (K.root.position.x > x ? .3 : -.3) * Math.sign(yw), LH: [.06, .22, .7], RH: [.06, -.22, .7], cL: .6, cR: .6, idle: 1 }), 'out']]); c.face = 'normal, raised, o'; });
  // camera: the hard pull-out (0.8-1.25) from his shoulder back to a tracking two-thirds wide, then the track
  const kx = kp.x + clamp((T - t0) / dt, 0, 7) * step, pull = eo((T - tCut) / .42);
  const near = V3(kx + .9, .2, 1.95), far = V3(kx - .2, -6.4, 1.7), cp = near.clone().lerp(far, pull);
  const step0 = Math.floor((T - t0) / dt), sinceStep = T - (t0 + Math.max(0, step0) * dt);
  lookF(cp.add(shake(T, decay(sinceStep, .012, 14))), V3(kx + .35, 1.4, 1.45 + .3 * (1 - pull)), 30 + 10 * (1 - pull));
  return { set: 'rings', speed: T < tCut + .3 ? 1 - pull : 0, post: () => {
    compOnShoulder();
    for (let i = 0; i < 7; i++) { const tc = t0 + (i + 1) * dt - .02; if (T > tc && T < tc + .5) PUFF.burst(T - tc, (i % 2 ? K.W.anL : K.W.anR).clone().setZ(.02), { count: 5, r0: .05, r1: .3, size: .05, life: .45, up: .01, flat: .9, seed: 140 + i }); } },
    after: () => {
      if (T < tCut + .22) { const q = 1 - (T - tCut) / .22; smear(0, 0, 1); g.save(); g.globalAlpha = .6 * q; g.strokeStyle = '#fff'; g.lineWidth = 2 * PX; const r = rng(17); for (let i = 0; i < 44; i++) { const a = r() * 7, r0 = (.15 + r() * .2) * w, r1 = r0 + (.2 + r() * .4) * w * q; g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * r0, h / 2 + Math.sin(a) * r0); g.lineTo(w / 2 + Math.cos(a) * r1, h / 2 + Math.sin(a) * r1); g.stroke(); } g.restore(); }
      const tW = wt('weakest', 1.0), cp2 = proj(COMP.position.clone().add(V3(0, 0, .5)));
      ghostCar(cp2[0], cp2[1], 260 * PX, .85 * ss((T - tW + .1) / .15) * (1 - ss((T - 2.5) / .25)), ss((T - tW + .1) / .35));
      const fp = proj(V3(kx + .4, 1.0, 0)); tkChalk(g, '≈ 1 CAR', fp[0], fp[1] + 40 * PX, 90 * PX, ss((T - tW - .2) / .15), -.05, ss((T - tW - .2) / .35));
      shadowWipe((T - 2.55) / .3); } };
};
// ---------------------------------------------------------------- s002 (2.85-4.49) the mess hall glide: the line flattens; Grunt hides his tray, the paste splats on the ceiling
SH.c07_s002 = (T, u) => {
  MH.light(T);
  const t0 = 2.75, step = .56, dt = .34, kp = V3(.6, -5.92, 0), tSnap = wt('leave', 3.6) - .08;
  use(K, kp.x, kp.y, 0, [...kWalk(t0, 0, 6, step, dt, { RH: [.38, -.2, 1.02], cR: .9, LH: [.04, .25, .7], hyw: 0 })]); K.face = 'serious';
  const kx = kp.x + clamp((T - t0) / dt, 0, 6) * step;
  for (let i = 0; i < 8; i++) { const c = CROWD[i % CROWD.length], x = -.8 + i * .8, react = ss((T - (2.85 + (x - kp.x) / (step / dt) * .7)) / .18);
    use(c, x, -6.72 + .18 * (1 - react), Math.PI / 2, [[0, tkAt(0, { hz: .9, lean: .12 - .3 * react, hp: .1 - .2 * react, LH: [.25 - .15 * react, .1, 1.05], RH: [.25 - .15 * react, -.1, 1.05], cL: .9, cR: .9, idle: 1 })]]); c.face = react > .5 ? 'wide, raised, o' : 'normal, level, dash'; }
  const gp = V3(4.3, -4.02, 0), gk = GR.scale;
  const gBase = { hz: (MH.benchZ + .06) / gk, lean: .2, hp: .15, LF: [.42, .14], RF: [.42, -.14], LH: [.42, .16, .82 / gk], RH: [.42, -.16, .82 / gk], cL: .4, cR: .4, idle: 1 };
  use(GR, gp.x, gp.y, -Math.PI / 2, [[0, tkAt(0, gBase)], [tSnap - .1, tkAt(0, { ...gBase, hyw: .7, hp: .05 })], [tSnap, tkAt(0, { ...gBase, lean: -.05, hp: .45, hyw: 0, LH: [-.25, .2, .62 / gk], RH: [-.25, -.2, .62 / gk], shrug: .6 }), 'snap'], [4.49, tkAt(0, { ...gBase, lean: -.02, hp: .5, LH: [-.25, .2, .62 / gk], RH: [-.25, -.2, .62 / gk], shrug: .4 })]]);
  GR.face = T < tSnap ? 'normal, level, dash' : 'normal, sad, frown'; GR.live = { blink: blinkAt(T, 3), gaze: T < tSnap ? [.4, 0] : [0, -.7] };
  const cx = .9 + 2.4 * ss((T - 2.85) / 1.64);
  lookF(V3(cx, -1.0, 2.5), V3(cx + .3, -6.0, 1.05), 30);
  return { set: 'mess', speed: 0, post: () => {
    TRAY.visible = true; TRAY.position.copy(K.W.wrR).add(V3(.06, .1, .02)); TRAY.rotation.set(0, 0, 0);
    TRAYG.visible = true; if (T < tSnap) TRAYG.position.set(gp.x, gp.y - .5, MH.tableTop + .015); else TRAYG.position.copy(GR.W.wrR.clone().lerp(GR.W.wrL, .5)).add(V3(0, 0, .02)); TRAYG.rotation.set(T < tSnap ? 0 : .6, 0, 0);
    const q = (T - tSnap) / .32;   // the paste flies off the tray to the ceiling and splats
    if (q > 0 && q < 1) { PASTE.visible = true; PASTE.position.set(gp.x, gp.y - .5 + .3 * q, MH.tableTop + (4.36 - MH.tableTop) * eo(q)); PASTE.scale.set(1, 1, 1 + 1.5 * (1 - q)); }
    if (q >= 1) { SPLAT.visible = true; SPLAT.position.set(gp.x, gp.y - .2, 4.385); SPLAT.rotation.set(Math.PI, 0, 0); SPLAT.scale.setScalar(.4 + .6 * eo((T - tSnap - .32) / .08)); }
    if (T > 4.15) { const d = (T - 4.15) / .34; PASTE.visible = true; PASTE.scale.set(.6, .6, 1.8); PASTE.position.set(cx + .1, -1.5, 4.3 - 3.6 * d * d); } },
    after: () => {
      // half a second of the white ghost of c04_s011: Grunt flicks tiny Kirito over the bench, the same arc
      const ga = .8 * ss((T - 3.1) / .1) * (1 - ss((T - 3.55) / .12)); if (ga > 0) { const g0 = proj(V3(gp.x, gp.y, 1.0)), arc = []; for (let i = 0; i <= 10; i++) arc.push(proj(V3(gp.x - .3 - i * .13, gp.y - .6, 1.1 + .9 * Math.sin(i / 10 * Math.PI)))); dashedPath(arc, ga, ss((T - 3.1) / .35)); const p = arc[Math.min(10, Math.round(10 * ss((T - 3.1) / .35)))]; ghostHuman(p[0], p[1], 60 * PX, ga); }
      whipDown((T - 4.22) / .27); } };
};
// ---------------------------------------------------------------- s003 (4.49-6.47) low angle push-in: offerings at his feet, the gang turns away, his foot slides the rations back
SH.c07_s003 = (T, u) => {
  MH.light(T); MH.nearWall.visible = false;
  const kp = V3(5.6, 0, 0), KY = Math.PI, t0 = 4.45, step = .58, dt = .42, n = 4, tKneel = wt('come', 4.6), tTurn = wt('protection', 5.4);
  use(K, kp.x, kp.y, KY, kWalk(t0, 0, n, step, dt, { LH: [.05, .24, .7], RH: [.05, -.24, .7], hyw: 0, hp: .1 })); K.face = 'serious';
  const kx = kp.x - clamp((T - t0) / dt, 0, n) * step;
  // offerings: the four-arm drops his ration like an offering, two insects kneel beside him
  const RP = [V3(3.95, .32, 0), V3(3.85, -.28, 0), V3(4.05, .02, 0)];
  const kneel = (a, x, y, yw, tk, e = {}) => { const base = tkAt(0, { hz: .55, lean: .55, hp: .3, LF: [.25, .14], RF: [-.35, -.14], LH: [.45, .18, .4], RH: [.45, -.18, .4], cL: .1, cR: .1, idle: 1, ...e }); use(a, x, y, yw, [[0, tkAt(0, { hz: .9, idle: 1, LH: [.3, .15, .95], RH: [.3, -.15, .95] })], [tk, base, 'snap'], [6.47, base]]); };
  kneel(F0, 3.5, 1.3, -Math.PI / 2 + .2, tKneel, { L2H: [.4, .2, .5], R2H: [.4, -.2, .5] }); F0.face = 'normal, sad, o';
  kneel(I[0], 3.35, -1.25, Math.PI / 2 - .2, tKneel + .1); kneel(I[1], 4.2, -1.45, Math.PI / 2 - .1, tKneel + .18); I[0].face = I[1].face = 'normal, raised, dash';
  // the gang closing in from the back sees who it is, turns and walks off fast
  R.forEach((a, i) => { const x0 = 9.6 + (i % 2) * .7, y0 = -1.2 + i * .8; const keys = [...tkWalk(4.4, 0, 3, .5, .36, { hz: .88, lean: .2, LH: [.15, .25, .7], RH: [.15, -.25, .7], cL: 1, cR: 1 })];
    if (T < tTurn + .05) use(a, x0, y0, Math.PI, keys); else { const xs = x0 - Math.min(3, (tTurn - 4.4) / .36) * .5; use(a, xs, y0, 0, tkWalk(tTurn + .1 + i * .04, 0, 6, .7, .24, { hz: .9, lean: .3, LH: [-.1, .25, .7], RH: [-.1, -.25, .7] })); }
    a.face = T < tTurn ? 'rage, frown, grim' : 'wide, raised, o'; });
  // low floor camera, quick push-in; out: it rises to the ceiling camera, which swivels and closes its iris
  const tUp = 6.1, up = ss((T - tUp) / .25), push = eo((T - 4.49) / 1.4);
  const cp = V3(1.25 + .75 * push, .1, .22 + .05 * push).lerp(V3(2.4, .6, 1.4), up), tg2 = V3(kx, 0, 1.35 + .2 * push).lerp(V3(3.2, 0, 4.0), up);
  return { set: 'mess', speed: 0, post: () => {
    lookF(cp, tg2, 30 + 6 * (1 - push));
    RP.forEach((p, i) => { const r2 = RATIONS[i]; if (T < tKneel + i * .1) return; r2.visible = true; let pp = p.clone(); const tPush = 5.65 + i * .06; if (T > tPush) { const q = eo((T - tPush) / .3); pp.add(V3(0, (i === 1 ? -1 : 1) * .55 * q, 0)); } r2.position.copy(pp); r2.rotation.z = .4 * i; });
    CAMDOME.visible = true; CAMDOME.position.set(3.2, 0, 4.4); CAMDOME.head.rotation.z = -Math.PI / 2 + 1.2 * ss((T - 6.1) / .2) * 0 + Math.PI * .9 * ss((T - 6.12) / .18); CAMDOME.head.rotation.y = .5; },
    after: () => {
      if (T > tTurn && T < tTurn + .9) { const c = proj(V3(9.4, 0, 1.2)); g.save(); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 2.5 * PX; const r = rng(31); for (let i = 0; i < 16; i++) { const y = c[1] - 120 * PX + r() * 240 * PX, x = c[0] + (r() - .2) * 200 * PX, L = (60 + r() * 140) * PX * (1 - (T - tTurn) / .9); g.beginPath(); g.moveTo(x, y); g.lineTo(x + L, y); g.stroke(); } g.restore(); }
      if (T > tUp + .2) { const c = proj(CAMDOME.position.clone().add(V3(0, 0, -.32))); irisClose((T - tUp - .2) / .17, c[0], c[1]); } } };
};
// ---------------------------------------------------------------- s004 (6.47-8.77) the camera feed: from high above he sets the component down one-handed; the plates dent; THREAT: LOW -> RECLASSIFIED
SH.c07_s004 = (T, u) => {
  IRG.light(T);
  const kp = V3(.6, 1.2, 0), tSet = 7.25, tLand = 7.55, tStamp = wt('notice', 7.9);
  const hold = { ...CARRY }, down = { hz: .8, lean: .35, hp: .2, RH: [.62, -.32, .95], cR: .6, LH: [.04, .25, .7], LF: [.2, .14], RF: [-.15, -.14] };
  use(K, kp.x, kp.y, 0, [[0, tkAt(0, hold)], [tSet, tkAt(0, { ...hold, shrug: .1, RH: [.25, -.36, 1.62] })], [tLand, tkAt(0, down), 'in'], [tLand + .45, tkAt(0, { hz: .91, lean: .05, hp: .1, RH: [.1, -.24, .72], LH: [.05, .24, .72], idle: 1 }), 'out']]); K.face = 'serious';
  const base = V3(1.35, .45, 0);
  const z1 = T < 7.25 ? 0 : T < 7.6 ? 1 : 2, zoom = [1, 1.6, 2.5][z1] - (z1 ? .15 * Math.exp(-(T - [0, 7.25, 7.6][z1]) * 18) : 0);
  const cp = V3(-5.2, -4.6, 9.2), tgt = V3(.9, 1.0, .9);
  lookF(cp, tgt, 30 * zoom);
  return { set: 'rings', speed: 0, post: () => {
    if (T < tSet) compOnShoulder(); else { COMP.visible = true; COMP.scale.setScalar(.82); const q = eio((T - tSet) / (tLand - tSet)); const sp = K.W.shR.clone().add(V3(0, 0, .08)); COMP.position.copy(sp.lerp(base, q)); COMP.rotation.set(0, 0, 0); }
    if (T > tLand) { PUFF.burst(T - tLand, base.clone().setZ(.05), { count: 14, r0: .3, r1: 1.4, size: .1, life: .7, up: .02, flat: .95, seed: 151 }); SPK.emit(T - tLand, base.clone().setZ(.05), { count: 18, speed: 2.2, dir: V3(0, 0, 1), cone: 1.5, life: .4, floor: .01, seed: 152 }); } },
    after: () => {
      // night-vision feed: green, grain, scan lines, a white tracking box on his head, the UI
      g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#5cff8a'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(20,60,30,.35)'; g.fillRect(0, 0, w, h); g.restore();
      if (T > tLand) { const b = proj(base), q = eo((T - tLand) / .15); g.save(); g.strokeStyle = 'rgba(220,255,225,.85)'; g.lineWidth = 2 * PX; const r = rng(9); for (let i = 0; i < 14; i++) { const a = i / 14 * 7 + r() * .3, r0 = 60 * PX * zoom / 2.5, r1 = r0 + (40 + r() * 70) * PX * q * zoom / 2.5; g.beginPath(); g.moveTo(b[0] + Math.cos(a) * r0, b[1] + Math.sin(a) * r0 * .55); g.lineTo(b[0] + Math.cos(a + .1) * r1, b[1] + Math.sin(a + .1) * r1 * .55); g.stroke(); } g.beginPath(); g.ellipse(b[0], b[1], 95 * PX * zoom / 2.5 * q, 52 * PX * zoom / 2.5 * q, 0, 0, 7); g.stroke(); g.restore(); }
      g.save(); g.globalAlpha = .18; g.fillStyle = '#001a08'; for (let y = (T * 120 % 4) * PX; y < h; y += 4 * PX) g.fillRect(0, y, w, 1.5 * PX); g.restore();
      const hc = proj(K.W.hc); brackets(hc[0], hc[1], 70 * PX * zoom / 1.6, 1, '235,255,235', 3 * PX);
      g.save(); g.font = `700 ${30 * PX}px "DejaVu Sans Mono", monospace`; g.fillStyle = '#dfffe4'; g.fillText('CAM 07 · RING 3', 40 * PX, 60 * PX); g.fillText('● REC', w - 190 * PX, 60 * PX);
      const lx = hc[0] + 70 * PX, ly = hc[1] - 80 * PX; g.font = `700 ${34 * PX}px "DejaVu Sans Mono", monospace`; g.fillText('SUBJECT 417 · THREAT: LOW', lx, ly);
      if (T > tStamp) { const q = ss((T - tStamp) / .12), tw2 = g.measureText('SUBJECT 417 · ').width, tl = g.measureText('THREAT: LOW').width; g.strokeStyle = '#ff3a3a'; g.lineWidth = 5 * PX; g.beginPath(); g.moveTo(lx + tw2 - 6 * PX, ly - 11 * PX); g.lineTo(lx + tw2 + (tl + 12 * PX) * q, ly - 11 * PX); g.stroke(); }
      if (T > tStamp + .18) { const q = T - tStamp - .18, s = 1 + 1.2 * Math.exp(-q * 22); g.translate(lx + 220 * PX, ly + 70 * PX); g.rotate(-.09); g.scale(s, s); g.globalAlpha = Math.min(1, q * 12); g.strokeStyle = '#ff3a3a'; g.fillStyle = '#ff3a3a'; g.lineWidth = 5 * PX; g.font = `900 ${52 * PX}px "DejaVu Sans", sans-serif`; g.textAlign = 'center'; const tw3 = g.measureText('RECLASSIFIED').width; g.strokeRect(-tw3 / 2 - 16 * PX, -46 * PX, tw3 + 32 * PX, 64 * PX); g.fillText('RECLASSIFIED', 0, 2 * PX); }
      g.restore();
      const st = ss((T - 8.45) / .3); if (st > 0) { g.save(); const r = rng(Math.floor(T * 30)); for (let i = 0; i < 2600 * st; i++) { g.fillStyle = r() > .5 ? 'rgba(230,255,235,.9)' : 'rgba(0,10,4,.9)'; const s2 = (2 + r() * 5) * PX; g.fillRect(r() * w, r() * h, s2, s2); } g.restore(); } } };
};
// ---------------------------------------------------------------- s005 (8.77-11.29) two guards behind a pillar; Kirito, soft in the background, straightens a crooked pipe without slowing down
const PIL = V3(-3.25, .35, 0), PIPEP = V3(3.6, 3.82, 1.25);
function guardsAtPillar(T, o = {}) {
  PILLAR.visible = true; PILLAR.position.copy(PIL);
  const g1 = V3(-2.55, -.55, 0), g2 = V3(-2.95, -1.05, 0), aim = yawTo(g1, V3(3.6, 3.2, 0)) - .75;   // bodies turned toward the lens, heads round the pillar edge
  const b1 = { hz: .86, lean: .28, hp: .15, hyw: .75, RH: [.3, -.22, 1.0], LH: [.38, .15, 1.15], cL: .6, cR: .9, LF: [.1, .14], RF: [-.15, -.14], idle: 1 };
  const k1 = [[0, tkAt(0, b1)]];
  if (o.baton) k1.push([o.baton, tkAt(0, { ...b1, RH: [.42, -.2, 1.35] }), 'snap'], [o.baton + .5, tkAt(0, { ...b1, RH: [.36, -.2, 1.2] })], [o.baton + .9, tkAt(0, b1), 'out']);
  if (o.twist) k1.push([o.twist, tkAt(0, { ...b1, hyw: 0 })], [o.twist + .1, tkAt(0, { ...b1, hyw: -.9, hp: .3, lean: .15 }), 'snap']);
  if (o.stiff) k1.push([o.stiff, tkAt(0, { ...b1, hz: .9, lean: .05, hp: .3 }), 'snap']);
  use(G[0], g1.x, g1.y, aim, k1); G[0].batonVisible = true;
  G[0].visor = { lock: o.stiff && T > o.stiff ? 1 : .4 + .3 * Math.sin(T * 23) * Math.sin(T * 7), aim: [.5 * Math.sin(T * 9), .1], scan: .3, on: 1 };
  const b2 = { hz: .88, lean: .2, hp: o.floor ? .55 : .2, hyw: o.floor ? -.2 : .6, RH: [.1, -.25, .85], LH: [.12, .24, .85], cL: .8, cR: .8, idle: 1 };
  const k2 = [[0, tkAt(0, b2)]]; if (o.twist) { const v = g1.clone().add(V3(.05, 0, 1.68)).sub(g2).divideScalar(G[1].scale); k2.push([o.twist - .08, tkAt(0, b2)], [o.twist, tkAt(0, { ...b2, wL: [v.x - .05, v.y, v.z, 1], cL: 1, lean: .3 }), 'snap'], [o.twist + .25, tkAt(0, { ...b2, wL: [v.x - .2, v.y + .2, v.z, 1], cL: 1, lean: .25 })]); }
  if (o.stiff) k2.push([o.stiff, tkAt(0, { ...b2, hz: .91, lean: .02, shrug: .5 }), 'snap']);
  use(G[1], g2.x, g2.y, aim - (o.floor ? 1.25 : .35), k2); G[1].batonVisible = false;
  G[1].visor = { lock: o.stiff && T > o.stiff ? 1 : .2, aim: o.floor ? [0, -.8] : [.2, 0], scan: 0, on: 1, tint: '#ffd8c8' };
}
SH.c07_s005 = (T, u) => {
  IRG.light(T);
  const tB = wt('wrong', 9.1) - .1, tTw = 11.05;
  guardsAtPillar(T, { baton: tB, twist: tTw });
  G[0].live = { open: mouthOpen('guard_1', T) };
  // Kirito walks along the panel wall, takes the crooked pipe in both hands and straightens it in stride
  const kp = V3(1.1, 3.05, 0), t0 = 8.6, dt = .46, step = .55;
  const tGrab = 9.65, tStr = 10.05, px = PIPEP.x;
  const pl = PIPEP.clone().sub(V3(px - .2, 3.05, 0));
  if (T < tGrab) use(K, kp.x, kp.y, 0, kWalk(t0, 0, 4, step, dt, { LH: [.05, .24, .7], RH: [.05, -.24, .7] }));
  else use(K, px - .2, 3.05, 0, [[tGrab, tkAt(0, { hz: .9, lean: .1, hyw: .4, wL: [pl.x - .35, pl.y + .02, pl.z, 1], wR: [pl.x + .35, pl.y + .02, pl.z + .2, 1], cL: 1, cR: 1 })], [tStr, tkAt(0, { hz: .9, lean: .12, hyw: .4, wL: [pl.x - .35, pl.y + .02, pl.z, 1], wR: [pl.x + .35, pl.y + .02, pl.z, 1], cL: 1, cR: 1, twist: .1 }), 'snap'], [tStr + .35, tkAt(.3, { hz: .91, LH: [.05, .24, .7], RH: [.05, -.24, .7] }), 'out'], ...kWalk(tStr + .5, .3, 3, step, dt).slice(2)]);
  K.face = 'serious';
  const hand = shake(T, .018, 1.3);
  lookF(V3(-4.3, -2.65, 1.72).add(hand), V3(.6, 1.6, 1.35).add(hand), 30);
  return { set: 'rings', speed: 0, post: () => { PIPE.visible = true; PIPE.position.copy(PIPEP); PIPE.bend(T < tStr - .05 ? 1 : 1 - spring((T - tStr + .05) / .4)); },
    after: () => {
      softFocus(K.W.hip.clone().add(V3(0, 0, .2)), 170 * PX, 330 * PX, 6);
      if (T > tStr) { const pts = []; for (let i = 0; i <= 12; i++) { const q = (i - 6) / 6; pts.push(proj(PIPEP.clone().add(V3(q * 1.05, -.06, .3 * (1 - q * q))))); } dashedPath(pts, .75 * (1 - ss((T - 11.0) / .25)), 1); }
      whipSide((T - tTw - .05) / .2, -1); } };
};
// ---------------------------------------------------------------- s006 (11.29-14.49) close on the old guard: "Don't look at him. He remembers faces." Kirito turns his head in the soft background
SH.c07_s006 = (T, u) => {
  IRG.light(T);
  const tTurn = wt('remembers', 12.6), tRack = 14.05;
  guardsAtPillar(T, { floor: true, stiff: tTurn + .35 });
  G[1].live = { open: mouthOpen('guard_2', T) };
  const kp = V3(3.2, 2.6, 0), kyaw = yawTo(kp, V3(-2.8, -.8, 0)) + 1.35;   // side-on; the head turns to the guards
  use(K, kp.x, kp.y, kyaw, [[0, tkAt(0, { hz: .91, hyw: .15, LH: [.05, .24, .7], RH: [.05, -.24, .7], idle: 1 })], [tTurn, tkAt(0, { hz: .91, hyw: .15, LH: [.05, .24, .7], RH: [.05, -.24, .7] })], [tTurn + .3, tkAt(0, { hz: .91, hyw: -1.25, hp: .05, twist: -.15, LH: [.05, .24, .7], RH: [.05, -.24, .7] }), 'out']]);
  K.face = 'serious';
  const rack = eio((T - tRack) / .44);
  const cpA = V3(-3.75, -2.3, 1.78), tgA = V3(.2, .9, 1.5), kh = kp.clone().add(V3(0, 0, 1.72)), toG = V3(-2.8, -.8, 1.72).sub(kh).normalize();
  const cp = cpA.clone().lerp(kh.clone().addScaledVector(toG, 1.1), rack), tg2 = tgA.clone().lerp(kh, rack);
  lookF(cp, tg2, 34 + 26 * rack);
  return { set: 'rings', speed: rack > 0 && rack < 1 ? .6 : 0, after: () => {
    if (rack < .5) softFocus(K.W.hc.clone().add(V3(0, 0, -.5)), 150 * PX, 300 * PX, 6 * (1 - rack * 2));
    const pv = ss((T - tTurn - .3) / .15) * (1 - ss((T - tTurn - .7) / .3)); vignette(.35 + .35 * pv); } };
};
