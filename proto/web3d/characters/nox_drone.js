// nox_drone: Nox's little guard drone (BIBLE §5). Design sheet:
// role: a loyal homemade pet machine; beeps, guards the workshop, waits for Nox (c07_s042), later Lyra's message relay (c08_s024);
//   Lyra catches it by the fin without looking. centre of gravity: low in the ball, under the thrusters, so it bobs like a buoy.
// proportions: a 0.35 m ball (two painted hemispheres with a brass seam band), one big round lens eye in a deep hood (half the front),
//   ONE tall rounded dorsal fin with a grab hole on top (a clear handle shape), a tiny laser nozzle under the eye, two side thruster pods
//   with blue flames, a stub antenna with a beep LED, a welded patch plate (Nox built it from junk).
// silhouette at thumbnail size: a ball with a shark fin and one eye: never a plain sphere, never the scan drone's saucer.
// expression range: the eyelid plate drops (sleepy, sad, grumpy), the iris widens (alarm, happy) or narrows (focus), the body tilts
//   (curious), the fin perks; beep = the antenna LED and a quick hop. colour: dull olive paint, brass seams and fin edge, amber eye
//   (Nox's goggles colour), blue thruster glow; the robot doodle from the data cube painted on the side.
// signature gesture: a happy hop and a 360 spin when Nox comes back; flight rhythm: a 1.1 Hz bob with a slow roll, lags into turns.
// Contract (as scan_drone): noxDrone417(id = 'ND', { scale }) -> { who, id, o, root, update(t, { pos, aim, mood, lid, focus, laser, beep, spin, visible, hover }) }
//   pos: world point (ball centre); aim: world point the eye looks at; lid 0 open .. 1 closed (or mood: 'calm'|'happy'|'sad'|'alarm'|'grumpy');
//   focus 0 wide .. 1 tight; laser: null or a world point (a red beam from the nozzle); beep 0..1 (LED); spin: extra yaw (rad); hover: bob amount (default 1).
//   o.fin is the grab fin (o.fin.getWorldPosition / o.finGrip() = world point of the grab hole); o.body is the tilting ball; o.eye the lens group.

