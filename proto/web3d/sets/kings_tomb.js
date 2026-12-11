// sets/kings_tomb.js: set `kings_tomb` (film absorb_touch, c04_s026-027; helper bx-sets). An invented ancient burial chamber:
// no real king, mask, tomb or script; the wall paintings and glyphs are made up.
// Include:  //#include sets/kings_tomb.js   then once:  tombBuild();
// Every frame:  tombLive(t)  after look() (torch flicker, dust, flames);  render;  tombGrade(seed).
// Options (TOMB): lid 0..1 (0 = open, 1 = the stone lid slid shut over the king; animate it in the chunk), scaleTilt -1..1
//   (the balance scale beam: +1 = the dagger pan slammed down; TOMB_LIVE.coins / TOMB_LIVE.cup are the gold on the other pan, free to fly).
// Plan in metres (Z up): chamber x -4..4, y -3..5, ceiling 4.2 (painted stars); the entrance shaft is a 1.6 m square hole in the ceiling
//   over (0, -1.8) with stone steps going up (crane down through it: from (0, -1.8, 9) to (0.5, -2.5, 2.2)).
//   The open sarcophagus at the centre (0, 1.2); the wrapped young king lies in it, head toward +x, chest at TOMB_CHEST (0.15, 1.2, 1.05),
//   the sky-iron dagger on his chest (TOMB_LIVE.dagger, blade along x). Torches on the side walls at x = +-3.9.
//   The balance scale stands on an offering table at (2.9, 2.2, 0.9) (insert c04_s027).
// Where people stand: mourners kneel round the sarcophagus at |x| 1.4..2.2 or y -0.3; floor z = 0.
const TOMB_ROOT = new THREE.Group();   // added to the scene on the first build (so chunk-side grabs of "what the build added" catch the root)   // everything the set builds (lights included); tombShow(bool) toggles it
let TOMB_BG = hex('#050304'); const TOMB_FOG = new THREE.FogExp2(hex('#1a0e08'), 0.045);   // this set's own background and fog; tombShow(true) puts them on the scene
function tombAdopt(n0) { for (const o of scene.children.slice(n0)) if (o !== TOMB_ROOT) TOMB_ROOT.add(o); if (!TOMB_ROOT.parent) scene.add(TOMB_ROOT); }
// tombShow(v): show or hide the whole set (meshes, lights, live parts) together; showing also sets scene.background/fog to this set's.
//   Use it when a chunk includes several sets (they are built in the same space): hide the others per shot. Without any tombShow call the set behaves as before.
function tombShow(v) { TOMB_ROOT.visible = v; if (v) { scene.background = TOMB_BG; scene.fog = TOMB_FOG; } }
const TOMB = { lid: 0, scaleTilt: 0 };
const TOMB_CHEST = V3(0.15, 1.2, 0.92);
const TOMB_LIVE = { torches: [], flames: [], lights: {} };
function tombRod(a, b, r0, mat, ol = 0.004) { const m = M(geo(...capsuleGeo(a.distanceTo(b), r0, r0, 10, 3)), mat, ol); segPlace(m, a, b); return m; }
const tombNoise = (t, s) => 0.5 + 0.25 * Math.sin(t * 7.3 + s) + 0.15 * Math.sin(t * 13.1 + s * 2.3) + 0.1 * Math.sin(t * 23.7 + s * 0.7);
// painted wall: a dado band, registers of invented figures (stick people in profile carrying jars, a boat, reeds), a sun disc, glyph columns
function tombWallTex(wm, hm, seed) {
  const PX = 110, w = Math.round(wm * PX), h = Math.round(hm * PX);
  return texCanvas(w, h, (c) => {
    const r = rng(seed); c.fillStyle = '#c8a878'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < w * h / 30; i++) { c.fillStyle = `rgba(${r() < 0.5 ? '80,50,20' : '255,240,210'},${r() * 0.1})`; c.fillRect(r() * w, r() * h, 2 + r() * 6, 2 + r() * 6); }
    // stone joints under the plaster
    c.strokeStyle = 'rgba(90,60,30,.25)'; c.lineWidth = 2; for (let y = 0; y < h; y += 0.6 * PX) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); for (let x = (y / PX * 37) % (1.1 * PX); x < w; x += 1.1 * PX) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 0.6 * PX); c.stroke(); } }
    // dado: dark band + stripes; frieze on top
    c.fillStyle = '#5a2a1a'; c.fillRect(0, h - 0.7 * PX, w, 0.7 * PX); for (let k = 0; k < 4; k++) { c.fillStyle = ['#2a6a6a', '#c8a040', '#2a6a6a', '#e8d8b0'][k]; c.fillRect(0, h - 0.7 * PX - (k + 1) * 8, w, 6); }
    c.fillStyle = '#2a4a8a'; c.fillRect(0, 0, w, 0.35 * PX); for (let x = 10; x < w; x += 34) { c.fillStyle = '#c8a040'; c.beginPath(); c.moveTo(x, 0.35 * PX); c.lineTo(x + 12, 0.1 * PX); c.lineTo(x + 24, 0.35 * PX); c.fill(); }
    // two registers of figures
    const fig = (x, y, s, col, load) => { c.strokeStyle = '#1a1210'; c.lineWidth = 3; c.fillStyle = col;
      c.beginPath(); c.arc(x, y - 52 * s, 9 * s, 0, 7); c.fillStyle = '#1a1210'; c.fill(); c.fillStyle = col; c.beginPath(); c.moveTo(x - 9 * s, y - 40 * s); c.lineTo(x + 9 * s, y - 40 * s); c.lineTo(x + 14 * s, y); c.lineTo(x - 12 * s, y); c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(x - 4 * s, y); c.lineTo(x - 10 * s, y + 22 * s); c.moveTo(x + 4 * s, y); c.lineTo(x + 12 * s, y + 22 * s); c.moveTo(x + 6 * s, y - 34 * s); c.lineTo(x + 22 * s, y - 46 * s); c.stroke();
      if (load) { c.fillStyle = load; c.beginPath(); c.ellipse(x + 24 * s, y - 56 * s, 7 * s, 10 * s, 0, 0, 7); c.fill(); c.stroke(); } };
    const reg = (y0) => { let x = 30 + r() * 40; while (x < w - 40) { if (r() < 0.12) { // a boat with a shrine
        c.fillStyle = '#6a3a1a'; c.beginPath(); c.moveTo(x, y0); c.quadraticCurveTo(x + 80, y0 + 26, x + 160, y0); c.lineTo(x + 140, y0 + 6); c.quadraticCurveTo(x + 80, y0 + 18, x + 20, y0 + 6); c.fill(); c.fillStyle = '#c8a040'; c.fillRect(x + 66, y0 - 34, 30, 30); c.strokeRect(x + 66, y0 - 34, 30, 30); x += 190; continue; }
      fig(x, y0, 0.9 + r() * 0.2, ['#e8e0d0', '#c84a2a', '#2a7a7a', '#e8e0d0'][Math.floor(r() * 4)], r() < 0.5 ? ['#2a6aaa', '#c8a040', '#c84a2a'][Math.floor(r() * 3)] : null); x += 58 + r() * 26; } };
    reg(h * 0.44); reg(h * 0.76);
    c.fillStyle = 'rgba(90,40,20,.6)'; c.fillRect(0, h * 0.48, w, 4); c.fillRect(0, h * 0.8, w, 4);
    // reeds along the bottom register, a sun disc with rays, glyph columns (invented signs)
    for (let x = 0; x < w; x += 9) { c.strokeStyle = '#3a6a3a'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, h * 0.8); c.lineTo(x + (r() - 0.5) * 8, h * 0.8 - 18 - r() * 16); c.stroke(); }
    { const sx = w * (0.3 + r() * 0.4), sy = h * 0.2; c.fillStyle = '#c8401a'; c.beginPath(); c.arc(sx, sy, 22, 0, 7); c.fill(); c.strokeStyle = '#c8a040'; c.lineWidth = 3; for (let k = 0; k < 12; k++) { const a = Math.PI * (0.1 + 0.8 * k / 11); c.beginPath(); c.moveTo(sx + Math.cos(a) * 28, sy + Math.sin(a) * 28); c.lineTo(sx + Math.cos(a) * 60, sy + Math.sin(a) * 60); c.stroke(); } }
    const glyph = (x, y) => { c.strokeStyle = '#1a2a5a'; c.fillStyle = '#1a2a5a'; c.lineWidth = 3; const k = Math.floor(r() * 7);
      if (k === 0) { c.beginPath(); c.arc(x, y, 7, 0, 7); c.stroke(); c.fillRect(x - 1, y - 1, 3, 3); } else if (k === 1) { c.beginPath(); c.moveTo(x - 9, y + 7); c.lineTo(x, y - 8); c.lineTo(x + 9, y + 7); c.stroke(); }
      else if (k === 2) { c.fillRect(x - 9, y - 2, 18, 4); c.fillRect(x - 2, y - 9, 4, 18); } else if (k === 3) { c.beginPath(); c.moveTo(x - 9, y); c.quadraticCurveTo(x, y - 12, x + 9, y); c.quadraticCurveTo(x, y + 12, x - 9, y); c.stroke(); }
      else if (k === 4) { for (let q = 0; q < 3; q++) { c.beginPath(); c.moveTo(x - 9, y - 6 + q * 6); c.lineTo(x - 3, y - 9 + q * 6); c.lineTo(x + 3, y - 6 + q * 6); c.lineTo(x + 9, y - 9 + q * 6); c.stroke(); } }
      else if (k === 5) { c.strokeRect(x - 7, y - 9, 14, 18); c.beginPath(); c.moveTo(x - 7, y); c.lineTo(x + 7, y); c.stroke(); } else { c.beginPath(); c.ellipse(x, y, 10, 5, 0, 0, 7); c.stroke(); c.beginPath(); c.arc(x, y, 2.5, 0, 7); c.fill(); } };
    for (let col = 0; col < 6; col++) { const x = w * (0.05 + r() * 0.9); for (let k = 0; k < 7; k++) glyph(x, h * 0.08 + 0.35 * PX + 22 + k * 26); c.strokeStyle = 'rgba(30,40,90,.5)'; c.lineWidth = 2; c.strokeRect(x - 15, h * 0.08 + 0.35 * PX + 6, 30, 7 * 26 + 4); }
    // age: flaking paint, soot above the torch places, water stains from the floor
    for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(200,170,130,${0.5 + r() * 0.4})`; c.beginPath(); c.ellipse(r() * w, r() * h, 3 + r() * 16, 2 + r() * 10, r() * 3, 0, 7); c.fill(); }
    for (const sx of [0.25, 0.75]) { const g2 = c.createRadialGradient(sx * w, h * 0.15, 0, sx * w, h * 0.15, h * 0.45); g2.addColorStop(0, 'rgba(10,6,4,.55)'); g2.addColorStop(1, 'rgba(10,6,4,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); }
    const gB = c.createLinearGradient(0, h * 0.7, 0, h); gB.addColorStop(0, 'rgba(40,30,20,0)'); gB.addColorStop(1, 'rgba(40,30,20,.45)'); c.fillStyle = gB; c.fillRect(0, h * 0.7, w, h * 0.3);
  });
}
function tombBuild() { const n0__ = scene.children.length; try {
  const r = rng(301);
  scene.background = TOMB_BG; scene.fog = TOMB_FOG;
  const XW = 4, Y0 = -3, Y1 = 5, HT = 4.2;
  const wall = (tex) => toon('#ffffff', '#24140c', { map: tex, rimAmt: 0, mid: '#6a4a30', step: 0.4 });
  // walls (planes facing in), painted on all four sides; the entrance wall has a doorway bricked up with rubble
  for (const [c0, n, wm, seed] of [[V3(0, Y1, HT / 2), V3(0, -1, 0), 2 * XW, 3], [V3(0, Y0, HT / 2), V3(0, 1, 0), 2 * XW, 4], [V3(-XW, (Y0 + Y1) / 2, HT / 2), V3(1, 0, 0), Y1 - Y0, 5], [V3(XW, (Y0 + Y1) / 2, HT / 2), V3(-1, 0, 0), Y1 - Y0, 6]]) {
    const m = plane(wm, HT, wall(tombWallTex(wm, HT, seed)), c0, n); m.castShadow = true; m.material.shadowSide = THREE.DoubleSide; }
  // floor flags with sand and grit; ceiling blue with painted stars, with the entrance shaft hole
  { const fT = texCanvas(800, 800, (c, w, h) => { const rr = rng(8); c.fillStyle = '#4a3c2e'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 90) for (let x = -(y % 180 ? 50 : 0); x < w; x += 130) { const v = 0.75 + rr() * 0.4; c.fillStyle = `rgb(${Math.round(150 * v)},${Math.round(128 * v)},${Math.round(98 * v)})`; c.fillRect(x + 3, y + 3, 124, 84); }
      for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${rr() < 0.6 ? '200,170,120' : '40,30,20'},${rr() * 0.25})`; c.fillRect(rr() * w, rr() * h, 1 + rr() * 3, 1 + rr() * 3); } });
    const f = new THREE.Mesh(new THREE.PlaneGeometry(2 * XW, Y1 - Y0), toon('#ffffff', '#1c120a', { map: fT, rimAmt: 0, mid: '#5a4430' })); f.position.set(0, (Y0 + Y1) / 2, 0); f.receiveShadow = true; scene.add(f);
    const s2 = new THREE.Shape(); s2.moveTo(-XW, Y0); s2.lineTo(XW, Y0); s2.lineTo(XW, Y1); s2.lineTo(-XW, Y1); s2.closePath(); const hp = new THREE.Path(); hp.moveTo(-0.8, -2.6); hp.lineTo(0.8, -2.6); hp.lineTo(0.8, -1.0); hp.lineTo(-0.8, -1.0); hp.closePath(); s2.holes.push(hp);
    const cg = new THREE.ShapeGeometry(s2), uv = cg.attributes.uv, pp = cg.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, (pp.getX(i) + XW) / (2 * XW), (pp.getY(i) - Y0) / (Y1 - Y0));
    const sT = texCanvas(800, 800, (c, w, h) => { const rr = rng(9); c.fillStyle = '#1a2a5a'; c.fillRect(0, 0, w, h); c.fillStyle = '#d8b850'; for (let k = 0; k < 220; k++) { const x = rr() * w, y = rr() * h, s = 5 + rr() * 4; c.beginPath(); for (let q = 0; q < 10; q++) { const a = q * Math.PI / 5, rad = q % 2 ? s * 0.4 : s; c.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad); } c.fill(); }
      for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(20,14,10,${0.3 + rr() * 0.4})`; c.beginPath(); c.ellipse(rr() * w, rr() * h, 10 + rr() * 50, 6 + rr() * 30, rr() * 3, 0, 7); c.fill(); } });
    const cm = toon('#ffffff', '#0a0a14', { map: sT, rimAmt: 0, mid: '#2a2a4a' }); cm.side = THREE.BackSide; const ce = new THREE.Mesh(cg, cm); ce.position.z = HT; ce.castShadow = true; scene.add(ce);
    // the shaft above the hole and its steps
    const stone = toon('#a08868', '#2a1e14', { rim: '#ffb070', rimAmt: 0.4, mid: '#6a5438' });
    for (const [sx, sy, px, py] of [[0.12, 1.8, -0.86, -1.8], [0.12, 1.8, 0.86, -1.8], [1.8, 0.12, 0, -2.66], [1.8, 0.12, 0, -0.94]]) box(sx, sy, 2.6, stone, [px, py, HT + 1.3], 0.006);
    for (let k = 0; k < 8; k++) box(0.5, 0.35, 0.25, stone, [-0.52, -1.15 - k * 0.2, HT + 0.4 + k * 0.5], 0.004); }   // narrow steps up one side, the crane comes down the open side
  // pillars with painted bands
  const pilT = tombWallTex(2.2, HT, 11);
  for (const [x, y] of [[-2.2, 3.4], [2.2, 3.4]]) { const pg = new THREE.BoxGeometry(0.7, 0.7, HT); const pm = M(pg, toon('#ffffff', '#24140c', { map: pilT, rimAmt: 0.3, rim: '#ffb070', mid: '#6a4a30' }), 0.01); pm.position.set(x, y, HT / 2); }
  // the sarcophagus: stone tub on a plinth, lid (slides along -y), carved band; the wrapped young king inside
  const sarc = toon('#b8a07a', '#2e2216', { rim: '#ffc890', rimAmt: 0.5, mid: '#7a6444' });
  box(2.8, 1.5, 0.3, sarc, [0, 1.2, 0.15], 0.01);
  for (const [sx, sy, px, py] of [[2.4, 0.12, 0, 0.6], [2.4, 0.12, 0, 1.8], [0.12, 1.2, -1.14, 1.2], [0.12, 1.2, 1.14, 1.2]]) box(sx, sy, 0.75, sarc, [px, py, 0.3 + 0.375], 0.008);
  box(2.2, 1.08, 0.08, sarc, [0, 1.2, 0.34], 0.004);
  { const bandT = texCanvas(512, 64, (c, w, h) => { c.fillStyle = '#b8a07a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#4a3420'; c.lineWidth = 3; c.strokeRect(4, 4, w - 8, h - 8); const rr = rng(2); for (let x = 20; x < w - 20; x += 26) { c.beginPath(); const k = rr(); if (k < 0.3) c.arc(x, h / 2, 8, 0, 7); else if (k < 0.6) { c.moveTo(x - 8, h / 2 + 8); c.lineTo(x, h / 2 - 8); c.lineTo(x + 8, h / 2 + 8); } else { c.moveTo(x - 9, h / 2); c.lineTo(x + 9, h / 2); c.moveTo(x, h / 2 - 9); c.lineTo(x, h / 2 + 9); } c.stroke(); } });
    for (const sy of [-1, 1]) plane(2.3, 0.22, toon('#ffffff', '#2e2216', { map: bandT, rimAmt: 0, mid: '#7a6444' }), V3(0, 1.2 + sy * 0.665, 0.85), V3(0, sy, 0)); }
  const lidG = new THREE.Group(); scene.add(lidG); TOMB_LIVE.lid = lidG;
  { const lid = M(new RoundedBoxGeometry(2.5, 1.35, 0.22, 3, 0.05), sarc, 0.01); scene.remove(lid); lidG.add(lid); const crest = M(new THREE.BoxGeometry(2.1, 0.2, 0.1), sarc, 0.004); scene.remove(crest); crest.position.z = 0.15; lidG.add(crest); }
  // the king: a wrapped small stickman (linen bands), round head in linen, hands crossed; the dagger on his chest
  { const linT = texCanvas(256, 256, (c, w, h) => { const rr = rng(4); c.fillStyle = '#efe6d2'; c.fillRect(0, 0, w, h); for (let k = -h; k < w; k += 26) { c.strokeStyle = 'rgba(120,96,60,.55)'; c.lineWidth = 3; c.beginPath(); c.moveTo(k, h); c.lineTo(k + h * 0.6, 0); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2; c.beginPath(); c.moveTo(k + 5, h); c.lineTo(k + 5 + h * 0.6, 0); c.stroke(); } for (let y = 0; y < h; y += 10) { c.strokeStyle = `rgba(120,100,70,${0.3 + rr() * 0.3})`; c.lineWidth = 2; c.beginPath(); c.moveTo(0, y + rr() * 4); c.lineTo(w, y + 8 + rr() * 4); c.stroke(); } for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(90,70,40,${rr() * 0.15})`; c.fillRect(rr() * w, rr() * h, 3, 3); } });
    linT.wrapS = linT.wrapT = THREE.RepeatWrapping; linT.repeat.set(2, 2); const lin = toon('#fff4e0', '#4a3a24', { map: linT, rim: '#ffe8c0', rimAmt: 0.7, mid: '#b8a888' });
    const body = M(geo(...ellipGeo(0.75, 0.22, 0.15, 24, 12)), lin, 0.008); body.position.set(-0.1, 1.2, 0.74);
    const head = M(geo(...ellipGeo(0.17, 0.16, 0.15, 20, 12)), lin, 0.006); head.position.set(0.8, 1.2, 0.78);
    const pillow = M(new RoundedBoxGeometry(0.3, 0.4, 0.1, 2, 0.04), toon('#6a4a2a', '#1a0e06', { rim: '#ffb070', rimAmt: 0.4 }), 0.004); pillow.position.set(0.82, 1.2, 0.58);
    for (let k = 0; k < 9; k++) { const bx = -0.72 + k * 0.17, ry = 0.22 * Math.sqrt(Math.max(0, 1 - ((bx + 0.1) / 0.75) ** 2)), band = M(new THREE.TorusGeometry(Math.max(ry, 0.05), 0.012, 5, 20), toon('#d8c8a8', '#4a3a24', { rimAmt: 0.3 }), 0.002); band.position.set(bx, 1.2, 0.74); band.rotation.set(0, Math.PI / 2, 0.25 * (k % 2 ? 1 : -1)); band.scale.set(0.72, 1, 1); }   // linen bands (the ellipsoid has no UVs for a texture)
    for (const s of [-1, 1]) tombRod(V3(0.15, 1.2 + s * 0.1, 0.87), V3(-0.15, 1.2 - s * 0.1, 0.87), 0.045, lin, 0.004);
    // the dagger of sky iron: silvery crosshatch blade, a dark grip with a gold band
    const wT = texCanvas(256, 64, (c, w, h) => { const rr = rng(66); c.fillStyle = '#8a8c94'; c.fillRect(0, 0, w, h); for (const a of [0.52, -0.52, 1.57]) for (let i = 0; i < 160; i++) { c.save(); c.translate(rr() * w, rr() * h); c.rotate(a + (rr() - 0.5) * 0.04); c.fillStyle = rr() < 0.55 ? 'rgba(235,238,248,.5)' : 'rgba(30,32,40,.45)'; c.fillRect(-12, -0.6, 6 + rr() * 20, 1 + rr()); c.restore(); } });
    const dg = new THREE.Group(); scene.add(dg); dg.position.copy(TOMB_CHEST).add(V3(0, 0, 0.07)); TOMB_LIVE.dagger = dg;
    const bladeS = new THREE.Shape(); bladeS.moveTo(0, -0.032); bladeS.lineTo(0.3, -0.018); bladeS.lineTo(0.36, 0); bladeS.lineTo(0.3, 0.018); bladeS.lineTo(0, 0.032); bladeS.closePath();
    const bg = new THREE.ExtrudeGeometry(bladeS, { depth: 0.008, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.004, bevelSegments: 1 }); { const uv2 = bg.attributes.uv, p2 = bg.attributes.position; for (let i = 0; i < uv2.count; i++) uv2.setXY(i, p2.getX(i) / 0.36, (p2.getY(i) + 0.035) / 0.07); }
    const blade = M(bg, toon('#c8ccd8', '#2a2c34', { map: wT, rim: '#ffffff', rimAmt: 0.6, mid: '#6a6c78', step: 0.36 }), 0.003); scene.remove(blade); dg.add(blade); TOMB_LIVE.blade = blade;
    const grip = M(geo(...capsuleGeo(0.11, 0.016, 0.016, 10, 3)), toon('#3a2216', '#0c0604', { rim: '#ffb070' }), 0.003); scene.remove(grip); grip.rotation.y = -Math.PI / 2; grip.position.set(0, 0, 0.005); dg.add(grip);
    const gold = toon('#e8b840', '#5a3a08', { rim: '#fff0b0', rimAmt: 1, mid: '#b0801c' });
    for (const x of [-0.005, -0.1]) { const gb = M(new THREE.CylinderGeometry(0.022, 0.022, 0.014, 12).rotateZ(Math.PI / 2), gold, 0.002); scene.remove(gb); gb.position.set(x, 0, 0.005); dg.add(gb); }
    const pom = M(geo(...ellipGeo(0.026, 0.026, 0.022, 12, 8)), gold, 0.002); scene.remove(pom); pom.position.set(-0.125, 0, 0.005); dg.add(pom); }
  // grave goods: jars, bowls, a chest, a folding stool, a model boat, a lamp stand; the offering table with the balance scale (c04_s027)
  { const clay = toon('#b06a3a', '#3a1a0a', { rim: '#ffc890', rimAmt: 0.5, mid: '#7a4422' }), alab = toon('#e8dcc0', '#6a5e48', { rim: '#ffffff', rimAmt: 0.5, mid: '#b8ac90' }), wood = toon('#7a4a2a', '#1e0e06', { rim: '#ffb070', rimAmt: 0.5, mid: '#4e2e18' }), gold = toon('#e8b840', '#5a3a08', { rim: '#fff0b0', rimAmt: 1, mid: '#b0801c' });
    for (let k = 0; k < 16; k++) { const side = k % 2 ? 1 : -1, x = side * (3.2 + r() * 0.5), y = -1.5 + r() * 6, hh = 0.3 + r() * 0.5, j = M(geo(...ellipGeo(0.13 + r() * 0.08, 0.13 + r() * 0.08, hh / 2, 14, 10, (a, b, z) => [a * (1 - 0.35 * Math.max(0, z) / (hh / 2)), b * (1 - 0.35 * Math.max(0, z) / (hh / 2)), z])), r() < 0.3 ? alab : clay, 0.006); j.position.set(x, y, hh / 2); }
    for (let k = 0; k < 6; k++) { const b = M(new THREE.CylinderGeometry(0.16, 0.1, 0.08, 16).rotateX(Math.PI / 2), r() < 0.3 ? gold : clay, 0.004); b.position.set(-2.6 + r() * 1.2, 3.8 + r() * 0.8, 0.04); }
    box(0.9, 0.6, 0.55, wood, [-2.8, 4.2, 0.28], 0.008); box(0.95, 0.65, 0.06, gold, [-2.8, 4.2, 0.58], 0.004);
    box(1.4, 0.7, 0.06, wood, [2.9, 2.2, 0.9], 0.006); for (const [dx, dy] of [[-0.6, -0.28], [0.6, -0.28], [-0.6, 0.28], [0.6, 0.28]]) box(0.06, 0.06, 0.88, wood, [2.9 + dx, 2.2 + dy, 0.44], 0.004);
    // the balance scale: post, beam, two pans on cords; dagger pan left (-x), gold pan right
    const sc = new THREE.Group(); sc.position.set(2.9, 2.2, 0.93); scene.add(sc); TOMB_LIVE.scale = sc;
    const bronze = toon('#b8843a', '#3a2408', { rim: '#ffe0a0', rimAmt: 1, mid: '#8a5e24' });
    const post = M(new THREE.CylinderGeometry(0.02, 0.03, 0.62, 10).rotateX(Math.PI / 2), bronze, 0.003); scene.remove(post); post.position.z = 0.31; sc.add(post);
    const beamG = new THREE.Group(); beamG.position.z = 0.62; sc.add(beamG); TOMB_LIVE.beam = beamG;
    const beam = M(new THREE.BoxGeometry(0.9, 0.025, 0.025), bronze, 0.003); scene.remove(beam); beamG.add(beam);
    TOMB_LIVE.pans = [];
    for (const s of [-1, 1]) { const pg = new THREE.Group(); sc.add(pg); const pan = M(new THREE.CylinderGeometry(0.16, 0.12, 0.03, 20).rotateX(Math.PI / 2), bronze, 0.003); scene.remove(pan); pg.add(pan);
      for (let q = 0; q < 3; q++) { const a = q * 2.09, cd = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 1, 4).rotateX(Math.PI / 2), flatM('#3a2a18')); pg.add(cd); cd.userData.a = a; }
      TOMB_LIVE.pans.push([s, pg]); }
    // gold on the right pan: coins and a cup (free objects the chunk can fling); the plain grey dagger twin for the left pan
    TOMB_LIVE.coins = []; for (let k = 0; k < 14; k++) { const cn = M(new THREE.CylinderGeometry(0.03, 0.03, 0.008, 14).rotateX(Math.PI / 2), gold, 0.002); TOMB_LIVE.coins.push([cn, (r() - 0.5) * 0.18, (r() - 0.5) * 0.18, 0.02 + Math.floor(k / 5) * 0.01, r() * 0.4]); }
    { const cup = new THREE.Group(); scene.add(cup); const bowl = M(geo(...ellipGeo(0.06, 0.06, 0.05, 14, 8, (a, b, z) => [a, b, Math.min(z, 0.01)])), gold, 0.003); scene.remove(bowl); bowl.position.z = 0.11; cup.add(bowl); const stem = M(new THREE.CylinderGeometry(0.012, 0.03, 0.1, 10).rotateX(Math.PI / 2), gold, 0.002); scene.remove(stem); stem.position.z = 0.05; cup.add(stem); TOMB_LIVE.cup = cup; }
    { const sd = new THREE.Group(); scene.add(sd); const bl = M(new THREE.BoxGeometry(0.3, 0.05, 0.012), toon('#8a8c94', '#2a2c34', { rim: '#ffffff', rimAmt: 0.6 }), 0.002); scene.remove(bl); bl.position.set(0.05, 0, 0.02); sd.add(bl); const gr = M(new THREE.BoxGeometry(0.1, 0.03, 0.03), toon('#3a2216', '#0c0604'), 0.002); scene.remove(gr); gr.position.set(-0.15, 0, 0.025); sd.add(gr); TOMB_LIVE.scaleDagger = sd; } }
  // torches in iron brackets on the side walls, the sky light down the shaft, dust
  const iron = toon('#2a2420', '#0a0806', { rim: '#ffb070', rimAmt: 0.8 });
  const flT = texCanvas(64, 128, (c, w, h) => { const g2 = c.createRadialGradient(w / 2, h * 0.75, 2, w / 2, h * 0.6, h * 0.6); g2.addColorStop(0, 'rgba(255,240,180,1)'); g2.addColorStop(0.3, 'rgba(255,160,50,.8)'); g2.addColorStop(0.7, 'rgba(220,60,10,.3)'); g2.addColorStop(1, 'rgba(120,20,0,0)'); c.fillStyle = g2; c.beginPath(); c.moveTo(w / 2, 0); c.quadraticCurveTo(w, h * 0.6, w / 2, h); c.quadraticCurveTo(0, h * 0.6, w / 2, 0); c.fill(); });
  for (const [x, y] of [[-XW + 0.05, 0.2], [-XW + 0.05, 3.2], [XW - 0.05, 0.2], [XW - 0.05, 3.2]]) { const sx = Math.sign(-x), top = V3(x + sx * 0.32, y, 2.55);
    tombRod(V3(x, y, 2.1), V3(x + sx * 0.28, y, 2.3), 0.015, iron, 0.003); tombRod(V3(x + sx * 0.28, y, 2.2), top.clone().add(V3(0, 0, -0.1)), 0.035, toon('#5a3a22', '#1a0e06', { rim: '#ffb070' }), 0.004);
    for (let q = 0; q < 3; q++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: flT, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); scene.add(sp); TOMB_LIVE.flames.push([sp, top.clone(), q, r()]); }
    const pl = new THREE.PointLight(hex('#ff9a40'), 4.5, 5, 1.6); pl.position.copy(top).add(V3(sx * 0.2, 0, 0.1)); scene.add(pl); TOMB_LIVE.torches.push([pl, r()]); }
  const key = new THREE.SpotLight(hex('#ffb060'), 50, 14, 0.9, 0.7, 1.2); key.position.set(-3.4, 0.2, 2.9); key.target.position.copy(TOMB_CHEST); scene.add(key); scene.add(key.target); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0006; TOMB_LIVE.lights.key = key;
  const sky = new THREE.SpotLight(hex('#c8d8ff'), 40, 14, 0.22, 0.5, 1); sky.position.set(0.3, -1.6, 10); sky.target.position.set(0.1, -1.7, 0); scene.add(sky); scene.add(sky.target); sky.castShadow = true; sky.shadow.mapSize.set(1024, 1024); TOMB_LIVE.lights.sky = sky;
  { const spr = texCanvas(32, 32, (c) => { const g2 = c.createRadialGradient(16, 16, 0, 16, 16, 16); g2.addColorStop(0, 'rgba(255,255,255,1)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g2; c.fillRect(0, 0, 32, 32); });
    const n = 700, p = new Float32Array(n * 3), dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(p, 3)); TOMB_LIVE.dust = new THREE.Points(dg, new THREE.PointsMaterial({ map: spr, size: 0.02, color: hex('#ffd8a0'), transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false })); TOMB_LIVE.dust.frustumCulled = false; scene.add(TOMB_LIVE.dust); TOMB_LIVE.dustSeeds = Array.from({ length: n }, () => [r(), r(), r(), r()]);
    // the soft beam down the shaft (fresnel cone)
    const cg = new THREE.CylinderGeometry(0.7, 0.95, HT + 3, 4, 1, true); cg.rotateY(Math.PI / 4);
    const mat = new THREE.ShaderMaterial({ uniforms: { col: { value: hex('#c8d8ff') }, op: { value: 0.14 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: 'varying vec3 vN; varying vec3 vV; varying float vY; void main(){ vY = uv.y; vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = -mv.xyz; vN = normalMatrix * normal; gl_Position = projectionMatrix * mv; }',
      fragmentShader: 'uniform vec3 col; uniform float op; varying vec3 vN; varying vec3 vV; varying float vY; void main(){ float f = abs(dot(normalize(vN), normalize(vV))); float a = pow(f, 2.0) * mix(0.25, 1.0, vY) * op; gl_FragColor = vec4(col * a, 1.0); }' });
    const sh = new THREE.Mesh(cg, mat); sh.rotation.x = Math.PI / 2; sh.position.set(0.05, -1.7, (HT + 3) / 2 - 0.2); scene.add(sh); }

} finally { tombAdopt(n0__); }
}
function tombLive(t) {
  // torch flicker, flames, the lid and the scale beam from TOMB, dust in the shaft and round the torches
  TOMB_LIVE.torches.forEach(([pl, s], i) => { pl.intensity = 4.5 * (0.75 + 0.4 * tombNoise(t, s * 9 + i)); });
  TOMB_LIVE.lights.key.intensity = 50 * (0.85 + 0.25 * tombNoise(t, 3.3));
  for (const [sp, top, q, s] of TOMB_LIVE.flames) { const life = (t * (1.4 + s) + q / 3) % 1, k = 1 - life * 0.6; sp.position.copy(top).add(V3(0.03 * Math.sin(t * 9 + q), 0, 0.08 + life * 0.22)); sp.scale.set(0.16 * k, 0.34 * k, 1); sp.material.opacity = 0.9 * (1 - life); }
  { const u = clamp(TOMB.lid, 0, 1), lean = clamp((0.35 - u) / 0.35, 0, 1), slide = clamp(u / 0.35, 0, 1) * 0 + u;   // 0: leaning on the -y side; 0..1: slides up over the tub and shut
    const open = V3(0, 2.35, 0.78), shut = V3(0, 1.2, 1.16); TOMB_LIVE.lid.position.copy(open.clone().lerp(shut, ss(slide))); TOMB_LIVE.lid.rotation.x = 1.15 * (1 - ss(slide)); }   // open: leaning on the far (+y) side
  const tilt = clamp(TOMB.scaleTilt, -1, 1) * 0.32, sc = TOMB_LIVE.scale; TOMB_LIVE.beam.rotation.y = -tilt;   // +tilt: the dagger pan (-x) goes down
  for (const [s, pg] of TOMB_LIVE.pans) { const ex = s * 0.43 * Math.cos(tilt), ez = 0.62 + s * 0.43 * Math.sin(tilt); pg.position.set(ex, 0, ez - 0.42);
    pg.children.forEach(cd => { if (cd.userData.a === undefined) return; const a = cd.userData.a, bot = V3(Math.cos(a) * 0.14, Math.sin(a) * 0.14, 0.01), topP = V3(0, 0, 0.42); cd.position.copy(bot.clone().lerp(topP, 0.5)); cd.scale.set(1, 1, bot.distanceTo(topP)); cd.quaternion.setFromUnitVectors(V3(0, 0, 1), topP.clone().sub(bot).normalize()); }); }
  { const rp = TOMB_LIVE.pans.find(p => p[0] === 1)[1], lp = TOMB_LIVE.pans.find(p => p[0] === -1)[1];
    for (const [cn, dx, dy, dz, rot] of TOMB_LIVE.coins) { if (cn.userData.free) continue; cn.position.set(sc.position.x + rp.position.x + dx, sc.position.y + dy, sc.position.z + rp.position.z + dz); cn.rotation.set(rot, rot * 0.5, 0); }
    if (!TOMB_LIVE.cup.userData.free) TOMB_LIVE.cup.position.set(sc.position.x + rp.position.x + 0.06, sc.position.y + 0.05, sc.position.z + rp.position.z + 0.015);
    TOMB_LIVE.scaleDagger.position.set(sc.position.x + lp.position.x, sc.position.y, sc.position.z + lp.position.z + 0.01); }
  { const P2 = TOMB_LIVE.dust.geometry.attributes.position; TOMB_LIVE.dustSeeds.forEach(([a, b, c2, d], i) => { let x, y, z;
      if (i % 3) { const u = (a + t * 0.01 * (0.5 + d)) % 1, ang = b * 6.28 + t * 0.15, rad = Math.sqrt(c2) * 0.8; x = 0.05 + Math.cos(ang) * rad; y = -1.7 + Math.sin(ang) * rad; z = 0.2 + u * 5.5; }
      else { x = -3.6 + a * 7.2; y = -2.5 + b * 7; z = 0.3 + ((c2 + t * 0.02) % 1) * 3.6; }
      if (Math.hypot(x - cam.position.x, y - cam.position.y, z - cam.position.z) < 1.2) z = -50; P2.setXYZ(i, x, y, z); }); P2.needsUpdate = true; }
}
function tombGrade(seed) {
  bg2.filter = 'brightness(0.62) contrast(2.8) blur(8px)'; bg2.clearRect(0, 0, W / 4, H / 4); bg2.drawImage(cv, 0, 0, W / 4, H / 4); bg2.filter = 'none';
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.8; g.drawImage(bloomC, 0, 0, W, H); g.restore();
  g.save(); g.globalCompositeOperation = 'soft-light'; let gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(255,170,90,.2)'); gr.addColorStop(0.55, 'rgba(210,130,70,.1)'); gr.addColorStop(1, 'rgba(110,60,40,.25)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  g.save(); gr = g.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 1.05); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(10,4,2,.65)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  satC.getContext('2d').drawImage(cv, 0, 0); g.save(); g.filter = 'saturate(0.95) contrast(1.05)'; g.drawImage(satC, 0, 0); g.restore();
  const r = rng(seed); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.07; g.drawImage(grainC, -r() * 300, -r() * 300, W + 600, W + 600); g.restore();
}
