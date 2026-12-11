// set_river: the river at the bottom of the town, the old stone bridge, the banks, and the black basalt hill (film absorb_touch,
// set `river_bridge`; helper bx-sets). Test scene: t = 0, 1, 2 ... picks a camera and a variant from TESTS (bottom of the file).
// The set itself is RIVER (options), buildRiver(), riverLights(), riverLive(t): self-contained, ready to move into a shared set library
// once the renderer can include one (request: docs/requests/bx-sets.md).
//
// Plan in metres (Z up). The river flows along x (west -x to east +x), 26 m wide, water at z = 0; banks rise to z = 4 at |y| > 20.
// The bridge carries the town's main road south over the river along y, at x = 0: deck z = 5.6, three arches, 7.2 m wide,
// parapets 1.05 m with lamps; the carved plaque on the west parapet near the north end. The north bank climbs to the town.
// The basalt hill (the cooled giant, RIVER.hill = 0 none, 1 hill) stands in the river west of the bridge at (-20, 1).
// Variants (RIVER.light): lava (red from above, steam, rain), cooling (night rain, last orange seams), dawn (grey, drizzle),
//   sunrise (soft gold, mist, moss starting), dusk (deep blue, lamps warming up, no hill).
scene.background = hex('#100810'); scene.fog = new THREE.FogExp2(hex('#2a1418'), 0.016);
cam.far = 900;
K_BLIND = false; if (typeof K_BAND !== 'undefined') K_BAND = false; if (typeof CALM !== 'undefined') CALM = 1;   // absorb_touch: no head band (lead 2026-12-11); guarded until the core flag reaches this branch
K_FACE = [[[0, 'calm']], [0.7, 2.6, 4.4], []];
const RIVER = { light: 'lava', hill: 1 };
const DECK = 5.6, BW = 7.2, BL = 44, HILL = V3(-20, 1, 0);
const LIVE = { lights: {}, lamps: [], steam: [], ripples: [], mist: [] };
HOME.K = [V3(1.2, -22, 0), Math.PI / 2 + 0.5];
const KST = P({ twist: 0.05, lean: 0.03, hz: 0.83, LF: [0.06, 0.12], RF: [-0.04, -0.12], LH: [0.05, 0.25, 0.8], RH: [0.04, -0.25, 0.79], poleL: [-0.3, 0.5, -1], poleR: [-0.3, -0.5, -1], idle: 1 });
KEYS = { K: [[0, KST], [30, KST]] };
function rod(a, b, r0, mat, ol = 0.004) { const m = M(geo(...capsuleGeo(a.distanceTo(b), r0, r0, 10, 3)), mat, ol); segPlace(m, a, b); return m; }
const noise = (t, s) => 0.5 + 0.25 * Math.sin(t * 7.3 + s) + 0.15 * Math.sin(t * 13.1 + s * 2.3) + 0.1 * Math.sin(t * 23.7 + s * 0.7);

