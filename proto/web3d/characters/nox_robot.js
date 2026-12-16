// nox_robot: Nox's sparring junk (BIBLE §5 `nox_robot`; c05_s038b toaster + vacuum chase, c05_s052 vacuum and forklift charge, c05_s055 three fist bots,
// c05_s057 a fist bot on the flipping chamber). Design sheet (one family, every machine its own silhouette):
//   vacuum_fists: a squat red canister on castors, two telescoping pipe arms with big padded boxing fists, the hose as a tail; a big rocker switch on its
//     back (Kirito slaps it). Painted googly eyes and a stitched grin on the front. Reads as a "bulldog on wheels".
//   forklift_mean: a stubby mustard junk forklift (~1.2 m), two headlights as eyes under painted angry eyebrows, a hand-painted sign "MEAN" on the mast,
//     forks on a sliding carriage, mismatched wheels. Reads as an "L with a scowl".
//   fist_bot x3: junk humanoids (~1.5 m): seed 0 an oil drum on one wheel, seed 1 a boiler tank on stubby piston legs, seed 2 a trash can on treads;
//     every one has a bucket head with ONE lens eye, two piston arms and huge riveted fists, a power cell plugged into the chest with a thick cable
//     (Kirito tears it out: corePos()). Reads as "barrel + two big fists".
//   toaster: a dented chrome toaster with a big spring lever and painted flames ("TURBO"); launches toast through the ceiling.
// Materials: worn paint over steel (tkPlate), ink hulls on every part (tkMk), hand-painted decals. All poses are deterministic functions of (p, t).
// Contracts (metres, radians, world Z up, each object faces +X of its own yaw):
//   vacuumFists417(id) -> { id, root, pose({ x, y, yaw, armL, armR, tilt, sw, smoke }, t), fistPos('L'|'R'), switchPos() }
//   forkliftMean417(id) -> { id, root, pose({ x, y, yaw, fork, tilt, wheel }, t), forkTip() }
//   fistBot417(id, { seed }) -> { id, root, pose({ x, y, yaw, armL, armR, lean, fall, smoke, broken }, t), fistPos(side), corePos() }
//   toaster417(id) -> { id, root, pose({ x, y, yaw, lever, toastZ, glow }, t) }

// ---- shared bits: build helper (collects new meshes into a root), cartoon smoke puffs, sparks, painted signs
function nrBuild(id, fn, scale = 1) {
  const before = new Set(scene.children), root = new THREE.Group(); root.name = id; root.scale.setScalar(scale);
  const api = fn(root, tkMk(1 / scale));
  for (const c of scene.children.slice()) if (!before.has(c) && c !== root && !(api.keepWorld || []).includes(c)) root.add(c);
  scene.add(root); api.root = root; api.id = id; return api;
}
function nrSmoke(parent, n, seed) {   /* toon smoke: inked grey puffs rising from an origin, looping on the clock */
  const mk = tkMk(1), r = rng(seed), mat = cel417('#c9ccd2', '#6a6f7a', '#9a9fa8', 0), dk = cel417('#7a7e86', '#2e3138', '#50545c', 0);
  const P = Array.from({ length: n }, (_, i) => { const m = mk.oval(1, 1, .85, i % 3 ? mat : dk, 9); parent.add(m); m.castShadow = false; return { m, ph: r(), dx: (r() - .5) * .25, dy: (r() - .5) * .25, s: .7 + r() * .6 }; });
  return (amt, t, at = V3()) => { for (const p of P) { const u = (t * .55 + p.ph) % 1, k = amt * p.s * (.05 + .12 * u) * (1 - u ** 3);
    p.m.visible = amt > .01 && k > .004; p.m.scale.setScalar(Math.max(k, 1e-4)); p.m.position.set(at.x + p.dx * u, at.y + p.dy * u, at.z + u * .7 * (.6 + .4 * amt)); } };
}
function nrSparks(parent, n = 7) {   /* electric sparks: short additive yellow-white strokes, re-thrown on twos */
  const mat = new THREE.MeshBasicMaterial({ color: hex('#fff2a0'), transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const S = Array.from({ length: n }, () => { const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), mat); m.layers.enable(2); parent.add(m); return m; });
  const L = new THREE.PointLight(hex('#bfe8ff'), 0, 1.2, 2); parent.add(L);
  return (on, t, at = V3()) => { const f = Math.floor(t * 15); L.position.copy(at); L.intensity = on ? 1.5 * (f % 3 ? 1 : .3) : 0;
    S.forEach((m, i) => { const h = k => { const x = Math.sin((f * 13 + i * 7 + k) * 12.9898) * 43758.5453; return x - Math.floor(x); };
      m.visible = !!on && h(1) > .25; if (!m.visible) return; const d = V3(h(2) - .5, h(3) - .5, h(4) - .2).normalize(), len = .04 + .1 * h(5);
      m.position.copy(at).addScaledVector(d, .02 + len * .5); m.quaternion.setFromUnitVectors(V3(1, 0, 0), d); m.scale.set(len, .006, .006); }); };
}
function nrSign(text, o = {}) {   /* a hand-painted sign: brush letters with drips on a scratched board */
  return texCanvas(o.w || 512, o.h || 256, (c, w, h) => { const r = rng(o.seed || 1);
    c.fillStyle = o.bg || '#e8e0cc'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(60,40,20,${r() * .12})`; c.fillRect(r() * w, r() * h, 4 + r() * 30, 1 + r() * 2); }
    c.fillStyle = o.ink || '#b8121a'; c.font = `900 ${o.size || h * .62}px "DejaVu Sans", sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.save(); c.translate(w / 2, h / 2 + 4); c.rotate(o.rot ?? -.05); c.fillText(text, 0, 0); c.restore();
    for (let i = 0; i < (o.drips ?? 6); i++) { const x = w * (.18 + .64 * r()), y = h * (.62 + .1 * r()), L = 10 + r() * 40; c.fillRect(x, y, 4, L); c.beginPath(); c.arc(x + 2, y + L, 4, 0, 7); c.fill(); }
    c.strokeStyle = 'rgba(40,30,20,.6)'; c.lineWidth = 8; c.strokeRect(4, 4, w - 8, h - 8); });
}
const nrWorld = (api, obj, local) => { api.root.updateMatrixWorld(true); return obj.localToWorld(local.clone()); };

