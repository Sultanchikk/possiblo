// c2 s16-s29: the Helix boardroom at night, high over the city. Floor plan (metres):
//   room x -6..6, z -4..4, ceiling 3.2. Glass wall with the city at z = -4 and x = +6. Solid wall with the double door at x = -6 (door z -1..1).
//   Long table along x, centre (0, 0.75, 0), 6.4 x 1.5. The CEO sits at the head, x = 3.6, facing -x (towards the door).
//   Desk lamp, report, pill organizer at the head; his father's photo on the wall z = +4 near x = 3.2.
import * as K from '/core/kit.js'; import { screen } from '/scenes/lib/human.js'; const { THREE } = K;
const mesh = (geo, mat, parent, pos, rot, scl) => { const m = K.tagMesh(new THREE.Mesh(geo, mat)); if (pos) m.position.set(...pos); if (rot) m.rotation.set(...rot); if (scl) m.scale.set(...scl); parent.add(m); return m; };
export const BR = { head: [3.62, 0, 0], lamp: [2.72, 0.765, -0.52], door: [-6, 0, 0], photo: [3.75, 1.55, 3.95], pills: [2.9, 0.765, 0.5], report: [2.98, 0.765, -0.02] };

function drawCity(g, w, h, t) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#05070f'); gr.addColorStop(0.55, '#121a33'); gr.addColorStop(1, '#2a2a40'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const R = K.rnd(3);
  for (let layer = 0; layer < 3; layer++) { const base = h * (0.62 + layer * 0.12); let x = 0;
    while (x < w) { const bw = 30 + R() * 90, bh = (60 + R() * 260) * (1 - layer * 0.25); g.fillStyle = ['#0c1020', '#111830', '#182038'][layer]; g.fillRect(x, base - bh, bw, bh + h);
      for (let yy = base - bh + 8; yy < base - 4; yy += 12) for (let xx = x + 5; xx < x + bw - 6; xx += 10) if (R() < 0.33) { g.fillStyle = R() < 0.8 ? 'rgba(255,214,140,0.85)' : 'rgba(170,210,255,0.8)'; g.fillRect(xx, yy, 5, 6); }
      if (R() < 0.3) { g.fillStyle = Math.sin(t * 3 + x) > 0 ? '#ff3030' : '#501010'; g.beginPath(); g.arc(x + bw / 2, base - bh - 4, 3, 0, 7); g.fill(); }
      x += bw + 4; } }
  const R2 = K.rnd(9); g.strokeStyle = 'rgba(160,180,220,0.35)'; g.lineWidth = 1.5;                // rain on the glass
  for (let i = 0; i < 120; i++) { const x = R2() * w, sp = 30 + R2() * 90, y = ((R2() * h + t * sp) % (h + 50)) - 25, L = 8 + R2() * 30; g.beginPath(); g.moveTo(x, y - L); g.lineTo(x + 1, y); g.stroke(); }
}
function drawPhoto(g, w, h) {   // his father, a stern old man in an old photo, with a black ribbon in the corner
  g.fillStyle = '#d9cbb0'; g.fillRect(0, 0, w, h); g.fillStyle = '#8a7a64'; g.fillRect(14, 14, w - 28, h - 28);
  g.fillStyle = '#5a4c3e'; g.beginPath(); g.ellipse(w / 2, h * 0.92, w * 0.38, h * 0.3, 0, 0, 7); g.fill();
  g.fillStyle = '#c8aa8a'; g.beginPath(); g.ellipse(w / 2, h * 0.42, w * 0.2, h * 0.24, 0, 0, 7); g.fill();
  g.fillStyle = '#e8e4dc'; g.beginPath(); g.ellipse(w / 2, h * 0.22, w * 0.21, h * 0.08, 0, Math.PI, 7); g.fill();
  g.strokeStyle = '#3a2e24'; g.lineWidth = 3; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(w / 2 + s * 26, h * 0.38); g.lineTo(w / 2 + s * 10, h * 0.385); g.stroke(); }
  g.beginPath(); g.moveTo(w / 2 - 14, h * 0.55); g.lineTo(w / 2 + 14, h * 0.55); g.stroke();
  g.fillStyle = '#1a1a1a'; g.beginPath(); g.moveTo(w - 70, 0); g.lineTo(w, 0); g.lineTo(w, 70); g.fill();
  g.fillStyle = '#3a3020'; g.font = 'bold 20px serif'; g.fillText('1922 - 1982', w / 2 - 60, h - 26);
}