// ground: the river bed and both banks (north bank climbs to the town); the road ramps onto the bridge on both ends
function groundH(x, y) {
  const ay = Math.abs(y), bank = ay < 13 ? -1.6 + 0.4 * Math.cos(y * 0.5) : -1.6 + Math.min(1, (ay - 13) / 9) ** 1.4 * 5.8;
  const rough = Math.sin(x * 0.21 + y * 0.13) * 0.4 + Math.sin(x * 0.07 - y * 0.05) * 0.8 + Math.sin(x * 0.6 + 1.7) * Math.sin(y * 0.5) * 0.15;
  const north = y > 22 ? (y - 22) * 0.07 + Math.max(0, Math.abs(x) - 12) * 0.05 : 0;
  return bank + rough * clamp((ay - 11) / 6, 0.2, 1) + north;
}
function stoneT(seed, o = {}) {
  return texCanvas(512, 512, (c, w, h) => { const r = rng(seed); c.fillStyle = '#3a3430'; c.fillRect(0, 0, w, h);
    let y = 0; while (y < h) { const rh = 34 + r() * 26; let x = -r() * 40; while (x < w) { const rw = 50 + r() * 70, v = 0.75 + r() * 0.35, k = r(), b = k < 0.5 ? [140, 132, 118] : k < 0.8 ? [122, 116, 108] : [150, 140, 120];
      c.fillStyle = `rgb(${b.map(q => Math.round(q * v))})`; c.fillRect(x + 3, y + 3, rw - 6, rh - 6); const gg = c.createLinearGradient(0, y, 0, y + rh); gg.addColorStop(0, 'rgba(255,250,240,.12)'); gg.addColorStop(1, 'rgba(0,0,0,.25)'); c.fillStyle = gg; c.fillRect(x + 3, y + 3, rw - 6, rh - 6);
      for (let q = 0; q < 30; q++) { c.fillStyle = `rgba(${r() < 0.5 ? '20,18,16' : '200,190,170'},${r() * 0.15})`; c.fillRect(x + r() * rw, y + r() * rh, 2 + r() * 4, 2); } x += rw; } y += rh; }
    // moss and lichen, damp streaks, a waterline stain
    for (let i = 0; i < (o.moss ?? 60); i++) { c.fillStyle = `rgba(${r() < 0.7 ? '70,96,50' : '150,150,90'},${0.25 + r() * 0.4})`; c.beginPath(); c.ellipse(r() * w, (o.mossLow ? 0.5 + r() * 0.5 : r()) * h, 4 + r() * 18, 3 + r() * 8, r() * 3, 0, 7); c.fill(); }
    for (let i = 0; i < 30; i++) { const x = r() * w, L = 40 + r() * 160; const g2 = c.createLinearGradient(0, 0, 0, L); g2.addColorStop(0, 'rgba(10,10,8,.35)'); g2.addColorStop(1, 'rgba(10,10,8,0)'); c.save(); c.translate(x, r() * h * 0.6); c.fillStyle = g2; c.fillRect(0, 0, 3 + r() * 6, L); c.restore(); } });
}
// ---------------------------------------------------------------- the set
function buildRiver() {
  const r = rng(17);
  LIVE.skyM = new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false }); const sky = new THREE.Mesh(new THREE.SphereGeometry(800, 32, 16), LIVE.skyM); sky.rotation.x = Math.PI / 2; scene.add(sky);
  // ground heightfield (mud and stones at the water, grass higher; vertex colours)
  { const g2 = new THREE.PlaneGeometry(320, 220, 200, 140), p = g2.attributes.position, cols = [];
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i) + 30, z = groundH(x, y); p.setY(i, y); p.setZ(i, z); const u = clamp((z + 0.4) / 3, 0, 1), k = 0.85 + 0.3 * Math.sin(x * 0.9 + y * 0.7) * Math.sin(x * 0.23 - y * 0.4);
      const mud = [0.3, 0.26, 0.22], grass = [0.26, 0.32, 0.2]; cols.push(...mud.map((q, n) => lerp(q, grass[n], u) * k)); }
    g2.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); g2.computeVertexNormals();
    const gT = texCanvas(512, 512, (c, w, h) => { const rr = rng(5); c.fillStyle = '#d0ccc4'; c.fillRect(0, 0, w, h); for (let i = 0; i < 6000; i++) { c.fillStyle = `rgba(${rr() < 0.5 ? '20,16,12' : '255,250,240'},${rr() * 0.18})`; c.beginPath(); c.arc(rr() * w, rr() * h, 1 + rr() * 4, 0, 7); c.fill(); } });
    gT.wrapS = gT.wrapT = THREE.RepeatWrapping; gT.repeat.set(50, 34);
    const gm = toon('#ffffff', '#3a3034', { map: gT, rimAmt: 0, mid: '#6a5e5c', step: 0.32 }); gm.vertexColors = true; LIVE.groundM = gm;
    const gr = new THREE.Mesh(g2, gm); gr.receiveShadow = true; scene.add(gr); }
  // water: a mirror under a dark see-through layer (ripples and foam in the alpha), current streaks
  { const refl = new Reflector(new THREE.PlaneGeometry(320, 30), { textureWidth: W / 2, textureHeight: H / 2, color: 0x6a6a74, clipBias: 0.003 }); refl.position.set(0, 0, -0.01); scene.add(refl);
    const wT = texCanvas(1024, 256, (c, w, h) => { const rr = rng(8); c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(0,0,0,${rr() * 0.12})`; c.fillRect(rr() * w, rr() * h, 20 + rr() * 120, 1 + rr() * 2); } });
    const aT = texCanvas(512, 128, (c, w, h) => { const rr = rng(9); c.fillStyle = '#b8b8b8'; c.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(60,60,60,${rr() * 0.5})`; c.fillRect(rr() * w, rr() * h, 10 + rr() * 60, 1 + rr() * 3); } for (let i = 0; i < 120; i++) { c.fillStyle = `rgba(255,255,255,${rr() * 0.5})`; c.fillRect(rr() * w, rr() * h, 6 + rr() * 30, 1); } });
    for (const tx of [wT, aT]) { tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(8, 1); }
    const wm = toon('#2a2c34', '#101118', { map: wT, rimAmt: 0, step: 0.3, mid: '#1c1e26' }); wm.transparent = true; wm.alphaMap = aT; wm.depthWrite = false; LIVE.waterM = wm; LIVE.waterT = [wT, aT];
    const w2 = new THREE.Mesh(new THREE.PlaneGeometry(320, 30), wm); w2.position.set(0, 0, 0.005); w2.receiveShadow = true; scene.add(w2); }
  // the bridge: three arches extruded across its width (local shape: u along the bridge = world y, v up; extruded along world x)
  const stM = toon('#ffffff', '#2e2826', { map: stoneT(3), rim: '#ffb890', rimAmt: 0.35, mid: '#6a605a', step: 0.34 }); stM.map.wrapS = stM.map.wrapT = THREE.RepeatWrapping; stM.map.repeat.set(0.25, 0.25);
  { const s = new THREE.Shape(); s.moveTo(-BL / 2, -2.5); s.lineTo(BL / 2, -2.5); s.lineTo(BL / 2, DECK); s.lineTo(-BL / 2, DECK); s.closePath();
    for (const yc of [-10, 0, 10]) { const hw = 4.2, sp = 0.9, hp = new THREE.Path(); hp.moveTo(yc - hw, -2.3); hp.lineTo(yc + hw, -2.3); hp.lineTo(yc + hw, sp); for (let k = 1; k < 24; k++) { const a = Math.PI * k / 24; hp.lineTo(yc + Math.cos(a) * hw, sp + Math.sin(a) * hw); } hp.lineTo(yc - hw, sp); hp.closePath(); s.holes.push(hp); }
    const eg = new THREE.ExtrudeGeometry(s, { depth: BW, bevelEnabled: false, curveSegments: 20 }); eg.translate(0, 0, -BW / 2);
    eg.applyMatrix4(new THREE.Matrix4().makeBasis(V3(0, 1, 0), V3(0, 0, 1), V3(1, 0, 0)));
    const br = M(eg, stM, 0.02); br.castShadow = true;
    // voussoirs: a ring of dressed stones round each arch face (both sides), cutwaters at the piers
    const vM = toon('#9a9080', '#2e2824', { rim: '#ffc8a0', rimAmt: 0.3, mid: '#686054' });
    for (const yc of [-10, 0, 10]) for (const sx of [-1, 1]) for (let k = 0; k <= 12; k++) { const a = Math.PI * k / 12, rr = 4.2 + 0.35; const b = box(0.14, 0.95, 0.7, vM, [sx * (BW / 2 + 0.06), yc + Math.cos(a) * rr, 0.9 + Math.sin(a) * rr], 0.004); b.rotation.x = -(Math.PI / 2 - a); }
    for (const yc of [-5, 5]) for (const sx of [-1, 1]) { const cw = new THREE.ConeGeometry(1.0, 3.6, 4, 1).rotateX(Math.PI / 2); const m = M(cw, stM, 0.01); m.position.set(sx * (BW / 2 + 0.5), yc, 0.6); m.rotation.z = Math.PI / 4; m.scale.set(1, 0.8, 1); }
    // deck: setts, kerbs; parapets with coping stones; four lamps
    const sett = texCanvas(256, 256, (c, w, h) => { const rr = rng(11); c.fillStyle = '#4a4440'; c.fillRect(0, 0, w, h); for (let row = 0; row < 8; row++) for (let k = 0; k < 6; k++) { const v = 0.7 + rr() * 0.4; c.fillStyle = `rgb(${Math.round(130 * v)},${Math.round(124 * v)},${Math.round(116 * v)})`; c.fillRect(k * 43 + (row % 2) * 21 + 2, row * 32 + 2, 39, 28); } });
    sett.wrapS = sett.wrapT = THREE.RepeatWrapping; sett.repeat.set(3, 18);
    const dk = new THREE.Mesh(new THREE.PlaneGeometry(BW - 0.6, BL + 10), toon('#ffffff', '#2a2428', { map: sett, rimAmt: 0, mid: '#6a6260' })); dk.position.set(0, 0, DECK + 0.01); dk.receiveShadow = true; scene.add(dk);
    const cop = toon('#c8beac', '#3e3834', { rim: '#ffd0a8', rimAmt: 0.5, mid: '#8a8274' });
    for (const sx of [-1, 1]) { const pm = toon('#ffffff', '#2e2826', { map: stoneT(7 + sx, { moss: 90 }), rim: '#ffb890', rimAmt: 0.35, mid: '#6a605a' }); pm.map.wrapS = pm.map.wrapT = THREE.RepeatWrapping; pm.map.repeat.set(11.5, 0.25);
      box(0.4, BL + 2, 1.0, pm, [sx * (BW / 2 - 0.2), 0, DECK + 0.5], 0.008);
      for (let y = -BL / 2 - 0.5; y < BL / 2 + 1; y += 1.1) { const b = box(0.52, 1.06, 0.16, cop, [sx * (BW / 2 - 0.2), y + 0.55, DECK + 1.08], 0.004); b.rotation.z = (r() - 0.5) * 0.02; } }
    const iron = toon('#2a2a30', '#0a0a0e', { rim: '#ffc8a0', rimAmt: 0.9 });
    for (const [sx, y] of [[-1, -14], [1, -4], [-1, 6], [1, 16]]) { const x = sx * (BW / 2 - 0.2), z0 = DECK + 1.16;
      cyl(0.11, 0.4, iron, [x, y, z0 + 0.2], 0.005); cyl(0.05, 3.0, iron, [x, y, z0 + 1.7], 0.004);
      const lan = M(new THREE.CylinderGeometry(0.2, 0.14, 0.5, 6).rotateX(Math.PI / 2), iron, 0.004); lan.position.set(x, y, z0 + 3.45); lan.material = lan.material.clone();
      const gl2 = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.12, 0.38, 6).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: hex('#ffd890') })); gl2.position.set(x, y, z0 + 3.42); scene.add(gl2);
      const cap = M(new THREE.ConeGeometry(0.28, 0.22, 6).rotateX(Math.PI / 2), iron, 0.004); cap.position.set(x, y, z0 + 3.8);
      const pl = new THREE.PointLight(hex('#ffc878'), 22, 9, 1.5); pl.position.set(x - sx * 0.3, y, z0 + 3.3); scene.add(pl); LIVE.lamps.push([pl, gl2]); }
    // the carved plaque on the outer face of the west parapet, near the north end: a mountain with flames and a year, half under moss
    const plT = texCanvas(512, 256, (c, w, h) => { const rr = rng(21); c.fillStyle = '#8a8274'; c.fillRect(0, 0, w, h); for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(${rr() < 0.5 ? '30,28,24' : '220,210,190'},${rr() * 0.15})`; c.fillRect(rr() * w, rr() * h, 2, 2); }
      c.strokeStyle = 'rgba(30,26,22,.8)'; c.lineWidth = 6; c.strokeRect(14, 14, w - 28, h - 28);
      c.lineWidth = 7; c.lineJoin = 'round'; c.beginPath(); c.moveTo(70, 200); c.lineTo(160, 80); c.lineTo(190, 100); c.lineTo(220, 80); c.lineTo(310, 200); c.stroke();
      c.lineWidth = 5; for (const [x0, k] of [[178, 0], [200, 1], [190, 2]]) { c.beginPath(); c.moveTo(x0, 80); c.quadraticCurveTo(x0 - 18 + k * 9, 52, x0 + 4, 30 - k * 6); c.quadraticCurveTo(x0 + 10, 55, x0 + 4, 80); c.stroke(); }
      c.font = 'bold 64px Georgia, serif'; c.fillStyle = 'rgba(30,26,22,.82)'; c.fillText('1826', 330, 160);
      for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(${rr() < 0.7 ? '60,90,44' : '130,140,80'},${0.5 + rr() * 0.4})`; c.beginPath(); c.ellipse(rr() < 0.6 ? w - rr() * 220 : rr() * w, h - rr() * rr() * h, 4 + rr() * 16, 3 + rr() * 8, rr() * 3, 0, 7); c.fill(); } });
    const plq = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.2, 0.6), [toon('#8a8274', '#2a2622'), toon('#8a8274', '#2a2622'), toon('#8a8274', '#2a2622'), toon('#8a8274', '#2a2622'), toon('#8a8274', '#2a2622'), toon('#8a8274', '#2a2622')]);
    plq.position.set(-(BW / 2 + 0.03), 17.5, DECK + 0.5); plq.castShadow = true; scene.add(plq); LIVE.plaque = plq;
    plane(1.16, 0.58, toon('#ffffff', '#2a2622', { map: plT, rimAmt: 0.3, rim: '#ffd0a0', mid: '#6a6258' }), V3(-(BW / 2 + 0.065), 17.5, DECK + 0.5), V3(-1, 0, 0));
    // road ramps off both ends (the deck continues into the banks)
    for (const sy of [-1, 1]) { const rp = new THREE.Mesh(new THREE.BoxGeometry(BW, 30, DECK + 2), stM); rp.position.set(0, sy * (BL / 2 + 15), (DECK - 2) / 2 - 0.0); scene.add(rp); rp.receiveShadow = true; rp.castShadow = true;
      const rd = new THREE.Mesh(new THREE.PlaneGeometry(BW - 0.6, 30), toon('#3a3640', '#141218', { rimAmt: 0 })); rd.position.set(0, sy * (BL / 2 + 15), DECK + 0.012); rd.receiveShadow = true; scene.add(rd); } }
  // riverbank detail: boulders at the waterline, reeds, a rowing boat pulled up, a mooring post, rubbish caught in the reeds
  { const rock = toon('#5a524a', '#1a1614', { rim: '#ffb890', rimAmt: 0.6, mid: '#3a342e' });
    for (let k = 0; k < 160; k++) { const x = (r() - 0.5) * 160, sy = r() < 0.5 ? -1 : 1, y = sy * (12.5 + r() * 4), s = 0.15 + r() * r() * 1.2, m = M(new THREE.DodecahedronGeometry(s, 0), rock, 0.006); m.position.set(x, y, Math.max(groundH(x, y), -0.3) + s * 0.2); m.scale.z = 0.6; m.rotation.set(r(), r(), r() * 3); }
    const reed = new THREE.LineBasicMaterial({ color: hex('#5a6a3a') }); const rp2 = []; for (let k = 0; k < 2200; k++) { const x = (r() - 0.5) * 150, sy = r() < 0.5 ? -1 : 1, y = sy * (12.8 + r() * 3.5), z = groundH(x, y), L = 0.5 + r() * 1.1; if (Math.abs(x) < 5) continue; rp2.push(x, y, z, x + (r() - 0.5) * 0.2, y + (r() - 0.5) * 0.1, z + L); }
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(rp2, 3)); LIVE.reeds = new THREE.LineSegments(rg, reed); scene.add(LIVE.reeds);
    const boatM = toon('#4a6a7a', '#14202a', { rim: '#ffd0a8', rimAmt: 0.8, mid: '#30485a' }); const bt = M(geo(...ellipGeo(1.8, 0.62, 0.32, 20, 8, (x, y, z) => [x, y, Math.min(z, 0.12)])), boatM, 0.012); bt.position.set(14, -14.2, groundH(14, -14.2) + 0.2); bt.rotation.set(0.1, 0.12, 0.3);
    rod(V3(10, -13.2, groundH(10, -13.2) - 0.3), V3(10.05, -13.2, groundH(10, -13.2) + 1.1), 0.09, toon('#4a3a2a', '#140c06', { rim: '#ffb890' }), 0.006); }
  // the north bank: a retaining wall and the first houses of the town; the south bank: trees and a path
  { const wall = toon('#ffffff', '#2a2422', { map: stoneT(31, { moss: 140, mossLow: true }), rimAmt: 0.2, mid: '#5a504a' }); wall.map.wrapS = wall.map.wrapT = THREE.RepeatWrapping; wall.map.repeat.set(16, 1);
    for (const sx of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(70, 1.2, 4.6), wall); b.position.set(sx * (BW / 2 + 35.2), 18.2, 2.0); b.castShadow = true; b.receiveShadow = true; scene.add(b); }
    const PALC = ['#c8a878', '#d8c8a8', '#a8b4b8', '#c89a84', '#b8b090'];
    for (let k = 0; k < 22; k++) { const sx = k % 2 ? 1 : -1, x = sx * (8 + (k >> 1) * 6 + r() * 2), y = 24 + r() * 10, w = 5 + r() * 3, h = 6 + r() * 5, z0 = groundH(x, y);
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, 6, h), toon(PALC[k % 5], '#22181c', { rimAmt: 0.3, rim: '#ffb890', mid: '#6a5650' })); b.position.set(x, y + 3, z0 + h / 2); b.castShadow = true; b.receiveShadow = true; scene.add(b);
      const rf = new THREE.Mesh(new THREE.ConeGeometry(w * 0.75, 2.4, 4).rotateX(Math.PI / 2), toon('#6a3a2e', '#1a0c0a', { rim: '#ff9a6a', rimAmt: 0.5 })); rf.rotation.z = Math.PI / 4; rf.scale.set(1, 6 / w, 1); rf.position.set(x, y + 3, z0 + h + 1.2); rf.castShadow = true; scene.add(rf);
      for (let q = 0; q < 3; q++) { const lw = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.1), new THREE.MeshBasicMaterial({ color: hex(r() < 0.75 ? '#ffc070' : '#2a2a34') })); lw.position.set(x + (q - 1) * w * 0.3, y - 0.02, z0 + 2 + r() * (h - 3)); lw.up.set(0, 0, 1); lw.lookAt(lw.position.clone().add(V3(0, -1, 0))); scene.add(lw); LIVE.wins = (LIVE.wins || []).concat([lw]); } }
    const trunk = toon('#3a2a22', '#120a08', { rim: '#ff9a6a' }), crown = toon('#2e4a32', '#0c160e', { rim: '#ff9a6a', rimAmt: 0.6, mid: '#1e3222' });
    for (let k = 0; k < 16; k++) { const x = (r() - 0.5) * 120, y = -22 - r() * 30; if (Math.abs(x) < 8) continue; const z0 = groundH(x, y), hh = 4 + r() * 3; rod(V3(x, y, z0), V3(x, y, z0 + hh), 0.18, trunk, 0.006);
      for (let q = 0; q < 4; q++) { const m = M(geo(...ellipGeo(1.6 + r(), 1.6 + r(), 1.3 + r() * 0.5, 14, 8)), crown, 0.012); m.position.set(x + (r() - 0.5) * 2, y + (r() - 0.5) * 2, z0 + hh + r() * 1.5); } } }
  // the basalt hill: black glass in plates; glowing seams (an additive crack layer) that cool as the variant asks; moss at sunrise
  { const g2 = new THREE.IcosahedronGeometry(1, 5), p = g2.attributes.position;
    for (let i = 0; i < p.count; i++) { const v = V3(p.getX(i), p.getY(i), p.getZ(i)); const k = 1 + 0.08 * Math.sin(v.x * 7 + v.y * 3) + 0.06 * Math.sin(v.y * 11 - v.z * 5) + 0.05 * Math.sin(v.z * 13 + v.x * 9); v.multiplyScalar(k); p.setXYZ(i, v.x * 15, v.y * 12, Math.max(v.z, -0.2) * 16); }
    g2.computeVertexNormals(); const g3 = g2.toNonIndexed(); g3.computeVertexNormals();      // faceted: flat plates of glassy rock
    const bas = toon('#2a2a32', '#060608', { rim: '#ff8a4a', rimAmt: 1.0, mid: '#16161c', step: 0.36 }); LIVE.basM = bas; LIVE.basC = toon('#30323a', '#08080c', { rim: '#c8d0e8', rimAmt: 0.8, mid: '#1a1a22', step: 0.36 });
    const hill = M(g3, bas, 0.06); hill.position.copy(HILL).add(V3(0, 0, -2.2)); LIVE.hill = [hill];
    const crT = texCanvas(1024, 512, (c, w, h) => { const rr = rng(44); c.fillStyle = '#000'; c.fillRect(0, 0, w, h); c.lineCap = 'round';
      const crack = (x, y, a, L, wd, d) => { if (d > 4 || L < 4) return; c.strokeStyle = `rgba(255,${110 + rr() * 90},40,${0.55 + rr() * 0.45})`; c.lineWidth = wd; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 6; k++) { a += (rr() - 0.5) * 0.7; x += Math.cos(a) * L / 6; y += Math.sin(a) * L / 6; c.lineTo(x, y); } c.stroke(); crack(x, y, a + 0.6, L * 0.6, wd * 0.65, d + 1); if (rr() < 0.7) crack(x, y, a - 0.7, L * 0.55, wd * 0.6, d + 1); };
      for (let i = 0; i < 40; i++) crack(rr() * w, rr() * h, rr() * 6.28, 60 + rr() * 90, 1.2 + rr() * 2.2, 0); });
    const cm = new THREE.MeshBasicMaterial({ map: crT, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }); LIVE.seamM = cm;
    const sg = new THREE.SphereGeometry(1, 48, 24); const sm = new THREE.Mesh(sg, cm); sm.scale.set(15.6, 12.6, 16.4); sm.position.copy(HILL).add(V3(0, 0, -2.2)); scene.add(sm); LIVE.hill.push(sm);
    const moss = new THREE.MeshBasicMaterial({ color: hex('#3e5a2a'), transparent: true, opacity: 0.0, depthWrite: false }); LIVE.mossM = moss;
    for (let k = 0; k < 160; k++) { const a = r() * 6.28, e = r() * 0.9, m = new THREE.Mesh(new THREE.CircleGeometry(0.12 + r() * 0.35, 6), moss); const n = V3(Math.cos(a) * Math.cos(e), Math.sin(a) * Math.cos(e), Math.sin(e)); m.position.set(HILL.x + n.x * 15.3, HILL.y + n.y * 12.3, -2.2 + n.z * 16.3); m.lookAt(m.position.clone().add(n)); scene.add(m); LIVE.hill.push(m); } }
  // steam columns off the water and the hill, rain, ripples, dawn mist
  { const stT = texCanvas(64, 64, (c) => { const g2 = c.createRadialGradient(32, 32, 0, 32, 32, 32); g2.addColorStop(0, 'rgba(255,255,255,.6)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g2; c.fillRect(0, 0, 64, 64); });
    for (let k = 0; k < 70; k++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: stT, transparent: true, depthWrite: false, opacity: 0.3 })); scene.add(sp); LIVE.steam.push([sp, r(), r(), r()]); }
    for (let k = 0; k < 40; k++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: stT, transparent: true, depthWrite: false, opacity: 0.0, color: hex('#e8e4f0') })); scene.add(sp); LIVE.mist.push([sp, r(), r(), r()]); }
    const n = 5000, pos = new Float32Array(n * 6), rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    LIVE.rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: hex('#c0c8ff'), transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false })); LIVE.rain.frustumCulled = false; scene.add(LIVE.rain);
    LIVE.rainSeeds = Array.from({ length: n }, () => [r(), r(), r(), r()]);
    const ringM = new THREE.MeshBasicMaterial({ color: hex('#d0d8ff'), transparent: true, opacity: 0.2, depthWrite: false, blending: THREE.AdditiveBlending }); LIVE.ringM = ringM;
    for (let k = 0; k < 400; k++) { const x = (r() - 0.5) * 60, y = (r() - 0.5) * 24, rad = 0.05 + r() * 0.15, m = new THREE.Mesh(new THREE.RingGeometry(rad * 0.86, rad, 20), ringM); m.position.set(x, y, 0.02); scene.add(m); LIVE.ripples.push([m, r()]); } }
}
// ---------------------------------------------------------------- lights and variants
function skyTex(stops) { return texCanvas(64, 512, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, 0, h); stops.forEach(([u, col]) => g2.addColorStop(u, col)); c.fillStyle = g2; c.fillRect(0, 0, w, h); }); }
const VARIANTS = {
  lava:    { sky: [[0, '#0a0408'], [0.42, '#3a0c10'], [0.5, '#a83a18'], [0.54, '#3a1410'], [1, '#100808']], fog: '#3a1a1c', fogD: 0.016, key: ['#ff5a1a', 2.6], fill: ['#6a7aff', 0.25], seam: 1, steam: 1, rain: 1, lamps: 1, mist: 0, moss: 0, hill: 1, grade: 'lava' },
  cooling: { sky: [[0, '#06060e'], [0.42, '#16142a'], [0.5, '#4a2028'], [0.54, '#1a1424'], [1, '#08060c']], fog: '#1c1824', fogD: 0.018, key: ['#ff6a3a', 0.8], fill: ['#7a8aff', 0.4], seam: 0.35, steam: 0.7, rain: 1, lamps: 1, mist: 0, moss: 0, hill: 1, grade: 'night' },
  dawn:    { sky: [[0, '#4a5a74'], [0.42, '#7a8aa0'], [0.5, '#b8bcc8'], [0.54, '#7a8090'], [1, '#2a2e38']], fog: '#8a90a0', fogD: 0.014, key: ['#c8d0e0', 1.3], fill: ['#8a9ac0', 0.4], seam: 0.05, steam: 0.5, rain: 0.4, lamps: 1, mist: 0.6, moss: 0, hill: 1, grade: 'dawn' },
  sunrise: { sky: [[0, '#5a7aaa'], [0.42, '#b0c0d8'], [0.5, '#ffd8a8'], [0.54, '#e0b898'], [1, '#5a4a48']], fog: '#d8c0a8', fogD: 0.01, key: ['#ffd8a0', 3.0], fill: ['#8ab0ff', 0.5], seam: 0, steam: 0, rain: 0, lamps: 0, mist: 1, moss: 1, hill: 1, grade: 'sunrise' },
  dusk:    { sky: [[0, '#0a1030'], [0.42, '#1c2c5a'], [0.5, '#5a5a8a'], [0.54, '#2a2a50'], [1, '#0a0a18']], fog: '#2a3050', fogD: 0.012, key: ['#6a7ac8', 1.0], fill: ['#4a5aa0', 0.3], seam: 0, steam: 0, rain: 0, lamps: 0.6, mist: 0, moss: 0, hill: 0, grade: 'dusk' },
};
let VAR = VARIANTS.lava;
function riverLights() {
  const L = LIVE.lights;
  const key = new THREE.DirectionalLight(hex('#ff5a1a'), 2.6); key.position.set(-30, 80, 70); key.target.position.set(0, 0, 0); scene.add(key); scene.add(key.target); L.key = key;
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0006; Object.assign(key.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45, near: 10, far: 250 });
  const fill = new THREE.DirectionalLight(hex('#6a7aff'), 0.25); fill.position.set(30, -60, 25); scene.add(fill); L.fill = fill;
  const hillGlow = new THREE.PointLight(hex('#ff6a2a'), 0, 40, 1.3); hillGlow.position.copy(HILL).add(V3(8, -6, 6)); scene.add(hillGlow); L.hillGlow = hillGlow;
}
function setVariant(name) {
  VAR = VARIANTS[name]; RIVER.light = name; const L = LIVE.lights;
  scene.fog.color = hex(VAR.fog); scene.fog.density = VAR.fogD; scene.background = hex(VAR.sky[1][1]); LIVE.skyM.map = skyTex(VAR.sky); LIVE.skyM.needsUpdate = true;
  L.key.color = hex(VAR.key[0]); L.key.intensity = VAR.key[1]; L.fill.color = hex(VAR.fill[0]); L.fill.intensity = VAR.fill[1];
  if (name === 'sunrise') L.key.position.set(90, 10, 20); else if (name === 'dawn') L.key.position.set(40, -40, 50); else L.key.position.set(-30, 80, 70);
  L.hillGlow.intensity = 900 * VAR.seam; L.hillGlow.visible = VAR.seam > 0.1 && VAR.hill > 0;
  for (const m of LIVE.hill) m.visible = VAR.hill > 0; LIVE.hill[0].material = VAR.seam > 0.2 ? LIVE.basM : LIVE.basC;
  LIVE.seamM.opacity = VAR.seam; LIVE.seamM.visible = VAR.seam > 0.02; LIVE.mossM.opacity = 0.85 * VAR.moss;
  for (const [pl, gl2] of LIVE.lamps) { pl.visible = VAR.lamps > 0; pl.intensity = 22 * VAR.lamps; gl2.material.color = hex(VAR.lamps > 0 ? '#ffd890' : '#8a8a80'); }
  for (const w of LIVE.wins || []) w.visible = VAR.lamps > 0;
  LIVE.rain.visible = VAR.rain > 0; LIVE.rain.material.opacity = 0.22 * VAR.rain; LIVE.ringM.opacity = 0.2 * VAR.rain;
  LIVE.groundM.color = hex(name === 'sunrise' ? '#ffffff' : name === 'dawn' ? '#c8ccd8' : '#b0a8a8');
  LIVE.waterM.color = hex(name === 'sunrise' ? '#5a6a78' : name === 'dawn' ? '#4a5260' : '#2a2c34');
}
function riverLive(t) {
  const L = LIVE.lights;
  if (VAR.seam > 0.1) { L.hillGlow.intensity = 900 * VAR.seam * (0.8 + 0.3 * noise(t * 0.5, 2)); LIVE.seamM.opacity = VAR.seam * (0.75 + 0.3 * noise(t * 0.6, 4)); }
  if (name0() === 'lava') L.key.intensity = 2.6 * (0.9 + 0.15 * noise(t * 0.4, 1));
  LIVE.waterT[0].offset.x = t * 0.05; LIVE.waterT[1].offset.x = t * 0.08;
  for (const [sp, a, b, c2] of LIVE.steam) { const life = (t * 0.1 * (0.6 + a) + b) % 1, onHill = c2 < 0.6;
    const x = onHill ? HILL.x + (a - 0.5) * 26 : (a - 0.5) * 60, y = onHill ? HILL.y + (b - 0.5) * 18 : (c2 - 0.8) * 60, z = (onHill ? 6 : 0.4) + life * (onHill ? 22 : 6);
    sp.position.set(x + life * 3, y, z); const s = (onHill ? 5 : 2.5) + life * (onHill ? 12 : 5); sp.scale.set(s, s, 1); sp.material.opacity = 0.35 * VAR.steam * Math.sin(Math.PI * life);
    sp.material.color = hex(VAR.seam > 0.5 ? (life < 0.5 ? '#ffa070' : '#8a5050') : VAR.seam > 0.2 ? '#b08080' : '#c8c8d0'); sp.visible = VAR.steam > 0; }
  for (const [sp, a, b, c2] of LIVE.mist) { const x = (a - 0.5) * 90 + t * 0.3, y = (b - 0.5) * 22; sp.position.set(x, y, 0.8 + c2 * 1.5); sp.scale.set(14, 4, 1); sp.material.opacity = 0.25 * VAR.mist; sp.visible = VAR.mist > 0; }
  if (VAR.rain > 0) { const P2 = LIVE.rain.geometry.attributes.position, c = cam.position;
    for (let i = 0; i < LIVE.rainSeeds.length; i++) { const [a, b, s, d] = LIVE.rainSeeds[i], x = c.x - 20 + a * 40, y = c.y - 20 + b * 40, z = c.z - 8 + (18 - ((s * 18 + t * 11 * (0.85 + 0.3 * d)) % 18)), Lr = 0.5 + 0.4 * d;
      P2.setXYZ(2 * i, x, y, z); P2.setXYZ(2 * i + 1, x + 0.05 * Lr, y - 0.03 * Lr, z - Lr); }
    P2.needsUpdate = true; for (const [m, ph] of LIVE.ripples) { const u = (t * 1.6 + ph) % 1; m.scale.setScalar(0.3 + u * 1.4); m.visible = u < 0.85; } }
  else for (const [m] of LIVE.ripples) m.visible = false;
}
const name0 = () => RIVER.light;
// ---------------------------------------------------------------- grade
const GRADES = {
  lava:    { bloom: 0.85, top: 'rgba(255,90,40,.28)', mid: 'rgba(160,60,60,.12)', bot: 'rgba(90,60,120,.25)', vig: 'rgba(14,2,4,.6)', f: 'saturate(0.95) contrast(1.06)' },
  night:   { bloom: 0.75, top: 'rgba(110,100,180,.25)', mid: 'rgba(120,90,140,.12)', bot: 'rgba(200,120,90,.18)', vig: 'rgba(4,2,12,.6)', f: 'saturate(0.9) contrast(1.06)' },
  dawn:    { bloom: 0.5, top: 'rgba(170,185,210,.3)', mid: 'rgba(150,160,180,.15)', bot: 'rgba(120,125,140,.2)', vig: 'rgba(10,12,20,.45)', f: 'saturate(0.7) contrast(1.02) brightness(1.1)' },
  sunrise: { bloom: 0.6, top: 'rgba(255,210,150,.25)', mid: 'rgba(255,190,140,.12)', bot: 'rgba(150,130,160,.2)', vig: 'rgba(30,14,10,.4)', f: 'saturate(0.95) contrast(1.03) brightness(1.06)' },
  dusk:    { bloom: 0.6, top: 'rgba(90,110,220,.3)', mid: 'rgba(120,110,180,.15)', bot: 'rgba(200,150,120,.18)', vig: 'rgba(4,4,20,.55)', f: 'saturate(0.9) contrast(1.04)' },
};
function rain2d(seed) { if (!VAR.rain) return; const r = rng(seed); g.save(); g.lineCap = 'round';
  for (let i = 0; i < 80 * VAR.rain; i++) { const x = r() * W, y = r() * H, L2 = 40 + r() * 170, a = 0.1 + r() * 0.35; g.strokeStyle = VAR.seam > 0.5 ? `rgba(255,200,180,${a})` : `rgba(225,232,255,${a})`; g.lineWidth = 1 + r() * 2.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x - L2 * 0.05, y + L2); g.stroke(); }
  g.restore(); }