// ================================================================= vacuum_fists
function vacuumFists417(id = 'VAC') {
  return nrBuild(id, (root, mk) => {
    const red = cel417('#c8402e', '#4a120a', '#8e2a1c', .8, tkPlate('#c8402e', 7101, { chips: 120 })), grey = cel417('#8f969f', '#30353d', '#646b74', .7, tkPlate('#8f969f', 7102, { chips: 50 }));
    const dark = cel417('#2b2e34', '#0a0b0d', '#1a1c20', .5), steel = cel417('#cdd2d9', '#4a505a', '#8f969e', .9), glove = cel417('#d63a30', '#5a0e0a', '#9a221a', .8), tape = cel417('#ece6d6', '#7a7468', '#b0a998', .4);
    const tilt = new THREE.Group(), body = new THREE.Group(); tilt.add(body); scene.add(tilt);
    // canister: a fat capsule lying along X on a grey chassis with castors
    const can = mk.oval(.36, .26, .22, red, 1.2, (x, y, z) => [x, y, z * (z < 0 ? .8 : 1)]); body.add(can); can.position.set(0, 0, .34);
    const chassis = mk.rbox(.66, .46, .08, .03, grey, 1); body.add(chassis); chassis.position.set(0, 0, .14);
    const bumper = mk.torus(.3, .022, dark, .6); body.add(bumper); bumper.position.set(0, 0, .14); bumper.scale.set(1.18, .82, 1);
    const wheels = []; for (const [x, y] of [[.22, .2], [.22, -.2], [-.22, .2], [-.22, -.2]]) { const w = mk.geom(new THREE.CylinderGeometry(.07, .07, .05, 20), dark, .8); body.add(w); w.position.set(x, y, .07); wheels.push(w);
      const hub = mk.geom(new THREE.CylinderGeometry(.03, .03, .055, 12), steel, .3); w.add(hub); }
    // face: painted googly eyes and a stitched grin (Nox's work), a dented nozzle nose
    const face = texCanvas(512, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.lineCap = 'round';
      for (const [x, s] of [[170, 1], [330, 1.15]]) { c.fillStyle = '#f4efe2'; c.beginPath(); c.arc(x, 92, 54 * s, 0, 7); c.fill(); c.lineWidth = 7; c.strokeStyle = '#1a1210'; c.stroke(); c.fillStyle = '#1a1210'; c.beginPath(); c.arc(x + 14, 104, 24 * s, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x + 6, 94, 7, 0, 7); c.fill(); }
      c.strokeStyle = '#1a1210'; c.lineWidth = 10; c.beginPath(); c.moveTo(150, 196); c.quadraticCurveTo(250, 246, 360, 190); c.stroke();
      c.lineWidth = 5; for (let i = 0; i < 8; i++) { const x = 168 + i * 25, y = 204 + Math.sin(i / 7 * Math.PI) * 22; c.beginPath(); c.moveTo(x, y - 14); c.lineTo(x + 4, y + 14); c.stroke(); }
      c.strokeStyle = '#1a1210'; c.lineWidth = 12; c.beginPath(); c.moveTo(110, 30); c.lineTo(214, 60); c.moveTo(390, 30); c.lineTo(290, 60); c.stroke(); });
    const plateF = mk.rbox(.04, .3, .19, .03, grey, .9, (x, y, z) => [x - .06 * (y / .15) ** 2, y, z]); body.add(plateF); plateF.position.set(.36, 0, .36); plateF.rotation.y = -.18;   /* Nox's painted face panel bolted on the front */
    tkDecal(plateF, face, .28, .14, [.021, 0, 0], [Math.PI / 2, 0, Math.PI / 2]);
    tkDecal(can, nrSign('VAC-2', { bg: 'rgba(0,0,0,0)', ink: '#f2e8d0', seed: 71, drips: 2, size: 120 }), .2, .1, [0, .262, -.02], [Math.PI / 2, 0, Math.PI]);
    // rocker power switch on its back-top
    const swBase = mk.rbox(.1, .08, .035, .01, dark, .6); body.add(swBase); swBase.position.set(-.2, 0, .55); swBase.rotation.y = -.5;
    const swRock = mk.rbox(.075, .055, .03, .01, cel417('#f0d040', '#6a5410', '#b09a28', .5), .6); swBase.add(swRock); swRock.position.z = .028;
    const swLabel = tkDecal(swBase, nrSign('I/O', { bg: 'rgba(0,0,0,0)', ink: '#f6f1e2', seed: 72, drips: 0, size: 150 }), .05, .025, [.0, -.043, .005], [Math.PI / 2, 0, 0]);
    // hose tail: a ribbed tube from the back, drooping to the floor, a nozzle at its end (rebuilt per frame for the sway)
    const hoseM = cel417('#5a6270', '#1c2028', '#3c434f', .6); const hose = mk.geom(new THREE.BufferGeometry(), hoseM, .9); body.add(hose);
    const nozzle = mk.tube(.03, .045, .14, grey, .8, 16); body.add(nozzle);
    // arms: shoulder sockets on the top sides, outer pipe + sliding inner pipe, padded boxing fists with taped cuffs
    const arms = {};
    for (const [s, sd] of [['L', 1], ['R', -1]]) {
      const sh = new THREE.Group(); body.add(sh); sh.position.set(.08, sd * .2, .5);
      const ball = mk.oval(.06, .06, .06, dark, .7); sh.add(ball);
      const outer = mk.tube(.04, .04, .3, steel, .8, 18); sh.add(outer); outer.rotation.y = Math.PI / 2;   /* along +X */
      const ring = mk.torus(.044, .01, dark, .4); sh.add(ring); ring.rotation.y = Math.PI / 2; ring.position.x = .3;
      const inner = mk.tube(.03, .03, .32, grey, .7, 16); sh.add(inner); inner.rotation.y = Math.PI / 2;
      const fist = new THREE.Group(); sh.add(fist);
      const ball2 = mk.oval(.13, .11, .11, glove, 1.2, (x, y, z) => [x * (x > 0 ? 1 : .85), y, z * (1 + .1 * Math.max(0, -x / .13))]); fist.add(ball2); ball2.position.x = .1;
      const thumb = mk.oval(.06, .035, .045, glove, .8); fist.add(thumb); thumb.position.set(.07, sd * .09, .03); thumb.rotation.z = sd * .4;
      const cuff = mk.tube(.075, .07, .06, tape, .7, 18); fist.add(cuff); cuff.rotation.y = Math.PI / 2; cuff.position.x = -.04;
      const lace = mk.rbox(.05, .012, .1, .004, tape, .3); fist.add(lace); lace.position.set(.02, 0, .095); lace.rotation.y = .3;
      arms[s] = { sh, inner, fist, sd };
    }
    const smoke = nrSmoke(body, 9, 7103);
    let api;
    return api = {
      body, arms,
      pose(p = {}, t = 0) {
        root.position.set(p.x || 0, p.y || 0, 0); root.rotation.set(0, 0, p.yaw || 0);
        const tl = p.tilt || 0, py = tl >= 0 ? -.27 : .27; tilt.position.set(0, py, 0); body.position.set(0, -py, 0); tilt.rotation.set(tl, 0, 0);
        const vib = (p.sw ?? 1) ? .006 * Math.sin(t * 60) : 0; can.position.z = .34 + vib;
        for (const s of ['L', 'R']) { const A = arms[s], u = clamp(p['arm' + s] || 0, 0, 1), ext = .8 * u;
          A.sh.rotation.set(0, -.35 + .32 * u, A.sd * (-.12 + .1 * u));   /* pipes rise into a straight jab */
          A.inner.position.x = .05 + ext * .95; A.fist.position.x = .37 + ext; A.fist.rotation.set(A.sd * .2 * (1 - u), 0, 0); }
        swRock.rotation.y = (p.sw ?? 1) ? .28 : -.28;
        // hose: S-curve from the back to the floor, swaying
        const sw = Math.sin(t * 1.6) * .06, pts = [V3(-.36, 0, .3), V3(-.5, .02 + sw, .26), V3(-.62, .08 + sw * 1.5, .14), V3(-.72, .1 + sw * 2, .05), V3(-.86, .06 + sw * 2.2, .035)];
        const [vs, fs] = tubeGeo(new THREE.CatmullRomCurve3(pts).getPoints(22), .032, 12, u => 1 + .12 * Math.sin(u * 70)); setGeo(hose, vs, fs);
        const e = pts[4], e0 = pts[3]; segPlace(nozzle, e, e.clone().add(e.clone().sub(e0).normalize().multiplyScalar(.1)));
        smoke(p.smoke || 0, t, V3(-.2, 0, .6));
      },
      fistPos: s => nrWorld(api, arms[s || 'R'].fist, V3(.2, 0, 0)),
      switchPos: () => nrWorld(api, swRock, V3(0, 0, .02)),
    };
  }, 1.3);   /* about 0.9 m to the shoulder pipes: a bulldog Kirito has to duck */
}

