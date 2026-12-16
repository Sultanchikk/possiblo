// tartarus c08 block D (included by scenes/tartarus_c08.js): the drone, the signal, Elena, the split chat s024-s034.
// Marks: the workbench (sets/junk_corner.js) at (-2.0, 3.75), top ~.95, Lyra works at it from (-2.0, 3.15) facing +Y; the planning table as block B.
// Elena's flat (sets/tartarus/c10sets.js elenaSet): room x -3..3, y 0..4.5; the photo wall on +Y (y 4.45); the desk on the +X wall at y 2.2 (top .76),
// laptop at (2.45, 2.2, .79) facing -X, notepad (2.35, 2.7, .79), mug on the desk (2.4, 1.7); the lamp swings at (.2, 2.2, 2.7). Elena types standing at (1.95, 2.2).
// The space shot (s025) uses sets/tartarus_space.js (station at the origin, the red star behind-right of a -Y camera) with cel patrol ships.
//#include sets/tartarus_space.js
const TSP = tartarusSpace(); SETS.space = TSP.root || TSP.group || (() => { const g2 = new THREE.Group(); return g2; })();
const PSH = [0, 1, 2].map(i => { const P = patrolShip417({ scale: 1, ink: .014, seed: 11 + i, unit: 'P-' + (21 + i) }); P.root.visible = false; return P; });
const BENCH_TOP = .95, BENCH = V3(-2.0, 3.75, 0), DRONE_B = V3(-1.85, 3.72, BENCH_TOP + .2);
// Elena's laptop screen and the lights, for the red turn at the very end (s034)
const LAP = (() => { let m = null; EA.root.traverse(o => { if (o.isMesh && o.geometry && o.geometry.parameters && Math.abs(o.geometry.parameters.width - .48) < .001 && Math.abs(o.geometry.parameters.height - .3) < .001) m = o; }); return m; })();
const LAP_COL = LAP ? LAP.material.color.clone() : null;
const EL_DESK = V3(1.95, 2.2, 0), KEYS_PT = V3(2.42, 2.2, .8), NOTE = V3(2.35, 2.7, .8);
const PIN = new THREE.Mesh(new THREE.PlaneGeometry(.16, .2), new THREE.MeshLambertMaterial({ map: texCanvas(128, 160, (c, w2, h2) => { c.fillStyle = '#f2efe6'; c.fillRect(0, 0, w2, h2); c.fillStyle = '#3a3a3a'; c.fillRect(10, 10, w2 - 20, h2 - 52); c.fillStyle = '#1a1a1a'; c.beginPath(); c.arc(w2 / 2, 50, 22, 0, 7); c.fill(); c.fillRect(w2 / 2 - 30, 74, 60, 40); c.fillStyle = '#c81e1e'; c.font = '700 18px sans-serif'; c.fillText('MISSING', 22, h2 - 18); }), side: THREE.DoubleSide }));
PIN.visible = false; scene.add(PIN);
RESETS.push(() => { PIN.visible = false; for (const P of PSH) P.root.visible = false; if (LAP) LAP.material.color.copy(LAP_COL); EA.spot && EA.spot.color.set(0xffd8a0); EA.blue && EA.blue.color.set(0x7a9aff); EL.mugIn = null; EA.mug.visible = true; });
const elStand = (e = {}) => stand({ hz: .91, ...e });
const elType = (k = 0, e = {}) => elStand({ lean: .14, hp: .18, wL: wtgt(EL, KEYS_PT.clone().add(V3(-.04, .1, .01 + .012 * Math.max(0, Math.sin(k * 23))))), wR: wtgt(EL, KEYS_PT.clone().add(V3(-.04, -.1, .01 + .012 * Math.max(0, Math.sin(k * 19 + 1))))), cL: .55, cR: .55, ...e });
const elLight = (T, o = {}) => { EA.light(T, { swing: o.swing ?? .18 }); scene.background = hex('#0a0e18'); };
// the drone on the planning table (s028-s033), screen toward Kirito's crate
const DRONE_T = V3(-.05, 1.85, TOP + .2);
const droneOnTable = (T, o = {}) => ({ visible: true, pos: DRONE_T, aim: o.aim || V3(-.45, 1.2, 1.3), mood: o.mood || 'calm', hover: .15, beep: o.beep || 0, ...o });
const crewAround = (T, o = {}) => {   // Kirito, Lyra, Kael huddled round the drone on the table
  seatAt(K, 'kirito', yawTo(SEAT.kirito, DRONE_T), o.K || [[0, kSit({ lean: .32, hp: .3, RH: [.38, -.12, .66], LH: [.34, .16, .6] })]]); K.face = o.kFace || KF.sample(T);
  seatAt(LY, 'lyra', yawTo(SEAT.lyra, DRONE_T), o.LY || lifeKeys(t => lyraSit({ lean: .34 + .03 * t, hp: .25, RH: [.32, -.15, .65], LH: [.3, .2, .6] }), 5)); LY.face = o.lyFace || 'normal, raised, dash'; lyLive(T);
  seatAt(KA, 'kael', yawTo(SEAT.kael, DRONE_T), o.KA || lifeKeys(t => kaelSit({ lean: .38 + .03 * t, hp: .3, LH: [.28, .14, .62], RH: [.28, -.14, .62], cL: .8, cR: .8 }), 3)); KA.face = o.kaFace || 'normal, level, grim'; kaLive(T); };
