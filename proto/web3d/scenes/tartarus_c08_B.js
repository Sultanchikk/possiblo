// tartarus c08 block B (included by scenes/tartarus_c08.js): the workshop plan s006-s013.
// Marks (sets/junk_corner.js): planning table centre (.2, 2.2), top z .75, radius .7; the hologram anchor JC.holo0 (.2, 2.2, 1.55);
// crates (seat tops): kael (-1.3, 1.85, .6), kirito (-.45, 1.2, .5), lyra (.95, 1.2, .5), Nox's empty crate (1.3, 2.48, .45);
// the back wall y 4.25 (bench), side wall x -4.55 (porthole at y -1.2), open side +X (railing x 5.2), ceiling 3.9; the pull-up pipe (-2.6, 3.3, 2.22).
// Holograms are light: hands touch them (contact lines, bends) but nothing collides with them.
// ---------------------------------------------------------------- props for this block
// the tally tape on the table edge: forty bundles of five (forty years of study)
const tape40T = texCanvas(1024, 64, (c, w2, h2) => { c.fillStyle = '#d8d0b8'; c.fillRect(0, 0, w2, h2); c.strokeStyle = '#1a1a1a'; c.lineWidth = 2.4; c.lineCap = 'round'; const r = rng(44);
  for (let b = 0; b < 40; b++) { const x0 = 10 + b * 25; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(x0 + k * 4.4 + (r() - .5), 14); c.lineTo(x0 + k * 4.4 + (r() - .5) * 2, 50); c.stroke(); } c.beginPath(); c.moveTo(x0 - 3, 46); c.lineTo(x0 + 17, 18); c.stroke(); } });
const TAPE40 = new THREE.Mesh(new THREE.CylinderGeometry(.728, .728, .05, 60, 1, true, -1.6, 3.2).rotateX(Math.PI / 2), cel417('#ffffff', '#606060', null, 0, tape40T)); TAPE40.position.set(.2, 2.2, .725); TAPE40.rotation.z = -Math.PI / 2 - .2; JC.root.add(TAPE40);
// Kael's stylus
const STYLUS = M(new THREE.CylinderGeometry(.006, .004, .16, 8).rotateX(Math.PI / 2), PM('#c8ccd2', '#4c525c', null, .9), .0015); STYLUS.visible = false; scene.add(STYLUS);
const STIP = new THREE.Mesh(new THREE.SphereGeometry(.009, 8, 6), holoM(1, 0xffffff)); STIP.layers.enable(2); STYLUS.add(STIP); STIP.position.z = -.08;
// the s009 bay: a wire box round the ship, the three junk sources (a pile, a broken loader, a scrapped drone) as dim holograms
const BAYW = new THREE.Group(); HSP.add(BAYW); BAYW.visible = false;
{ const bx = new THREE.Mesh(new THREE.BoxGeometry(6.4, 4.4, 2.6).translate(0, 0, 1.3), holoM(0)); bx.material.visible = false; BAYW.add(bx); const bl = new THREE.LineSegments(new THREE.EdgesGeometry(bx.geometry), holoL(.55)); BAYW.add(bl);
  const lb = holoPlane(labelTex('BAY 7-C  (DISUSED)'), 1.6, .4, .8); lb.position.set(0, 2.25, 2.85); lb.rotation.x = Math.PI / 2; BAYW.add(lb); }
const SRC = { pile: new THREE.Group(), loader: new THREE.Group(), drone: new THREE.Group() };
for (const g2 of Object.values(SRC)) { HSP.add(g2); g2.visible = false; }
{ const r = rng(71); for (let i = 0; i < 9; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(.4 + r() * .7, .3 + r() * .5, .1 + r() * .3), holoM(.06)); b.position.set((r() - .5) * 1.2, (r() - .5) * 1.0, r() * .5); b.rotation.set(r(), r(), r()); SRC.pile.add(b); wireOf(b, .5); }
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.4, .9, .9).translate(0, 0, .55), holoM(.06)); SRC.loader.add(body); wireOf(body, .5); for (const sd of [-1, 1]) { const f = new THREE.Mesh(new THREE.BoxGeometry(.9, .08, .05).translate(.95, sd * .3, .1), holoM(.06)); SRC.loader.add(f); wireOf(f, .5); }
  const sph = new THREE.Mesh(new THREE.SphereGeometry(.55, 12, 8), holoM(.06)); SRC.drone.add(sph); wireOf(sph, .45); for (const sd of [-1, 1]) { const fin = new THREE.Mesh(new THREE.BoxGeometry(.5, .04, .4), holoM(.06)); fin.position.set(0, sd * .6, 0); SRC.drone.add(fin); wireOf(fin, .5); } }
