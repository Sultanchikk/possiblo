// tartarus c09 block D (included by scenes/tartarus_c09.js): s003 the three-panel split, s034 the hangar sprint, s035 the catch at the hatch,
// s036 the bracelet macro, s038 the cube, s039 the gravity ring, s040 the patrol pilot, s041 the throttle, s042 the warp, s043 the empty corridor,
// s044 the Warden's pilot at the console.
// Hangar marks (sets/hangar.js): Nox's ship at the origin, nose +X, hatch on the -Y flank (sill (.55, -1.47, 1.05), lip tip (.55, -3.0, .78));
// the run lane x -2..4, y < -2.5 is clear. Kirito sprints +Y along x = .55 (screen left for a camera at -X looking +X).
// Cockpit marks (sets/cockpit.js): seats pilot (0, .5, .5) and weapons (0, -.5, .5) facing +X, grab pipe (-.78, +-.35, 1.86), Kirito behind at x -1.1.
const HG = hangar(), CP = cockpit();
HG.tarp(1); HG.doors(0);
const LIPS = {}; for (const who of ['kael', 'lyra']) LIPS[who] = new AnimeLipSyncController(SY, who, { director: AS });
const mouthOpen = (who, t) => { const s = LIPS[who].stateAt(t); return s === 'OPEN_WIDE' ? .9 : s === 'HALF_OPEN' ? .5 : s === 'EMOTION_ALT' ? .7 : 0; };
// world label in the channel's chalk style, anchored to a 3D point
const tagAt = (txt, v, size = 40, a = 1, dx = 0, dy = 0, col) => { const [x, y, z] = S2(v); if (z > 1) return; chalkS(txt, x / w + dx, y / h + dy, size, a, col); };
// ---------------------------------------------------------------- props
const blueKey = new THREE.PointLight(hex('#4a9aff'), 0, 6, 1.6); HG.root.add(blueKey);
const LED = new THREE.PointLight(hex('#ff3a2a'), 0, 2.2, 1.8); scene.add(LED);
const CUBE = M(new THREE.BoxGeometry(.09, .09, .09), cel417('#7fe8ff', '#1b4a5a', '#3a9ab0', .4), .003); CP.root.add(CUBE); CUBE.position.set(.4, -.32, .79); CUBE.rotation.z = .3;
const cubeGlow = new THREE.Mesh(new THREE.BoxGeometry(.05, .05, .02), new THREE.MeshBasicMaterial({ color: hex('#9ff4ff').multiplyScalar(1.6), toneMapped: false })); cubeGlow.position.z = .05; cubeGlow.layers.enable(2); CUBE.add(cubeGlow);
const cubeL = new THREE.PointLight(hex('#5fe8ff'), 0, 2.5, 1.6); CUBE.add(cubeL); cubeL.position.z = .2;
// the gate Kael kicks off its rails (s003 left panel), on the industrial ring deck
const GATE = new THREE.Group(); scene.add(GATE); GATE.visible = false;
{ const st = cel417('#6a6f78', '#16181c', '#3c4048', .6); for (const z of [.05, 1.95]) { const b = M(new THREE.BoxGeometry(.08, 1.6, .08), st, .004); b.position.set(0, 0, z); GATE.add(b); }
  for (let i = 0; i < 9; i++) { const b = M(new THREE.CylinderGeometry(.018, .018, 1.9, 6).rotateX(Math.PI / 2), st, .003); b.position.set(0, -.76 + i * .19, 1.0); GATE.add(b); }
  for (const y of [-.8, .8]) { const b = M(new THREE.BoxGeometry(.08, .08, 2.0), st, .004); b.position.set(0, y, 1.0); GATE.add(b); }
  const rail = M(new THREE.BoxGeometry(.12, 2.4, .05), cel417('#40444c', '#101114', null, .5), .003); rail.position.set(.8, .9, .025); IRG.root.add(rail); }