// ================================================================= forklift_mean
function forkliftMean417(id = 'FORK') {
  return nrBuild(id, (root, mk) => {
    const mus = cel417('#d8a636', '#5e3e0c', '#a47a22', .8, tkPlate('#d8a636', 7201, { chips: 140, rivets: [[.06, .1], [.94, .1], [.06, .9], [.94, .9]] }));
    const grey = cel417('#8b929b', '#2e333b', '#60666f', .7, tkPlate('#8b929b', 7202, { chips: 60 })), dark = cel417('#25282d', '#08090a', '#16181b', .5), steel = cel417('#c4c9d0', '#474d57', '#8a9099', .9);
    const rust = cel417('#9a5a32', '#3a1a08', '#6e3c1e', .5, tkPlate('#9a5a32', 7203, { chips: 20 }));
    const tilt = new THREE.Group(), body = new THREE.Group(); tilt.add(body); scene.add(tilt);
    // chassis: a short boxy body with a heavy rounded counterweight at the back
    const ch = mk.rbox(.78, .56, .3, .05, mus, 1.2); body.add(ch); ch.position.set(0, 0, .33);
    const cw = mk.rbox(.22, .58, .36, .1, grey, 1.1); body.add(cw); cw.position.set(-.38, 0, .38);
    tkDecal(cw, tkStencil('7', { w: 128, h: 128, seed: 73, color: 'rgba(240,232,210,.9)' }), .12, .12, [-.111, 0, .02], [Math.PI / 2, 0, -Math.PI / 2]);
    // the "head": a squat hood block with two round headlights (eyes) under painted eyebrows, a grille mouth
    const hood = mk.rbox(.32, .5, .22, .06, mus, 1.1); body.add(hood); hood.position.set(.12, 0, .58);
    const eyes = [];
    for (const sd of [-1, 1]) { const rim = mk.tube(.07, .075, .05, steel, .8, 22); hood.add(rim); rim.rotation.y = Math.PI / 2; rim.position.set(.15, sd * .13, .02);
      const lens = new THREE.Mesh(new THREE.CircleGeometry(.058, 24).rotateY(Math.PI / 2), new THREE.MeshBasicMaterial({ color: hex('#fff4c8'), toneMapped: false })); lens.position.set(.202, sd * .13, .02); hood.add(lens); lens.layers.enable(2); eyes.push(lens);
      const pup = new THREE.Mesh(new THREE.CircleGeometry(.022, 16).rotateY(Math.PI / 2), flatM('#2a1a08')); pup.position.set(.204, sd * .13 - sd * .012, .012); hood.add(pup); }
    tkDecal(hood, texCanvas(512, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = '#16100a'; c.lineCap = 'round';
      c.beginPath(); c.moveTo(60, 40); c.lineTo(220, 110); c.lineTo(220, 140); c.lineTo(50, 80); c.fill(); c.beginPath(); c.moveTo(452, 40); c.lineTo(292, 110); c.lineTo(292, 140); c.lineTo(462, 80); c.fill();   /* angry painted brows */
      c.fillStyle = 'rgba(20,14,8,.85)'; for (let i = 0; i < 6; i++) c.fillRect(150 + i * 38, 200, 20, 44); }), .5, .25, [.161, 0, .0], [Math.PI / 2, 0, Math.PI / 2]);
    const headLight = new THREE.SpotLight(hex('#fff0c0'), 0, 4, .5, .5, 1.5); hood.add(headLight); headLight.position.set(.2, 0, .02); headLight.target.position.set(2, 0, -.4); hood.add(headLight.target);
    // a seat with torn foam and a bent steering wheel (nobody drives it)
    const seat = mk.rbox(.18, .3, .06, .02, dark, .7); body.add(seat); seat.position.set(-.18, 0, .52);
    const back = mk.rbox(.06, .3, .22, .02, dark, .7); body.add(back); back.position.set(-.27, 0, .62);
    const foam = mk.oval(.05, .06, .02, cel417('#e8d27a', '#6a5a20', null, .2), .3); seat.add(foam); foam.position.set(.02, .08, .032);
    const colm = mk.tube(.015, .015, .24, dark, .5, 8); body.add(colm); colm.position.set(-.02, 0, .5); colm.rotation.y = -.5;
    const steer = mk.torus(.08, .012, dark, .5); body.add(steer); steer.position.set(-.13, .0, .72); steer.rotation.y = -.9;
    // roll cage: two bent bars
    for (const sd of [-1, 1]) { const bar = mk.geom(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(-.3, sd * .25, .5), V3(-.28, sd * .24, 1.0), V3(.05, sd * .22, 1.06), V3(.26, sd * .25, .7)]), 16, .018, 8), dark, .7); body.add(bar); }
    // wheels: mismatched (big front, small rear, one rear wheel a different colour)
    const wheels = []; for (const [x, y, r, m] of [[.25, .3, .16, dark], [.25, -.3, .16, dark], [-.3, .3, .12, dark], [-.3, -.3, .12, rust]]) {
      const w = new THREE.Group(); body.add(w); w.position.set(x, y, r);
      const tyre = mk.geom(new THREE.CylinderGeometry(r, r, .1, 22), m, .9); w.add(tyre);
      const hub = mk.geom(new THREE.CylinderGeometry(r * .5, r * .5, .105, 12), steel, .4); w.add(hub);
      for (let k = 0; k < 4; k++) { const bolt = new THREE.Mesh(new THREE.CylinderGeometry(.01, .01, .11, 6), dark); bolt.position.set(Math.cos(k * 1.57) * r * .3, 0, Math.sin(k * 1.57) * r * .3); w.add(bolt); }
      wheels.push({ w, r }); }
    // mast: two rails, a crossbar, the MEAN sign, a sliding carriage with two forks
    const mast = new THREE.Group(); body.add(mast); mast.position.set(.44, 0, .12);
    for (const sd of [-1, 1]) { const rail = mk.rbox(.05, .05, 1.08, .01, grey, .9); mast.add(rail); rail.position.set(0, sd * .2, .54); }
    const xb = mk.rbox(.05, .46, .05, .01, grey, .9); mast.add(xb); xb.position.set(0, 0, 1.07);
    const sign = mk.rbox(.03, .44, .2, .01, cel417('#e6dcc4', '#7a705c', null, .4), .9); mast.add(sign); sign.position.set(.02, 0, 1.2); sign.rotation.x = .06;
    tkDecal(sign, nrSign('MEAN', { seed: 74, size: 150 }), .42, .19, [.016, 0, 0], [Math.PI / 2, 0, Math.PI / 2]);
    const chainM = cel417('#6a6e74', '#1e2024', null, .4); for (const sd of [-1, 1]) { const chn = mk.rbox(.012, .02, 1.0, .004, chainM, .3); mast.add(chn); chn.position.set(-.03, sd * .1, .55); }
    const car = new THREE.Group(); mast.add(car);
    const plate = mk.rbox(.04, .5, .2, .01, rust, .9); car.add(plate); plate.position.set(.04, 0, .1);
    const forks = []; for (const sd of [-1, 1]) { const up = mk.rbox(.04, .07, .22, .008, steel, .8); car.add(up); up.position.set(.08, sd * .15, .11);
      const tine = mk.rbox(.6, .07, .03, .008, steel, .8, (x, y, z) => [x, y, z * (1 - .5 * Math.max(0, (x - .1) / .3))]); car.add(tine); tine.position.set(.38, sd * .15, .015); forks.push(tine); }
    const exhaust = mk.tube(.022, .022, .3, dark, .6, 10); body.add(exhaust); exhaust.position.set(-.46, .22, .5);
    const smoke = nrSmoke(body, 6, 7204);
    let api;
    return api = {
      body, mast, car,
      pose(p = {}, t = 0) {
        root.position.set(p.x || 0, p.y || 0, 0); root.rotation.set(0, 0, p.yaw || 0);
        const tl = p.tilt || 0, px = tl >= 0 ? .25 : -.3; tilt.position.set(px, 0, 0); body.position.set(-px, 0, 0); tilt.rotation.set(0, tl, 0);   /* tilt > 0: tips forward over the front axle */
        car.position.z = .03 + .9 * clamp(p.fork || 0, 0, 1);
        const tr = p.wheel || 0; for (const { w, r } of wheels) w.rotation.y = tr / r;
        hood.position.z = .58 + .008 * Math.sin(t * 31);   /* idling engine shake */
        headLight.intensity = 2; smoke(.35 + .4 * Math.abs(Math.sin(t * 2)), t, V3(-.46, .22, .82));
      },
      forkTip: () => nrWorld(api, car, V3(.68, 0, .02)),
    };
  });
}