SRC.pile.position.set(-6.5, -3.2, 0); SRC.loader.position.set(6.2, -2.8, 0); SRC.drone.position.set(1.2, 1.5, 5.2);
// the hologram corridor laid over the workshop (s013): frames along +X at y ~1.0, the hangar door outline at the far end; red guard dots in the path
const HCOR = new THREE.Group(); scene.add(HCOR); HCOR.visible = false; const HC_Y = .95, HC_W = .75, HC_H = 2.3;
{ for (let x = -3.6; x <= 4.4; x += .6) { const P = [V3(x, HC_Y - HC_W, 0), V3(x, HC_Y - HC_W, HC_H), V3(x, HC_Y + HC_W, HC_H), V3(x, HC_Y + HC_W, 0)]; HCOR.add(lineOf(P, .35)); }
  for (const [y, z] of [[-1, 0], [-1, 1], [1, 1], [1, 0]]) HCOR.add(lineOf([V3(-3.6, HC_Y + y * HC_W, z * HC_H), V3(4.4, HC_Y + y * HC_W, z * HC_H)], .5));
  const door = [V3(4.5, HC_Y - .6, 0), V3(4.5, HC_Y - .6, 2.0), V3(4.5, HC_Y + .6, 2.0), V3(4.5, HC_Y + .6, 0)]; HCOR.add(lineOf(door, .95, 0xffffff)); HCOR.add(lineOf([V3(4.5, HC_Y, 0), V3(4.5, HC_Y, 2.0)], .7, 0xffffff));
  const dl = holoPlane(labelTex('HANGAR'), .9, .22, .95); dl.position.set(4.48, HC_Y, 2.25); dl.rotation.set(Math.PI / 2, -Math.PI / 2, 0); HCOR.add(dl); }
const HDOTS = [0, 1, 2, 3].map(i => { const d = new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8), holoM(1, 0xff5a4a)); d.layers.enable(2); HCOR.add(d); return d; });
// ---------------------------------------------------------------- helpers
const kaelSit = (e = {}) => sitP(SEAT.kael.z, KA.scale, { lean: .2, hp: .15, LF: [.36, .14], RF: [.36, -.14], ...e });
const lyraSit = (e = {}) => sitP(SEAT.lyra.z, LY.scale, e);
const kSit = (e = {}) => sitP(SEAT.kirito.z, 1, { RH: [.3, -.18, .6], LH: [.3, .18, .58], ...e });
const seatAt = (a, k, yaw, keys) => use(a, SEAT[k].x, SEAT[k].y, yaw ?? seatYaw(k), keys);
const lyLive = (T, extra = {}) => { LY.live = { open: mouthOpen('lyra', T), blink: blinkAt(T, 4), ...extra }; };
const kaLive = (T, extra = {}) => { KA.live = { open: mouthOpen('kael', T), blink: blinkAt(T, 2), ...extra }; };
RESETS.push(() => { STYLUS.visible = false; BAYW.visible = false; for (const g2 of Object.values(SRC)) g2.visible = false; HCOR.visible = false; GHOSTB.root.visible = false; HGRID.position.z = -2.2; TAPE40.visible = true;
  for (const [k, p] of Object.entries(SHIP_PARTS)) { p.position.set(0, 0, 0); p.visible = true; } for (const d of HSHIP_BIG.userData.decals) d.visible = true; HSHIP_BIG.scale.setScalar(1); HSHIP_BIG.position.set(0, 0, 0); HSHIP_BIG.rotation.set(0, 0, 0);
  HSHIP_TOY.position.set(0, 0, 0); HSHIP_TOY.rotation.set(0, 0, 0); HSHIP_TOY.scale.setScalar(1); STN.cont(0, 0); patrolSet(0, { show: () => false }); STN.routes(0, 0); STN.corr(1, .25); SPH.scale.setScalar(1); });
