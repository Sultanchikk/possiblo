// sets/river.js: the river at the bottom of the town, the stone bridge, the banks and the basalt hill (film absorb_touch): set `river_bridge`.
// Include:  //#include sets/river.js   then once:  buildRiver(); riverLights();
// Per shot:  riverSetVariant(name); every frame riverLive(t) after look(); render; riverRain2d(seed); riverGrade(seed).
// Variants (RIVER_VARIANTS): lava (red from above, steam, rain; default) | cooling (night rain, last orange seams on the hill) | dawn (grey, drizzle) |
//   sunrise (soft gold, mist, moss on the hill) | dusk (deep blue, lamps warming up, no hill).
// Plan in metres (Z up): the river flows along x, 26 m wide, water z = 0; banks rise to z = 4 at |y| > 20 (riverGroundH(x, y)). The bridge runs along y at x = 0:
//   deck z = RIVER_DECK 5.6, width RIVER_BW 7.2, length RIVER_BL 44, three arches (centres y -10, 0, 10), parapets 1.05 m, four lamps; the carved plaque on the west
//   parapet at (-3.63, 17.5). The basalt hill at RIVER_HILL (-20, 1), about 30 m wide, 14 m high (RIVER_LIVE.hill meshes; hide for a live giant).
// Where Kirito stands: on the deck z = RIVER_DECK (e.g. V3(1, 8, 5.6)); on the south bank z = riverGroundH(x, y) (e.g. (1.2, -22)); in the shallows z ~ -0.3.
const RIVER_ROOT = new THREE.Group();   // added to the scene on the first build (so chunk-side grabs of "what the build added" catch the root)   // everything the set builds (lights included); riverShow(bool) toggles it
let RIVER_BG = hex('#100810'); const RIVER_FOG = new THREE.FogExp2(hex('#2a1418'), 0.016);   // this set's own background and fog; riverShow(true) puts them on the scene
function riverAdopt(n0) { for (const o of scene.children.slice(n0)) if (o !== RIVER_ROOT) RIVER_ROOT.add(o); if (!RIVER_ROOT.parent) scene.add(RIVER_ROOT); }
// riverShow(v): show or hide the whole set (meshes, lights, live parts) together; showing also sets scene.background/fog and cam.far to this set's.
//   Use it when a chunk includes several sets (they are built in the same space): hide the others per shot. Without any riverShow call the set behaves as before.
function riverShow(v) { RIVER_ROOT.visible = v; if (v) { scene.background = RIVER_BG; scene.fog = RIVER_FOG; cam.far = 900; cam.updateProjectionMatrix(); } }
scene.background = RIVER_BG; scene.fog = RIVER_FOG;
cam.far = 900;
const RIVER = { light: 'lava', hill: 1 };
const RIVER_DECK = 5.6, RIVER_BW = 7.2, RIVER_BL = 44, RIVER_HILL = V3(-20, 1, 0);
const RIVER_LIVE = { lights: {}, lamps: [], steam: [], ripples: [], mist: [] };
function riverRod(a, b, r0, mat, ol = 0.004) { const m = M(geo(...capsuleGeo(a.distanceTo(b), r0, r0, 10, 3)), mat, ol); segPlace(m, a, b); return m; }
const riverNoise = (t, s) => 0.5 + 0.25 * Math.sin(t * 7.3 + s) + 0.15 * Math.sin(t * 13.1 + s * 2.3) + 0.1 * Math.sin(t * 23.7 + s * 0.7);

