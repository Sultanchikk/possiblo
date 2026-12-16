// med_pod_bay (tartarus, BIBLE §4; c05_s019-s023). Rows of blue repair pods under thin robotic arms. Built only when called.
// Clutter list: sterile white-blue wall panels with grime in the seams, drip stains and a painted Helix mark (double helix + "HELIX"); a tiled floor
// with drain grates, a cable trench, scuffed walk lines and a stencilled bay number; ten repair pods in two rows (plinth, a glowing blue gel bed, a
// transparent hinged lid with a metal rim and glints, a foot console with status lights, hoses to the floor); ceiling rails over every pod with a
// carriage and thin jointed arms (needle / light-thread tools); light panels and vents in the ceiling; the green monitor on a jointed stand beside
// the hero pod; an IV-like canister rack, a sharps bin, a tray of tools, a towel; the exit door at +X (slid open, warm corridor light toward the
// training chamber). The macro prop: a stylised red muscle whose torn fibres knit shut like a zipper with light threads from two tiny needles.
// Live: caustics ripple over the hero bed (projected spot map), pod gel shimmer, status lights blink, arms stitch.
// Plan in metres (Z up): floor z 0, ceiling z 3.2, room x -5.2..6, y -5.2..5.2. Hero pod centre at origin, long axis X, bed top z 0.72, head end +X
//   (a head at x ~ +0.75), lid hinge on the +Y long edge (y +0.48, z 0.8). Row A pods at x 0, y -3.2, -1.6, 0, 1.6, 3.2; row B at x -3.0, same y.
//   Ceiling rails over every pod at z 3.0. Monitor centre (0.55, -0.95, 1.3) facing (0.62, -0.78, 0) (toward a camera at (1.6, -2.4, 1.5)).
//   Exit door at x 6 (opening y -0.8..0.8, height 2.3). Muscle prop at S.musclePos = (0, 0, 1.05), fibres along X, ~0.5 m long.
// API: const MP = medPodBay(); MP.light(t, o) (o.pod 0..1 hero pod glow, o.door 0..1 corridor light, o.dim); MP.lid(u) 0 shut .. 1 open (hero pod);
//   MP.arms(t, on) (on 0..1: 0 parked up, 1 stitching over the chest at (0.35, 0, 1.0)); MP.monitor(lines, color = '#7dff9a'); MP.monitorPos;
//   MP.muscle(u, t) (u < 0 hides; 0 torn .. 1 knit); MP.musclePos; MP.pods (array of {x, y, lid}); MP.root.