// ---------------------------------------------------------------- s006 (11.22-14.36) top-down on the table, crane down: Lyra sets Nox's cube down, the station blooms; she spins it and dives down a corridor
SH.c08_s006 = (T, u) => {
  JC.light(T, { holo: .2 + .8 * ss((u - .7) / .4), lamp: .9 });
  const tSet = .45, tBloom = .7, tSpin = 1.5, cubeP = V3(.2, 2.2, TOP + .04);
  // Lyra reaches in and sets the cube on the emitter ring; then one finger on the ring of the station to spin it
  const ringPt = a => stnW(V3(Math.cos(a) * (RING_R + .04), Math.sin(a) * (RING_R + .04), 0));
  const spin = u < tSpin ? 0 : 1.6 * eo((u - tSpin) / 1.2);
  holoAtTable(.5 * ss((u - tBloom) / .45) + .001, 0); STN.rotation.set(.32 * eio(clamp((u - .2) / 2.2, 0, 1)), 0, -.6 + spin); STN.corr(ss((u - tBloom) / 1.4), .15);
  const fingerA = -1.25 - .6;   // the ring point nearest Lyra (in station space)
  const lySet = lyraSit({ lean: .35, hp: .25, wR: wtgt(LY, cubeP.clone().add(V3(.02, -.02, .05))), cR: .85, LH: [.3, .2, .58] });
  const lyRest = lyraSit({ lean: .22, hp: .2, RH: [.32, -.15, .62], LH: [.3, .2, .58], cR: .5 });
  const lyTouch = q => lyraSit({ lean: .3, hp: .25, wR: wtgt(LY, ringPt(fingerA + spin * q).clone().add(V3(0, 0, .01))), cR: .55, wfR: -.2, LH: [.3, .2, .58] });
  seatAt(LY, 'lyra', null, [[0, lyRest], [tSet - .1, lySet, 'io'], [tSet + .25, lySet], [tSet + .55, lyRest, 'io'], [tSpin - .15, lyTouch(0), 'io'], [tSpin + .6, lyTouch(.6), 'io'], [tSpin + 1.2, lyTouch(1), 'io'], [tSpin + 1.5, lyRest, 'io']]);
  LY.face = 'normal, level, dash'; lyLive(T);
  seatAt(KA, 'kael', null, lifeKeys(t => kaelSit({ lean: .32 + .03 * t, hp: .3, LH: [.28, .14, .62], RH: [.28, -.14, .62], cL: .8, cR: .8 }), 3)); KA.face = 'normal, level, grim'; kaLive(T, { gaze: [.1, -.25] });
  use(K, -.35, 3.25, yawTo(V3(-.35, 3.25, 0), TB), [[0, standP({ hz: .9, hp: .18, LH: [.02, .21, .74], RH: [.02, -.21, .74], cL: .4, cR: .4 })], [1.6, standP({ hz: .9, hp: .2, hyw: .08, LH: [.02, .21, .74], RH: [.02, -.21, .74], cL: .4, cR: .4 }), 'io']]);
  K.face = 'normal, level, dash';
  // camera: top-down on the table, crane down and round to a three-quarter view; the last .3 s dives into the hologram
  const cr = eio(clamp((u - .2) / 2.2, 0, 1)), dive = ei((u - 2.8) / .34);
  const camP = lv(V3(.25, 2.05, 4.5), V3(.95, -.25, 1.75), cr).lerp(stnW(V3(Math.cos(.4) * RING_R, Math.sin(.4) * RING_R, .02)), .92 * dive);
  lookF(camP, lv(V3(.2, 2.2, .7), V3(.15, 2.25, 1.35), cr).lerp(stnW(V3(Math.cos(.9) * RING_R, Math.sin(.9) * RING_R, 0)), dive), 31 + 6 * cr);
  return { set: 'junk', collision: { allowCollisionPairs: [['LY.handR', 'K.head']] },
    post: () => { CUBE.visible = true; if (u < tSet + .15) CUBE.position.copy(LY.W.wrR).add(V3(0, 0, -.04)); else CUBE.position.copy(cubeP); CUBE.rotation.z = u > tBloom ? (T - 11.9) * .8 : 0; CUBE.light.intensity = 1 + 4 * ss((u - tBloom) / .3); },
    after: () => { if (u > tBloom && u < tBloom + .3) { const c = proj(JC.holo0); hitSpark(c[0], c[1], u - tBloom, .65, 9); } holoGlow(.35); speedLines(dive, w / 2, h / 2, 6, '200,250,255'); flashW(dive * dive * .6, '210,250,255'); } };
};
// ---------------------------------------------------------------- s007 (14.36-15.88) POV dive through the outline corridors, faster and faster; each lights white as we pass
SH.c08_s007 = (T, u) => {
  TUN.visible = true; STN.visible = false;
  const s = .03 + .9 * (u / 1.52) ** 1.7, p = HS0.clone().add(TPATH.getPointAt(Math.min(s, .999))), a = HS0.clone().add(TPATH.getPointAt(Math.min(s + .02, 1)));
  lookF(p, a, 30 - 4 * (u / 1.52));
  return { set: 'holo', speed: .6 + .4 * u, post: () => tunLight(s),
    after: () => { holoGlow(.5); speedLines(.4 + .6 * u / 1.52, w / 2, h / 2, Math.floor(u * 10), '200,250,255');
      const e = ss((u - 1.3) / .22); if (e > 0) { const r2 = (8 + 60 * e) * PX; g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, r2 * 3); gr.addColorStop(0, `rgba(255,255,255,${e})`); gr.addColorStop(1, 'rgba(120,240,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.restore(); } } };
};
// ---------------------------------------------------------------- s008 (15.88-17.38) close on Kael's long fingers: he drags the red routes, the dots march; he flicks one off the map
SH.c08_s008 = (T, u) => {
  JC.light(T, { holo: 1, lamp: .6 });
  holoAtTable(.5, .0); STN.rotation.set(.2, 0, 2.35); STN.corr(1, .3);
  const draw = ss(u / .9), tFlick = Math.min(1.15, wt('rotation', 15.88) - 15.88 + .1);
  STN.routes(T, draw, 1, u - tFlick);
  const R0 = ROUTES[0], tipAt = q => stnW(R0.cv2.getPointAt(q % 1)).add(V3(0, 0, .03));
  const dotW = () => stnW(STN.dot(1).position.clone());
  const tip = tipAt(.05 + .9 * draw);
  seatAt(KA, 'kael', null, [[0, kaelSit({ lean: .42, hp: .4, wR: wtgt(KA, tip.clone().add(V3(0, 0, .07))), cR: .9, wfR: .3, LH: [.32, .16, .7], cL: .6 })]]);
  // the flick: the left hand comes in, the fingernail snaps out at the dot
  const dW = stnW(ROUTES[0].cv2.getPointAt(((tFlick) * (.09) + .5) % 1)).add(V3(0, 0, .03));
  KEYS.KA.push([tFlick - .3, kaelSit({ lean: .42, hp: .4, wR: wtgt(KA, tipAt(.95).add(V3(0, 0, .07))), cR: .9, wL: wtgt(KA, dW.clone().add(V3(-.06, -.04, .06))), cL: .75 }), 'io'], [tFlick, kaelSit({ lean: .42, hp: .4, wR: wtgt(KA, tipAt(.95).add(V3(0, 0, .07))), cR: .9, wL: wtgt(KA, dW.clone().add(V3(.04, .03, .04))), cL: .3, wfL: .6 }), 'snap'], [tFlick + .4, kaelSit({ lean: .4, hp: .35, wR: wtgt(KA, tipAt(.95).add(V3(0, 0, .07))), cR: .9, LH: [.32, .16, .7], cL: .6 }), 'io']);
  KA.face = 'normal, level, grim'; kaLive(T, { gaze: [.1, -.35] });
  const cP = tip.clone().lerp(dW, .4);
  lookF(cP.clone().add(V3(.95, -.85, .38)), cP.clone().add(V3(-.15, .05, .08)), 34);
  return { set: 'junk', collision: {},
    post: () => { STYLUS.visible = true; STYLUS.position.copy(KA.W.wrR).lerp(tip, .55); STYLUS.lookAt(tip); },
    after: () => { holoGlow(.4);
      const T0 = [['02:00', .2], ['04:30', .55], ['07:15', .85]]; T0.forEach(([tx, q], i) => { const a = ss((u - .25 - i * .22) / .25); if (a <= 0) return; const c = proj(stnW(ROUTES[i].cv2.getPointAt(q)).add(V3(0, 0, .09))); chalk(tx, c[0] / w, c[1] / h, 46, a, -.05); });
      const q = u - tFlick; if (q > 0 && q < .14) { const c = proj(dW); hitSpark(c[0], c[1], q, .65, 8); }
      whipSide(ss((u - 1.36) / .14), 1); } };
};
// ---------------------------------------------------------------- s009 (17.38-23.93) hologram bay, slow orbit: the ship builds itself piece by piece from junk; "RATED 20 G"; the doodle last
SH.c08_s009 = (T, u) => {
  STN.visible = false; BAYW.visible = true; HGRID.position.z = -.02; GHOSTB.root.visible = true; GHOSTB.root.scale.setScalar(.5); HSHIP_BIG.visible = true; HSHIP_BIG.scale.setScalar(.5);
  const tTwenty = wt('twenty', 17.38) - 17.38;
  // part flights: [part, source group, t0, t1]
  const FL = [['hull', SRC.pile, .4, 2.0], ['engL', SRC.loader, 2.1, 2.9], ['engR', SRC.loader, 2.6, 3.4], ['cock', SRC.drone, 3.5, 4.3]];
  for (const [k, src, t0, t1] of FL) { const P = SHIP_PARTS[k], q = clamp((u - t0) / (t1 - t0), 0, 1), e = eio(q); src.visible = u < t1 + .4; src.children.forEach(m => { if (m.material) m.material.opacity = .06 * (1 - q); });
    const from = src.position.clone().divideScalar(.5); P.visible = u > t0 - .05; P.position.copy(from.multiplyScalar(1 - e)); P.rotation.set(1.2 * (1 - e), .8 * (1 - e), 1.5 * (1 - e)); }
  const tDood = 5.4; for (const d of HSHIP_BIG.userData.decals) d.visible = u > tDood;
  const a = .5 + .55 * (u / 6.55);
  lookF(HS0.clone().add(V3(Math.cos(a) * 7.4, Math.sin(a) * 7.4 - 1.2, 2.6 - .3 * u / 6.55)), HS0.clone().add(V3(0, 0, .9)), 31);
  return { set: 'holo',
    after: () => { holoGlow(.45);
      for (const [k, src, t0, t1] of FL) { const q = u - t1; if (q > 0 && q < .2) { const P = SHIP_PARTS[k]; const c = proj(P.getWorldPosition(V3()).add(V3(0, 0, 1))); hitSpark(c[0], c[1], q, .65, 10); } }
      const ch = ss((u - tTwenty + .1) / .5); if (ch > 0) { const c = proj(HS0.clone().add(V3(0, -2.6, .02))); chalk('RATED 20 G', c[0] / w, c[1] / h, 72, ch, -.04, ch); }
      if (u > tDood && u < tDood + .25) { const d = HSHIP_BIG.userData.decals[0]; if (d) { const c = proj(d.getWorldPosition(V3())); hitSpark(c[0], c[1], u - tDood, .65, 8); } }
      const out = ss((u - 6.25) / .3); whipSide(out, -1); flashW(out * .3, '210,250,255'); } };
};
// ---------------------------------------------------------------- s010 (23.93-25.43) low angle on Lyra: two pipes as flight sticks, a hard barrel roll; the hologram ship mirrors her
SH.c08_s010 = (T, u) => {
  JC.light(T, { holo: 1, lamp: .7 });
  const roll = eio(clamp((u - .3) / .75, 0, 1)), lp = SEAT.lyra;
  const stick = sd => lyraSit({ lean: .12 - .1 * Math.sin(roll * Math.PI), hp: -.05, LFz: .3 * Math.sin(roll * Math.PI), RFz: .3 * Math.sin(roll * Math.PI), LH: [.32, .2, .72 + (sd < 0 ? .12 : -.06) * Math.sin(roll * Math.PI * 2)], RH: [.32, -.2, .72 - (sd < 0 ? .12 : -.06) * Math.sin(roll * Math.PI * 2)], cL: 1, cR: 1, roll: .25 * Math.sin(roll * Math.PI * 2) });
  seatAt(LY, 'lyra', seatYaw('lyra') - .5 + roll * Math.PI * 2, [[0, stick(1)]]); LY.face = 'happy, raised, smirk'; lyLive(T);
  LY.root.position.z = .02 * Math.sin(roll * Math.PI);
  STN.visible = false;
  { const d = fwdOf(seatYaw('lyra') - 1.15); lookF(V3(lp.x, lp.y, .45).add(d.clone().multiplyScalar(1.6)), V3(lp.x, lp.y, 1.0).add(d.clone().multiplyScalar(.1)), 30); }
  return { set: 'junk', collision: { disableSeparation: true },
    post: () => { { const d = fwdOf(seatYaw('lyra') - 1.15); HSHIP_TOY.visible = true; HSHIP_TOY.scale.setScalar(.045); HSHIP_TOY.position.copy(LY.W.hc).add(V3(0, 0, .42)).add(d.clone().multiplyScalar(.35)); HSHIP_TOY.rotation.set(roll * Math.PI * 2, 0, seatYaw('lyra') + Math.PI / 2); }
      STICKS.forEach((s2, i) => { s2.visible = true; const wr = i ? LY.W.wrR : LY.W.wrL; s2.position.copy(wr).add(V3(0, 0, -.05)); s2.rotation.set(0, 0, 0); }); },
    after: () => { holoGlow(.35);
      const k = ss((u - .25) / .9); if (k > 0) { const c = proj(LY.W.hc), r = 140 * PX; g.save(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 3.5 * PX; g.setLineDash([16 * PX, 10 * PX]); g.beginPath(); for (let i = 0; i <= 60 * k; i++) { const a = i / 60 * Math.PI * 2 - Math.PI / 2; g.lineTo(c[0] + Math.cos(a) * r * 1.5, c[1] + Math.sin(a) * r * .8 + 30 * PX); } g.stroke(); g.restore(); }
      const out = ss((u - 1.2) / .3); if (out > 0) { smear(140 * PX * out, 0, 10); g.save(); g.fillStyle = `rgba(14,16,21,${.8 * out})`; g.fillRect(w * (1 - out), 0, w * out, h); g.restore(); } } };
};
// ---------------------------------------------------------------- s011 (25.43-27.36) Kael strips a rifle blindfolded in one motion and slams it back; the hologram weapons wall ticks off behind him
SH.c08_s011 = (T, u) => {
  JC.light(T, { holo: .6, lamp: .9 });
  const tSlam = Math.min(1.6, wt('station', 25.43) - 25.43 + .05), strip = ss(u / .55) * (1 - ss((u - .75) / (tSlam - .8)));
  const kp = SEAT.kael, ky = yawTo(kp, V3(.4, .4, 0));
  const hands = (k, slam = 0) => kaelSit({ lean: .3, hp: .05, LH: [.42 + .05 * k, .14 + .22 * k, .9 - .06 * slam], RH: [.42, -.12 - .18 * k, .9 - .06 * slam], cL: .9, cR: .9, wfL: .4 * k, wfR: -.4 * k });
  seatAt(KA, 'kael', ky, [[0, hands(0)], [.25, hands(.6), 'io'], [.55, hands(1), 'io'], [.85, hands(.4), 'io'], [tSlam - .05, hands(0), 'io'], [tSlam, hands(0, 1), 'snap'], [tSlam + .3, hands(0), 'io']]);
  KA.face = 'closed, level, grim'; kaLive(T);
  WALLW.visible = true; WALLW.position.set(kp.x - 1.25, kp.y + 1.6, 1.75); WALLW.rotation.z = ky - Math.PI / 2 + .2; wallTick(Math.floor(clamp(u / tSlam, 0, 1) * 18));
  // camera: medium push in; two rapid inserts on the hands (.3-.55, .75-.95)
  const ins = (u > .3 && u < .55) || (u > .78 && u < .98), push = ss(u / 1.93);
  const fwd = fwdOf(ky), hc = kp.clone().add(fwd.clone().multiplyScalar(.58)).add(V3(0, 0, .82));
  if (ins) lookF(hc.clone().add(fwd.clone().multiplyScalar(.85)).add(leftOf(ky).multiplyScalar(u < .6 ? .3 : -.3)).add(V3(0, 0, .22)), hc, 34);
  else lookF(kp.clone().add(fwd.clone().multiplyScalar(2.8 - .7 * push)).add(leftOf(ky).multiplyScalar(-.6)).add(V3(0, 0, 1.15)), kp.clone().add(fwd.clone().multiplyScalar(.35)).add(V3(0, 0, .95)), 30 + 5 * push);
  return { set: 'junk', collision: {},
    post: () => { RIFLE.visible = true; RIFLE.strip(strip); const m = KA.W.wrL.clone().lerp(KA.W.wrR, .5); RIFLE.position.copy(m).add(V3(0, 0, .04)); RIFLE.rotation.set(0, 0, ky + Math.PI / 2);
      BLIND.visible = true; BLIND.position.copy(KA.W.hc).add(V3(0, 0, .03 * KA.scale)); BLIND.rotation.set(0, 0, ky); { const r = R_HEAD * KA.scale; BLIND.scale.set(r * .66, r * .74, r); } },
    after: () => { holoGlow(.25);
      if (strip > .05) { g.save(); g.strokeStyle = `rgba(255,255,255,${.85 * strip})`; g.lineWidth = 2 * PX; g.setLineDash([6 * PX, 5 * PX]); for (const m of RIFLE.parts) { const a = proj(m.getWorldPosition(V3())), b = proj(RIFLE.localToWorld(m.userData.home.clone())); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); g.beginPath(); g.arc(a[0], a[1], 12 * PX, 0, 7); g.stroke(); } g.restore(); }
      const q = u - tSlam; if (q >= 0 && q < .07) { const c = proj(RIFLE.position); impactFrame(c[0], c[1], true, 23); } if (q > 0 && q < .2) { const c = proj(RIFLE.position); hitSpark(c[0], c[1], q, .65, 12); }
      whipSide(ss((u - 1.78) / .15), 1); } };
};
// ---------------------------------------------------------------- s012 (27.36-28.86) "And you?": both heads turn; he balances on one finger on the table edge, upside down
const TE = V3(.2 - .66 * Math.cos(.9), 2.2 + .66 * Math.sin(.9), TOP);   // the table edge point under his finger
SH.c08_s012 = (T, u) => {
  JC.light(T, { holo: .4, lamp: .95 });
  const tTurn = .25, wob = .03 * Math.sin(u * 7) * Math.exp(-u);
  const s = K.scale, P = TE.clone().add(V3(0, -.2 * s, 1.98 * s));
  use(K, P.x, P.y, 0, [[0, tkAt(0, { hz: .97, lean: 0, hp: -.2, LF: [0, .06], RF: [0, -.06], RH: [0, -.2, 1.98], cR: 1, LH: [-.05, .3, 1.05], cL: .2 })]], P.z);
  K.root.rotation.set(Math.PI + wob, 0, 0); K.motion = false; K.face = 'normal, level, dash';
  const look = (a, from) => yawTo(SEAT[from], K.W ? K.W.hc : P);
  seatAt(LY, 'lyra', null, [[0, lyraSit({ lean: .2, RH: [.3, -.18, .6] })], [tTurn, lyraSit({ lean: .2, RH: [.3, -.18, .6] })], [tTurn + .12, lyraSit({ lean: .15, RH: [.3, -.18, .6], hyw: .9, hp: -.2 }), 'snap']]); LY.face = 'normal, raised, dash'; lyLive(T);
  seatAt(KA, 'kael', null, [[0, kaelSit({ lean: .3 })], [tTurn + .1, kaelSit({ lean: .3 })], [tTurn + .24, kaelSit({ lean: .2, hyw: -.7, hp: -.25 }), 'snap']]); KA.face = 'normal, raised, dash'; kaLive(T);
  const rv = ss((u - .15) / .5);
  lookF(lv(V3(.9, .1, 1.5), V3(1.0, .25, 1.7), rv), lv(V3(.2, 2.0, 1.0), V3(-.05, 2.6, 1.7), rv), 30);
  return { set: 'junk', collision: { off: true },
    after: () => { if (u > .2 && u < .5) { const c = proj(TE); g.save(); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 2.5 * PX; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(c[0], c[1], (14 + 10 * i + 40 * (u - .2)) * PX, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); } g.restore(); }
      const out = ss((u - 1.3) / .2); whipVert(out, 1); } };
};
// ---------------------------------------------------------------- s013 (28.86-31.7) the hologram corridor over the workshop: he walks it, swiping guard dots aside; the path to the hangar clears
SH.c08_s013 = (T, u) => {
  JC.light(T, { holo: .9, lamp: .7 }); HCOR.visible = true;
  const x0 = -2.6, L = .55, stepT = .36, n = 7;
  const swipe = [.55, 1.15, 1.75, 2.3];   // the back-hand swipes (one per dot)
  const Kk = [[0, tkAt(0, { hz: .925, LH: [.05, .23, .71], RH: [.05, -.23, .71] })], ...walk(0, 0, n, L, stepT)];
  // overlay the swipes on the walk: the right (or left) back hand flicks outward
  for (const [i, ts] of swipe.entries()) { const sd = i % 2 ? 1 : -1; const at = Kk.findIndex(k => k[0] > ts); const base = (Kk[Math.max(0, at - 1)] || Kk[0])[1];
    const out = Object.assign({}, base); if (sd < 0) { out.RH = [.18, -.48, 1.1]; out.cR = .6; out.wfR = .5; } else { out.LH = [.18, .48, 1.1]; out.cL = .6; out.wfL = -.5; } Kk.push([ts, out, 'snap']); }
  Kk.sort((a, b) => a[0] - b[0]);
  use(K, x0, HC_Y, 0, Kk.map(k => [k[0] + 0, k[1], k[2]]));
  K.face = 'normal, level, dash';
  const kx = x0 + clamp(u / (n * stepT), 0, 1) * n * L;
  HDOTS.forEach((d, i) => { const ts = swipe[i], dx = x0 + (ts / stepT + .8) * L, sd = i % 2 ? 1 : -1, q = u - ts;
    if (q < 0) d.position.set(dx, HC_Y + .1 * Math.sin(T * 3 + i), 1.1 + .05 * Math.sin(T * 5 + i));
    else { const hit = Math.min(q / .18, 1), bounce = Math.max(0, q - .18); d.position.set(dx + .2 * q, HC_Y + sd * (HC_W - .07) * eo(hit) - sd * .35 * Math.sin(Math.min(bounce * 4, Math.PI)) * Math.exp(-bounce * 2), 1.1 + .6 * q - .8 * q * q); }
    d.visible = q < 1.4; });
  const tHangar = wt('hangar', 28.86) - 28.86;
  lookF(V3(kx + .2, -2.4, 1.45), V3(kx + .9, HC_Y + .3, 1.05), 30);
  return { set: 'junk', collision: {},
    after: () => { holoGlow(.4);
      for (const [i, ts] of swipe.entries()) { const q = u - ts; if (q > 0 && q < .14) { const c = proj(HDOTS[i].position); hitSpark(c[0], c[1], q, .65, 8); } const q2 = u - ts - .18; if (q2 > 0 && q2 < .12) { const c = proj(HDOTS[i].position); g.save(); g.strokeStyle = 'rgba(255,120,100,.9)'; g.lineWidth = 3 * PX; g.beginPath(); g.arc(c[0], c[1], (10 + 120 * q2) * PX, 0, 7); g.stroke(); g.restore(); } }
      const ch = ss((u - tHangar + .1) / .5); if (ch > 0) { const c = proj(V3(kx + 1.4, HC_Y, .02)); chalk('YOU → THEM', c[0] / w, c[1] / h, 64, ch, -.03, ch); }
      const out = ss((u - 2.55) / .29); if (out > 0) { tg.clearRect(0, 0, w, h); tg.drawImage(cv, 0, 0); const k = 1 - .45 * out; g.save(); g.fillStyle = '#04070c'; g.fillRect(0, 0, w, h); g.drawImage(tmp, w * (1 - k) / 2, h * (1 - k) / 2, w * k, h * k); g.restore(); } } };
};