// ================================================================= fist_bot (three variants by seed)
function fistBot417(id = 'FB', opt = {}) {
  const seed = (opt.seed ?? 0) % 3;
  return nrBuild(id, (root, mk) => {
    const paint = [['#4f7a5a', '#173322', '#35563f'], ['#5c6fa0', '#1a2240', '#3e4c78'], ['#a8a39a', '#3a3730', '#77736a']][seed];
    const body = cel417(paint[0], paint[1], paint[2], .8, tkPlate(paint[0], 7300 + seed, { chips: 120, rivets: [[.1, .2], [.9, .2], [.1, .8], [.9, .8]] }));
    const grey = cel417('#8f959e', '#30353d', '#646a73', .7, tkPlate('#8f959e', 7310 + seed, { chips: 50 })), dark = cel417('#26292e', '#08090b', '#17191c', .5), steel = cel417('#c9ced5', '#474d57', '#8c929b', .9);
    const rust = cel417('#94562e', '#381806', '#6a3a1c', .5, tkPlate('#94562e', 7320 + seed, { chips: 30 })), bucket = cel417(['#c9c2b0', '#d0a43a', '#9aa6b0'][seed], '#4a4436', '#8a8270', .7, tkPlate('#c9c2b0', 7330 + seed, { chips: 90 }));
    const fall = new THREE.Group(), lean = new THREE.Group(), up = new THREE.Group(); fall.add(lean); lean.add(up); scene.add(fall);
    // ---- base: one wheel / stubby piston legs / treads
    const legs = [];
    if (seed === 0) { const fork = mk.rbox(.06, .26, .18, .02, grey, .8); up.add(fork); fork.position.set(0, 0, .3);
      const wheel = mk.geom(new THREE.CylinderGeometry(.2, .2, .12, 26), dark, 1); up.add(wheel); wheel.position.set(0, 0, .2); legs.push(wheel);
      const hub = mk.geom(new THREE.CylinderGeometry(.08, .08, .13, 14), steel, .4); wheel.add(hub); }
    else if (seed === 1) { for (const sd of [-1, 1]) { const th = mk.tube(.05, .05, .2, steel, .7, 14); up.add(th); th.position.set(0, sd * .13, .14); const cyl = mk.tube(.07, .07, .14, grey, .8, 16); up.add(cyl); cyl.position.set(0, sd * .13, .26);
      const foot = mk.rbox(.26, .14, .07, .02, dark, .9); up.add(foot); foot.position.set(.04, sd * .13, .035); legs.push(th, cyl); } }
    else { for (const sd of [-1, 1]) { const tr = mk.rbox(.44, .12, .16, .07, dark, 1); up.add(tr); tr.position.set(0, sd * .15, .09);
      for (let k = 0; k < 3; k++) { const wl = mk.geom(new THREE.CylinderGeometry(.045, .045, .125, 12), steel, .3); up.add(wl); wl.position.set(-.14 + k * .14, sd * .15, .09); } }
      const deck = mk.rbox(.36, .3, .06, .02, grey, .8); up.add(deck); deck.position.set(0, 0, .19); }
    // ---- torso: oil drum / boiler with a dome / trash can with lid rim
    const z0 = [.36, .34, .22][seed], hB = [.62, .7, .66][seed], rB = [.25, .23, .26][seed];
    const torso = mk.geom(new THREE.CylinderGeometry(rB * (seed === 2 ? 1.08 : 1), rB, hB, 30).rotateX(Math.PI / 2).translate(0, 0, hB / 2), body, 1.2); up.add(torso); torso.position.z = z0;
    for (const k of seed === 0 ? [.18, .5, .82] : seed === 2 ? [.95] : [.12, .88]) { const hoop = mk.torus(rB * (seed === 2 ? 1.08 : 1) + .006, seed === 2 ? .018 : .012, seed === 2 ? grey : steel, .4); up.add(hoop); hoop.position.z = z0 + hB * k; }
    if (seed === 1) { const dome = mk.geom(new THREE.SphereGeometry(rB, 26, 12, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2), body, 1); up.add(dome); dome.position.z = z0 + hB; dome.scale.z = .45;
      const gauge = mk.tube(.035, .035, .02, steel, .5, 18); up.add(gauge); gauge.rotation.y = Math.PI / 2; gauge.position.set(rB - .005, -.1, z0 + hB * .7);
      tkDecal(gauge, texCanvas(64, 64, (c, w, h) => { c.fillStyle = '#f2ecdc'; c.beginPath(); c.arc(32, 32, 30, 0, 7); c.fill(); c.strokeStyle = '#c01010'; c.lineWidth = 4; c.beginPath(); c.moveTo(32, 32); c.lineTo(52, 14); c.stroke(); }), .06, .06, [.021, 0, 0], [0, Math.PI / 2, 0]); }
    const label = ['DRUM', 'BOILER', 'CAN'][seed];
    tkDecal(torso, nrSign(`${label} ${seed + 1}`, { bg: 'rgba(0,0,0,0)', ink: '#efe6cc', seed: 75 + seed, drips: 3, size: 96 }), .3, .15, [rB * .99, 0, hB * .66], [Math.PI / 2, 0, Math.PI / 2]);
    tkDecal(torso, texCanvas(128, 128, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(25,20,15,.85)'; c.lineWidth = 7; c.lineCap = 'round'; c.strokeRect(36, 36, 56, 48); c.beginPath(); c.moveTo(64, 36); c.lineTo(64, 20); c.stroke();
      c.fillStyle = 'rgba(25,20,15,.85)'; c.fillRect(48, 52, 8, 8); c.fillRect(72, 52, 8, 8); c.beginPath(); c.arc(64, 66, 10, .3, Math.PI - .3); c.stroke(); }), .09, .09, [-.06, rB * .99, hB * .3], [Math.PI / 2, 0, Math.PI]);   /* Nox's robot doodle */
    // ---- power cell in a chest socket, a thick cable looping to the back (tear_core)
    const zc = z0 + hB * .42, sock = mk.tube(.07, .075, .05, dark, .8, 20); up.add(sock); sock.rotation.y = Math.PI / 2; sock.position.set(rB - .03, 0, zc);
    const core = new THREE.Group(); up.add(core);
    const cell = mk.tube(.045, .045, .12, cel417('#3a4a52', '#0e1418', null, .6), .7, 18); core.add(cell); cell.rotation.y = Math.PI / 2; cell.position.x = -.05;
    const glowM = new THREE.MeshBasicMaterial({ color: hex('#5ff0ff'), toneMapped: false }); const win = new THREE.Mesh(new THREE.CylinderGeometry(.047, .047, .05, 18, 1, true).rotateZ(Math.PI / 2), glowM); win.position.x = .0; core.add(win); win.layers.enable(2);
    const capE = mk.tube(.05, .05, .025, steel, .5, 18); core.add(capE); capE.rotation.y = Math.PI / 2; capE.position.x = .07;
    const handle = mk.torus(.03, .008, steel, .4); core.add(handle); handle.rotation.y = Math.PI / 2; handle.position.x = .1;
    const cable = mk.geom(new THREE.BufferGeometry(), cel417('#202326', '#060708', null, .4), .8); up.add(cable);
    const sockGlow = new THREE.PointLight(hex('#5ff0ff'), .5, .7, 2); up.add(sockGlow); sockGlow.position.set(rB + .1, 0, zc);
    // ---- head: a bucket upside down with one big lens eye; seed 2 gets an antenna, seed 1 a dent and a bolt
    const head = new THREE.Group(); up.add(head); const zh = z0 + hB + (seed === 1 ? .1 : .03);
    head.position.z = zh;
    const bk = mk.geom(new THREE.CylinderGeometry(.13, .16, .2, 26).rotateX(Math.PI / 2).translate(0, 0, .1), bucket, 1.1); head.add(bk);
    const bkRim = mk.torus(.162, .012, grey, .4); head.add(bkRim); bkRim.position.z = .005;
    const bail = new THREE.Mesh(new THREE.TorusGeometry(.15, .005, 5, 24, Math.PI), steel); bail.rotation.set(Math.PI / 2, 0, 0); bail.position.z = .12; head.add(bail);
    const eyeR = mk.tube(.06, .065, .05, dark, .7, 22); head.add(eyeR); eyeR.rotation.y = Math.PI / 2; eyeR.position.set(.11, 0, .1);
    const eye = new THREE.Mesh(new THREE.CircleGeometry(.045, 22).rotateY(Math.PI / 2), new THREE.MeshBasicMaterial({ color: hex(['#ff4030', '#ffb020', '#40e0ff'][seed]), toneMapped: false })); eye.position.set(.162, 0, .1); head.add(eye); eye.layers.enable(2);
    const eyeP = new THREE.Mesh(new THREE.CircleGeometry(.016, 14).rotateY(Math.PI / 2), flatM('#1a0806')); eyeP.position.set(.164, 0, .1); head.add(eyeP);
    if (seed === 2) { const ant = mk.tube(.006, .006, .18, steel, .3, 6); head.add(ant); ant.position.set(-.05, .06, .2); ant.rotation.x = -.25; const tip = new THREE.Mesh(new THREE.SphereGeometry(.016, 8, 6), new THREE.MeshBasicMaterial({ color: hex('#ff4030'), toneMapped: false })); tip.position.set(-.05, .105, .37); head.add(tip); tip.layers.enable(2); }
    if (seed === 1) { const bolt = mk.geom(new THREE.CylinderGeometry(.02, .02, .03, 6), steel, .3); head.add(bolt); bolt.position.set(0, 0, .215); }
    if (seed === 0) { const vent = mk.rbox(.02, .12, .04, .005, dark, .3); head.add(vent); vent.position.set(-.14, 0, .12); }
    // ---- arms: shoulder hub, outer piston cylinder, sliding rod, a huge riveted fist with knuckle plates
    const arms = {};
    for (const [s, sd] of [['L', 1], ['R', -1]]) {
      const sh = new THREE.Group(); up.add(sh); sh.position.set(0, sd * (rB + .06), z0 + hB * .8);
      const hub = mk.geom(new THREE.SphereGeometry(.075, 18, 12), grey, .8); sh.add(hub);
      const cylO = mk.tube(.05, .05, .26, rust, .8, 16); sh.add(cylO); cylO.rotation.y = Math.PI / 2;
      const rod = mk.tube(.024, .024, .5, steel, .5, 12); sh.add(rod); rod.rotation.y = Math.PI / 2;
      const fist = new THREE.Group(); sh.add(fist);
      const blk = mk.rbox(.2, .2, .18, .05, grey, 1.2); fist.add(blk); blk.position.x = .1;
      const knuck = mk.rbox(.06, .21, .07, .02, steel, .7); fist.add(knuck); knuck.position.set(.2, 0, .04);
      for (let k = 0; k < 4; k++) { const fn = mk.oval(.03, .025, .03, dark, .4); fist.add(fn); fn.position.set(.205, -.075 + k * .05, -.02); }
      for (const [y, z] of [[-.07, .07], [.07, .07], [-.07, -.07], [.07, -.07]]) { const rv = new THREE.Mesh(new THREE.SphereGeometry(.012, 8, 6), steel); rv.position.set(.1, y, z + Math.sign(z) * .022); fist.add(rv); }
      const thb = mk.rbox(.08, .05, .06, .02, grey, .7); fist.add(thb); thb.position.set(.13, sd * .12, .02);
      arms[s] = { sh, rod, fist, sd };
    }
    const smoke = nrSmoke(up, 8, 7340 + seed), sparks = nrSparks(up, 8);
    const H = zh + .22;
    let api;
    return api = {
      height: H, head, arms, core,
      pose(p = {}, t = 0) {
        root.position.set(p.x || 0, p.y || 0, 0); root.rotation.set(0, 0, p.yaw || 0);
        const f = clamp(p.fall || 0, 0, 1), fe = f * f * (3 - 2 * f);   /* falls on its back, pivoting on the rear edge, with a small bounce at the end */
        const bounce = f > .85 ? .04 * Math.sin((f - .85) / .15 * Math.PI) : 0;
        fall.position.set(-rB, 0, bounce); lean.position.set(rB, 0, 0); fall.rotation.set(0, -fe * Math.PI / 2 * .96, 0);
        lean.rotation.set(0, (p.lean || 0) * (1 - fe), 0);
        if (seed === 0) { legs[0].rotation.y = (p.x || 0) / .2; up.rotation.x = .04 * Math.sin(t * 3.1) * (1 - fe); }   /* unicycle balance wobble */
        if (seed === 1) up.position.z = .01 * Math.abs(Math.sin(t * 6));
        for (const s of ['L', 'R']) { const A = arms[s], u = clamp(p['arm' + s] || 0, 0, 1), ext = .6 * u;
          A.sh.rotation.set(0, .55 - .55 * u - (A.sd > 0 ? .0 : .1) * (1 - u), A.sd * (.25 - .22 * u));
          A.rod.position.x = .02 + ext * .9; A.fist.position.x = .3 + ext; }
        head.rotation.set(.12 * Math.sin(t * 1.3 + seed) * (1 - fe) + (p.broken ? .35 : 0), p.broken ? .25 : 0, .2 * Math.sin(t * .7 + seed * 2) * (1 - fe));
        eye.material.color.set(p.broken ? '#3a1010' : ['#ff4030', '#ffb020', '#40e0ff'][seed]);
        // the cell: plugged in, or torn out and hanging on its cable
        const sp = V3(rB - .03, 0, zc), out = p.broken ? clamp(p.broken, 0, 1) : 0;
        const hang = V3(rB + .1, -.05, zc - .32), cp = sp.clone().add(V3(.06, 0, 0)).lerp(hang, out);
        core.position.copy(cp); core.rotation.set(0, out * 1.3, out * .4);
        win.material.color.set(out > .5 ? '#203a40' : '#5ff0ff'); sockGlow.intensity = out > .5 ? 0 : .5;
        const back = V3(-rB - .02, .05, zc + .15), mid1 = V3(-rB * .4, rB + .06, zc + .28 - .2 * out), mid2 = cp.clone().add(V3(-.12, .08, .02));
        const [vs, fs] = tubeGeo(new THREE.CatmullRomCurve3([back, mid1, mid2, cp.clone().add(V3(-.05, 0, 0))]).getPoints(20), .018, 8); setGeo(cable, vs, fs);
        smoke(p.smoke || 0, t, V3(0, 0, zh + .2));
        sparks(out > .3, t, sp.clone().add(V3(.04, 0, 0)));
      },
      fistPos: s => nrWorld(api, arms[s || 'R'].fist, V3(.22, 0, 0)),
      corePos: () => nrWorld(api, core, V3(.1, 0, 0)),
    };
  });
}