export function boardroom(E) {
  const { scene, G, SKY, INK, GLOW, RAIN } = E; RAIN.on = false; const grp = new THREE.Group(); scene.add(grp);
  Object.assign(SKY, { under: true, top: K.hex('#0a0d18'), deep: K.hex('#0a0d18'), hor: K.hex('#0a0d18'), glowA: 0, cover: 0 });
  G.uSunL.value.set(-0.3, 0.45, -0.85).normalize(); G.uSunI.value = 0.6; G.uAmb.value = 0.06; G.uFogMax.value = 0;
  Object.assign(INK, { col: K.hex('#06070c'), far: K.hex('#06070c'), near: 3, farD: 30, width: 1.9 }); GLOW.amount = 0.55; GLOW.thresh = 0.82; GLOW.tint = K.hex('#ffd9a0');
  const M = { floor: K.toon('#2a2e3a', '#0c0e14', { mid: '#1a1d26', post: `{ vec3 V = normalize(cameraPosition - vWPos); vec3 Rf = reflect(-V, N); float c = sin(vWPos.x * 2.0) * 0.5 + 0.5; if (Rf.z < -0.6) col = mix(col, vec3(0.25, 0.28, 0.4), 0.25 * c); }` }),
    wall: K.toon('#3a3e4a', '#14161e', { mid: '#262a34' }), table: K.toon('#1a1414', '#060404', { mid: '#100c0c', post: `{ vec3 V = normalize(cameraPosition - vWPos); float sp = pow(max(dot(reflect(-uSunL, N), V), 0.0), 20.0); col += vec3(0.35, 0.38, 0.5) * sp; }` }),
    chair: K.toon('#22252e', '#0a0b0e'), steel: K.toon('#9aa0aa', '#3a3e48'), mull: K.toon('#4a4e58', '#14161c'), paper: K.toon('#f0ede6', '#8a8a94'), white: K.toon('#e8e6e0', '#7a7a84'),
    lampM: K.toon('#c9a250', '#5a4420'), lampG: K.flat('#fff0c8'), ceil: K.toon('#20232c', '#0c0d12') };
  mesh(new THREE.BoxGeometry(12, 0.1, 8), M.floor, grp, [0, -0.05, 0]); mesh(new THREE.BoxGeometry(12, 0.1, 8), M.ceil, grp, [0, 3.25, 0]);
  for (let x = -5; x <= 5; x += 2.5) mesh(new THREE.BoxGeometry(0.6, 0.02, 0.6), K.flat('#cfd6e8'), grp, [x, 3.19, 0]);                     // ceiling lights (off-ish, dim)
  // city backdrop beyond the glass (back and right), mullions
  const city = screen(2048, 768, drawCity); const cm = K.toon('#000', '#000', { uniforms: { uScr: { value: city.tex } }, decl: 'uniform sampler2D uScr;', post: 'col = texture(uScr, vUv).rgb;', fog: false });
  mesh(new THREE.PlaneGeometry(40, 15), cm, grp, [0, 0.5, -10]); mesh(new THREE.PlaneGeometry(40, 15), cm, grp, [14, 0.5, 0], [0, -Math.PI / 2, 0]);
  for (let x = -6; x <= 6; x += 1.5) mesh(new THREE.BoxGeometry(0.06, 3.2, 0.08), M.mull, grp, [x, 1.6, -4]);
  for (let z = -4; z <= 4; z += 1.6) mesh(new THREE.BoxGeometry(0.08, 3.2, 0.06), M.mull, grp, [6, 1.6, z]);
  mesh(new THREE.BoxGeometry(12, 0.08, 0.1), M.mull, grp, [0, 0.04, -4]); mesh(new THREE.BoxGeometry(0.1, 0.08, 8), M.mull, grp, [6, 0.04, 0]);
  // solid walls: front (z = +4) with the photo, door wall (x = -6) with the double door
  mesh(new THREE.BoxGeometry(12, 3.2, 0.12), M.wall, grp, [0, 1.6, 4.06]);
  mesh(new THREE.BoxGeometry(0.12, 3.2, 3), M.wall, grp, [-6.06, 1.6, -2.5]); mesh(new THREE.BoxGeometry(0.12, 3.2, 3), M.wall, grp, [-6.06, 1.6, 2.5]); mesh(new THREE.BoxGeometry(0.12, 0.8, 2), M.wall, grp, [-6.06, 2.8, 0]);
  const corridor = K.flat('#c8d0dc'); mesh(new THREE.PlaneGeometry(2, 2.4), corridor, grp, [-6.6, 1.2, 0], [0, Math.PI / 2, 0]);                    // lit corridor behind the open door
  for (const s of [-1, 1]) { const d = new THREE.Group(); d.position.set(-6.0, 0, s * 1.0); d.rotation.y = s * 1.2; grp.add(d); mesh(new THREE.BoxGeometry(0.05, 2.4, 0.98), M.steel, d, [0.05, 1.2, -s * 0.49]); }
  // the table and chairs
  mesh(new THREE.BoxGeometry(6.4, 0.07, 1.5), M.table, grp, [0, 0.73, 0]); for (const x of [-2.5, 0, 2.5]) mesh(new THREE.BoxGeometry(0.3, 0.7, 0.8), M.chair, grp, [x, 0.35, 0]);
  const chair = (x, z, ry) => { const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = ry; grp.add(c); mesh(new THREE.BoxGeometry(0.5, 0.08, 0.5), M.chair, c, [0, 0.48, 0]); mesh(new THREE.BoxGeometry(0.5, 0.7, 0.07), M.chair, c, [0, 0.9, -0.25]); mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.45), M.steel, c, [0, 0.23, 0]); mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.03, 10), M.steel, c, [0, 0.02, 0]); return c; };
  for (let x = -2.6; x <= 2.6; x += 1.3) { chair(x, -1.1, 0); chair(x, 1.1, Math.PI); }
  const headChair = chair(BR.head[0] + 0.05, 0, -Math.PI / 2); headChair.scale.set(1.1, 1.08, 1.1);
  // desk lamp, report, pill organizer, water glass
  const lamp = new THREE.Group(); lamp.position.set(...BR.lamp); grp.add(lamp); mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.03, 16), M.lampM, lamp, [0, 0.015, 0]);
  mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.42), M.lampM, lamp, [0, 0.22, 0]); mesh(new THREE.ConeGeometry(0.14, 0.16, 18, 1, true), Object.assign(M.lampM, { side: THREE.DoubleSide }), lamp, [0.02, 0.44, 0.05], [0.3, 0, 0]); mesh(new THREE.SphereGeometry(0.04, 10, 8), M.lampG, lamp, [0.02, 0.4, 0.06]);
  const report = new THREE.Group(); report.position.set(...BR.report); report.rotation.y = -Math.PI / 2; grp.add(report);
  mesh(new THREE.BoxGeometry(0.3, 0.02, 0.4), M.paper, report, [0, 0.01, 0]); const page = new THREE.Group(); page.position.set(-0.15, 0.022, 0); report.add(page);
  const pc = document.createElement('canvas'); pc.width = 300; pc.height = 400; { const g = pc.getContext('2d'); g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, 300, 400); g.fillStyle = '#1f5f8a'; g.fillRect(20, 20, 260, 30); g.fillStyle = '#fff'; g.font = 'bold 18px sans-serif'; g.fillText('HELIX  //  CONFIDENTIAL', 30, 42);
    g.fillStyle = '#333'; g.font = '14px sans-serif'; g.fillText('SUBJECT: TRENCH POPULATION', 20, 80); g.fillText('CELL SENESCENCE: NEGLIGIBLE', 20, 104); for (let i = 0; i < 12; i++) g.fillRect(20, 130 + i * 18, 150 + (i * 37 % 100), 6);
    g.strokeStyle = '#c03030'; g.lineWidth = 3; g.strokeRect(180, 300, 100, 70); g.fillStyle = '#c03030'; g.font = 'bold 22px sans-serif'; g.fillText('280 Y', 195, 345); }
  const ptex = new THREE.CanvasTexture(pc); ptex.colorSpace = THREE.SRGBColorSpace; const pm = K.toon('#000', '#000', { uniforms: { uT: { value: ptex } }, decl: 'uniform sampler2D uT;', post: 'col = texture(uT, vUv).rgb * (0.4 + 0.6 * max(dot(N, uSunL), 0.3));', side: THREE.DoubleSide });
  pm.side = THREE.FrontSide; const pg = mesh(new THREE.PlaneGeometry(0.29, 0.39), pm, page, [0.145, 0, 0], [-Math.PI / 2, 0, 0]);
  const p2 = document.createElement('canvas'); p2.width = 300; p2.height = 400; { const g = p2.getContext('2d'); g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, 300, 400); g.fillStyle = '#333'; g.font = 'bold 16px sans-serif'; g.fillText('BLOOD PANEL  /  SAMPLE 7', 20, 40);
    g.strokeStyle = '#1f5f8a'; g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= 30; i++) { const x = 30 + i * 8, y = 200 - 90 * Math.exp(-i / 25) + Math.sin(i) * 4; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.strokeStyle = '#999'; g.lineWidth = 1; g.strokeRect(30, 80, 240, 150);
    g.fillStyle = '#333'; for (let i = 0; i < 7; i++) g.fillRect(20, 260 + i * 18, 120 + (i * 53 % 130), 6); }
  const t2 = new THREE.CanvasTexture(p2); t2.colorSpace = THREE.SRGBColorSpace; const pm2 = K.toon('#000', '#000', { uniforms: { uT: { value: t2 } }, decl: 'uniform sampler2D uT;', post: 'col = texture(uT, vUv).rgb * (0.4 + 0.6 * max(dot(N, uSunL), 0.3));' });
  mesh(new THREE.PlaneGeometry(0.29, 0.39), pm2, page, [0.145, -0.0005, 0], [Math.PI / 2, 0, Math.PI], [-1, 1, 1]);      // back of the turning page (reads correctly once turned)
  mesh(new THREE.PlaneGeometry(0.29, 0.39), pm2, report, [0, 0.0205, 0], [-Math.PI / 2, 0, 0]);                          // the page underneath
  const pills = new THREE.Group(); pills.position.set(...BR.pills); pills.rotation.y = -Math.PI / 2; grp.add(pills);
  mesh(new THREE.BoxGeometry(0.28, 0.03, 0.07), K.toon('#e8eef4', '#8a92a0'), pills, [0, 0.015, 0]); const pcol = ['#e85a5a', '#f0d050', '#5ab0e8', '#f0f0f0'];
  for (let d = 0; d < 7; d++) { mesh(new THREE.BoxGeometry(0.036, 0.006, 0.06), K.toon('#cfe4f4', '#6a8aa4'), pills, [-0.12 + d * 0.04, 0.034, 0]); for (let k = 0; k < 3; k++) mesh(new THREE.SphereGeometry(0.007, 8, 6), K.toon(pcol[(d + k) % 4], '#555'), pills, [-0.128 + d * 0.04 + (k % 2) * 0.012, 0.038, -0.015 + k * 0.014], null, [1, 0.6, 1.4]); }
  mesh(new THREE.CylinderGeometry(0.035, 0.03, 0.12, 16), K.toon('#cfe4ee', '#6a8a9a'), grp, [2.85, 0.83, -0.25]);
  // the photo of his father on the front wall
  const ph = screen(400, 520, drawPhoto); ph.update(); const phm = K.toon('#000', '#000', { uniforms: { uScr: { value: ph.tex } }, decl: 'uniform sampler2D uScr;', post: 'col = texture(uScr, vUv).rgb * 0.8;' });
  mesh(new THREE.BoxGeometry(0.62, 0.78, 0.04), K.toon('#2a1e14', '#0a0604'), grp, [BR.photo[0], BR.photo[1], BR.photo[2]]); mesh(new THREE.PlaneGeometry(0.5, 0.66), phm, grp, [BR.photo[0], BR.photo[1], BR.photo[2] - 0.025], [0, Math.PI, 0]);
  const lampW = new THREE.Vector3(); lamp.children[3].getWorldPosition(lampW);
  return { grp, M, city, page, report, pills, lamp, lampW, headChair, update(t) { city.update(t);
    G.uNPL.value = 2; G.uPL.value[0].copy(lampW); G.uPLc.value[0].set(1.0, 0.8, 0.5); G.uPLr.value[0] = 2.6;
    G.uPL.value[1].set(-6.4, 1.6, 0); G.uPLc.value[1].set(0.8, 0.85, 1.0); G.uPLr.value[1] = 2.2; } };
}