function grade(seed) {
  const G3 = GRADES[VAR.grade];
  bg2.filter = 'brightness(0.66) contrast(2.6) blur(8px)'; bg2.clearRect(0, 0, W / 4, H / 4); bg2.drawImage(cv, 0, 0, W / 4, H / 4); bg2.filter = 'none';
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = G3.bloom; g.drawImage(bloomC, 0, 0, W, H); g.restore();
  g.save(); g.globalCompositeOperation = 'soft-light'; let gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, G3.top); gr.addColorStop(0.55, G3.mid); gr.addColorStop(1, G3.bot); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  g.save(); gr = g.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 1.05); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, G3.vig); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  satC.getContext('2d').drawImage(cv, 0, 0); g.save(); g.filter = G3.f; g.drawImage(satC, 0, 0); g.restore();
  const r = rng(seed); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.07; g.drawImage(grainC, -r() * 300, -r() * 300, W + 600, W + 600); g.restore();
}
// ---------------------------------------------------------------- test stills
const TESTS = [
  // 0 lava: wide from the south bank, low, the bridge and the steaming hill, the town above
  { v: 'lava', cam: [V3(16, -26, 1.6), V3(-8, 6, 5), 20], k: true },
  // 1 c10_s022: low under the bridge end looking up at the parapet
  { v: 'lava', cam: [V3(11, -22, 0.9), V3(2, -15, 6.2), 16], k: false },
  // 2 c06_s028 dusk: insert on the carved plaque on the parapet
  { v: 'dusk', cam: [V3(-5.6, 15.8, DECK + 0.7), V3(-3.6, 17.6, DECK + 0.45), 35], k: false },
  // 3 c12_s001 cooling: high crane view from above the bridge to the black hill in the river
  { v: 'cooling', cam: [V3(8, 12, 22), V3(-18, 0, 2), 22], k: false },
  // 4 c12_s031 dawn: low wide in the shallows, the hill and the bridge
  { v: 'dawn', cam: [V3(-52, -9, 0.8), V3(-14, 2, 6), 22], k: false },
  // 5 c13_s004 sunrise: mist off the river, the hill beside the bridge, moss
  { v: 'sunrise', cam: [V3(-3, -32, 4.0), V3(-14, 4, 5), 22], k: false },
];
let CH;
function renderFrame(t) {
  cache.clear(); const i = Math.min(TESTS.length - 1, Math.max(0, Math.floor(t))), T = TESTS[i];
  if (RIVER.light !== T.v || !renderFrame.done) { setVariant(T.v); renderFrame.done = true; }
  for (const k in CH[0].o) if (CH[0].o[k] && CH[0].o[k].isObject3D) CH[0].o[k].visible = T.k;
  if (T.k) { HOME.K[0].z = groundH(HOME.K[0].x, HOME.K[0].y); poseChar(CH[0], t); for (const n of ['band', 'tail1', 'tail2']) if (CH[0].o[n]) CH[0].o[n].visible = false; }
  look(...T.cam); cam.updateMatrixWorld();
  riverLive(t);
  gl.render(scene, cam);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0);
  rain2d(i * 7 + 3); grade(i + 1);
}
buildRiver(); riverLights(); CH = [makeChar('K')];
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = TESTS.length; window.READY = true;
