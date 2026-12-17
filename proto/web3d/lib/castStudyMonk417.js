// Paired cast study for monk_crush (STUDIO417 "Every cast member gets a hero-quality build"); a variant of lib/castStudy417.js (that one
// stays for the Tartarus cast): Kirito here is the MAIN model actor417('K') (characters/protagonist417.js), wrapped in a tkActor so the same
// keys drive both. Same ground plane, same camera distance, identical light; intentional height differences stay.
//   seconds 0/1/2/3 front, three-quarter, profile, back (both); 4/5/6 candidate close-ups neutral, intent, recoil; 7-9 walk, stop, turn (both).
//   cfg: { make: home => actor, poses: { neutral, intent, recoil, cadence, stride, walkBase }, face: (a, state, t) => void, head: a => world head,
//          height: m, dur: s, extra: (t, K, C) => true if it rendered frame t itself (seconds >= 10: the film's own poses) }
// Stage: a dark polished plank floor and a plaster wall with a paper screen (the temple's materials, neutral enough for silhouettes).
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
function monkKirito417(home) {   // Kirito's main model on the shared rig (tkActor wrapper); K.face = a face417 state word
  const K = tkActor(o => { const x = actor417('K', false, () => K.face || 'idle'); Object.assign(o, x.o); return (J, t) => { if (K.seat) kiritoSeat417(J); x.poseVisual(J, t);
    if (K.seat) for (const [s, sd] of [['L', 1], ['R', -1]]) { const d = J['an' + s].clone().sub(J['kn' + s]); d.z = 0; place(o['ft' + s], J['an' + s], mul(Rz(Math.atan2(d.y, d.x)), Rx(-sd * .5))); }
    return J; }; }, { id: 'K', home });
  K.face = 'idle'; K.seat = false; return K;
}
function monkKiritoRobe417(home) {   // Kirito in his c01 novice robe (characters/kirito_robe417.js, include it and src/animation/Robe417.js); K.pose(t) -> world J
  const K = { id: 'K', face: 'idle', seat: false, root: new THREE.Group(), scale: 1 };
  HOME.K = [home[0].clone(), home[1]]; K.root.position.copy(home[0]);
  K.KR = kiritoRobe417(() => K.face, { legs: () => K.seat ? 'cross' : 'stand' });
  K.pose = t => { HOME.K[0].copy(K.root.position); const J = K.KR.draw(t); K.W = J; K.J = J; return J; };
  return K;
}
function monkStage417(w, h) {   // the study stage + the hall417 light rig; returns the grade (compose417)
  K_BLIND = false; K_BAND = false; CALM = 1;
  scene.background = hex('#1d1a18'); scene.fog = new THREE.Fog(hex('#1d1a18'), 14, 30);
  const planks = texCanvas(1024, 1024, (c, W, H) => { const r = rng(4171); c.fillStyle = '#e0d8cc'; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 8; i++) { const y = i * H / 8; c.fillStyle = `rgba(0,0,0,${.04 + r() * .08})`; c.fillRect(0, y, W, H / 8);
      for (let k = 0; k < 40; k++) { c.strokeStyle = `rgba(40,24,12,${.05 + r() * .08})`; c.lineWidth = 1 + r() * 2; c.beginPath(); const yy = y + r() * H / 8; c.moveTo(0, yy); c.bezierCurveTo(W * .3, yy + (r() - .5) * 8, W * .6, yy + (r() - .5) * 8, W, yy + (r() - .5) * 6); c.stroke(); }
      c.fillStyle = 'rgba(20,10,4,.6)'; c.fillRect(0, y, W, 3); const x = r() * W; c.fillRect(x, y, 3, H / 8); }
    for (let i = 0; i < 30; i++) { const x = r() * W, y = r() * H, g = c.createRadialGradient(x, y, 0, x, y, 30 + r() * 60); g.addColorStop(0, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); } });
  planks.wrapS = planks.wrapT = THREE.RepeatWrapping; planks.repeat.set(5, 5);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), cel417('#7a5a40', '#3a2618', '#5a3f2b', 0, planks)); fl.receiveShadow = true; scene.add(fl);
  const plaster = texCanvas(512, 512, (c, W, H) => { const r = rng(4172); c.fillStyle = '#ece7de'; c.fillRect(0, 0, W, H); for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(${r() < .5 ? '0,0,0' : '255,255,255'},${r() * .06})`; c.fillRect(r() * W, r() * H, 2 + r() * 3, 2 + r() * 3); } });
  plaster.wrapS = plaster.wrapT = THREE.RepeatWrapping; plaster.repeat.set(6, 2);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(30, 8), cel417('#b9ad9b', '#5e5547', '#8a7f6f', 0, plaster)); wall.position.set(0, 4.5, 4); wall.rotation.x = Math.PI / 2; wall.rotation.y = Math.PI; wall.receiveShadow = true; scene.add(wall);
  const shoji = texCanvas(512, 512, (c, W, H) => { c.fillStyle = '#f3ecdc'; c.fillRect(0, 0, W, H); c.fillStyle = '#4a3020'; for (let i = 0; i <= 4; i++) c.fillRect(i * (W - 14) / 4, 0, 14, H); for (let j = 0; j <= 6; j++) c.fillRect(0, j * (H - 12) / 6, W, 12); });
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.6), cel417('#d8cfbd', '#7d7464', null, 0, shoji)); sh.position.set(-2.6, 4.48, 1.5); sh.rotation.x = Math.PI / 2; sh.rotation.y = Math.PI; scene.add(sh);
  const beam = new THREE.Mesh(new THREE.BoxGeometry(30, .2, .25), cel417('#4a3020', '#1e120a', null, 0)); beam.position.set(0, 4.4, .12); scene.add(beam);
  scene.add(new THREE.HemisphereLight(0xc9daff, 0x696887, .69));   // the hall417 rig: sky fill + one hard sun + a cool back light (same as castStudy417)
  const key = new THREE.DirectionalLight(0xfff3e6, 1.64); key.position.set(-4, -6, 8); key.target.position.set(0, 0, 1); key.castShadow = true;
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: .5, far: 30 }); key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0004; scene.add(key, key.target);
  const rim = new THREE.DirectionalLight(0xb8d0ff, .9); rim.position.set(5, 6, 4); scene.add(rim);
  return compose417(w, h);
}
function castStudyMonk417(cfg) {
  const w = globalThis.testFilm ? 960 : 1280, h = w * 9 / 16;
  gl.setSize(w, h, false); cv.width = w; cv.height = h;
  const grade = monkStage417(w, h); globalThis.STUDY_GRADE = grade;
  const H = cfg.height || 1.75, sep = Math.max(.75, .45 + H * .32);
  const yawFor = t => t < 1 ? -Math.PI / 2 : t < 2 ? -Math.PI / 2 + .8 : t < 3 ? 0 : t < 4 ? Math.PI / 2 : -Math.PI / 2;
  const K = cfg.robeKirito ? monkKiritoRobe417([V3(-sep, 0, 0), -Math.PI / 2]) : monkKirito417([V3(-sep, 0, 0), -Math.PI / 2]);
  const C = cfg.make([V3(sep, 0, 0), -Math.PI / 2]);
  const stand = tkAt(0), walkStart = 7.0;
  const keysFor = (a, extra) => {
    const neutral = extra.neutral || stand;
    const k = [[0, { ...neutral, yaw: 0 }], [3.99, { ...neutral, yaw: 0 }]];
    k.push([4.0, { ...neutral }], [4.95, { ...neutral }], [5.12, { ...(extra.intent || neutral) }, 'snap'], [5.95, { ...(extra.intent || neutral) }], [6.08, { ...(extra.recoil || neutral) }, 'snap'], [6.95, { ...(extra.recoil || neutral), idle: 1 }]);
    k.push([walkStart - .02, { ...neutral }]);
    for (const [tt, p, e] of tkWalk(walkStart, 0, 4, .34 * (extra.stride || 1), .3 * (extra.cadence || 1), extra.walkBase || {})) k.push([tt, p, e]);
    const xe = 4 * .34 * (extra.stride || 1), tEnd = walkStart + 4 * .3 * (extra.cadence || 1);
    k.push([tEnd + .25, tkAt(xe, { ...(extra.walkBase || {}), lean: -.04, hp: .05 }), 'back']);
    k.push([tEnd + .5, tkAtYaw(xe, .8, { ...(extra.walkBase || {}), LF: [xe - .02, .13], RF: [xe + .07, -.08], twist: .2, hyw: .35 })]);
    k.push([tEnd + .85, tkAtYaw(xe, 1.57, { ...(extra.walkBase || {}), LF: [xe - .1, 0], RF: [xe + .1, 0], hyw: .1 }), 'back']);
    k.push([10, tkAtYaw(xe, 1.57, { ...(extra.walkBase || {}), LF: [xe - .1, 0], RF: [xe + .1, 0] })]);
    return k;
  };
  KEYS.K = keysFor(K, {}); KEYS[C.id] = keysFor(C, cfg.poses || {});
  const setHomes = t => { const y = t < 4 ? yawFor(t) : t < walkStart ? -Math.PI / 2 + .35 : 0;
    HOME.K[1] = y; HOME[C.id][1] = y; K.root.position.set(-sep, t >= walkStart ? 1.0 : 0, 0); C.root.position.set(sep * (t >= walkStart ? 0 : 1), t >= walkStart ? -.6 : 0, 0); };
  window.renderFrame = t => {
    cache.clear();
    if (cfg.extra && t >= 10 && cfg.extra(t, K, C, grade)) return;
    setHomes(t);
    const st = t < 5 ? 'neutral' : t < 6 ? 'intent' : t < 7 ? 'recoil' : 'neutral';
    K.face = t >= 5 && t < 6 ? 'angry' : t >= 6 && t < 7 ? 'surprised' : 'idle';
    cfg.face && cfg.face(C, st, t);
    const KW = K.pose ? K.pose(t) : tkPose(K, t), CW = tkPose(C, t);
    if (t < 4) look(V3(0, -2.4 - H * 1.25, H * .6), V3(0, 0, H * .5), 32);
    else if (t < 7) { const hc = cfg.head ? cfg.head(C, CW) : CW.hc; const side = t < 5 ? .55 : t < 6 ? .25 : -.35;
      const k = C.scale || 1; look(hc.clone().add(ap(CW.Mh, 1.3 * k, side * k, .03 * k)), hc.clone().add(V3(0, 0, -.06 * k)), 40); }
    else { const mx = (KW.hip.x + CW.hip.x) / 2; look(V3(mx + .2, -3.2 - H * 1.1, H * .55), V3(mx, .2, H * .48), 32); }
    grade(t, 0);
  };
  window.renderFrame(0); window.DUR = cfg.dur || 10; window.READY = true;
  return { K, C };
}
