// tartarus c10 block C (included by scenes/tartarus_c10.js): the fight, s049-s053 (docs/MOTION_RULES.md §4b: every contact on its frame,
// raw motion on the contact shots, hit-stop on the hit, impact frame on the first hit, the body that is hit reacts).
// Marks: Kirito at KSPOT (0, 5.4) in the aisle below the stage, t-shirt; the soldiers SOL[0] front (0, 6.25) facing -Y, SOL[1] left (-.85, 4.95),
// SOL[2] right (.85, 4.95), SOL[3] back-left (-1.4, 3.6), SOL[4] back-right (1.4, 3.6); the Director on the stage above.
const SP = [V3(0, 6.25, 0), V3(-.85, 4.95, 0), V3(.85, 4.95, 0), V3(-1.4, 3.6, 0), V3(1.4, 3.6, 0)];
const KZ = .08, guardS = { RH: [.3, -.15, 1.15], cR: 1, LH: [.4, .05, 1.2], cL: 1 }, kGuard = { hz: .88, lean: .06, LH: [.28, .2, 1.1], RH: [.22, -.22, 1.0], cL: 1, cR: 1, LF: [.12, .13], RF: [-.12, -.13] };
const CORE = new THREE.Mesh(new THREE.SphereGeometry(.05, 16, 12), new THREE.MeshBasicMaterial({ color: hex('#5ff0ff').multiplyScalar(1.6), toneMapped: false })); CORE.visible = false; CORE.layers.enable(2); scene.add(CORE);
const HELM = M(new THREE.SphereGeometry(.13, 18, 14), cel417('#e6e8ee', '#7a8094', '#b8bccb', 1.1), .004); HELM.visible = false; scene.add(HELM);
RESETS.push(() => { CORE.visible = HELM.visible = false; for (const s of SOL) { s.rifleIn = 'R'; s.rifleFree = false; s.core = 1; s.aim = .5; } });
function soldierAt(i, keys, yaw = null, z = 0) { const p = SP[i]; use(SOL[i], p.x, p.y, yaw ?? yawTo(p, KSPOT), keys, z); }
function fightBase(T) { sumLight(T, { house: .5, exposed: .5 }); SU.screen('feed', T, { draw: (c, W2, H2) => recordsDraw(c, W2, H2, T, { lines: 1, row: 4, sig: 1 }) }); AUD.pose(T, { look: () => KSPOT.clone(), stand: () => 1 }); director(T, [[0, tkAt(0, { ...podiumBase, lean: -.12, hp: .15 })]]); }
const ring = (c, k, col = '255,255,255') => { if (k <= 0 || k >= 1) return; g.save(); g.strokeStyle = `rgba(${col},${1 - k})`; g.lineWidth = 4 * PX * (1 - k); g.beginPath(); g.arc(c[0], c[1], (20 + 90 * k) * PX, 0, 7); g.stroke(); g.restore(); };
// ---------------------------------------------------------------- s049 (128.72-130.12) orbit: three punches land dead on his body (white rings that die), then his sweep takes two of them down
SH.c10_s049 = (T, u) => {
  fightBase(T); K.motion = false;
  const hits = [128.86, 129.2, 129.54], tSw = 129.82, HS = hitClock(T, hits.concat([tSw]), .06);
  use(K, KSPOT.x, KSPOT.y, Math.PI / 2, [[0, tkAt(0, kGuard)], [tSw - .12, tkAt(0, { ...kGuard, hz: .72, lean: .3, twist: .6 }), 'in'], [tSw, tkAt(0, { ...kGuard, hz: .62, lean: .35, twist: -1.2, RF: [.4, -.55], RFz: .05, LF: [.05, .13] }), 'snap'], [130.12, tkAt(0, { ...kGuard, hz: .7, lean: .25, twist: -1.4, RF: [.35, -.45], LF: [.05, .13] }), 'out']], KZ);
  K.face = 'serious'; K.freezeAt = HS;
  hits.forEach((ht, i) => { const s = [0, 1, 2][i], tgt = wtgt(SOL[s], KSPOT.clone().add(V3(0, 0, KZ + 1.15 - i * .12)));
    soldierAt(s, [[0, tkAt(0, { hz: .88, lean: .1, ...guardS })], [ht - .12, tkAt(0, { hz: .86, lean: .05, twist: .5, LH: [.2, .2, 1.1], RH: [-.05, -.25, 1.1], cL: 1, cR: 1 }), 'in'], [ht, tkAt(0, { hz: .86, lean: .3, twist: -.5, wR: [tgt.x, tgt.y, tgt.z, 1], cR: 1, LH: [.2, .2, 1.1], cL: 1 }), 'snap'], [ht + .2, tkAt(0, { hz: .88, lean: .1, twist: -.2, RH: [.3, -.2, 1.05], cR: 1, LH: [.2, .2, 1.1], cL: 1 }), 'out'],
      ...(s > 0 ? [[tSw, tkAt(0, { hz: .88, lean: .1, RH: [.3, -.2, 1.05], LH: [.2, .2, 1.1] })], [tSw + .12, tkAt(0, { hz: .35, lean: -.9, hp: .3, LF: [.45, .13], RF: [.5, -.13], LH: [-.2, .3, .6], RH: [-.2, -.3, .6] }), 'snap']] : [])]); SOL[s].rifleIn = null; SOL[s].motion = false; SOL[s].freezeAt = HS; SOL[s].aim = 1; });
  soldierAt(3, [[0, tkAt(0, { hz: .88, ...guardS })]]); soldierAt(4, [[0, tkAt(0, { hz: .88, ...guardS })]]);
  const a = (T - 128.72) * .9;
  lookF(KSPOT.clone().add(V3(Math.cos(a - 2.2) * 2.4, Math.sin(a - 2.2) * 2.4, 2.6)).add(shake(T, hits.reduce((s, h) => s + decay(T - h, .015, 14), 0) + decay(T - tSw, .03, 10))), KSPOT.clone().add(V3(0, 0, 1.0)), 30);
  return { ...SUM, after: () => { hits.forEach((ht, i) => { const c = proj(KSPOT.clone().add(V3(0, 0, KZ + 1.15 - i * .12))); if (i === 0 && T >= ht && T < ht + .07) impactFrame(c[0], c[1], true, 101); ring(c, (T - ht) / .35); });
    if (T > tSw && T < tSw + .25) { const pts = []; for (let i = 0; i <= 10; i++) { const ang = -Math.PI / 2 - 1.2 + 2.4 * i / 10 * clamp((T - tSw + .05) / .15, 0, 1); pts.push(proj(KSPOT.clone().add(V3(Math.cos(ang) * .6, Math.sin(ang) * .6, .15)))); } strikeArc(pts, .8); } } };
};
// ---------------------------------------------------------------- s050 (130.12-131.62) slow motion: his hand plunges into the chest plate and pulls the core; snap to speed on the toss; "$ 1,000,000,000" on "billions"
SH.c10_s050 = (T, u) => {
  fightBase(T); K.motion = false;
  const tIn = 130.3, tOut = 130.95, tToss = 131.2, sl = T < tOut ? tIn + (T - tIn) * .4 : T;   // slow motion before the toss
  const cp = V3(0, 6.08, KZ + 1.25), kc = wtgt(K, cp);
  use(K, KSPOT.x, KSPOT.y, Math.PI / 2, [[0, tkAt(0, kGuard)], [tIn, tkAt(0, { ...kGuard, lean: .2, wR: [kc.x, kc.y, kc.z, 1], cR: .2 }), 'snap'], [tOut, tkAt(0, { ...kGuard, lean: .05, RH: [.25, -.2, 1.25], cR: 1 }), 'out'], [tToss, tkAt(0, { ...kGuard, lean: .1, twist: -.6, RH: [.4, -.4, 1.5], cR: .1 }), 'snap']], KZ);
  K.face = 'serious'; K.freezeAt = Math.min(T, sl);
  soldierAt(0, [[0, tkAt(0, { hz: .88, lean: .1, ...guardS })], [tIn, tkAt(0, { hz: .86, lean: -.15, hp: .2, LH: [.3, .25, 1.0], RH: [.3, -.25, 1.0], cL: .3, cR: .3 }), 'snap'], [tOut + .2, tkAt(0, { hz: .4, lean: -.9, hp: .4, LF: [.4, .13], RF: [.45, -.13], LH: [-.1, .3, .5], RH: [-.1, -.3, .5] }), 'in']]); SOL[0].motion = false; SOL[0].freezeAt = Math.min(T, sl); SOL[0].core = T < tOut ? 1 : 0; SOL[0].rifleIn = null;
  for (const i of [1, 2]) soldierAt(i, [[0, tkAt(0, { hz: .35, lean: -.9, hp: .3, LF: [.45, .13], RF: [.5, -.13], LH: [-.2, .3, .6], RH: [-.2, -.3, .6] })]]);
  soldierAt(3, [[0, tkAt(0, { hz: .88, ...guardS })]]); soldierAt(4, [[0, tkAt(0, { hz: .88, ...guardS })]]);
  lookF(V3(1.7, 4.3, 1.95), V3(0, 6.0, 1.3), 32);
  return { ...SUM, speed: T > tToss && T < tToss + .2 ? .7 : 0, post: () => { if (T > tIn && T < tToss + .6) { CORE.visible = true; CORE.position.copy(T < tToss ? K.W.wrR.clone().add(V3(0, .04, 0)) : K.W.wrR.clone().lerp(V3(-3, 12, 6), eo((T - tToss) / .5))); } },
    after: () => { if (T >= tIn && T < tIn + .07) { const c = proj(cp); hitSpark(c[0], c[1], .02, .7, 102); }
      const tB = wt('billions', 130.0), k = ss((T - tB + .1) / .45), n = Math.round(1e9 * k); if (k > 0) { const c = proj(V3(0, 6.2, 2.1)); g.save(); g.fillStyle = '#a070ff'; g.shadowColor = '#a070ff'; g.shadowBlur = 20 * PX; g.font = `900 ${64 * PX}px "DejaVu Sans Mono", monospace`; g.textAlign = 'center'; g.fillText('$ ' + n.toLocaleString('en-US'), c[0], c[1]); g.restore(); } } };
};
// ---------------------------------------------------------------- s051 (131.62-133.12) a rifle swings in; he crumples the barrel on "stolen"; the two-finger flick (Grunt's arc) sends the soldier over three rows
SH.c10_s051 = (T, u) => {
  fightBase(T); K.motion = false;
  const tC = wt('stolen', 131.9), tF = wt('worlds', 132.5) - .05, tLand = tF + .55;
  const rp = V3(.35, 5.55, KZ + 1.3), rc = wtgt(K, rp);
  use(K, KSPOT.x, KSPOT.y, 0, [[0, tkAt(0, kGuard)], [tC - .15, tkAt(0, { ...kGuard, wL: [rc.x, rc.y + .05, rc.z, 1], cL: .3 })], [tC, tkAt(0, { ...kGuard, wL: [rc.x, rc.y + .05, rc.z, 1], cL: 1 }), 'snap'], [tF - .12, tkAt(0, { ...kGuard, RH: [.3, -.1, 1.3], cR: .6, ixR: 1 })], [tF, tkAt(0, { ...kGuard, RH: [.5, -.05, 1.35], cR: .6, ixR: 1, lean: .1 }), 'snap']], KZ);
  K.face = 'serious'; K.freezeAt = hitClock(T, [tC, tF], .06);
  const s4p = V3(1.0, 5.5, 0), land = V3(3.9, 2.1, 0);
  if (T < tF) use(SOL[4], s4p.x, s4p.y, Math.PI, [[0, tkAt(0, { hz: .88, ...guardS, lean: .2 })], [tC - .3, tkAt(0, { hz: .86, lean: .3, twist: .4, RH: [.45, -.05, 1.3], cR: 1, LH: [.6, .02, 1.3], cL: 1 }), 'snap']]);
  else { const q = clamp((T - tF) / (tLand - tF), 0, 1), p = s4p.clone().lerp(land, eo(q)); use(SOL[4], p.x, p.y, Math.PI, [[0, tkAt(0, { hz: .5, lean: -1.2, hp: .5, LF: [.3, .13], RF: [.4, -.13], LH: [-.3, .4, .9], RH: [-.3, -.4, .9] })]], 1.4 * Math.sin(Math.PI * q) + (q >= 1 ? 1.0 : 0)); }
  SOL[4].motion = false; SOL[4].rifleFree = T > tC; SOL[4].rifleIn = T > tC ? null : 'R';
  lookF(V3(-.6 + 2.5 * ss((T - tF) / .5), 7.6 - 3 * ss((T - tF) / .5), 2.0), V3(.6 + 2.4 * ss((T - tF) / .5), 5.3 - 2.6 * ss((T - tF) / .5), 1.3), 30);
  return { ...SUM, post: () => { if (SOL[4].rifleFree) { const o = SOL[4].o.rifle; o.visible = true; scene.attach(o); o.position.copy(K.W.wrL); o.rotation.set(0, .3, 1.2); o.scale.set(1, .6, .6); } },
    after: () => { if (T >= tC && T < tC + .06) { const c = proj(rp); hitSpark(c[0], c[1], .02, .5, 103); }
      if (T >= tF && T < tF + .07) { const c = proj(s4p.clone().setZ(1.5)); impactFrame(c[0], c[1], true, 104); }
      if (T > tF - .02 && T < tLand + .15) { const pts = []; for (let i = 0; i <= 10; i++) { const q = i / 10 * clamp((T - tF) / (tLand - tF), 0, 1); pts.push(proj(s4p.clone().lerp(land, q).setZ(1.4 * Math.sin(Math.PI * q) + 1.0))); } strikeArc(pts, .8); } } };
};
// ---------------------------------------------------------------- s052 (133.12-136.08) low angle, slow motion on the catch: a soldier knocked off the stage edge falls; he catches him one-handed; sets him down on "suffering"; the reporter still filming
SH.c10_s052 = (T, u) => {
  fightBase(T); K.motion = false;
  const tFall = 133.4, tCatch = 134.15, tDown = wt('suffering', 135.2), ins = T > 135.55 && T < 136.05;
  const top = V3(.3, 7.8, 1.0), cp = V3(.25, 5.75, KZ + 1.4), kc = wtgt(K, cp);
  use(K, KSPOT.x, KSPOT.y, Math.PI / 2, [[0, tkAt(0, kGuard)], [tCatch - .12, tkAt(0, { ...kGuard, wR: [kc.x, kc.y, kc.z + .2, 1], cR: .3 })], [tCatch, tkAt(0, { ...kGuard, wR: [kc.x, kc.y, kc.z, 1], cR: 1, hz: .84 }), 'snap'], [tDown, tkAt(0, { ...kGuard, hz: .7, lean: .45, wR: [kc.x, kc.y + .1, .5, 1], cR: 1 }), 'io'], [136.08, tkAt(0, { ...kGuard, hz: .8, lean: .2, RH: [.3, -.2, .8], cR: .3 }), 'out']], KZ);
  K.face = 'serious'; K.freezeAt = hitClock(T, [tCatch], .1);
  const q = clamp((T - tFall) / (tCatch - tFall), 0, 1), sl = T < tCatch ? q * q : 1;
  const sp = T < tCatch ? top.clone().lerp(cp.clone().add(V3(0, 0, -.9)), sl) : T < tDown ? cp.clone().add(V3(0, 0, -.9)) : V3(.25, 5.9, KZ);
  use(SOL[3], sp.x, sp.y, -Math.PI / 2, [[0, tkAt(0, T < tDown ? { hz: .9, lean: -.5, hp: .3, LH: [-.2, .4, 1.4], RH: [-.2, -.4, 1.4], LF: [.2, .13], RF: [-.2, -.13] } : { hz: .4, lean: -1.1, hp: .4, LF: [.5, .13], RF: [.55, -.13], LH: [-.2, .3, .3], RH: [-.2, -.3, .3] })]], sp.z); SOL[3].motion = false; SOL[3].rifleIn = null;
  if (!ins) lookF(V3(.8, 3.9, .35).add(shake(T, decay(T - tCatch, .04, 9))), V3(.15, 6.0, 1.5), 30);
  else { const c = COM[2]; use(c, -1.55, 2.6, Math.PI / 2 - .3, [[0, stand({ RH: [.35, -.05, 1.45], LH: [.35, .05, 1.45], cR: .6, cL: .6 })]], zAt(2.6)); lookF(V3(-1.0, 3.6, 1.9), V3(-1.55, 2.6, zAt(2.6) + 1.6), 36); }
  return { ...SUM, after: () => { if (!ins) { if (T >= tCatch && T < tCatch + .07) { const c = proj(cp); impactFrame(c[0], c[1], true, 105); }
      const a = ss((T - tCatch) / .1) * (1 - ss((T - 135.3) / .3)); if (a > 0) { const pts = []; for (let i = 0; i <= 8; i++) pts.push(proj(cp.clone().lerp(V3(.25, 5.75, 0), i / 8))); dashedPath(pts, a * .8, 1); } }
    else { g.save(); g.fillStyle = '#c81e1e'; g.beginPath(); g.arc(w * .78, h * .14, 10 * PX, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = `800 ${22 * PX}px "DejaVu Sans", sans-serif`; g.fillText('REC', w * .8, h * .155); g.restore(); } } };
};
// ---------------------------------------------------------------- s053 (136.08-139.75) one flowing combination against the last two; white arcs loop round him; SOLDIERS: 3… 1… 0; the last helmet rolls to the Director's feet
SH.c10_s053 = (T, u) => {
  fightBase(T); K.motion = false;
  const h1 = 136.6, h2 = 137.15, h3 = 137.75, tS = wt('survive', 138.9);
  const L = V3(-1.1, 5.4, 0), R = V3(1.1, 5.4, 0);
  use(K, KSPOT.x, KSPOT.y, Math.PI / 2, [[0, tkAt(0, kGuard)], [h1 - .12, tkAt(0, { ...kGuard, twist: .8, hyw: .9 }), 'in'], [h1, tkAt(0, { ...kGuard, twist: 1.3, hyw: 1.0, LH: [-.05, .6, 1.2], cL: 1, lean: -.1 }), 'snap'],
    [h2 - .12, tkAt(0, { ...kGuard, twist: -.6, hyw: -.8 }), 'in'], [h2, tkAt(0, { ...kGuard, twist: -1.2, hyw: -1.0, RH: [.1, -.65, 1.15], cR: 1, lean: .15 }), 'snap'],
    [h3 - .1, tkAt(0, { ...kGuard, hz: .8, lean: .3, twist: -.3 })], [h3, tkAt(0, { ...kGuard, hz: .82, lean: .35, twist: .9, RH: [.55, .1, 1.1], cR: .1, LH: [-.2, .3, 1.0] }), 'snap'], [139.75, tkAt(0, { ...kGuard, hz: .9, lean: .05, LH: [.05, .24, .72], RH: [.05, -.24, .72], cL: .3, cR: .3 }), 'out']], KZ);
  K.face = 'serious'; K.freezeAt = hitClock(T, [h1, h2, h3], .07);
  const down = { hz: .35, lean: -.9, hp: .3, LF: [.45, .13], RF: [.5, -.13], LH: [-.2, .3, .6], RH: [-.2, -.3, .6] };
  const charge = (i, P, t0, th) => { const p = P.clone().lerp(KSPOT, T < th ? clamp((T - t0) / (th - t0), 0, 1) * .55 : .55); use(SOL[i], p.x, p.y, yawTo(p, KSPOT), [[0, tkAt(0, { hz: .84, lean: .35, ...guardS })], [th, tkAt(0, { hz: .86, lean: -.6, hp: .4, LH: [-.2, .3, 1.2], RH: [-.2, -.3, 1.2] }), 'snap'], [th + .35, tkAt(0, down), 'in']]); SOL[i].motion = false; SOL[i].rifleIn = T < th ? 'R' : null; };
  charge(1, L, 136.1, h1); charge(2, R, 136.3, h2);
  const gp = V3(0, 4.0, 0); use(SOL[0], gp.x, gp.y, Math.PI / 2, [[0, tkAt(0, down)], [h3 - .3, tkAt(0, { hz: .6, lean: .4, ...guardS })], [h3, tkAt(0, { hz: .6, lean: .2, ...guardS }), 'snap'], [h3 + .3, tkAt(0, down), 'in']]); SOL[0].motion = false;
  lookF(V3(0, 1.6, 2.1).add(shake(T, [h1, h2, h3].reduce((s, h) => s + decay(T - h, .02, 12), 0))), V3(0, 5.6, 1.2), 30);
  return { ...SUM, post: () => { if (T > h3) { HELM.visible = true; const q = clamp((T - h3) / 1.6, 0, 1); HELM.position.copy(V3(0, 4.3, .13).lerp(V3(.3, 8.6, 1.13), eo(q))); HELM.position.z = q < .55 ? .13 + .9 * ss((q - .35) / .2) : 1.13; HELM.rotation.set(q * 12, 0, 0); } },
    after: () => { for (const [ht, P] of [[h1, L], [h2, R], [h3, gp]]) { if (T > ht - .05 && T < ht + .2) { const pts = []; for (let i = 0; i <= 12; i++) { const a = Math.atan2(P.y - KSPOT.y, P.x - KSPOT.x) - 1.4 + 2.8 * i / 12 * clamp((T - ht + .05) / .15, 0, 1); pts.push(proj(KSPOT.clone().add(V3(Math.cos(a) * .7, Math.sin(a) * .7, 1.1)))); } strikeArc(pts, .8); }
        if (T >= ht && T < ht + .06) { const c = proj(P.clone().lerp(KSPOT, .6).setZ(1.2)); hitSpark(c[0], c[1], .02, .8, Math.round(ht * 10)); } }
      const n = T < h1 ? 3 : T < h2 ? 2 : T < h3 ? 1 : 0; tkChalk(g, 'SOLDIERS: ' + n, w * .24, h * .86, 84 * PX, 1, -.04, 1); if (T > tS - .1 && n === 0) ring([w * .24, h * .86], (T - tS) / .5); } };
};
