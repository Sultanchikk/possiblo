// sets/bedroom.js: set `bedroom` (film absorb_touch, c07_s020-021; helper bx-sets, moved out of ch-D's c07 buildRoom).
// Kirito's small bedroom at night: rain on the window, the mountain's orange dot outside, a bed with a crumpled duvet,
// a nightstand with the red wind-up alarm clock (insert), a door with warm hall light under it, a desk, a chair with clothes.
// Include:  //#include sets/bedroom.js   then once:  bedroomBuild(o)   (o = world origin of the room, default V3(30, 0, 0), away from the forge).
// Every frame:  bedroomShow(true|false)  (the whole room, its lights and its fog/background together; it is built hidden),
//               bedroomLive(t)  after look() (rain shadow running down the bed, window light sway);  render;  bedroomGrade(seed) (or the chunk's own grade, e.g. forgeGrade).
// Root group: BEDROOM_ROOT (everything the set builds, lights included).
// Plan in metres, Z up, relative to o: floor 4 x 4 at z 0, walls 2.6 high: back wall y = +1.6, left wall x = -1.6 (window at y 0.6, z 1.45),
//   right wall x = +1.6 (door at y = -0.6). Bed against the back wall: BEDROOM.bed = o + (-0.3, 0.6, 0) (mattress top z 0.46, head to +y).
//   Nightstand at o + (0.48, 1.3), alarm clock BEDROOM.clock (dial BEDROOM.dial faces -y, hands BEDROOM.hand = [[mesh, len] min, hour, alarm(red)],
//   knob BEDROOM.knob). Kirito lying on the bed: [BEDROOM.bed + (0.05, 0.25, 0.42), -PI/2].
// Cameras used in c07: top-down on the bed  look(bed + (1.0, -1.25, 2.0), bed + (0, 0.35, 0.5), 30);  clock insert  look(clock + (0.16, -0.34, 0.2), clock + (0, 0, 0.09), 50).
const BEDROOM_ROOT = new THREE.Group(); BEDROOM_ROOT.visible = false;   // added to the scene on the first build
const BEDROOM = { o: V3(30, 0, 0), hand: [] };
function bedroomAdopt(n0) { for (const o of scene.children.slice(n0)) if (o !== BEDROOM_ROOT) BEDROOM_ROOT.add(o); if (!BEDROOM_ROOT.parent) scene.add(BEDROOM_ROOT); }
function bedroomPlankTex(wm, hm, seed, base) {
  const PX = 160, w = Math.round(wm * PX), h = Math.round(hm * PX), pw = 0.16 * PX;
  return texCanvas(w, h, (c) => {
    const r = rng(seed); c.fillStyle = base; c.fillRect(0, 0, w, h);
    for (let p = 0; p * pw < h; p++) { const v = 0.8 + r() * 0.35; c.save(); c.translate(0, p * pw);
      c.fillStyle = `rgba(120,80,50,${0.25 * v})`; c.fillRect(0, 0, w, pw);
      for (let k = 0; k < 40; k++) { c.strokeStyle = `rgba(${r() < 0.5 ? '30,18,10' : '160,120,80'},${0.1 + r() * 0.18})`; c.lineWidth = 0.6 + r() * 1.6; c.beginPath(); const y = r() * pw; c.moveTo(0, y); for (let x = 0; x < w; x += 30) c.lineTo(x, y + Math.sin(x * 0.01 + k) * 3); c.stroke(); }
      for (let x = r() * 300; x < w; x += 250 + r() * 400) { c.fillStyle = 'rgba(12,6,2,.8)'; c.fillRect(x, 0, 3, pw); }
      c.fillStyle = 'rgba(12,6,2,.85)'; c.fillRect(0, 0, w, 3); c.fillStyle = 'rgba(255,220,170,.10)'; c.fillRect(0, 3, w, 2);
      c.restore(); }
  });
}
function bedroomBuild(o) {
  if (o) BEDROOM.o = o.clone();
  const n0 = scene.children.length, O = BEDROOM.o, r = rng(91), at = (x, y, z = 0) => O.clone().add(V3(x, y, z));
  // walls: blue-grey paint with soft vertical streaks, a mountain poster ("SUMMIT"); plank floor; skirting
  const wallT = texCanvas(1024, 512, (c, w, h) => { c.fillStyle = '#5a6478'; c.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '0,0,0'},${0.03 + r() * 0.04})`; c.fillRect(i * 26, 0, 13, h); }
    for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(0,0,0,${r() * 0.08})`; c.fillRect(r() * w, r() * h, 2, 2); }
    c.fillStyle = 'rgba(255,255,255,.85)'; c.fillRect(620, 120, 150, 200); c.fillStyle = '#2a3a5a'; c.fillRect(630, 130, 130, 180); c.fillStyle = '#e8c040'; c.beginPath(); c.moveTo(640, 290); c.lineTo(700, 160); c.lineTo(750, 290); c.fill();
    c.fillStyle = '#ffd23f'; c.font = 'bold 22px sans-serif'; c.fillText('SUMMIT', 655, 305);
    c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(300, 150, 110, 80); c.fillStyle = '#8a3a3a'; c.fillRect(306, 156, 98, 68); c.fillStyle = '#f4e8d0'; c.font = 'bold 16px sans-serif'; c.fillText('BOX CLUB', 315, 196);   // a gym flyer
    c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(0, h - 22, w, 22); });
  const plainT = texCanvas(512, 512, (c, w, h) => { c.fillStyle = '#5a6478'; c.fillRect(0, 0, w, h); for (let i = 0; i < 20; i++) { c.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '0,0,0'},${0.03 + r() * 0.04})`; c.fillRect(i * 26, 0, 13, h); }
    for (let i = 0; i < 1500; i++) { c.fillStyle = `rgba(0,0,0,${r() * 0.08})`; c.fillRect(r() * w, r() * h, 2, 2); } });
  const floorT = bedroomPlankTex(4, 4, 93, '#6a4a34');
  const wallM = toon('#ffffff', '#202838', { map: wallT, rimAmt: 0, mid: '#3a4458' }), wm = toon('#ffffff', '#202838', { map: plainT, rimAmt: 0, mid: '#3a4458' }), fm = toon('#ffffff', '#2a1e16', { map: floorT, rimAmt: 0, mid: '#4a3628' });
  plane(4, 4, fm, at(0, 0), V3(0, 0, 1), V3(0, 1, 0));
  plane(4, 2.6, wallM, at(0, 1.6, 1.3), V3(0, -1, 0)).castShadow = true;
  // left wall with the window hole (y 0.13..1.07, z 0.93..1.97)
  for (const [w2, h2, y, z] of [[2.13, 2.6, -0.935, 1.3], [0.93, 2.6, 1.535, 1.3], [0.94, 0.93, 0.6, 0.465], [0.94, 0.63, 0.6, 2.285]]) plane(w2, h2, wm, at(-1.6, y, z), V3(1, 0, 0)).castShadow = true;
  // right wall with the door (two pieces + lintel), the door leaf ajar 0.03, a warm hall line under it and along the gap
  plane(1.75, 2.6, wm, at(1.6, 0.725, 1.3), V3(-1, 0, 0)).castShadow = true; plane(0.85, 2.6, wm, at(1.6, -1.575, 1.3), V3(-1, 0, 0)); plane(0.8, 0.55, wm, at(1.6, -0.75, 2.325), V3(-1, 0, 0));
  const doorM = toon('#5a5650', '#121010', { rim: '#ffe0b0', rimAmt: 0.2, mid: '#36322c' });
  const leaf = box(0.04, 0.78, 2.02, doorM, [0, 0, 0], 0.006); leaf.position.copy(at(1.6 - 0.02, -0.75, 1.02));
  for (const [z, h2] of [[0.5, 0.7], [1.45, 0.8]]) box(0.015, 0.56, h2, doorM, [O.x + 1.555, O.y - 0.75, z], 0.004);   // door panels
  for (const [y, w2] of [[-1.17, 0.06], [-0.33, 0.06]]) box(0.03, w2, 2.1, toon('#e8e4dc', '#4a4640', { rimAmt: 0.2 }), [O.x + 1.585, O.y + y, 1.05], 0.003);   // jambs
  box(0.03, 0.9, 0.06, toon('#e8e4dc', '#4a4640', { rimAmt: 0.2 }), [O.x + 1.585, O.y - 0.75, 2.08], 0.003);
  { const kn = M(new THREE.SphereGeometry(0.03, 12, 8), toon('#d8c070', '#5a4a10', { rim: '#fff' }), 0.003); kn.position.copy(at(1.55, -0.45, 1.0)); }
  const hallM = new THREE.MeshBasicMaterial({ color: hex('#ffb060'), fog: false });
  plane(0.78, 0.012, hallM, at(1.585, -0.75, 0.006), V3(-1, 0, 0)); plane(0.008, 2.0, hallM, at(1.585, -0.355, 1.02), V3(-1, 0, 0));
  plane(0.6, 0.78, new THREE.MeshBasicMaterial({ map: texCanvas(64, 64, (c, w, h) => { const gg = c.createLinearGradient(0, 0, w, 0); gg.addColorStop(0, 'rgba(255,170,90,0)'); gg.addColorStop(1, 'rgba(255,170,90,.5)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }), at(1.3, -0.75, 0.004), V3(0, 0, 1), V3(0, 1, 0));
  // skirting boards
  const sk = toon('#e8e4dc', '#4a4640', { rimAmt: 0 }); box(4, 0.02, 0.08, sk, [O.x, O.y + 1.59, 0.04], 0.003); box(0.02, 4, 0.08, sk, [O.x - 1.59, O.y, 0.04], 0.003);
  // bed against the back wall: frame, mattress, crumpled duvet, pillow
  const BED = at(-0.3, 0.6); BEDROOM.bed = BED;
  box(1.0, 2.0, 0.28, toon('#6a4a30', '#24160a', { rim: '#ffd0a0' }), [BED.x, BED.y, 0.14]);
  box(1.0, 0.05, 0.75, toon('#6a4a30', '#24160a', { rim: '#ffd0a0' }), [BED.x, BED.y + 1.0, 0.375]);   // headboard
  box(0.94, 1.94, 0.18, toon('#d8dce8', '#6a7088', { rim: '#ffffff', rimAmt: 0.4 }), [BED.x, BED.y, 0.37]);
  const duv = new THREE.BoxGeometry(0.95, 1.1, 0.12, 10, 10, 2); { const pa = duv.attributes.position; for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i); pa.setZ(i, pa.getZ(i) + 0.04 * Math.sin(x * 9 + y * 5) + 0.03 * Math.sin(y * 13)); } duv.computeVertexNormals(); }
  const dv = M(duv, toon('#3a5a8a', '#16243a', { rim: '#c8d8ff', rimAmt: 0.6, mid: '#2a4268' }), 0.008); dv.position.set(BED.x + 0.02, BED.y - 0.42, 0.5); dv.rotation.z = 0.06;
  const pil = M(geo(...ellipGeo(0.32, 0.18, 0.07, 20, 10)), toon('#e8ecf4', '#7a8298', { rimAmt: 0.4 }), 0.006); pil.position.set(BED.x, BED.y + 0.75, 0.5);
  // a rug beside the bed, sneakers on it
  { const rugT = texCanvas(256, 128, (c, w, h) => { c.fillStyle = '#7a3a2a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d8b070'; c.lineWidth = 6; c.strokeRect(12, 12, w - 24, h - 24); for (let i = 0; i < 600; i++) { c.fillStyle = `rgba(0,0,0,${r() * 0.2})`; c.fillRect(r() * w, r() * h, 2, 2); } });
    const rug = plane(1.2, 0.7, toon('#ffffff', '#2a1410', { map: rugT, rimAmt: 0, mid: '#6a3a2a' }), at(0.55, 0.1, 0.005), V3(0, 0, 1), V3(1, 0, 0)); rug.rotation.z += 0.08;
    for (const [dx, a] of [[0, 0.3], [0.14, 0.1]]) { const sh = M(geo(...ellipGeo(0.06, 0.14, 0.05, 14, 6, (x, y, z) => [x, y, Math.max(z, 0)])), toon('#e8e8ec', '#5a5a64', { rim: '#fff' }), 0.004); sh.position.copy(at(0.4 + dx, -0.1, 0.005)); sh.rotation.z = a; } }
  // nightstand + the wind-up alarm clock
  const NS = at(0.48, 1.3); box(0.4, 0.36, 0.5, toon('#7a5a3a', '#2a1a0c', { rim: '#ffd0a0' }), [NS.x, NS.y, 0.25]);
  box(0.34, 0.01, 0.1, toon('#5a3e26', '#1a0e06'), [NS.x, NS.y - 0.181, 0.36], 0.003);   // drawer line
  const CL = NS.clone().add(V3(0.0, -0.02, 0.5)); BEDROOM.clock = CL;
  const body = M(new THREE.CylinderGeometry(0.07, 0.07, 0.045, 28), toon('#c83a3a', '#4a0a0a', { rim: '#ffd0c0', rimAmt: 0.9 }), 0.004); body.position.copy(CL).add(V3(0, 0, 0.09));
  const dialT = texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#f4ecd8'; c.beginPath(); c.arc(128, 128, 124, 0, 7); c.fill(); c.fillStyle = '#1a1a1a'; c.font = 'bold 34px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (let i = 1; i <= 12; i++) { const a = i / 12 * 6.283 - 1.5708; c.fillText(String(i), 128 + Math.cos(a) * 96, 128 + Math.sin(a) * 96); } for (let i = 0; i < 60; i++) { const a = i / 60 * 6.283; c.fillRect(128 + Math.cos(a) * 116 - 1, 128 + Math.sin(a) * 116 - 1, 3, 3); } });
  const dial = new THREE.Mesh(new THREE.CircleGeometry(0.062, 32), toon('#ffffff', '#8a8070', { map: dialT, rimAmt: 0 })); dial.position.copy(CL).add(V3(0, -0.024, 0.09)); dial.lookAt(dial.position.clone().add(V3(0, -1, 0))); scene.add(dial); BEDROOM.dial = dial;
  for (const sd of [-1, 1]) { const bell = M(geo(...ellipGeo(0.035, 0.035, 0.025, 16, 8, (x, y, z) => [x, y, Math.max(z, -0.004)])), toon('#d8c070', '#5a4a10', { rim: '#ffffff' }), 0.003); bell.position.copy(CL).add(V3(sd * 0.05, 0, 0.165)); bell.rotation.y = sd * 0.5;
    const leg = M(geo(...capsuleGeo(0.05, 0.006, 0.006, 6, 2)), toon('#c83a3a', '#4a0a0a'), 0.002); segPlace(leg, CL.clone().add(V3(sd * 0.04, 0, 0.06)), CL.clone().add(V3(sd * 0.06, 0, 0.0))); }
  BEDROOM.hand = []; for (const [L, w2] of [[0.042, 0.005], [0.03, 0.006], [0.045, 0.004]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w2, 0.002, L), flatM(w2 === 0.004 ? '#ff2a2a' : '#141414')); scene.add(m); BEDROOM.hand.push([m, L]); }
  bedroomClock(10 / 12 * 6.283, 0.32 * 6.283, 11.3 / 12 * 6.283);
  const knob = M(new THREE.CylinderGeometry(0.008, 0.008, 0.02, 12).rotateX(Math.PI / 2), toon('#d8c070', '#5a4a10', { rim: '#fff' }), 0.002); knob.position.copy(CL).add(V3(0.0, 0.032, 0.09)); BEDROOM.knob = knob;
  // a mug, a book on the nightstand
  M(new THREE.CylinderGeometry(0.035, 0.03, 0.08, 14).rotateX(Math.PI / 2), toon('#e8e2d0', '#7a7260', { rim: '#fff' }), 0.003).position.copy(NS).add(V3(-0.12, 0.08, 0.54));
  box(0.15, 0.2, 0.03, toon('#4a6a3a', '#1a2a12', { rim: '#ffe' }), [NS.x - 0.06, NS.y - 0.08, 0.515]).rotation.z = 0.3;
  // a desk by the right wall with a lamp (off), schoolbooks, a chair with a towel over its back
  { const dk = toon('#8a6a48', '#2a1a0c', { rim: '#ffd0a0', mid: '#5a4430' }), D = at(1.15, 0.95);
    box(0.85, 0.55, 0.04, dk, [D.x, D.y, 0.74]); for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(0.04, 0.04, 0.72, dk, [D.x + sx * 0.38, D.y + sy * 0.24, 0.36], 0.004);
    for (let i = 0; i < 3; i++) box(0.22, 0.3, 0.03, toon(['#3a5a8a', '#8a3a2a', '#d8c070'][i], '#141418', { rim: '#fff', rimAmt: 0.3 }), [D.x - 0.15 + i * 0.01, D.y - 0.05, 0.775 + i * 0.03], 0.003).rotation.z = -0.1 + i * 0.12;
    const lb = toon('#2a2a30', '#08080a', { rim: '#8ab0ff' }); M(geo(...capsuleGeo(0.3, 0.008, 0.008, 6, 2)), lb, 0.002).position.copy(D.clone().add(V3(0.25, 0.15, 0.9)));
    { const sh = M(new THREE.ConeGeometry(0.08, 0.1, 18, 1, true).rotateX(-Math.PI / 2), lb, 0.003); sh.material.side = THREE.DoubleSide; sh.position.copy(D.clone().add(V3(0.25, 0.15, 1.05))); }
    const C = at(0.95, 0.45), ch = toon('#5a4430', '#1a1008', { rim: '#ffd0a0' });
    box(0.4, 0.4, 0.04, ch, [C.x, C.y, 0.45]); for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(0.03, 0.03, 0.44, ch, [C.x + sx * 0.17, C.y + sy * 0.17, 0.22], 0.003);
    box(0.4, 0.03, 0.45, ch, [C.x, C.y - 0.19, 0.69]);
    const tw = new THREE.BoxGeometry(0.34, 0.08, 0.4, 8, 2, 8); { const pa = tw.attributes.position; for (let i = 0; i < pa.count; i++) pa.setY(i, pa.getY(i) + 0.02 * Math.sin(pa.getX(i) * 20) * (pa.getZ(i) < 0 ? 1 : 0.3)); tw.computeVertexNormals(); }
    const twm = M(tw, toon('#c8d8c0', '#3a4a38', { rim: '#fff', rimAmt: 0.4 }), 0.005); twm.position.set(C.x + 0.02, C.y - 0.2, 0.78); }
  // window in the left wall: rain on the glass, the dark mountain with an orange dot (a lit view plane), sill, frame
  const viewT = texCanvas(512, 512, (c, w, h) => { let gg = c.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, '#060a18'); gg.addColorStop(1, '#1a2240'); c.fillStyle = gg; c.fillRect(0, 0, w, h);
    c.fillStyle = '#04060c'; c.beginPath(); c.moveTo(0, h * 0.75); c.lineTo(w * 0.35, h * 0.38); c.lineTo(w * 0.48, h * 0.3); c.lineTo(w * 0.6, h * 0.36); c.lineTo(w, h * 0.7); c.lineTo(w, h); c.lineTo(0, h); c.fill();
    const og = c.createRadialGradient(w * 0.48, h * 0.3, 0, w * 0.48, h * 0.3, 30); og.addColorStop(0, 'rgba(255,140,40,1)'); og.addColorStop(0.3, 'rgba(255,90,20,.6)'); og.addColorStop(1, 'rgba(255,60,10,0)'); c.fillStyle = og; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 30; i++) { c.fillStyle = r() < 0.6 ? '#ffc878' : '#8ab0ff'; c.fillRect(r() * w, h * (0.78 + r() * 0.2), 3, 3); }
    for (let i = 0; i < 70; i++) { const x = r() * w, y = r() * h, L = 10 + r() * 50; c.strokeStyle = `rgba(160,190,240,${0.12 + r() * 0.2})`; c.lineWidth = 1 + r() * 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 2, y + L); c.stroke(); } });
  BEDROOM.view = plane(0.9, 1.0, new THREE.MeshBasicMaterial({ map: viewT, fog: false }), at(-1.62, 0.6, 1.45), V3(1, 0, 0));
  const frm = toon('#e8e4dc', '#6a6660', { rimAmt: 0.3 }), WC = at(-1.58, 0.6, 1.45);
  for (const [a, b] of [[V3(0, -0.47, 0.52), V3(0, 0.47, 0.52)], [V3(0, -0.47, -0.52), V3(0, 0.47, -0.52)], [V3(0, -0.47, 0), V3(0, 0.47, 0)], [V3(0, 0, -0.52), V3(0, 0, 0.52)], [V3(0, -0.47, -0.52), V3(0, -0.47, 0.52)], [V3(0, 0.47, -0.52), V3(0, 0.47, 0.52)]]) segPlace(M(geo(...capsuleGeo(a.distanceTo(b), 0.02, 0.02, 8, 2)), frm, 0.003), WC.clone().add(a), WC.clone().add(b));
  box(0.12, 1.1, 0.04, frm, [O.x - 1.54, O.y + 0.6, 0.91], 0.004);   // sill
  // light: cold rain light through the window (moving rain-shadow sheet), a cool fill, a radio's red standby dot
  const win = new THREE.SpotLight(hex('#7a98e0'), 70, 9, 0.6, 0.5, 1.2); win.position.copy(at(-2.8, 0.5, 2.4)); win.target.position.copy(BED).add(V3(0.1, 0, 0.3)); win.castShadow = true; win.shadow.mapSize.set(1024, 1024); scene.add(win, win.target); BEDROOM.win = win;
  const fill = new THREE.PointLight(hex('#4a5a8a'), 7, 5, 1.4); fill.position.copy(at(0.8, -1.0, 2.2)); scene.add(fill); BEDROOM.fill = fill;
  { const rad = box(0.16, 0.08, 0.1, toon('#3a2a20', '#0e0806', { rim: '#ffd0a0' }), [O.x + 1.35, O.y + 0.82, 0.81], 0.004); rad.rotation.z = -0.2;   // a small radio on the desk with a red standby dot
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.006, 8, 6), flatM('#ff2020', 2.5)); dot.position.set(O.x + 1.31, O.y + 0.775, 0.83); scene.add(dot); }
  const rsT = texCanvas(512, 512, (c, w, h) => { c.clearRect(0, 0, w, h); for (let i = 0; i < 90; i++) { const x = r() * w, y = r() * h, L = 20 + r() * 120; c.strokeStyle = `rgba(0,0,0,${0.15 + r() * 0.25})`; c.lineWidth = 2 + r() * 5; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 3, y + L * 0.3, x - 4, y + L * 0.6, x + 2, y + L); c.stroke(); c.fillStyle = `rgba(0,0,0,${0.2 + r() * 0.2})`; c.beginPath(); c.arc(x + 2, y + L, 4 + r() * 4, 0, 7); c.fill(); } });
  rsT.wrapS = rsT.wrapT = THREE.RepeatWrapping; BEDROOM.rsT = rsT;
  const rs = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.4), new THREE.MeshBasicMaterial({ map: rsT, transparent: true, depthWrite: false, blending: THREE.MultiplyBlending, premultipliedAlpha: true, color: hex('#ffffff') }));
  rs.position.copy(BED).add(V3(0, -0.1, 0.62)); scene.add(rs); BEDROOM.rs = rs;
  BEDROOM.bg = hex('#05070c'); BEDROOM.fog = new THREE.FogExp2(hex('#141a28'), 0.04);
  bedroomAdopt(n0);
}
// hands of the alarm clock (angles in radians from 12, clockwise as seen from the front)
function bedroomClock(hour, minute, alarm) {
  BEDROOM.hand.forEach(([m, L], i) => { const a = [minute, hour, alarm][i]; const c = BEDROOM.dial.position.clone().add(V3(0, -0.003 - i * 0.001, 0)); m.position.copy(c).add(V3(Math.sin(a) * L / 2, 0, Math.cos(a) * L / 2)); m.rotation.set(0, a, 0); });
}
let BEDROOM_SAVED = null;
function bedroomShow(v) {
  if (v === BEDROOM_ROOT.visible) return;
  BEDROOM_ROOT.visible = v;
  if (v) { BEDROOM_SAVED = [scene.background, scene.fog]; scene.background = BEDROOM.bg; scene.fog = BEDROOM.fog; }
  else if (BEDROOM_SAVED) { [scene.background, scene.fog] = BEDROOM_SAVED; BEDROOM_SAVED = null; }
}
function bedroomLive(t) {
  BEDROOM.rsT.offset.set(0, -t * 0.05);
  BEDROOM.win.position.x = BEDROOM.o.x - 2.8 + 0.02 * Math.sin(t * 0.7);
}
function bedroomGrade(seed) {   // night: soft bloom on the window and the door line, cool blue, vignette, grain
  bg2.filter = 'brightness(0.7) contrast(2.4) blur(8px)'; bg2.clearRect(0, 0, W / 4, H / 4); bg2.drawImage(cv, 0, 0, W / 4, H / 4); bg2.filter = 'none';
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.6; g.drawImage(bloomC, 0, 0, W, H); g.restore();
  g.save(); g.globalCompositeOperation = 'soft-light'; let gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(90,120,200,.35)'); gr.addColorStop(1, 'rgba(40,50,90,.35)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  g.save(); gr = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.95); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(4,6,14,.7)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  const r = rng(seed); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.1; g.drawImage(grainC, -r() * 300, -r() * 300, W + 600, W + 600); g.restore();
}