// ================================================================= toaster
function toaster417(id = 'TOAST') {
  return nrBuild(id, (root, mk) => {
    const chrome = cel417('#d4d9e0', '#565d68', '#9aa1ab', 1, tkPlate('#d4d9e0', 7401, { chips: 30 })), dark = cel417('#25282d', '#08090a', '#16181b', .5), red = cel417('#c8322a', '#4a0e0a', '#8e2018', .6);
    const bread = cel417('#e6b26a', '#7a4a18', '#b8823e', .3), crust = cel417('#9a5a22', '#3a1a04', '#6a3a12', .3);
    // body: a dented rounded box, two slots, feet, a crumb tray, a big spring lever on the right side
    const bx = mk.rbox(.3, .17, .2, .05, chrome, 1, (x, y, z) => [x * (1 - .04 * (z / .1) ** 2), y * (1 + .06 * Math.max(0, -z / .1)), z - (x > .06 && y > .04 && z > .05 ? .012 : 0)]); root.add(bx); bx.position.z = .12;
    const flames = texCanvas(512, 256, (c, w, h) => { c.clearRect(0, 0, w, h); const r = rng(7402);
      for (let i = 0; i < 7; i++) { const x = 40 + i * 62; c.fillStyle = i % 2 ? '#ff8a1a' : '#e8241a'; c.beginPath(); c.moveTo(x, 250); c.quadraticCurveTo(x - 30, 170, x + 10 + r() * 20, 70 + r() * 50); c.quadraticCurveTo(x + 40, 170, x + 50, 250); c.fill(); }   /* painted flames */
      c.fillStyle = '#fff2c0'; c.font = 'italic 900 78px "DejaVu Sans", sans-serif'; c.textAlign = 'center'; c.fillText('TURBO', w / 2, 110); c.strokeStyle = '#2a1008'; c.lineWidth = 4; c.strokeText('TURBO', w / 2, 110); });
    tkDecal(bx, flames, .26, .13, [.0, .0855, -.02], [Math.PI / 2, 0, Math.PI]); tkDecal(bx, flames, .26, .13, [.0, -.0855, -.02], [Math.PI / 2, 0, 0]);
    const slots = []; for (const x of [-.06, .06]) { const s = mk.rbox(.11, .028, .01, .004, dark, .3); root.add(s); s.position.set(x, 0, .222); slots.push(s);
      const g = new THREE.Mesh(new THREE.PlaneGeometry(.1, .02), new THREE.MeshBasicMaterial({ color: hex('#ff7a20'), transparent: true, opacity: 0, toneMapped: false, blending: THREE.AdditiveBlending, depthWrite: false })); g.position.set(x, 0, .2285); root.add(g); g.layers.enable(2); slots.push(g); }
    const glowL = new THREE.PointLight(hex('#ff7a20'), 0, .8, 2); glowL.position.set(0, 0, .3); root.add(glowL);
    for (const [x, y] of [[.12, .07], [.12, -.07], [-.12, .07], [-.12, -.07]]) { const f = mk.oval(.02, .02, .012, dark, .3); root.add(f); f.position.set(x, y, .012); }
    const slotG = new THREE.Group(); root.add(slotG); slotG.position.set(.152, 0, .12);
    const track = mk.rbox(.01, .016, .15, .004, dark, .3); slotG.add(track);
    const lever = new THREE.Group(); slotG.add(lever);
    const arm = mk.rbox(.05, .03, .014, .005, chrome, .5); lever.add(arm); arm.position.set(.02, 0, 0);
    const knob = mk.rbox(.035, .07, .035, .012, red, .8); lever.add(knob); knob.position.set(.055, 0, 0);
    const spring = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 40 }, (_, i) => V3(.03 + .012 * Math.sin(i * .9), .025 * Math.cos(i * .9), -.08 + i * .004))), 120, .0025, 5), chrome); slotG.add(spring);
    const dial = mk.tube(.022, .022, .015, dark, .4, 16); root.add(dial); dial.rotation.x = Math.PI / 2; dial.position.set(.1, -.092, .06);
    // the launched toast: a slice with crust edge and a burnt stripe
    const toast = new THREE.Group(); root.add(toast);
    const sl = mk.rbox(.1, .016, .11, .02, bread, .7, (x, y, z) => [x * (1 + .08 * Math.max(0, z / .055)), y, z]); toast.add(sl);
    const cr = mk.geom(new THREE.TorusGeometry(.055, .007, 6, 24).rotateX(Math.PI / 2), crust, .4); toast.add(cr); cr.scale.set(1, 1, 1.05);
    const burn = new THREE.Mesh(new THREE.PlaneGeometry(.08, .03), cel417('#6a3a12', '#2a1004', null, 0)); burn.rotation.x = Math.PI / 2; burn.position.set(0, -.0085, .01); toast.add(burn);
    const toast2 = toast.clone(true); root.add(toast2);
    let api;
    return api = {
      pose(p = {}, t = 0) {
        root.position.set(p.x || 0, p.y || 0, p.z || 0); root.rotation.set(0, 0, p.yaw || 0);
        const lv = clamp(p.lever || 0, 0, 1); lever.position.z = .06 - .12 * lv;   /* 1 = pressed down */
        const g = clamp(p.glow || 0, 0, 1); for (let i = 1; i < slots.length; i += 2) slots[i].material.opacity = g * (.8 + .2 * Math.sin(t * 9 + i)); glowL.intensity = g * .8;
        const tz = p.toastZ ?? 0; toast.position.set(-.06, 0, .17 + tz); toast2.position.set(.06, 0, .17 + tz * .92);
        const spin = tz > .05 ? tz * 3 : 0; toast.rotation.set(0, spin, 0); toast2.rotation.set(0, -spin * .8, 0);
        bx.position.z = .12 + (tz > .02 && tz < .3 ? .01 * Math.sin(t * 50) : 0);
      },
    };
  });
}
