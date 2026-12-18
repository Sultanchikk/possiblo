// sets/lake.js: set `lake_day` (film absorb_touch; helper bx-fx). Built in code, all names invented.
// Include in a chunk scene:  //#include sets/lake.js   then call once:  lakeBuild();
// Several sets in one chunk: every object of this set (lights too) lives under LAKE_ROOT; per shot call lakeShow(true|false):
//   it toggles the whole set and, when shown, puts this set's background and fog back on the scene. lakeOverlay draws nothing while hidden.   (sets background + fog, builds the set and its lights)
// Every frame:  lakeLive(t)  before gl.render (animated parts);  after drawing the render to the canvas:  lakeOverlay(t, {dragonflies  then  lakeGrade(seed).
//   lakeOverlay(t, {dragonflies: true}): dragonflies over the reeds (2D, after the render; the water glints are 3D and run in lakeLive)
// Plan (metres, Z up): water plane z = 0; jetty along x = 0 from the bank (y = -6) to y = 4, deck z 0.6; rowboat moored at (2.1, 3.2); reeds and lily pads on the bank to the left (x -2.5..-10, y -5..-2); far shore cards at y ~70.
// Where Kirito stands: at the end of the jetty: HOME.K = [V3(0.1, 2.6, 0.6), PI/2 + 0.6] (deck z 0.6); floating in the water: z ~0, y 4..10.
// All other names live inside the closure below, so several sets can be included in one page.
// ---- original notes
// lake_day (absorb_touch, c03_s019-022): a lake with a wooden jetty, bright summer day. Wood-Kirito floats face up, stiff.
// Clutter: weathered jetty (planks with gaps, nail heads, bollards, a rope, a moored rowboat), glittering water with ripples, reeds and
// lily pads at the bank, pine forest and hills across the water, a far mountain (the volcano, quiet in summer), dragonflies, a duck.
// Plan (m, Z up): water plane z = 0; jetty from the bank (y = -6) out to y = 4 along x = 0, deck z = 0.6; far shore at y = 60.
const LAKE_SET = await (async () => {
  const ROOT = new THREE.Group(); ROOT.name = 'lake'; let BG = null, FOG = null;
  const adopt = (n, attach = true) => { for (const o of scene.children.slice(n)) if (o !== ROOT) ROOT.add(o); if (attach && !ROOT.parent) scene.add(ROOT); };   // everything this set adds goes under ROOT
  const n00 = scene.children.length;
  const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
  function env() { scene.background = hex('#8ec8f0'); scene.fog = new THREE.FogExp2(hex('#b8dcf0'), 0.006); BG = scene.background; FOG = scene.fog; }
  const R0 = rng(505);
  const rep = (t, x, y) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(x, y); return t; };
  const TX = {
    plank: texCanvas(1024, 128, (c, w, h) => { c.fillStyle = '#9a8a70'; c.fillRect(0, 0, w, h); const r = rng(1); for (let i = 0; i < 60; i++) { c.strokeStyle = `rgba(70,56,40,${0.15 + r() * 0.2})`; c.lineWidth = 1 + r() * 2; c.beginPath(); const y = r() * h; c.moveTo(0, y); c.bezierCurveTo(w * 0.3, y + (r() - 0.5) * 8, w * 0.7, y + (r() - 0.5) * 8, w, y + (r() - 0.5) * 6); c.stroke(); }
      for (let i = 0; i < 3; i++) { c.fillStyle = 'rgba(60,46,30,0.6)'; c.beginPath(); c.ellipse(r() * w, h / 2, 14, 7, 0, 0, 7); c.fill(); } c.fillStyle = '#3a3430'; for (const x of [40, w - 40]) for (const y of [30, h - 30]) { c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); }
      c.fillStyle = 'rgba(200,200,190,0.25)'; c.fillRect(0, 0, w, 10); }),
    sky: texCanvas(1024, 512, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5aa8f0'); gr.addColorStop(1, '#d8f0ff'); c.fillStyle = gr; c.fillRect(0, 0, w, h); const r = rng(2);
      for (let k = 0; k < 6; k++) { const x = r() * w, y = h * (0.15 + r() * 0.35); for (let i = 0; i < 9; i++) { c.fillStyle = 'rgba(255,255,255,0.85)'; c.beginPath(); c.arc(x + i * 22 - 90, y + Math.sin(i) * 10, 26 + r() * 20, 0, 7); c.fill(); } c.fillStyle = 'rgba(180,200,220,0.5)'; c.fillRect(x - 110, y + 14, 220, 10); } }),
    shore: texCanvas(2048, 512, (c, w, h) => { c.clearRect(0, 0, w, h); const r = rng(3);
      c.fillStyle = '#8a9ab0'; c.beginPath(); c.moveTo(0, h); c.lineTo(w * 0.55, h * 0.15); c.lineTo(w * 0.6, h * 0.12); c.lineTo(w * 0.66, h * 0.18); c.lineTo(w, h * 0.7); c.lineTo(w, h); c.fill();
      c.fillStyle = '#5a8a5a'; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w; x += 40) c.lineTo(x, h * (0.55 + 0.12 * Math.sin(x * 0.004) + 0.05 * Math.sin(x * 0.013))); c.lineTo(w, h); c.fill();
      for (let x = 0; x < w; x += 14) { const hh = 60 + r() * 70, y = h * 0.78 + r() * 20; c.fillStyle = r() > 0.5 ? '#24502e' : '#2e5e36'; c.beginPath(); c.moveTo(x - 14, y); c.lineTo(x, y - hh); c.lineTo(x + 14, y); c.fill(); }
      c.fillStyle = '#2a4a2e'; c.fillRect(0, h * 0.86, w, h * 0.14); }),
    water: texCanvas(512, 512, (c, w, h) => { c.fillStyle = '#808080'; c.fillRect(0, 0, w, h); const r = rng(4); for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(255,255,255,${r() * 0.5})`; c.fillRect(r() * w, r() * h, 6 + r() * 30, 2); c.fillStyle = `rgba(0,0,0,${r() * 0.3})`; c.fillRect(r() * w, r() * h, 6 + r() * 30, 2); } }),
  };
  const MT = {
    plank: tmat(TX.plank, '#4a3c2a', { mid: '#7a6a52' }), post: toon('#6a5a44', '#2a2016', { rim: '#ffffff', rimAmt: 0.5, mid: '#4a3c2c' }), rope: toon('#d8c098', '#7a6440', { rimAmt: 0.6 }),
    reed: toon('#7aa04a', '#2a4018', { rim: '#f0ffd0', rimAmt: 0.7 }), pad: toon('#4a8a3a', '#1a3a14', { rim: '#e0ffb0', rimAmt: 0.6 }), boat: toon('#e8e0d0', '#6a6458', { rim: '#ffffff', rimAmt: 0.7, mid: '#b8b0a0' }), boatIn: toon('#3a6a9a', '#142a40', { rimAmt: 0.4 }),
    sand: toon('#d8c498', '#7a6a48', { rimAmt: 0, mid: '#b8a478' }), grass: toon('#6a9a44', '#264016', { rimAmt: 0.2, mid: '#4a7a30' }),
  };
  function build() {
    plane(900, 300, new THREE.MeshBasicMaterial({ map: rep(TX.sky, 2, 1), fog: false }), V3(0, 180, 60), V3(0, -1, 0));
    for (const [x0, ang] of [[0, 0], [-150, 0.9], [150, -0.9]]) { const sh = plane(260, 60, new THREE.MeshBasicMaterial({ map: TX.shore, transparent: true }), V3(x0, 70 - Math.abs(ang) * 18, 22), V3(Math.sin(ang), -Math.cos(ang), 0)); void sh; }   // three shore cards wrap the field of view
    // water: mirror + a translucent glitter layer that scrolls
    { const refl = new Reflector(new THREE.PlaneGeometry(300, 300), { textureWidth: W / 2, textureHeight: H / 2, color: 0x6a90a0, clipBias: 0.003 }); refl.position.set(0, 60, -0.01); scene.add(refl); }
    const wt = rep(TX.water, 60, 60); const wm = new THREE.MeshBasicMaterial({ color: hex('#2a6a7a'), map: wt, transparent: true, opacity: 0.45 }); const wp = plane(300, 300, wm, V3(0, 60, 0.0), V3(0, 0, 1), V3(0, 1, 0)); window.WATERT = wt; void wp;
    // far shore in 3D: a pebble beach, rocks, a reed fringe and rows of pines between the water and the painted hills
    { const sand = M(new THREE.BoxGeometry(160, 6, 0.6), MT.sand, 0.004); sand.position.set(0, 47, 0.1);
      const rockM = toon('#8a8478', '#3a362e', { rim: '#ffffff', rimAmt: 0.4 }), pineM = toon('#2e5a36', '#0e2414', { rim: '#d8f0c0', rimAmt: 0.4 }), pine2 = toon('#3a6a3e', '#12301a', { rim: '#d8f0c0', rimAmt: 0.4 }), trunk = toon('#5a4030', '#241810');
      for (let i = 0; i < 40; i++) { const rk = M(geo(...ellipGeo(0.4 + R0() * 0.8, 0.35 + R0() * 0.6, 0.25 + R0() * 0.4, 12, 8)), rockM, 0.004); rk.position.set(-70 + R0() * 140, 44.5 + R0() * 2, 0.1); }
      for (let i = 0; i < 120; i++) { const x = -75 + R0() * 150, y = 50 + R0() * 12, h = 5 + R0() * 6; const tr = M(new THREE.ConeGeometry(h * 0.28, h, 8), R0() > 0.5 ? pineM : pine2, 0.008); tr.rotation.x = Math.PI / 2; tr.position.set(x, y, h / 2 + 0.8);
        if (y < 54) { const tk = M(geo(...capsuleGeo(1.2, 0.12, 0.1, 6, 2)), trunk, 0.003); tk.position.set(x, y, 0); } }
      for (let i = 0; i < 160; i++) { const rd = M(geo(...capsuleGeo(0.8 + R0() * 0.8, 0.02, 0.006, 5, 2)), MT.reed, 0.002); rd.position.set(-70 + R0() * 140, 43.6 + R0() * 1.2, -0.1); rd.rotation.set((R0() - 0.5) * 0.4, (R0() - 0.5) * 0.4, 0); } }
    // shallows by the bank and around the jetty: sandy-green water over the lake bed
    { const sh = texCanvas(512, 512, (c, w, h) => { const gr = c.createLinearGradient(0, h, 0, 0); gr.addColorStop(0, 'rgba(150,170,110,0.85)'); gr.addColorStop(0.35, 'rgba(90,140,120,0.5)'); gr.addColorStop(1, 'rgba(40,90,110,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
        const r = rng(12); for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(60,80,40,${r() * 0.25})`; c.beginPath(); c.ellipse(r() * w, h * (0.5 + r() * 0.5), 4 + r() * 14, 2 + r() * 6, r() * 3, 0, 7); c.fill(); } });
      const shm = new THREE.MeshBasicMaterial({ map: sh, transparent: true, depthWrite: false }); plane(40, 9, shm, V3(-4, -1.6, 0.004), V3(0, 0, 1), V3(0, 1, 0)); }
    // bank
    const bank = M(new THREE.BoxGeometry(40, 10, 1.2), MT.grass, 0.006); bank.position.set(0, -11, 0.1); box(40, 1.6, 0.5, MT.sand, [0, -5.6, 0.05], 0.004);
    // jetty: posts, stringers, planks with gaps (each plank slightly different), bollards, rope, rowboat
    for (let y = -5.5; y <= 4; y += 1.5) for (const x of [-0.8, 0.8]) { const p = cyl(0.09, 1.6, MT.post, [x, y, 0.0], 0.004, 10); p.rotation.x = 0; p.geometry = new THREE.CylinderGeometry(0.09, 0.1, 1.6, 10); p.geometry.rotateX(Math.PI / 2); p.children[0].geometry = p.geometry; }
    for (const x of [-0.75, 0.75]) box(0.08, 10, 0.18, MT.post, [x, -0.75, 0.45], 0.003);
    for (let y = -5.7; y <= 4.2; y += 0.2) { const pk = M(new RoundedBoxGeometry(1.9, 0.18, 0.05, 2, 0.01), MT.plank, 0.002); pk.position.set((R0() - 0.5) * 0.03, y, 0.58 + (R0() - 0.5) * 0.01); pk.rotation.z = (R0() - 0.5) * 0.015; }
    for (const x of [-0.8, 0.8]) { const b = cyl(0.11, 0.3, MT.post, [x, 4.0, 0.75], 0.004, 12); b.rotation.x = 0; b.geometry = new THREE.CylinderGeometry(0.1, 0.12, 0.3, 12); b.geometry.rotateX(Math.PI / 2); b.children[0].geometry = b.geometry; }
    const ropePts = Array.from({ length: 20 }, (_, i) => { const u = i / 19; return V3(0.8 + u * 1.1, 4.0 - u * 0.6, 0.85 - Math.sin(u * Math.PI) * 0.35); }); const rp = M(geo(...tubeGeo(ropePts, 0.018, 8)), MT.rope, 0.002); void rp;
    const hullG = new THREE.SphereGeometry(1, 32, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2); hullG.rotateX(Math.PI / 2); const boatM = MT.boat.clone(); boatM.side = THREE.DoubleSide; const hull = M(hullG, boatM, 0.005); hull.scale.set(0.7, 1.9, 0.45); hull.position.set(2.1, 3.2, 0.25);   // sphere poles are on Y: rotateX turns the open side up
    const floorB = new THREE.Mesh(new THREE.CircleGeometry(1, 32), toon('#9a7650', '#4a3418', { rimAmt: 0 })); floorB.scale.set(0.5, 1.45, 1); floorB.position.set(2.1, 3.2, 0.03); scene.add(floorB);
    for (const dy of [-0.5, 0, 0.5]) { const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 2.4), toon('#8a6a44', '#3a2a14', { rimAmt: 0 })); pl.position.set(2.1 + dy * 0.5, 3.2, 0.035); scene.add(pl); }
    for (const [x2, z2] of [[1.98, 0.42], [2.22, 0.36]]) { const oar = M(geo(...capsuleGeo(2.2, 0.025, 0.02)), MT.post, 0.002); segPlace(oar, V3(x2, 2.1, z2), V3(x2 + 0.1, 4.3, z2 + 0.05)); }
    const gun = M(new THREE.TorusGeometry(1, 0.03, 6, 48), MT.post, 0.002); gun.scale.set(0.7, 1.9, 1); gun.position.set(2.1, 3.2, 0.25);
    box(1.2, 0.2, 0.05, MT.post, [2.1, 3.0, 0.2], 0.002); box(1.2, 0.2, 0.05, MT.post, [2.1, 3.8, 0.2], 0.002);
    // reeds and lily pads along the bank (left)
    window.REEDS = []; for (let i = 0; i < 160; i++) { const x = -2.5 - R0() * 8, y = -5.2 + R0() * 2.5, h = 0.8 + R0() * 0.9; const rd = M(geo(...capsuleGeo(h, 0.012, 0.004, 6, 2)), MT.reed, 0.0015); rd.position.set(x, y, -0.05); rd.rotation.set((R0() - 0.5) * 0.3, (R0() - 0.5) * 0.3, 0); rd.userData.ph = R0() * 6; window.REEDS.push(rd);
      if (i % 5 === 0) { const cat = M(geo(...capsuleGeo(0.12, 0.022, 0.022)), toon('#6a4020', '#2a1408', { rimAmt: 0.4 }), 0.0015); rd.add(cat); cat.position.set(0, 0, h - 0.16); } }
    for (let i = 0; i < 26; i++) { const pg = new THREE.CircleGeometry(0.2 + R0() * 0.15, 20, 0.3, Math.PI * 2 - 0.3); { const ps = pg.attributes.position; for (let k = 0; k < ps.count; k++) { const rr = Math.hypot(ps.getX(k), ps.getY(k)); ps.setZ(k, rr * rr * 0.35); } pg.computeVertexNormals(); }   // the rim curls up
      const pd = M(pg, MT.pad, 0.0015); pd.position.set(-2 - R0() * 6, -3.5 + R0() * 3, 0.01); pd.rotation.z = R0() * 6; scene.add(pd); if (i % 6 === 0) { const fl = M(geo(...ellipGeo(0.06, 0.06, 0.05)), toon('#f8e8f0', '#b88aa0', { rimAmt: 0.6 }), 0.0015); fl.position.copy(pd.position).add(V3(0, 0, 0.04)); } }
  }
  function lighting() {
    const sun = new THREE.DirectionalLight(hex('#fff2d8'), 3.2); sun.position.set(-12, -8, 20); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); const sc = sun.shadow.camera; sc.left = sc.bottom = -14; sc.right = sc.top = 14; sc.far = 60; sun.shadow.bias = -0.0004; scene.add(sun);
    const sky = new THREE.DirectionalLight(hex('#9ac8f0'), 0.6); sky.position.set(10, 20, 8); scene.add(sky);
  }
  const GLN = 1400, GLP = new Float32Array(GLN * 3), GLG = new THREE.BufferGeometry(); { const r = rng(44); for (let i = 0; i < GLN; i++) GLP.set([(r() - 0.5) * 60, 4 + r() * 60, 0.02], i * 3); } GLG.setAttribute('position', new THREE.BufferAttribute(GLP, 3));
  const starTex = texCanvas(64, 64, (c, w, h) => { const gr = c.createRadialGradient(32, 32, 0, 32, 32, 30); gr.addColorStop(0, 'rgba(255,255,240,1)'); gr.addColorStop(0.25, 'rgba(255,250,220,0.6)'); gr.addColorStop(1, 'rgba(255,250,220,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h); FX.star4(c, 32, 32, 30, '#ffffff'); });
  const GLM = new THREE.PointsMaterial({ map: starTex, size: 0.12, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }); const GLIT = new THREE.Points(GLG, GLM); scene.add(GLIT);
  function glitter(t) { const r = rng(Math.floor(t * 12)); for (let i = 0; i < GLN; i++) GLP[i * 3 + 2] = r() > 0.55 ? 0.02 : -5; GLG.attributes.position.needsUpdate = true; }   // twinkle: about half the glints on each beat
  function dragonflies(t) { g.save(); for (let i = 0; i < 3; i++) { const p = V3(-2.5 + Math.sin(t * 0.9 + i * 2) * 1.5, -3.5 + Math.cos(t * 0.7 + i) * 1.2, 1.0 + 0.3 * Math.sin(t * 2 + i)), [x, y, z] = FX.project(p); if (z > 1) continue;
      g.strokeStyle = '#1a4a6a'; g.lineWidth = 4; g.beginPath(); g.moveTo(x - 16, y); g.lineTo(x + 16, y); g.stroke(); g.fillStyle = 'rgba(220,240,255,0.6)'; const f = Math.sin(t * 60 + i) * 6; g.beginPath(); g.ellipse(x - 2, y - 6 - f, 14, 4, -0.3, 0, 7); g.fill(); g.beginPath(); g.ellipse(x - 2, y + 6 + f, 14, 4, 0.3, 0, 7); g.fill(); } g.restore(); }
  function live(t) { window.WATERT.offset.set(t * 0.01, t * 0.006); for (const rd of window.REEDS) rd.rotation.x = Math.sin(t * 1.4 + rd.userData.ph) * 0.06; }
  function grade(seed) {
    bg2.filter = 'brightness(0.75) contrast(2.2) blur(8px)'; bg2.clearRect(0, 0, W / 4, H / 4); bg2.drawImage(cv, 0, 0, W / 4, H / 4); bg2.filter = 'none';
    g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.35; g.drawImage(bloomC, 0, 0, W, H); g.restore();
    g.save(); const vg = g.createRadialGradient(W / 2, H / 2, H * 0.5, W / 2, H / 2, H * 1.1); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(10,20,30,.35)'); g.fillStyle = vg; g.fillRect(0, 0, W, H); g.restore();
    const r = rng(seed); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.05; g.drawImage(grainC, -r() * 300, -r() * 300, W + 600, W + 600); g.restore();
  }
  adopt(n00, false);   // objects made when the file was included; the root joins the scene on the first build (spray, glints...)
  const show = v => { ROOT.visible = v; if (v && BG) { scene.background = BG; scene.fog = FOG; } };
  return { root: ROOT, show, adopt, env, build, lighting, live: t => { glitter(t); live(t); }, overlay: (t, o = {}) => { if (!ROOT.visible) return; if (o.dragonflies) dragonflies(t); }, grade };
})();
function lakeBuild() { const n = scene.children.length; LAKE_SET.env(); LAKE_SET.build(); LAKE_SET.lighting(); LAKE_SET.adopt(n); }
function lakeShow(v) { LAKE_SET.show(v); }   // hide/show the whole set (lights included) and put its background + fog on the scene
const LAKE_ROOT = LAKE_SET.root;
function lakeLive(t) { LAKE_SET.live(t); }
function lakeOverlay(t, o) { LAKE_SET.overlay(t, o); }
function lakeGrade(seed) { LAKE_SET.grade(seed); }
