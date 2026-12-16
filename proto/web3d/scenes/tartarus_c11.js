// tartarus c11 (film/tartarus/shots/c11.yml, 29 shots, 62.47 s): the epilogue on Earth: the park, the coffee, the messages from Kael and
// Lyra, Elena. Chunk session c11 (c09 session). Blocks: _sky (s008-s009 Lyra's video message from her cockpit), later _park, _cafe, _kael.
// Earth assets from c10 (Elena, Kirito's Earth outfit, coffee_shop, city_skyline, kael_homeworld) come from the lead's branch.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include characters/kael.js
//#include characters/lyra.js
//#include characters/nox_ship.js
//#include sets/cockpit.js
//#include sets/tartarus/kit.js
//#include sets/tartarus/c10sets.js
//#include sets/park_autumn.js
//#include scenes/data/sync_tartarus_c11.js
//#include src/audio/AudioSyncDirector.js
//#include src/animation/AnimeLipSyncController.js
//#include src/animation/FaceActing417.js
//#include characters/earthkit417.js
//#include characters/kirito_sweater_c11.js
//#include characters/elena.js
//#include characters/elena_c11.js
//#include characters/commuter.js
//#include characters/park_kid.js
//#include characters/jogger.js
//#include characters/picnic_friend.js
//#include characters/barista.js
//#include characters/police_real.js
//#include characters/kael_official.js
//#include characters/nox.js
//#include lib/tartarusVFX417.js
//#include lib/tartarusFight417.js
//#include src/animation/ProceduralAnimeMotionPipeline.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
{
const w = globalThis.testFilm ? 960 : W, h = Math.round(w * 9 / 16);
gl.setSize(w, h, false); cv.width = w; cv.height = h; gl.shadowMap.enabled = true;
K_BLIND = false; K_BAND = false; CALM = 1;
anime.ink2 = true; INKC.set('#0E1015'); anime.outline = .0065; anime.edge = .9; anime.grain = .026; anime.bloom = .4; anime.rim = 1;
const lookF = (p, t, lens, roll = 0) => look(p, t, Math.max(lens, 29.4), roll);
const SY = SYNC_TARTARUS_C11, AS = new AudioSyncDirector(SY);
const wt = (word, after = 0) => { const x = SY.words.find(q => q.word.replace(/[^A-Za-z0-9']/g, '').toLowerCase() === word && q.start >= after - 1e-6); return x ? x.start : after; };
const ss = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, eo = u => 1 - (1 - clamp(u, 0, 1)) ** 3, ei = u => clamp(u, 0, 1) ** 2.4;
const eio = u => { u = clamp(u, 0, 1); return u < .5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2; };
const lv = (a, b, u) => a.clone().lerp(b, u);
const SHOTS = SY.shots.map(s => [s.id, s.t0, s.t1]);
// ---------------------------------------------------------------- build
const CP = cockpit(), PA = parkAutumn(), grade = compose417(w, h);
const FACES = {}, LIPSF = {};
for (const who of ['kirito', 'elena']) { const F = new FaceActing417(SY, who, { director: AS }); FACES[who] = F; const L = new AnimeLipSyncController(SY, who, { director: AS, map: LIP_417, emotion: t => F.emotionAt(t) }); LIPSF[who] = L; F.o.lips = L; }
const KFL = t => Object.assign(FACES.kirito.sample(t), tkSaccade(t));
const K = kiritoSweater417('K', KFL); K.id = 'K'; K.isEarthK = true;
const EL = elenaC11417('EL'); EL.faceAt = t => FACES.elena.sample(t);
const KA = kael417('KA'), LY = lyra417('LY'), NX = nox417('NX');
const COM = [0, 1, 2].map(i => commuter417('C' + i, 20 + i));
for (const c of COM) c.faceAt = t => ({ open: (t * 7 + c.who.length) % 4.3 < .12 ? 0 : 1, look: { brow: [.072, -.012, .004], mouth: 'line', mw: .024 } });
const ALL = [K, EL, KA, LY, NX, ...COM];
for (const a of ALL) if (!a.id) a.id = a.who;
// the Earth rig builds its people outside tkActor: keep their root groups out of the set-collider registry (they are bodies, not props)
const markEK = () => { for (const a of ALL) if (isEK(a) || a.D) a.root.userData.noCollide = true; };
for (const a of ALL) a.root.traverse(m => { if (m.isMesh && !m.material.transparent && m.material.side !== THREE.BackSide) m.layers.enable(1); });
for (const a of ALL) tkWarp(a, a === K ? .045 : .06, a === K ? [a.o.head] : []);
const MOTION = new ProceduralAnimeMotionPipeline();
tkInk2(scene);
const PUFF = vfxCombo(90, 420), SPK = vfxSparks(500), paperFx = vfxPaper(w, h), finishFx = vfxFinish(w, h);
const LIPS = {}; for (const who of ['kael', 'lyra']) LIPS[who] = new AnimeLipSyncController(SY, who, { director: AS });
const mouthOpen = (who, t) => { const s = LIPS[who].stateAt(t); return s === 'OPEN_WIDE' ? .9 : s === 'HALF_OPEN' ? .5 : s === 'EMOTION_ALT' ? .7 : 0; };
// one API for the Earth rig (EK and Kirito's Earth body: root at the origin, HOME carries the mark in the person's scaled units) and the
// Tartarus rig (tk: the root moves, HOME holds the yaw)
const isEK = a => !!a.D || !!a.isEarthK;
function stage(a, x, y, yaw, z = 0) { a.root.visible = true; if (isEK(a)) EK.home(a, V3(x, y, z), yaw); else { a.root.position.set(x, y, z); HOME[a.id][1] = yaw; } }
function use(a, x, y, yaw, keys, z = 0) { stage(a, x, y, yaw, z); a.root.rotation.set(0, 0, 0); KEYS[isEK(a) ? a.who : a.id] = keys; a.used = true; }
const wHand = (a, v, wgt = 1) => { const l = isEK(a) ? v.clone().divideScalar(a.s || 1) : v.clone().sub(a.root.position).divideScalar(a.scale); return [l.x, l.y, l.z, wgt]; };   // world point -> rig target
const { S2, PX, impactFrame, hitSpark, hitClock, smear, vignette, shake } = tkOverlay(w, h);
const chalkS = (txt, x, y, size = 64, a = 1, col = 'rgba(250,248,240,', rot = 0) => { if (a <= 0) return; g.save(); g.translate(x * w, y * h); g.rotate(rot); g.font = `900 ${size * PX}px "DejaVu Sans", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineJoin = 'round'; g.strokeStyle = `rgba(14,16,21,${.85 * a})`; g.lineWidth = size * PX * .16; g.strokeText(txt, 0, 0); g.fillStyle = col + a + ')'; g.fillText(txt, 0, 0); g.restore(); };
// ---------------------------------------------------------------- shots: each returns { set, after(T), collision }
const SH = {};
//#include scenes/tartarus_c11_sky.js
//#include scenes/tartarus_c11_away.js
//#include scenes/tartarus_c11_park.js
//#include scenes/tartarus_c11_park2.js
tkInk2(scene); markEK();
SH._stub = T => { scene.background = hex('#1a1c22'); scene.fog = null; lookF(V3(0, -3, 1.6), V3(0, 2, 1), 30); return { set: 'void', after: () => chalkS('(' + T.toFixed(1) + ' s: waiting for c10 assets)', .5, .5, 36, .8) }; };
const SETS = { cockpit: CP.root, sky: SKY, home: KH.root, cafe: CS.root, skyline: SKL.root, park: PA.root };
// ---------------------------------------------------------------- motion + collision QA (docs/MOTION_RULES.md §2, CLAUDE.md rule 5): scenes/qa_tartarus_c09.js prints the problems
// NAN, FOOT_SLIDE (> 1.5 cm planted slide), OVERREACH (wrist > 6 cm short of a held world target), HEAD_CLASH (< .3 m), STILL (> 1.5 s frozen),
// BODY_THROUGH (solver residual + arm points inside another body unless the shot allows the pair), SET_THROUGH (arm points / head inside a set box
// unless the shot sets ignoreBounds or allows that hand on '*.*'), plus the SceneCollision validation log (root fixes at shot starts).
const qaSeg = (p, a, b) => { const ab = b.clone().sub(a), t = clamp(p.clone().sub(a).dot(ab) / Math.max(1e-9, ab.lengthSq()), 0, 1); return a.clone().addScaledVector(ab, t); };
const qaAllowed = (col, id, part, id2) => (col.allowCollisionPairs || []).some(([x, y]) => { const m = (sel, i, pp) => { const [si, sp] = sel.split('.'); return (si === '*' || si === i) && (!sp || sp === '*' || sp === pp); };
  return (m(x, id, part) && (id2 === null ? y === '*.*' : m(y, id2, '*'))) || (m(y, id, part) && (id2 === null ? x === '*.*' : m(x, id2, '*'))); }) || (col.grapple || []).some(([x, y]) => (x === id && y === id2) || (y === id && x === id2));
window.QA = (t0 = 0, t1 = 62.47, fps = 15, only = null) => {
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
    const r = (SH[S[0]] || SH._stub)(T, u); SPK.end();
    const cp = cam.position.clone(); if (qaCam && cp.distanceTo(qaCam) > 1) for (const k in last) delete last[k]; qaCam = cp;   // a camera cut inside a shot: continuity restarts
    if (r.panelFns) r.panelFns.forEach((fn, i) => { resetFrame(); const rr = fn(T, u); SPK.end(); check(T, S[0] + '_' + i, rr); });
    else check(T, S[0], r);
  }
  for (const [t2, type, who, v] of SceneCollision.log) ev.push([t2, '', type, who, '', v]); SceneCollision.log.length = 0;
  for (const k in still) { const St = still[k]; if (St.t1 - St.t > 1.5 && St.max < .015 && St.ymax < .06) ev.push([St.t, St.id, 'STILL', St.who, '', St.t1 - St.t]); }
  return ev;
};
// ---------------------------------------------------------------- frame
const resetFrame = () => {
  for (const a of ALL) { a.root.visible = false; a.used = false; a.freezeAt = undefined; a.root.rotation.set(0, 0, 0); a.motion = undefined; a.noCollide = false; a.live = {}; }
  K.face = null; EL.scarf = true; EL.mugIn = null;
  PUFF.begin(); SPK.begin();
  if (globalThis.c11ResetSky) c11ResetSky(); if (globalThis.c11ResetPark) c11ResetPark(); if (globalThis.c11ResetPark2) c11ResetPark2();
};
function poseAll(T, r) {
  SceneCollision.beginFrame(); MOTION.begin(); for (const a of ALL) if (a.root.visible) MOTION.pose(a, a.freezeAt ?? T);
  SceneCollision.enforce(T, Object.assign({ shot: r.id }, r.collision || {}));
}
window.renderFrame = T => {
  cache.clear();
  const S = SHOTS.find(s => T >= s[1] - 1e-6 && T < s[2] - 1e-6) || SHOTS[SHOTS.length - 1], u = T - S[1];
  resetFrame();
  const r = (SH[S[0]] || SH._stub)(T, u); r.id = S[0];
  SPK.end();
  for (const k in SETS) SETS[k].visible = r.set === k || (r.also || []).includes(k);
  if (r.set === 'void') { scene.background = hex('#1a1c22'); scene.fog = null; }
  poseAll(T, r);
  if (r.post) r.post(T);
  PUFF.ink(); tkInk2Tick(T);
  grade(T, r.speed || 0);
  if (r.after) r.after(T);
  if (!r.noFinish) finishFx(g, T);
  paperFx(g, T, r.set === 'void' ? .6 : 1);
};
window.renderFrame(0); window.DUR = 62.47; window.READY = true;
}
