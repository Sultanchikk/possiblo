// c8 set: the bridge of the Helix flagship at dawn. Steel door (back wall, z = -3.5) that falls in like a page, console wall under the
// windows (front, z = +3.5), a central chart console with the father's laptop, the CEO's coffee cup. Cold dawn light from the windows,
// warm amber from the screens, red emergency light in the corridor behind the door.
// Coordinates: metres, floor y = 0, door centre x = 0. Kirito enters along +z.
import * as K from '/core/kit.js'; import { screen, screenMat } from '/scenes/lib/human.js'; const { THREE } = K;

export const BR = { doorZ: -3.5, winZ: 3.5, halfW: 5.2, H: 3.2, doorW: 1.1, doorH: 2.15, chart: [0.2, 0.95, 0.9] };   // chart = top centre of the central console

/** the laptop screen. st = {pct, mode: 'paused'|'run'|'done', t, cursor} */
export function drawUpload(g, w, h, st) {
  const pct = st.pct ?? 34, mode = st.mode || 'paused', t = st.t || 0;
  g.fillStyle = '#0d1420'; g.fillRect(0, 0, w, h);
  // window chrome
  g.fillStyle = '#1b2638'; g.fillRect(0, 0, w, 54); g.fillStyle = '#7f8ea6'; g.font = 'bold 26px monospace'; g.fillText('secure_upload — /field/trench_samples', 24, 36);
  for (let i = 0; i < 3; i++) { g.fillStyle = ['#c8584c', '#c9a04a', '#5aa36a'][i]; g.beginPath(); g.arc(w - 40 - i * 36, 27, 10, 0, 7); g.fill(); }
  // file list
  g.font = '24px monospace'; const files = ['blood_panel_T-03.csv', 'telomere_assay_17.pdf', 'tribe_census_map.png', 'helix_order_0417.eml', 'project300_budget.xls'];
  files.forEach((f, i) => { const done = mode === 'done' || i < 2 || (mode === 'run' && pct > 40 + i * 15); g.fillStyle = done ? '#7fd0a0' : '#6b7790'; g.fillText((done ? '✓ ' : '· ') + f, 40, 110 + i * 38); });
  // big status
  const big = mode === 'paused' ? 'UPLOAD PAUSED' : mode === 'done' ? 'UPLOAD COMPLETE' : 'UPLOADING…';
  g.fillStyle = mode === 'paused' ? '#ff7a5c' : mode === 'done' ? '#8ff0b0' : '#e8eef8'; g.font = 'bold 64px monospace'; g.fillText(big, 40, h * 0.62);
  // bar
  const bx = 40, by = h * 0.68, bw = w - 80, bh = 56;
  g.strokeStyle = '#c8d4e8'; g.lineWidth = 4; g.strokeRect(bx, by, bw, bh);
  g.fillStyle = mode === 'done' ? '#6fe09a' : mode === 'paused' ? '#d9694f' : '#58a6ff'; g.fillRect(bx + 6, by + 6, (bw - 12) * Math.min(1, pct / 100), bh - 12);
  g.fillStyle = '#ffffff'; g.font = 'bold 110px monospace'; const s = Math.floor(pct) + '%'; g.fillText(s, w - 40 - g.measureText(s).width, h * 0.93);
  if (mode === 'paused') { g.fillStyle = '#93a0b8'; g.font = '26px monospace'; g.fillText('connection lost · 10y 0m 14d ago', 40, h * 0.86);
    g.fillStyle = '#2a3a58'; g.fillRect(40, h * 0.88, 230, 64); g.fillStyle = '#e8eef8'; g.font = 'bold 34px monospace'; g.fillText('▶ RESUME', 58, h * 0.88 + 44); }
  if (mode === 'paused' && Math.floor(t * 2) % 2 === 0) { g.fillStyle = '#e8eef8'; g.fillRect(292, h * 0.88 + 12, 14, 40); }          // cursor blink
  // dead pixels + a crack in the corner (ten years in an evidence locker)
  g.fillStyle = '#ffffff'; for (const [x, y] of [[311, 207], [702, 388], [140, 512]]) g.fillRect(x, y, 4, 4);
  g.strokeStyle = 'rgba(220,230,255,0.55)'; g.lineWidth = 2; g.beginPath(); g.moveTo(w, h * 0.72); g.lineTo(w - 70, h * 0.8); g.lineTo(w - 95, h * 0.9); g.moveTo(w - 70, h * 0.8); g.lineTo(w - 20, h); g.stroke();
  if (st.refl) { const a = st.refl, cx = w * 0.56, cy = h * 0.42;                          // Kirito's head reflected in the glass (dark ball, two pale eyes)
    g.fillStyle = `rgba(4,2,8,${0.55 * a})`; g.beginPath(); g.arc(cx, cy, h * 0.36, 0, 7); g.fill(); g.fillRect(cx - h * 0.5, cy + h * 0.3, h, h);
    g.fillStyle = `rgba(246,241,248,${0.35 * a})`; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * h * 0.11, cy - h * 0.02, h * 0.075, h * 0.05, 0, 0, Math.PI); g.fill();   // level-brow almond: flat top
      g.fillStyle = `rgba(4,2,8,${0.5 * a})`; g.beginPath(); g.arc(cx + s * h * 0.11 - s * h * 0.012, cy + h * 0.005, h * 0.02, 0, 7); g.fill(); g.fillStyle = `rgba(246,241,248,${0.35 * a})`; } }
  g.fillStyle = 'rgba(0,0,0,0.12)'; for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1);
}
/** lid outside: brushed grey, scratches, the evidence sticker (invented Helix mark) */
function drawLid(g, w, h) {
  g.fillStyle = '#7d828c'; g.fillRect(0, 0, w, h); const R = K.rnd(41);
  for (let i = 0; i < 260; i++) { g.strokeStyle = `rgba(${R() < 0.5 ? '230,235,245' : '40,42,50'},${0.08 + R() * 0.25})`; g.lineWidth = 1 + R() * 2; const x = R() * w, y = R() * h, a = R() * 6.28, L = 10 + R() * 90;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); g.stroke(); }
  // sticker
  const sx = w * 0.5, sy = h * 0.32, sw = w * 0.42, sh = h * 0.36; g.save(); g.translate(sx, sy); g.rotate(-0.06);
  g.fillStyle = '#f1e9d2'; g.fillRect(0, 0, sw, sh); g.fillStyle = '#c9372c'; g.fillRect(0, 0, sw, sh * 0.26);
  g.fillStyle = '#ffffff'; g.font = `bold ${sh * 0.17}px sans-serif`; g.fillText('EVIDENCE', sw * 0.06, sh * 0.2);
  g.strokeStyle = '#1f2430'; g.lineWidth = 4; g.beginPath(); g.ellipse(sw * 0.16, sh * 0.6, sw * 0.08, sh * 0.2, 0.6, 0, 7); g.stroke(); g.beginPath(); g.ellipse(sw * 0.16, sh * 0.6, sw * 0.08, sh * 0.2, -0.6, 0, 7); g.stroke();   // helix mark (invented)
  g.fillStyle = '#1f2430'; g.font = `bold ${sh * 0.14}px monospace`; g.fillText('HELIX', sw * 0.3, sh * 0.52); g.font = `${sh * 0.1}px monospace`; g.fillText('ITEM #0417', sw * 0.3, sh * 0.7); g.fillText('DO NOT OPEN', sw * 0.3, sh * 0.86);
  g.strokeStyle = 'rgba(80,60,40,0.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(sw * 0.7, 0); g.lineTo(sw * 0.95, sh * 0.5); g.stroke();   // scratch through the sticker
  g.restore();
}
function drawChart(g, w, h, t, k) {
  g.fillStyle = '#081420'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(120,190,255,0.18)'; g.lineWidth = 1;
  for (let i = 0; i < 14; i++) { g.beginPath(); g.moveTo(i * w / 13, 0); g.lineTo(i * w / 13, h); g.stroke(); g.beginPath(); g.moveTo(0, i * h / 13); g.lineTo(w, i * h / 13); g.stroke(); }
  g.strokeStyle = '#ffb45a'; g.lineWidth = 3; g.beginPath(); for (let i = 0; i < 40; i++) { const x = w * i / 39, y = h * 0.5 + Math.sin(i * 0.3 + k) * h * 0.2; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  g.fillStyle = '#ffb45a'; g.font = 'bold 22px monospace'; g.fillText(['NAV  13°11′N 145°45′E', 'ENGINE  STOP', 'HDG 012  SPD 0.0', 'SAT LINK  ●'][k % 4], 14, 30);
  const sx = w * ((t * 0.15 + k * 0.3) % 1); g.fillStyle = 'rgba(255,180,90,0.15)'; g.fillRect(sx - 30, 0, 30, h);
}

export function bridge(E, opts = {}) {
  const { scene, G, SKY, INK, RAIN, GLOW } = E; RAIN.on = false;
  // dawn outside the windows (sky pass shows through the glass gaps)
  Object.assign(SKY, { under: false, top: K.hex('#4a5a8c'), hor: K.hex('#f2b48a'), cloud: K.hex('#d99a8a'), cloudShd: K.hex('#7a6a8a'), cover: 0.3, glowPos: new THREE.Vector3(-300, 25, 900), glowCol: K.hex('#ffd39a'), glowA: 0.8, glowW: 140 });
  G.uSunL.value.set(-0.25, 0.42, 0.87).normalize(); G.uSunI.value = 0.85; G.uAmb.value = 0.0;          // key: cold dawn through the windows (+z)
  G.uFogCol.value = K.hex('#1a2030'); G.uFogStart.value = 6; G.uFogEnd.value = 22; G.uFogMax.value = 0.35; G.uFogH.value = 1e9;
  Object.assign(INK, { col: K.hex('#1a1220'), far: K.hex('#2a2030'), near: 4, farD: 30, width: 1.8 });
  Object.assign(GLOW, { thresh: 0.62, amount: 0.55, radius: 1.0, tint: K.hex('#ffd6a0') });
  const P = G.uPL.value, C = G.uPLc.value, Rr = G.uPLr.value;
  P[0].set(0, 2.0, BR.doorZ - 1.2); C[0].set(K.hex('#ff3a2a')); Rr[0] = 5.5;                           // corridor emergency red
  P[1].set(-1.5, 1.4, 2.8); C[1].set(K.hex('#ffb060')); Rr[1] = 3.2;                                    // console amber
  P[2].set(1.8, 1.4, 2.8); C[2].set(K.hex('#ffb060')); Rr[2] = 3.2;
  P[3].set(BR.chart[0], 1.5, BR.chart[2] + 0.2); C[3].set(K.hex('#9fc4ff')); Rr[3] = 1.6;                // laptop glow (raised when it wakes)
  G.uNPL.value = 4;
  const { doorZ, winZ, halfW, H, doorW, doorH } = BR;
  const wall = K.toon('#46506c', '#1e2336', { mid: '#323a52', edge: 0.6 }), wall2 = K.toon('#3e4762', '#1a1f30', { mid: '#2c3348' });
  const panel = K.toon('#525d7c', '#232840', { mid: '#3a4360', edge: 0.6 }), haz = K.toon('#e0b23a', '#7a5a1a'), hazK = K.toon('#1a1a20', '#0a0a0e');
  const deckA = K.toon('#47506a', '#1d2232', { mid: '#323a50' }), deckB = K.toon('#434c66', '#1b2030', { mid: '#2f3750' });
  const steel = K.toon('#6c7590', '#2a3046', { mid: '#4a5270' }), dark = K.toon('#1c2030', '#0b0d14'), trim = K.toon('#c9a24a', '#6e5426');
  const red = K.flat('#ff4632'), cor = K.toon('#3a2430', '#1a0d14', { mid: '#2a1820' });
  // deck plates (two materials alternate -> ink seams between plates)
  for (let x = -halfW; x < halfW; x += 1.2) for (let z = doorZ; z < winZ; z += 1.2) K.box([x + 0.6, -0.02, z + 0.6], [1.19, 0.04, 1.19], ((Math.round(x / 1.2) + Math.round(z / 1.2)) & 1) ? deckA : deckB);
  K.box([0, -0.07, (doorZ + winZ) / 2], [2 * halfW + 0.4, 0.06, winZ - doorZ + 0.4], dark);   // solid sub-floor: the plate seams let the sky pass through (thin orange lines)
  // back wall with the door opening
  K.box([-(halfW + doorW / 2) / 2, H / 2, doorZ - 0.1], [halfW - doorW / 2, H, 0.2], wall); K.box([(halfW + doorW / 2) / 2, H / 2, doorZ - 0.1], [halfW - doorW / 2, H, 0.2], wall);
  K.box([0, (H + doorH) / 2, doorZ - 0.1], [doorW, H - doorH, 0.2], wall);
  for (const s of [-1, 1]) K.box([s * (doorW / 2 + 0.06), doorH / 2, doorZ + 0.02], [0.12, doorH + 0.1, 0.08], steel); K.box([0, doorH + 0.06, doorZ + 0.02], [doorW + 0.24, 0.12, 0.08], steel);   // frame
  K.box([0, 0.03, doorZ - 0.05], [doorW, 0.06, 0.3], steel);
  // back wall detail: raised panels, hazard stripes round the door, pipes, cable tray, lockers, extinguisher, a sign
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) K.box([s * (1.35 + i * 1.25), 0.75 + j * 1.15, doorZ + 0.02], [1.1, 1.0, 0.04], panel);
  for (let i = 0; i < 9; i++) { const y = 0.12 + i * 0.25; for (const s of [-1, 1]) K.box([s * (doorW / 2 + 0.17), y, doorZ + 0.03], [0.1, 0.12, 0.03], (i & 1) ? haz : hazK, [0, 0, s * 0.5]); }
  for (const y of [2.55, 2.7]) K.bar([-halfW, y, doorZ + 0.12], [halfW, y, doorZ + 0.12], 0.045, steel);
  K.box([0, 2.95, doorZ + 0.18], [2 * halfW, 0.05, 0.3], dark); for (let i = 0; i < 8; i++) K.bar([-halfW + 0.4 + i * 1.3, 2.97, doorZ + 0.05], [-halfW + 0.4 + i * 1.3 + 0.6, 2.97, doorZ + 0.32], 0.015, haz);
  for (let i = 0; i < 4; i++) { const x = 2.4 + i * 0.55; K.box([x, 0.95, doorZ + 0.25], [0.52, 1.9, 0.45], steel); K.box([x, 1.55, doorZ + 0.48], [0.3, 0.04, 0.02], dark); for (let v = 0; v < 4; v++) K.box([x, 1.75 - v * 0.04, doorZ + 0.48], [0.3, 0.015, 0.01], dark); }
  K.cyl([-1.0, 0.35, doorZ + 0.15], 0.08, 0.55, K.toon('#d8403a', '#7a1a1a')); K.cyl([-1.0, 0.68, doorZ + 0.15], 0.03, 0.1, dark);                                              // sill
  // corridor behind the door (red)
  K.box([0, -0.02, doorZ - 2], [2.4, 0.04, 3.6], cor); K.box([-1.2, 1.4, doorZ - 2], [0.1, 2.8, 3.6], cor); K.box([1.2, 1.4, doorZ - 2], [0.1, 2.8, 3.6], cor); K.box([0, 2.8, doorZ - 2], [2.4, 0.1, 3.6], cor); K.box([0, 1.4, doorZ - 3.8], [2.4, 2.8, 0.1], cor);
  K.box([-1.12, 2.5, doorZ - 2], [0.05, 0.06, 3.2], red); K.box([1.12, 2.5, doorZ - 2], [0.05, 0.06, 3.2], red);
  for (let z = 0; z < 3; z++) K.bar([-1.1, 2.2, doorZ - 0.6 - z * 1.1], [1.1, 2.2, doorZ - 0.6 - z * 1.1], 0.03, steel);     // pipes
  // side walls with pipes and a framed notice
  for (const s of [-1, 1]) { K.box([s * halfW, H / 2, 0], [0.2, H, winZ - doorZ], wall2); for (let i = 0; i < 3; i++) K.bar([s * (halfW - 0.15), 0.6 + i * 0.9, doorZ], [s * (halfW - 0.15), 0.6 + i * 0.9, winZ], 0.035, steel); }
  // ceiling with beams and (dead) light strips
  K.box([0, H + 0.05, 0], [2 * halfW, 0.1, winZ - doorZ], dark); for (let z = doorZ + 0.8; z < winZ; z += 1.4) K.box([0, H - 0.08, z], [2 * halfW, 0.16, 0.18], steel);
  // front: low wall, slanted window band with mullions, sea outside
  K.box([0, 0.55, winZ + 0.1], [2 * halfW, 1.1, 0.2], wall);
  for (let i = 0; i <= 8; i++) { const x = -halfW + i * (2 * halfW / 8); K.box([x, 1.95, winZ + 0.35], [0.1, 1.75, 0.1], steel, [-0.25, 0, 0]); }
  K.box([0, 1.12, winZ + 0.12], [2 * halfW, 0.08, 0.3], steel); K.box([0, 2.85, winZ + 0.55], [2 * halfW, 0.14, 0.3], steel);
  const sea = K.toon('#6a6f95', '#3a4068', { mid: '#545a84', fog: true }); K.box([0, -6, 300], [1200, 0.2, 560], sea);
  // console wall under the windows: desk + slanted panel + screens + buttons
  K.box([0, 0.5, winZ - 0.45], [2 * halfW - 0.4, 1.0, 0.7], steel); K.box([0, 1.08, winZ - 0.3], [2 * halfW - 0.4, 0.16, 0.5], dark, [-0.35, 0, 0]);
  const btn = [K.flat('#ff6a4a'), K.flat('#ffc35a'), K.flat('#6affb0'), K.toon('#d8dce8', '#6a7088')]; const R = K.rnd(8);
  for (let i = 0; i < 60; i++) K.box([-halfW + 0.5 + R() * (2 * halfW - 1), 1.02, winZ - 0.75 + R() * 0.15], [0.04, 0.02, 0.04], btn[i % 4]);
  // central chart console (laptop goes on top), CEO stands between it and the windows
  const [cx, cy, cz] = BR.chart; K.box([cx, cy / 2, cz], [1.6, cy, 0.9], steel); K.box([cx, cy + 0.02, cz], [1.7, 0.04, 1.0], dark); K.box([cx, 0.06, cz], [1.7, 0.12, 1.0], trim);
  // two pilot chairs (captain + helm)
  for (const x of [-2.6, 2.4]) { K.cyl([x, 0.3, 2.2], 0.06, 0.6, steel); K.box([x, 0.65, 2.2], [0.6, 0.12, 0.6], dark); K.box([x, 1.05, 1.92], [0.6, 0.7, 0.12], dark); }
  K.flush(scene);
  const mesh = (geo, mat, p, r, parent = scene) => { const m = K.tagMesh(new THREE.Mesh(geo, mat)); if (p) m.position.set(...p); if (r) m.rotation.set(...r); parent.add(m); return m; };
  // console screens (amber nav)
  const scr = []; for (let i = 0; i < 5; i++) { const o = screen(512, 300, (g, w, h, t) => drawChart(g, w, h, t, i)); o.update(0); scr.push(o);
    mesh(new THREE.PlaneGeometry(0.9, 0.52), screenMat(o.tex, 1.0), [-3.6 + i * 1.8, 1.42, winZ - 0.55], [-0.35, 0, 0]); }
  // window glass: very faint, keeps the sky visible (no ink)
  // ---- the door: pivot on the bottom edge (bridge side), falls toward +z
  const pivot = new THREE.Group(); pivot.position.set(0, 0.06, doorZ + 0.05); scene.add(pivot);
  const dentU = { uDent: { value: 0 } };
  const doorM = K.toon('#7a84a0', '#2c3248', { mid: '#525b78', uniforms: dentU,
    decl: `uniform float uDent;
      float dentF(vec2 xy) { vec2 q = xy - vec2(0.05, 1.12); float d = exp(-dot(q, q) / 0.035);                       // palm
        for (int i = 0; i < 4; i++) { vec2 fq = xy - vec2(-0.09 + float(i) * 0.065, 1.36 + 0.02 * float(1 - abs(i - 1))); fq.y *= 0.45; d = max(d, exp(-dot(fq, fq) / 0.0016) * 0.8); }
        vec2 tq = (xy - vec2(0.19, 1.13)) * vec2(0.6, 1.4); return max(d, exp(-dot(tq, tq) / 0.0018) * 0.7); }`,
    displace: `{ vec3 lp = position + vec3(0.0, ${((BR.doorH - 0.06) / 2).toFixed(3)}, 0.0); if (position.z > 0.03 && uDent > 0.0) { vec3 nz = normalize(mat3(modelMatrix) * vec3(0.0, 0.0, 1.0));
      float d = dentF(lp.xy), e = 0.01; vec2 gr = vec2(dentF(lp.xy + vec2(e, 0.0)) - d, dentF(lp.xy + vec2(0.0, e)) - d) / e * uDent;
      wp.xyz += nz * d * uDent; wn = normalize(wn - mat3(modelMatrix) * vec3(gr, 0.0)); } }` });
  const slab = mesh(new THREE.BoxGeometry(doorW - 0.04, doorH - 0.06, 0.08, 60, 110, 1), doorM, [0, (doorH - 0.06) / 2, 0.04], null, pivot);
  slab.geometry.translate(0, 0, 0);
  const dpart = K.toon('#5e6884', '#232840', { mid: '#424a66' });
  // rivets, a frame rim, the wheel and dogs, stencil "BRIDGE" (on the inner face we see)
  for (const s of [-1, 1]) { mesh(new THREE.BoxGeometry(0.06, doorH - 0.1, 0.03), dpart, [s * (doorW / 2 - 0.06), doorH / 2 - 0.03, 0.095], null, pivot); }
  for (const y of [0.08, doorH - 0.14]) mesh(new THREE.BoxGeometry(doorW - 0.1, 0.06, 0.03), dpart, [0, y, 0.095], null, pivot);
  const rivG = new THREE.SphereGeometry(0.012, 8, 6); for (let i = 0; i < 18; i++) for (const s of [-1, 1]) mesh(rivG, steel, [s * (doorW / 2 - 0.06), 0.15 + i * 0.105, 0.115], null, pivot);
  const wheel = mesh(new THREE.TorusGeometry(0.16, 0.018, 8, 28), dark, [0, 0.62, 0.15], null, pivot);
  for (let i = 0; i < 3; i++) mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.32, 6), dark, [0, 0.62, 0.15], [0, 0, i * Math.PI / 3], pivot);
  for (const [x, y] of [[-0.47, 0.5], [0.47, 0.5], [-0.47, 1.6], [0.47, 1.6]]) mesh(new THREE.BoxGeometry(0.1, 0.04, 0.05), dark, [x, y, 0.12], null, pivot);
  const sten = screen(512, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(235,225,200,0.85)'; g.font = 'bold 56px monospace'; g.fillText('AUTHORIZED ONLY', 8, 86); }); sten.update();
  const stM = K.toon('#000000', '#000000', { uniforms: { uS: { value: sten.tex } }, decl: 'uniform sampler2D uS;', post: '{ vec4 s = texture(uS, vUv); if (s.a < 0.4) discard; col = mix(lit, s.rgb, 0.9) * 0.9; }', ink: false });
  mesh(new THREE.PlaneGeometry(0.6, 0.15), stM, [0, 1.82, 0.115], null, pivot);
  // hinges on the frame side (torn off when it falls)
  const hinges = []; for (const y of [0.35, 1.0, 1.75]) hinges.push(mesh(new THREE.BoxGeometry(0.08, 0.18, 0.06), dark, [-(doorW / 2 + 0.03), y, doorZ + 0.06]));
  // ---- the laptop (base + lid on a hinge)
  const lap = new THREE.Group(); lap.position.set(cx + 0.05, cy + 0.04, cz - 0.05); lap.rotation.y = Math.PI + 0.12; scene.add(lap);   // faces the door side (Kirito)
  const lapM = K.toon('#8a909c', '#3a3e4c', { mid: '#666b7a' }), keyM = K.toon('#2a2d36', '#121318');
  mesh(new THREE.BoxGeometry(0.36, 0.018, 0.25), lapM, [0, 0.009, 0], null, lap);
  mesh(new THREE.BoxGeometry(0.31, 0.003, 0.12), keyM, [0, 0.019, -0.025], null, lap); mesh(new THREE.BoxGeometry(0.1, 0.002, 0.065), K.toon('#6f7480', '#2f323c'), [0, 0.019, 0.075], null, lap);
  for (let i = 0; i < 12; i++) for (let j = 0; j < 4; j++) mesh(new THREE.BoxGeometry(0.019, 0.004, 0.019), K.toon('#3a3d48', '#16171c'), [-0.137 + i * 0.025, 0.022, -0.075 + j * 0.026], null, lap);
  const hinge = new THREE.Group(); hinge.position.set(0, 0.018, -0.125); lap.add(hinge);
  const lidTex = screen(512, 360, drawLid); lidTex.update();
  const lidOut = K.toon('#8a909c', '#3a3e4c', { uniforms: { uL: { value: lidTex.tex } }, decl: 'uniform sampler2D uL;', surface: '{ vec3 c = texture(uL, vUv).rgb; lit = c; mid = c * 0.75; shd = c * 0.45; }' });
  mesh(new THREE.BoxGeometry(0.36, 0.24, 0.008), lapM, [0, 0.12, -0.004], null, hinge);
  const lidBack = mesh(new THREE.PlaneGeometry(0.355, 0.235), lidOut, [0, 0.12, -0.0085], [0, Math.PI, Math.PI], hinge);
  const up = screen(1024, 640, drawUpload); up.update({ pct: 34, mode: 'paused', t: 0 });
  const upM = screenMat(up.tex, 1.0); const glass = mesh(new THREE.PlaneGeometry(0.33, 0.206), upM, [0, 0.125, 0.0005], null, hinge); hinge.rotation.x = Math.PI / 2;   // closed
  const lidTip = new THREE.Object3D(); lidTip.position.set(0, 0.238, 0.004); hinge.add(lidTip);
  const keyEnter = new THREE.Object3D(); keyEnter.position.set(0.137, 0.024, -0.023); lap.add(keyEnter);
  B_chart: { const ch = screen(1024, 600, (g, w, h) => { g.fillStyle = '#0e1a2a'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,190,110,0.5)'; g.lineWidth = 2;
      for (let i = 0; i < 9; i++) { g.beginPath(); for (let x = 0; x <= w; x += 16) { const y = 60 + i * 62 + Math.sin(x * 0.01 + i) * 18 + Math.sin(x * 0.031 + i * 2) * 8; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }   // depth contours
      g.strokeStyle = 'rgba(160,200,255,0.25)'; g.lineWidth = 1; for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(i * w / 11, 0); g.lineTo(i * w / 11, h); g.stroke(); }
      g.strokeStyle = '#ff8a5a'; g.lineWidth = 4; g.setLineDash([14, 10]); g.beginPath(); g.moveTo(80, 520); g.lineTo(420, 330); g.lineTo(700, 300); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#ffb45a'; g.font = 'bold 30px monospace'; g.fillText('CHALLENGER DEEP', 620, 270); g.font = '22px monospace'; g.fillText('-10,935', 700, 330); g.beginPath(); g.arc(700, 300, 9, 0, 7); g.fill(); });
    ch.update(); mesh(new THREE.PlaneGeometry(1.6, 0.92), screenMat(ch.tex, 0.55), [cx, cy + 0.041, cz], [-Math.PI / 2, 0, 0]); }
  // coffee cup with a saucer on the console
  const cup = new THREE.Group(); cup.position.set(cx + 0.62, cy + 0.04, cz + 0.25); scene.add(cup);
  const por = K.toon('#f0ece4', '#9a96a8', { mid: '#cfc9c4' }); mesh(new THREE.CylinderGeometry(0.045, 0.036, 0.085, 48), por, [0, 0.05, 0], null, cup);
  mesh(new THREE.CylinderGeometry(0.075, 0.07, 0.008, 28), por, [0, 0.004, 0], null, cup); mesh(new THREE.TorusGeometry(0.022, 0.006, 6, 14), por, [0.05, 0.05, 0], [0, 0, 0], cup);
  const cof = mesh(new THREE.CircleGeometry(0.043, 40), K.toon('#4a2a18', '#24120a'), [0, 0.088, 0], [-Math.PI / 2, 0, 0], cup);
  return { lidTip, keyEnter, pivot, slab, dent: dentU.uDent, hinges, lap, hinge, upload: up, glass, cup, scr,
    update(t) { scr.forEach(o => o.update(t)); },
    setLid(a) { hinge.rotation.x = Math.PI / 2 - a; } };   // a = 0 closed .. ~1.85 open
}
