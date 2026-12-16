// Paired cast study for the Tartarus cast (STUDIO417 "Every cast member gets a hero-quality build").
// A cast scene includes its character file, then calls castStudy417({...}). Kirito (jumpsuit_417, year 100) and the candidate stand on the
// same ground plane at the same camera distance under identical light; intentional height differences stay.
//   seconds 0/1/2/3 front, three-quarter, profile, back (both); 4/5/6 candidate close-ups neutral, intent, recoil; 7-9 walk, stop, turn (both).
//   castStudy417({ make: home => actor, poses: { neutral, intent, recoil } (P keys), face: (a, state, t) => void, head: a => world head point, height: m })
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include characters/kirito_jumpsuit417.js
function castStudy417(cfg) {
  const w = globalThis.testFilm ? 960 : 1280, h = w * 9 / 16;
  gl.setSize(w, h, false); cv.width = w; cv.height = h;
  K_BLIND = false; K_BAND = false; CALM = 1;
  scene.background = hex('#1a1d24'); scene.fog = new THREE.Fog(hex('#1a1d24'), 14, 30);
  // stage: worn steel deck and a grey bulkhead (neutral, so silhouettes and ink read)
  const deck = tkPlate('#5b616b', 5, { chips: 90 }); deck.wrapS = deck.wrapT = THREE.RepeatWrapping; deck.repeat.set(6, 6);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), cel417('#8b919b', '#3c414b', '#626872', 0, deck)); fl.receiveShadow = true; scene.add(fl);
  const wallT = tkPlate('#6b717b', 6, { rivets: [[.1, .1], [.9, .1], [.1, .9], [.9, .9]] }); wallT.wrapS = wallT.wrapT = THREE.RepeatWrapping; wallT.repeat.set(8, 2);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(30, 8), cel417('#7d838d', '#3a3f48', '#5a606a', 0, wallT)); wall.position.set(0, 4.5, 4); wall.rotation.x = Math.PI / 2; wall.rotation.y = Math.PI; wall.receiveShadow = true; scene.add(wall);
  scene.add(new THREE.HemisphereLight(0xc9daff, 0x696887, .69));   // the hall417 rig: sky fill + one hard sun + a cool back light
  const key = new THREE.DirectionalLight(0xfff3e6, 1.64); key.position.set(-4, -6, 8); key.target.position.set(0, 0, 1); key.castShadow = true;
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: .5, far: 30 }); key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0004; scene.add(key, key.target);
  const rim = new THREE.DirectionalLight(0xb8d0ff, .9); rim.position.set(5, 6, 4); scene.add(rim);
  const grade = compose417(w, h);
  const H = cfg.height || 1.75, sep = Math.max(.75, .45 + H * .32);
  const yawFor = t => t < 1 ? -Math.PI / 2 : t < 2 ? -Math.PI / 2 + .8 : t < 3 ? 0 : t < 4 ? Math.PI / 2 : -Math.PI / 2;
  const K = kiritoJumpsuit417({ home: [V3(-sep, 0, 0), -Math.PI / 2], ...(cfg.kirito || {}) });   // cfg.kirito: { wear, build } for the chunk's Kirito
  const C = cfg.make([V3(sep, 0, 0), -Math.PI / 2]);
  // keys: turnaround (0-4), close-up poses (4-7), walk 7-8.2, stop, turn 8.6-9.6 (feet step around)
  const stand = tkAt(0), walkStart = 7.0;
  const keysFor = (a, extra) => {
    const neutral = extra.neutral || stand;
    const k = [[0, { ...neutral, yaw: 0 }], [3.99, { ...neutral, yaw: 0 }]];
    k.push([4.0, { ...neutral }], [4.95, { ...neutral }], [5.12, { ...(extra.intent || neutral) }, 'snap'], [5.95, { ...(extra.intent || neutral) }], [6.08, { ...(extra.recoil || neutral) }, 'snap'], [6.95, { ...(extra.recoil || neutral), idle: 1 }]);
    k.push([walkStart - .02, { ...neutral }]);
    for (const [tt, p, e] of tkWalk(walkStart, 0, 4, .34 * (extra.stride || 1), .3 * (extra.cadence || 1), extra.walkBase || {})) k.push([tt, p, e]);
    const xe = 4 * .34 * (extra.stride || 1), tEnd = walkStart + 4 * .3 * (extra.cadence || 1);
    k.push([tEnd + .25, tkAt(xe, { ...(extra.walkBase || {}), lean: -.04, hp: .05 })]);
    k.push([tEnd + .5, tkAtYaw(xe, .8, { ...(extra.walkBase || {}), LF: [xe - .02, .13], RF: [xe + .07, -.08], twist: .2, hyw: .35 })]);
    k.push([tEnd + .85, tkAtYaw(xe, 1.57, { ...(extra.walkBase || {}), LF: [xe - .1, 0], RF: [xe + .1, 0], hyw: .1 }), 'out']);
    k.push([10, tkAtYaw(xe, 1.57, { ...(extra.walkBase || {}), LF: [xe - .1, 0], RF: [xe + .1, 0] })]);
    return k;
  };
  KEYS.K = keysFor(K, {}); KEYS[C.id] = keysFor(C, cfg.poses || {});
  // turnaround yaw lives in HOME (cuts per second), walk heads +x (screen right) for both
  const setHomes = t => { const y = t < 4 ? yawFor(t) : t < walkStart ? -Math.PI / 2 + .35 : 0;
    HOME.K[1] = y; HOME[C.id][1] = y; K.root.position.set(-sep, t >= walkStart ? 1.0 : 0, 0); C.root.position.set(sep * (t >= walkStart ? 0 : 1), t >= walkStart ? -.6 : 0, 0); };
  window.renderFrame = t => {
    cache.clear(); setHomes(t);
    const st = t < 5 ? 'neutral' : t < 6 ? 'intent' : t < 7 ? 'recoil' : 'neutral';
    K.face = t >= 5 && t < 6 ? 'angry' : t >= 6 && t < 7 ? 'surprised' : 'idle';
    cfg.face && cfg.face(C, st, t);
    const KW = tkPose(K, t), CW = tkPose(C, t);
    if (t < 4) look(V3(0, -2.4 - H * 1.25, H * .6), V3(0, 0, H * .5), 32);
    else if (t < 7) { const hc = cfg.head ? cfg.head(C, CW) : CW.hc; const side = t < 5 ? .55 : t < 6 ? .25 : -.35;
      const k = C.scale || 1; look(hc.clone().add(ap(CW.Mh, 1.3 * k, side * k, .03 * k)), hc.clone().add(V3(0, 0, -.06 * k)), 40); }
    else { const mx = (KW.hip.x + CW.hip.x) / 2; look(V3(mx + .2, -3.2 - H * 1.1, H * .55), V3(mx, .2, H * .48), 32); }
    grade(t, 0);
  };
  window.renderFrame(0); window.DUR = 10; window.READY = true;
  return { K, C };
}