function medPodBay() {
  const root = new THREE.Group(); scene.add(root);
  const S = { root, musclePos: V3(0, 0, 1.05) };
  const add = (m, p = root) => { p.add(m); return m; };
  const mono = '"DejaVu Sans Mono", monospace', sans = '"DejaVu Sans", sans-serif';
  const flip = g2 => { const ix = g2.index.array; for (let i = 0; i < ix.length; i += 3) { const t2 = ix[i]; ix[i] = ix[i + 2]; ix[i + 2] = t2; } const n = g2.attributes.normal.array; for (let i = 0; i < n.length; i++) n[i] = -n[i]; return g2; };
  const pl = (w, h, mat, c, n, up = V3(0, 0, 1), p = root) => { const m = plane(w, h, mat, c, n, up); p.add(m); return m; };
  const decalM = (map, o = {}) => new THREE.MeshBasicMaterial(Object.assign({ map, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }, o));
  const helix = (c, cx, cy, R, col) => { c.save(); c.strokeStyle = col; c.lineCap = 'round';
    for (const ph of [0, Math.PI]) { c.lineWidth = R * .13; c.beginPath(); for (let i = 0; i <= 48; i++) { const u = i / 48, y = cy - R + 2 * R * u, x = cx + Math.sin(u * Math.PI * 2.5 + ph) * R * .42; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
    c.lineWidth = R * .06; for (let i = 1; i < 10; i++) { const u = i / 10, y = cy - R + 2 * R * u, a = Math.sin(u * Math.PI * 2.5) * R * .42; c.beginPath(); c.moveTo(cx + a, y); c.lineTo(cx - a, y); c.stroke(); } c.restore(); };
  const X0 = -5.2, X1 = 6, Y0 = -5.2, Y1 = 5.2, HZ = 3.2;

  // ---------------------------------------------------------------- floor, walls, ceiling
  const floorT = texCanvas(1024, 1024, (c, w, h) => { const r = rng(7101); c.fillStyle = '#c9d2da'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const v = 196 + r() * 18; c.fillStyle = `rgb(${v - 8},${v},${v + 8})`; c.fillRect(i * 128 + 2, j * 128 + 2, 124, 124); }
    c.strokeStyle = 'rgba(40,50,60,.55)'; c.lineWidth = 3; for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(i * 128, 0); c.lineTo(i * 128, h); c.stroke(); c.beginPath(); c.moveTo(0, i * 128); c.lineTo(w, i * 128); c.stroke(); }
    // grime in the seams, scuffs, drip rings
    for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(60,66,60,${r() * .25})`; const x = Math.round(r() * 8) * 128 + (r() - .5) * 8, y = r() * h; c.fillRect(x - 3, y, 6, 10 + r() * 50); }
    for (let i = 0; i < 40; i++) { const x = r() * w, y = r() * h, rr = 20 + r() * 80, g2 = c.createRadialGradient(x, y, 0, x, y, rr); g2.addColorStop(0, 'rgba(70,80,70,.22)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(x - rr, y - rr, 2 * rr, 2 * rr); }
    c.strokeStyle = 'rgba(30,36,40,.25)'; for (let i = 0; i < 120; i++) { c.lineWidth = 1 + r() * 2; c.beginPath(); const x = r() * w, y = r() * h; c.moveTo(x, y); c.lineTo(x + (r() - .5) * 140, y + (r() - .5) * 20); c.stroke(); }
    for (let i = 0; i < 4000; i++) { c.fillStyle = `rgba(${r() < .5 ? '20,24,28' : '255,255,255'},${r() * .12})`; c.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); } });
  floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping; floorT.repeat.set((X1 - X0) / 4, (Y1 - Y0) / 4);
  S.floor = add(new THREE.Mesh(new THREE.PlaneGeometry(X1 - X0, Y1 - Y0).translate((X0 + X1) / 2, 0, 0), cel417('#d2dae2', '#4a5866', '#8a98a8', 0, floorT))); S.floor.receiveShadow = true;
  // walk line + bay stencil, drains, cable trench
  const stT = texCanvas(512, 256, (c, w, h) => { const r = rng(7102); c.clearRect(0, 0, w, h); c.fillStyle = 'rgba(40,120,170,.85)'; c.font = `900 150px ${mono}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('MB-3', w / 2, h / 2 + 8);
    c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 600; i++) { c.fillStyle = `rgba(0,0,0,${r() * .8})`; c.fillRect(r() * w, r() * h, 2 + r() * 9, 1 + r() * 4); } });
  pl(1.6, .8, decalM(stT), V3(2.6, -2.4, .003), V3(0, 0, 1), V3(1, 0, 0));
  const lineT = texCanvas(64, 512, (c, w, h) => { const r = rng(7103); c.fillStyle = 'rgba(40,140,200,.75)'; c.fillRect(8, 0, w - 16, h); c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(0,0,0,${r() * .7})`; c.fillRect(r() * w, r() * h, 2 + r() * 8, 1 + r() * 6); } });
  pl(.14, 4.2, decalM(lineT), V3(3.4, 0, .003), V3(0, 0, 1), V3(1, 0, 0)).rotateZ(Math.PI / 2);
  const drainT = texCanvas(128, 128, (c, w) => { c.fillStyle = '#2a3036'; c.beginPath(); c.arc(64, 64, 62, 0, 7); c.fill(); c.strokeStyle = '#7d8a96'; c.lineWidth = 6; c.beginPath(); c.arc(64, 64, 58, 0, 7); c.stroke(); c.fillStyle = '#0a0c0e'; for (let i = -4; i <= 4; i++) c.fillRect(64 + i * 12 - 3, 22, 6, 84); });
  for (const [x, y] of [[1.6, .9], [1.6, -2.4], [-1.5, 2.4], [-1.5, -.8], [4.2, 3.0]]) pl(.36, .36, decalM(drainT), V3(x, y, .004), V3(0, 0, 1), V3(1, 0, 0));
  const trench = add(M(new THREE.BoxGeometry(.3, Y1 - Y0 - .4, .03), cel417('#5a6670', '#1a1f24', null, .2), .003)); trench.position.set(-1.55, 0, .015);
  // walls (inward boxes): white-blue panels with grime, Helix mark, vents
  const wallT = texCanvas(1024, 512, (c, w, h) => { const r = rng(7104); c.fillStyle = '#dfe7ee'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) { const x0 = i * 256; c.fillStyle = `rgb(${220 + r() * 14},${228 + r() * 12},${238 + r() * 10})`; c.fillRect(x0 + 6, 6, 244, h * .62); c.fillStyle = '#b9c6d2'; c.fillRect(x0 + 6, h * .64, 244, h * .34);
      c.strokeStyle = 'rgba(40,50,60,.55)'; c.lineWidth = 4; c.strokeRect(x0 + 6, 6, 244, h * .62); c.strokeRect(x0 + 6, h * .64, 244, h * .34);
      for (let k = 0; k < 5; k++) { const x = x0 + 20 + r() * 220, L2 = 40 + r() * 160, gg = c.createLinearGradient(0, h * .62 - L2, 0, h * .62); gg.addColorStop(0, 'rgba(90,100,90,0)'); gg.addColorStop(1, 'rgba(90,100,90,.25)'); c.fillStyle = gg; c.fillRect(x, h * .62 - L2, 3 + r() * 5, L2); } }
    c.fillStyle = 'rgba(40,120,170,.8)'; c.fillRect(0, h * .6, w, 8);
    const gb = c.createLinearGradient(0, h * .85, 0, h); gb.addColorStop(0, 'rgba(40,46,50,0)'); gb.addColorStop(1, 'rgba(40,46,50,.45)'); c.fillStyle = gb; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(${r() < .5 ? '30,36,40' : '255,255,255'},${r() * .1})`; c.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); } });
  wallT.wrapS = THREE.RepeatWrapping;
  const wallMat = (len) => { const t2 = wallT.clone(); t2.needsUpdate = true; t2.wrapS = THREE.RepeatWrapping; t2.repeat.set(len / 4, 1); return cel417('#e2eaf2', '#5a6a7c', '#9aa8b8', 0, t2); };
  const wall = (len, c, n) => pl(len, HZ, wallMat(len), c, n);
  wall(Y1 - Y0, V3(X0, 0, HZ / 2), V3(1, 0, 0));
  wall(X1 - X0, V3((X0 + X1) / 2, Y1, HZ / 2), V3(0, -1, 0));
  wall(X1 - X0, V3((X0 + X1) / 2, Y0, HZ / 2), V3(0, 1, 0));
  // +X wall with the exit door opening (two pieces + lintel)
  wall(Y1 - .8, V3(X1, (Y1 + .8) / 2, HZ / 2), V3(-1, 0, 0)); wall(-.8 - Y0, V3(X1, (Y0 - .8) / 2, HZ / 2), V3(-1, 0, 0));
  pl(1.6, HZ - 2.3, wallMat(1.6), V3(X1, 0, 2.3 + (HZ - 2.3) / 2), V3(-1, 0, 0));
  const ceilT = texCanvas(512, 512, (c, w, h) => { const r = rng(7105); c.fillStyle = '#c8d2dc'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(40,50,60,.5)'; c.lineWidth = 3; for (let i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(i * 128, 0); c.lineTo(i * 128, h); c.stroke(); c.beginPath(); c.moveTo(0, i * 128); c.lineTo(w, i * 128); c.stroke(); }
    for (let i = 0; i < 30; i++) { const x = r() * w, y = r() * h, rr = 10 + r() * 40, g2 = c.createRadialGradient(x, y, 0, x, y, rr); g2.addColorStop(0, 'rgba(110,100,70,.25)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(x - rr, y - rr, 2 * rr, 2 * rr); } });
  ceilT.wrapS = ceilT.wrapT = THREE.RepeatWrapping; ceilT.repeat.set(3, 3);
  pl(X1 - X0, Y1 - Y0, cel417('#cfd8e2', '#4a5866', null, 0, ceilT), V3((X0 + X1) / 2, 0, HZ), V3(0, 0, -1), V3(1, 0, 0));
  // the Helix mark on the -X wall (behind row B) and on the -Y wall
  const hxT = texCanvas(1024, 512, (c, w, h) => { const r = rng(7106); c.clearRect(0, 0, w, h); helix(c, 190, h / 2, 170, 'rgba(30,90,140,.9)');
    c.fillStyle = 'rgba(30,90,140,.9)'; c.font = `900 190px ${sans}`; c.textBaseline = 'middle'; c.fillText('HELIX', 360, h / 2 - 20); c.font = `700 46px ${sans}`; c.fillText('MEDICAL · RECOVERY BAY 3', 368, h / 2 + 110);
    c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(0,0,0,${r() * .5})`; c.fillRect(r() * w, r() * h, 2 + r() * 8, 1 + r() * 3); } });
  pl(3.2, 1.6, decalM(hxT), V3(X0 + .01, 0, 2.15), V3(1, 0, 0));
  pl(2.4, 1.2, decalM(hxT), V3(2.6, Y0 + .01, 2.2), V3(0, 1, 0));
  // vents and ceiling light panels
  S.panels = [];
  for (const x of [-4.2, -1.5, 1.5, 4.4]) for (const y of [-2.4, 2.4]) { const p = add(new THREE.Mesh(new THREE.PlaneGeometry(1.2, .5), flatM('#e8f4ff', 1.4))); p.position.set(x, y, HZ - .01); p.rotation.x = Math.PI; p.layers.enable(2); S.panels.push(p);
    const fr = add(M(new THREE.BoxGeometry(1.3, .6, .04), cel417('#9aa6b2', '#2a323a', null, .3), .003)); fr.position.set(x, y, HZ - .03); }
  for (const [x, y] of [[-4.9, 3.6], [5.7, -3.6]]) { const v = add(M(new THREE.BoxGeometry(.06, .9, .5), cel417('#8a96a2', '#20262c', null, .3), .004)); v.position.set(x, y, 2.6); }

  // ---------------------------------------------------------------- pods
  const plinthM = cel417('#e6edf3', '#56677a', '#a2b0bf', .3, tkPlate('#e6edf3', 7107, { chips: 60, rivets: [[.05, .1], [.95, .1], [.05, .9], [.95, .9]] }));
  const darkM = cel417('#3a4450', '#0d1014', '#20262e', .4), rimM = cel417('#b9c4cf', '#3a444f', '#7a8794', .7);
  const gelT = texCanvas(512, 256, (c, w, h) => { const r = rng(7108); const g2 = c.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, '#3a9ad8'); g2.addColorStop(.5, '#1f68b0'); g2.addColorStop(1, '#3a9ad8'); c.fillStyle = g2; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) { c.strokeStyle = `rgba(170,230,255,${.08 + r() * .18})`; c.lineWidth = 2 + r() * 3; c.beginPath(); const y = r() * h; c.moveTo(0, y); for (let x = 0; x <= w; x += 16) c.lineTo(x, y + Math.sin(x * .03 + r() * 6) * 8); c.stroke(); } });
  const gelM = new THREE.MeshBasicMaterial({ map: gelT, color: hex('#ffffff').multiplyScalar(.85), toneMapped: false });
  const glassT = texCanvas(512, 256, (c, w, h) => { const r = rng(7109); c.fillStyle = 'rgba(160,230,255,.16)'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) { c.fillStyle = `rgba(255,255,255,${.12 + r() * .16})`; const x = r() * w; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 14, 0); c.lineTo(x + 60, h); c.lineTo(x + 46, h); c.fill(); }
    for (let i = 0; i < 80; i++) { c.fillStyle = `rgba(255,255,255,${r() * .2})`; c.fillRect(r() * w, r() * h, 2 + r() * 20, 1); } });
  const glassM = new THREE.MeshBasicMaterial({ map: glassT, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
  const consT = texCanvas(256, 128, (c, w, h) => { c.fillStyle = '#16202a'; c.fillRect(0, 0, w, h); c.fillStyle = '#7fe0ff'; c.font = `700 22px ${mono}`; c.fillText('POD', 14, 30); c.fillStyle = '#3a5a6a'; for (let i = 0; i < 5; i++) c.fillRect(14, 46 + i * 14, 120 + (i * 37) % 90, 6); });
  const plinthG = new THREE.BoxGeometry(2.3, 1.0, .52).translate(0, 0, .26), trayG = new THREE.BoxGeometry(2.14, .86, .18).translate(0, 0, .61);
  const gelG = new THREE.PlaneGeometry(2.0, .76), lidG = new THREE.CylinderGeometry(.48, .48, 2.16, 28, 1, true, -Math.PI / 2, Math.PI).rotateZ(Math.PI / 2).translate(0, -.48, 0);
  const lidRimG = new THREE.TorusGeometry(.48, .022, 6, 24, Math.PI).rotateX(Math.PI / 2).rotateZ(Math.PI / 2), hingeG = new THREE.CylinderGeometry(.03, .03, 2.2, 10).rotateZ(Math.PI / 2);
  const footG = new THREE.BoxGeometry(.22, .9, .5).translate(0, 0, .25);
  S.pods = [];
  const mkPod = (x, y, hero, open, lit) => { const G = new THREE.Group(); add(G); G.position.set(x, y, 0);
    add(M(plinthG, plinthM, .008), G); add(M(trayG, darkM, .006), G);
    const gel = add(new THREE.Mesh(gelG, lit ? gelM : cel417('#5a7a8a', '#1a2a33', null, 0)), G); gel.position.z = .712; if (lit) gel.layers.enable(2);
    const lid = new THREE.Group(); add(lid, G); lid.position.set(0, .48, .8);
    add(new THREE.Mesh(lidG, glassM), lid);
    for (const sx of [-1.08, 1.08]) add(M(lidRimG, rimM, .003), lid).position.set(sx, -.48, 0);
    const sideRail = add(M(new THREE.BoxGeometry(2.16, .03, .03), rimM, .002), lid); sideRail.position.set(0, -.96, 0);
    add(M(hingeG, rimM, .003), G).position.set(0, .48, .8);
    lid.rotation.x = -open * 1.95;
    const foot = add(M(footG, plinthM, .006), G); foot.position.set(-1.28, 0, .52);
    const scr = pl(.42, .2, new THREE.MeshBasicMaterial({ map: consT, toneMapped: false }), V3(), V3(-1, 0, 0), V3(0, 0, 1), G); scr.position.set(-1.395, 0, .86); scr.layers.enable(2);
    const leds = []; for (let i = 0; i < 3; i++) { const l = add(new THREE.Mesh(new THREE.SphereGeometry(.018, 6, 4), flatM(['#60ff80', '#7fe0ff', '#ffb040'][i], 1.6)), G); l.position.set(-1.395, -.25 + i * .25, .66); l.layers.enable(2); leds.push(l); }
    // hoses from the plinth to the trench / floor
    for (const s of [-1, 1]) add(M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(-1.15, s * .3, .2), V3(-1.45, s * .35, .06), V3(-1.55 - x, s * .2, .02)]), 12, .03, 6), cel417('#2a3a48', '#0a0e12', null, .3), .003), G);
    const P = { x, y, G, lid, gel, leds, hero }; S.pods.push(P); return P; };
  const hero = mkPod(0, 0, true, 0, true);
  [-3.2, -1.6, 1.6, 3.2].forEach((y, i) => mkPod(0, y, false, i === 0 ? 1 : i === 2 ? .6 : 0, i !== 3));
  [-3.2, -1.6, 0, 1.6, 3.2].forEach((y, i) => mkPod(-3.0, y, false, i === 2 ? 1 : 0, i % 2 === 0));
  S.lid = u => { hero.lid.rotation.x = -clamp(u, 0, 1) * 1.95; };

  // ---------------------------------------------------------------- ceiling rails, carriages, jointed arms
  const railM = cel417('#9aa6b2', '#28303a', '#5e6a76', .5), armM = cel417('#d8e0e8', '#4a5662', '#8a98a6', .6), jointM = cel417('#3a4450', '#0d1014', null, .5);
  const segG = new THREE.CylinderGeometry(.018, .022, 1, 8).rotateX(Math.PI / 2).translate(0, 0, .5), jointG = new THREE.SphereGeometry(.035, 10, 8), toolG = new THREE.ConeGeometry(.02, .12, 8).rotateX(-Math.PI / 2).translate(0, 0, .06);
  const mkArm = parent => { const A = { s1: add(M(segG, armM, .003), parent), s2: add(M(segG, armM, .003), parent), j: add(M(jointG, jointM, .002), parent), t: add(M(toolG, jointM, .002), parent),
      tip: add(new THREE.Mesh(new THREE.SphereGeometry(.012, 6, 4), flatM('#bff4ff', 2.5)), parent) }; A.tip.layers.enable(2); return A; };
  const poseArm = (A, sh, tip, bend) => { const d = tip.clone().sub(sh), L = d.length(), l1 = .95, l2 = .95, h = Math.sqrt(Math.max(0, l1 * l1 - (L / 2) ** 2)), mid = sh.clone().add(tip).multiplyScalar(.5).addScaledVector(bend, h);
    segPlace(A.s1, sh, mid); A.s1.scale.set(1, 1, sh.distanceTo(mid)); segPlace(A.s2, mid, tip); A.s2.scale.set(1, 1, mid.distanceTo(tip) - .1); A.j.position.copy(mid);
    const tb = tip.clone().addScaledVector(d.normalize(), -.11); segPlace(A.t, tb, tip); A.tip.position.copy(tip); };
  S.armsAll = [];
  for (const P of S.pods) { const rail = add(M(new THREE.BoxGeometry(2.4, .08, .08), railM, .004)); rail.position.set(P.x, P.y, HZ - .2);
    for (const sx of [-1.1, 1.1]) { const hg = add(M(new THREE.BoxGeometry(.04, .04, .16), railM, .002)); hg.position.set(P.x + sx, P.y, HZ - .08); }
    const car = add(M(new THREE.BoxGeometry(.3, .22, .14), jointM, .004)); car.position.set(P.x + .35, P.y, HZ - .3);
    const arms = [mkArm(root), mkArm(root)]; S.armsAll.push({ P, arms, car }); }
  const parkArms = (E, k) => { const { P, arms } = E; arms.forEach((A, i) => { const s = i ? 1 : -1, sh = V3(P.x + .35, P.y + s * .1, HZ - .36); poseArm(A, sh, V3(P.x + .35 + .25, P.y + s * .32, HZ - .95 - k * .1), V3(-1, 0, 0)); }); };
  S.armsAll.forEach((E, i) => parkArms(E, i % 3 * .3));
  S.arms = (t, on = 1) => { const E = S.armsAll[0]; on = clamp(on, 0, 1);
    E.arms.forEach((A, i) => { const s = i ? 1 : -1, sh = V3(.35, s * .1, HZ - .36), park = V3(.6, s * .32, HZ - .95);
      const ph = t * 7 + i * 2.1, st = Math.max(0, Math.sin(ph)) ** 3, work = V3(.35 + .05 * Math.sin(t * 2.3 + i) + s * .02, s * (.06 + .03 * Math.cos(ph)), 1.0 + .07 + .09 * (1 - st));
      poseArm(A, sh, park.clone().lerp(work, ss(on)), V3(s * .3, s * 1, .3).normalize()); A.tip.visible = on > .5 && st > .2; }); };
  S.arms(0, 0);

  // ---------------------------------------------------------------- the monitor on a jointed stand
  S.monitorPos = V3(.55, -.95, 1.3); const mN = V3(.62, -.78, 0).normalize();
  const MG = new THREE.Group(); add(MG); MG.position.copy(S.monitorPos); MG.up.set(0, 0, 1); MG.lookAt(S.monitorPos.clone().add(mN));
  add(M(new THREE.BoxGeometry(.62, .42, .06).translate(0, 0, -.035), cel417('#2a323c', '#080a0d', '#151a20', .4), .005), MG);
  const mc = document.createElement('canvas'); mc.width = 768; mc.height = 512; const mt = new THREE.CanvasTexture(mc); mt.colorSpace = THREE.SRGBColorSpace;
  S.monScreen = add(new THREE.Mesh(new THREE.PlaneGeometry(.56, .36), new THREE.MeshBasicMaterial({ map: mt, toneMapped: false })), MG); S.monScreen.position.z = .002; S.monScreen.layers.enable(2);
  const pole = add(M(new THREE.CylinderGeometry(.025, .025, 1.1, 8).rotateX(Math.PI / 2).translate(0, 0, .55), railM, .003)); pole.position.set(.85, -.8, 0);
  const pbase = add(M(new THREE.CylinderGeometry(.22, .25, .05, 16).rotateX(Math.PI / 2).translate(0, 0, .025), jointM, .003)); pbase.position.set(.85, -.8, 0);
  const parm = add(M(new THREE.CylinderGeometry(.02, .02, 1, 8).rotateX(Math.PI / 2).translate(0, 0, .5), railM, .002)); { const a = V3(.85, -.8, 1.08), b = S.monitorPos.clone().addScaledVector(mN, -.08); segPlace(parm, a, b); parm.scale.z = a.distanceTo(b); }
  S.monL = add(new THREE.PointLight(hex('#7dff9a'), 0, 2.2, 2)); S.monL.position.copy(S.monitorPos).addScaledVector(mN, .35);
  let monKey = '';
  S.monitor = (lines = [], color = '#7dff9a') => { const key = JSON.stringify(lines) + color; if (key === monKey) return; monKey = key;
    const c = mc.getContext('2d'), col = hex(color); c.fillStyle = '#04100a'; c.fillRect(0, 0, 768, 512);
    c.fillStyle = `rgba(${col.r * 255 | 0},${col.g * 255 | 0},${col.b * 255 | 0},.14)`; c.fillRect(0, 0, 768, 64);
    c.fillStyle = color; c.font = `700 30px ${mono}`; c.fillText('HELIX MED · POD 03', 24, 44);
    c.save(); helix(c, 718, 34, 24, color); c.restore();
    // vitals trace
    c.strokeStyle = color; c.globalAlpha = .55; c.lineWidth = 3; c.beginPath(); for (let x = 0; x < 768; x += 4) { const ph = (x % 160) / 160, y = 470 - (ph > .4 && ph < .46 ? 60 * Math.sin((ph - .4) / .06 * Math.PI) : 0) + (ph > .46 && ph < .5 ? 22 : 0); x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.globalAlpha = 1;
    c.shadowColor = color; c.shadowBlur = 12; lines.forEach((L, i) => { const fs = L.length > 18 ? 46 : 58; c.font = `900 ${fs}px ${mono}`; c.fillStyle = color; c.fillText(L, 30, 150 + i * 78); }); c.shadowBlur = 0;
    for (let y = 0; y < 512; y += 4) { c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, y, 768, 2); }
    mt.needsUpdate = true; S.monL.color.set(color); };
  S.monitor(['TISSUE SCAN...']);

  // ---------------------------------------------------------------- clutter: canister rack, sharps bin, tool tray, towel, stool, cables
  const cart = new THREE.Group(); add(cart); cart.position.set(1.7, 1.15, 0);
  add(M(new THREE.BoxGeometry(.6, .4, .03).translate(0, 0, .85), rimM, .004), cart); add(M(new THREE.BoxGeometry(.6, .4, .03).translate(0, 0, .35), rimM, .004), cart);
  for (const sx of [-.28, .28]) for (const sy of [-.18, .18]) { const lg = add(M(new THREE.BoxGeometry(.025, .025, .85).translate(0, 0, .425), railM, .002), cart); lg.position.set(sx, sy, 0); }
  const toolM = cel417('#c8d0d8', '#46505a', null, .8);
  for (let i = 0; i < 6; i++) { const tl = add(M(new THREE.CylinderGeometry(.008, .008, .2, 6).rotateZ(Math.PI / 2), toolM, .002), cart); tl.position.set(-.15 + i * .02, -.05 + (i % 3) * .05, .88); tl.rotation.z = .3 * (i - 3); }
  const towel = add(M(new THREE.BoxGeometry(.3, .22, .05), cel417('#9fd0e8', '#3a5a6a', null, 0, tkFabric('#9fd0e8', 7110)), .003), cart); towel.position.set(.12, .02, .89); towel.rotation.z = .2;
  const canM = new THREE.MeshBasicMaterial({ color: hex('#7fd8ff'), transparent: true, opacity: .55, toneMapped: false });
  for (let i = 0; i < 4; i++) { const cn = add(new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .28, 12).rotateX(Math.PI / 2), canM), cart); cn.position.set(-.2 + i * .13, .1, .52); cn.layers.enable(2); add(M(new THREE.CylinderGeometry(.065, .065, .05, 12).rotateX(Math.PI / 2), darkM, .002), cart).position.set(-.2 + i * .13, .1, .68); }
  const bin = add(M(new THREE.BoxGeometry(.3, .25, .4).translate(0, 0, .2), cel417('#d8a02a', '#5a3a0c', null, .2), .004)); bin.position.set(-1.6, -.9, 0);
  const stool = add(M(new THREE.CylinderGeometry(.18, .2, .5, 14).rotateX(Math.PI / 2).translate(0, 0, .25), jointM, .004)); stool.position.set(1.4, -1.5, 0);

  // ---------------------------------------------------------------- the exit door (+X), slid open, warm corridor light beyond
  const doorFrameM = cel417('#9aa6b2', '#28303a', '#5e6a76', .4);
  for (const s of [-1, 1]) { const j = add(M(new THREE.BoxGeometry(.3, .16, 2.4).translate(0, 0, 1.2), doorFrameM, .006)); j.position.set(X1 - .1, s * .88, 0); }
  const lin = add(M(new THREE.BoxGeometry(.3, 1.92, .16), doorFrameM, .006)); lin.position.set(X1 - .1, 0, 2.38);
  const doorSlab = add(M(new THREE.BoxGeometry(.1, 1.6, 2.3).translate(0, 0, 1.15), plinthM, .006)); doorSlab.position.set(X1 + .12, 1.5, 0);
  const corr = add(new THREE.Mesh(flip(new THREE.BoxGeometry(4, 1.8, 2.5)), cel417('#8a8478', '#2a2620', null, 0, tkPlate('#8a8478', 7111, { chips: 120 })))); corr.position.set(X1 + 2.05, 0, 1.24);
  S.corrL = add(new THREE.PointLight(hex('#ffcf90'), 0, 6, 1.5)); S.corrL.position.set(X1 + 2, 0, 2.0);
  const exitT = texCanvas(512, 128, (c, w, h) => { c.fillStyle = '#16202a'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffcf60'; c.font = `900 56px ${mono}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('TRAINING ▸', w / 2, h / 2 + 2); });
  const exitSign = pl(.9, .22, new THREE.MeshBasicMaterial({ map: exitT, toneMapped: false }), V3(X1 - .02, 0, 2.66), V3(-1, 0, 0)); exitSign.layers.enable(2);

  // ---------------------------------------------------------------- caustic spot over the hero bed (projected, rippling) + pod lights
  const caT = texCanvas(512, 512, (c, w, h) => { const r = rng(7112); c.fillStyle = '#4a7aa0'; c.fillRect(0, 0, w, h); c.strokeStyle = '#e8fbff'; c.lineCap = 'round';
    for (let i = 0; i < 90; i++) { c.lineWidth = 3 + r() * 7; c.globalAlpha = .5 + r() * .5; c.beginPath(); let x = r() * w, y = r() * h; c.moveTo(x, y); for (let k = 0; k < 4; k++) { const nx = x + (r() - .5) * 120, ny = y + (r() - .5) * 120; c.quadraticCurveTo((x + nx) / 2 + (r() - .5) * 50, (y + ny) / 2 + (r() - .5) * 50, nx, ny); x = nx; y = ny; } c.stroke(); }
    c.globalAlpha = 1; });
  caT.wrapS = caT.wrapT = THREE.RepeatWrapping;
  S.caustic = add(new THREE.SpotLight(hex('#bfeeff'), 0, 4, .75, .6, 1.2)); S.caustic.position.set(.1, 0, 2.6); S.caustic.target.position.set(.1, 0, .7); add(S.caustic.target);
  S.caustic.map = caT; S.caustic.castShadow = true; S.caustic.shadow.mapSize.set(512, 512); S.caustic.shadow.bias = -.001;
  const ripT = texCanvas(256, 256, (c, w, h) => { const r = rng(7113); c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(200,245,255,.7)'; c.lineJoin = 'round'; for (let i = 0; i < 26; i++) { c.lineWidth = 1.5 + r() * 2.5; c.beginPath(); let x = r() * w, y = r() * h; c.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (r() - .5) * 70; y += (r() - .5) * 70; c.lineTo(x, y); } c.stroke(); } });
  ripT.wrapS = ripT.wrapT = THREE.RepeatWrapping; ripT.repeat.set(2, 1);
  S.ripple = add(new THREE.Mesh(new THREE.PlaneGeometry(2.0, .76), new THREE.MeshBasicMaterial({ map: ripT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, opacity: .5 }))); S.ripple.position.set(0, 0, .716); S.ripple.layers.enable(2);
  S.podL = add(new THREE.PointLight(hex('#5fc8ff'), 0, 3.5, 1.5)); S.podL.position.set(0, 0, 1.25);
  S.rowL = [add(new THREE.PointLight(hex('#5fc8ff'), 0, 5, 1.5)), add(new THREE.PointLight(hex('#5fc8ff'), 0, 5, 1.5))]; S.rowL[0].position.set(-3, -1.6, 1.4); S.rowL[1].position.set(0, 2.4, 1.4);

  // ---------------------------------------------------------------- the macro muscle prop
  S.muscleG = new THREE.Group(); add(S.muscleG); S.muscleG.position.copy(S.musclePos); S.muscleG.visible = false;
  const NF = 120, fib = [], r0 = rng(7114);
  for (let i = 0; i < NF; i++) { const a = r0() * Math.PI * 2, rr = Math.sqrt(r0()) * .085; fib.push({ y: Math.cos(a) * rr, z: Math.sin(a) * rr * .8, L: .24 * Math.sqrt(1 - (rr / .095) ** 2) + .02, r: .0035 + r0() * .0028, k: 0 }); }
  fib.sort((a, b) => a.y - b.y); fib.forEach((f, i) => f.k = i / NF);
  const fibM = cel417('#b8121e', '#3a0408', '#7a0c14', .3), fibM2 = cel417('#c81e28', '#4a080c', null, .3);
  const fibG = new THREE.CylinderGeometry(1, .2, 1, 9).rotateZ(Math.PI / 2).translate(-.5, 0, 0);   // along -X from the tear, tapered at the tear end (x = 0)
  S.fibL = new THREE.InstancedMesh(fibG, fibM, NF); S.fibR = new THREE.InstancedMesh(fibG, fibM, NF); add(S.fibL, S.muscleG); add(S.fibR, S.muscleG);
  fib.forEach((f, i) => { const cc = hex(['#ffffff', '#c89090', '#ffd0c8', '#a87070', '#ffffff'][i % 5]); S.fibL.setColorAt(i, cc); S.fibR.setColorAt(i, cc); });
  for (const im of [S.fibL, S.fibR]) { const h2 = new THREE.InstancedMesh(fibG, inkMat(.0025), NF); h2.instanceMatrix = im.instanceMatrix; im.add(h2); }
  const tendG = new THREE.ConeGeometry(.07, .12, 12).rotateZ(-Math.PI / 2);
  const tendM = cel417('#f0e6d8', '#8a7460', null, .3);
  const tL = add(M(tendG, tendM, .003), S.muscleG), tR = add(M(tendG.clone().rotateZ(Math.PI), tendM, .003), S.muscleG);
  const glowIM = new THREE.InstancedMesh(new THREE.SphereGeometry(.006, 6, 4), flatM('#ffb070', 2.5), NF * 2); add(glowIM, S.muscleG); glowIM.layers.enable(2);
  const needleG = new THREE.ConeGeometry(.004, .035, 8).rotateX(Math.PI / 2);
  S.needles = [0, 1].map(() => { const n = add(M(needleG, cel417('#dfe6ee', '#5a6672', null, .8), .002), S.muscleG); return n; });
  const threadM = new THREE.MeshBasicMaterial({ color: hex('#c8f6ff').multiplyScalar(2), toneMapped: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  S.threads = [0, 1].map(() => { const l = new THREE.Mesh(new THREE.BufferGeometry(), threadM); add(l, S.muscleG); l.layers.enable(2); return l; });
  S.muscle = (u, t = 0) => { S.muscleG.visible = u >= 0; if (u < 0) return; u = clamp(u, 0, 1);
    const m4b = new THREE.Matrix4(), q = new THREE.Quaternion(); let zi = 0, zy = 0, zz = 0;
    fib.forEach((f, i) => { const c = ss((u * 1.15 - f.k) * 6), gap = .11 * (1 - c), wob = (1 - c) * .012 * Math.sin(t * 9 + i);
      const curl = (1 - c) * .35 * (i % 2 ? 1 : -1);
      q.setFromEuler(new THREE.Euler(0, curl * .4, curl));
      m4b.compose(V3(-gap / 2, f.y + wob, f.z), q, V3(f.L, f.r * 1.0, f.r)); S.fibL.setMatrixAt(i, m4b);
      q.setFromEuler(new THREE.Euler(0, -curl * .4, -curl + Math.PI)); m4b.compose(V3(gap / 2, f.y - wob, f.z), q, V3(f.L, f.r, f.r)); S.fibR.setMatrixAt(i, m4b);
      const gl2 = c < .9 && c > .02 ? 1 : 0; m4b.compose(V3(-gap / 2, f.y, f.z), q.identity(), V3(gl2, gl2, gl2)); glowIM.setMatrixAt(i * 2, m4b); m4b.compose(V3(gap / 2, f.y, f.z), q, V3(gl2, gl2, gl2)); glowIM.setMatrixAt(i * 2 + 1, m4b);
      if (c > .02 && c < .9 && zi === 0) { zi = 1; zy = f.y; zz = f.z; } });
    S.fibL.instanceMatrix.needsUpdate = S.fibR.instanceMatrix.needsUpdate = glowIM.instanceMatrix.needsUpdate = true;
    tL.position.set(-.28, 0, 0); tR.position.set(.28, 0, 0);
    const working = zi && u < .99;
    S.needles.forEach((n, i) => { const s = i ? 1 : -1; n.visible = u < .99; const ph = t * 10 + i * Math.PI;
      n.position.set(s * (.035 + .01 * Math.sin(ph)), (working ? zy : .09) + .01 * Math.cos(ph), .11 + .02 * Math.max(0, Math.sin(ph))); S.muscleG.updateMatrixWorld(true); n.lookAt(S.muscleG.localToWorld(n.position.clone().add(V3(-s * .5, 0, -1)))); });
    S.threads.forEach((l, i) => { l.visible = !!working; if (!working) return; const s = i ? 1 : -1, a = S.needles[i].position, pts = [];
      for (let k = 0; k < 8; k++) { const v = k / 7, p = a.clone().lerp(V3(-s * .01 * Math.sin(t * 20 + k), zy + (v - .5) * .02, zz + .01), v); p.z += Math.sin(v * Math.PI) * .03; pts.push(p); }
      l.geometry.dispose(); l.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, .0018, 4); l.material.opacity = .6 + .4 * Math.sin(t * 25 + i); }); };

  // ---------------------------------------------------------------- lights
  S.hemi = add(new THREE.HemisphereLight(0xe8f4ff, 0x6a7a8a, .62));
  S.key = add(new THREE.DirectionalLight(0xf0f8ff, 1.35)); S.key.position.set(3, -4, 12); S.key.target.position.set(0, 0, 0); add(S.key.target); S.key.castShadow = true;
  Object.assign(S.key.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 30 }); S.key.shadow.mapSize.set(2048, 2048); S.key.shadow.bias = -.0005;
  S.fog = new THREE.FogExp2(hex('#8ab4d8'), .02);
  S.light = (t, o = {}) => {
    scene.background = hex('#0c1620'); scene.fog = S.fog; S.fog.color.set(o.fogCol || '#7aa6cc'); S.fog.density = o.fog ?? .018;
    const pod = o.pod ?? 1, dim = o.dim ?? 1, door = o.door ?? .4;
    S.key.intensity = 1.35 * dim; S.hemi.intensity = .62 * dim; S.panels.forEach((p, i) => p.material.color.set('#e8f4ff').multiplyScalar((1.2 + .2 * (i === 3 && Math.sin(t * 31) > .9 ? -1 : 0)) * dim));
    S.podL.intensity = 7 * pod * (1 + .12 * Math.sin(t * 3.1)); S.rowL.forEach((l, i) => l.intensity = 3 * dim * (1 + .1 * Math.sin(t * 2.3 + i)));
    S.caustic.intensity = 16 * pod; caT.offset.set(Math.sin(t * .7) * .15 + t * .03, Math.cos(t * .55) * .15); caT.rotation = Math.sin(t * .3) * .2;
    ripT.offset.set(t * .06, Math.sin(t * .8) * .05); S.ripple.material.opacity = .3 * pod;
    gelT.offset.x = Math.sin(t * .9) * .02;
    S.monL.intensity = 1.6; S.corrL.intensity = 8 * door;
    S.pods.forEach((P, k) => P.leds.forEach((l, i) => l.visible = Math.sin(t * (2 + i * .7) + k * 1.3 + i) > -.4));
    tkLook(o.base || '#eef6ff', o.shade || [.5, .58, .74], .15, '#dff2ff');
  };
  root.traverse(m => { if (m.isMesh && !m.material.transparent) m.layers.enable(1); });
  return S;
}
