// Helix platform control room: console wall with screens (sonar), storm window above, operator seated at the desk, commander at the window,
// depth readout wall behind the operator. Screens are canvas textures redrawn per frame.
import * as K from '/core/kit.js'; import { person, screen, screenMat } from '/scenes/lib/human.js'; const { THREE } = K;

const GREEN = '#5dffb0', DIM = 'rgba(93,255,176,0.35)';
/** sonar: side profile of the trench, sweep, red contact. st = {t, dot (0..1 visibility), dotY (0 bottom .. 1 surface), depth (m)} */
export function drawSonar(g, w, h, st) {
  g.fillStyle = '#03120d'; g.fillRect(0, 0, w, h);
  const cx = w / 2, top = h * 0.12, bot = h * 0.9;
  g.strokeStyle = 'rgba(93,255,176,0.12)'; g.lineWidth = 1; for (let i = 0; i <= 10; i++) { const y = top + (bot - top) * i / 10; g.beginPath(); g.moveTo(w * 0.08, y); g.lineTo(w * 0.92, y); g.stroke(); }
  for (let i = 0; i <= 12; i++) { const x = w * 0.08 + w * 0.84 * i / 12; g.beginPath(); g.moveTo(x, top); g.lineTo(x, bot); g.stroke(); }
  // trench profile (V)
  g.strokeStyle = GREEN; g.lineWidth = 3; g.beginPath();
  const prof = [[0.08, 0.3], [0.25, 0.34], [0.36, 0.45], [0.43, 0.7], [0.47, 0.93], [0.5, 0.97], [0.53, 0.93], [0.58, 0.68], [0.66, 0.44], [0.76, 0.33], [0.92, 0.3]];
  prof.forEach(([x, y], i) => { const X = x * w, Y = top + (bot - top) * y; i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.stroke();
  g.fillStyle = 'rgba(93,255,176,0.08)'; g.lineTo(w * 0.92, bot); g.lineTo(w * 0.08, bot); g.fill();
  // sector bracket around the trench bottom
  g.strokeStyle = DIM; g.setLineDash([8, 6]); g.strokeRect(w * 0.4, top + (bot - top) * 0.62, w * 0.2, (bot - top) * 0.36); g.setLineDash([]);
  // sweep line (left -> right) with afterglow
  const sx = w * 0.08 + w * 0.84 * ((st.t * 0.9) % 1); const gr = g.createLinearGradient(sx - 120, 0, sx, 0); gr.addColorStop(0, 'rgba(93,255,176,0)'); gr.addColorStop(1, 'rgba(93,255,176,0.22)');
  g.fillStyle = gr; g.fillRect(sx - 120, top, 120, bot - top); g.strokeStyle = GREEN; g.lineWidth = 2; g.beginPath(); g.moveTo(sx, top); g.lineTo(sx, bot); g.stroke();
  // contact
  if (st.dot > 0) { const dy = top + (bot - top) * (0.95 - 0.9 * (st.dotY || 0)), dx = cx; const pulse = 1 + 0.35 * Math.sin(st.t * 18);
    g.fillStyle = `rgba(255,40,50,${0.25 * st.dot})`; g.beginPath(); g.arc(dx, dy, 26 * pulse, 0, 7); g.fill();
    g.fillStyle = `rgba(255,60,60,${st.dot})`; g.beginPath(); g.arc(dx, dy, 11, 0, 7); g.fill();
    g.strokeStyle = `rgba(255,70,70,${st.dot})`; g.lineWidth = 2; g.beginPath(); g.moveTo(dx + 16, dy - 6); g.lineTo(dx + 70, dy - 50); g.lineTo(dx + 210, dy - 50); g.stroke();
    g.fillStyle = `rgba(255,90,90,${st.dot})`; g.font = 'bold 30px monospace'; g.fillText('CONTACT', dx + 76, dy - 60); }
  // header + depth readout
  g.fillStyle = GREEN; g.font = 'bold 30px monospace'; g.fillText('SONAR  //  SECTOR 7  CHALLENGER DEEP', w * 0.08, top - 22);
  const dep = st.depth ?? 10934; const s = '-' + Math.round(dep).toLocaleString('en-US') + ' M';
  g.fillStyle = st.dot > 0 ? '#ff4a4a' : GREEN; g.font = 'bold 56px monospace'; g.fillText('DEPTH ' + s, w * 0.08, bot + 64);
  g.fillStyle = 'rgba(0,0,0,0.18)'; for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 2);                       // scanlines
}
/** storm seen through the window. flash 0..1 */
function drawWindow(g, w, h, t, flash, bolt) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, flash > 0 ? '#8fa0d8' : '#141a2b'); gr.addColorStop(1, flash > 0 ? '#4b5a8a' : '#2a3350');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = flash > 0 ? 'rgba(40,46,80,0.8)' : 'rgba(10,13,24,0.8)'; for (let i = 0; i < 7; i++) { g.beginPath(); g.ellipse(w * (i / 6) + Math.sin(t * 0.2 + i) * 20, h * 0.25 + (i % 3) * 18, 140, 40, 0, 0, 7); g.fill(); }
  if (flash > 0.3 && bolt) { g.strokeStyle = 'rgba(240,245,255,0.95)'; g.lineWidth = 4; g.beginPath(); let x = w * 0.62, y = 0; g.moveTo(x, y); const R = K.rnd(bolt);
    while (y < h * 0.85) { x += (R() - 0.5) * 50; y += 20 + R() * 25; g.lineTo(x, y); } g.stroke(); }
  g.fillStyle = '#0a0d18'; g.fillRect(0, h * 0.78, w, h * 0.22);                                                    // sea line
  g.strokeStyle = `rgba(170,190,230,${0.25 + flash * 0.4})`; g.lineWidth = 1.5; const R2 = K.rnd(Math.floor(t * 30) + 3);
  for (let i = 0; i < 90; i++) { const x = R2() * w, y = R2() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 10, y + 26); g.stroke(); }
}
/** depth wall display behind the operator. dep = metres (negative numbers race) */
function drawDepth(g, w, h, dep, alarm) {
  g.fillStyle = '#060a10'; g.fillRect(0, 0, w, h);
  g.fillStyle = alarm ? '#ff5050' : '#ffb45a'; g.font = 'bold 120px monospace'; g.fillText('-' + Math.max(0, Math.round(dep)).toLocaleString('en-US').padStart(6, ' '), 40, 170);
  g.font = 'bold 40px monospace'; g.fillText('M   CONTACT DEPTH', 50, 240);
  g.fillStyle = alarm ? 'rgba(255,80,80,0.5)' : 'rgba(255,180,90,0.4)'; g.font = '28px monospace';
  for (let i = 0; i < 5; i++) g.fillText(`RATE  ${(310 + i * 7 + (dep % 13)).toFixed(0)} M/S   BRG 0${12 + i}°`, 50, 300 + i * 36);
}