function noxDrone417(id = 'ND', opt = {}) {
  const mk = tkMk(1 / (opt.scale || 1)), o = {};
  const before = new Set(scene.children);
  const paint = cel417('#7f8456', '#2a2c18', '#575b38', .6, tkPlate('#7f8456', 333, { chips: 70 })), paintB = cel417('#6c714a', '#222414', '#4a4e30', .5, tkPlate('#6c714a', 334, { chips: 50 }));
  const brass = cel417('#cfa04a', '#56380f', '#946a26', 1), dark = cel417('#2c2e33', '#0b0c0f', '#1a1b1f', .5), steel = cel417('#bfc5cd', '#474d57', '#868c96', .8);
  const root = new THREE.Group(); o.root = root;
  const body = new THREE.Group(); root.add(body); o.body = body;
  const R = .175;
  const top = mk.geom(new THREE.SphereGeometry(R, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2), paint, .8); body.add(top);
  const bot = mk.geom(new THREE.SphereGeometry(R * .985, 40, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2).rotateX(Math.PI / 2), paintB, .8); body.add(bot);
  const seam = mk.geom(new THREE.TorusGeometry(R, .011, 8, 48, Math.PI * 2 - 1.3).rotateZ(.65), brass, .4); body.add(seam);   // stops at the eye hood
  for (let i = 0; i < 10; i++) { const an = i / 10 * Math.PI * 2 + .3; if (Math.abs(Math.cos(an) - 1) < .2) continue;
    const rv = mk.geom(new THREE.SphereGeometry(.006, 8, 6), brass, 0); body.add(rv); rv.position.set(Math.cos(an) * R * 1.03, Math.sin(an) * R * 1.03, 0); }
  // welded patch plate on the left upper side, with four rivets
  { const pp = mk.rbox(.012, .09, .07, .006, paintB, .4, (x, y, z) => [x - 3 * (y * y + z * z), y, z]); body.add(pp);
    const n = V3(-.25, .8, .55).normalize(); pp.position.copy(n.clone().multiplyScalar(R * 1.0)); pp.quaternion.setFromUnitVectors(V3(1, 0, 0), n); }
  // the robot doodle painted on the right side (the data cube's mascot)
  tkDecal(body, texCanvas(128, 128, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(245,240,225,.92)'; c.lineWidth = 6; c.lineCap = 'round';
    c.strokeRect(34, 44, 60, 50); c.beginPath(); c.moveTo(64, 44); c.lineTo(64, 24); c.stroke(); c.beginPath(); c.arc(64, 20, 5, 0, 7); c.stroke();
    c.fillStyle = 'rgba(245,240,225,.92)'; c.beginPath(); c.arc(52, 64, 4.5, 0, 7); c.arc(76, 64, 4.5, 0, 7); c.fill(); c.beginPath(); c.arc(64, 74, 11, .3, Math.PI - .3); c.stroke(); }),
    .09, .09, [-.02, -R * 1.005, .02], [Math.PI / 2, 0, 0]);
  // ---- the eye: a deep hood, a brass bezel, an amber lens with an iris ring and a hot pupil, and an eyelid plate that drops
  const eye = new THREE.Group(); body.add(eye); eye.position.set(R * .62, 0, .01); o.eye = eye;
  const hood = mk.geom(new THREE.CylinderGeometry(.092, .1, .07, 36, 1, true).rotateZ(Math.PI / 2), dark, .6); eye.add(hood); hood.position.x = .045;
  const bez = mk.torus(.093, .013, brass, .45); eye.add(bez); bez.rotation.y = Math.PI / 2; bez.position.x = .08;
  const lensM = new THREE.MeshBasicMaterial({ color: hex('#3a2208') }), irisM = new THREE.MeshBasicMaterial({ color: hex('#ffa62e'), toneMapped: false }), hotM = new THREE.MeshBasicMaterial({ color: hex('#fff2d0'), toneMapped: false });
  const lens = new THREE.Mesh(new THREE.CircleGeometry(.082, 40).rotateY(Math.PI / 2), lensM); lens.position.x = .07; eye.add(lens);
  o.iris = new THREE.Mesh(new THREE.RingGeometry(.022, .05, 40).rotateY(Math.PI / 2), irisM); o.iris.position.x = .0712; eye.add(o.iris); o.iris.layers.enable(2);
  o.hot = new THREE.Mesh(new THREE.CircleGeometry(.013, 20).rotateY(Math.PI / 2), hotM); o.hot.position.x = .0716; eye.add(o.hot); o.hot.layers.enable(2);
  const glint = new THREE.Mesh(new THREE.CircleGeometry(.014, 14).rotateY(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff })); glint.position.set(.072, .03, .035); eye.add(glint);
  o.lidPiv = new THREE.Group(); eye.add(o.lidPiv);
  o.lid = mk.geom(new THREE.SphereGeometry(.108, 32, 12, 0, Math.PI * 2, 0, Math.PI * .5).rotateZ(-Math.PI / 2), paint, .6); o.lidPiv.add(o.lid);   // a shell cap facing +X (closed); open it swings up and back into the ball
  // ---- the fin: a tall rounded blade with a grab hole (extruded shape), brass edge trim, on top
  { const S = new THREE.Shape(); S.moveTo(.09, 0); S.bezierCurveTo(.06, .1, -.02, .19, -.1, .2); S.bezierCurveTo(-.12, .14, -.11, .05, -.1, 0); S.lineTo(.09, 0);
    const H = new THREE.Path(); H.absellipse(-.055, .11, .028, .036, 0, Math.PI * 2, true); S.holes.push(H);
    const G = new THREE.ExtrudeGeometry(S, { depth: .03, bevelEnabled: true, bevelThickness: .006, bevelSize: .006, bevelSegments: 2, curveSegments: 18 }); G.translate(0, 0, -.015); G.rotateX(Math.PI / 2);
    o.fin = mk.geom(G, paint, .7); body.add(o.fin); o.fin.position.set(-.01, 0, R * .84);
    const trim = mk.geom(new THREE.TorusGeometry(.032, .006, 8, 24).rotateX(Math.PI / 2), brass, .3); o.fin.add(trim); trim.position.set(-.055, 0, .11); trim.scale.set(.95, 1, 1.15);
    o.finHole = new THREE.Object3D(); o.fin.add(o.finHole); o.finHole.position.set(-.055, 0, .11); }
  o.finGrip = () => o.finHole.getWorldPosition(V3());
  // ---- antenna with the beep LED (back, off-centre)
  { const ant = mk.tube(.003, .004, .1, steel, .3); body.add(ant); ant.position.set(-.1, -.07, .12); ant.rotation.set(.35, -.35, 0);
    o.led = new THREE.Mesh(new THREE.SphereGeometry(.011, 10, 8), new THREE.MeshBasicMaterial({ color: hex('#ff4a3a'), toneMapped: false })); ant.add(o.led); o.led.position.z = .1; o.led.layers.enable(2); }
  // ---- laser nozzle under the eye
  { const nz = mk.tube(.012, .016, .05, dark, .4); body.add(nz); nz.rotation.y = Math.PI / 2; nz.position.set(R * .82, 0, -.105);
    const tipR = mk.torus(.012, .004, brass, .2); nz.add(tipR); tipR.position.z = .05; o.nozzle = new THREE.Object3D(); nz.add(o.nozzle); o.nozzle.position.z = .055; }
  // ---- side thruster pods with blue flames (additive cones pointing down)
  o.flames = [];
  for (const sd of [-1, 1]) {
    const arm = mk.rbox(.04, .06, .025, .01, dark, .4); body.add(arm); arm.position.set(-.02, sd * (R + .015), -.03);
    const pod = mk.tube(.03, .036, .08, steel, .5); body.add(pod); pod.position.set(-.02, sd * (R + .045), -.07);
    const ring = mk.torus(.035, .007, brass, .25); pod.add(ring); ring.position.z = .07;
    const fl = new THREE.Mesh(new THREE.ConeGeometry(.026, .11, 14, 1, true).rotateX(-Math.PI / 2).translate(0, 0, -.055),
      new THREE.MeshBasicMaterial({ color: hex('#5fc8ff'), transparent: true, opacity: .75, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
    pod.add(fl); fl.position.z = -.002; fl.layers.enable(2); o.flames.push(fl);
  }
  for (const c of scene.children.slice()) if (!before.has(c) && c !== root) body.add(c);
  scene.add(root); root.scale.setScalar(opt.scale || 1);
  root.traverse(m => { if (m.isMesh) m.layers.enable(1); });
  const beamM = new THREE.MeshBasicMaterial({ color: hex('#ff3a3a'), transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  o.beam = new THREE.Mesh(new THREE.CylinderGeometry(.004, .004, 1, 8, 1, true).rotateX(Math.PI / 2).translate(0, 0, .5), beamM); scene.add(o.beam); o.beam.layers.enable(2); o.beam.visible = false;
  o.eyeLight = new THREE.PointLight(hex('#ffa040'), .6, 1.2, 1.8); eye.add(o.eyeLight); o.eyeLight.position.x = .15;
  const MOOD = { calm: [.15, .5], happy: [0, .15], sad: [.55, .6], alarm: [0, .0], grumpy: [.45, .9] };
  function update(t, { pos, aim = null, mood = 'calm', lid = null, focus = null, laser = null, beep = 0, spin = 0, visible = true, hover = 1 } = {}) {
    root.visible = visible; o.beam.visible = visible && !!laser; if (!visible) return;
    const m = MOOD[mood] || MOOD.calm, L = lid ?? m[0], F = focus ?? m[1];
    const bob = hover * .018 * Math.sin(t * 2 * Math.PI * 1.1), hop = mood === 'happy' ? .02 * Math.abs(Math.sin(t * 2 * Math.PI * 2.2)) : 0;
    root.position.copy(pos).add(V3(0, 0, bob + hop));
    const d = (aim || pos.clone().add(V3(1, 0, 0))).clone().sub(root.position), yaw = Math.atan2(d.y, d.x) + spin, pitch = Math.atan2(-d.z, Math.hypot(d.x, d.y));
    root.rotation.set(0, 0, yaw);
    body.rotation.set(.08 * Math.sin(t * 1.3) * hover, clamp(pitch, -.6, .6) * .8 + .03 * Math.sin(t * 2 * Math.PI * 1.1 - 1) * hover, 0, 'ZYX');
    o.lidPiv.rotation.set(0, -(1 - clamp(L, 0, 1)) * Math.PI * .95, 0);   // open: the cap faces back (inside the ball), a brow peeks above the lens; 1: it covers the lens
    o.iris.scale.setScalar(1.25 - .55 * F); o.hot.scale.setScalar(.8 + .6 * F); irisM.color.set(hex(mood === 'alarm' ? '#ff4a2a' : '#ffa62e'));
    const fl = .75 + .25 * Math.sin(t * 47) * Math.sin(t * 13); o.flames.forEach((f, i) => { f.scale.set(1, 1, hover * (.8 + .3 * fl * (i ? 1 : .9))); f.material.opacity = .55 + .3 * fl; });
    o.led.material.color.set(hex(beep > .5 || (beep > 0 && Math.sin(t * 30) > 0) ? '#ff6a4a' : '#5a1a18'));
    if (laser) { root.updateMatrixWorld(true); const a0 = o.nozzle.getWorldPosition(V3()), dd = laser.clone().sub(a0), len = dd.length();
      o.beam.position.copy(a0); o.beam.quaternion.setFromUnitVectors(ZUP, dd.normalize()); o.beam.scale.set(1, 1, len); }
  }
  return { who: 'nox_drone', id, o, root, update };
}
