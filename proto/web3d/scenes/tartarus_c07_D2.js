// tartarus c07 block D2 (included by scenes/tartarus_c07.js): Level Nine s020, s021, s023, s024, s026, s029-s038.
// Marks (sets/level_nine.js): elevator doors (-6, -10); the support beam falls at BEAM (3.0, 0) (Kirito kneels under it, facing +Y);
// the containment bay: the lever panel at (15.8, 2), Nox at NXP (15.1, 2.0) facing +X; the glass barrier at x 12; the exit at (12, -10).
const BEAMP = V3(3.0, 0, 0), NXP = V3(15.15, 2.0, 0), LEVER = V3(15.6, 2, 1.25);
const kBeam = (e = {}) => tkAt(0, { hz: .6, lean: .25, hp: -.15, LH: [.05, .3, 1.25], RH: [.05, -.3, 1.25], cL: 1, cR: 1, LF: [.32, .16], RF: [-.32, -.16], shrug: .6, ...e });
function beamHold(T, e = {}) { use(K, BEAMP.x, BEAMP.y - .05, Math.PI / 2, [[0, kBeam(e)]]); K.face = e.face || 'rage, frown, teeth'; L9.beam.visible = true; L9.beam.position.set(BEAMP.x, BEAMP.y + .02, 1.3 + (e.lift || 0)); L9.beam.rotation.set(0, 0, 0); K.motion = false; }
function noxAtPanel(T, keys, face = 'normal, sad, dash', live = {}) { use(NX, NXP.x, NXP.y, 0, keys); NX.face = face; NX.live = { open: mouthOpen('nox', T), blink: blinkAt(T, 4), ears: 1, ...live }; }
const INM = level9Inmate417('L9I'); ALL.push(INM); INM.root.traverse(m => { if (m.isMesh && !m.material.transparent) m.layers.enable(1); }); tkWarp(INM, .06, []);
const RAG = [];   // the prisoners dragged out (s030-s031): crowd 5..8 lying, slid along -Y by Kael and Lyra
// ---------------------------------------------------------------- s020 (47.81-52.11) the doors grind open on hell; the four step out in a row, the floor dents under every foot; the blueprint rings over the sphere; his neck roll
SH.c07_s020 = (T, u) => {
  L9.light(T); L9.doors(eo((T - 47.85) / .7));
  const tRoll = Math.max(51.25, wt('powers', 50.8)), tBp = wt('edge', 49.8);
  const walk = (a, x, t0, base, n = 6, st = .55, dt = .45) => { use(a, x, -10.3, Math.PI / 2, tkWalk(t0, 0, n, st, dt, base)); };
  walk(K, -6.0, 48.0, { hz: .9, LH: [.05, .24, .7], RH: [.05, -.24, .7] }); K.face = 'serious';
  if (T > tRoll) KEYS.K.push([tRoll, tkAt(3.3, { hz: .9, hr: .4, LH: [.05, .24, .7], RH: [.05, -.24, .7] }), 'out'], [tRoll + .35, tkAt(3.3, { hz: .9, hr: -.35, hp: .2, LH: [.05, .24, .7], RH: [.05, -.24, .7] }), 'out'], [tRoll + .7, tkAt(3.3, { hz: .9, LH: [.05, .24, .7], RH: [.05, -.24, .7] }), 'out']);
  walk(KA, -7.1, 48.25, { hz: .9, lean: .1, LH: [.04, .25, .66], RH: [.04, -.25, .66] }); KA.face = 'normal, frown, grim';
  walk(LY, -4.9, 48.35, { hz: .89, lean: .12, LH: [.3, .12, 1.0], cL: .8 }); LY.cup = 'L'; LY.face = 'normal, frown, dash';
  walk(NX, -5.4, 48.5, { hz: .86, lean: .12, LH: [.15, .3, .72], RH: [.15, -.3, .72] }, 8, .4, .42); NX.face = 'normal, raised, o'; NX.live = { goggles: ss((T - 50.2) / .3), ears: .3 };
  const q = eio((T - 47.81) / 4.3);
  lookF(V3(-6.3, -11.6 + 1.8 * q, 2.7), V3(-3.0, 10, 2.2), 30);
  return { set: 'l9', speed: 0, post: () => { const steps = [48.5, 49.0, 49.5, 50.0, 50.5, 51.0]; for (const s2 of steps) if (T > s2 && T < s2 + .6) PUFF.burst(T - s2, V3(-6 + (s2 * 7 % 1 - .5) * 2, -10.3 + (s2 - 48.5) * 1.1 + .6, .02), { count: 4, r0: .05, r1: .3, size: .04, life: .5, up: .005, flat: .95, seed: Math.round(s2 * 10) }); },
    after: () => { const a = ss((T - tBp) / .25) * (1 - ss((T - 51.3) / .3)); if (a > 0) { const c = proj(L9.SPHERE); g.save(); g.strokeStyle = `rgba(255,255,255,${.85 * a})`; g.lineWidth = 2.5 * PX; g.setLineDash([10 * PX, 8 * PX]); for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(c[0], c[1], (90 + i * 55) * PX, (30 + i * 20) * PX, .08 * i, 0, Math.PI * 2 * ss((T - tBp - i * .08) / .3)); g.stroke(); } g.setLineDash([]); g.restore(); }
      whipDown((T - 51.85) / .26); } };
};
// ---------------------------------------------------------------- s021 (52.11-53.99) the camera slammed downward on "surges": the gauge jumps 20 G -> 27 G; he catches a falling prisoner by the arm and swings him onto a crate
SH.c07_s021 = (T, u) => {
  const tS = wt('surges', 52.6), tC = wt('without', 53.0) - .05;
  L9.light(T); L9.gauge(T < tS ? .55 : .55 + .2 * spring((T - tS) / .4));
  const kp = V3(-2.4, -.4, 0), fallX = V3(-2.05, -.55, 0), crate = V3(-1.15, .65, 0);
  const st = tkAt(0, { hz: .86, lean: .15, LH: [.05, .24, .75], RH: [.05, -.24, .75], idle: 1 });
  use(K, kp.x, kp.y, 0, [[0, st], [tS, tkAt(0, { hz: .8, lean: .25, LH: [.05, .24, .7], RH: [.05, -.24, .7] }), 'snap'], [tC - .08, tkAt(0, { hz: .82, lean: .2, RH: [.35, -.18, 1.25], cR: .3 })], [tC, tkAt(0, { hz: .8, lean: .25, RH: [.3, -.2, 1.15], cR: 1 }), 'snap'], [tC + .45, tkAt(0, { hz: .84, lean: .2, twist: -.9, RH: [.4, .15, 1.1], cR: 1 }), 'out'], [53.99, tkAt(0, { hz: .86, lean: .15, twist: -.8, RH: [.4, .2, 1.0], cR: .3 })]]);
  K.face = 'serious'; K.motion = false;
  // the insect falls from the gantry, the wrist is caught, the arc lands him on the crate
  const pFall = q => fallX.clone().add(V3(0, 0, 4.2 - 2.9 * q * q)), arc = q => { const a = -Math.PI / 2 + Math.PI * .75 * q; return kp.clone().add(V3(.35 + .7 * Math.cos(a) * 0 + .9 * q, .05 + 1.0 * q, 0)).setZ(.9 * Math.sin(Math.PI * q) + .6 * q); };
  const ip = T < tC ? pFall(clamp((T - (tC - .5)) / .5, 0, 1)) : T < tC + .45 ? arc((T - tC) / .45) : crate.clone().setZ(.6);
  use(I[0], ip.x, ip.y, Math.PI, [[0, tkAt(0, T < tC + .45 ? { hz: .9, lean: -.2, LH: [.1, .4, 1.5], RH: [.1, -.3, 1.6], LF: [.1, .2], RF: [-.2, -.2] } : { hz: .5, lean: .3, LH: [.2, .3, .5], RH: [.2, -.3, .5], LF: [.4, .15], RF: [.4, -.15] })]], ip.z); I[0].face = 'normal, raised, shout'; I[0].motion = false;
  use(KA, -3.6, .6, -.4, [[0, tkAt(0, { hz: .9, LH: [.04, .25, .66], RH: [.04, -.25, .66], idle: 1 })], [tS, tkAt(0, { hz: .55, lean: .4, LF: [.35, .15], RF: [-.35, -.15], LH: [.3, .25, .35], RH: [.15, -.25, .6] }), 'snap']]); KA.face = 'rage, frown, teeth';
  use(LY, -1.2, -1.6, 2.4, [[0, tkAt(0, { hz: .9, LH: [.3, .12, 1.05], cL: .8, idle: 1 })], [tS, tkAt(0, { hz: .55, lean: .4, LF: [.35, .15], RF: [-.35, -.15], LH: [.3, .12, 1.05], cL: .8, RH: [.3, -.25, .35] }), 'snap']]); LY.cup = 'L'; LY.face = 'rage, frown, teeth';
  const slam = T > tS ? -.45 * spring((T - tS) / .35) : 0;
  lookF(V3(-1.0, -4.4, 2.0 + slam).add(shake(T, decay(T - tS, .06, 8))), V3(-2.6, -.6, 1.4 + slam * .6), 30);
  return { set: 'l9', speed: T > tS && T < tS + .3 ? .8 : 0, post: () => { CRATE.visible = true; CRATE.position.copy(crate); CRATE.scale.set(1, 1, 1); CRATE.rotation.z = .3; if (T > tS) PUFF.burst(T - tS, V3(-2.4, -.4, .02), { count: 14, r0: .4, r1: 2.2, size: .06, life: .6, up: .005, flat: .97, seed: 211 }); },
    after: () => { if (T > tS && T < tS + .4) { g.save(); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 2 * PX; const r = rng(21); for (let i = 0; i < 30; i++) { const x = r() * w, y = r() * h, L = (60 + r() * 200) * PX * (1 - (T - tS) / .4); g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + L); g.stroke(); } g.restore(); }
      const gp = proj(V3(-3.5, -2.05, 1.9)); if (T > tS) tkChalk(g, '20 G → 27 G', gp[0] + 220 * PX, gp[1] - 40 * PX, 80 * PX, ss((T - tS - .1) / .12), -.05, ss((T - tS - .1) / .3));
      if (T >= tC && T < tC + .06) { const c = proj(K.W.wrR); hitSpark(c[0], c[1], .02, .6, 51); }
      if (T > 53.7) { const c = proj(V3(-9, 5, 2.1)); impactFrame(c[0], c[1], true, 52); } } };
};
// ---------------------------------------------------------------- s023 (55.49-59.11) split light; thermal flick; the thermometer swings -80 -> +90; frost then steam on his shoulders; Nox's goggles gag
SH.c07_s023 = (T, u) => {
  const tF = wt('freezing', 56.6), tB = wt('burning', 57.3), heat = ss((T - tB + .2) / .5);
  L9.light(T, { work: 0, base: heat > .5 ? '#ffe2c8' : '#dbe8ff' }); L9.thermoSet(T < tF ? .3 : T < tB ? .02 : .98);
  const kp = V3(-2.6, -2.9, 0);
  use(K, kp.x, kp.y, Math.PI / 2 - .3, [[0, tkAt(0, { hz: .86, lean: .1, RH: [.1, -.25, 1.75], LH: [.1, .25, 1.75], cL: 1, cR: 1, shrug: .4, idle: 1 })]]); K.face = 'serious';
  const np = V3(-1.4, -3.4, 0);
  use(NX, np.x, np.y, Math.PI / 2 + .5, [[0, tkAt(0, { hz: .9, LH: [.25, .12, 1.15], RH: [.1, -.25, .72], idle: 1 })], [tB, tkAt(0, { hz: .9, LH: [.3, .2, 1.05], RH: [.1, -.25, .72] }), 'out'], ...[0, 1, 2, 3, 4].map(k => [tB + .2 + k * .22, tkAt(0, { hz: .9, LH: [.3, .3 - (k % 2) * .25, 1.05], RH: [.1, -.25, .72] }), 'out'])]);
  NX.face = 'normal, sad, o'; NX.live = { goggles: T < tB ? 1 : 0, ears: .5, blink: blinkAt(T, 4) };
  lookF(V3(-2.1, -6.3, 1.7), V3(-2.4, -2.6, 1.55), 30);
  return { set: 'l9', speed: 0, post: () => {
    BAG[1].visible = true; BAG[1].scale.set(.35, 3.4, .35); BAG[1].position.copy(K.W.wrL.clone().lerp(K.W.wrR, .5)).add(V3(0, 0, .05)); BAG[1].rotation.set(0, 0, Math.PI / 2 - .3 + Math.PI / 2);   // the pipe he lifts (a long dark cylinder)
    if (T > tB) PUFF.burst(T - tB, K.W.shL.clone().lerp(K.W.shR, .5).add(V3(0, 0, .1)), { count: 12, r0: .05, r1: .7, size: .045, life: 1.0, up: .3, flat: 0, seed: 231 }); },
    after: () => {
      g.save(); g.globalCompositeOperation = 'soft-light'; const gr = g.createLinearGradient(0, 0, w, 0); const sw = heat; gr.addColorStop(0, `rgba(${sw > .5 ? '255,140,60' : '80,150,255'},.55)`); gr.addColorStop(1, `rgba(${sw > .5 ? '80,150,255' : '255,140,60'},.55)`); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.restore();
      if (T > tF - .1 && T < tF + .9) { g.save(); g.globalCompositeOperation = 'color'; g.fillStyle = T < tF + .45 ? '#2a6cff' : '#ff3a1a'; g.fillRect(0, 0, w, h); g.restore(); }
      const fr = ss((T - tF) / .3) * (1 - heat); if (fr > 0) { const p = proj(K.W.shR.clone().add(V3(0, 0, .1))), r = rng(23); g.save(); g.fillStyle = `rgba(225,240,255,${.85 * fr})`; for (let i = 0; i < 40; i++) g.fillRect(p[0] + (r() - .5) * 260 * PX, p[1] + (r() - .3) * 90 * PX, 4 * PX, 4 * PX); g.restore(); }
      const tp = proj(V3(-3.1, -2.05, 1.3)); tkChalk(g, T < tF ? '−80' : T < tB ? '−80' : '+90', tp[0] - 120 * PX, tp[1], 90 * PX, ss((T - tF + .1) / .1), -.05, 1);
      const sf = (T - 58.8) / .3; if (sf > 0) { g.save(); g.fillStyle = `rgba(240,238,235,${Math.min(1, sf)})`; g.fillRect(0, 0, w, h); g.restore(); } } };
};
// ---------------------------------------------------------------- s024 (59.11-61.34) two cuts, one hit each: (a) the chain swing, the duck, the wrap, the inmate drops; (b) the crane hook falls, his palm shoves Lyra clear, the hook slams the floor
const HOOK9 = new THREE.Group(); scene.add(HOOK9); { const hb = M(new THREE.BoxGeometry(.45, .3, .5), cel417('#c9a227', '#4a3a0c', '#8a7018', .4), .005); hb.position.z = .5; HOOK9.add(hb); const hk = M(new THREE.TorusGeometry(.2, .05, 6, 14, Math.PI * 1.4).rotateX(Math.PI / 2), cel417('#878a8e', '#26282c', null, .6), .004); HOOK9.add(hk); } HOOK9.visible = false;
SH.c07_s024 = (T, u) => {
  L9.light(T);
  const cut = 60.25;
  if (T < cut) {
    const tSw = 59.4, tDuck = 59.55, tWrap = 59.85, tFall = 60.05, ip = V3(.2, -4.6, 0), kp = V3(1.25, -4.6, 0);
    use(INM, ip.x, ip.y, 0, [[0, tkAt(0, { hz: .82, lean: .38, hp: .2, RH: [-.3, -.35, .8], LH: [.2, .22, .75], cL: .9, cR: 1, twist: .5 })], [tSw, tkAt(0, { hz: .8, lean: .3, RH: [.55, .1, 1.3], LH: [.2, .22, .75], twist: -.7 }), 'snap'], [tWrap, tkAt(0, { hz: .8, lean: .2, RH: [.45, .25, 1.2], LH: [.2, .22, .75], twist: -.5 })], [tFall, tkAt(0, { hz: .3, lean: .9, hp: -.5, RH: [.4, .3, .3], LH: [.4, -.2, .3], LF: [-.4, .15], RF: [-.5, -.15] }), 'snap']]);
    INM.face = 'rage, frown, snarl'; INM.live = { twitch: 1 }; INM.motion = false;
    use(K, kp.x, kp.y, Math.PI, [[0, tkAt(0, { hz: .86, lean: .15, LH: [.25, .24, 1.15], RH: [.2, -.22, 1.05], cL: 1, cR: 1, idle: 1 })], [tDuck, tkAt(0, { hz: .62, lean: .6, LH: [.3, .24, .9], RH: [.25, -.22, .9], cL: 1, cR: 1, LF: [.3, .16], RF: [-.3, -.16] }), 'snap'], [tWrap, tkAt(.2, { hz: .82, lean: .25, LH: [.5, .2, 1.2], RH: [.5, -.05, 1.25], cL: 1, cR: 1, twist: .5 }), 'snap'], [cut, tkAt(.2, { hz: .86, lean: .1, LH: [.3, .24, 1.0], RH: [.2, -.22, .9], twist: .2 }), 'out']]);
    K.face = 'serious'; K.motion = false;
    lookF(V3(.75, -7.2, 1.25).add(shake(T, decay(T - tFall, .04, 10))), V3(.75, -4.6, 1.15), 30);
    return { set: 'l9', speed: 0, post: () => { if (T > tFall) PUFF.burst(T - tFall, ip.clone().add(V3(-.6, 0, .02)), { count: 10, r0: .2, r1: 1.0, size: .06, life: .5, up: .01, flat: .9, seed: 241 }); },
      after: () => { if (T > tSw - .03 && T < tDuck + .2) { const pts = []; for (let i = 0; i <= 10; i++) { const a = -1.2 + 2.4 * i / 10 * clamp((T - tSw + .03) / .25, 0, 1); pts.push(proj(ip.clone().add(V3(Math.cos(a) * 1.3, Math.sin(a) * 1.3, 1.25)))); } strikeArc(pts, .8); }
        if (T >= tFall && T < tFall + .07) { const c = proj(ip.clone().setZ(.6)); impactFrame(c[0], c[1], true, 53); } } };
  }
  const tHook = 60.75, tShove = 60.6, lp = V3(5.2, -3.2, 0), kp = V3(4.4, -3.6, 0), hookP = V3(5.2, -3.2, 0);
  use(LY, lp.x + (T > tShove ? 1.1 * eo((T - tShove) / .3) : 0), lp.y, Math.PI, [[0, tkAt(0, { hz: .9, LH: [.3, .12, 1.05], cL: .8, idle: 1 })], [tShove, tkAt(0, { hz: .85, lean: -.3, LH: [.3, .12, 1.05], cL: .8, LF: [.3, .14], RF: [-.4, -.14] }), 'snap']]); LY.cup = 'L'; LY.face = T < tShove ? 'normal, level, dash' : 'normal, raised, o'; LY.motion = false;
  const lc = loc(K, lp.clone().add(V3(0, 0, 1.2)));
  use(K, kp.x, kp.y, yawTo(kp, lp), [[0, tkAt(0, { hz: .88, LH: [.05, .24, .7], RH: [.05, -.24, .7] })], [tShove - .12, tkAt(0, { hz: .86, lean: .2, RH: [.3, -.1, 1.1], cR: .2 })], [tShove, tkAt(0, { hz: .84, lean: .35, wR: [lc.x, lc.y, lc.z, 1], cR: 0, prR: 1 }), 'snap'], [61.34, tkAt(0, { hz: .86, lean: .3, RH: [.6, -.05, 1.2], cR: 0 })]]); K.face = 'serious'; K.motion = false;
  lookF(V3(4.6, -7.6, 1.6).add(shake(T, decay(T - tHook, .08, 7))), V3(5.0, -3.3, 1.4), 30);
  return { set: 'l9', speed: 0, post: () => { HOOK9.visible = true; const q = clamp((T - (tHook - .45)) / .45, 0, 1); HOOK9.position.copy(hookP).setZ(Math.max(0, 7 - 7 * q * q)); if (T > tHook) { PUFF.burst(T - tHook, hookP.clone().setZ(.03), { count: 16, r0: .3, r1: 1.6, size: .1, life: .7, up: .02, flat: .9, seed: 242 }); SPK.emit(T - tHook, hookP.clone().setZ(.05), { count: 30, speed: 3, dir: V3(0, 0, 1), cone: 1.4, life: .4, floor: .01, seed: 243 }); } },
    after: () => { if (T > tHook - .45 && T < tHook) { const pts = []; for (let i = 0; i <= 6; i++) pts.push(proj(hookP.clone().setZ(7 - 7 * i / 6))); dashedPath(pts, .7, 1); }
      if (T >= tHook && T < tHook + .07) { const c = proj(hookP); impactFrame(c[0], c[1], true, 54); } whipSide((T - 61.1) / .24, 1); } };
};
// ---------------------------------------------------------------- s026 (64.19-67.99) wide, handheld, red strobes: the sphere pulses, a containment ring cracks red, ceiling sections fall, Nox shouts crossing the lens
const CEIL = [0, 1, 2].map(i => { const m = M(new THREE.BoxGeometry(1.6, 1.2, .2), cel417('#6a5a50', '#1a100b', '#443830', 0), .006); m.visible = false; scene.add(m); return m; });
SH.c07_s026 = (T, u) => {
  L9.light(T, { alarm: true, pulse: true }); L9.crack(ss((T - 64.6) / 1.6));
  const np0 = V3(-4.5, -5.2, 0);
  use(NX, np0.x, np0.y, .25, tkRun(64.2, 0, 12, .9, .26, { hz: .86, lean: .3, LH: [.2, .3, 1.35], RH: [.2, -.3, 1.4] })); NX.face = 'normal, raised, shout'; NX.live = { open: mouthOpen('nox', T), ears: 0, goggles: 0 };
  for (let i = 0; i < 10; i++) { const c = CROWD[i], x0 = -2 + (i % 5) * 1.6, y0 = -1 + Math.floor(i / 5) * 2.2; use(c, x0, y0, yawTo(V3(x0, y0, 0), V3(12, -10, 0)), tkRun(64.3 + i * .07, 0, 10, .8, .3, { hz: .86, lean: .35 })); c.face = 'wide, raised, o'; }
  lookF(V3(-5.6, -7.6, 1.9).add(shake(T, .03)), V3(-1, 6, 3.2), 30);
  return { set: 'l9', speed: 0, post: () => { [[65.0, V3(1.5, 1, 0)], [65.9, V3(4.5, -1.5, 0)], [66.8, V3(-1.0, 3.0, 0)]].forEach(([t0, p], i) => { const m = CEIL[i]; if (T < t0) return; m.visible = true; const q = clamp((T - t0) / .45, 0, 1); m.position.copy(p).setZ(Math.max(.1, 8 - 7.9 * q * q)); m.rotation.set(q * .4, q * .3, i); if (q >= 1) PUFF.burst(T - t0 - .45, p.clone().setZ(.05), { count: 10, r0: .3, r1: 1.4, size: .1, life: .7, up: .02, flat: .9, seed: 260 + i }); }); },
    after: () => { const c = proj(L9.SPHERE), cr = ss((T - 64.6) / 1.6); if (cr > 0) { g.save(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 2.5 * PX; g.beginPath(); g.ellipse(c[0], c[1], 260 * PX, 90 * PX, -.05, 0, 7); g.stroke(); g.strokeStyle = '#ff2a1a'; g.lineWidth = 5 * PX; g.beginPath(); for (let i = 0; i <= 30 * cr; i++) { const a = -1.2 + i / 30 * 2.4, r2 = 1 + .04 * Math.sin(i * 7); const x = c[0] + Math.cos(a) * 260 * PX * r2, y = c[1] + Math.sin(a) * 90 * PX * r2; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore(); }
      for (const [t0, p] of [[65.0, V3(1.5, 1, 8)], [65.9, V3(4.5, -1.5, 8)], [66.8, V3(-1, 3, 8)]]) if (T > t0 && T < t0 + .45) { const a2 = proj(p), b2 = proj(p.clone().setZ(1)); g.save(); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 2 * PX; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(a2[0] + k * 14 * PX, a2[1]); g.lineTo(b2[0] + k * 14 * PX, b2[1]); g.stroke(); } g.restore(); }
      whipDown((T - 67.72) / .27); } };
};
// ---------------------------------------------------------------- s029 (69.39-71.87) Nox at the emergency panel: slaps it, reads MANUAL HOLD REQUIRED · OPERATOR: 1; the barrier outline drops between him and the exit; his ears droop
SH.c07_s029 = (T, u) => {
  L9.light(T, { alarm: true, pulse: true }); L9.crack(1); L9.readout(T < 69.7 ? 'CONTAINMENT\nFAILING' : 'MANUAL HOLD\nREQUIRED\nOPERATOR: 1');
  const tSlap = 69.55, tEars = wt('out', 71.2);
  noxAtPanel(T, [[0, tkAt(0, { hz: .88, lean: .15, LH: [.35, .2, 1.1], RH: [.1, -.26, .75], idle: 1 })], [tSlap - .1, tkAt(0, { hz: .88, lean: .18, LH: [.45, .2, 1.4], RH: [.1, -.26, .75] })], [tSlap, tkAt(0, { hz: .88, lean: .25, LH: [.55, .1, 1.3], RH: [.1, -.26, .75] }), 'snap'], [71.87, tkAt(0, { hz: .9, lean: .2, hp: .2, LH: [.5, .1, 1.25], RH: [.1, -.26, .75] })]], 'normal, sad, dash', { ears: ss((T - tEars) / .4), goggles: 0 });
  NX.live.gaze = [0, .2];
  const q = eio((T - 69.39) / 2.48);
  lookF(V3(15.66, .45 + .3 * q, 1.3), V3(15.1, 2.0, 1.2), 30 + 4 * q);
  return { set: 'l9', speed: 0, after: () => { if (T > tSlap && T < tSlap + .2) { const c = proj(V3(15.65, 2.05, 1.4)); hitSpark(c[0], c[1], T - tSlap, .5, 55); }
    const bq = ss((T - wt('everyone', 70.6)) / .5); if (bq > 0) { const a = proj(V3(12, -2, 4.6 - 4.6 * bq)), b = proj(V3(12, 7, 4.6 - 4.6 * bq)), a0 = proj(V3(12, -2, 4.6)), b0 = proj(V3(12, 7, 4.6)); g.save(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 3 * PX; g.setLineDash([12 * PX, 8 * PX]); g.beginPath(); g.moveTo(...a0); g.lineTo(...a); g.lineTo(...b); g.lineTo(...b0); g.stroke(); g.setLineDash([]); g.restore(); } } };
};
// ---------------------------------------------------------------- s030 (71.87-74.44) two-shot across the chamber, rack focus: Nox's back at the panel -> Kirito's face under the beam; Kael and Lyra slide prisoners out under his arms
function dragged(T, t0) {   // three prisoners slid out from under the beam toward -Y by Kael and Lyra
  [[2.4, .1], [3.6, .15], [3.0, -.1]].forEach(([x, y], i) => { const c = CROWD[5 + i], q = clamp((T - t0 - i * .8) / .7, 0, 1); use(c, x, y - 2.6 * eo(q), -Math.PI / 2, [[0, tkAt(0, { hz: .3, lean: 1.2, hp: -.6, LH: [.5, .3, .1], RH: [.5, -.3, .1], LF: [-.5, .15], RF: [-.55, -.15] })]], 0); c.face = 'closed, sad, grim'; c.motion = false; });
}
SH.c07_s030 = (T, u) => {
  L9.light(T, { alarm: true, pulse: true }); L9.crack(1); L9.readout('MANUAL HOLD\nREQUIRED\nOPERATOR: 1');
  const tRack = wt('so', 73.4);
  beamHold(T, { lift: 0, face: 'rage, sad, teeth' }); K.face = 'rage, sad, teeth';
  noxAtPanel(T, [[0, tkAt(0, { hz: .9, lean: .2, hp: .1, LH: [.5, .1, 1.25], RH: [.1, -.26, .75], hyw: T > 72.6 ? -.9 : 0, idle: 1 })]], 'normal, sad, dash');
  use(KA, 2.2, -1.0, Math.PI / 2, tkWalk(71.6, 0, 1, .01, .5, { hz: .7, lean: .6, LH: [.5, .2, .5], RH: [.5, -.2, .5], cL: 1, cR: 1 })); KA.face = 'rage, frown, grim'; KA.root.position.y = -1.0 - .6 * Math.abs(Math.sin(T * 1.6));
  use(LY, 3.9, -1.1, Math.PI / 2, [[0, tkAt(0, { hz: .7, lean: .6, LH: [.5, .2, .5], RH: [.5, -.2, .5], cL: 1, cR: 1 })]]); LY.cup = null; LY.face = 'rage, frown, grim'; LY.root.position.y = -1.1 - .6 * Math.abs(Math.sin(T * 1.6 + 1.2));
  dragged(T, 71.9);
  const rk = ss((T - tRack + .05) / .22);
  lookF(V3(13.7, 2.45, 1.5), V3(15.15, 2.0, 1.05).lerp(V3(3.0, -.1, 1.25), rk), 30 + 22 * rk);
  return { set: 'l9', speed: 0, after: () => { if (rk > 0 && rk < 1) smear(-60 * PX * Math.sin(Math.PI * rk), 0, 8);
    vignette(.3 + .15 * Math.max(0, Math.sin(T * 3.2))); } };
};
// ---------------------------------------------------------------- s031 (74.44-78.00) on him under the beam: he shoves it up an inch and roars across the chamber; dust off the beam in a ring; the last one scrambles out between his legs
SH.c07_s031 = (T, u) => {
  L9.light(T, { alarm: true, pulse: true }); L9.crack(1);
  const tShout = 74.44, lift = .05 * ss((T - tShout) / .2);
  beamHold(T, { lift, hp: .1 }); K.face = KF.sample(T);
  const rx = 2.9, q = clamp((T - wt('another', 76.8) + .6) / 1.2, 0, 1);
  use(R[0], rx, .6 - 2.4 * q, -Math.PI / 2, [[0, tkAt(0, { hz: .5, lean: .95, hp: -.4, LF: [-.45, .22], RF: [-.6, -.22], LH: [.55, .25, .1], RH: [.4, -.25, .2], cL: 1, cR: 1, idle: 1 })]]); R[0].face = 'normal, raised, o';
  lookF(V3(3.1, 2.4, 1.25).add(shake(T, decay(T - tShout, .03, 6))), V3(3.0, 0, 1.2), 32);
  return { set: 'l9', speed: 0, post: () => { if (T > tShout) PUFF.burst(T - tShout, V3(3, 0, 1.45), { count: 26, r0: .2, r1: 2.2, size: .05, life: 1.4, up: -.2, flat: .3, seed: 311 }); },
    after: () => whipSide((T - 77.75) / .25, 1) };
};
// ---------------------------------------------------------------- s032 (78.00-83.05) close on Nox, gentle handheld: "There isn't one. I checked. Twice. That's my job." two wrench taps; the chalk sum gets two ticks
SH.c07_s032 = (T, u) => {
  L9.light(T, { alarm: true, pulse: true }); L9.crack(1); L9.readout('MANUAL HOLD\nREQUIRED\nOPERATOR: 1');
  const tw2 = wt('twice', 80.4);
  noxAtPanel(T, [[0, tkAt(0, { hz: .9, lean: .1, hp: .1, hyw: -.9, LH: [.45, .1, 1.2], RH: [.25, -.2, .95], cR: 1, idle: 1 })], ...[0, 1].flatMap(k => [[tw2 + k * .22, tkAt(0, { hz: .9, lean: .1, hp: .1, hyw: -.9, LH: [.45, .1, 1.2], RH: [.45, -.12, 1.15], cR: 1 }), 'snap'], [tw2 + k * .22 + .11, tkAt(0, { hz: .9, lean: .1, hp: .1, hyw: -.9, LH: [.45, .1, 1.2], RH: [.38, -.14, 1.22], cR: 1 }), 'out']])], 'normal, sad, smile', { ears: 1, gaze: [-.5, 0] });
  NX.wrenchAt = 'R';
  const hc = NXP.clone().add(V3(0, 0, 1.15)), bob = V3(.02 * Math.sin(T * 1.3), .02 * Math.sin(T * 1.7), .015 * Math.sin(T * 2.1));
  lookF(hc.clone().add(V3(.5, -1.15, .12)).add(bob), hc.clone().add(V3(0, 0, .08)), 32);
  return { set: 'l9', speed: 0, after: () => { const p = proj(V3(15.7, 2.55, 1.55)); tkChalk(g, '3 × 40 T ÷ 1 = ✓', p[0], p[1], 60 * PX, 1, -.04, 1); for (let k = 0; k < 2; k++) if (T > tw2 + k * .22) { g.save(); g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 4 * PX; g.beginPath(); g.arc(p[0] + 170 * PX + k * 50 * PX, p[1], 22 * PX, 0, Math.PI * 2 * ss((T - tw2 - k * .22) / .15)); g.stroke(); g.restore(); } } };
};
// ---------------------------------------------------------------- s033 (83.05-84.10) slow motion: the cube's flight across the chamber; Lyra leaps and snatches it; back to speed
SH.c07_s033 = (T, u) => {
  L9.light(T, { alarm: true, pulse: true }); L9.crack(1);
  const tC = 83.85, A = NXP.clone().add(V3(-.3, 0, 1.0)), B = V3(10.6, -.8, 2.0), sl = T < tC ? (T - 83.05) * .35 / .8 : .35 + (T - tC) * 1.0, q = clamp(sl / .35, 0, 1);
  noxAtPanel(T, [[0, tkAt(0, { hz: .88, lean: .1, hyw: -1.2, LH: [.5, .1, 1.25], RH: [.4, -.3, .8], cR: .2 })]], 'normal, sad, smile'); NX.cubeAt = 'free';
  use(LY, 10.6, -.8, 0, [[0, tkAt(0, { hz: .95, lean: -.1, hp: .3, RH: [.15, -.2, 1.95], cR: q >= 1 ? 1 : .1, LH: [.05, .25, .8], LF: [.05, .14], RF: [-.2, -.14] })]], .35 * Math.sin(Math.PI * clamp((T - 83.2) / .8, 0, 1))); LY.face = 'normal, frown, dash';
  const P = A.clone().lerp(B, eo(q)).add(V3(0, 0, .8 * Math.sin(Math.PI * q)));
  lookF(P.clone().add(V3(-.4, -2.2, .2)), P, 34);
  return { set: 'l9', speed: 0, post: () => { const cb = NX.o.cube; if (cb.parent !== scene) scene.attach(cb); cb.position.copy(q >= 1 ? LY.W.wrR.clone().add(V3(0, 0, .05)) : P); cb.rotation.set(T * 3, T * 2, 0); cb.scale.setScalar(1.6); } };
};
// ---------------------------------------------------------------- s034 (84.10-88.50) Nox pulls the lever down with both hands, feet sliding; the blue ripple pushes the red cracks back
SH.c07_s034 = (T, u) => {
  const tPull = wt('ship', 85.6), blue = ss((T - tPull) / .6);
  L9.light(T, { alarm: blue < .5, pulse: true, blue }); L9.crack(1 - blue); L9.readout(blue > .5 ? 'FIELD HELD\nMANUAL' : 'MANUAL HOLD\nREQUIRED\nOPERATOR: 1', blue > .5 ? '#6ab8ff' : '#ff4a3a');
  L9.lever(eo((T - tPull + .3) / .5));
  const lt = loc(NX, V3(15.6, 2, 1.25 + .7 * Math.cos(1.6 * eo((T - tPull + .3) / .5))).add(V3(-.05, 0, 0)));
  noxAtPanel(T, [[0, tkAt(0, { hz: .88, lean: .3, wL: [lt.x, lt.y + .06, lt.z, 1], wR: [lt.x, lt.y - .06, lt.z, 1], cL: 1, cR: 1, LF: [.2, .14], RF: [-.3, -.14] })]], 'rage, frown, teeth', { ears: .6 });
  NX.root.position.x = NXP.x - .15 * eo((T - tPull) / .4);
  lookF(V3(15.62, .55, 1.35).add(shake(T, decay(T - tPull, .03, 6))), V3(15.2, 2.0, 1.25), 30);
  return { set: 'l9', speed: 0, post: () => { if (T > tPull) PUFF.burst(T - tPull, V3(15.1, 2, .05), { count: 8, r0: .1, r1: .5, size: .05, life: .5, up: .01, flat: .9, seed: 341 }); },
    after: () => { if (blue > 0 && blue < 1) { const c = proj(L9.SPHERE); g.save(); g.strokeStyle = `rgba(110,190,255,${.8 * (1 - blue)})`; g.lineWidth = 14 * PX; g.beginPath(); g.ellipse(c[0], c[1], 1400 * PX * blue, 500 * PX * blue, 0, 0, 7); g.stroke(); g.restore(); }
      const sw = (T - 88.25) / .25; if (sw > 0) { g.save(); g.fillStyle = `rgba(120,190,255,${Math.min(1, sw) * .7})`; g.fillRect(0, 0, w * Math.min(1, sw), h); g.restore(); } } };
};
// ---------------------------------------------------------------- s035 (88.50-91.86) wide at the exit: he drops the beam behind the last prisoner; Kael drags him; he wrenches free and turns back
SH.c07_s035 = (T, u) => {
  L9.light(T, { pulse: true, blue: 1 }); L9.crack(0); L9.lever(1);
  const tDrop = 88.7, tFree = wt('built', 90.6) - .2;
  const kp = V3(4.6, -3.6 - 1.2 * ss((T - 89.4) / 1.0), 0);
  use(K, kp.x, kp.y, T < tFree ? -Math.PI / 2 - .3 : Math.PI / 2 + .3, [[0, tkAt(0, { hz: .86, lean: .3, LH: [.2, .3, .9], RH: [.3, -.3, .8], idle: 1 })], [tFree, tkAt(0, { hz: .86, lean: .1, twist: .6, LH: [.2, .3, .9], RH: [.5, -.2, 1.2] }), 'snap']]); K.face = 'rage, frown, grim'; K.motion = false;
  const ka = kp.clone().add(V3(.15, -.75, 0)), kc = loc(KA, K.root.position.clone().add(V3(0, 0, 1.1)));
  use(KA, ka.x, ka.y, -Math.PI / 2, [[0, tkAt(0, { hz: .86, lean: .35, LH: [.04, .25, .66], wR: [kc.x, kc.y, kc.z, T < tFree ? 1 : 0], cR: 1 })]]); KA.face = 'rage, frown, teeth';
  use(LY, 9.0 + 2.0 * ss((T - 88.5) / 2.5), -6.0 - 2.5 * ss((T - 88.5) / 2.5), -.6, tkRun(88.5, 0, 6, .8, .28, { hz: .86, lean: .3, LH: [.25, .15, 1.1], cL: 1 })); LY.face = 'normal, sad, dash';
  for (let i = 0; i < 8; i++) { const c = CROWD[i], x0 = 6 + (i % 4) * .9, y0 = -5 - Math.floor(i / 4) * 1.4; use(c, x0, y0, yawTo(V3(x0, y0, 0), V3(12, -10, 0)), tkRun(88.4 + i * .05, 0, 8, .8, .28, { hz: .86, lean: .35 })); c.face = 'wide, raised, shout'; }
  lookF(V3(-1.5, -6.0, 2.2), V3(6.0, -5.0, 1.4), 30);
  return { set: 'l9', speed: 0, post: () => { L9.beam.visible = true; L9.beam.position.set(BEAMP.x, BEAMP.y, Math.max(.2, 1.3 - 1.1 * ei((T - tDrop) / .25))); if (T > tDrop + .25) PUFF.burst(T - tDrop - .25, V3(3, 0, .05), { count: 18, r0: .4, r1: 2.2, size: .12, life: .9, up: .02, flat: .9, seed: 351 }); } };
};
// ---------------------------------------------------------------- s036 (91.86-93.58) close on him: "NOX!" the vignette slams in; the barrier slams down between him and the lens
SH.c07_s036 = (T, u) => {
  L9.light(T, { blue: 1, pulse: true }); L9.lever(1);
  const tSlam = 93.25, kp = V3(10.6, 1.0, 0);
  L9.barrier(T < tSlam - .2 ? 0 : eo((T - tSlam + .2) / .2));
  use(K, kp.x, kp.y, 0, [[0, tkAt(0, { hz: .84, lean: .35, LH: [.05, .24, .7], RH: [.55, -.2, 1.3], cR: .2, LF: [.4, .15], RF: [-.3, -.15] })]]); K.face = KF.sample(T);
  lookF(V3(12.6, 1.4, 1.65).add(shake(T, decay(T - tSlam, .05, 8))), V3(10.6, 1.0, 1.65), 34);
  return { set: 'l9', speed: 0, after: () => { vignette(.35 + .45 * ss((T - 91.9) / .2)); if (T >= tSlam && T < tSlam + .07) impactFrame(w / 2, h / 2, true, 36); } };
};
// ---------------------------------------------------------------- s037 (93.58-94.98) through the scorched glass: two punches, white crack rings; Nox turns, the two-finger salute, turns back; the light flares white
SH.c07_s037 = (T, u) => {
  L9.light(T, { blue: 1, pulse: true }); L9.lever(1); L9.barrier(1);
  const kp = V3(11.55, 1.6, 0), hits = [93.7, 93.95];
  use(K, kp.x, kp.y, 0, [[0, tkAt(0, { hz: .88, lean: .2, LH: [.3, .25, 1.4], RH: [.3, -.25, 1.4], cL: 1, cR: 1 })], ...hits.flatMap(h2 => [[h2 - .1, tkAt(0, { hz: .88, lean: .1, LH: [.2, .25, 1.45], RH: [.2, -.25, 1.45], cL: 1, cR: 1 })], [h2, tkAt(0, { hz: .88, lean: .3, LH: [.42, .22, 1.45], RH: [.42, -.22, 1.45], cL: 1, cR: 1 }), 'snap']])]); K.face = 'rage, sad, teeth'; K.motion = false;
  const sal = T > 94.28 && T < 94.85;
  noxAtPanel(T, [[0, tkAt(0, { hz: .9, hyw: sal ? -2.4 : 0, twist: sal ? -.6 : 0, LH: [.5, .1, 1.25], RH: sal ? [.1, -.15, 1.25] : [.1, -.26, .75], cR: .6 })]], 'normal, sad, smile');
  lookF(V3(10.4, .2, 1.95), V3(15.1, 2.2, 1.2), 34);
  return { set: 'l9', speed: 0, after: () => { for (const h2 of hits) if (T > h2) { const c = proj(V3(11.99, 1.6, 1.45)); g.save(); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 2.5 * PX; const r = rng(Math.round(h2 * 100)); for (let i = 0; i < 9; i++) { const a = r() * 7; g.beginPath(); g.moveTo(c[0], c[1]); g.lineTo(c[0] + Math.cos(a) * (60 + r() * 120) * PX, c[1] + Math.sin(a) * (60 + r() * 120) * PX); g.stroke(); } g.beginPath(); g.arc(c[0], c[1], 40 * PX, 0, 7); g.stroke(); g.restore(); }
    const fl = (T - 94.7) / .28; if (fl > 0) { g.save(); g.fillStyle = `rgba(255,255,255,${Math.min(1, fl)})`; g.fillRect(0, 0, w, h); g.restore(); } } };
};
// ---------------------------------------------------------------- s038 (94.98-96.03) full white; only the two black outlines bleed back: him at the glass, Kael's hand on his shoulder
SH.c07_s038 = (T, u) => {
  L9.light(T, { blue: 1 });
  const kp = V3(11.55, 1.6, 0);
  use(K, kp.x, kp.y, 0, [[0, tkAt(0, { hz: .88, lean: .2, LH: [.42, .22, 1.45], RH: [.42, -.22, 1.45], cL: 1, cR: 1 })]]); K.face = 'rage, sad, teeth';
  const ka = V3(10.8, 1.2, 0), sh = loc(KA, kp.clone().add(V3(-.1, -.2, 1.45)));
  use(KA, ka.x, ka.y, yawTo(ka, kp), [[0, tkAt(0, { hz: .9, wR: [sh.x, sh.y, sh.z, 1], cR: .6, LH: [.04, .25, .66] })]]); KA.face = 'normal, sad, grim';
  lookF(V3(9.2, -.6, 1.6), V3(11.3, 1.5, 1.4), 32);
  scene.background = hex('#ffffff'); scene.fog = null;
  return { set: 'none', speed: 0, ghosts: [{ root: K.root, col: '#0e1015' }, { root: KA.root, col: '#0e1015' }], after: () => { g.save(); g.strokeStyle = `rgba(0,0,0,${.18 * ss((T - 95.2) / .5)})`; g.lineWidth = 3 * PX; g.beginPath(); g.arc(w * .55, h * .45, Math.max(1, (T - 95) * 700 * PX), 0, 7); g.stroke(); g.restore(); } };
};
