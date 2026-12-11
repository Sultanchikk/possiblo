// sets/vey_flat.js: set `vey_flat` (film absorb_touch, c06_s008-009 flashback; helper bx-sets). Vey's family's small flat: a cramped kitchen
// with a dripping tap, a ticking wall clock, a table to film from under, and a doorway to the living room where a TV flickers blue.
// Include:  //#include sets/vey_flat.js   then once:  veyBuild();
// Every frame:  veyLive(t)  after look() (clock second hand, tap drip, TV flicker, lamp hum);  render;  veyGrade(seed)  (faded, desaturated, cool: a flashback).
// Plan in metres (Z up): kitchen x -1.6..1.6, y 0..2.8, ceiling 2.45. Back wall y = 2.8: the sink and counter (tap at VEY_TAP), a small window above it (night).
//   Table 1.1 x 0.75 at (0.2, 1.1), top z 0.74 (camera under it: from (-0.4, 0.55, 0.3) looking up at the people, lens 18-22).
//   Wall clock on the left wall (x = -1.6) at z 1.9. Doorway in the right wall (x = 1.6) at y 0.4..1.3 to the living room (TV at (3.6, 0.9)).
// Where people stand: the mother at the sink, back to camera: V3(-0.2, 2.35, 0) facing +y; young Vey by the table: V3(0.55, 1.55, 0) facing the sink.
const VEY_ROOT = new THREE.Group();   // added to the scene on the first build (so chunk-side grabs of "what the build added" catch the root)   // everything the set builds (lights included); veyShow(bool) toggles it
let VEY_BG = hex('#0a0c10'); const VEY_FOG = new THREE.FogExp2(hex('#20262c'), 0.03);   // this set's own background and fog; veyShow(true) puts them on the scene
function veyAdopt(n0) { for (const o of scene.children.slice(n0)) if (o !== VEY_ROOT) VEY_ROOT.add(o); if (!VEY_ROOT.parent) scene.add(VEY_ROOT); }
// veyShow(v): show or hide the whole set (meshes, lights, live parts) together; showing also sets scene.background/fog to this set's.
//   Use it when a chunk includes several sets (they are built in the same space): hide the others per shot. Without any veyShow call the set behaves as before.
function veyShow(v) { VEY_ROOT.visible = v; if (v) { scene.background = VEY_BG; scene.fog = VEY_FOG; } }
const VEY_TAP = V3(-0.2, 2.62, 1.12);
const VEY_LIVE = {};
function veyRod(a, b, r0, mat, ol = 0.004) { const m = M(geo(...capsuleGeo(a.distanceTo(b), r0, r0, 10, 3)), mat, ol); segPlace(m, a, b); return m; }
function veyBuild() { const n0__ = scene.children.length; try {
  const r = rng(808), X0 = -1.6, X1 = 1.6, Y1 = 2.8, HT = 2.45;
  scene.background = VEY_BG; scene.fog = VEY_FOG;
  // walls: tired wallpaper (small faded pattern) above tiles behind the counter; lino floor; a stained ceiling
  const wpT = texCanvas(512, 512, (c, w, h) => { const rr = rng(3); c.fillStyle = '#b8b49a'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 40) for (let x = (y / 40) % 2 * 20; x < w; x += 40) { c.fillStyle = 'rgba(120,110,80,.35)'; c.beginPath(); c.ellipse(x, y, 6, 9, 0.6, 0, 7); c.fill(); c.fillStyle = 'rgba(90,120,100,.3)'; c.fillRect(x - 1, y + 6, 2, 10); }
    for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(90,80,50,${rr() * 0.18})`; c.beginPath(); c.ellipse(rr() * w, rr() * h, 20 + rr() * 80, 10 + rr() * 50, rr() * 3, 0, 7); c.fill(); } for (let x = 0; x < w; x += 128) { c.fillStyle = 'rgba(60,50,30,.18)'; c.fillRect(x, 0, 2, h); } });
  wpT.wrapS = wpT.wrapT = THREE.RepeatWrapping; wpT.repeat.set(2, 1.6);
  const tileT = texCanvas(256, 256, (c, w, h) => { const rr = rng(5); c.fillStyle = '#8a9a98'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) for (let x = 0; x < w; x += 32) { const v = 0.9 + rr() * 0.15; c.fillStyle = `rgb(${Math.round(210 * v)},${Math.round(222 * v)},${Math.round(218 * v)})`; c.fillRect(x + 2, y + 2, 28, 28); if (rr() < 0.05) { c.strokeStyle = 'rgba(60,60,60,.5)'; c.beginPath(); c.moveTo(x + 4, y + 4); c.lineTo(x + 26, y + 20); c.stroke(); } } });
  tileT.wrapS = tileT.wrapT = THREE.RepeatWrapping; tileT.repeat.set(4, 1);
  const wall = toon('#ffffff', '#2a2c2a', { map: wpT, rimAmt: 0, mid: '#6a6a5a', step: 0.38 });
  const wallSides = [[V3(0, Y1, HT / 2), V3(0, -1, 0), X1 - X0], [V3(X0, Y1 / 2, HT / 2), V3(1, 0, 0), Y1], [V3(0, 0, HT / 2), V3(0, 1, 0), X1 - X0]];
  for (const [c0, n, wd] of wallSides) plane(wd, HT, wall, c0, n).castShadow = true;
  // right wall with the doorway (two pieces + lintel)
  plane(Y1 - 1.3, HT, wall, V3(X1, (Y1 + 1.3) / 2, HT / 2), V3(-1, 0, 0)); plane(0.4, HT, wall, V3(X1, 0.2, HT / 2), V3(-1, 0, 0)); plane(0.9, HT - 2.05, wall, V3(X1, 0.85, (HT + 2.05) / 2), V3(-1, 0, 0));
  plane(X1 - X0, 0.6, toon('#ffffff', '#2a3432', { map: tileT, rimAmt: 0, mid: '#6a7a78' }), V3(0, Y1 - 0.01, 1.2), V3(0, -1, 0));
  { const lT = texCanvas(512, 512, (c, w, h) => { const rr = rng(6); for (let y = 0; y < h; y += 64) for (let x = 0; x < w; x += 64) { c.fillStyle = (x + y) % 128 ? '#7a7a6a' : '#5a5e58'; c.fillRect(x, y, 64, 64); } for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(${rr() < 0.5 ? '30,30,26' : '200,200,190'},${rr() * 0.12})`; c.fillRect(rr() * w, rr() * h, 2, 2); }
      const g2 = c.createRadialGradient(w * 0.4, h * 0.6, 10, w * 0.4, h * 0.6, w * 0.5); g2.addColorStop(0, 'rgba(255,255,240,.12)'); g2.addColorStop(1, 'rgba(0,0,0,.15)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); });
    const f = new THREE.Mesh(new THREE.PlaneGeometry(X1 - X0, Y1), toon('#ffffff', '#1a1c1a', { map: lT, rimAmt: 0, mid: '#4a4c46' })); f.position.set(0, Y1 / 2, 0); f.receiveShadow = true; scene.add(f);
    const cm = toon('#c8c4b0', '#3a3a34', { rimAmt: 0 }); cm.side = THREE.BackSide; const ce = new THREE.Mesh(new THREE.PlaneGeometry(X1 - X0, Y1), cm); ce.position.set(0, Y1 / 2, HT); scene.add(ce); }
  // counter and sink along the back wall; wall cupboards; the window over the sink; the tap
  { const unit = toon('#c8ccc0', '#3a3c38', { rim: '#ffffff', rimAmt: 0.3, mid: '#8a8e84' }), top = toon('#8a7a62', '#2a2218', { rim: '#ffe8c8', rimAmt: 0.4, mid: '#5a4c3a' }), steel = toon('#c0c4cc', '#3a3e44', { rim: '#ffffff', rimAmt: 0.8, mid: '#7a7e86' });
    box(3.0, 0.58, 0.86, unit, [0, Y1 - 0.29, 0.43], 0.008); box(3.04, 0.62, 0.04, top, [0, Y1 - 0.31, 0.88], 0.005);
    for (let k = 0; k < 5; k++) { box(0.02, 0.01, 0.7, toon('#9a9e94', '#2a2c28'), [-1.2 + k * 0.6, Y1 - 0.59, 0.43], 0); box(0.14, 0.02, 0.02, steel, [-1.0 + k * 0.6, Y1 - 0.6, 0.72], 0.002); }
    box(0.6, 0.42, 0.04, steel, [-0.2, Y1 - 0.31, 0.89], 0.003); box(0.52, 0.34, 0.16, toon('#5a5e66', '#141618', { rimAmt: 0.5, rim: '#ffffff' }), [-0.2, Y1 - 0.31, 0.83], 0.002);
    veyRod(V3(-0.2, Y1 - 0.06, 0.9), V3(-0.2, Y1 - 0.06, 1.15), 0.015, steel, 0.002); veyRod(V3(-0.2, Y1 - 0.06, 1.15), V3(-0.2, Y1 - 0.2, 1.13), 0.012, steel, 0.002);
    for (const s of [-1, 1]) veyRod(V3(-0.2 + s * 0.08, Y1 - 0.06, 0.95), V3(-0.2 + s * 0.08, Y1 - 0.1, 1.0), 0.012, steel, 0.002);
    box(2.0, 0.34, 0.65, unit, [0.5, Y1 - 0.17, 1.85], 0.008); for (let k = 0; k < 4; k++) box(0.01, 0.01, 0.6, toon('#9a9e94', '#2a2c28'), [-0.48 + k * 0.5, Y1 - 0.345, 1.85], 0);
    // window over the sink (to the left of the cupboards): night outside with a few lit windows of the block opposite
    const wv = texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#0c1424'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a2234'; c.fillRect(0, h * 0.3, w, h); const rr = rng(4); for (let y = h * 0.36; y < h; y += 26) for (let x = 6; x < w; x += 22) if (rr() < 0.25) { c.fillStyle = rr() < 0.6 ? '#ffd090' : '#a8c8ff'; c.fillRect(x, y, 12, 14); } });
    plane(0.7, 0.6, new THREE.MeshBasicMaterial({ map: wv }), V3(-1.05, Y1 - 0.005, 1.75), V3(0, -1, 0));
    const fr = toon('#e8e8e0', '#5a5a54', { rimAmt: 0.3 }); for (const [w2, h2, x, z] of [[0.78, 0.05, -1.05, 2.07], [0.78, 0.05, -1.05, 1.43], [0.05, 0.66, -1.42, 1.75], [0.05, 0.66, -0.68, 1.75], [0.04, 0.6, -1.05, 1.75]]) box(w2, 0.05, h2, fr, [x, Y1 - 0.02, z], 0.003);
    // dish rack, a pot on the counter, the tea towel, a fridge with notes on it in the corner by the doorway
    for (let k = 0; k < 5; k++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.012, 20), toon('#e8e8e0', '#6a6a64', { rim: '#ffffff' })); p.rotation.x = 0.2; p.position.set(0.35 + k * 0.035, Y1 - 0.3, 1.02); p.rotation.z = Math.PI / 2; scene.add(p); }
    const pot = M(new THREE.CylinderGeometry(0.12, 0.12, 0.14, 18).rotateX(Math.PI / 2), toon('#8a3a2a', '#2a0e08', { rim: '#ffc8a0' }), 0.004); pot.position.set(0.95, Y1 - 0.35, 0.97);
    const towel = M(new THREE.BoxGeometry(0.02, 0.22, 0.34), toon('#c8a050', '#4a3410', { rimAmt: 0.3 }), 0.003); towel.position.set(0.55, Y1 - 0.61, 0.68);
    box(0.62, 0.62, 1.7, toon('#e0e0d8', '#4a4a46', { rim: '#ffffff', rimAmt: 0.4, mid: '#a0a098' }), [1.25, 2.4, 0.85], 0.008);
    for (let k = 0; k < 5; k++) { const n = plane(0.1, 0.12, new THREE.MeshLambertMaterial({ color: hex(['#f0e070', '#ffffff', '#f0a0a0', '#a0d0f0', '#ffffff'][k]) }), V3(1.0 + r() * 0.4, 2.09 - 0.0, 1.0 + r() * 0.5), V3(0, -1, 0)); n.rotation.z += (r() - 0.5) * 0.3; } }
  // the table (filmed from under: apron, legs, stretchers, a wad of paper under one leg), three chairs, a cloth, cups, a plate
  { const wood = toon('#8a6a48', '#241608', { rim: '#ffd8a8', rimAmt: 0.5, mid: '#5a4228' }), cx = 0.2, cy = 1.1;
    box(1.1, 0.75, 0.04, wood, [cx, cy, 0.74], 0.006); box(1.0, 0.04, 0.1, wood, [cx, cy - 0.33, 0.67], 0.003); box(1.0, 0.04, 0.1, wood, [cx, cy + 0.33, 0.67], 0.003); box(0.04, 0.66, 0.1, wood, [cx - 0.5, cy, 0.67], 0.003); box(0.04, 0.66, 0.1, wood, [cx + 0.5, cy, 0.67], 0.003);
    for (const [dx, dy] of [[-0.5, -0.33], [0.5, -0.33], [-0.5, 0.33], [0.5, 0.33]]) box(0.05, 0.05, 0.72, wood, [cx + dx, cy + dy, 0.36], 0.004);
    box(1.0, 0.03, 0.03, wood, [cx, cy - 0.33, 0.15], 0.002); box(1.0, 0.03, 0.03, wood, [cx, cy + 0.33, 0.15], 0.002);
    box(0.06, 0.06, 0.03, toon('#e8e4d0', '#6a6658'), [cx + 0.5, cy + 0.33, 0.012], 0.002);
    const cloth = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.82, 0.01), toon('#c8d4d8', '#4a5458', { rimAmt: 0.3 })); cloth.position.set(cx, cy, 0.765); scene.add(cloth);
    for (const [x, y] of [[cx - 0.3, cy - 0.1], [cx + 0.25, cy + 0.15]]) { const cup = M(new THREE.CylinderGeometry(0.04, 0.035, 0.09, 14).rotateX(Math.PI / 2), toon('#e8e8e0', '#6a6a64', { rim: '#ffffff' }), 0.003); cup.position.set(x, y, 0.815); }
    const chair = (x, y, yaw) => { const g2 = new THREE.Group(); scene.add(g2); g2.position.set(x, y, 0); g2.rotation.z = yaw; const add = m => { scene.remove(m); g2.add(m); return m; };
      add(box(0.42, 0.42, 0.04, wood, [0, 0, 0.46], 0.004)); for (const [dx, dy] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) add(box(0.035, 0.035, 0.46, wood, [dx, dy, 0.23], 0.003));
      for (const dy of [-0.18, 0.18]) add(box(0.035, 0.035, 0.5, wood, [-0.18, dy, 0.73], 0.003)); add(box(0.035, 0.4, 0.12, wood, [-0.18, 0, 0.9], 0.003)); };
    chair(cx - 0.75, cy, 0); chair(cx + 0.78, cy - 0.1, Math.PI + 0.2); chair(cx, cy - 0.65, Math.PI / 2 - 0.15); }
  // wall clock on the left wall: face, numerals as ticks, hands (VEY_LIVE.hands), a calendar under it
  { const cg = new THREE.Group(); cg.position.set(X0 + 0.03, 1.2, 1.9); cg.rotation.set(0, Math.PI / 2, 0); scene.add(cg); VEY_LIVE.clock = cg;
    const rim = M(new THREE.TorusGeometry(0.16, 0.02, 8, 32), toon('#3a3a3e', '#0a0a0c', { rim: '#ffffff' }), 0.003); scene.remove(rim); cg.add(rim);
    const fT = texCanvas(128, 128, (c, w, h) => { c.fillStyle = '#f0ece0'; c.beginPath(); c.arc(64, 64, 64, 0, 7); c.fill(); c.strokeStyle = '#1a1a1a'; for (let k = 0; k < 60; k++) { const a = k / 60 * 6.283, l = k % 5 ? 4 : 10; c.lineWidth = k % 5 ? 1.5 : 4; c.beginPath(); c.moveTo(64 + Math.sin(a) * (58 - l), 64 - Math.cos(a) * (58 - l)); c.lineTo(64 + Math.sin(a) * 58, 64 - Math.cos(a) * 58); c.stroke(); } });
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.155, 32), toon('#ffffff', '#5a5a54', { map: fT, rimAmt: 0 })); cg.add(face);
    VEY_LIVE.hands = [0.09, 0.13, 0.14].map((L, i) => { const h2 = new THREE.Mesh(new THREE.BoxGeometry(i === 2 ? 0.004 : 0.01, L, 0.004), flatM(i === 2 ? '#b02020' : '#141414')); h2.geometry.translate(0, L / 2 - 0.015, 0.006 + i * 0.003); cg.add(h2); return h2; });
    const cal = plane(0.3, 0.42, new THREE.MeshLambertMaterial({ map: texCanvas(96, 128, (c, w, h) => { c.fillStyle = '#f4f0e4'; c.fillRect(0, 0, w, h); c.fillStyle = '#6a8aa8'; c.fillRect(0, 0, w, 44); c.fillStyle = '#2a2a2a'; for (let y = 54; y < h - 6; y += 12) for (let x = 6; x < w - 6; x += 12) c.fillRect(x, y, 7, 7); c.fillStyle = '#c02020'; c.fillRect(42, 78, 8, 8); }) }), V3(X0 + 0.01, 1.2, 1.35), V3(1, 0, 0)); }
  // the living room through the doorway: sofa back, a lamp off, the TV flickering blue (a light + an emissive screen)
  { const lr = toon('#4a4a56', '#141418', { rimAmt: 0.3, rim: '#8ab0ff' }); box(3, 3, 0.02, toon('#3a3a40', '#101014', { rimAmt: 0 }), [3.1, 0.85, 0], 0); plane(3, HT, toon('#6a6a70', '#18181c', { rimAmt: 0 }), V3(4.6, 0.85, HT / 2), V3(-1, 0, 0));
    box(0.9, 1.8, 0.75, lr, [2.6, 1.3, 0.4], 0.008); box(0.25, 1.8, 0.45, lr, [2.25, 1.3, 0.8], 0.006);
    VEY_LIVE.tvM = new THREE.MeshBasicMaterial({ color: hex('#8ab8ff') }); const tv = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.42), VEY_LIVE.tvM); tv.position.set(3.4, -0.4, 0.78); tv.lookAt(V3(1.6, 0.85, 0.78)); scene.add(tv); { const dir = V3(1.6 - 3.4, 0.85 + 0.4, 0).normalize(), cab = box(0.66, 0.14, 0.48, toon('#1a1a1e', '#050506'), [3.4 - dir.x * 0.08, -0.4 - dir.y * 0.08, 0.78], 0.006); cab.rotation.z = Math.atan2(dir.y, dir.x) + Math.PI / 2; box(0.9, 0.45, 0.52, toon('#3a3026', '#0e0a08', { rimAmt: 0.3, rim: '#8ab0ff' }), [3.45, -0.47, 0.26], 0.006); }
    const tvL = new THREE.PointLight(hex('#7aa8ff'), 14, 7, 1.3); tvL.position.set(3.0, -0.05, 0.85); scene.add(tvL); VEY_LIVE.tvL = tvL; }
  // lights: one tired ceiling lamp (cool, slightly green), the window night fill; drip drops from the tap
  { const lamp = new THREE.SpotLight(hex('#dfeee0'), 26, 8, 1.35, 1.0, 1.4); lamp.position.set(0.1, 1.3, HT - 0.25); lamp.target.position.set(0.1, 1.3, 0); scene.add(lamp); scene.add(lamp.target); lamp.castShadow = true; lamp.shadow.mapSize.set(2048, 2048); lamp.shadow.bias = -0.0006; VEY_LIVE.lamp = lamp;
    const shade = M(new THREE.ConeGeometry(0.22, 0.16, 20, 1, true).rotateX(-Math.PI / 2), toon('#d8d8c8', '#5a5a50', { rim: '#ffffff' }), 0.004); shade.material.side = THREE.DoubleSide; shade.position.set(0.1, 1.3, HT - 0.32);
    veyRod(V3(0.1, 1.3, HT), V3(0.1, 1.3, HT - 0.25), 0.006, toon('#2a2a2a', '#0a0a0a'), 0.001);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 8), new THREE.MeshBasicMaterial({ color: hex('#fffff0') })); bulb.position.set(0.1, 1.3, HT - 0.36); scene.add(bulb);
    const win = new THREE.DirectionalLight(hex('#6a7aa8'), 0.4); win.position.set(-1, 8, 3); scene.add(win);
    VEY_LIVE.drop = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 6), new THREE.MeshBasicMaterial({ color: hex('#d8e8ff') })); VEY_LIVE.drop.scale.z = 1.6; scene.add(VEY_LIVE.drop); }

} finally { veyAdopt(n0__); }
}
function veyLive(t) {
  // the clock ticks: second hand jumps each second, minute/hour hands creep; a drip falls every 1.4 s; the TV flickers; the lamp hums faintly
  const sec = Math.floor(t) + 17, [hh, mh, sh] = VEY_LIVE.hands; sh.rotation.z = -sec / 60 * 6.283; mh.rotation.z = -(23 + sec / 60) / 60 * 6.283; hh.rotation.z = -(9.4 + sec / 3600) / 12 * 6.283;
  const dp = (t % 1.4) / 1.4; VEY_LIVE.drop.position.copy(VEY_TAP).add(V3(0, -0.14, dp < 0.3 ? -0.01 * dp / 0.3 : -0.01 - (dp - 0.3) ** 2 * 1.2)); VEY_LIVE.drop.visible = dp < 0.75;
  const f = 0.55 + 0.3 * Math.sin(t * 11.3) * Math.sin(t * 2.7) + 0.15 * Math.sin(t * 31); VEY_LIVE.tvL.intensity = 14 * f; VEY_LIVE.tvM.color.setRGB(0.55 * f + 0.2, 0.7 * f + 0.2, 1);
  VEY_LIVE.lamp.intensity = 26 * (0.97 + 0.03 * Math.sin(t * 100));
}
function veyGrade(seed) {
  bg2.filter = 'brightness(0.7) contrast(2.2) blur(8px)'; bg2.clearRect(0, 0, W / 4, H / 4); bg2.drawImage(cv, 0, 0, W / 4, H / 4); bg2.filter = 'none';
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.55; g.drawImage(bloomC, 0, 0, W, H); g.restore();
  satC.getContext('2d').drawImage(cv, 0, 0); g.save(); g.filter = 'saturate(0.35) contrast(0.92) brightness(1.05)'; g.drawImage(satC, 0, 0); g.restore();   // faded flashback
  g.save(); g.globalCompositeOperation = 'soft-light'; let gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(150,180,200,.35)'); gr.addColorStop(1, 'rgba(110,130,150,.3)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  g.save(); gr = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.95); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(10,14,20,.7)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  const r = rng(seed); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.1; g.drawImage(grainC, -r() * 300, -r() * 300, W + 600, W + 600); g.restore();
}