// ground: the river bed and both banks (north bank climbs to the town); the road ramps onto the bridge on both ends
function riverGroundH(x, y) {
  const ay = Math.abs(y), bank = ay < 13 ? -1.6 + 0.4 * Math.cos(y * 0.5) : -1.6 + Math.min(1, (ay - 13) / 9) ** 1.4 * 5.8;
  const rough = Math.sin(x * 0.21 + y * 0.13) * 0.4 + Math.sin(x * 0.07 - y * 0.05) * 0.8 + Math.sin(x * 0.6 + 1.7) * Math.sin(y * 0.5) * 0.15;
  const north = y > 22 ? (y - 22) * 0.07 + Math.max(0, Math.abs(x) - 12) * 0.05 : 0;
  return bank + rough * clamp((ay - 11) / 6, 0.2, 1) + north;
}
const RIVER_WIN_T = [];
function riverWinTex(curt) {   // a lit window: warm gradient, cross bars, a curtain on one side
  const k = curt ? 1 : 0; if (RIVER_WIN_T[k]) return RIVER_WIN_T[k];
  return RIVER_WIN_T[k] = texCanvas(48, 64, (c, w, h) => { const g3 = c.createLinearGradient(0, 0, 0, h); g3.addColorStop(0, '#ffd8a0'); g3.addColorStop(1, '#c86a30'); c.fillStyle = g3; c.fillRect(0, 0, w, h);
    if (curt) { c.fillStyle = 'rgba(160,60,40,.75)'; c.fillRect(0, 0, w * 0.35, h); } c.fillStyle = '#2a1a12'; c.fillRect(w / 2 - 2, 0, 4, h); c.fillRect(0, h * 0.45, w, 4); });
}
function riverStoneTex(seed, o = {}) {
  return texCanvas(512, 512, (c, w, h) => { const r = rng(seed); c.fillStyle = '#3a3430'; c.fillRect(0, 0, w, h);
    let y = 0; while (y < h) { const rh = 34 + r() * 26; let x = -r() * 40; while (x < w) { const rw = 50 + r() * 70, v = 0.75 + r() * 0.35, k = r(), b = k < 0.5 ? [140, 132, 118] : k < 0.8 ? [122, 116, 108] : [150, 140, 120];
      c.fillStyle = `rgb(${b.map(q => Math.round(q * v))})`; c.fillRect(x + 3, y + 3, rw - 6, rh - 6); const gg = c.createLinearGradient(0, y, 0, y + rh); gg.addColorStop(0, 'rgba(255,250,240,.12)'); gg.addColorStop(1, 'rgba(0,0,0,.25)'); c.fillStyle = gg; c.fillRect(x + 3, y + 3, rw - 6, rh - 6);
      for (let q = 0; q < 70; q++) { c.fillStyle = `rgba(${r() < 0.5 ? '20,18,16' : '200,190,170'},${r() * 0.18})`; c.fillRect(x + r() * rw, y + r() * rh, 1 + r() * 4, 1 + r() * 2); } c.fillStyle = 'rgba(20,16,14,.35)'; c.fillRect(x + 3, y + rh - 5, rw - 6, 2); if (r() < 0.3) { c.fillStyle = 'rgba(30,26,22,.5)'; c.beginPath(); c.moveTo(x + 3, y + 3); c.lineTo(x + 3 + r() * 12, y + 3); c.lineTo(x + 3, y + 3 + r() * 10); c.fill(); } x += rw; } y += rh; }
    // moss and lichen, damp streaks, a waterline stain
    // moss grows in the mortar joints and stone edges as clusters of small specks (not round blobs), lichen as pale crusty dots
    for (let i = 0; i < Math.round((o.moss ?? 60) / 3); i++) { const cx = r() * w, cy = (o.mossLow ? 0.5 + r() * 0.5 : r()) * h, R = 6 + r() * 22, lich = r() < 0.3;
      for (let q = 0; q < 40; q++) { const a = r() * 6.283, d = R * Math.sqrt(r()); c.fillStyle = lich ? `rgba(170,168,120,${0.2 + r() * 0.35})` : `rgba(${50 + r() * 30},${78 + r() * 30},${36 + r() * 16},${0.3 + r() * 0.45})`;
        c.fillRect(cx + Math.cos(a) * d * 1.6, cy + Math.sin(a) * d * 0.6, 1 + r() * 3, 1 + r() * 2); }
      if (!lich && r() < 0.5) { c.fillStyle = 'rgba(40,60,30,.25)'; c.fillRect(cx - 1, cy, 2, 10 + r() * 30); } }
    for (let i = 0; i < 30; i++) { const x = r() * w, L = 40 + r() * 160; const g2 = c.createLinearGradient(0, 0, 0, L); g2.addColorStop(0, 'rgba(10,10,8,.35)'); g2.addColorStop(1, 'rgba(10,10,8,0)'); c.save(); c.translate(x, r() * h * 0.6); c.fillStyle = g2; c.fillRect(0, 0, 3 + r() * 6, L); c.restore(); } });
}
// ---------------------------------------------------------------- the set
function buildRiver() { const n0__ = scene.children.length; try {
  const r = rng(17);
  RIVER_LIVE.skyM = new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false }); const sky = new THREE.Mesh(new THREE.SphereGeometry(800, 32, 16), RIVER_LIVE.skyM); sky.rotation.x = Math.PI / 2; scene.add(sky);
  // ground heightfield (mud and stones at the water, grass higher; vertex colours)
  { const g2 = new THREE.PlaneGeometry(320, 220, 200, 140), p = g2.attributes.position, cols = [];
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i) + 30, z = riverGroundH(x, y); p.setY(i, y); p.setZ(i, z); const u = clamp((z + 0.4) / 3, 0, 1), k = 0.85 + 0.3 * Math.sin(x * 0.9 + y * 0.7) * Math.sin(x * 0.23 - y * 0.4);
      const mud = [0.3, 0.26, 0.22], grass = [0.26, 0.32, 0.2]; cols.push(...mud.map((q, n) => lerp(q, grass[n], u) * k)); }
    g2.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); g2.computeVertexNormals();
    const gT = texCanvas(512, 512, (c, w, h) => { const rr = rng(5); c.fillStyle = '#d0ccc4'; c.fillRect(0, 0, w, h); for (let i = 0; i < 6000; i++) { c.fillStyle = `rgba(${rr() < 0.5 ? '20,16,12' : '255,250,240'},${rr() * 0.18})`; c.beginPath(); c.arc(rr() * w, rr() * h, 1 + rr() * 4, 0, 7); c.fill(); } });
    gT.wrapS = gT.wrapT = THREE.RepeatWrapping; gT.repeat.set(50, 34);
    const gm = toon('#ffffff', '#3a3034', { map: gT, rimAmt: 0, mid: '#6a5e5c', step: 0.32 }); gm.vertexColors = true; RIVER_LIVE.groundM = gm;
    const gr = new THREE.Mesh(g2, gm); gr.receiveShadow = true; scene.add(gr); }
  // water: a mirror under a dark see-through layer (ripples and foam in the alpha), current streaks
  { const refl = new Reflector(new THREE.PlaneGeometry(320, 40), { textureWidth: W / 2, textureHeight: H / 2, color: 0x6a6a74, clipBias: 0.003 }); refl.position.set(0, 0, -0.01); scene.add(refl);
    const wT = texCanvas(1024, 256, (c, w, h) => { const rr = rng(8); c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(0,0,0,${rr() * 0.12})`; c.fillRect(rr() * w, rr() * h, 20 + rr() * 120, 1 + rr() * 2); } });
    const aT = texCanvas(512, 128, (c, w, h) => { const rr = rng(9); c.fillStyle = '#b8b8b8'; c.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(60,60,60,${rr() * 0.5})`; c.fillRect(rr() * w, rr() * h, 10 + rr() * 60, 1 + rr() * 3); } for (let i = 0; i < 120; i++) { c.fillStyle = `rgba(255,255,255,${rr() * 0.5})`; c.fillRect(rr() * w, rr() * h, 6 + rr() * 30, 1); } });
    for (const tx of [wT, aT]) { tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(8, 1); }
    const wm = toon('#2a2c34', '#101118', { map: wT, rimAmt: 0, step: 0.3, mid: '#1c1e26' }); wm.transparent = true; wm.alphaMap = aT; wm.depthWrite = false; RIVER_LIVE.waterM = wm; RIVER_LIVE.waterT = [wT, aT];
    const w2 = new THREE.Mesh(new THREE.PlaneGeometry(320, 40), wm); w2.position.set(0, 0, 0.005); w2.receiveShadow = true; scene.add(w2); }
  // the bridge: three arches extruded across its width (local shape: u along the bridge = world y, v up; extruded along world x)
  const stM = toon('#ffffff', '#2e2826', { map: riverStoneTex(3), rim: '#ffb890', rimAmt: 0.35, mid: '#6a605a', step: 0.34 }); stM.map.wrapS = stM.map.wrapT = THREE.RepeatWrapping; stM.map.repeat.set(0.25, 0.25);
  { const s = new THREE.Shape(); s.moveTo(-RIVER_BL / 2, -2.5); s.lineTo(RIVER_BL / 2, -2.5); s.lineTo(RIVER_BL / 2, RIVER_DECK); s.lineTo(-RIVER_BL / 2, RIVER_DECK); s.closePath();
    for (const yc of [-10, 0, 10]) { const hw = 4.2, sp = 0.9, hp = new THREE.Path(); hp.moveTo(yc - hw, -2.3); hp.lineTo(yc + hw, -2.3); hp.lineTo(yc + hw, sp); for (let k = 1; k < 24; k++) { const a = Math.PI * k / 24; hp.lineTo(yc + Math.cos(a) * hw, sp + Math.sin(a) * hw); } hp.lineTo(yc - hw, sp); hp.closePath(); s.holes.push(hp); }
    const eg = new THREE.ExtrudeGeometry(s, { depth: RIVER_BW, bevelEnabled: false, curveSegments: 20 }); eg.translate(0, 0, -RIVER_BW / 2);
    eg.applyMatrix4(new THREE.Matrix4().makeBasis(V3(0, 1, 0), V3(0, 0, 1), V3(1, 0, 0)));
    const br = M(eg, stM, 0.02); br.castShadow = true;
    // the abutment ends (y = +-BL/2): the extrusion's side walls there have stretched UVs, so face them with their own stone planes
    { const em = toon('#ffffff', '#2e2826', { map: riverStoneTex(5, { moss: 40, mossLow: true }), rim: '#ffb890', rimAmt: 0.35, mid: '#6a605a', step: 0.34 }); em.map.wrapS = em.map.wrapT = THREE.RepeatWrapping; em.map.repeat.set(RIVER_BW / 4, (RIVER_DECK + 2.5) / 4);
      for (const sy of [-1, 1]) plane(RIVER_BW, RIVER_DECK + 2.5, em, V3(0, sy * (RIVER_BL / 2 + 0.012), (RIVER_DECK - 2.5) / 2), V3(0, sy, 0)); }
    // voussoirs: a ring of dressed stones round each arch face (both sides), cutwaters at the piers
    const vM = toon('#9a9080', '#2e2824', { rim: '#ffc8a0', rimAmt: 0.3, mid: '#686054' });
    for (const yc of [-10, 0, 10]) for (const sx of [-1, 1]) for (let k = 0; k <= 12; k++) { const a = Math.PI * k / 12, rr = 4.2 + 0.35; const b = box(0.14, 0.95, 0.7, vM, [sx * (RIVER_BW / 2 + 0.06), yc + Math.cos(a) * rr, 0.9 + Math.sin(a) * rr], 0.004); b.rotation.x = -(Math.PI / 2 - a); }
    for (const yc of [-5, 5]) for (const sx of [-1, 1]) { const cw = new THREE.ConeGeometry(1.0, 3.6, 4, 1).rotateX(Math.PI / 2); const m = M(cw, stM, 0.01); m.position.set(sx * (RIVER_BW / 2 + 0.5), yc, 0.6); m.rotation.z = Math.PI / 4; m.scale.set(1, 0.8, 1); }
    // deck: setts, kerbs; parapets with coping stones; four lamps
    const sett = texCanvas(256, 256, (c, w, h) => { const rr = rng(11); c.fillStyle = '#4a4440'; c.fillRect(0, 0, w, h); for (let row = 0; row < 8; row++) for (let k = 0; k < 6; k++) { const v = 0.7 + rr() * 0.4; c.fillStyle = `rgb(${Math.round(130 * v)},${Math.round(124 * v)},${Math.round(116 * v)})`; c.fillRect(k * 43 + (row % 2) * 21 + 2, row * 32 + 2, 39, 28); } });
    sett.wrapS = sett.wrapT = THREE.RepeatWrapping; sett.repeat.set(3, 18);
    const dk = new THREE.Mesh(new THREE.PlaneGeometry(RIVER_BW - 0.6, RIVER_BL + 10), toon('#ffffff', '#2a2428', { map: sett, rimAmt: 0, mid: '#6a6260' })); dk.position.set(0, 0, RIVER_DECK + 0.01); dk.receiveShadow = true; scene.add(dk);
    // coping stones: dressed granite (speckle, tool marks, worn dark edges, rain darkening, a little lichen), they fill the frame in low parapet shots
    const copT = texCanvas(256, 512, (c, w, h) => { const rr = rng(88); c.fillStyle = '#b4aa9a'; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 5000; i++) { const v = rr(); c.fillStyle = v < 0.45 ? `rgba(40,36,32,${0.1 + rr() * 0.3})` : v < 0.9 ? `rgba(240,232,220,${rr() * 0.25})` : `rgba(120,90,70,${rr() * 0.3})`; c.fillRect(rr() * w, rr() * h, 1 + rr() * 2, 1 + rr() * 2); }
      for (let i = 0; i < 40; i++) { c.strokeStyle = `rgba(60,54,48,${0.08 + rr() * 0.1})`; c.lineWidth = 1; const y = rr() * h; c.beginPath(); c.moveTo(0, y); c.lineTo(w, y + (rr() - 0.5) * 8); c.stroke(); }   // tool marks
      for (let i = 0; i < 14; i++) { const x = rr() * w, y = rr() * h, R = 8 + rr() * 40, g2 = c.createRadialGradient(x, y, 0, x, y, R); g2.addColorStop(0, 'rgba(50,46,42,.28)'); g2.addColorStop(1, 'rgba(50,46,42,0)'); c.fillStyle = g2; c.fillRect(x - R, y - R, 2 * R, 2 * R); }   // wet patches
      for (let i = 0; i < 6; i++) { const x = rr() * w, y = rr() * h; for (let q = 0; q < 30; q++) { c.fillStyle = `rgba(170,168,120,${0.25 + rr() * 0.3})`; c.fillRect(x + (rr() - 0.5) * 30, y + (rr() - 0.5) * 20, 2, 2); } }
      const e = 14; for (const [x, y, ww, hh] of [[0, 0, w, e], [0, h - e, w, e], [0, 0, e, h], [w - e, 0, e, h]]) { c.fillStyle = 'rgba(30,26,22,.35)'; c.fillRect(x, y, ww, hh); }
      for (let i = 0; i < 10; i++) { c.fillStyle = 'rgba(30,26,22,.5)'; const x = rr() < 0.5 ? rr() * 20 : w - rr() * 20; c.beginPath(); c.arc(x, rr() * h, 3 + rr() * 8, 0, 7); c.fill(); } });   // chipped edges
    const cop = toon('#ffffff', '#2e2a26', { map: copT, rim: '#ffd0a8', rimAmt: 0.35, mid: '#6a6258', step: 0.34 });
    for (const sx of [-1, 1]) { const pm = toon('#ffffff', '#2e2826', { map: riverStoneTex(7 + sx, { moss: 25 }), rim: '#ffb890', rimAmt: 0.35, mid: '#6a605a' }); pm.map.wrapS = pm.map.wrapT = THREE.RepeatWrapping; pm.map.center.set(0.5, 0.5); pm.map.rotation = Math.PI / 2; pm.map.repeat.set(11.5, 0.25);   // box +/-x faces: u runs along z, v along y, so the stone courses are turned to run along the parapet
      { const endM = toon('#ffffff', '#2e2826', { map: riverStoneTex(9 + sx, { moss: 20 }), rim: '#ffb890', rimAmt: 0.35, mid: '#6a605a' }); endM.map.wrapS = endM.map.wrapT = THREE.RepeatWrapping; endM.map.repeat.set(0.1, 0.25);   // the end faces (+/-y) get an unrotated map
        box(0.4, RIVER_BL + 2, 1.0, [pm, pm, endM, endM, pm, pm], [sx * (RIVER_BW / 2 - 0.2), 0, RIVER_DECK + 0.5], 0.008); }
      for (let y = -RIVER_BL / 2 - 0.5; y < RIVER_BL / 2 + 1; y += 1.1) { const b = box(0.52, 1.06, 0.16, cop, [sx * (RIVER_BW / 2 - 0.2), y + 0.55, RIVER_DECK + 1.08], 0.004); b.rotation.z = (r() - 0.5) * 0.02; } }
    const iron = toon('#2a2a30', '#0a0a0e', { rim: '#ffc8a0', rimAmt: 0.9 });
    for (const [sx, y] of [[-1, -14], [1, -4], [-1, 6], [1, 16]]) { const x = sx * (RIVER_BW / 2 - 0.2), z0 = RIVER_DECK + 1.16;
      cyl(0.11, 0.4, iron, [x, y, z0 + 0.2], 0.005); cyl(0.05, 3.0, iron, [x, y, z0 + 1.7], 0.004);
      const lan = M(new THREE.CylinderGeometry(0.2, 0.14, 0.5, 6).rotateX(Math.PI / 2), iron, 0.004); lan.position.set(x, y, z0 + 3.45); 
      const gl2 = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.12, 0.38, 6).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: hex('#ffd890') })); gl2.position.set(x, y, z0 + 3.42); scene.add(gl2);
      const cap = M(new THREE.ConeGeometry(0.28, 0.22, 6).rotateX(Math.PI / 2), iron, 0.004); cap.position.set(x, y, z0 + 3.8);
      const pl = new THREE.SpotLight(hex('#ffc878'), 40, 11, 1.0, 0.7, 1.5); pl.position.set(x - sx * 0.3, y, z0 + 3.3); pl.target.position.set(x - sx * 1.5, y, RIVER_DECK); scene.add(pl); scene.add(pl.target); pl.castShadow = true; pl.shadow.mapSize.set(512, 512); pl.shadow.camera.near = 0.3; pl.shadow.camera.far = 12;
      { const pm = new THREE.Mesh(new THREE.CircleGeometry(2.4, 28), new THREE.MeshBasicMaterial({ map: texCanvas(64, 64, (c) => { const g2 = c.createRadialGradient(32, 32, 0, 32, 32, 32); g2.addColorStop(0, 'rgba(255,200,130,.5)'); g2.addColorStop(1, 'rgba(255,170,90,0)'); c.fillStyle = g2; c.fillRect(0, 0, 64, 64); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); pm.position.set(x - sx * 1.3, y, RIVER_DECK + 0.02); scene.add(pm); RIVER_LIVE.pools = (RIVER_LIVE.pools || []).concat([pm]); } RIVER_LIVE.lamps.push([pl, gl2]); }
    // the carved plaque on the outer face of the west parapet, near the north end: a mountain with flames and a year, half under moss
    const plT = texCanvas(512, 256, (c, w, h) => { const rr = rng(21); c.fillStyle = '#8a8274'; c.fillRect(0, 0, w, h); for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(${rr() < 0.5 ? '30,28,24' : '220,210,190'},${rr() * 0.15})`; c.fillRect(rr() * w, rr() * h, 2, 2); }
      c.strokeStyle = 'rgba(30,26,22,.8)'; c.lineWidth = 6; c.strokeRect(14, 14, w - 28, h - 28);
      c.lineWidth = 7; c.lineJoin = 'round'; c.beginPath(); c.moveTo(70, 200); c.lineTo(160, 80); c.lineTo(190, 100); c.lineTo(220, 80); c.lineTo(310, 200); c.stroke();
      c.lineWidth = 5; for (const [x0, k] of [[178, 0], [200, 1], [190, 2]]) { c.beginPath(); c.moveTo(x0, 80); c.quadraticCurveTo(x0 - 18 + k * 9, 52, x0 + 4, 30 - k * 6); c.quadraticCurveTo(x0 + 10, 55, x0 + 4, 80); c.stroke(); }
      c.font = 'bold 64px Georgia, serif'; c.fillStyle = 'rgba(30,26,22,.82)'; c.fillText('1826', 330, 160);
      for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(${rr() < 0.7 ? '60,90,44' : '130,140,80'},${0.5 + rr() * 0.4})`; c.beginPath(); c.ellipse(rr() < 0.6 ? w - rr() * 220 : rr() * w, h - rr() * rr() * h, 4 + rr() * 16, 3 + rr() * 8, rr() * 3, 0, 7); c.fill(); } });
    const plq = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.2, 0.6), [toon('#8a8274', '#2a2622'), toon('#8a8274', '#2a2622'), toon('#8a8274', '#2a2622'), toon('#8a8274', '#2a2622'), toon('#8a8274', '#2a2622'), toon('#8a8274', '#2a2622')]);
    plq.position.set(-(RIVER_BW / 2 + 0.03), 17.5, RIVER_DECK + 0.5); plq.castShadow = true; scene.add(plq); RIVER_LIVE.plaque = plq;
    { const ps = new THREE.SpotLight(hex("#ffc890"), 0, 7, 0.95, 1.0, 1.4); ps.position.set(-(RIVER_BW / 2) - 1.6, 16.6, RIVER_DECK + 2.6); ps.target.position.set(-(RIVER_BW / 2), 17.5, RIVER_DECK + 0.5); scene.add(ps); scene.add(ps.target); RIVER_LIVE.plaqueLight = ps; }   // the bridge lamp's spill on the plaque
    plane(1.16, 0.58, toon('#ffffff', '#2a2622', { map: plT, rimAmt: 0.3, rim: '#ffd0a0', mid: '#6a6258' }), V3(-(RIVER_BW / 2 + 0.065), 17.5, RIVER_DECK + 0.5), V3(-1, 0, 0));
    // road ramps off both ends (the deck continues into the banks)
    for (const sy of [-1, 1]) { const HR = RIVER_DECK + 2, rsd = toon('#ffffff', '#2e2826', { map: riverStoneTex(13 + sy, { moss: 60, mossLow: true }), rim: '#ffb890', rimAmt: 0.35, mid: '#6a605a', step: 0.34 }), ren = toon('#ffffff', '#2e2826', { map: riverStoneTex(15 + sy), rim: '#ffb890', rimAmt: 0.35, mid: '#6a605a', step: 0.34 });
      for (const [mm, rx, ry, rot] of [[rsd, 30 / 4, HR / 4, true], [ren, RIVER_BW / 4, HR / 4, false]]) { mm.map.wrapS = mm.map.wrapT = THREE.RepeatWrapping; if (rot) { mm.map.center.set(0.5, 0.5); mm.map.rotation = Math.PI / 2; } mm.map.repeat.set(rx, ry); }   // box +/-x faces: u runs along z, so the stone courses are turned to run along y
      const rp = new THREE.Mesh(new THREE.BoxGeometry(RIVER_BW, 30, HR), [rsd, rsd, ren, ren, ren, ren]); rp.position.set(0, sy * (RIVER_BL / 2 + 15), (RIVER_DECK - 2) / 2 - 0.0); scene.add(rp); rp.receiveShadow = true; rp.castShadow = true;
      const rd = new THREE.Mesh(new THREE.PlaneGeometry(RIVER_BW - 0.6, 30), toon('#3a3640', '#141218', { rimAmt: 0 })); rd.position.set(0, sy * (RIVER_BL / 2 + 15), RIVER_DECK + 0.012); rd.receiveShadow = true; scene.add(rd); } }
  // riverbank detail: boulders at the waterline, reeds, a rowing boat pulled up, a mooring post, rubbish caught in the reeds
  { const rock = toon('#5a524a', '#1a1614', { rim: '#ffb890', rimAmt: 0.6, mid: '#3a342e' });
    for (let k = 0; k < 160; k++) { const x = (r() - 0.5) * 160, sy = r() < 0.5 ? -1 : 1, y = sy * (12.5 + r() * 4), s = 0.15 + r() * r() * 1.2, m = M(new THREE.DodecahedronGeometry(s, 0), rock, 0.006); m.position.set(x, y, Math.max(riverGroundH(x, y), -0.3) + s * 0.2); m.scale.z = 0.6; m.rotation.set(r(), r(), r() * 3); }
    const reed = new THREE.LineBasicMaterial({ color: hex('#5a6a3a') }); const rp2 = []; for (let k = 0; k < 2200; k++) { const x = (r() - 0.5) * 150, sy = r() < 0.5 ? -1 : 1, y = sy * (12.8 + r() * 3.5), z = riverGroundH(x, y), L = 0.5 + r() * 1.1; if (Math.abs(x) < 5) continue; rp2.push(x, y, z, x + (r() - 0.5) * 0.2, y + (r() - 0.5) * 0.1, z + L); }
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(rp2, 3)); RIVER_LIVE.reeds = new THREE.LineSegments(rg, reed); scene.add(RIVER_LIVE.reeds);
    const boatM = toon('#4a6a7a', '#14202a', { rim: '#ffd0a8', rimAmt: 0.8, mid: '#30485a' }); const bt = M(geo(...ellipGeo(1.8, 0.62, 0.32, 20, 8, (x, y, z) => [x, y, Math.min(z, 0.12)])), boatM, 0.012); bt.position.set(13, -12.0, -0.06); bt.rotation.set(0, 0.03, 0.25);
    riverRod(V3(10, -13.2, riverGroundH(10, -13.2) - 0.3), V3(10.05, -13.2, riverGroundH(10, -13.2) + 1.1), 0.09, toon('#4a3a2a', '#140c06', { rim: '#ffb890' }), 0.006); }
  // south bank foreground (where the low cameras stand): driftwood, flat stones, grass tufts, puddles, a rope from the mooring post to the boat
  { const wood = toon('#6a5a48', '#1a140e', { rim: '#ffb890', rimAmt: 0.5, mid: '#4a3e32' }), stone = toon('#6a625a', '#1a1614', { rim: '#ffb890', rimAmt: 0.5, mid: '#423c36' }), grass = toon('#4a5a32', '#10160a', { rim: '#ffc890', rimAmt: 0.4, mid: '#2e3a20' });
    for (let k = 0; k < 14; k++) { const x = (r() - 0.5) * 70, y = -14 - r() * 5, L = 0.8 + r() * 2.2; if (Math.abs(x) < 4.5) continue; const a = r() * 3, p0 = V3(x, y, riverGroundH(x, y) + 0.05), p1 = V3(x + Math.cos(a) * L, y + Math.sin(a) * L * 0.4, 0); p1.z = riverGroundH(p1.x, p1.y) + 0.1; riverRod(p0, p1, 0.05 + r() * 0.07, wood, 0.006); }
    for (let k = 0; k < 220; k++) { const x = (r() - 0.5) * 90, y = -13.5 - Math.pow(r(), 1.5) * 22; if (Math.abs(x) < 4.2) continue; const s = 0.08 + r() * r() * 0.45, m = M(new THREE.DodecahedronGeometry(s, 0), stone, 0.004); m.position.set(x, y, riverGroundH(x, y) + s * 0.15); m.scale.set(1.3, 1, 0.45); m.rotation.z = r() * 3; }
    for (let k = 0; k < 160; k++) { const x = (r() - 0.5) * 90, y = -16 - r() * 22; if (Math.abs(x) < 4.5) continue; for (let b = 0; b < 6; b++) { const h = 0.2 + r() * 0.45, m = M(new THREE.ConeGeometry(0.02 + r() * 0.015, h, 3).rotateX(Math.PI / 2), grass, 0.0015); m.position.set(x + (r() - 0.5) * 0.25, y + (r() - 0.5) * 0.25, riverGroundH(x, y) + h / 2 - 0.02); m.rotation.set((r() - 0.5) * 0.5, (r() - 0.5) * 0.5, r() * 3); } }
    const pud = new THREE.MeshBasicMaterial({ color: hex('#ffffff'), transparent: true, opacity: 0.0, depthWrite: false }); RIVER_LIVE.puddleM = pud;
    for (let k = 0; k < 18; k++) { const x = (r() - 0.5) * 50, y = -17 - r() * 14; if (Math.abs(x) < 4.5) continue; const m = new THREE.Mesh(new THREE.CircleGeometry(0.4 + r() * 0.9, 14), pud); m.scale.y = 0.5 + r() * 0.4; m.position.set(x, y, riverGroundH(x, y) + 0.03); scene.add(m); }
    const rope = []; for (let i = 0; i <= 10; i++) { const u = i / 10, p0 = V3(10.05, -13.2, riverGroundH(10, -13.2) + 0.9), p1 = V3(12.0, -12.2, 0.1); const q = p0.clone().lerp(p1, u); q.z -= Math.sin(Math.PI * u) * 0.35; rope.push(q); } const [rv, rf] = tubeGeo(rope, 0.015, 5); M(geo(rv, rf), toon('#a08a5a', '#3a2e18'), 0.002); }
  // water life: current flecks drifting downstream, foam lines along the banks, round the piers and the hill
  { const n = 600, p = new Float32Array(n * 6), fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.BufferAttribute(p, 3));
    RIVER_LIVE.flecks = new THREE.LineSegments(fg, new THREE.LineBasicMaterial({ color: hex('#d8e0ff'), transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false })); RIVER_LIVE.flecks.frustumCulled = false; scene.add(RIVER_LIVE.flecks);
    RIVER_LIVE.fleckSeeds = Array.from({ length: n }, () => [r(), r(), r()]);
    const foamT = texCanvas(256, 32, (c, w, h) => { const rr = rng(4); for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(255,255,255,${0.2 + rr() * 0.6})`; c.fillRect(rr() * w, h * 0.3 + rr() * h * 0.4, 2 + rr() * 10, 1 + rr() * 2); } }); foamT.wrapS = THREE.RepeatWrapping; foamT.repeat.set(30, 1);
    RIVER_LIVE.foamM = new THREE.MeshBasicMaterial({ map: foamT, transparent: true, depthWrite: false, opacity: 0.5 });
    for (const sy of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(200, 0.8), RIVER_LIVE.foamM); m.position.set(0, sy * 13.1, 0.02); scene.add(m); }
    for (const yc of [-5, 5]) for (const sx of [-1, 1]) { const m = new THREE.Mesh(new THREE.RingGeometry(1.0, 1.6, 20), RIVER_LIVE.foamM); m.position.set(sx * (RIVER_BW / 2 + 0.6), yc, 0.021); scene.add(m); }
    RIVER_LIVE.hillFoam = new THREE.Mesh(new THREE.RingGeometry(14.6, 15.8, 48), RIVER_LIVE.foamM); RIVER_LIVE.hillFoam.scale.set(1, 0.8, 1); RIVER_LIVE.hillFoam.position.set(RIVER_HILL.x, RIVER_HILL.y, 0.022); scene.add(RIVER_LIVE.hillFoam); }
  // the north bank: a retaining wall and the first houses of the town; the south bank: trees and a path
  { const wall = toon('#ffffff', '#2a2422', { map: riverStoneTex(31, { moss: 140, mossLow: true }), rimAmt: 0.2, mid: '#5a504a' }); wall.map.wrapS = wall.map.wrapT = THREE.RepeatWrapping; wall.map.repeat.set(16, 1);
    for (const sx of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(70, 1.2, 4.6), wall); b.position.set(sx * (RIVER_BW / 2 + 35.2), 18.2, 2.0); b.castShadow = true; b.receiveShadow = true; scene.add(b); }
    const PALC = ['#c8a878', '#d8c8a8', '#a8b4b8', '#c89a84', '#b8b090'];
    for (let k = 0; k < 22; k++) { const sx = k % 2 ? 1 : -1, x = sx * (8 + (k >> 1) * 6 + r() * 2), y = 24 + r() * 10, w = 5 + r() * 3, h = 6 + r() * 5, z0 = riverGroundH(x, y);
      // facade (the -y face toward the river): plaster with a string course, framed windows with shutters, a door; some windows lit (glow planes on the grid)
      const cols = Math.max(2, Math.floor(w / 1.6)), fl = Math.max(1, Math.floor((h - 0.8) / 2.6)), PX = 48, fw = Math.round(w * PX), fh = Math.round(h * PX), shut = ['#4a6a4a', '#7a4a3a', '#4a5a7a', '#6a5a3a'][k % 4];
      const fT = texCanvas(fw, fh, (c, cw, ch) => { c.fillStyle = PALC[k % 5]; c.fillRect(0, 0, cw, ch);
        for (let i = 0; i < 600; i++) { c.fillStyle = `rgba(${r() < 0.5 ? '40,30,26' : '255,250,240'},${r() * 0.08})`; c.fillRect(r() * cw, r() * ch, 2 + r() * 10, 2 + r() * 8); }
        const dg = c.createLinearGradient(0, ch * 0.8, 0, ch); dg.addColorStop(0, 'rgba(30,24,20,0)'); dg.addColorStop(1, 'rgba(30,24,20,.5)'); c.fillStyle = dg; c.fillRect(0, ch * 0.8, cw, ch * 0.2);
        c.fillStyle = 'rgba(240,232,215,.6)'; c.fillRect(0, ch - 2.7 * PX, cw, 5);
        for (let f = 0; f < fl; f++) for (let i = 0; i < cols; i++) { const cx = (i + 0.5) / cols * cw, cy = ch - (1.6 + f * 2.6) * PX, ww = 0.8 * PX, wh = 1.1 * PX;
          if (f === 0 && i === Math.floor(cols / 2)) { c.fillStyle = '#3a2a22'; c.fillRect(cx - 0.45 * PX, ch - 2.1 * PX, 0.9 * PX, 2.1 * PX); c.fillStyle = '#e8dcc8'; c.fillRect(cx - 0.55 * PX, ch - 2.2 * PX, 1.1 * PX, 4); continue; }
          c.fillStyle = '#e8e0d0'; c.fillRect(cx - ww / 2 - 4, cy - wh / 2 - 4, ww + 8, wh + 8); c.fillStyle = '#1a1c26'; c.fillRect(cx - ww / 2, cy - wh / 2, ww, wh);
          c.fillStyle = shut; c.fillRect(cx - ww / 2 - 0.36 * PX, cy - wh / 2, 0.32 * PX, wh); c.fillRect(cx + ww / 2 + 0.04 * PX, cy - wh / 2, 0.32 * PX, wh);
          c.fillStyle = 'rgba(0,0,0,.3)'; for (let q = 0; q < 5; q++) { c.fillRect(cx - ww / 2 - 0.36 * PX, cy - wh / 2 + q * wh / 5, 0.32 * PX, 2); c.fillRect(cx + ww / 2 + 0.04 * PX, cy - wh / 2 + q * wh / 5, 0.32 * PX, 2); }
          c.fillStyle = '#efe8dc'; c.fillRect(cx - ww / 2 - 6, cy + wh / 2 + 3, ww + 12, 5); }
        for (let i = 0; i < 8; i++) { const x = r() * cw, L = 20 + r() * 90, g2 = c.createLinearGradient(0, 0, 0, L); g2.addColorStop(0, 'rgba(30,24,20,.3)'); g2.addColorStop(1, 'rgba(30,24,20,0)'); c.save(); c.translate(x, r() * ch * 0.4); c.fillStyle = g2; c.fillRect(0, 0, 3, L); c.restore(); } });
      const bm = toon(PALC[k % 5], '#22181c', { rimAmt: 0.3, rim: '#ffb890', mid: '#6a5650' }), fm2 = toon('#ffffff', '#22181c', { map: fT, rimAmt: 0.3, rim: '#ffb890', mid: '#6a5650', step: 0.34 });
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, 6, h), [bm, bm, bm, fm2, bm, bm]); b.position.set(x, y + 3, z0 + h / 2); b.castShadow = true; b.receiveShadow = true; scene.add(b);
      const rf = new THREE.Mesh(new THREE.ConeGeometry(w * 0.75, 2.4, 4).rotateX(Math.PI / 2), toon('#6a3a2e', '#1a0c0a', { rim: '#ff9a6a', rimAmt: 0.5 })); rf.rotation.z = Math.PI / 4; rf.scale.set(1, 6 / w, 1); rf.position.set(x, y + 3, z0 + h + 1.2); rf.castShadow = true; scene.add(rf);
      for (let f = 0; f < fl; f++) for (let i = 0; i < cols; i++) { if (f === 0 && i === Math.floor(cols / 2)) continue; if (r() > 0.5) continue;
        const lw = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.1), new THREE.MeshBasicMaterial({ map: riverWinTex(r() < 0.5) })); lw.position.set(x - w / 2 + (i + 0.5) / cols * w, y - 0.02, z0 + 1.6 + f * 2.6); lw.up.set(0, 0, 1); lw.lookAt(lw.position.clone().add(V3(0, -1, 0))); scene.add(lw); RIVER_LIVE.wins = (RIVER_LIVE.wins || []).concat([lw]); } }
    const trunk = toon('#3a2a22', '#120a08', { rim: '#ff9a6a' }), crown = toon('#2e4a32', '#0c160e', { rim: '#ff9a6a', rimAmt: 0.6, mid: '#1e3222' });
    for (let k = 0; k < 16; k++) { const x = (r() - 0.5) * 120, y = -22 - r() * 30; if (Math.abs(x) < 8) continue; const z0 = riverGroundH(x, y), hh = 4 + r() * 3; riverRod(V3(x, y, z0), V3(x, y, z0 + hh), 0.18, trunk, 0.006);
      for (let q = 0; q < 4; q++) { const m = M(geo(...ellipGeo(1.6 + r(), 1.6 + r(), 1.3 + r() * 0.5, 14, 8)), crown, 0.012); m.position.set(x + (r() - 0.5) * 2, y + (r() - 0.5) * 2, z0 + hh + r() * 1.5); } } }
  // the basalt hill: black glass in plates; glowing seams (an additive crack layer) that cool as the variant asks; moss at sunrise
  { const g2 = new THREE.IcosahedronGeometry(1, 5), p = g2.attributes.position;
    for (let i = 0; i < p.count; i++) { const v = V3(p.getX(i), p.getY(i), p.getZ(i)); const k = 1 + 0.08 * Math.sin(v.x * 7 + v.y * 3) + 0.06 * Math.sin(v.y * 11 - v.z * 5) + 0.05 * Math.sin(v.z * 13 + v.x * 9); v.multiplyScalar(k); p.setXYZ(i, v.x * 15, v.y * 12, Math.max(v.z, -0.2) * 16); }
    g2.computeVertexNormals(); const g3 = g2;      // smooth pillows, matching bx-cast's cooled lava_giant (pillow lava: rounded glassy lumps, not columns)
    const pillowT = texCanvas(512, 512, (c, w, h) => { const rr = rng(23); c.fillStyle = '#bdb4ae'; c.fillRect(0, 0, w, h); for (let k = 0; k < 3000; k++) { c.fillStyle = `rgba(${rr() < 0.6 ? '20,16,14' : '255,240,230'},${rr() * 0.22})`; c.beginPath(); c.arc(rr() * w, rr() * h, 0.6 + rr() * 3, 0, 7); c.fill(); }
      for (let k = 0; k < 40; k++) { c.strokeStyle = 'rgba(30,24,22,.35)'; c.lineWidth = 2; c.beginPath(); c.arc(rr() * w, rr() * h, 10 + rr() * 30, 0.3, 2.6); c.stroke(); } });   // as cast.js TX.crust (ropy pahoehoe folds)
    pillowT.wrapS = pillowT.wrapT = THREE.RepeatWrapping; pillowT.repeat.set(4, 4);
    // hot (lava variant) = the giant's crust colours; cooled = his cooled basalt: base #16181e, shade #040406, cool rim #7a90c8 (cast.js poseGiant at cool = 1)
    const bas = toon('#3a2a26', '#0c0606', { map: pillowT, rim: '#ff9a50', rimAmt: 0.6, mid: '#20140f', step: 0.36 }); RIVER_LIVE.basM = bas; RIVER_LIVE.basC = toon('#2a2c36', '#040406', { map: pillowT, rim: '#7a90c8', rimAmt: 0.6, mid: '#121318', step: 0.36 });
    const hill = M(g3, bas, 0.06); hill.position.copy(RIVER_HILL).add(V3(0, 0, -2.2)); RIVER_LIVE.hill = [hill];
    // pillow-lava lumps (rounded, glassy) round the foot and up one flank; a slumped head on top; an arm reaching into the water toward the bridge
    const colM = [bas, bas];
    const hr = rng(55);
    for (let k = 0; k < 150; k++) { const a = hr() * 6.28, e = hr() < 0.7 ? hr() * 0.35 : 0.35 + hr() * 0.6, n = V3(Math.cos(a) * Math.cos(e), Math.sin(a) * Math.cos(e), Math.sin(e)), rr = 0.5 + hr() * 0.7, L = 1.5 + hr() * 4;
      const m = M(geo(...ellipGeo(rr * 1.6, rr * 1.3, rr * (0.8 + L * 0.12), 12, 8)), colM[k % 2], 0.02); m.position.set(RIVER_HILL.x + n.x * 14.6, RIVER_HILL.y + n.y * 11.6, -2.2 + n.z * 15.4); m.quaternion.setFromUnitVectors(V3(0, 1, 0), n.clone().add(V3(0, 0, 0.6)).normalize()); RIVER_LIVE.hill.push(m); }
    { const head = M(geo(...ellipGeo(4.2, 3.6, 3.2, 20, 12)), bas, 0.04); head.position.set(RIVER_HILL.x + 6.5, RIVER_HILL.y - 4.5, 11.0); head.rotation.set(0.25, -0.3, 0.6); RIVER_LIVE.hill.push(head);

      const pts = [V3(RIVER_HILL.x + 10, RIVER_HILL.y - 2, 6), V3(RIVER_HILL.x + 14, RIVER_HILL.y - 5, 3.5), V3(RIVER_HILL.x + 17.5, RIVER_HILL.y - 7, 1.2), V3(RIVER_HILL.x + 19.5, RIVER_HILL.y - 8, -0.2)];
      const [av, af] = tubeGeo(pts, 2.4, 10, u => 1 - 0.45 * u); const arm = M(geo(av, af), bas, 0.04); RIVER_LIVE.hill.push(arm);
      for (let f = 0; f < 4; f++) { const fp = [V3(RIVER_HILL.x + 19.5, RIVER_HILL.y - 8.6 + f * 0.6, -0.2), V3(RIVER_HILL.x + 21.3, RIVER_HILL.y - 9.2 + f * 0.75, -0.45)]; const [fv, ff] = tubeGeo(fp, 0.38, 6); RIVER_LIVE.hill.push(M(geo(fv, ff), bas, 0.012)); } }
    const crT = texCanvas(1024, 512, (c, w, h) => { const rr = rng(44); c.fillStyle = '#000'; c.fillRect(0, 0, w, h); c.lineCap = 'round';
      const crack = (x, y, a, L, wd, d) => { if (d > 4 || L < 4) return; c.strokeStyle = `rgba(255,${110 + rr() * 90},40,${0.55 + rr() * 0.45})`; c.lineWidth = wd; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 6; k++) { a += (rr() - 0.5) * 0.7; x += Math.cos(a) * L / 6; y += Math.sin(a) * L / 6; c.lineTo(x, y); } c.stroke(); crack(x, y, a + 0.6, L * 0.6, wd * 0.65, d + 1); if (rr() < 0.7) crack(x, y, a - 0.7, L * 0.55, wd * 0.6, d + 1); };
      for (let i = 0; i < 40; i++) crack(rr() * w, rr() * h, rr() * 6.28, 60 + rr() * 90, 1.2 + rr() * 2.2, 0); });
    const cm = new THREE.MeshBasicMaterial({ map: crT, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }); RIVER_LIVE.seamM = cm;
    const sg = new THREE.SphereGeometry(1, 48, 24); const sm = new THREE.Mesh(sg, cm); sm.scale.set(15.6, 12.6, 16.4); sm.position.copy(RIVER_HILL).add(V3(0, 0, -2.2)); scene.add(sm); RIVER_LIVE.hill.push(sm);
    const moss = new THREE.MeshBasicMaterial({ color: hex('#3e5a2a'), transparent: true, opacity: 0.0, depthWrite: false }); RIVER_LIVE.mossM = moss;
    for (let k = 0; k < 160; k++) { const a = r() * 6.28, e = r() * 0.9, m = new THREE.Mesh(new THREE.CircleGeometry(0.12 + r() * 0.35, 6), moss); const n = V3(Math.cos(a) * Math.cos(e), Math.sin(a) * Math.cos(e), Math.sin(e)); m.position.set(RIVER_HILL.x + n.x * 15.3, RIVER_HILL.y + n.y * 12.3, -2.2 + n.z * 16.3); m.lookAt(m.position.clone().add(n)); scene.add(m); RIVER_LIVE.hill.push(m); } }
  // steam columns off the water and the hill, rain, ripples, dawn mist
  { const stT = texCanvas(64, 64, (c) => { const g2 = c.createRadialGradient(32, 32, 0, 32, 32, 32); g2.addColorStop(0, 'rgba(255,255,255,.6)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g2; c.fillRect(0, 0, 64, 64); });
    for (let k = 0; k < 70; k++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: stT, transparent: true, depthWrite: false, opacity: 0.3 })); scene.add(sp); RIVER_LIVE.steam.push([sp, r(), r(), r()]); }
    for (let k = 0; k < 40; k++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: stT, transparent: true, depthWrite: false, opacity: 0.0, color: hex('#e8e4f0') })); scene.add(sp); RIVER_LIVE.mist.push([sp, r(), r(), r()]); }
    const n = 5000, pos = new Float32Array(n * 6), rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    RIVER_LIVE.rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: hex('#c0c8ff'), transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false })); RIVER_LIVE.rain.frustumCulled = false; scene.add(RIVER_LIVE.rain);
    RIVER_LIVE.rainSeeds = Array.from({ length: n }, () => [r(), r(), r(), r()]);
    const ringM = new THREE.MeshBasicMaterial({ color: hex('#d0d8ff'), transparent: true, opacity: 0.2, depthWrite: false, blending: THREE.AdditiveBlending }); RIVER_LIVE.ringM = ringM;
    for (let k = 0; k < 400; k++) { const x = (r() - 0.5) * 60, y = (r() - 0.5) * 24, rad = 0.05 + r() * 0.15, m = new THREE.Mesh(new THREE.RingGeometry(rad * 0.86, rad, 20), ringM); m.position.set(x, y, 0.02); scene.add(m); RIVER_LIVE.ripples.push([m, r()]); } }

  // the embankment lane on the north bank, between the retaining wall (top y 18.8, z ~4.3) and the houses (y >= 24): cobbles following the ground,
  // an iron railing on the wall, lamp posts (glowing heads, no lights), benches, bins, bollards, flower pots, a handcart, steps down to the water
  { const rr = rng(212), Y0 = 18.9, Y1 = 23.8, X = 70;
    const cT = texCanvas(512, 512, (c, w, h) => { const q = rng(7); c.fillStyle = '#2a2624'; c.fillRect(0, 0, w, h); for (let i = 0; i < 1400; i++) { const v = 0.6 + q() * 0.5; c.fillStyle = `rgb(${Math.round(118 * v)},${Math.round(112 * v)},${Math.round(106 * v)})`; c.beginPath(); c.ellipse(q() * w, q() * h, 7 + q() * 5, 5 + q() * 4, q() * 3, 0, 7); c.fill(); } });
    cT.wrapS = cT.wrapT = THREE.RepeatWrapping; cT.repeat.set(2 * X / 3, 2);
    const lg = new THREE.PlaneGeometry(2 * X, Y1 - Y0, 280, 8), lp = lg.attributes.position;
    for (let i = 0; i < lp.count; i++) { const x = lp.getX(i), y = lp.getY(i) + (Y0 + Y1) / 2; lp.setXYZ(i, x, y, Math.max(riverGroundH(x, y), 4.3) + 0.04); } lg.computeVertexNormals();
    const lane = new THREE.Mesh(lg, toon('#b0a8a8', '#141012', { map: cT, rimAmt: 0, mid: '#4a4444', step: 0.32 })); lane.receiveShadow = true; scene.add(lane); RIVER_LIVE.lane = lane;
    const zAt = (x, y) => Math.max(riverGroundH(x, y), 4.3) + 0.04; RIVER_LIVE.laneZ = zAt;
    // kerb along the house side
    const kerb = toon('#8a8478', '#1e1a18', { rimAmt: 0.3, rim: '#ffd0a0' }); for (let x = -X; x < X; x += 2) { if (Math.abs(x + 1) < 4.6) continue; box(2, 0.25, 0.14, kerb, [x + 1, Y1 - 0.1, zAt(x + 1, Y1) + 0.03], 0.003); }
    // railing on the retaining wall: posts every 1.5 m, two rails, a little rust
    const iron = toon('#2a2a30', '#08080a', { rim: '#ffc8a0', rimAmt: 0.9 });
    for (const sx of [-1, 1]) { const xa = sx * 4.4, xb = sx * X; const n = Math.floor(Math.abs(xb - xa) / 1.5);
      for (let k = 0; k <= n; k++) { const x = xa + sx * k * 1.5; if (x > -20.5 && x < -15.5) continue; riverRod(V3(x, 18.75, 4.3), V3(x, 18.75, 5.3), 0.025, iron, 0.003); if (k % 6 === 0) M(new THREE.SphereGeometry(0.05, 8, 6), iron, 0.003).position.set(x, 18.75, 5.33); }
      for (const z of [5.25, 4.75]) for (const [a, b] of (sx < 0 ? [[xa, -15.5], [-20.5, xb]] : [[xa, xb]])) { riverRod(V3(a, 18.75, z), V3(b, 18.75, z), 0.02, iron, 0.003); if (sx < 0) for (const e of [-15.5, -20.5]) riverRod(V3(e, 18.75, 4.3), V3(e, 18.75, 5.3), 0.03, iron, 0.003); } }   // a gap at x -20.5..-15.5 (c11: the giant tips over the wall there)
    // lamp posts with glowing heads (no lights: the bridge lamps carry the light)
    RIVER_LIVE.laneBulbs = [];
    for (let x = -64; x <= 64; x += 13) { if (Math.abs(x) < 6) continue; const z = zAt(x, 19.4); riverRod(V3(x, 19.4, z), V3(x, 19.4, z + 3.4), 0.06, iron, 0.004); box(0.18, 0.18, 0.3, iron, [x, 19.4, z + 0.15], 0.004);
      const hd = M(new THREE.CylinderGeometry(0.16, 0.1, 0.34, 6).rotateX(Math.PI / 2), iron, 0.004); hd.position.set(x, 19.4, z + 3.6);
      const bl = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), new THREE.MeshBasicMaterial({ color: hex('#ffd890') })); bl.position.set(x, 19.4, z + 3.52); scene.add(bl); RIVER_LIVE.laneBulbs.push(bl); }
    // benches facing the river, bins, bollards, flower pots, a handcart
    const wood = toon('#7a5a3a', '#1e1208', { rim: '#ffd0a0', rimAmt: 0.5, mid: '#4a3422' });
    for (let x = -58; x <= 58; x += 13) { if (Math.abs(x) < 8) continue; const bx = x + 5, z = zAt(bx, 19.9); if (bx > -21 && bx < -10) continue;   // c11 fights on the lane at x -13..-18: keep it clear
      for (let k = 0; k < 3; k++) box(1.6, 0.11, 0.04, wood, [bx, 19.75 + k * 0.13, z + 0.45], 0.003); for (let k = 0; k < 2; k++) box(1.6, 0.04, 0.1, wood, [bx, 20.12, z + 0.6 + k * 0.15], 0.003);
      for (const sx2 of [-0.7, 0.7]) { box(0.05, 0.4, 0.05, iron, [bx + sx2, 19.9, z + 0.22], 0.002); box(0.05, 0.05, 0.75, iron, [bx + sx2, 20.12, z + 0.38], 0.002); } }
    for (let k = 0; k < 10; k++) { const x = (rr() < 0.5 ? -1 : 1) * (8 + rr() * 58), y = 23.2, z = zAt(x, y); if (x > -21 && x < -10) continue;
      const t = rr(); if (t < 0.35) { const bin = M(new THREE.CylinderGeometry(0.25, 0.22, 0.8, 14).rotateX(Math.PI / 2), toon('#3a4a3a', '#0e140e', { rim: '#ffd0a0', rimAmt: 0.5 }), 0.004); bin.position.set(x, y, z + 0.4); }
      else if (t < 0.7) { const pot = M(new THREE.CylinderGeometry(0.3, 0.22, 0.45, 12).rotateX(Math.PI / 2), toon('#a8583a', '#2a120a', { rim: '#ffd0a0' }), 0.004); pot.position.set(x, y, z + 0.22); const fl = M(geo(...ellipGeo(0.34, 0.34, 0.28, 10, 6)), toon('#3a5a2a', '#0e180a', { rim: '#ffd0a0', rimAmt: 0.5 }), 0.004); fl.position.set(x, y, z + 0.55); }
      else { const cx = x, cz = z; box(1.2, 0.7, 0.08, wood, [cx, y - 0.3, cz + 0.6], 0.004); for (const sy2 of [-0.35, 0.35]) { const wh = M(new THREE.TorusGeometry(0.3, 0.04, 6, 16).rotateY(Math.PI / 2), wood, 0.003); wh.rotation.z = Math.PI / 2; wh.position.set(cx - 0.2, y - 0.3 + sy2, cz + 0.32); } riverRod(V3(cx + 0.6, y - 0.3, cz + 0.6), V3(cx + 1.3, y - 0.3, cz + 0.9), 0.025, wood, 0.002); } }
    for (let x = -60; x <= 60; x += 4.5) { if (Math.abs(x) < 6) continue; const bo = M(new THREE.CylinderGeometry(0.1, 0.12, 0.7, 10).rotateX(Math.PI / 2), iron, 0.003); bo.position.set(x, 23.5, zAt(x, 23.5) + 0.35); }
    // stone steps down the retaining wall to the water, west of the bridge
    const stp = toon('#8a8276', '#1e1a16', { rim: '#ffd0a0', rimAmt: 0.3 }); for (let k = 0; k < 10; k++) box(1.2, 0.35, 0.35, stp, [-22, 18.3 - k * 0.3, 4.1 - k * 0.42], 0.004); }

} finally { riverAdopt(n0__); }
}
// ---------------------------------------------------------------- lights and variants
function riverSkyTex(stops) { return texCanvas(64, 512, (c, w, h) => { const g2 = c.createLinearGradient(0, 0, 0, h); stops.forEach(([u, col]) => g2.addColorStop(u, col)); c.fillStyle = g2; c.fillRect(0, 0, w, h); }); }
const RIVER_VARIANTS = {
  lava:    { sky: [[0, '#0a0408'], [0.42, '#3a0c10'], [0.5, '#a83a18'], [0.54, '#3a1410'], [1, '#100808']], fog: '#3a1a1c', fogD: 0.016, key: ['#ff5a1a', 2.6], fill: ['#6a7aff', 0.25], seam: 1, steam: 1, rain: 1, lamps: 1, mist: 0, moss: 0, hill: 1, grade: 'lava' },
  cooling: { sky: [[0, '#06060e'], [0.42, '#16142a'], [0.5, '#4a2028'], [0.54, '#1a1424'], [1, '#08060c']], fog: '#1c1824', fogD: 0.018, key: ['#ff6a3a', 0.8], fill: ['#7a8aff', 0.4], seam: 0.35, steam: 0.7, rain: 1, lamps: 1, mist: 0, moss: 0, hill: 1, grade: 'night' },
  dawn:    { sky: [[0, '#4a5a74'], [0.42, '#7a8aa0'], [0.5, '#b8bcc8'], [0.54, '#7a8090'], [1, '#2a2e38']], fog: '#8a90a0', fogD: 0.014, key: ['#c8d0e0', 1.3], fill: ['#8a9ac0', 0.4], seam: 0.05, steam: 0.5, rain: 0.4, lamps: 1, mist: 0.6, moss: 0, hill: 1, grade: 'dawn' },
  sunrise: { sky: [[0, '#5a7aaa'], [0.42, '#b0c0d8'], [0.5, '#ffd8a8'], [0.54, '#e0b898'], [1, '#5a4a48']], fog: '#d8c0a8', fogD: 0.01, key: ['#ffd8a0', 3.0], fill: ['#8ab0ff', 0.5], seam: 0, steam: 0, rain: 0, lamps: 0, mist: 1, moss: 1, hill: 1, grade: 'sunrise' },
  dusk:    { sky: [[0, '#0a1030'], [0.42, '#1c2c5a'], [0.5, '#5a5a8a'], [0.54, '#2a2a50'], [1, '#0a0a18']], fog: '#2a3050', fogD: 0.012, key: ['#6a7ac8', 1.0], fill: ['#4a5aa0', 0.3], seam: 0, steam: 0, rain: 0, lamps: 0.6, mist: 0, moss: 0, hill: 0, grade: 'dusk' },
};
let RIVER_VAR = RIVER_VARIANTS.lava;
function riverLights() { const n0__ = scene.children.length; try {
  const L = RIVER_LIVE.lights;
  const key = new THREE.DirectionalLight(hex('#ff5a1a'), 2.6); key.position.set(-30, 80, 70); key.target.position.set(0, 0, 0); scene.add(key); scene.add(key.target); L.key = key;
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0006; Object.assign(key.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45, near: 10, far: 250 });
  const fill = new THREE.DirectionalLight(hex('#6a7aff'), 0.25); fill.position.set(30, -60, 25); scene.add(fill); L.fill = fill;
  const hillGlow = new THREE.PointLight(hex('#ff6a2a'), 0, 40, 1.3); hillGlow.position.copy(RIVER_HILL).add(V3(8, -6, 6)); scene.add(hillGlow); L.hillGlow = hillGlow;

} finally { riverAdopt(n0__); }
}
function riverSetVariant(name) {
  RIVER_VAR = RIVER_VARIANTS[name]; RIVER.light = name; const L = RIVER_LIVE.lights;
  RIVER_FOG.color = hex(RIVER_VAR.fog); RIVER_FOG.density = RIVER_VAR.fogD; RIVER_BG = hex(RIVER_VAR.sky[1][1]); RIVER_LIVE.skyM.map = riverSkyTex(RIVER_VAR.sky); RIVER_LIVE.skyM.needsUpdate = true;
  L.key.color = hex(RIVER_VAR.key[0]); L.key.intensity = RIVER_VAR.key[1]; L.fill.color = hex(RIVER_VAR.fill[0]); L.fill.intensity = RIVER_VAR.fill[1];
  if (name === 'sunrise') L.key.position.set(90, 10, 20); else if (name === 'dawn') L.key.position.set(40, -40, 50); else L.key.position.set(-30, 80, 70);
  L.hillGlow.intensity = 900 * RIVER_VAR.seam; L.hillGlow.visible = RIVER_VAR.seam > 0.1 && RIVER_VAR.hill > 0;
  for (const m of RIVER_LIVE.hill) m.visible = RIVER_VAR.hill > 0; { const bm = RIVER_VAR.seam > 0.2 ? RIVER_LIVE.basM : RIVER_LIVE.basC; for (const m of RIVER_LIVE.hill) if (m.material === RIVER_LIVE.basM || m.material === RIVER_LIVE.basC) m.material = bm; }
  RIVER_LIVE.seamM.opacity = RIVER_VAR.seam; RIVER_LIVE.seamM.visible = RIVER_VAR.seam > 0.02; RIVER_LIVE.mossM.opacity = 0.85 * RIVER_VAR.moss;
  for (const [pl, gl2] of RIVER_LIVE.lamps) { pl.visible = RIVER_VAR.lamps > 0; pl.intensity = 40 * RIVER_VAR.lamps; for (const p2 of RIVER_LIVE.pools) p2.visible = RIVER_VAR.lamps > 0; RIVER_LIVE.plaqueLight.intensity = 8 * RIVER_VAR.lamps; gl2.material.color = hex(RIVER_VAR.lamps > 0 ? '#ffd890' : '#8a8a80'); }
  for (const w of RIVER_LIVE.wins || []) w.visible = RIVER_VAR.lamps > 0;
  for (const b of RIVER_LIVE.laneBulbs || []) b.material.color = hex(RIVER_VAR.lamps > 0 ? '#ffd890' : '#6a6a64');
  RIVER_LIVE.rain.visible = RIVER_VAR.rain > 0; RIVER_LIVE.rain.material.opacity = 0.22 * RIVER_VAR.rain; RIVER_LIVE.ringM.opacity = 0.2 * RIVER_VAR.rain;
  RIVER_LIVE.groundM.color = hex(name === 'sunrise' ? '#b8a898' : name === 'dawn' ? '#c8ccd8' : '#b0a8a8');
  RIVER_LIVE.puddleM.opacity = RIVER_VAR.rain > 0 || name === 'dawn' ? 0.22 : 0; RIVER_LIVE.puddleM.color = hex(RIVER_VAR.seam > 0.5 ? '#ff8a5a' : '#a8b8d8');
  RIVER_LIVE.waterM.color = hex(name === 'sunrise' ? '#5a6a78' : name === 'dawn' ? '#4a5260' : '#2a2c34');
  if (RIVER_ROOT.visible) { scene.background = RIVER_BG; scene.fog = RIVER_FOG; }
}
function riverLive(t) {
  { const P2 = RIVER_LIVE.flecks.geometry.attributes.position; RIVER_LIVE.fleckSeeds.forEach(([a, b, c2], i) => { const x = -80 + ((a * 160 + t * (1.2 + c2 * 1.5)) % 160), y = (b - 0.5) * 24, L2 = 0.3 + c2 * 0.8; P2.setXYZ(2 * i, x, y, 0.03); P2.setXYZ(2 * i + 1, x + L2, y + 0.02, 0.03); }); P2.needsUpdate = true;
    RIVER_LIVE.flecks.material.opacity = 0.18 + 0.2 * (RIVER_VAR.mist ? 1 : 0.6); RIVER_LIVE.foamM.map.offset.x = t * 0.02; RIVER_LIVE.hillFoam.visible = RIVER_VAR.hill > 0; }
  const L = RIVER_LIVE.lights;
  if (RIVER_VAR.seam > 0.1) { L.hillGlow.intensity = 900 * RIVER_VAR.seam * (0.8 + 0.3 * riverNoise(t * 0.5, 2)); RIVER_LIVE.seamM.opacity = RIVER_VAR.seam * (0.75 + 0.3 * riverNoise(t * 0.6, 4)); }
  if (riverName() === 'lava') L.key.intensity = 2.6 * (0.9 + 0.15 * riverNoise(t * 0.4, 1));
  RIVER_LIVE.waterT[0].offset.x = t * 0.05; RIVER_LIVE.waterT[1].offset.x = t * 0.08;
  for (const [sp, a, b, c2] of RIVER_LIVE.steam) { const life = (t * 0.1 * (0.6 + a) + b) % 1, onHill = c2 < 0.6;
    const x = onHill ? RIVER_HILL.x + (a - 0.5) * 26 : (a - 0.5) * 60, y = onHill ? RIVER_HILL.y + (b - 0.5) * 18 : (c2 - 0.8) * 60, z = (onHill ? 6 : 0.4) + life * (onHill ? 22 : 6);
    sp.position.set(x + life * 3, y, z); const s = (onHill ? 5 : 2.5) + life * (onHill ? 12 : 5); sp.scale.set(s, s, 1); sp.material.opacity = 0.35 * RIVER_VAR.steam * Math.sin(Math.PI * life);
    sp.material.color = hex(RIVER_VAR.seam > 0.5 ? (life < 0.5 ? '#ffa070' : '#8a5050') : RIVER_VAR.seam > 0.2 ? '#b08080' : '#c8c8d0'); sp.visible = RIVER_VAR.steam > 0; }
  for (const [sp, a, b, c2] of RIVER_LIVE.mist) { const x = (a - 0.5) * 90 + t * 0.3, y = (b - 0.5) * 22; sp.position.set(x, y, 0.8 + c2 * 1.5); sp.scale.set(14, 4, 1); sp.material.opacity = 0.25 * RIVER_VAR.mist; sp.visible = RIVER_VAR.mist > 0; }
  if (RIVER_VAR.rain > 0) { const P2 = RIVER_LIVE.rain.geometry.attributes.position, c = cam.position;
    for (let i = 0; i < RIVER_LIVE.rainSeeds.length; i++) { const [a, b, s, d] = RIVER_LIVE.rainSeeds[i], x = c.x - 20 + a * 40, y = c.y - 20 + b * 40, z = c.z - 8 + (18 - ((s * 18 + t * 11 * (0.85 + 0.3 * d)) % 18)), Lr = 0.5 + 0.4 * d;
      P2.setXYZ(2 * i, x, y, z); P2.setXYZ(2 * i + 1, x + 0.05 * Lr, y - 0.03 * Lr, z - Lr); }
    P2.needsUpdate = true; for (const [m, ph] of RIVER_LIVE.ripples) { const u = (t * 1.6 + ph) % 1; m.scale.setScalar(0.3 + u * 1.4); m.visible = u < 0.85; } }
  else for (const [m] of RIVER_LIVE.ripples) m.visible = false;
}
const riverName = () => RIVER.light;
// ---------------------------------------------------------------- riverGrade
const RIVER_GRADES = {
  lava:    { bloom: 0.85, top: 'rgba(255,90,40,.28)', mid: 'rgba(160,60,60,.12)', bot: 'rgba(90,60,120,.25)', vig: 'rgba(14,2,4,.6)', f: 'saturate(0.95) contrast(1.06)' },
  night:   { bloom: 0.75, top: 'rgba(110,100,180,.25)', mid: 'rgba(120,90,140,.12)', bot: 'rgba(200,120,90,.18)', vig: 'rgba(4,2,12,.6)', f: 'saturate(0.9) contrast(1.06)' },
  dawn:    { bloom: 0.5, top: 'rgba(170,185,210,.3)', mid: 'rgba(150,160,180,.15)', bot: 'rgba(120,125,140,.2)', vig: 'rgba(10,12,20,.45)', f: 'saturate(0.7) contrast(1.02) brightness(1.1)' },
  sunrise: { bloom: 0.6, top: 'rgba(255,210,150,.25)', mid: 'rgba(255,190,140,.12)', bot: 'rgba(150,130,160,.2)', vig: 'rgba(30,14,10,.4)', f: 'saturate(0.95) contrast(1.03) brightness(1.06)' },
  dusk:    { bloom: 0.6, top: 'rgba(90,110,220,.3)', mid: 'rgba(120,110,180,.15)', bot: 'rgba(200,150,120,.18)', vig: 'rgba(4,4,20,.55)', f: 'saturate(0.9) contrast(1.04)' },
};
function riverRain2d(seed) { if (!RIVER_VAR.rain) return; const r = rng(seed); g.save(); g.lineCap = 'round';
  for (let i = 0; i < 80 * RIVER_VAR.rain; i++) { const x = r() * W, y = r() * H, L2 = 40 + r() * 170, a = 0.1 + r() * 0.35; g.strokeStyle = RIVER_VAR.seam > 0.5 ? `rgba(255,200,180,${a})` : `rgba(225,232,255,${a})`; g.lineWidth = 1 + r() * 2.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x - L2 * 0.05, y + L2); g.stroke(); }
  g.restore(); }
function riverGrade(seed) {
  const G3 = RIVER_GRADES[RIVER_VAR.grade];
  bg2.filter = 'brightness(0.66) contrast(2.6) blur(8px)'; bg2.clearRect(0, 0, W / 4, H / 4); bg2.drawImage(cv, 0, 0, W / 4, H / 4); bg2.filter = 'none';
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = G3.bloom; g.drawImage(bloomC, 0, 0, W, H); g.restore();
  g.save(); g.globalCompositeOperation = 'soft-light'; let gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, G3.top); gr.addColorStop(0.55, G3.mid); gr.addColorStop(1, G3.bot); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  g.save(); gr = g.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 1.05); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, G3.vig); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  satC.getContext('2d').drawImage(cv, 0, 0); g.save(); g.filter = G3.f; g.drawImage(satC, 0, 0); g.restore();
  const r = rng(seed); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.07; g.drawImage(grainC, -r() * 300, -r() * 300, W + 600, W + 600); g.restore();
}