// ---------------------------------------------------------------- s024 (66.72-68.22) Lyra rewires Nox's old drone; it squeaks, shoots its tiny laser at her foot; she dodges without looking
SH.c08_s024 = (T, u) => {
  JC.light(T, { holo: 0, lamp: 1 });
  const tZap = .72, lp = V3(-2.0, 3.12, 0), foot = V3(-1.92, 3.02, .04);
  const work = q => standP({ hz: .88, lean: .28, hp: .35, wR: wtgt(LY, DRONE_B.clone().add(V3(.06, -.1, -.03 + .02 * Math.sin(q * 30)))), wL: wtgt(LY, DRONE_B.clone().add(V3(-.1, -.12, -.06))), cL: .7, cR: .85 });
  const hop = standP({ hz: .9, lean: .28, hp: .35, RF: [.18, -.1], RFz: .2, wR: wtgt(LY, DRONE_B.clone().add(V3(.06, -.1, -.03))), wL: wtgt(LY, DRONE_B.clone().add(V3(-.1, -.12, -.06))), cL: .7, cR: .85 });
  use(LY, lp.x, lp.y, Math.PI / 2, [[0, work(0)], [tZap - .08, work(1)], [tZap + .02, hop, 'snap'], [tZap + .3, work(2), 'io']]); LY.face = 'normal, level, smirk'; lyLive(T);
  lookF(V3(-.75, 2.25, 1.25), V3(-1.95, 3.55, .95), 32);
  const laser = u > tZap - .04 && u < tZap + .06 ? foot.clone().add(V3(.15, -.05, 0)) : null;
  return { set: 'junk', collision: {}, drone: { visible: true, pos: DRONE_B, aim: u < tZap ? V3(-2.0, 3.12, 1.55) : foot, mood: u > .3 ? 'grumpy' : 'calm', hover: .2, laser, beep: decay(u - .35, 1, 6), spin: .3 * Math.sin(u * 20) * ss((u - .3) / .2) * (1 - ss((u - 1.0) / .2)) },
    after: () => { const c = proj(DRONE_B.clone().add(V3(.06, -.1, -.03))); if (Math.floor(u * 12) % 2 === 0 && u < 1.2) { hitSpark(c[0], c[1], (u * 6) % .2, .45, Math.floor(u * 12)); speedLines(.35, c[0], c[1], Math.floor(u * 12), '255,220,150'); }
      if (laser) { const f = proj(laser); hitSpark(f[0], f[1], u - tZap + .04, .6, 41); }
      const out = ss((u - 1.25) / .25); whipVert(out, -1); } };
};
// ---------------------------------------------------------------- s025 (68.22-70.49) deep space: a tiny signal leaves the station's edge, slips between patrol ships toward a blue dot; crash zoom on Earth
const EARTHDOT = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshBasicMaterial({ map: texCanvas(256, 128, (c, w2, h2) => { c.fillStyle = '#2a5aa8'; c.fillRect(0, 0, w2, h2); c.fillStyle = '#4f8a4a'; const r = rng(5); for (let i = 0; i < 9; i++) { c.beginPath(); c.ellipse(r() * w2, r() * h2, 10 + r() * 30, 6 + r() * 18, 0, 0, 7); c.fill(); } c.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 14; i++) c.fillRect(r() * w2, r() * h2, 20 + r() * 40, 3); }), toneMapped: false }));
EARTHDOT.visible = false; scene.add(EARTHDOT); EARTHDOT.layers.enable(2);
SH.c08_s025 = (T, u) => {
  TSP.update && TSP.update(T, {});
  const E = V3(-300, -480, 40), cam0 = V3(24, 10, 6), dir = E.clone().sub(cam0).normalize(), side = V3(-dir.y, dir.x, 0);
  const S0 = V3(11.5, -5.5, 1.2);   // the signal leaves the band at the station's right limb
  EARTHDOT.visible = true; EARTHDOT.position.copy(E); EARTHDOT.scale.setScalar(4.5);
  PSH.forEach((P, i) => { P.root.visible = true; const p = cam0.clone().add(dir.clone().multiplyScalar(26 + i * 16)).add(side.clone().multiplyScalar([-7, 6, -3][i])).add(V3(0, 0, [2.5, -1.5, 4][i])); P.root.position.copy(p); P.root.rotation.set(0, 0, Math.atan2(side.y, side.x) + [0, Math.PI, .3][i]); P.root.scale.setScalar(1); P.update(T, { engine: .7 }); });
  const q = eio(clamp(u / 1.5, 0, 1)), zoom = ei((u - 1.55) / .7);
  lookF(cam0.clone().lerp(E.clone().sub(dir.clone().multiplyScalar(30)), zoom * .985), cam0.clone().add(dir.clone().multiplyScalar(40)).lerp(E, .3 + .7 * Math.max(zoom, q * .3)), 31 + 30 * zoom);
  return { set: 'space', collision: { off: true },
    after: () => { const a = proj(S0), b = proj(E), hx = a[0] + (b[0] - a[0]) * q, hy = a[1] + (b[1] - a[1]) * q;
      g.save(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 2.5 * PX; g.setLineDash([12 * PX, 10 * PX]); g.lineDashOffset = -T * 60; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(hx, hy); g.stroke(); g.restore();
      g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(hx, hy, 0, hx, hy, 26 * PX); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(120,220,255,0)'); g.fillStyle = gr; g.fillRect(hx - 30 * PX, hy - 30 * PX, 60 * PX, 60 * PX); g.restore();
      speedLines(zoom, b[0], b[1], 25, '200,230,255');
      const city = ss((u - 1.95) / .32); if (city > 0) { g.save(); g.globalAlpha = city; g.fillStyle = '#0a1020'; g.fillRect(0, 0, w, h); const r = rng(8); for (let i = 0; i < 900; i++) { const x = r() * w, y = h * (.35 + .65 * r() ** .7); g.fillStyle = `rgba(255,${200 + r() * 50},${120 + r() * 80},${.5 + .5 * r()})`; g.fillRect(x, y, 2 * PX, 2 * PX); } g.restore(); } } };
};
// ---------------------------------------------------------------- s026 (70.49-71.99) over the workbench: Lyra flicks through faces at speed and stops dead on one; her palm slams the bench
SH.c08_s026 = (T, u) => {
  JC.light(T, { holo: .8, lamp: .8 });
  const tStop = Math.min(1.0, wt('finds', 70.49) - 70.49 + .35), lp = V3(-2.15, 3.15, 0), C0 = V3(-1.7, 3.5, 1.5);
  const swipeR = q => standP({ hz: .9, lean: .2, hp: .1, wR: wtgt(LY, C0.clone().add(V3(.2 - .4 * ((q * 4) % 1), -.15, -.05))), cR: .35, LH: [.1, .25, .8] });
  const slam = standP({ hz: .88, lean: .3, hp: .2, wR: wtgt(LY, V3(-1.75, 3.6, BENCH_TOP + .02)), cR: 0, wfR: .8, LH: [.1, .25, .8] });
  use(LY, lp.x, lp.y, Math.PI / 2, [[0, swipeR(0)], [.25, swipeR(.25), 'io'], [.5, swipeR(.5), 'io'], [.75, swipeR(.75), 'io'], [tStop - .06, swipeR(.9), 'io'], [tStop, slam, 'snap'], [tStop + .4, slam, 'io']]); LY.face = u > tStop ? 'normal, frown, dash' : 'normal, level, dash'; lyLive(T);
  // the cards stream right to left past the focus, stopping on the last (Elena)
  const N = PCARDS.length, prog = u < tStop ? (N - 1) * ei(u / tStop) : N - 1;
  PCARDS.forEach((m, i) => { const d = i - prog; m.visible = d > -2.5 && d < 3.5; m.position.copy(C0).add(V3(d * .17, .02 * Math.abs(d), -.03 * Math.abs(d))); m.rotation.set(Math.PI / 2, 0, -.25 * d); m.scale.setScalar(i === N - 1 && u > tStop ? 1 + .15 * decay(u - tStop, 1, 6) : .95); });
  lookF(V3(-.85, 2.45, 1.55), C0.clone().add(V3(-.2, .05, -.1)), 33 + 6 * ss((u - tStop) / .3));
  return { set: 'junk', collision: {},
    after: () => { holoGlow(.4); const q = u - tStop; if (q > 0 && q < .14) { const c = proj(V3(-1.75, 3.6, BENCH_TOP)); hitSpark(c[0], c[1], q, .8, 26); } if (u < tStop) { const c = proj(C0); speedLines(.4, c[0], c[1], Math.floor(u * 20), '200,250,255'); }
      const out = ss((u - 1.3) / .2); flashW(out * .6, '220,250,255'); } };
};
// ---------------------------------------------------------------- s027 (71.99-79.49) Elena's flat at night, slow push: she pins one more photo to the wall of the missing; the pin cracks the plaster
SH.c08_s027 = (T, u) => {
  elLight(T, { swing: .22 });
  const tName = wt('elena', 71.99) - 71.99, tPeople = wt('disappearing', 71.99) - 71.99, tPin = Math.min(6.4, wt('publish', 71.99) - 71.99 + .1);
  const ep = V3(.7, 3.7, 0), pinP = V3(.62, 4.41, 1.58);
  const look = elStand({ LH: [.2, .2, .95], RH: [.05, -.23, .71], hp: -.1 });
  const lift = elStand({ LH: [.2, .2, .95], wR: wtgt(EL, pinP.clone().add(V3(0, -.12, 0))), cR: .6, hp: -.12 });
  const jab = elStand({ LH: [.2, .2, .95], wR: wtgt(EL, pinP.clone().add(V3(0, -.03, 0))), cR: .2, wfR: .6, lean: .08, hp: -.12 });
  use(EL, ep.x, ep.y, Math.PI / 2, [[0, look], [tPin - .8, look, 'io'], [tPin - .25, lift, 'io'], [tPin, jab, 'snap'], [tPin + .5, lift, 'io'], [tPin + 1.0, look, 'io']]); EL.mugIn = 'L';
  const push = ss(u / 7.5);
  lookF(V3(-.9 + .5 * push, 1.1 + .9 * push, 1.62), V3(.55, 4.2, 1.45), 31 + 6 * push);
  return { set: 'ea', collision: { allowCollisionPairs: [['EL.handR', 'wall']] },
    post: () => { PIN.visible = u > tPin - .3; if (PIN.visible) { if (u < tPin) PIN.position.copy(EL.W.wrR.clone().multiplyScalar(EL.s || 1)).add(V3(0, .05, .05)); else PIN.position.copy(pinP).add(V3(0, .025, 0)); PIN.rotation.set(Math.PI / 2, 0, -.06); PIN.up.set(0, 0, 1); } },
    after: () => {
      // the name card in her handwriting, the MISSING scribbles, the plaster crack under the pin
      const nc = ss((u - tName + .1) / .4); if (nc > 0) { const c = proj(V3(-.9, 4.4, 2.05)); g.save(); g.globalAlpha = nc; g.translate(c[0], c[1]); g.rotate(-.05); g.fillStyle = '#f4f0e4'; g.fillRect(-150 * PX, -34 * PX, 300 * PX, 68 * PX); g.fillStyle = '#1a1a1a'; g.font = `700 ${26 * PX}px "DejaVu Sans", sans-serif`; g.textAlign = 'center'; g.fillText('ELENA RUIZ – STORY #??', 0, 9 * PX); g.restore(); }
      const ms = ss((u - tPeople + .2) / .8); if (ms > 0) { const r = rng(12); g.save(); g.fillStyle = 'rgba(200,30,30,.85)'; g.font = `italic 700 ${22 * PX}px "DejaVu Sans", sans-serif`; for (let i = 0; i < 14 * ms; i++) { const c = proj(V3(-1.3 + r() * 3.3, 4.42, .8 + r() * 1.4)); g.save(); g.translate(c[0], c[1]); g.rotate((r() - .5) * .5); g.fillText('MISSING', 0, 0); g.restore(); } g.restore(); }
      const q = u - tPin; if (q > 0) { const c = proj(pinP); g.save(); g.strokeStyle = 'rgba(20,16,12,.85)'; g.lineWidth = 2 * PX; const r = rng(4); for (let i = 0; i < 7; i++) { const a = r() * 7, L = (20 + 30 * r()) * PX * Math.min(1, q * 8); g.beginPath(); g.moveTo(c[0], c[1]); g.lineTo(c[0] + Math.cos(a) * L, c[1] + Math.sin(a) * L); g.stroke(); } g.restore(); if (q < .14) hitSpark(c[0], c[1], q, .5, 27); }
      const sp = ss((u - 7.2) / .3); if (sp > 0) { g.save(); g.fillStyle = '#0E1015'; g.fillRect(w / 2 - 3 * PX, h * (1 - sp) / 2, 6 * PX, h * sp); g.restore(); } } };
};
// ---------------------------------------------------------------- s028 (79.49-82.85) split: Elena types fast at her laptop (left); Kirito, Lyra and Kael huddled round the drone (right); the two clocks
const s028L = (T, u) => { elLight(T); use(EL, EL_DESK.x, EL_DESK.y, 0, [[0, elType(T)], [3.4, elType(T + 1)]]); EL.mugIn = null;
  lookF(V3(2.75, 1.3, 1.5), V3(2.0, 2.3, 1.3), 31); return { set: 'ea', collision: {} }; };
const s028R = (T, u) => { JC.light(T, { holo: 0, lamp: .9 }); crewAround(T); lookF(V3(-.05, 3.3, 1.6), V3(-.2, 1.45, .95), 31); return { set: 'junk', collision: {}, drone: droneOnTable(T, { beep: decay(u - .2, 1, 4) }) }; };
SH.c08_s028 = (T, u) => s028L(T, u);
SH.c08_s028.split = [s028L, s028R];
SH.c08_s028.after = (T, u) => { const k = ss(u / .3); cornerClock(w * .07, h * .84, 42 * PX, 1000 + u / 3.36, 'EARTH', 0, k); cornerClock(w * .93, h * .84, 42 * PX, 1000 + 60 * u / 3.36, 'HERE', ss((u - .4) / .3), k);
  const out = ss((u - 3.1) / .26); if (out > 0) { g.save(); g.fillStyle = `rgba(14,16,21,${out})`; g.fillRect(0, 0, w, h); g.restore(); } };
// ---------------------------------------------------------------- s029 (82.85-84.35) insert: his one finger, careful, on the drone's keys; the message lifts off as outline letters
SH.c08_s029 = (T, u) => {
  JC.light(T, { holo: 0, lamp: .7 });
  const padP = DRONE_T.clone().add(V3(-.2, -.42, -.15)), keyA = padP.clone().add(V3(-.03, -.02, .02)), keyB = padP.clone().add(V3(.05, -.02, .02));
  const press = (p, d) => kSit({ lean: .38, hp: .35, wR: wtgt(K, p.clone().add(V3(0, 0, .03 - d))), cR: .75, wfR: .4, LH: [.34, .16, .6] });
  seatAt(K, 'kirito', yawTo(SEAT.kirito, DRONE_T), [[0, press(keyA, 0)], [.3, press(keyA, .012), 'snap'], [.45, press(keyA, 0), 'io'], [.75, press(keyB, 0), 'io'], [.95, press(keyB, .012), 'snap'], [1.1, press(keyB, 0), 'io']]); K.face = KF.sample(T);
  lookF(padP.clone().add(V3(.36, .28, .3)), padP.clone().add(V3(-.02, -.02, .02)), 38);
  return { set: 'junk', collision: { allowCollisionPairs: [['K.handR', 'pad']] }, drone: droneOnTable(T),
    post: () => { PAD.visible = true; PAD.position.copy(padP); PAD.rotation.set(-.25, 0, yawTo(SEAT.kirito, DRONE_T) + Math.PI / 2); padPaint('LONG STORY.'.slice(0, u < .3 ? 5 : 11), Math.floor(T * 3) % 2 === 0); PAD.keys.forEach((k2, i) => { k2.position.z = .02 - ((i === 3 && u > .3 && u < .45) || (i === 5 && u > .95 && u < 1.1) ? .006 : 0); }); },
    after: () => { const c = proj(padP.clone().add(V3(0, 0, .05))), lift = ss((u - 1.0) / .45); outlineText('LONG STORY.', c[0] + (w * .5 - c[0]) * lift, c[1] - h * .35 * lift, 54 + 30 * lift, ss((u - .95) / .1)); whipSide(ss((u - 1.32) / .18), -1); } };
};
// ---------------------------------------------------------------- s030 (84.35-89.35) time-lapse on the workshop side: the clock spins; Kael sleeps on his crate and slides off; Kirito does pull-ups; Lyra drums
SH.c08_s030 = (T, u) => {
  const fl = .75 + .25 * Math.sin(u * 47) * Math.sin(u * 13);
  JC.light(T, { holo: 0, lamp: fl });
  // Kirito on the pipe: a pull-up every .5 s (time-lapse rhythm), the lines from "She's not slow" on
  const pipeL = V3(-2.85, 3.3, 2.22), pipeR = V3(-2.35, 3.3, 2.22), cyc = (u * 2) % 1, up = Math.sin(cyc * Math.PI) ** 1.5, z0 = .32;
  use(K, -2.6, 3.24, -Math.PI / 2, [[0, tkAt(0, { hz: .97, lean: 0, hp: 0, LF: [0, .1], RF: [0, -.1], wL: wtgt(K, pipeL.clone().add(V3(0, .02, -.04))), wR: wtgt(K, pipeR.clone().add(V3(0, .02, -.04))), cL: 1, cR: 1 })]], z0 + .42 * up);
  K.motion = false; K.face = KF.sample(T);
  // Kael asleep on his crate, sliding off by the end
  const sl = ss((u - 2.6) / 1.6), kp = SEAT.kael;
  use(KA, kp.x - .85 * sl, kp.y - .25 * sl, seatYaw('kael') + .4 * sl, [[0, kaelSit({ lean: .5 + .2 * sl, hp: .55, LH: [.34, .16, .62], RH: [.34, -.16, .62], cL: .6, cR: .6, roll: .25 * sl })]], -.42 * ss((u - 4.0) / .3)); KA.face = 'closed, level, o'; KA.live = { blink: 1, open: .3 + .2 * Math.sin(u * 3) };
  // Lyra drums her fingers on the drone
  seatAt(LY, 'lyra', yawTo(SEAT.lyra, DRONE_T), [[0, lyraSit({ lean: .3, hp: .15, wR: wtgt(LY, DRONE_T.clone().add(V3(.12, -.1, -.08 + .015 * Math.max(0, Math.sin(u * 30))))), cR: .4, LH: [.3, .2, .6] })]]); LY.face = 'normal, frown, frown'; lyLive(T);
  lookF(V3(1.3, -.75, 1.75), V3(-1.2, 2.4, 1.15), 30);
  return { set: 'junk', collision: { disableFloorClamp: true, allowCollisionPairs: [['K.handL', 'pipe'], ['K.handR', 'pipe']] }, drone: droneOnTable(T, { mood: 'sad' }),
    after: () => { cornerClock(w * .9, h * .17, 54 * PX, 600 * u, '', 1, 1); cornerClock(w * .08, h * .84, 36 * PX, 1001 + u / 5, 'EARTH', 0, 1);
      const out = ss((u - 4.8) / .2); whipSide(out, 1); } };
};
// ---------------------------------------------------------------- s031 (89.35-90.85) Elena leans back, sips her coffee, types one short line; it arrives as outline letters
SH.c08_s031 = (T, u) => {
  elLight(T);
  const back = elStand({ lean: -.1, hp: -.05, wL: wtgt(EL, V3(2.0, 2.35, 1.25)), cL: .8, RH: [.05, -.23, .71] }), sip = elStand({ lean: -.12, hp: -.15, wL: wtgt(EL, V3(2.02, 2.25, 1.42)), cL: .8, RH: [.05, -.23, .71] });
  use(EL, EL_DESK.x - .1, EL_DESK.y, 0, [[0, back], [.35, sip, 'io'], [.7, back, 'io'], [.9, elType(T, { wL: undefined, LH: [.2, .2, .95] }), 'io']]); EL.mugIn = 'L'; EA.mug.visible = false;
  lookF(V3(2.75, 1.3, 1.5), V3(1.95, 2.3, 1.3), 31);
  return { set: 'ea', collision: {},
    after: () => { const k = ss((u - .95) / .15), fly = ss((u - 1.05) / .4); outlineText("I'VE GOT TIME.", w * (.55 + .4 * fly), h * (.42 - .1 * fly), 56, k * (1 - .2 * fly)); } };
};
// ---------------------------------------------------------------- s033 (90.85-92.57) three faces (Lyra snorts, Kael shakes his head, Kirito glances), then push in: he types, and smiles for real
SH.c08_s033 = (T, u) => {
  JC.light(T, { holo: 0, lamp: .85 });
  const sm = u > 1.2;
  crewAround(T, { kFace: sm ? 'happy, level, smile' : 'normal, level, dash', lyFace: 'happy, raised, teeth', kaFace: 'closed, level, smirk',
    KA: [[0, kaelSit({ lean: .38, hp: .3, hyw: -.25 })], [.2, kaelSit({ lean: .38, hp: .3, hyw: .25 }), 'io'], [.4, kaelSit({ lean: .38, hp: .3, hyw: -.25 }), 'io'], [.6, kaelSit({ lean: .38, hp: .3, hyw: .2 }), 'io'], [.8, kaelSit({ lean: .38, hp: .3, hyw: 0 }), 'io']],
    LY: [[0, lyraSit({ lean: .3, hp: .2 })], [.1, lyraSit({ lean: .18, hp: -.1, RH: [.2, -.1, .95], cR: .8 }), 'snap'], [.4, lyraSit({ lean: .3, hp: .15 }), 'io']],
    K: [[0, kSit({ lean: .32, hp: .3, hyw: 0, RH: [.38, -.12, .66] })], [.85, kSit({ lean: .32, hp: .25, hyw: .5, RH: [.38, -.12, .66] }), 'io'], [1.15, kSit({ lean: .36, hp: .3, hyw: 0, RH: [.38, -.12, .66] }), 'io']] });
  const padP = DRONE_T.clone().add(V3(-.2, -.42, -.15));
  if (u < .4) lookF(LY.root.position.clone().add(fwdOf(seatYaw('lyra')).multiplyScalar(1.1)).add(V3(0, 0, 1.35)), LY.root.position.clone().add(V3(0, 0, 1.3)), 36);
  else if (u < .8) lookF(KA.root.position.clone().add(fwdOf(seatYaw('kael')).multiplyScalar(1.4)).add(V3(0, 0, 1.7)), KA.root.position.clone().add(V3(0, 0, 1.6)), 36);
  else { const pi = ss((u - 1.2) / .52), kh = SEAT.kirito.clone().setZ(1.1), f = fwdOf(yawTo(SEAT.kirito, DRONE_T)); lookF(kh.clone().add(f.clone().multiplyScalar(1.3 - .5 * pi)).add(leftOf(yawTo(SEAT.kirito, DRONE_T)).multiplyScalar(.25)).add(V3(0, 0, .1)), kh, 34 + 8 * pi); }
  return { set: 'junk', collision: {}, drone: droneOnTable(T, { mood: 'happy' }),
    post: () => { PAD.visible = true; PAD.position.copy(padP); PAD.rotation.set(-.25, 0, yawTo(SEAT.kirito, DRONE_T) + Math.PI / 2); padPaint('FUNNY YOU SHOULD SAY THAT.'.slice(0, Math.max(0, Math.floor((u - 1.2) / .5 * 26))), false); },
    after: () => { if (sm) { g.save(); g.globalCompositeOperation = 'lighter'; const c = proj(K.W.hc), gr = g.createRadialGradient(c[0], c[1] + 40 * PX, 0, c[0], c[1], 300 * PX); gr.addColorStop(0, 'rgba(255,190,110,.22)'); gr.addColorStop(1, 'rgba(255,190,110,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.restore();
        outlineText('FUNNY YOU SHOULD SAY THAT.', w * .5, h * .14, 46, ss((u - 1.25) / .15), clamp((u - 1.2) / .4, 0, 1)); }
      const out = ss((u - 1.5) / .22); if (out > 0) { tg.clearRect(0, 0, w, h); tg.drawImage(cv, 0, 0); g.fillStyle = '#0E1015'; g.fillRect(0, 0, w, h); g.drawImage(tmp, -w * out, 0); } } };
};
// ---------------------------------------------------------------- s034 (92.57-93.97) wordless: Elena reads the reply, frowns, puts the mug down, leans in, circles the channel address on the notepad: hooked. Every light goes red
SH.c08_s034 = (T, u) => {
  elLight(T, { swing: .1 });
  const down = elStand({ lean: .1, hp: .1, wL: wtgt(EL, V3(2.3, 2.02, .86)), cL: .8, RH: [.1, -.2, .8] }), lean = elStand({ lean: .3, hp: .3, wL: wtgt(EL, V3(2.3, 2.02, .82)), cL: .5, wR: wtgt(EL, NOTE.clone().add(V3(-.02, 0, .02))), cR: .85 });
  const circ = q => elStand({ lean: .32, hp: .35, wL: wtgt(EL, V3(2.3, 2.02, .82)), cL: .5, wR: wtgt(EL, NOTE.clone().add(V3(-.02 + .03 * Math.cos(q * 6.3), .03 * Math.sin(q * 6.3), .015))), cR: .85 });
  use(EL, EL_DESK.x, EL_DESK.y + .15, -.15, [[0, elStand({ lean: .05, hp: .05, wL: wtgt(EL, V3(2.0, 2.25, 1.2)), cL: .8, RH: [.1, -.2, .8] })], [.35, down, 'io'], [.6, lean, 'io'], [.8, circ(0), 'io'], [1.0, circ(.5), 'io'], [1.2, circ(1), 'io']]);
  EL.mugIn = u < .45 ? 'L' : null; EA.mug.visible = u >= .45;
  const red = ss((u - 1.08) / .2); if (red > 0) { if (LAP) LAP.material.color.copy(LAP_COL).lerp(new THREE.Color(0xff2010), red); EA.spot && EA.spot.color.set(0xffd8a0).lerp(new THREE.Color(0xff2a1a), red); EA.blue && EA.blue.color.set(0x7a9aff).lerp(new THREE.Color(0xff1a10), red); }
  const push = ss(u / 1.4);
  return { set: 'ea', collision: {},
    post: () => { const hc = EL.W.hc.clone().multiplyScalar(EL.s || 1); lookF(hc.clone().add(V3(.55 - .12 * push, -.25 + .05 * push, .0)), hc.clone().add(V3(.05, .02, -.07)), 36 + 10 * push); },
    after: () => { const hc = EL.W.hc.clone().multiplyScalar(EL.s || 1), c = proj(hc.clone().add(V3(.11, 0, .02)));
      g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = red > 0 ? `rgba(255,60,40,${.5})` : 'rgba(170,210,255,.55)'; for (const dx of [-26, 26]) for (let i = 0; i < 3; i++) g.fillRect(c[0] + dx * PX - 9 * PX, c[1] - 6 * PX + i * 4 * PX, (14 - i * 3) * PX, 1.6 * PX); g.restore();
      const cq = ss((u - .8) / .45); if (cq > 0) { const n = proj(NOTE.clone().add(V3(0, 0, .005))); g.save(); g.strokeStyle = 'rgba(30,30,200,.9)'; g.lineWidth = 3 * PX; g.beginPath(); g.ellipse(n[0], n[1], 46 * PX, 18 * PX, -.1, 0, Math.PI * 2 * cq); g.stroke(); g.restore(); }
      if (red > 0) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(255,${Math.round(255 - 190 * red)},${Math.round(255 - 210 * red)},1)`; g.fillRect(0, 0, w, h); g.restore(); } } };
};
