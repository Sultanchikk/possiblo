// tartarus c09 (film/tartarus/shots/c09.yml, 38 shots, 96.62 s): year one hundred, the breakout, the Warden, the escape. Chunk session c09.
// Built on c01's hook scene (same corridor, cast, kit and fight code): c09_s005-s012 replay c01_s007-s012 on the c01 clock
// (scenes/tartarus_c09_c01.js, C01MAP below), "the same fight from the opening, but wider". New shots in _A (night, doors, split, walk),
// _B (the collar hold, the barrier, the tally wall, the storage room, the trade of blows), _C (20 G, Level Nine flashes, the catch, the suit
// splits, the pilot, the open hand), _D (hangar, Kael's catch, the bracelet, cockpit, space, the empty corridor, the control room).
// Kirito: jumpsuit_417 year 100 (worn, patched, athletic), bracelet + broken chain. Fights per docs/MOTION_RULES.md §4b.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include characters/kirito_jumpsuit417.js
//#include characters/tartarus_guard.js
//#include characters/warden.js
//#include characters/prisoner_rock.js
//#include characters/prisoner_insect.js
//#include characters/prisoner_fourarm.js
//#include characters/kael.js
//#include characters/lyra.js
//#include characters/warden_pilot.js
//#include sets/tartarus_corridor.js
//#include sets/tartarus_space.js
//#include sets/industrial_rings.js
//#include sets/cargo_elevator_c07.js
//#include sets/level_nine.js
//#include sets/warden_control.js
//#include characters/nox_ship.js
//#include characters/patrol_ship.js
//#include sets/hangar.js
//#include sets/cockpit.js
//#include scenes/data/sync_tartarus_c09.js
//#include scenes/data/sync_tartarus_c01.js
//#include src/audio/AudioSyncDirector.js
//#include src/animation/AnimeLipSyncController.js
//#include src/animation/FaceActing417.js
//#include lib/tartarusVFX417.js
//#include lib/tartarusFight417.js
//#include src/animation/ProceduralAnimeMotionPipeline.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = globalThis.testFilm ? 960 : W, h = Math.round(w * 9 / 16);
gl.setSize(w, h, false); cv.width = w; cv.height = h; gl.shadowMap.enabled = true;
K_BLIND = false; K_BAND = false; CALM = 1;
// flat 2D anime look (user 2026-12-16): dark ink #0E1015, crisp outlines, rim capped (tkLook), stronger Sobel creases, light grain; set before any material
anime.ink2 = true; INKC.set('#0E1015'); anime.outline = .0065; anime.edge = .9; anime.grain = .026; anime.bloom = .4; anime.rim = 1;
// lens: never wider than a 38 deg vertical fov (anime telephoto compression); closer framings keep their longer lens
const lookF = (p, t, lens, roll = 0) => look(p, t, Math.max(lens, 29.4), roll);
const SY = SYNC_TARTARUS_C09, AS = new AudioSyncDirector(SY), SY1 = SYNC_TARTARUS_C01, AS1 = new AudioSyncDirector(SY1);
const wt1 = (word, after = 0) => { const x = SY1.words.find(q => q.word.replace(/[^A-Za-z0-9']/g, '').toLowerCase() === word && q.start >= after - 1e-6); return x ? x.start : after; };
const wt = (word, after = 0) => { const x = SY.words.find(q => q.word.replace(/[^A-Za-z0-9']/g, '').toLowerCase() === word && q.start >= after - 1e-6); return x ? x.start : after; };
const sent = (who, i = 0) => SY.sentences.filter(s => s.speaker === who)[i];
const ss = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, eo = u => 1 - (1 - clamp(u, 0, 1)) ** 3, ei = u => clamp(u, 0, 1) ** 2.4;
const lv = (a, b, u) => a.clone().lerp(b, u);
const SHOTS = SY.shots.map(s => [s.id, s.t0, s.t1]);
// ---------------------------------------------------------------- build
const TS = tartarusSpace(), CB = tartarusCorridor(), IRG = industrialRings(), L9 = levelNine(), WC = wardenControl(), grade = compose417(w, h);
const K = kiritoJumpsuit417({ home: [V3(), 0] });   // year 100: worn, patched, athletic (default build)
const KA = kael417('KA'), LY = lyra417('LY');
const G = [1, 2, 3, 4, 5, 6].map(i => tartarusGuard417('G' + i, { seed: i }));
const WD = warden417('W');
const R0 = prisonerRock417('R0', { seed: 3, scale: 1.32 }), I0 = prisonerInsect417('I0', { seed: 2, scale: 1.04 }), F0 = prisonerFourarm417('F0', { seed: 4, scale: 1.16 });
const SPEC = [prisonerRock417, prisonerInsect417, prisonerFourarm417];
const CROWD = Array.from({ length: 12 }, (_, i) => SPEC[i % 3]('C' + i, { seed: 10 + i, lod: 'low' }));
const ALL = [K, KA, LY, ...G, WD, R0, I0, F0, ...CROWD];
for (const a of ALL) a.root.traverse(m => { if (m.isMesh && !m.material.transparent && m.material.side !== THREE.BackSide) m.layers.enable(1); });   // Sobel crease lines inside the silhouettes (collars, folds, plates)
for (const a of ALL) tkWarp(a, a === K ? .045 : .06, a === K ? [K.o.head] : []);   // ink2 module 3: hand-drawn irregular volumes (Kirito's head stays round)
const MOTION = new ProceduralAnimeMotionPipeline();   // universal procedural anime motion: cadence on twos/threes, chain delay, springs, anticipation, alive layer, smears
tkInk2(scene);   // ink2 line weight on every hull built so far (module 2)
const SLASH = [vfxSlash(), vfxSlash()], PUFF = vfxCombo(90, 420), SPK = vfxSparks(500), GLS = vfxGlass(700), paperFx = vfxPaper(w, h), finishFx = vfxFinish(w, h);
const KF = new FaceActing417(SY, 'kirito', { director: AS });
const KL = new AnimeLipSyncController(SY, 'kirito', { director: AS, map: LIP_417, emotion: t => KF.emotionAt(t) }); KF.o.lips = KL;
// props made for this chunk: crack decals, the wall dent, the chalk x2, the foreground slab, glass and spark clouds, the backlight beyond the steel door
const crackTex = texCanvas(512, 512, (c, w2) => { const r = rng(77); c.translate(w2 / 2, w2 / 2); c.strokeStyle = 'rgba(10,8,8,.95)'; c.lineCap = 'round';
  for (let k = 0; k < 9; k++) { let x = 0, y = 0, a = k / 9 * 7 + r() * .4; c.lineWidth = 7; c.beginPath(); c.moveTo(0, 0); for (let j = 0; j < 7; j++) { a += (r() - .5) * .7; x += Math.cos(a) * 32; y += Math.sin(a) * 32; c.lineTo(x, y); c.lineWidth *= .8; } c.stroke(); }
  c.strokeStyle = 'rgba(240,240,250,.55)'; c.lineWidth = 2; for (let k = 0; k < 9; k++) { const a = k / 9 * 7; c.beginPath(); c.moveTo(Math.cos(a) * 6, Math.sin(a) * 6); c.lineTo(Math.cos(a) * 60, Math.sin(a) * 60); c.stroke(); }
  c.fillStyle = 'rgba(0,0,0,.7)'; c.beginPath(); c.arc(0, 0, 26, 0, 7); c.fill(); });
const crackM = new THREE.MeshBasicMaterial({ map: crackTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
const mkCrack = () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), crackM); m.visible = false; scene.add(m); return m; };
const crackA = mkCrack(), crackB = mkCrack();
const dent = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), crackM); dent.rotation.set(Math.PI / 2, 0, 0); dent.visible = false; scene.add(dent);
const chalkT = texCanvas(512, 256, (c, w2, h2) => { c.font = '700 190px "DejaVu Sans", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.strokeStyle = 'rgba(250,250,245,.95)'; c.lineWidth = 13; c.lineJoin = 'round'; c.strokeText('×2', w2 / 2, h2 / 2 + 8);
  const r = rng(5); c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(0,0,0,${r() * .6})`; c.fillRect(r() * w2, r() * h2, 2 + r() * 5, 1 + r() * 2); } });
const chalkX2 = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .7), new THREE.MeshBasicMaterial({ map: chalkT, transparent: true, depthWrite: false, toneMapped: false })); chalkX2.visible = false; scene.add(chalkX2);
const slab = new THREE.Mesh(new THREE.BoxGeometry(3, .25, 3), CB.blastDoor.material); slab.visible = false; scene.add(slab);
const back = new THREE.Mesh(new THREE.PlaneGeometry(6, 4.2), new THREE.MeshBasicMaterial({ color: hex('#f4f6ff').multiplyScalar(1.6), toneMapped: false })); back.position.set(-10.5, 0, 2.1); back.rotation.set(Math.PI / 2, -Math.PI / 2, 0); back.layers.enable(2); back.visible = false; scene.add(back);
const cloud = (n, col, size) => { const G2 = new THREE.BufferGeometry(); G2.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); const p = new THREE.Points(G2, new THREE.PointsMaterial({ color: col, size, sizeAttenuation: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); p.layers.enable(2); p.frustumCulled = false; scene.add(p); p.n = n; return p; };
const glass = cloud(900, 0xdfeaff, 2.4), embers = cloud(240, 0xffc070, 3.2);
const setCloud = (p, pts) => { const A = p.geometry.attributes.position; for (let i = 0; i < p.n; i++) { const q = pts[i]; if (q) A.setXYZ(i, q.x, q.y, q.z); else A.setXYZ(i, 0, 0, -50); } A.needsUpdate = true; p.visible = pts.length > 0; };
// ---------------------------------------------------------------- per-shot actor helpers
const use = (a, x, y, yaw, keys) => { a.root.visible = true; a.root.position.set(x, y, 0); a.root.rotation.set(0, 0, 0); HOME[a.id][1] = yaw; KEYS[a.id] = keys; a.used = true; };
const runK = (t0, n, stride = 1.5, dt = .17, base = {}, side = 0) => tkRun(t0 - dt, -stride * .5, n + 1, stride, dt, base, side);
const runPos = (a, t0, stride = 1.5, dt = .17) => (T) => Math.max(0, T - t0) * stride * .5 / dt * a.scale;   // metres travelled (world) along the home yaw
const marchBase = { hz: .9, RH: [.1, -.27, .8], cR: .8, LH: [.04, .25, .72] };
const march = (t0, n, step = .56, dt = .5) => [[t0, tkAt(0, marchBase)], ...tkWalk(t0, 0, n, step, dt, marchBase, .12, .12)];
const GUARD_IDLE = tkAt(0, { hz: .9, RH: [.14, -.26, .86], LH: [.16, .2, .86], cL: .5, cR: .8, idle: 1 });
// crowd lanes for a shot: [actor, x, y, yaw, t0, stride, dt]
function crowdRun(list, T, period = 0) { for (let [a, x, y, yaw, t0, stride = 1.5, dt = .17, n = 40] of list) { if (period) t0 += Math.max(0, Math.floor((T - t0) / period)) * period; use(a, x, y, yaw, runK(t0, n, stride, dt)); a.root.visible = T >= t0 - .01 && x + Math.cos(yaw) * runPos(a, t0, stride, dt)(T) > -6.3; a.buzz = 1; a.face = 'normal, raised, shout'; } }
// ---------------------------------------------------------------- 2D overlay helpers (on g, after grading)
// ---------------------------------------------------------------- 2D overlay + fight kit (lib/tartarusFight417.js), camera shake
const { S2, PX, brackets, impactFrame, hitSpark, hitClock, gougeM, gouges, setGouge, desat, tmp, tg, smear, vignette, ring2, ghostHuman, dashedPath, strikeArc, vhs, shake } = tkOverlay(w, h);
// ---------------------------------------------------------------- shots: each returns { set, speed, after(T) } and sets actors and camera
const SH = {};
// c09 shots that replay c01 shots on the c01 clock: [c09 id, c01 id, c01 time - c09 time]
const C01MAP = [['c09_s005', 'c01_s007', 14.81 - 13.32], ['c09_s006', 'c01_s008', 19.05 - 17.64], ['c09_s007', 'c01_s009', 20.93 - 19.44], ['c09_s009', 'c01_s009', 24.28 - 24.84],
  ['c09_s010', 'c01_s010', 26.17 - 26.72], ['c09_s011', 'c01_s011', 29.13 - 29.68], ['c09_s012', 'c01_s012', 30.63 - 31.18]];
//#include scenes/tartarus_c09_c01.js
for (const [id9, id1, off] of C01MAP) SH[id9] = (T, u) => { const r = SH1[id1](T + off, u); r.clock = off; return r; };
//#include scenes/tartarus_c09_A.js
//#include scenes/tartarus_c09_B.js
//#include scenes/tartarus_c09_C.js
//#include scenes/tartarus_c09_D.js
tkInk2(scene);
SH._stub = T => { CB.alarm(T, 0); lookF(V3(0, -2.6, 1.5), V3(0, 0, 1.3), 30); return { set: 'corridor' }; };
const SETS = { corridor: CB.root, space: TS.root, rings: IRG.root, l9: L9.root, control: WC.root, hangar: HG.root, cockpit: CP.root };
// ---------------------------------------------------------------- motion + collision QA (docs/MOTION_RULES.md §2, CLAUDE.md rule 5): scenes/qa_tartarus_c09.js prints the problems
// NAN, FOOT_SLIDE (> 1.5 cm planted slide), OVERREACH (wrist > 6 cm short of a held world target), HEAD_CLASH (< .3 m), STILL (> 1.5 s frozen),
// BODY_THROUGH (solver residual + arm points inside another body unless the shot allows the pair), SET_THROUGH (arm points / head inside a set box
// unless the shot sets ignoreBounds or allows that hand on '*.*'), plus the SceneCollision validation log (root fixes at shot starts).
const qaSeg = (p, a, b) => { const ab = b.clone().sub(a), t = clamp(p.clone().sub(a).dot(ab) / Math.max(1e-9, ab.lengthSq()), 0, 1); return a.clone().addScaledVector(ab, t); };
const qaAllowed = (col, id, part, id2) => (col.allowCollisionPairs || []).some(([x, y]) => { const m = (sel, i, pp) => { const [si, sp] = sel.split('.'); return (si === '*' || si === i) && (!sp || sp === '*' || sp === pp); };
  return (m(x, id, part) && (id2 === null ? y === '*.*' : m(y, id2, '*'))) || (m(y, id, part) && (id2 === null ? x === '*.*' : m(x, id2, '*'))); }) || (col.grapple || []).some(([x, y]) => (x === id && y === id2) || (y === id && x === id2));
window.QA = (t0 = 0, t1 = 96.62, fps = 15, only = null) => {
  const ev = [], last = {}, still = {}; let prevShot = null, qaCam = null;
  const check = (T, sid, rr) => {
    const col = rr.collision || {};
    for (const k in SETS) SETS[k].visible = rr.set === k || (rr.also || []).includes(k);
    const vis = ALL.filter(a => a.root.visible);
    SceneCollision.beginFrame(); MOTION.begin(); for (const a of vis) MOTION.pose(a, a.freezeAt ?? T); SceneCollision.enforce(T, Object.assign({ shot: sid }, col));
    for (const x of SceneCollision.report(Object.assign({ shot: sid }, col))) ev.push([T, sid, 'BODY_THROUGH', x.a + '.' + x.part + '>' + x.b, x.bpart, x.pen]);
    const boxes = col.ignoreBounds ? [] : SceneCollision.boxes();
    for (const a of vis) { const W2 = a.W; if (!W2 || a.noCollide) continue;
      for (const sd of ['L', 'R']) { const hand = 'hand' + sd; for (const [p0, p1] of [[W2['sh' + sd], W2['el' + sd]], [W2['el' + sd], W2['wr' + sd]]]) for (let k = 1; k <= 3; k++) { const p = p0.clone().lerp(p1, k / 4);
          for (const b of vis) { if (b === a || !b.W || b.noCollide || qaAllowed(col, a.id, hand, b.id) || qaAllowed(col, a.id, '*', b.id)) continue;
            for (const [kind, c, r] of [['head', b.W.hc, R_HEAD * b.scale * 1.05], ['torso', qaSeg(p, b.W.hip, b.W.neck), .16 * b.scale]]) { const pen = r - p.distanceTo(c); if (pen > .03) ev.push([T, sid, 'BODY_THROUGH', a.id + sd + '>' + b.id, kind, pen]); } }
          if (!qaAllowed(col, a.id, hand, null) && boxes.some(b => b.obb ? b.obb.lb.clone().expandByScalar(-.04).containsPoint(p.clone().applyMatrix4(b.obb.inv)) : b.clone().expandByScalar(-.04).containsPoint(p))) ev.push([T, sid, 'SET_THROUGH', a.id + sd, '', 0]); } }
      { const hb = boxes.find(b => b.obb ? b.obb.lb.clone().expandByScalar(-.03).containsPoint(W2.hc.clone().applyMatrix4(b.obb.inv)) : b.clone().expandByScalar(-.03).containsPoint(W2.hc)); if (hb) { const bb = hb.obb ? hb.obb.lb : hb, c = hb.obb ? bb.getCenter(V3()).applyMatrix4(hb.obb.inv.clone().invert()) : bb.getCenter(V3()), z = bb.getSize(V3()); ev.push([T, sid, 'SET_THROUGH', a.id, 'head@' + [c.x, c.y, c.z, z.x, z.y, z.z].map(v => v.toFixed(2)).join(','), 0]); } }
      for (const k of ['hc', 'wrL', 'wrR', 'anL', 'anR', 'hip']) if (!W2[k] || !isFinite(W2[k].x + W2[k].y + W2[k].z)) ev.push([T, sid, 'NAN', a.id, k, 0]);
      const kq = KEYS[a.id] || []; let kp0 = null, kp1 = null; for (let q = 0; q < kq.length; q++) if (kq[q][0] <= T + 1e-6) { kp0 = kq[q][1]; kp1 = (kq[q + 1] || kq[q])[1]; } if (!kp0 && kq.length) kp0 = kp1 = kq[0][1];
      const planted = sd => kp0 && kp1 && !(kp0.air > .5) && !(kp1.air > .5) && !(kp0[sd + 'Fz'] > 0) && !(kp1[sd + 'Fz'] > 0) && kp0[sd + 'F'] && kp1[sd + 'F'] && Math.hypot(kp0[sd + 'F'][0] - kp1[sd + 'F'][0], kp0[sd + 'F'][1] - kp1[sd + 'F'][1]) < 1e-3 && Math.abs((kp0.hx || 0) - (kp1.hx || 0)) < .5;
      for (const sd of ['L', 'R']) { const an = W2['an' + sd], key = sid + a.id + sd; if (an && planted(sd) && an.z < .12 && last[key] && last[key].z < .12 && last[key].t === T - 1 / fps) { const mv = Math.hypot(an.x - last[key].x, an.y - last[key].y); if (mv > .015) ev.push([T, sid, 'FOOT_SLIDE', a.id, sd, mv]); } if (an) { last[key] = an.clone(); last[key].t = T; } }
      const kk = KEYS[a.id] || []; let p = null, pn = null; for (let q = 0; q < kk.length; q++) if (kk[q][0] <= T) { p = kk[q][1]; pn = (kk[q + 1] || kk[q])[1]; }
      for (const sd of ['L', 'R']) { const wt = p && p['w' + sd], wn = pn && pn['w' + sd]; if (wt && wt[3] >= 1 && wn && wn[3] >= 1 && Math.hypot(wt[0] - wn[0], wt[1] - wn[1], wt[2] - wn[2]) < .05) { const want = a.root.position.clone().add(V3(wt[0], wt[1], wt[2]).multiplyScalar(a.scale)); const d = W2['wr' + sd].distanceTo(want); if (d > .06) ev.push([T, sid, 'OVERREACH', a.id, sd, d]); } }
      const sk = sid + a.id, wr = W2.wrL.clone().add(W2.wrR), yaw = Math.atan2(W2.hc.y - W2.hip.y, W2.hc.x - W2.hip.x) + W2.hc.z;
      if (!still[sk]) still[sk] = { t: T, wr, yaw, max: 0, ymax: 0 }; const St = still[sk]; St.max = Math.max(St.max, wr.distanceTo(St.wr) / 2); St.ymax = Math.max(St.ymax, Math.abs(yaw - St.yaw)); St.t1 = T; St.id = sid; St.who = a.id; }
    for (let i = 0; i < vis.length; i++) for (let j = i + 1; j < vis.length; j++) { if (!vis[i].W || !vis[j].W || qaAllowed(col, vis[i].id, '*', vis[j].id)) continue; const d = vis[i].W.hc.distanceTo(vis[j].W.hc); if (d < .3) ev.push([T, sid, 'HEAD_CLASH', vis[i].id + '+' + vis[j].id, '', d]); }
  };
  for (let f = Math.round(t0 * fps); f < t1 * fps; f++) {
    const T = f / fps, S = SHOTS.find(s => T >= s[1] - 1e-6 && T < s[2] - 1e-6) || SHOTS[SHOTS.length - 1], u = T - S[1];
    if (only && !only.includes(S[0])) continue;
    cache.clear(); resetFrame();
    CB.doorBreak(S[0] >= 'c09_s007' ? 6 : -1); CB.blast(S[0] >= 'c09_s010' ? 1 : 0); CB.posterBug.visible = S[0] < 'c09_s005';
    const r = (SH[S[0]] || SH._stub)(T, u); SPK.end(); GLS.end();
    const cp = cam.position.clone(); if (qaCam && cp.distanceTo(qaCam) > 1) for (const k in last) delete last[k]; qaCam = cp;   // a camera cut inside a shot: continuity restarts
    if (r.panelFns) r.panelFns.forEach((fn, i) => { resetFrame(); const rr = fn(T, u); SPK.end(); GLS.end(); check(T, S[0] + '_' + i, rr); });
    else check(T, S[0], r);
  }
  for (const [t2, type, who, v] of SceneCollision.log) ev.push([t2, '', type, who, '', v]); SceneCollision.log.length = 0;
  for (const k in still) { const St = still[k]; if (St.t1 - St.t > 1.5 && St.max < .015 && St.ymax < .06) ev.push([St.t, St.id, 'STILL', St.who, '', St.t1 - St.t]); }
  return ev;
};
// ---------------------------------------------------------------- frame
const resetFrame = () => {
  for (const a of ALL) { a.root.visible = false; a.used = false; a.screenFace = null; a.screenFlip = false; a.chainAway = null; a.freezeAt = undefined; a.root.rotation.set(0, 0, 0); }
  K.display('', 0);
  for (const m of gouges) m.visible = false; crackA.rotation.set(0, 0, 0); crackA.visible = crackB.visible = dent.visible = chalkX2.visible = slab.visible = back.visible = false; glass.visible = embers.visible = false;
  CB.counter(14000, 1); CB.chalk(0); CB.restoreDoors(); CB.posterBug.visible = false;
  for (const D of TS.debris) D.m.visible = false; TS.sparks.visible = false; PUFF.begin(); SPK.begin(); GLS.begin(); for (const x of SLASH) x.hide();
  if (globalThis.c09Reset) c09Reset();
};
function poseAll(T, r) {
  K.face = Object.assign(r.kface || KF.sample(T), tkSaccade(T));
  for (const a of [R0, I0, F0, ...CROWD]) a.live = Object.assign({ open: .4 + .4 * Math.sin(T * 9 + a.id.length), blink: 0 }, a.live && a.live.keep ? a.live : {});
  SceneCollision.beginFrame(); MOTION.begin(); for (const a of ALL) if (a.root.visible) MOTION.pose(a, a.freezeAt ?? T);
  SceneCollision.enforce(T, Object.assign({ shot: r.id }, r.collision || {}));
}
window.renderFrame = T => {
  cache.clear();
  const S = SHOTS.find(s => T >= s[1] - 1e-6 && T < s[2] - 1e-6) || SHOTS[SHOTS.length - 1], u = T - S[1];
  resetFrame();
  // corridor state by story order: c01 shots inside c09 run their own door/blast states on the c01 clock
  CB.doorBreak(S[0] >= 'c09_s007' && S[0] < 'c09_s043' ? 6 : S[0] >= 'c09_s043' ? 6 : -1); CB.blast(S[0] >= 'c09_s010' ? 1 : 0);
  CB.posterBug.visible = S[0] < 'c09_s005';
  const r = (SH[S[0]] || SH._stub)(T, u); r.id = S[0];
  SPK.end(); GLS.end();
  for (const k in SETS) SETS[k].visible = r.set === k || (r.also || []).includes(k);
  if (r.set === 'space') scene.fog = null;
  if (r.set === 'void') { scene.background = hex('#06070a'); scene.fog = null; }
  if (r.panels) return r.panels(T);   // multi-panel shots render themselves
  poseAll(T, r);
  if (r.post) r.post(T);
  PUFF.ink(); tkInk2Tick(T);
  grade(T, r.speed || 0);
  if (r.after) r.after(T);
  if (!r.noFinish) finishFx(g, T);
  paperFx(g, T, r.set === 'space' || r.set === 'void' ? .6 : 1);
};
window.renderFrame(0); window.DUR = 96.62; window.READY = true;
}