export function controlRoom(E) {
  const { scene, G, SKY, INK, RAIN, GLOW } = E; RAIN.on = false;
  Object.assign(SKY, { under: true, top: K.hex('#0b0f18'), deep: K.hex('#05070c'), hor: K.hex('#0b0f18'), glowA: 0, cover: 0 });
  G.uSunL.value.set(-0.35, 0.45, -0.8).normalize(); G.uSunI.value = 0.75; G.uAmb.value = 0.0;           // key = screen glow from the front
  G.uFogCol.value = K.hex('#070a12'); G.uFogStart.value = 4; G.uFogEnd.value = 14; G.uFogMax.value = 0.7; G.uFogH.value = 1e9;
  Object.assign(INK, { col: K.hex('#1a0f1e'), far: K.hex('#1a0f1e'), near: 3, farD: 20, width: 2.0 });
  Object.assign(GLOW, { thresh: 0.6, amount: 0.6, radius: 1.0, tint: K.hex('#bfffe0') });
  const wall = K.toon('#2d3442', '#141922', { mid: '#212733' }), desk = K.toon('#3a414f', '#181c24'), metal = K.toon('#4a5160', '#20242d'), dark = K.toon('#16181e', '#08090c');
  K.box([0, 1.5, -1.25], [7, 3, 0.1], wall); K.box([0, 1.5, 2.2], [7, 3, 0.1], wall); K.box([-3.2, 1.5, 0.5], [0.1, 3, 3.6], wall); K.box([3.2, 1.5, 0.5], [0.1, 3, 3.6], wall);
  K.box([0, 0, 0.5], [7, 0.05, 3.6], dark); K.box([0, 3, 0.5], [7, 0.05, 3.6], dark);
  K.box([0, 0.78, -0.85], [3.2, 0.06, 0.7], desk); K.box([0, 0.4, -1.05], [3.2, 0.75, 0.3], metal);
  for (let i = 0; i < 6; i++) K.box([-1.4 + i * 0.56, 0.84, -0.7], [0.4, 0.02, 0.14], dark);                           // keyboards
  for (const x of [-2.4, -1.2, 0, 1.2, 2.4]) K.box([x, 2.08, -1.16], [0.06, 1.15, 0.06], metal); K.box([0, 1.48, -1.15], [6, 0.06, 0.08], metal);                              // window mullions
  K.flush(scene);
  const add = (geo, mat, p, r) => { const m = K.tagMesh(new THREE.Mesh(geo, mat)); m.position.set(...p); if (r) m.rotation.set(...r); scene.add(m); return m; };
  // screens
  const sonar = screen(1024, 640, drawSonar); add(new THREE.PlaneGeometry(0.9, 0.56), screenMat(sonar.tex, 1.05), [0, 1.18, -1.18], [-0.12, 0, 0]);
  for (const [x, s] of [[-1.05, 1], [1.05, 2]]) { const o = screen(512, 320, (g, w, h, t) => { g.fillStyle = '#04100d'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(93,255,176,0.6)'; g.lineWidth = 2;
      g.beginPath(); for (let i = 0; i < 60; i++) { const y = h * 0.5 + Math.sin(i * 0.4 + t * 3 * s) * 40 + Math.sin(i * 1.3 + s) * 20; i ? g.lineTo(i * w / 59, y) : g.moveTo(0, y); } g.stroke();
      g.fillStyle = 'rgba(93,255,176,0.7)'; g.font = '22px monospace'; g.fillText(s == 1 ? 'HULL  NOMINAL' : 'SEA STATE  7', 16, 30); });
    o.update(0); add(new THREE.PlaneGeometry(0.75, 0.47), screenMat(o.tex, 0.8), [x, 1.15, -1.18], [-0.12, 0, 0]); }
  const win = screen(1024, 300, drawWindow); add(new THREE.PlaneGeometry(6.0, 1.15), screenMat(win.tex, 1), [0, 2.08, -1.185]);
  const depth = screen(1024, 512, drawDepth); add(new THREE.PlaneGeometry(1.4, 0.7), screenMat(depth.tex, 1), [0.25, 1.55, 2.14], [0, Math.PI, 0]);
  // operator in the chair (faces -z), commander at the window (faces -z, can turn)
  const chair = K.toon('#23262e', '#0f1014'); add(new THREE.BoxGeometry(0.5, 0.6, 0.08), chair, [0, 0.95, 0.32]); add(new THREE.BoxGeometry(0.5, 0.08, 0.5), chair, [0, 0.5, 0.05]);
  const op = person(scene, 'operator', { mug: true }); op.root.position.set(0, 1.3, 0.05); op.root.rotation.y = Math.PI;
  const cmd = person(scene, 'commander'); cmd.root.position.set(1.55, 1.55, -0.75); cmd.root.rotation.y = Math.PI;
  return { sonar, win, depth, op, cmd };
}