GATE.userData.noCollide = true;
// space: Nox's ship and two patrol ships (own groups, never colliders: they move every shot)
const SHIPS = new THREE.Group(); TS.root.add(SHIPS); SHIPS.userData.noCollide = true;
const NS = noxShip417({ scale: 1 }), PA = patrolShip417({ scale: 1, seed: 5, unit: 'P-17' }), PB = patrolShip417({ scale: 1, seed: 6, unit: 'P-22' });
for (const s of [NS, PA, PB]) SHIPS.add(s.root);
const spaceFill = new THREE.DirectionalLight(0x9fb4ff, 0); SHIPS.add(spaceFill); SHIPS.add(spaceFill.target);
const RING = new THREE.Mesh(new THREE.TorusGeometry(1, .02, 8, 160), new THREE.MeshBasicMaterial({ color: hex('#ffe6c8').multiplyScalar(1.4), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
RING.layers.enable(2); SHIPS.add(RING);
const RING2 = RING.clone(); RING2.material = RING.material.clone(); SHIPS.add(RING2);
const MOTES = cloud(420, 0xffb0a0, 2.2);
const redIn = new THREE.PointLight(hex('#ff3a2a'), 0, 3, 1.6); SHIPS.add(redIn);
globalThis.c09ResetD = () => { for (const a of ALL) { a.motion = undefined; a.noCollide = false; } GATE.visible = false; blueKey.intensity = 0; LED.intensity = 0; cubeL.intensity = 0; MOTES.visible = false; KA.noCollide = false; K.chainAway = null;
  for (const s of [NS, PA, PB]) { s.root.visible = false; s.root.scale.setScalar(1); s.root.rotation.set(0, 0, 0); } RING.visible = RING2.visible = false; spaceFill.intensity = 0; redIn.intensity = 0;
  CP.hud({ on: false }); CP.throttle(0); };
const hangarT0 = 67.15;
const sitSeat = (e = {}) => tkAt(0, { hz: .56, lean: .1, hp: .05, LF: [.45, .14], RF: [.45, -.14], LH: [.3, .2, .62], RH: [.3, -.2, .62], idle: 1, ...e });
const KX = .55;   // the hatch lane
// ---------------------------------------------------------------- s003 (6.17-8.28) three panels: Kael kicks a gate off its rails | Lyra pulls the tarp off Nox's ship | Kirito walks alone against the crowd
const PC = document.createElement('canvas'); PC.width = w; PC.height = h; const pg = PC.getContext('2d');
const panelKael = (T, u) => {
  IRG.light(T, {}); GATE.visible = true;
  const kp = V3(-3.0, .35, 0), tK = 6.78;
  const kick = ss((T - tK) / .35), gx = -2.15 + 2.4 * eo((T - tK) / .55), gz = Math.max(0, 1.2 * Math.sin(Math.PI * clamp((T - tK) / .5, 0, 1)) * .6);
  GATE.position.set(T < tK ? -2.15 : gx, .35, T < tK ? 0 : gz * (1 - clamp((T - tK - .5) / .2, 0, 1))); GATE.rotation.set(0, T < tK ? -.04 * Math.sin(T * 40) * (T > tK - .3 ? 1 : 0) : 1.5 * eo((T - tK) / .6), 0);
  const base = { hz: .9, RH: [.1, -.38, 1.02], cR: .2, LH: [.12, .24, .82], cL: .9 };
  use(KA, kp.x, kp.y, 0, [[0, tkAt(0, base)], [tK - .3, tkAt(0, { ...base, hz: .84, lean: -.12, LF: [-.15, .12], LFz: .15 })], [tK, tkAt(0, { ...base, lean: -.28, LF: [.75, .1], LFz: .55, LH: [-.1, .3, .9] }), 'snap'],
    [tK + .35, tkAt(.1, { ...base, lean: .05 }), 'out'], [7.4, tkAt(.1, { ...base, lean: .1, LH: [.55, .1, 1.35], cL: .1 }), 'out'], [7.7, tkAt(.1, { ...base, lean: .1, LH: [.3, .45, 1.3], cL: .1 }), 'out'], [8.0, tkAt(.1, { ...base, LH: [.55, .1, 1.35], cL: .1 }), 'out']]);
  KA.face = T < tK + .1 ? 'rage, frown, grim' : 'rage, frown, shout'; KA.live = { open: T > 7.35 ? .7 : 0 };
  // the injured prisoner: his arm over Kael's shoulders, Kael's left arm round his waist
  const ip = V3(kp.x - .05, kp.y - .5, 0);
  use(I0, ip.x, ip.y, 0, [[0, tkAt(0, { hz: .84, lean: .2, roll: .15, LH: [.05, .55, 1.38], cL: .5, RH: [.1, -.2, .6], RFz: .08, idle: .4 })], [6.55, tkAt(0, { hz: .8, lean: .26, roll: .22, LH: [.05, .55, 1.36], cL: .5, RH: [.12, -.22, .66], RFz: .06, idle: .4 }), 'io'], [tK + .35, tkAt(.1, { hz: .82, lean: .22, roll: .18, LH: [.05, .55, 1.38], cL: .5, RH: [.1, -.2, .6], RFz: .1 })]]);
  I0.face = 'normal, sad, o';
  crowdRun([[CROWD[0], -6.5, 1.5, 0, 7.15], [CROWD[1], -7.2, -.6, 0, 7.3], [CROWD[2], -6.0, 2.4, 0, 7.45]], T);
  lookF(V3(-.6, -3.9, 1.5), V3(-2.55, .35, 1.15), 30);
  return { set: 'rings', collision: { allowCollisionPairs: [['KA.*', 'I0.*']], grapple: [['KA', 'I0']] } };
};
const panelLyra = (T, u) => {
  HG.light(T, { alarm: 1, engine: .35, hatch: 0, gear: 1 }); HG.tarp(ss((T - 6.2) / 1.1)); HG.doors(0);
  const lp = V3(1.62, -2.25, 0), doodle = V3(1.55, -1.52, 1.45), tT = 7.45;
  const pull = { hz: .86, lean: -.25, LF: [.12, .14], RF: [-.22, -.12], LH: [.32, .16, 1.15], RH: [.32, -.12, 1.1], cL: 1, cR: 1 };
  stage(LY, lp.x, lp.y, Math.PI / 2);
  use(LY, lp.x, lp.y, Math.PI / 2, [[0, tkAt(0, { ...pull, lean: .05, LH: [.42, .16, 1.45], RH: [.42, -.12, 1.4] })], [6.45, tkAt(-.05, pull), 'out'], [6.9, tkAt(-.25, { ...pull, lean: -.32 }), 'out'],
    [7.2, tkAt(-.15, { hz: .9, LH: [.06, .23, .72], RH: [.06, -.23, .72] }), 'out'], [tT, tkAt(.6, { hz: .9, lean: .12, LH: [.06, .23, .72], wR: wHand(LY, doodle), cR: .1, ixR: 1 }), 'out'], [8.3, tkAt(.6, { hz: .9, lean: .14, LH: [.06, .23, .72], wR: wHand(LY, doodle.clone().add(V3(.04, 0, -.02))), cR: .1, ixR: 1 })]]);
  LY.face = T < tT - .1 ? 'rage, frown, teeth' : 'normal, sad, smile';
  lookF(V3(3.6, -5.0, 1.6), V3(1.45, -1.95, 1.48), 30);
  return { set: 'hangar', collision: { allowCollisionPairs: [['LY.handR', '*.*']] } };
};
const panelKirito = (T, u) => {
  CB.alarm(T, C417 + 2, { gain: .8 });
  const x0 = C417 + 1.6, y0 = .55;
  use(K, x0, y0, 0, [[0, tkAt(0, { hz: .9 })], ...tkWalk(6.05, 0, 7, .6, .38, { hz: .9 }, .14, .1)]);
  K.display('', 0); K.bandOn = true;
  crowdRun([[CROWD[3], x0 + 6, -1.3, Math.PI, 6.0], [CROWD[4], x0 + 8, 1.9, Math.PI, 6.1], [CROWD[5], x0 + 9.5, -1.7, Math.PI, 6.4], [CROWD[6], x0 + 11, 2.2, Math.PI, 6.7], [R0, x0 + 10, -.9, Math.PI, 6.9]], T);
  const kx = x0 + .6 * 7 * clamp((T - 6.05) / (7 * .38), 0, 1);
  lookF(V3(kx + .1, -2.85, 1.4), V3(kx + .1, y0, 1.15), 30);
  return { set: 'corridor' };
};
const PANELS3 = [panelKael, panelLyra, panelKirito];
SH.c09_s003 = (T, u) => ({ set: 'corridor', panelFns: PANELS3, panels: T => {
  const parts = [panelKael, panelLyra, panelKirito];
  parts.forEach((fn, i) => {
    resetFrame(); const r = fn(T, u); r.id = 'c09_s003_' + i; SPK.end(); GLS.end();
    for (const k in SETS) SETS[k].visible = r.set === k;
    poseAll(T, r); PUFF.ink(); tkInk2Tick(T); grade(T, 0);
    pg.drawImage(g.canvas, w / 3, 0, w / 3, h, i * w / 3, 0, w / 3, h);
  });
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.filter = 'none'; g.drawImage(PC, 0, 0);
  // the dividers: thick ink bars with a thin paper edge, slight slant (manga gutters)
  const in3 = ss(u / .25);
  for (const k of [1, 2]) { const x = k * w / 3, sl = 18 * PX; g.fillStyle = '#0E1015'; g.beginPath(); g.moveTo(x - 7 * PX + sl, 0); g.lineTo(x + 7 * PX + sl, 0); g.lineTo(x + 7 * PX - sl, h); g.lineTo(x - 7 * PX - sl, h); g.fill();
    g.strokeStyle = 'rgba(245,242,232,.9)'; g.lineWidth = 2 * PX; g.beginPath(); g.moveTo(x + 9 * PX + sl, 0); g.lineTo(x + 9 * PX - sl, h); g.stroke(); }
  g.fillStyle = `rgba(14,16,21,${1 - in3})`; g.fillRect(0, 0, w, h);
  g.restore();
  finishFx(g, T); paperFx(g, T, 1);
} });
// ---------------------------------------------------------------- s034 (67.15-70.15) the sprint: two guards spin like revolving doors, he jumps for the hatch, Kael leans out
const RUN0 = 67.15, RY0 = -9.6, STR = 1.1, RDT = .21, NRUN = 9, RUNV = STR * .5 / RDT, LXJ = NRUN * STR * .5;   // 2.6 m/s
const TJ = RUN0 + NRUN * RDT, YJ = RY0 + LXJ, TLAND = 70.15, YC = -2.2;   // takeoff 69.04 at y -4.65, the catch at y -2.2
const GPASS = RY0 + 2.6, TPASS = RUN0 + 2.6 / RUNV;   // the guards at y -7.0
const kiritoY = T => T < RUN0 ? RY0 : T < TJ ? RY0 + (T - RUN0) * RUNV : T < TJ + .15 ? YJ : lerp(YJ, YC, clamp((T - TJ - .15) / (TLAND - TJ - .15), 0, 1));
const jumpKeys = () => {
  const K2 = [[TJ + .03, tkAt(LXJ, { hz: .8, lean: .35, LH: [-.2, .24, .8], RH: [-.2, -.24, .8] })], [TJ + .15, tkAt(LXJ, { hz: .62, lean: .5, hp: -.1, LH: [-.35, .24, .7], RH: [-.35, -.24, .7] }), 'in']];
  const n = 8, t0 = TJ + .15, t1 = TLAND, H = .95;
  for (let i = 1; i <= n; i++) { const s = i / n, t = lerp(t0, t1, s), y = (YC - YJ) * s, z = .95 + 4 * H * s * (1 - s) + .35 * s;   // ballistic: hip height over the floor
    K2.push([t, P({ ...tkNeutral, air: 1, hx: LXJ + y, hz: z, lean: .15 - .25 * s, LFa: [.25 - .2 * s, .12, -.5 - .2 * s], RFa: [-.15, -.12, -.72], LH: [.35, .22, 1.45 + .35 * s], RH: [-.1, -.3, .95], cL: .2, cR: .8, idle: 0 }), 'lin']); }
  return K2;
};
SH.c09_s034 = (T, u) => {
  HG.light(T, { alarm: 1, engine: .8 + .2 * ss(u / 2.5), hatch: 1, gear: 1, shake: .01 * ss(u / 2) }); HG.tarp(1); HG.doors(ss((T - 67.3) / 3.5) * .35);
  const ky = kiritoY(T);
  // Kirito: the run keys carry the hips along +Y from RY0; the jump keys continue in the same local frame
  use(K, KX, RY0, Math.PI / 2, [...runK(RUN0, NRUN, STR, RDT, { hz: .78 }), ...jumpKeys()].filter(k => k[0] <= TLAND + .01));
  K.motion = T > TJ ? false : undefined;
  K.display(T < 68.65 ? '00:03' : '00:02', 1); K.bandOn = true;
  // the guards block the lane, then spin like revolving doors as he shoulders between them
  [[G[0], KX + .62, 1], [G[1], KX - .62, -1]].forEach(([a, x, sd], i) => {
    const sp = eo((T - TPASS + .04) / .45), yaw = -Math.PI / 2 + sd * 2.6 * sp;
    stage(a, x, GPASS, yaw);
    const block = tkAt(0, { hz: .86, lean: .2, LF: [.1, .2], RF: [-.15, -.2], LH: [.35, .45, 1.15], RH: [.35, -.45, 1.15], cL: .3, cR: .3 });
    const flung = tkAt(0, { hz: .82, lean: -.1, roll: sd * .2, LF: [.2, .25], RF: [-.25, -.2], LH: [-.1, .6, 1.25], RH: [-.1, -.6, 1.25], cL: .1, cR: .1 });
    use(a, x, GPASS, yaw, [[0, block], [TPASS - .05, block], [TPASS + .3, flung, 'out'], [70.2, flung]]);
  });
  // Kael leans out of the hatch, arm out, shouting
  const kin = HG.inside.clone(); stage(KA, kin.x, kin.y + .1, -Math.PI / 2); KA.root.position.z = 1.05;
  use(KA, kin.x, kin.y + .1, -Math.PI / 2, [[0, tkAt(0, { hz: .62, lean: .55, LF: [.25, .17], RF: [-.3, -.17], LH: [.1, .4, 1.1], cL: 1, wR: wHand(KA, V3(KX, -2.05, 1.7)), cR: .2 })]]);
  KA.root.position.z = 1.05; KA.noCollide = true; KA.face = 'rage, frown, shout'; KA.live = { open: .5 + .4 * Math.sin(T * 11) };
  // track: camera at -X looking +X keeps pace (the run reads screen left), tilts up to the hatch on the jump
  // diagonal from the -X/-Y quarter: the run reads screen left, and the line of sight to the hatch clears the -Y nacelle (x <= -.2)
  const jk = ss((T - TJ + .2) / .7), cy = Math.max(-9.6, lerp(ky - 4.0, -7.6, jk));
  lookF(V3(lerp(KX - 4.2, KX - 3.2, jk), cy, lerp(1.2, 1.0, jk)), V3(KX, lerp(ky + 1.2, -2.1, jk), lerp(1.15, 1.65, jk)), 30);
  return { set: 'hangar', speed: T > RUN0 && T < TJ ? .35 : 0,
    collision: { allowCollisionPairs: [['K.*', 'G1.*'], ['K.*', 'G2.*']] },
    after: () => { tagAt(T < 68.65 ? '00:03' : '00:02', K.W.wrL.clone().add(V3(0, 0, .12)), 30, 1, 0, -.04, 'rgba(255,110,90,'); } };
};
// ---------------------------------------------------------------- s035 (70.15-72.67) the catch: Kael's fingers close over the bracelet; 00:00; he pulls him up into the hatch
const T35 = 70.15;
SH.c09_s035 = (T, u) => {
  HG.light(T, { alarm: 1, engine: 1, hatch: 1, gear: 1, shake: .012 }); HG.tarp(1); HG.doors(.35 + .2 * ss(u / 2.5));
  const pull = eio((T - 70.9) / 1.4), Gp = V3(KX, -2.0 + .55 * pull, 1.78 + .5 * pull);   // the grip point: rises into the opening
  const kin = HG.inside.clone(); stage(KA, kin.x, kin.y + .1 + .1 * pull, -Math.PI / 2); KA.root.position.z = 1.05;
  use(KA, kin.x, kin.y + .1 + .1 * pull, -Math.PI / 2, [[0, tkAt(0, { hz: .62 + .1 * pull, lean: .55 - .25 * pull, LF: [.25, .17], RF: [-.3, -.17], LH: [.1, .4, 1.1], cL: 1, wR: wHand(KA, Gp.clone().add(V3(0, .02, .03))), cR: T > T35 + .08 ? 1 : .2, prR: .4 })]]);
  KA.root.position.z = 1.05; KA.noCollide = true; KA.face = T < 70.6 ? 'rage, frown, grim' : 'normal, level, smirk'; KA.live = { open: mouthOpen('kael', T) };
  // Kirito hangs from the wrist: the hips swing under the grip, the feet find the lip as he comes up
  const sw = .08 * Math.sin((T - T35) * 6) * Math.exp(-(T - T35) * 1.5);
  stage(K, KX, Gp.y - .35 + sw, Math.PI / 2);
  use(K, KX, Gp.y - .35 + sw, Math.PI / 2, [[0, P({ ...tkNeutral, air: 1, hz: Gp.z - .86, lean: -.05, LFa: [.15, .12, -.6], RFa: [-.1, -.12, -.78], wL: wHand(K, Gp), cL: .9, RH: [.25, -.3, 1.0 + .3 * pull], cR: .6, idle: 0 })]]);
  K.motion = false; K.display('00:00', 1 + .8 * (Math.floor(T * 6) % 2)); K.bandOn = true; K.chainAway = V3(0, -.3, -1).normalize();
  blueKey.position.set(KX - .2, -2.4, .9); blueKey.intensity = 9;
  lookF(V3(KX + 1.15, -2.1, Gp.z + .4), Gp.clone().add(V3(0, -.05, -.12)), 46);
  return { set: 'hangar', collision: { ignoreBounds: true, allowCollisionPairs: [['K.*', 'KA.*']], grapple: [['KA', 'K']] },
    after: () => { if (T < 70.5) tagAt('00:00', Gp.clone().add(V3(0, -.12, .16)), 44, ss((T - T35) / .08), 0, 0, 'rgba(255,90,70,'); } };
};
// ---------------------------------------------------------------- s036 (72.67-76.43) in the cockpit: the wrist only, the broken chain swinging; "INSIDE: 100 Y · OUTSIDE: 5 Y"
SH.c09_s036 = (T, u) => {
  CP.light(T, { instr: .2, engine: .15, alarm: .15, station: true }); CP.doodle(T, .3);
  const kp = V3(-1.1, -.05, 0);
  use(K, kp.x, kp.y, 0, [[0, tkAt(0, { hz: .9, LH: [.32, .1, 1.22], cL: .3, prL: .8, RH: [.06, -.23, .72], idle: 1 })], [73.6, tkAt(0, { hz: .9, lean: .04, LH: [.34, .12, 1.2], cL: .35, prL: .7, RH: [.06, -.23, .72] }), 'io'], [74.4, tkAt(0, { hz: .9, LH: [.33, .08, 1.27], cL: .25, prL: .9, RH: [.06, -.23, .72] }), 'out'], [75.5, tkAt(0, { hz: .9, lean: .03, LH: [.3, .05, 1.24], cL: .15, prL: 1, RH: [.06, -.23, .72] }), 'io']]);
  K.display(T < 74.48 ? '100 Y' : '5 Y', 1.4); K.bandOn = true; K.chainAway = V3(.2 * Math.sin(T * 2.2), -.4, -1).normalize();
  const push = ss(u / 3.7);
  return { set: 'cockpit', post: () => { const wr = K.W.wrL.clone(); LED.position.copy(wr).add(V3(.06, -.08, .05)); LED.intensity = 3.2 * (.85 + .15 * Math.sin(T * 9));
      lookF(wr.clone().add(V3(.8 - .25 * push, -.62 + .18 * push, .16)), wr.clone().add(V3(0, 0, -.03)), 40 + 10 * push); },
    after: () => { const wr = K.W.wrL; chalkS('INSIDE: 100 Y', .3, .2, 46, ss((T - 72.75) / .2)); chalkS('OUTSIDE: 5 Y', .7, .8, 58, ss((T - 74.48) / .2), 'rgba(255,214,120,'); } };
};
// ---------------------------------------------------------------- s038 (76.43-78.07) Lyra flies, Kael presses the button on Nox's cube; snap zoom to his finger; "40 | 10"
const T38 = 77.32;
SH.c09_s038 = (T, u) => {
  CP.light(T, { instr: 1, alarm: .8, engine: .6, station: true }); CP.doodle(T, 1); CP.throttle(.2);
  const lp = V3(.08, .5, 0), kp = V3(0, -.5, 0), stick = CP.stick.clone(), cube = CUBE.getWorldPosition(V3()).add(V3(0, 0, .05));
  stage(LY, lp.x, lp.y, 0); stage(KA, kp.x, kp.y, 0);
  KA.noCollide = true;   // seated in the fitted weapons seat (the scope housing overlaps the seat volume)
  use(LY, lp.x, lp.y, 0, [[0, sitSeat({ lean: .4, wR: wHand(LY, stick.clone().add(V3(-.07, 0, .07))), cR: 1, LH: [.4, .1, .78], cL: .8 })], [77.0, sitSeat({ lean: .42, twist: .12, wR: wHand(LY, stick.clone().add(V3(-.07, -.03, .07))), cR: 1, LH: [.42, .14, .86], cL: .8 }), 'io'], [77.8, sitSeat({ lean: .38, twist: -.08, wR: wHand(LY, stick.clone().add(V3(-.07, .02, .07))), cR: 1, LH: [.4, .1, .78], cL: .8 }), 'io']]);
  LY.face = 'rage, frown, teeth'; LY.live = { open: mouthOpen('lyra', T) };
  use(KA, kp.x, kp.y, 0, [[0, sitSeat({ lean: .3, LH: [.35, .2, .7], wR: wHand(KA, cube.clone().add(V3(-.04, 0, .1))), cR: .7, ixR: 1 })], [T38 - .1, sitSeat({ lean: .34, LH: [.35, .2, .7], wR: wHand(KA, cube.clone().add(V3(-.02, 0, .06))), cR: .7, ixR: 1 })],
    [T38, sitSeat({ lean: .36, LH: [.35, .2, .7], wR: wHand(KA, cube.clone().add(V3(0, 0, .01))), cR: .7, ixR: 1 }), 'snap'], [78.1, sitSeat({ lean: .34, LH: [.35, .2, .7], wR: wHand(KA, cube.clone().add(V3(0, 0, .015))), cR: .7, ixR: 1 })]]);
  KA.face = 'normal, level, grim';
  CUBE.scale.setScalar(T > T38 ? 1 - .12 * Math.exp(-(T - T38) * 20) : 1); cubeL.intensity = T > T38 ? 4 + 3 * Math.exp(-(T - T38) * 6) : 1.2;
  CP.hud({ on: true, n: T > T38 ? 40 : 10, label: 'G', brackets: [[.42, .45, .18, T > T38], [.62, .38, .1, T > T38 + .2]] });
  const zoom = T > T38 - .06 ? eo((T - T38 + .06) / .1) : 0;
  const c0 = [V3(-1.45, .15, 1.62), V3(.55, -.05, 1.05)], c1 = [cube.clone().add(V3(0, -.5, .3)), cube.clone()];
  lookF(lv(c0[0], c1[0], zoom), lv(c0[1], c1[1], zoom), lerp(31, 48, zoom));
  return { set: 'cockpit', collision: { allowCollisionPairs: [['KA.handR', '*.*'], ['LY.handR', '*.*']] },
    after: () => { if (T > T38) { const k = ss((T - T38) / .08); chalkS('40', .4, .22, 96, k, 'rgba(255,110,90,'); chalkS('|', .5, .22, 96, k); chalkS('10', .6, .22, 96, k, 'rgba(150,230,255,'); } } };
};
// ---------------------------------------------------------------- space: the station, Nox's ship running out of the hangar mouth, the patrol fleet behind
const MOUTH = V3(12.13, -2.58, 0), RAD = V3(Math.cos(-.21), Math.sin(-.21), 0);
const shipAt = (s, p, dir, sc, roll = 0) => { s.root.visible = true; s.root.position.copy(p); s.root.rotation.set(roll, 0, Math.atan2(dir.y, dir.x)); s.root.scale.setScalar(sc); };
const nsPos = T => MOUTH.clone().addScaledVector(RAD, 2 + (T - 78.07) * 6.5).add(V3(0, 0, .6 + (T - 78.07) * .9));
// ---------------------------------------------------------------- s039 (78.07-80.11) "Nox built this ship for twenty G": the gravity ring sweeps out; "20 G | 2 G"
SH.c09_s039 = (T, u) => {
  TS.update(T, {}); spaceFill.intensity = 1.1; spaceFill.position.set(30, -80, 30); spaceFill.target.position.set(15, -5, 0);
  const np = nsPos(T); shipAt(NS, np, RAD, .32, .1 * Math.sin(T * 2)); NS.update(T, { engine: 1, gear: 0, hatch: 0 });
  shipAt(PA, MOUTH.clone().addScaledVector(RAD, 1 + (T - 78.07) * 3.8).add(V3(-1.2, 1.0, 1.6)), RAD, .26, -.15); PA.update(T, { engine: 1, freeze: ss((T - 79.0) / .8) * .7 });
  shipAt(PB, MOUTH.clone().addScaledVector(RAD, (T - 78.07) * 3.6).add(V3(.6, -1.2, -1.1)), RAD, .26, .1); PB.update(T, { engine: 1, freeze: ss((T - 79.2) / .8) * .7 });
  // the bent-light ring leaves the sphere and sweeps out past the ships
  const rr = 10 + 26 * eo(u / 1.9), rr2 = 10 + 26 * eo((u - .35) / 1.9);
  RING.visible = true; RING.scale.setScalar(rr); RING.material.opacity = .9 * (1 - ss((rr - 26) / 10)); RING2.visible = u > .35; RING2.scale.setScalar(rr2); RING2.material.opacity = .5 * (1 - ss((rr2 - 26) / 10));
  lookF(V3(30, -46, 8), V3(16, -6, 1), 36);
  return { set: 'space', after: () => { const k = ss((u - .5) / .25);
    tagAt('20 G', np.clone().add(V3(0, 0, 2.2)), 54, k, .03, -.07, 'rgba(255,214,120,'); tagAt('2 G', PA.root.position.clone().add(V3(0, 0, 2.0)), 44, ss((u - .8) / .25), -.03, .07, 'rgba(150,230,255,'); } };
};
// ---------------------------------------------------------------- s040 (80.11-83.14) "The patrol fleet wasn't built for anything heavier than two": the pilot pressed against the glass; "MAX 2 G"
const PAP = V3(26, -18, 3), PAYAW = .9;
SH.c09_s040 = (T, u) => {
  TS.update(T, {}); spaceFill.intensity = .9; spaceFill.position.set(PAP.x - 20, PAP.y - 30, PAP.z + 15); spaceFill.target.position.copy(PAP);
  const dir = V3(Math.cos(PAYAW), Math.sin(PAYAW), 0), sh = V3(.006 * Math.sin(T * 47), .006 * Math.cos(T * 53), .005 * Math.sin(T * 61));
  shipAt(PA, PAP.clone().add(sh), dir, 1, .12); PA.update(T, { engine: 1, freeze: .8 + .2 * ss(u / 2), fold: .08 * ss((u - 1.4) / 1.4) });
  PA.root.updateMatrixWorld(true);
  const seat = PA.pilot(), right = V3(Math.sin(PAYAW), -Math.cos(PAYAW), 0);   // the station side (ship-local -Y)
  const gp = G[2]; use(gp, seat.x, seat.y, PAYAW, [[0, sitSeat({ hz: .56, lean: .25, roll: .55, LH: [.35, .25, .7], RH: [.2, -.42, 1.15], cR: .1 })], [82.4, sitSeat({ hz: .55, lean: .28, roll: .62, LH: [.35, .25, .7], RH: [.2, -.44, 1.2], cR: .1 })]]);
  gp.root.position.z = seat.z - .5 * gp.scale; gp.noCollide = true; gp.motion = false;
  const gl0 = PA.glass(), push = ss(u / 2.9);
  const camP = gl0.clone().addScaledVector(right, 1.7 - .7 * push).addScaledVector(dir, 2.4 - 1.0 * push).add(V3(0, 0, .45 - .15 * push));
  redIn.position.copy(gl0).addScaledVector(dir, .35).add(V3(0, 0, -.15)); redIn.intensity = 14;
  lookF(camP, gl0.clone().addScaledVector(right, .15).add(V3(0, 0, .05)), 36 + 14 * push);
  return { set: 'space', collision: { ignoreBounds: true }, 
    after: () => { const k = ss((u - .6) / .2); chalkS('MAX 2 G', .5, .86, 64, k, 'rgba(255,110,90,'); } };
};
// ---------------------------------------------------------------- s041 (83.14-84.94) "Hold on to something!": Lyra slams the throttle, Kirito grabs the pipe
const T41 = 83.62;
SH.c09_s041 = (T, u) => {
  const th = T < T41 ? .2 : T < T41 + .066 ? .2 + .8 * ((T - T41) / .066) : 1;   // a 2-frame slam
  CP.throttle(th); CP.light(T, { instr: 1, alarm: .5, engine: T > T41 ? 1 : .5, warp: .12 * ss((T - 84.3) / .6), station: true }); CP.doodle(T, T > T41 ? 1.6 * Math.exp(-(T - T41) * 1.5) + .3 : .3);
  CP.hud({ on: true, n: 40, label: 'G', brackets: [] });
  const grip = CP.throttleGrip(); stage(LY, 0, .5, 0); stage(K, -.8, -.05, 0); KA.noCollide = true;
  use(LY, 0, .5, 0, [[0, sitSeat({ lean: .15, LH: [.4, .1, .78], cL: .8, wR: wHand(LY, grip), cR: 1 })]]);
  LY.face = 'rage, frown, shout'; LY.live = { open: mouthOpen('lyra', T) };
  use(KA, 0, -.5, 0, [[0, sitSeat({ lean: .1, LH: [.35, .2, .7], RH: [.38, -.12, .72], cR: .9 })], [T41 + .1, sitSeat({ lean: -.12, LH: [.35, .2, .7], RH: [.38, -.12, .72], cR: .9 }), 'out']]);
  KA.face = 'normal, level, grim';
  const kp = V3(-.8, -.05, 0);
  use(K, kp.x, kp.y, 0, [[0, tkAt(0, { hz: .92, lean: .15, wL: wHand(K, CP.grabL.clone().add(V3(0, -.02, -.04))), cL: 1, RH: [.1, -.25, .9], cR: .5 })], [T41 - .05, tkAt(0, { hz: .88, lean: .05, wL: wHand(K, CP.grabL.clone().add(V3(0, -.02, -.04))), cL: 1, wR: wHand(K, CP.grabR.clone().add(V3(0, .02, -.04))), cR: 1 }), 'snap'],
    [T41 + .15, tkAt(-.06, { hz: .86, lean: -.22, LF: [.1, .14], RF: [-.1, -.14], wL: wHand(K, CP.grabL.clone().add(V3(0, -.02, -.04))), cL: 1, wR: wHand(K, CP.grabR.clone().add(V3(0, .02, -.04))), cR: 1 }), 'out']]);
  const sk = T > T41 ? .02 * Math.exp(-(T - T41) * 3) : 0;
  lookF(V3(1.3 + sk * Math.sin(T * 60), .42, 1.38 + sk * Math.cos(T * 55)), V3(-.25, .22, .98), 30);
  return { set: 'cockpit', speed: T > T41 ? .4 : 0, collision: { allowCollisionPairs: [['LY.handR', '*.*'], ['K.handL', '*.*'], ['K.handR', '*.*']] } };
};
// ---------------------------------------------------------------- s042 (84.94-87.86) warp: Nox's ship stretches into a white line and is gone; the patrol ships crumple behind
SH.c09_s042 = (T, u) => {
  TS.update(T, {}); spaceFill.intensity = 1.0; spaceFill.position.set(30, -80, 30); spaceFill.target.position.set(20, -8, 0);
  const tW = 85.75, base = V3(24, -11, 2.4);
  const go = T < tW ? 0 : (T - tW) ** 2 * 260;
  const np = base.clone().addScaledVector(RAD, (T - 84.94) * 4 + go);
  NS.update(T, { engine: 1, gear: 0 }); shipAt(NS, np, RAD, .38); if (T > tW - .15) NS.root.scale.set(.38 * (1 + 6 * ss((T - tW + .15) / .2)), .38 * (1 - .5 * ss((T - tW) / .15)), .38 * (1 - .5 * ss((T - tW) / .15)));
  NS.root.visible = T < tW + .2;
  const fold = ss((T - 86.0) / 1.6);
  shipAt(PA, V3(29, -4.5, 3.4), RAD, .3, -.2 - .3 * fold); PA.update(T, { engine: 1 - fold, freeze: .7 * (1 - fold), fold });
  shipAt(PB, V3(27, -8, .8), RAD, .3, .25 + .4 * fold); PB.update(T, { engine: 1 - fold, freeze: .7 * (1 - fold), fold: fold * .9 });
  lookF(V3(40, 5, 6), V3(20, -8, 2), 36);
  return { set: 'space', after: () => {
    if (T > tW - .05 && T < tW + .5) { const [x0, y0] = S2(base.clone().addScaledVector(RAD, (tW - 84.94) * 4)), k = 1 - ss((T - tW) / .5), [x1, y1] = S2(base.clone().addScaledVector(RAD, 400));
      g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = `rgba(255,255,255,${.95 * k})`; g.lineCap = 'round'; g.lineWidth = 9 * PX * k; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
      g.lineWidth = 26 * PX * k; g.strokeStyle = `rgba(150,200,255,${.35 * k})`; g.stroke(); g.restore(); }
    if (T > tW && T < tW + .1) { g.save(); g.fillStyle = `rgba(255,255,255,${.75 * (1 - (T - tW) / .1)})`; g.fillRect(0, 0, w, h); g.restore(); } } };
};
// ---------------------------------------------------------------- s043 (87.86-92.4) the empty corridor: dust settling in red beams, the open cells, the empty suit
SH.c09_s043 = (T, u) => {
  CB.alarm(T, 2 - 6 * ss(u / 4.5), { dead: () => false, gain: .55 }); wallBroken(true); wreckOpen(T);
  const R = rng(911), pts = [];
  for (let i = 0; i < 420; i++) { const x = -7 + R() * 15, y = -2.8 + R() * 5.6, ph = R(), z = 4.1 - ((T * (.12 + .1 * R()) + ph * 4.1) % 4.1); pts.push(V3(x + .15 * Math.sin(T * .6 + i), y + .1 * Math.cos(T * .5 + i * 1.7), z)); }
  setCloud(MOTES, pts);
  const tr = ss(u / 4.5);
  lookF(V3(lerp(6.5, -1.5, tr), -2.2, lerp(1.25, 1.7, tr)), V3(lerp(1.5, -6.5, tr), .6, lerp(1.1, 1.3, tr)), 30);
  return { set: 'corridor' };
};
// ---------------------------------------------------------------- s044 (92.4-96.62) warden control: the pilot drags himself up to the console; "PRISONER COUNT: 13,212 / 14,000. STATUS: UNKNOWN."
let RED_I = 0; { let b = 1e9; for (let i = 0; i < 12; i++) { const p = WC.screenPos(i), s2 = Math.abs(p.x - .6) + p.z; if (s2 < b) { b = s2; RED_I = i; } } }
const redScreen = (T) => { const i = RED_I, c = WC.cvs ? WC.cvs[i].getContext('2d') : null; if (!c) return; const W2 = 256, H2 = 110, on = Math.floor(T * 2.2) % 2 === 0;
  c.fillStyle = on ? '#3a0606' : '#160202'; c.fillRect(0, 0, W2, H2); c.fillStyle = on ? '#ff5a46' : '#a0281e'; c.font = '700 17px "DejaVu Sans Mono", monospace'; c.textAlign = 'center';
  c.fillText('PRISONER COUNT:', W2 / 2, 30); c.font = '900 25px "DejaVu Sans Mono", monospace'; c.fillText('13,212 / 14,000', W2 / 2, 62); c.font = '700 17px "DejaVu Sans Mono", monospace'; c.fillText('STATUS: UNKNOWN', W2 / 2, 92);
  WC.screens[i].material.map.needsUpdate = true; };
SH.c09_s044 = (T, u) => {
  WC.light(T, { dead: 11, green: 5.5, fill: .35 }); WC.feed(T, { dead: 12 }); redScreen(T);
  const sp = WC.screenPos(RED_I), edgeY = 2.97;   // the console slab: front face y 2.975, top z 1.075
  // crawl (lie flat, elbows) to the console, hands up on its edge, pull up to a crouch, then stand and look up at the red screen
  const x0 = sp.x + .05, tC = 93.9, tU = 95.0;
  const crawl = k => P({ ...tkNeutral, ...WP_POSES.lieFlat, hx: .15 + .65 * k, LH: [.35 + .2 * Math.sin(k * 9), .3, .5], RH: [.35 - .2 * Math.sin(k * 9), -.3, .5] });
  const keys = []; for (let i = 0; i <= 6; i++) keys.push([92.4 + i * (tC - 92.4) / 6, crawl(i / 6), 'out']);
  const py = 2.06; stage(PL, x0, py, Math.PI / 2);
  const hands = (dz = 0) => ({ wL: wHand(PL, V3(x0 - .17, edgeY - .02, 1.1 + dz)), wR: wHand(PL, V3(x0 + .17, edgeY - .02, 1.1 + dz)), cL: 1, cR: 1 });
  keys.push([tC + .35, P({ ...tkNeutral, ...WP_POSES.cower, hx: .9, hz: .9, lean: .12, LF: [.86, .14], RF: [.74, -.14], ...hands() }), 'out']);
  keys.push([tU, P({ ...tkNeutral, ...WP_POSES.cower, hx: .95, hz: .86, lean: .2, LF: [.94, .14], RF: [.82, -.14], ...hands() }), 'out']);
  keys.push([tU + .6, P({ ...tkNeutral, ...WP_POSES.stand, hx: 1.0, lean: .25, LF: [1.06, .12], RF: [.94, -.12], ...hands(.01) }), 'out']);
  use(PL, x0, py, Math.PI / 2, keys);
  PL.smear = 0; PL.motion = false;   // a weak, slow crawl: no speed smears
  PL.face = T < tU + .4 ? 'normal, sad, o' : 'wide, raised, o'; PL.live = { tremble: .5, gaze: T > tU + .3 ? [0, .8] : [0, .2] };
  const push = ss(u / 4.1);
  lookF(V3(x0 - 2.0 + .5 * push, .55 + .5 * push, 1.2), V3(x0 - .05, 3.1, lerp(sp.z - .55, sp.z - .35, push)), 30 + 4 * push);   // the red screen stays whole in frame, the pilot rises into it
  return { set: 'control', collision: { allowCollisionPairs: [['WP.handL', '*.*'], ['WP.handR', '*.*']] },
  };
};