/** the full boardroom setup: room + the CEO seated at the head + (optionally) Mom and Dad standing in the doorway.
 *  returns {R (room), ceo, mom, dad, badgeM (Mom's badge group)} */
import { adult, ADULT_POSES } from '/scenes/lib/c2/people.js'; import { seat, badge } from '/scenes/lib/c2/sets.js';
export function brSetup(E, { parents = true, ceoPose = null } = {}) {
  const R = boardroom(E); const ceo = adult(E.scene, 'ceo');
  seat(ceo, BR.head[0], 0, -Math.PI / 2, ceoPose || { ...ADULT_POSES.sit, spine: [0.08, 0, 0], shL: [-0.7, 0, 0.1], shR: [-0.7, 0, -0.1], elL: [-0.8, 0, 0], elR: [-0.8, 0, 0] }, 0.6);
  for (const L of ['L', 'R']) ceo.setHand(L, { curl: [0.35, 0.45, 0.55, 0.6], thumb: 0.25, spread: 0.02 });
  let mom = null, dad = null, badgeM = null;
  if (parents) { dad = adult(E.scene, 'dad'); mom = adult(E.scene, 'mom');
    for (const [a, z] of [[dad, -0.35], [mom, 0.32]]) { a.set(ADULT_POSES.stand); a.root.position.set(-5.5, 0, z); a.root.rotation.y = Math.PI / 2; a.ground(0); }
    for (const a of [mom, dad]) for (const L of ['L', 'R']) a.setHand(L, { curl: [0.4, 0.5, 0.6, 0.65], thumb: 0.2, spread: 0.02 });
    badge(dad); badgeM = badge(mom); }
  return { R, ceo, mom, dad, badgeM };
}
