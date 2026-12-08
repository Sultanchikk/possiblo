// c8 set: a newsroom at sunrise (invented channel "WNN"), screens as canvas textures: breaking banner, world map with a country counter,
// a stock chart for the invented ticker HLX. Cool fluorescent ceiling + warm monitor glow; window wall with the dawn city skyline.
import * as K from '/core/kit.js'; import { screen, screenMat } from '/scenes/lib/human.js'; const { THREE } = K;
export const HEAD = 'HELIX HUNTED A HIDDEN TRIBE';
// rough continent blobs on a 0..1 map, plus 11 country dots in the order they light up
const LAND = [[0.12, 0.3, 0.12, 0.12], [0.22, 0.62, 0.06, 0.14], [0.47, 0.3, 0.06, 0.07], [0.5, 0.55, 0.07, 0.14], [0.68, 0.33, 0.16, 0.12], [0.8, 0.7, 0.06, 0.05]];
const DOTS = [[0.8, 0.45], [0.75, 0.38], [0.18, 0.33], [0.47, 0.28], [0.5, 0.32], [0.84, 0.72], [0.62, 0.42], [0.2, 0.6], [0.53, 0.6], [0.12, 0.25], [0.71, 0.5]];
export function drawMap(g, w, h, n, t) {
  g.fillStyle = '#0b1830'; g.fillRect(0, 0, w, h); g.fillStyle = '#1d3a66'; for (const [x, y, a, b] of LAND) { g.beginPath(); g.ellipse(x * w, y * h, a * w, b * h, 0, 0, 7); g.fill(); }
  DOTS.forEach(([x, y], i) => { const on = n > i ? Math.min(1, n - i) : 0; if (!on) return; g.fillStyle = `rgba(255,80,60,${0.3 * on})`; g.beginPath(); g.arc(x * w, y * h, 26 + 8 * Math.sin(t * 6 + i), 0, 7); g.fill();
    g.fillStyle = `rgba(255,120,90,${on})`; g.beginPath(); g.arc(x * w, y * h, 10, 0, 7); g.fill(); });
  g.fillStyle = '#ffffff'; g.font = 'bold 54px sans-serif'; g.fillText('COUNTRIES REPORTING', 40, h - 50); g.fillStyle = '#ff5a46'; g.font = 'bold 120px sans-serif'; g.fillText(String(Math.min(11, Math.floor(n))), w - 190, h - 40);
}
export function drawBreaking(g, w, h, t) {
  g.fillStyle = '#10141c'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a3446'; g.fillRect(0, 0, w, h * 0.72);
  g.fillStyle = '#d42a2a'; g.fillRect(0, h * 0.72, w * 0.28, h * 0.16); g.fillStyle = '#fff'; g.font = `bold ${h * 0.09}px sans-serif`; g.fillText('BREAKING', 18, h * 0.83);
  g.fillStyle = '#f2f2f2'; g.fillRect(w * 0.28, h * 0.72, w * 0.72, h * 0.16); g.fillStyle = '#111'; g.font = `bold ${h * 0.085}px sans-serif`; g.fillText(HEAD, w * 0.3, h * 0.83);
  g.fillStyle = '#1b2a44'; g.fillRect(0, h * 0.88, w, h * 0.12); g.fillStyle = '#dbe6ff'; g.font = `${h * 0.06}px sans-serif`; const s = 'LEAKED FILES: PROJECT 300 · BLOOD SAMPLES · ORDER #0417 · ';
  g.fillText(s + s + s, -((t * 160) % (g.measureText(s).width)), h * 0.96);
  g.fillStyle = '#ffffff'; g.font = `bold ${h * 0.07}px sans-serif`; g.fillText('WNN', w - 120, 60);
}
export function drawStock(g, w, h, t, drop) {
  g.fillStyle = '#05080e'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(120,140,170,0.25)'; g.lineWidth = 1; for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(0, i * h / 6); g.lineTo(w, i * h / 6); g.stroke(); }
  const k = w / 1024; g.fillStyle = '#e8eef8'; g.font = `bold ${56 * k}px monospace`; g.fillText('HLX', 30 * k, 70 * k); const price = 148.2 * (1 - 0.98 * drop); g.fillStyle = drop > 0.05 ? '#ff4a3a' : '#4aff8a';
  g.fillText('$' + price.toFixed(2), 170 * k, 70 * k); g.font = `bold ${40 * k}px monospace`; g.fillText((drop > 0.05 ? '▼ ' : '▲ ') + (98 * drop).toFixed(1) + '%', w - 280 * k, 70 * k);
  g.lineWidth = 6; g.strokeStyle = drop > 0.05 ? '#ff4a3a' : '#4aff8a'; g.beginPath(); const N = 120, cut = 0.55;
  for (let i = 0; i <= N; i++) { const x = i / N; let y = 0.32 + Math.sin(i * 0.5) * 0.02 + Math.sin(i * 0.13) * 0.03; if (x > cut) y += Math.min(1, (x - cut) / 0.12) * 0.6 * drop + (x - cut) * 0.1 * drop;
    if (x > cut + (1 - cut) * Math.min(1, drop * 1.2)) break; const X = 30 * k + x * (w - 60 * k), Y = 110 * k + y * (h - 140 * k); i ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke();
}
export function newsroom(E) {
  const { scene, G, SKY, INK, RAIN, GLOW } = E; RAIN.on = false;
  Object.assign(SKY, { under: false, top: K.hex('#6a7aa8'), hor: K.hex('#f6c39a'), cloud: K.hex('#e0a896'), cloudShd: K.hex('#8a7a9a'), cover: 0.2, glowA: 0.6, glowW: 120, glowPos: new THREE.Vector3(200, 20, 900), glowCol: K.hex('#ffd9a8') });
  G.uSunL.value.set(0.2, 0.75, 0.6).normalize(); G.uSunI.value = 0.9; G.uAmb.value = 0.05;                         // cool fluorescent from above
  G.uFogCol.value = K.hex('#2a3040'); G.uFogStart.value = 3; G.uFogEnd.value = 14; G.uFogMax.value = 0.5; G.uFogH.value = 1e9; G.uNPL.value = 2;
  G.uPL.value[0].set(0, 1.3, -0.6); G.uPLc.value[0].set(K.hex('#ffd09a')); G.uPLr.value[0] = 2.2; G.uPL.value[1].set(-2.5, 1.6, -2.5); G.uPLc.value[1].set(K.hex('#9ab8ff')); G.uPLr.value[1] = 3;
  Object.assign(INK, { col: K.hex('#1a1622'), far: K.hex('#3a3448'), near: 4, farD: 30, width: 1.7 }); Object.assign(GLOW, { thresh: 0.65, amount: 0.5, radius: 1.0, tint: K.hex('#ffe2c0') });
  const floor = K.toon('#4a4f62', '#23263a'), wall = K.toon('#8a8fa6', '#4a4e66', { mid: '#6c7088' }), desk = K.toon('#c9c4bc', '#7a7484', { mid: '#a6a09c' }), dark = K.toon('#2a2d36', '#121318'), lamp = K.flat('#eef4ff');
  K.box([0, -0.02, 0], [14, 0.04, 12], floor); K.box([0, 1.6, -4.5], [14, 3.2, 0.2], wall); K.box([-6, 1.6, 0], [0.2, 3.2, 12], wall); K.box([0, 3.2, 0], [14, 0.1, 12], dark);
  for (let x = -5; x <= 5; x += 2.5) for (let z = -3; z <= 3; z += 2) K.box([x, 3.12, z], [1.6, 0.04, 0.25], lamp);
  for (const [x, z] of [[0, -0.3], [-2.6, -0.3], [2.6, -0.3], [-1.3, 2.2], [1.3, 2.2]]) { K.box([x, 0.74, z], [1.8, 0.05, 0.9], desk); K.box([x - 0.8, 0.37, z], [0.06, 0.72, 0.8], dark); K.box([x + 0.8, 0.37, z], [0.06, 0.72, 0.8], dark);
    for (const s of [-0.4, 0.4]) { K.box([x + s, 1.0, z - 0.3], [0.55, 0.36, 0.03], dark); K.box([x + s, 0.8, z - 0.3], [0.05, 0.1, 0.05], dark); } }
  // papers, mugs
  const paper = K.toon('#f2efe6', '#a9a49a'); const R = K.rnd(14); for (let i = 0; i < 14; i++) K.box([-3 + R() * 6, 0.77, -0.5 + R() * 3], [0.21, 0.004, 0.29], paper, [0, R() * 3, 0]);
  K.flush(scene);
  const add = (geo, mat, p, r) => { const m = K.tagMesh(new THREE.Mesh(geo, mat)); m.position.set(...p); if (r) m.rotation.set(...r); scene.add(m); return m; };
  const brk = screen(1280, 720, drawBreaking), map = screen(1024, 576, drawMap), stk = screen(1024, 640, drawStock);
  add(new THREE.PlaneGeometry(2.4, 1.35), screenMat(brk.tex, 1), [-1.6, 1.9, -4.38]); add(new THREE.PlaneGeometry(2.4, 1.35), screenMat(map.tex, 1), [1.4, 1.9, -4.38]);
  const desks = []; for (const [x, z] of [[0, -0.3], [-2.6, -0.3], [2.6, -0.3]]) for (const s of [-0.4, 0.4]) { const o = screen(512, 320, (g, w, h, t) => drawStock(g, w, h, t, 0.2)); o.update(0); desks.push(o); add(new THREE.PlaneGeometry(0.5, 0.31), screenMat(o.tex, 0.9), [x + s, 1.0, z - 0.28]); }
  return { brk, map, stk, update(t, n) { brk.update(t); map.update(n, t); } };
}
