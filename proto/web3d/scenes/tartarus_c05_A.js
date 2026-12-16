// tartarus c05 block A (included by scenes/tartarus_c05.js): the rings and the cargo elevator, s001-s007.
// Marks: s001 the open ring shaft (cage hidden): haulers on ring 0 at +X, the crate hangs over the shaft at (CE.shaftR - .45, 0) and falls three rings
// onto a cargo ledge on ring 3. s002 three cuts: the work deck of the industrial rings (railing at y -3), and the chamber doorway (GC, -Y).
// s003-s007 the cage: platform x -2.2..2.2, y -1.6..1.6 (gate at -Y, back wall +Y, gauge at the -X,-Y corner); Kirito at (.35, .05) facing -Y,
// Kael at (-.55, .45); the punishment landing outside the gate (-Y), the side tunnel outside the -X bars.
const LEDGE = M(new THREE.BoxGeometry(2.4, 2.2, .25).translate(0, 0, -.125), cel417('#6d655c', '#211c17', '#46403a', .3, tkPlate('#6d655c', 561, { chips: 60, rivets: [[.05, .05], [.95, .05], [.05, .95], [.95, .95]] })), .01); LEDGE.visible = false; PROPS.push(LEDGE);
const HOOK = M(new THREE.TorusGeometry(.09, .025, 6, 14, Math.PI * 1.4), steelM, .004); HOOK.visible = false; PROPS.push(HOOK);
const CRATE_PIECES = Array.from({ length: 7 }, (_, i) => { const p = M(new THREE.BoxGeometry(.1 + (i % 3) * .08, .3 + (i % 2) * .2, .04), crateM, .004); p.visible = false; PROPS.push(p); return p; });
const haulP = (ph, e = {}) => { const k = Math.sin(ph); return tkAt(0, { hz: .8 - .03 * k, lean: -.22 - .08 * k, hp: .15, LH: [.36 + .05 * k, .07, 1.02], RH: [.3 + .05 * k, -.07, .97], cL: 1, cR: 1, LF: [.28, .14], RF: [-.22, -.14], idle: 0, ...e }); };
// whip-pan out: horizontal smear of the finished frame (u 0..1)
const whip = (u, dir = 1) => { if (u <= 0) return; smear(dir * u * w * .22, 0, 10); g.save(); g.globalAlpha = .25 * u; g.fillStyle = '#fff'; for (let i = 0; i < 18; i++) { const y = (tkHash01(i * 3.7) * h) | 0; g.fillRect(0, y, w, 1.5 * PX); } g.restore(); };
// ---------------------------------------------------------------- s001 (0.00-4.20) extreme wide crane down the shaft of rusty rings; a chain snaps, a crate falls three rings into sparks
SH.c05_s001 = (T, u) => {
  const d = .05 + .07 * ss(u / 4.2); CE.landing(null); CE.depth(d); CE.light(T, { depth: d }); CE.cage.visible = false;
  const R0z = CE.ringZ(0, d), R3z = CE.ringZ(3, d), rr = CE.shaftR, tSnap = 1.96, gfall = 19.6;
  const hang = V3(rr - .45, 0, R0z - 1.1), ledgeTop = R3z + .05;
  LEDGE.visible = true; LEDGE.position.set(rr - .6, 0, ledgeTop);
  // haulers on ring 0 (+X side), a second gang on ring 1 and ring -1 for depth; angles around the shaft
  const gang = [[0, .05, 1.2], [1, -.08, 2.0], [2, .2, 3.3], [3, -.25, 2.6], [4, .45, 1.6], [5, -.5, 1.8], [6, .1, -.15], [7, -.2, 2.2], [8, .3, -.15], [9, .65, .9]];
  gang.forEach(([i, ang, rl], k) => { const a = CROWD[i], ring = k < 6 ? 0 : k < 8 ? 1 : -1, z = CE.ringZ(ring, d), rad = rr + rl * (ring ? .8 : 1) + .2;
    const p = V3(Math.cos(ang) * rad, Math.sin(ang) * rad, z), yaw = Math.atan2(-p.y, -p.x) + Math.PI;   // they face away from the shaft, hauling outward
    const ph = T * 3.2 + k * 1.3, ks = k < 2 ? (T < tSnap ? [[0, haulP(ph)]] : [[0, haulP(ph)], [tSnap, haulP(ph)], [tSnap + .12, tkAt(0, { hz: .55, lean: -.45, hp: .4, LF: [.45, .16], RF: [.38, -.16], LH: [-.2, .3, .65], RH: [-.25, -.3, .62], cL: .4, cR: .4, idle: 0 }), 'snap'], [tSnap + .5, tkAt(0, { hz: .32, lean: -.6, hp: .3, LF: [.55, .16], RF: [.5, -.16], LH: [-.3, .3, .56], RH: [-.3, -.3, .56], cL: .3, cR: .3 }), 'out']])
      : [[0, k % 3 === 2 ? tkAt(0, { hz: .86, lean: .35, hp: .2, LH: [.3, .2, .6], RH: [.3, -.2, .6], cL: .9, cR: .9, idle: 1 }) : haulP(ph)]];
    crowdUse(a, p.x, p.y, k < 2 ? Math.PI : yaw, ks, z, k < 2 && T > tSnap ? 'wide, raised, o' : 'closed, frown, grim'); if (k < 2) { a.root.position.y = (k ? -.35 : .35); a.root.position.x = rr + (k ? 2.0 : 1.2); } });
  // the crate: hangs, snaps, falls (2 G), smashes on the ledge
  const q = T - tSnap, zc = q < 0 ? hang.z - .04 * Math.sin(T * 2.1) : hang.z - .5 * gfall * q * q, tHit = tSnap + Math.sqrt(2 * (hang.z - .4 - ledgeTop) / gfall), hit = T >= tHit;
  CRATE.visible = !hit; CRATE.position.set(hang.x, hang.y, Math.max(zc - .4, ledgeTop)); CRATE.rotation.set(q > 0 ? q * .9 : 0, q > 0 ? q * .5 : 0, .2);
  const sh = T - tHit;
  if (hit) { CRATE_PIECES.forEach((p, i) => { const r = rng(i + 11), v = V3((r() - .5) * 4, (r() - .5) * 4, 1.5 + r() * 3), qq = Math.min(sh, .9); p.visible = true; p.position.set(hang.x + v.x * qq, hang.y + v.y * qq, Math.max(ledgeTop + .03, ledgeTop + .3 + v.z * qq - 9.8 * qq * qq)); p.rotation.set(qq * 9 * r(), qq * 7 * r(), qq * 5); });
    SPK.emit(sh, V3(hang.x, hang.y, ledgeTop + .2), { count: 60, speed: 4.5, dir: V3(0, 0, 1), cone: 1.6, life: .8, floor: ledgeTop, seed: 5 }); PUFF.clump(sh, V3(hang.x, hang.y, ledgeTop + .2), { count: 9, r: .8, size: .3, life: 1, seed: 6 }); }
  for (let k = 0; k < 4; k++) SPK.emit((T + k * .6) % 2.4, V3(rr + 1.5, -2.5, R0z + 3.5), { count: 5, speed: .8, dir: V3(0, 0, -1), cone: .6, life: 2.4, floor: R3z, seed: 7 + k });   // ambient spark rain from a grinder above
  // camera: crane down the shaft, then tilts down with the crate; whip-pan out at the end
  const cz = lerp(R0z + 7.5, R0z + 1.2, eio(u / 3.6)), follow = ss((T - tSnap - .1) / .5);
  const tgt = lv(V3(rr + 2, 0, R0z + .6), V3(hang.x, hang.y, Math.max(zc - .2, ledgeTop + .3)), follow * (1 - ss((T - tHit - .3) / .5) * .3));
  lookF(V3(-rr * .55, -rr * .65, cz).add(shake(T, decay(sh, .12, 6))), tgt, lerp(18, 26, follow));
  return { set: 'elev', speed: 0, post: () => {
      const hands = CROWD[0].W.wrL.clone().lerp(CROWD[1].W.wrR, .5), lip = V3(rr + .05, 0, R0z + 1.0);
      if (T < tSnap) setChain([CROWD[1].W.wrR.clone(), CROWD[0].W.wrL.clone(), lip, V3(rr - .25, 0, R0z + .6), V3(hang.x, hang.y, CRATE.position.z + .85)], 40);
      else { const fl = ss((T - tSnap) / .35); setChain([CROWD[1].W.wrR.clone(), CROWD[0].W.wrL.clone(), lip, lip.clone().add(V3(-.3 * (1 - fl), 0, -.5 - .5 * fl)), lip.clone().add(V3(-.45 * (1 - fl) + .05, .1, -1.2 - .6 * fl))], 34); }
      HOOK.visible = T < tSnap + .3; HOOK.position.set(hang.x, hang.y, CRATE.position.z + .95); },
    after: () => { if (T > tSnap - .02 && T < tSnap + .18) { const c = proj(V3(rr - .25, 0, R0z + .6)); hitSpark(c[0], c[1], T - tSnap, .45, 1); }
      if (hit && sh < .3) { const c = proj(V3(hang.x, hang.y, ledgeTop + .2)); hitSpark(c[0], c[1], sh, 1.2, 2); }
      whip(ss((T - 3.75) / .45), 1); } };
};
// ---------------------------------------------------------------- s002 (4.20-7.28) three killers in three cuts, a chalk number beside each; out: the chamber door slams across (wipe)
SH.c05_s002 = (T, u) => {
  const c1 = T < 5.09, c2 = !c1 && T < 5.9;
  if (c1 || c2) {
    IRG.light(T); IRG.screen([], 0);
    if (c1) {   // cut 1: the rock prisoner slams the insect prisoner into the railing (motion off: exact contact)
      const tS = 4.52, hs = hitClock(T, [tS], .1), rail = V3(.6, -2.95, 1.05);
      const iy0 = -1.3, iP = V3(.6, lerp(iy0, -2.55, ss((hs - 4.32) / (tS - 4.32))), 0);
      use(I0, iP.x, iP.y, Math.PI / 2, [[0, tkAt(0, { hz: .88, lean: .1, LH: [.15, .25, .9], RH: [.15, -.25, .9], cL: .5, cR: .5 })], [4.3, tkAt(0, { hz: .85, lean: -.3, hp: -.3, LH: [-.1, .3, 1.0], RH: [-.1, -.3, 1.05], cL: .2, cR: .2 }), 'snap'],
        [tS, tkAt(0, { hz: .78, lean: -.55, hp: -.6, LF: [.2, .15], RF: [.15, -.15], LH: [-.35, .4, 1.15], RH: [-.3, -.45, 1.2], cL: .1, cR: .1 }), 'snap'], [tS + .35, tkAt(0, { hz: .7, lean: -.45, hp: -.4, LF: [.25, .15], RF: [.2, -.15], LH: [-.38, .42, .95], RH: [-.35, -.45, .9], cL: .3, cR: .3 }), 'out']]);
      I0.face = T < tS ? 'wide, raised, o' : 'closed, frown, zigzag'; I0.freezeAt = hs; I0.motion = false;
      const rp = V3(.6, iP.y + 1.0 * R0.scale * .62, 0);
      use(R0, .6, rp.y + .05 * ss((hs - 4.32) / .2), -Math.PI / 2, [[0, tkAt(0, { hz: .86, lean: .25, LH: [.35, .22, 1.0], RH: [.32, -.22, 1.0], cL: .8, cR: .8, LF: [.12, .16], RF: [-.15, -.16] })], [4.3, tkAt(0, { hz: .8, lean: .5, LH: [.6, .2, 1.05], RH: [.6, -.2, 1.05], cL: .3, cR: .3, LF: [.35, .16], RF: [-.2, -.16] }), 'snap'], [tS + .5, tkAt(0, { hz: .82, lean: .4, LH: [.55, .2, 1.0], RH: [.55, -.2, 1.0], cL: .3, cR: .3, LF: [.35, .16], RF: [-.2, -.16] }), 'out']]);
      R0.face = 'rage, frown, zigzag'; R0.freezeAt = hs; R0.motion = false;
      crowdUse(CROWD[2], -2.4, 1.2, -.4, [[0, haulP(T * 3)]], 0); crowdUse(CROWD[5], 3.4, 2.4, Math.PI + .5, [[0, haulP(T * 3 + 1)]], 0);
      const sq = T - tS; if (sq > 0) { SPK.emit(sq, rail, { count: 22, speed: 2.4, dir: V3(0, 1, .4), cone: 1.2, life: .4, floor: .01, seed: 21 }); PUFF.clump(sq, rail, { count: 5, r: .3, size: .1, life: .5, seed: 22 }); }
      lookF(V3(3.2, -1.6, 1.45).add(shake(T, decay(sq, .06, 9))), V3(.5, -2.15, 1.15), 30);
      return { set: 'rings', after: () => { const c = proj(rail); if (sq > 0 && sq < .3) hitSpark(c[0], c[1], sq < .1 ? .02 : sq - .08, 1.0, 23); if (sq >= 0 && sq < .06) impactFrame(c[0], c[1], true, 24);
        tkChalk(g, '1', w * .14, h * .3, 150 * PX, ss((T - 4.3) / .15), -.12, ss((T - 4.3) / .2)); } };
    }
    // cut 2: a cargo chain whips across the deck and knocks the four-arm off his feet (plank fall on his back)
    const tW = 5.36, hs = hitClock(T, [tW], .08), fy = 1.0;
    const fallU = clamp((hs - tW) / .4, 0, 1);
    use(F0, 1.0, fy, -Math.PI / 2, [[0, haulP(T * 3, { lean: .1 })], [tW, tkAt(0, { hz: .86, lean: -.2, hp: -.3, LH: [-.1, .3, 1.2], RH: [-.1, -.3, 1.2], cL: .2, cR: .2 }), 'snap'], [tW + .3, P_LIE({ LH: [.1, .4, 1.4], RH: [.1, -.4, 1.4], cL: .3, cR: .3 }), 'out']]);
    F0.motion = false; F0.freezeAt = hs; F0.face = T < tW ? 'normal, level, dash' : 'wide, raised, o';
    if (fallU > 0) tip(F0, -Math.PI / 2, -Math.PI / 2 * ei(fallU) * .98, .14 * F0.scale * fallU, 0);
    crowdUse(CROWD[6], -1.6, .6, -.2, [[0, haulP(T * 3.2)]], 0, 'closed, frown, grim'); crowdUse(CROWD[9], 3.4, 1.8, Math.PI, [[0, haulP(T * 3.2 + 2)]], 0);
    const sq = T - tW; if (sq > 0) PUFF.burst(sq - .3, V3(1.0, fy + 1.4, .05), { count: 9, r0: .1, r1: .9, size: .1, life: .6, up: .05, flat: .9, seed: 25 });
    lookF(V3(-2.6, -2.2, 1.2).add(shake(T, decay(sq - .3, .05, 9))), V3(1.0, fy + .3, .85), 30);
    return { set: 'rings', post: () => { const sw = clamp((T - 5.15) / .3, 0, 1), ang = lerp(-1.2, 1.4, eio(sw)), piv = V3(-1.2, 1.2, 3.6), pts = [];
        for (let i = 0; i <= 5; i++) { const r2 = 1 + i * .6, a2 = ang - i * .12 * (1 - sw); pts.push(V3(piv.x + Math.cos(a2) * r2 * .9, piv.y + Math.sin(a2) * r2 * .4, piv.z - r2 * .55)); } setChain(pts, 40); },
      after: () => { const c = proj(V3(1.0, fy, 1.3)); if (sq > 0 && sq < .25) hitSpark(c[0], c[1], sq < .08 ? .02 : sq - .06, .9, 26);
        if (T > 5.15 && T < 5.5) { const pts = []; for (let i = 0; i <= 10; i++) { const a2 = lerp(-1.2, 1.4, eio(clamp((T - 5.15) / .3, 0, 1)) * i / 10); pts.push(proj(V3(-1.2 + Math.cos(a2) * 3.4, 1.2 + Math.sin(a2) * 1.5, 1.4))); } strikeArc(pts, .7); }
        tkChalk(g, '2', w * .84, h * .28, 150 * PX, ss((T - 5.12) / .15), .1, ss((T - 5.12) / .2)); } };
  }
  // cut 3: a gravity chamber door opens; the darkeye prisoner inside is crushed to his knees; the door slams across the frame
  GC.light(T, { preset: 'beam' }); GC.dial(20); GC.screen('20G', '#ff6a5a'); GC.lever(1); GC.dust(.3); GC.wrappers(0); GC.crackHide();
  const tK = 6.3, kq = ss((T - tK) / .12);
  use(DE, 0, -3.2, -Math.PI / 2, [[0, tkAt(0, { hz: .88, lean: .05, hp: .1, idle: 1 })], [tK - .08, tkAt(0, { hz: .86, lean: .12, hp: .2 })], [tK + .06, tkAt(0, { hz: .52, lean: .4, hp: .55, LF: [.3, .14], RF: [-.34, -.13], LH: [.34, .22, .7], RH: [.32, -.22, .68], cL: .2, cR: .2 }), 'snap'], [tK + .5, tkAt(0, { hz: .42, lean: .7, hp: .8, LF: [.3, .14], RF: [-.36, -.13], LH: [.4, .24, .78], RH: [.4, -.24, .76], cL: .1, cR: .1 }), 'out']]);
  DE.motion = false; DE.face = T < tK ? 'normal, level, dash' : 'closed, frown, zigzag'; DE.live = { blink: T > tK ? .8 : 0 };
  const sq = T - tK - .06; if (sq > 0) PUFF.burst(sq, V3(0, -3.2, .02), { count: 12, r0: .1, r1: 1.0, size: .08, life: .5, up: 0, flat: 1, seed: 27 });
  lookF(V3(0, -.4, 1.35).add(shake(T, decay(sq, .04, 10))), V3(0, -3.6, 1.0), 32);
  return { set: 'gc', after: () => { const c = proj(V3(0, -3.2, .1)); if (sq > 0 && sq < .3) ring2(c[0], c[1], 40 * PX + sq * 600 * PX, .8 * (1 - sq / .3), 5);
      tkChalk(g, '3', w * .16, h * .3, 150 * PX, ss((T - 5.95) / .15), -.08, ss((T - 5.95) / .2));
      const wp = ss((T - 7.02) / .26); if (wp > 0) { const x = w * (1 - wp * 1.02); g.save(); g.fillStyle = '#2a2d33'; g.fillRect(x, 0, w * 1.1, h); g.fillStyle = '#d9a31c'; for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(x, i * h / 6); g.lineTo(x + 40 * PX, i * h / 6 - 40 * PX); g.lineTo(x + 40 * PX, i * h / 6 - 10 * PX); g.lineTo(x, i * h / 6 + 30 * PX); g.fill(); }
        g.fillStyle = '#16181c'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(x + 90 * PX, (i + .5) * h / 6, 7 * PX, 0, 7); g.fill(); } g.strokeStyle = '#0E1015'; g.lineWidth = 6 * PX; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); g.restore(); } } };
};
// ---------------------------------------------------------------- the cage crowd: 9 prisoners on the platform (marks in platform coordinates), Kirito and Kael
const CAGE = [[-1.5, .9, -1.4], [-.9, 1.15, -1.6], [.95, 1.0, -1.7], [1.6, .55, -1.9], [1.65, -.25, -2.0], [-1.65, -.1, -1.2], [.0, 1.2, -1.5], [1.25, .15, -1.6], [-1.05, -.3, -1.3]];   // the -Y strip (y < -.5) stays clear for the cameras
function cageCrowd(T, sag = 0, skip = [], wall = 0) {   // sag 0..1 the gravity rises: knees bend, heads drop; wall 0..1 they flatten against the back wall (+Y)
  CAGE.forEach(([x, y, yaw], i) => { if (skip.includes(i)) return; const a = CROWD[i], k = sag, wy = lerp(y, 1.3, wall * (y < .8 ? 1 : .3)), wx = lerp(x, [-1.9, -.95, .95, 1.9, 1.45, -1.45, 0, .45, -.45][i], wall), ph = i * 1.7;
    const base = tkAt(0, { hz: .9 - .3 * k, lean: .08 + .35 * k, hp: .1 + .4 * k, LF: [.1 + .1 * k, .15], RF: [-.1, -.15], LH: [.12 + .1 * k, .24, .72], RH: [.12 + .1 * k, -.24, .72], cL: .6, cR: .6, idle: 1 });
    const flat = tkAt(0, { hz: .9, lean: -.12, hp: -.15, LF: [.0, .15], RF: [-.06, -.15], LH: [-.12, .3, .9], RH: [-.12, -.3, .9], cL: .2, cR: .2, idle: 1 });
    crowdUse(a, wx, wy, wall > 0 ? -Math.PI / 2 : yaw, [[0, wall > 0 ? flat : base]], 0, k > .5 ? 'closed, frown, grim' : wall > 0 ? 'wide, raised, o' : 'normal, level, dash'); a.live.blink = blinkAt(T, i + 3); });
}
// ---------------------------------------------------------------- s003 (7.28-9.55) wide: the cage full of prisoners starts down; Kirito among them, Kael beside him; the stencil; push into the gauge
SH.c05_s003 = (T, u) => {
  const tRel = 7.6, d = .05 + .04 * ei((T - tRel) / 2); CE.landing(null); CE.cage.visible = true; CE.depth(d); CE.light(T, { depth: d }); CE.gate(0); CE.gauge(2 + .2 * Math.sin(T * 9) * (T > tRel ? 1 : 0)); CE.cableStretch(0);
  cageCrowd(T, 0);
  const jolt = T > tRel ? decay(T - tRel, .03, 8) : 0;
  use(K, .35, .05, -Math.PI / 2 + .2, [[0, P_STAND({ hp: .05 })], [tRel, P_STAND({ hp: -.05, lean: .02 })], [tRel + .12, P_STAND({ hz: .85, hp: .2, lean: .12 }), 'snap'], [tRel + .6, P_STAND({ hp: .1 }), 'out']]);
  K.face = T < tRel + .05 ? 'serious' : 'worried';
  use(KA, -.55, .45, -Math.PI / 2 + .35, [[0, tkAt(0, { hz: .9, lean: .05, hp: -.1, LH: [.04, .26, .7], RH: [.04, -.26, .7], idle: 1 })]]); KA.face = 'normal, frown, grim'; KA.live = { blink: blinkAt(T, 4), gaze: [.3, -.2] };
  const push = ss((T - 8.7) / .85);
  const p0 = V3(1.95, -1.35, 2.1), t0v = V3(-.5, .8, 1.15), gp = CE.gaugePos, p1 = gp.clone().add(CE.gaugeN.clone().multiplyScalar(.75)).add(V3(.15, 0, .1));
  lookF(lv(p0, p1, push).add(V3(0, 0, jolt * 3)), lv(t0v, gp, push), lerp(22, 40, push));
  return { set: 'elev', after: () => { if (T > tRel && T < tRel + .2) { const c = proj(V3(0, 1.6, 2.9)); hitSpark(c[0], c[1], T - tRel, .4, 31); } } };
};
// ---------------------------------------------------------------- s004 (9.55-12.31) close on the gauge 2G -> 5G -> 20G, then tilt to the prisoners: everyone sags, Kirito drops to one knee, Kael leans; the cable groans
SH.c05_s004 = (T, u) => {
  const d = .1 + .55 * ss(u / 2.6); CE.landing(null); CE.cage.visible = true; CE.depth(d); CE.light(T, { depth: d }); CE.gate(0);
  const gv = T < 10.0 ? 2 : T < 10.84 ? lerp(2, 5, eo((T - 10.0) / .35)) : lerp(5, 20, eo((T - 10.84) / .6)); CE.gauge(gv + .3 * Math.sin(T * 23) * (T > 10.84 ? 1 : 0)); CE.cableStretch(ss((T - 10.9) / 1.2));
  const sag = ss((T - 10.2) / 1.3); cageCrowd(T, sag);
  const tKn = 11.32;
  use(K, .35, .05, -Math.PI / 2 + .2, [[0, P_STAND({ hp: .1 })], [10.3, P_STAND({ hz: .8, lean: .2, hp: .3 })], [tKn - .05, P_STAND({ hz: .72, lean: .3, hp: .4, LH: [.25, .24, .55] })], [tKn + .08, P_KNEE(), 'snap'], [12.31, P_KNEE({ hp: .3, lean: .45 })]]);
  K.face = T < 10.3 ? 'worried' : 'angry'; K.motion = undefined;
  use(KA, -.55, .55, -Math.PI / 2 + .35, [[0, tkAt(0, { hz: .9, lean: .05, LH: [.04, .26, .7], RH: [.04, -.26, .7], idle: 1 })], [10.9, tkAt(0, { hz: .86, lean: -.12, hp: .2, LF: [.2, .16], RF: [.05, -.16], LH: [-.3, .32, 1.25], RH: [.04, -.26, .7], cL: .1, idle: 1 }), 'out']]);
  KA.face = 'normal, frown, grim'; KA.live = { blink: blinkAt(T, 5), gaze: [0, -.6] };
  const tilt = ss((T - 10.75) / .55), gp = CE.gaugePos;
  const camA = gp.clone().add(CE.gaugeN.clone().multiplyScalar(.6)).add(V3(.12, 0, .06)), camB = V3(1.6, -1.3, 1.25);
  lookF(lv(camA, camB, tilt), lv(gp, V3(.0, .3, .85), tilt), lerp(42, 28, tilt));
  return { set: 'elev', after: () => { if (T > tKn + .05 && T < tKn + .3) { const c = proj(V3(.35 + .1, .05, .05)); hitSpark(c[0], c[1], T - tKn - .05, .5, 32); }
      const cu = ss((T - 10.95) / .3) * (1 - ss((T - 12.0) / .3)); if (cu > 0) { const a2 = proj(V3(0, 0, 6.5)), b2 = proj(V3(0, 0, 3.2)); g.save(); g.strokeStyle = `rgba(255,255,255,${.8 * cu})`; g.lineWidth = 2.5 * PX; g.shadowColor = '#fff'; g.shadowBlur = 10 * PX; g.setLineDash([10 * PX, 6 * PX]);
        const st = 1 + .25 * ss((T - 10.95) / 1.1); g.beginPath(); g.moveTo(a2[0] - 8 * PX, a2[1]); g.lineTo(b2[0] - 8 * PX, a2[1] + (b2[1] - a2[1]) * st); g.moveTo(a2[0] + 8 * PX, a2[1]); g.lineTo(b2[0] + 8 * PX, a2[1] + (b2[1] - a2[1]) * st); g.stroke(); g.restore(); } } };
};
// ---------------------------------------------------------------- s005 (12.31-14.57) the bottom ring: the gate opens on the red punishment level; two guards shove a prisoner out; he hits the floor and can't lift his head
SH.c05_s005 = (T, u) => {
  CE.landing('punish'); CE.cage.visible = true; CE.depth(1); CE.light(T, { depth: 1 }); CE.gate(ss((T - 12.35) / .4)); CE.gauge(20 + .4 * Math.sin(T * 19)); CE.cableStretch(1);
  cageCrowd(T, .85, [7, 8, 4]);
  const tShove = 12.95, tLand = 13.38, hs = hitClock(T, [tLand], .1);
  // the four-arm: stands at the gate, shoved (stumbles 2 steps), falls flat on his face on the landing; then the head tries to lift twice and drops
  const fx = .15, fy0 = -1.05, fy1 = -2.6, tr = ss((hs - tShove) / (tLand - tShove)), fy = lerp(fy0, fy1, tr);
  use(F0, fx, fy, -Math.PI / 2, [[0, tkAt(0, { hz: .78, lean: .35, hp: .35, LH: [.2, .25, .75], RH: [.2, -.25, .75], idle: 1 })], [tShove, tkAt(0, { hz: .78, lean: .35, hp: .35, LH: [.2, .25, .75], RH: [.2, -.25, .75] })],
    [tShove + .1, tkAt(0, { hz: .8, lean: .6, hp: .1, LF: [.35, .16], RF: [-.2, -.16], LH: [.5, .3, .9], RH: [.5, -.3, .9], cL: .2, cR: .2 }), 'snap'], [tLand, P_LIE({ LH: [.4, .35, 1.25], RH: [.4, -.35, 1.2] }), 'out'],
    [13.8, P_LIE({ hp: -.1, LH: [.4, .35, 1.25], RH: [.4, -.35, 1.2] })], [14.0, P_LIE({ hp: -.55, LH: [.4, .35, 1.25], RH: [.4, -.35, 1.2] }), 'out'], [14.15, P_LIE({ hp: -.05, LH: [.4, .35, 1.25], RH: [.4, -.35, 1.2] }), 'snap']]);
  F0.motion = false; F0.freezeAt = hs; F0.face = T < tShove ? 'closed, frown, grim' : T < tLand ? 'wide, raised, o' : 'closed, sad, zigzag';
  const fall = clamp((hs - (tLand - .3)) / .3, 0, 1); if (fall > 0) tip(F0, -Math.PI / 2, Math.PI / 2 * ei(fall) * .97, .15 * F0.scale * fall, 0);
  // the guards: G1 shoves with both hands, G2 at the gate post with the baton
  use(G[0], fx + .05, fy0 + .75, -Math.PI / 2, [[0, tkAt(0, { ...GUARD_IDLE })], [tShove - .2, tkAt(0, { ...GUARD_IDLE, lean: -.05, RH: [.15, -.2, 1.05], LH: [.15, .2, 1.05], cR: .3, cL: .3 })], [tShove, tkAt(0, { ...GUARD_IDLE, lean: .35, RH: [.6, -.18, 1.0], LH: [.6, .18, 1.0], cR: .2, cL: .2, LF: [.35, .14], RF: [-.15, -.14] }), 'snap'], [tShove + .6, tkAt(0, { ...GUARD_IDLE, LF: [.35, .14], RF: [-.15, -.14] }), 'out']]);
  G[0].visor = { lock: .6, aim: [0, -.5], scan: 0, on: 1 }; G[0].batonVisible = false;
  use(G[1], 1.55, -1.15, -Math.PI / 2 - .6, [[0, GUARD_IDLE]]); G[1].visor = { lock: .3, aim: [-.4, -.3], scan: (T * .7) % 1, on: 1 }; G[1].batonVisible = true;
  const sq = T - tLand; if (sq > 0) PUFF.burst(sq, V3(fx, fy1 - 1.0, .03), { count: 12, r0: .1, r1: 1.1, size: .09, life: .7, up: .02, flat: 1, seed: 33 });
  lookF(V3(2.6, -4.3, 1.7).add(shake(T, decay(sq, .05, 9))), V3(.2, -1.7, .75), 30);
  return { set: 'elev', after: () => { const c = proj(V3(fx, fy1 - .8, .25)); if (sq > 0 && sq < .3) hitSpark(c[0], c[1], sq < .1 ? .02 : sq - .08, .9, 34); if (sq >= 0 && sq < .07) impactFrame(c[0], c[1], true, 35); } };
};
// ---------------------------------------------------------------- s006 (14.57-16.95) fast pan across faces: they flatten on the back wall away from the open gate; one hands a guard his ration; chalk "20G" on the gate; Kael stares
SH.c05_s006 = (T, u) => {
  CE.landing('punish'); CE.cage.visible = true; CE.depth(1); CE.light(T, { depth: 1 }); CE.gate(1); CE.gauge(20 + .3 * Math.sin(T * 19)); CE.cableStretch(1);
  const back = ss((T - 14.6) / .35); cageCrowd(T, .3, [4, 7], back);
  // the ration: prisoner 7 (near the gate) holds it out to G1 who takes it (16.1)
  const tGive = 15.9, tTake = 16.15;
  use(CROWD[7], .7, -.75, -Math.PI / 2 - 1.2, [[0, tkAt(0, { hz: .84, lean: .3, hp: .3, LH: [.1, .26, .7], RH: [.2, -.2, .95], cR: .9, idle: 1 })], [tGive, tkAt(0, { hz: .8, lean: .4, hp: .4, LH: [.1, .26, .7], RH: [.48, -.1, 1.05], cR: .9 }), 'out'], [tTake + .3, tkAt(0, { hz: .8, lean: .4, hp: .5, LH: [.1, .26, .7], RH: [.2, -.2, .8], cR: .5 }), 'out']]);
  CROWD[7].face = 'normal, sad, dash';
  use(G[0], 1.55, -1.35, Math.PI - .5, [[0, GUARD_IDLE], [tTake - .15, tkAt(0, { ...GUARD_IDLE, RH: [.45, -.12, 1.0], cR: .3 })], [tTake + .05, tkAt(0, { ...GUARD_IDLE, RH: [.42, -.1, 1.02], cR: .9 }), 'snap'], [tTake + .5, tkAt(0, { ...GUARD_IDLE, RH: [.25, -.18, 1.1], cR: .9 }), 'out']]);
  G[0].visor = { lock: .3, aim: [.3, -.2], scan: 0, on: 1 }; G[0].batonVisible = false;
  use(K, .47, 1.05, -Math.PI / 2, [[0, P_STAND({ lean: -.05, hp: 0 })]]); K.face = KF.sample(T);
  use(KA, -.45, .55, -Math.PI / 2 + .3, [[0, tkAt(0, { hz: .9, lean: .02, LH: [.12, .2, .95], RH: [.12, -.2, .92], cL: .9, cR: .9, idle: 1 })], [16.3, tkAt(0, { hz: .9, lean: .05, hp: .3, LH: [.12, .2, .95], RH: [.12, -.2, .92], cL: .9, cR: .9 }), 'out']]);
  KA.face = 'normal, frown, grim'; KA.live = { blink: blinkAt(T, 7), gaze: [T < 16.3 ? -.5 : .2, -.6] };
  // fast pan along the faces (right to left), settles on the ration hand-off
  const pan = eio((T - 14.6) / 1.2), x = lerp(-1.25, 1.2, pan);
  lookF(V3(x - .4, -1.75, 1.6), V3(x + .25, .6, 1.45), 30);
  return { set: 'elev', speed: pan < 1 && pan > 0 ? .4 : 0, post: () => { const tk = T > tTake; RATION.visible = true; RATION.position.copy((tk ? G[0].W.wrR : CROWD[7].W.wrR).clone().add(V3(0, 0, .03))); RATION.rotation.set(0, 0, .4); },
    after: () => { tkChalk(g, '20G', w * .84, h * .3, 90 * PX, ss((T - 14.8) / .15), -.1, ss((T - 14.8) / .3)); } };
};
// ---------------------------------------------------------------- s007 (16.95-18.68) close, low: Kael looks down (red light from below on his scar); he grabs Kirito's collar and steps off into the dark side tunnel, dragging him
SH.c05_s007 = (T, u) => {
  CE.landing('tunnel'); CE.cage.visible = true; CE.depth(.45); CE.light(T, { depth: .45 }); CE.gate(0); CE.gauge(9 + .2 * Math.sin(T * 13)); CE.cableStretch(.4);
  cageCrowd(T, .5, [0, 5, 8]);
  const tGrab = 17.62, tGo = 17.9, kp = V3(-1.05, .12, 0), kip = V3(-.6, -.25, 0);
  const col = kip.clone().add(V3(0, 0, 1.5));
  KA.root.position.set(kp.x, kp.y, 0); const cl = loc(KA, col);
  use(KA, kp.x, kp.y, -.4 - Math.PI / 2 + .1, [[0, tkAt(0, { hz: .9, hp: .45, lean: .05, LH: [.04, .26, .7], RH: [.04, -.26, .7], idle: 1 })], [17.4, tkAt(0, { hz: .9, hp: .3, lean: .05, LH: [.04, .26, .7], RH: [.25, -.25, 1.15], cR: .4 })],
    [tGrab, tkAt(0, { hz: .88, hp: .2, lean: .15, LH: [.04, .26, .7], wR: [cl.x, cl.y, cl.z, 1], cR: 1 }), 'snap'], [tGo, tkAtYaw(0, 1.2, { hz: .88, lean: .2, LH: [.04, .26, .7], RH: [-.1, -.3, 1.2], cR: 1, LF: [.05, .14], RF: [-.12, -.14] }), 'out'],
    ...tkWalk(tGo + .1, 0, 3, -.6, .28, { yaw: 1.2, RH: [-.15, -.3, 1.2], cR: 1 }).map(([t, p, e]) => [t, { ...p, yaw: 1.2 }, e])]);
  KA.face = T < 17.5 ? 'normal, frown, grim' : 'rage, frown, grim'; KA.live = { blink: blinkAt(T, 9), gaze: [.4, -.7] };
  // Kirito: grabbed at the collar, yanked off balance toward the tunnel (-X)
  const drag = clamp((T - tGo) / .7, 0, 1);
  use(K, kip.x - 1.3 * ei(drag), kip.y + .3 * ei(drag), -Math.PI / 2 + .2, [[0, P_STAND({ hz: .8, lean: .25, hp: .3 })], [tGrab, P_STAND({ hz: .8, lean: .25, hp: .3 })], [tGrab + .08, P_STAND({ hz: .86, lean: -.2, hp: -.3, LH: [.25, .2, 1.3], RH: [.25, -.2, 1.3], cL: .3, cR: .3 }), 'snap'], [tGo + .2, tkAtYaw(0, 2.2, { hz: .8, lean: .3, LF: [.2, .14], RF: [-.25, -.14], LH: [.3, .2, 1.4], RH: [.1, -.3, .9], cL: .6 }), 'out']]);
  K.face = T < tGrab ? 'angry' : 'surprised';
  lookF(V3(-1.95, -1.3, .6), V3(-1.1, .15, 1.95), 26);
  return { set: 'elev', after: () => { if (T > tGrab && T < tGrab + .2) { const c = proj(col); hitSpark(c[0], c[1], T - tGrab, .5, 36); } } };
};
