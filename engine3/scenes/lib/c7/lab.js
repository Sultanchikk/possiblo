// c7 scene H (s74-s80): the PROJECT 300 lab below the flagship's deck. A closed set: no sea, no sky.
// Cold white fluorescent light from the ceiling, blue-white, no warm source at all; a slight flicker.
//   const L = lab(E) -> {root, door, doorPivot, photos[], tray, syringes[], chair, tanks[], flick(t) -> light level, update(t)}
// Layout (metres): room x -5..5, z -4..4, floor y 0, ceiling 3.0. Door in the +z wall at x = DOORX (opens inward, hinge on its -x edge);
// a dark corridor runs +z from the door. Tanks along the back wall (z = -3.1), chair in the middle facing +z, syringe trolley at its right,
// the photo wall is the -x wall (x = -5), photos at eye height.
import * as K from '/core/kit.js'; const { THREE } = K;
export const DOORX = 3.2, DOORW = 1.05, DOORH = 2.15;
export const CHAIR = new THREE.Vector3(0.1, 0, -0.9), TRAY = new THREE.Vector3(1.45, 0.92, -0.35);
export const PHOTOY = 1.55, PHOTOZ = [1.05, 0.35, -0.35, -1.05], WALLX = -4.98;
export const SUBJECTS = [
  { no: '01', date: '14.03.16', kid: true, skin: '#3f2a22', skinS: '#24160f', hair: '#16100e', style: 'curls', grin: true, gap: true },   // Toa
  { no: '02', date: '02.09.16', skin: '#55382a', skinS: '#2e1c14', hair: '#1c1412', style: 'long', female: true },
  { no: '03', date: '21.01.17', skin: '#4d3126', skinS: '#2a1912', hair: '#1a1210', style: 'crop', beard: true },
  { no: '04', date: '30.06.17', skin: '#5e3f2e', skinS: '#33211a', hair: '#d8d3cc', style: 'bun', old: true },
];

/** canvas texture helper */
export function canvasTex(w, h, draw) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
/** lit toon surface with a texture multiplied in (paper, labels, stencils) */
export function texMat(tex, lit = '#ffffff', shd = '#9aa3ad') {
  const m = K.toon(lit, shd, { uniforms: { uTex: { value: tex } }, decl: 'uniform sampler2D uTex;', post: 'col *= texture(uTex, vUv).rgb;' }); return m;
}

/** a mugshot-style photo: pale backdrop with height lines, a head and shoulders, number strip, date, DECEASED stamp */
export function drawPortrait(g, w, h, s, stamp = true) {
  g.fillStyle = '#f2efe6'; g.fillRect(0, 0, w, h);                                                  // white paper border
  const px = w * 0.07, py = h * 0.06, pw = w * 0.86, ph = h * 0.7; g.fillStyle = '#b9c3c8'; g.fillRect(px, py, pw, ph);
  g.strokeStyle = 'rgba(60,70,80,0.35)'; g.lineWidth = 2; for (let i = 1; i < 8; i++) { const y = py + ph * i / 8; g.beginPath(); g.moveTo(px, y); g.lineTo(px + pw * 0.12, y); g.stroke(); }
  g.save(); g.beginPath(); g.rect(px, py, pw, ph); g.clip();
  const cx = px + pw / 2, sc = s.kid ? 0.84 : 1, cy = py + ph * (s.kid ? 0.5 : 0.44), R = pw * 0.2 * sc;
  // shoulders / shirt (tribe: bare shoulders, a cord necklace)
  g.fillStyle = s.skinS; g.beginPath(); g.ellipse(cx, py + ph * 1.02, pw * 0.42 * sc, ph * 0.3, 0, Math.PI, 0); g.fill();
  g.fillStyle = s.skin; g.fillRect(cx - R * 0.45, cy + R * 0.7, R * 0.9, R * 0.8);
  g.strokeStyle = '#c8b27a'; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy + R * 1.1, R * 0.75, 0.25 * Math.PI, 0.75 * Math.PI); g.stroke();
  // hair behind
  g.fillStyle = s.hair; if (s.style === 'long') { g.beginPath(); g.ellipse(cx, cy + R * 0.5, R * 1.25, R * 1.6, 0, 0, Math.PI * 2); g.fill(); }
  // head
  g.fillStyle = s.skin; g.beginPath(); g.ellipse(cx, cy, R * 0.92, R * 1.08, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = s.skinS; g.beginPath(); g.ellipse(cx + R * 0.35, cy + R * 0.1, R * 0.55, R * 0.95, 0.1, -0.5 * Math.PI, 0.5 * Math.PI); g.fill();
  for (const sx of [-1, 1]) { g.fillStyle = s.skin; g.beginPath(); g.ellipse(cx + sx * R * 0.95, cy + R * 0.05, R * 0.16, R * 0.24, 0, 0, Math.PI * 2); g.fill(); }
  // hair on top
  g.fillStyle = s.hair;
  if (s.style === 'curls') { for (let i = 0; i < 22; i++) { const a = Math.PI * (1.05 + 0.9 * i / 21), rr = R * (1.0 + 0.06 * Math.sin(i * 2.3)); g.beginPath(); g.arc(cx + Math.cos(a) * rr * 0.92, cy + Math.sin(a) * rr * 1.0 - R * 0.05, R * 0.2, 0, Math.PI * 2); g.fill(); }
    g.beginPath(); g.ellipse(cx, cy - R * 0.62, R * 0.86, R * 0.45, 0, Math.PI, 0); g.fill(); }
  else if (s.style === 'crop') { g.beginPath(); g.ellipse(cx, cy - R * 0.55, R * 0.94, R * 0.6, 0, Math.PI, 0); g.fill(); }
  else if (s.style === 'long') { g.beginPath(); g.ellipse(cx, cy - R * 0.55, R * 0.98, R * 0.62, 0, Math.PI, 0); g.fill(); }
  else if (s.style === 'bun') { g.beginPath(); g.ellipse(cx, cy - R * 0.55, R * 0.95, R * 0.6, 0, Math.PI, 0); g.fill(); g.beginPath(); g.arc(cx, cy - R * 1.2, R * 0.32, 0, Math.PI * 2); g.fill(); }
  // face: eyes, brows, nose, mouth
  const ink = '#1a0f0c'; g.lineCap = 'round';
  for (const sx of [-1, 1]) { const ex = cx + sx * R * 0.36, ey = cy - R * 0.05;
    g.fillStyle = '#f4efe6'; g.beginPath(); g.ellipse(ex, ey, R * 0.15, R * (s.grin ? 0.08 : 0.1), 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#20140e'; g.beginPath(); g.arc(ex, ey + R * 0.01, R * 0.075, 0, Math.PI * 2); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(ex + R * 0.025, ey - R * 0.02, R * 0.022, 0, Math.PI * 2); g.fill();
    g.strokeStyle = ink; g.lineWidth = R * 0.06; g.beginPath(); g.moveTo(ex - sx * R * 0.14, ey - R * 0.2 - (s.grin ? R * 0.04 : 0)); g.lineTo(ex + sx * R * 0.14, ey - R * 0.22); g.stroke();
    if (s.old) { g.lineWidth = R * 0.02; g.beginPath(); g.moveTo(ex + sx * R * 0.2, ey + R * 0.02); g.lineTo(ex + sx * R * 0.28, ey + R * 0.06); g.stroke(); } }
  g.strokeStyle = s.skinS; g.lineWidth = R * 0.05; g.beginPath(); g.moveTo(cx - R * 0.02, cy + R * 0.05); g.quadraticCurveTo(cx + R * 0.12, cy + R * 0.3, cx - R * 0.05, cy + R * 0.33); g.stroke();
  if (s.grin) { // big open grin, missing a front tooth
    g.fillStyle = '#3a1512'; g.beginPath(); g.moveTo(cx - R * 0.42, cy + R * 0.45); g.quadraticCurveTo(cx, cy + R * 0.95, cx + R * 0.42, cy + R * 0.45); g.quadraticCurveTo(cx, cy + R * 0.58, cx - R * 0.42, cy + R * 0.45); g.fill();
    g.fillStyle = '#f6f1e6'; for (let i = -3; i <= 3; i++) { if (s.gap && i === 0) continue; const tx = cx + i * R * 0.1; g.fillRect(tx - R * 0.045, cy + R * 0.5 + Math.abs(i) * R * 0.0, R * 0.088, R * (0.13 - Math.abs(i) * 0.012)); }
  } else { g.strokeStyle = ink; g.lineWidth = R * 0.05; g.beginPath(); g.moveTo(cx - R * 0.25, cy + R * 0.55); g.quadraticCurveTo(cx, cy + R * 0.5, cx + R * 0.25, cy + R * 0.55); g.stroke(); }
  if (s.beard) { g.fillStyle = 'rgba(26,18,16,0.55)'; g.beginPath(); g.ellipse(cx, cy + R * 0.72, R * 0.55, R * 0.35, 0, 0, Math.PI); g.fill(); }
  g.restore();
  // number strip and date (numbers instead of names)
  g.fillStyle = '#20242a'; g.font = `bold ${Math.round(h * 0.09)}px monospace`; g.textAlign = 'left'; g.fillText('No. ' + s.no, px, py + ph + h * 0.11);
  g.font = `${Math.round(h * 0.055)}px monospace`; g.fillStyle = '#3a3f46'; g.fillText(s.date, px, py + ph + h * 0.19);
  g.fillText('P-300', px + pw * 0.62, py + ph + h * 0.19);
  if (stamp) { g.save(); g.translate(px + pw * 0.55, py + ph * 0.82); g.rotate(-0.22); g.strokeStyle = 'rgba(178,30,32,0.85)'; g.fillStyle = 'rgba(178,30,32,0.85)'; g.lineWidth = h * 0.012;
    g.font = `bold ${Math.round(h * 0.075)}px sans-serif`; g.textAlign = 'center'; const tw = g.measureText('DECEASED').width; g.strokeRect(-tw / 2 - 10, -h * 0.065, tw + 20, h * 0.09); g.fillText('DECEASED', 0, 0); g.restore(); }
  // paper wear
  g.fillStyle = 'rgba(120,100,70,0.08)'; for (let i = 0; i < 30; i++) g.fillRect((i * 97) % w, (i * 53) % h, 6, 6);
}

export function labLook(E) {
  const { SKY, G, INK, GLOW, RAIN } = E;
  Object.assign(SKY, { under: true, top: K.hex('#0b0f14'), deep: K.hex('#05070a'), hor: K.hex('#0b0f14'), glowA: 0, cover: 0 }); RAIN.on = false; GLOW.amount = 0.55; GLOW.thresh = 0.93;
  G.uSunL.value.set(0.1, 1, 0.25).normalize(); G.uSunI.value = 0.45; G.uAmb.value = 0.3;
  G.uFogCol.value = K.hex('#c9d8e6'); G.uFogStart.value = 6; G.uFogEnd.value = 60; G.uFogMax.value = 0.12; G.uFogH.value = 1e9;
  Object.assign(INK, { col: K.hex('#0c1116'), far: K.hex('#1a2330'), near: 4, farD: 40, width: 1.5 });
}

export function lab(E, opts = {}) {
  const { scene, G } = E; labLook(E); const root = new THREE.Group(); scene.add(root); const r = K.rnd(300);
  const M = {
    floor: K.toon('#b9c2c6', '#6b767d', { mid: '#949ea4', edge: 0.4 }), wall: K.toon('#c7d3d3', '#76848a', { mid: '#a3b1b3' }), wallLow: K.toon('#8f9fa3', '#4e5c62'),
    ceil: K.toon('#9aa6ab', '#4d585e'), steel: K.toon('#c4ccd2', '#5d666e', { mid: '#8f99a1', edge: 0.6 }), dark: K.toon('#3b4148', '#15181c'),
    leather: K.toon('#5a3a28', '#24150e', { mid: '#3e2819' }), pad: K.toon('#3b5258', '#162226'), tube: K.toon('#f5f9ff', '#f5f9ff', { emit: 1, emitCol: '#f2f8ff', ink: false }),
    hose: K.toon('#7d4a46', '#3a1d1b', { mid: '#5a3330' }), rust: K.toon('#5d1f1a', '#2a0c0a'), cap: K.toon('#d8dee2', '#7d868d'), paper: K.toon('#efeee8', '#8d9096'),
  };
  const box = (w, h, d, m, x, y, z, par = root) => { const b = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m)); b.position.set(x, y, z); par.add(b); return b; };
  const cyl = (rt, rb, h, m, x, y, z, par = root, seg = 24) => { const c = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m)); c.position.set(x, y, z); par.add(c); return c; };
  // floor tiles, walls with a darker dado band, ceiling
  box(10, 0.05, 8, M.floor, 0, -0.025, 0); for (let i = -5; i <= 5; i += 0.6) box(0.012, 0.052, 8, M.dark, i, -0.02, 0); for (let i = -4; i <= 4; i += 0.6) box(10, 0.052, 0.012, M.dark, 0, -0.02, i);
  box(10, 3.0, 0.1, M.wall, 0, 1.5, -4.05); box(0.1, 3.0, 8, M.wall, -5.05, 1.5, 0); box(0.1, 3.0, 8, M.wall, 5.05, 1.5, 0);
  box(10, 0.9, 0.11, M.wallLow, 0, 0.45, -4.0); box(0.11, 0.9, 8, M.wallLow, -5.0, 0.45, 0); box(0.11, 0.9, 8, M.wallLow, 5.0, 0.45, 0);
  // +z wall with the door opening
  const dl = DOORX - DOORW / 2, dr = DOORX + DOORW / 2; box(dl + 5, 3.0, 0.1, M.wall, (dl - 5) / 2, 1.5, 4.05); box(5 - dr, 3.0, 0.1, M.wall, (5 + dr) / 2, 1.5, 4.05); box(DOORW, 3.0 - DOORH, 0.1, M.wall, DOORX, (3.0 + DOORH) / 2, 4.05);
  box(dl + 5, 0.9, 0.11, M.wallLow, (dl - 5) / 2, 0.45, 4.0); box(5 - dr, 0.9, 0.11, M.wallLow, (5 + dr) / 2, 0.45, 4.0);
  box(10, 0.08, 8, M.ceil, 0, 3.04, 0);
  // fluorescent fixtures: 2 x 3 rows, two tubes each
  const fix = []; for (const x of [-2.6, 0.2, 3.0]) for (const z of [-1.6, 1.6]) { box(1.35, 0.06, 0.32, M.steel, x, 2.97, z); for (const dz of [-0.07, 0.07]) { const t = cyl(0.022, 0.022, 1.25, M.tube, x, 2.92, z + dz); t.rotation.z = Math.PI / 2; } fix.push([x, 2.8, z]); }
  // corridor outside the door (dark, below deck): floor, walls, ceiling, one dim cold bulkhead light
  const cor = new THREE.Group(); root.add(cor); box(2.4, 0.05, 7, M.dark, DOORX, -0.025, 7.6, cor); box(0.1, 2.6, 7, M.dark, DOORX - 1.2, 1.3, 7.6, cor); box(0.1, 2.6, 7, M.dark, DOORX + 1.2, 1.3, 7.6, cor); box(2.4, 0.08, 7, M.dark, DOORX, 2.6, 7.6, cor);
  for (let z = 5; z < 11; z += 1.2) { const p = cyl(0.03, 0.03, 7, M.steel, DOORX + 1.05, 2.35, 7.6, cor, 8); p.rotation.x = Math.PI / 2; break; }
  // the door: steel, hinge on its -x edge, stencil on the corridor side
  const doorPivot = new THREE.Group(); doorPivot.position.set(dl, 0, 4.05); root.add(doorPivot);
  const door = box(DOORW, DOORH, 0.07, M.steel, DOORW / 2, DOORH / 2, 0, doorPivot);
  const sten = canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#8f99a1'; g.fillRect(0, 0, w, h); g.fillStyle = '#e9c43c'; g.fillRect(0, 0, w, 18); g.fillRect(0, h - 18, w, 18);
    for (let i = 0; i < w; i += 40) { g.fillStyle = '#1a1c20'; g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 18, 0); g.lineTo(i + 8, 18); g.lineTo(i - 10, 18); g.fill(); g.beginPath(); g.moveTo(i, h - 18); g.lineTo(i + 18, h - 18); g.lineTo(i + 8, h); g.lineTo(i - 10, h); g.fill(); }
    g.fillStyle = '#16181c'; g.font = 'bold 84px monospace'; g.textAlign = 'center'; g.fillText('PROJECT', w / 2, h * 0.47); g.font = 'bold 110px monospace'; g.fillText('300', w / 2, h * 0.86); });
  const sp = K.tagMesh(new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.4), texMat(sten, '#ffffff', '#7c858e'))); sp.position.set(DOORW / 2, 1.5, 0.038); doorPivot.add(sp);
  const hd = box(0.04, 0.22, 0.06, M.dark, DOORW - 0.1, 1.05, 0.07, doorPivot); box(0.04, 0.22, 0.06, M.dark, DOORW - 0.1, 1.05, -0.07, doorPivot);
  for (const y of [0.25, DOORH - 0.25]) box(0.05, 0.14, 0.1, M.dark, 0.0, y, 0, doorPivot);
  // tanks along the back wall: glass (transparent toon), steel base and cap, dried residue at the bottom
  const glass = K.toon('#cfe6ea', '#6f8e94', { edge: 0.7 }); glass.transparent = true; glass.depthWrite = false; glass.uniforms.uAlpha.value = 0.28;
  const tanks = []; [-3.4, -1.9, 2.1, 3.6].forEach((x, i) => { const z = -3.05; cyl(0.5, 0.52, 0.3, M.steel, x, 0.15, z); cyl(0.5, 0.5, 0.16, M.steel, x, 2.38, z); cyl(0.06, 0.06, 0.5, M.steel, x, 2.7, z, root, 10);
    const gl = cyl(0.46, 0.46, 2.0, glass, x, 1.3, z, root, 32); gl.renderOrder = 2; const res = cyl(0.44, 0.44, 0.01, M.rust, x, 0.31, z); res.scale.set(1, 1, 1);
    box(0.3, 0.12, 0.02, M.paper, x, 0.6, z + 0.53); tanks.push({ x, z, glass: gl }); });
  // the chair: steel frame, padded seat and reclined back, arm rests, leather straps open
  const chair = new THREE.Group(); chair.position.copy(CHAIR); root.add(chair);
  box(0.7, 0.08, 0.75, M.pad, 0, 0.62, 0, chair); const back = box(0.66, 1.05, 0.1, M.pad, 0, 1.12, -0.48, chair); back.rotation.x = -0.32; box(0.3, 0.18, 0.12, M.pad, 0, 1.68, -0.66, chair);
  box(0.6, 0.06, 0.62, M.pad, 0, 0.42, 0.62, chair).rotation.x = 0.55; cyl(0.05, 0.08, 0.55, M.steel, 0, 0.3, 0, chair, 12); box(0.7, 0.05, 0.7, M.steel, 0, 0.03, 0, chair);
  for (const s of [-1, 1]) { box(0.1, 0.06, 0.62, M.pad, s * 0.42, 0.85, 0.02, chair); box(0.04, 0.24, 0.04, M.steel, s * 0.42, 0.72, -0.2, chair); box(0.04, 0.24, 0.04, M.steel, s * 0.42, 0.72, 0.25, chair);
    // wrist straps (open, hanging) and ankle straps
    const ws = box(0.13, 0.015, 0.06, M.leather, s * 0.42, 0.89, 0.2, chair); const wh = box(0.015, 0.16, 0.06, M.leather, s * 0.49, 0.8, 0.2, chair); box(0.02, 0.03, 0.03, M.steel, s * 0.49, 0.72, 0.2, chair);
    box(0.16, 0.015, 0.05, M.leather, s * 0.14, 0.47, 0.82, chair).rotation.x = 0.55; box(0.015, 0.14, 0.05, M.leather, s * 0.23, 0.38, 0.84, chair); }
  const chest = box(0.7, 0.02, 0.07, M.leather, 0, 1.25, -0.41, chair); chest.rotation.x = -0.32; const chestH = box(0.015, 0.3, 0.07, M.leather, 0.36, 1.1, -0.36, chair);
  // hoses: from each tank base along the floor to a manifold behind the chair, then one line up to an IV stand beside the arm rest
  const hoseTo = new THREE.Vector3(CHAIR.x, 0.06, CHAIR.z - 0.75);
  tanks.forEach((t, i) => { const a = new THREE.Vector3(t.x, 0.2, t.z + 0.5), b = new THREE.Vector3(t.x, 0.04, t.z + 1.1), c = new THREE.Vector3((t.x + hoseTo.x) / 2, 0.04, hoseTo.z - 0.5 + i * 0.05);
    const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a, b, c, hoseTo.clone().add(new THREE.Vector3((i - 1.5) * 0.06, 0, 0))]), 40, 0.028, 8, false); root.add(K.tagMesh(new THREE.Mesh(tube, M.hose))); });
  box(0.4, 0.12, 0.16, M.steel, hoseTo.x, 0.08, hoseTo.z); const iv = new THREE.Vector3(CHAIR.x - 0.62, 0, CHAIR.z + 0.1); cyl(0.018, 0.018, 1.9, M.steel, iv.x, 0.95, iv.z, root, 8); cyl(0.25, 0.25, 0.03, M.steel, iv.x, 0.02, iv.z, root, 5);
  { const up = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([hoseTo.clone(), new THREE.Vector3(iv.x + 0.1, 0.1, iv.z - 0.5), new THREE.Vector3(iv.x + 0.05, 1.2, iv.z), new THREE.Vector3(CHAIR.x - 0.45, 0.95, CHAIR.z + 0.2)]), 40, 0.012, 6, false); root.add(K.tagMesh(new THREE.Mesh(up, M.hose))); }
  // trolley + tray of used syringes, each with a date label (monthly)
  const trolley = new THREE.Group(); trolley.position.set(TRAY.x, 0, TRAY.z); root.add(trolley); box(0.7, 0.03, 0.5, M.steel, 0, 0.88, 0, trolley); box(0.7, 0.03, 0.5, M.steel, 0, 0.3, 0, trolley);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { cyl(0.012, 0.012, 0.9, M.steel, sx * 0.33, 0.45, sz * 0.23, trolley, 8); cyl(0.03, 0.03, 0.03, M.dark, sx * 0.33, 0.02, sz * 0.23, trolley, 10); }
  const tray = new THREE.Group(); tray.position.set(0, 0.905, 0); trolley.add(tray); box(0.52, 0.012, 0.34, M.steel, 0, 0, 0, tray); for (const s of [-1, 1]) { box(0.52, 0.025, 0.008, M.steel, 0, 0.012, s * 0.17, tray); box(0.008, 0.025, 0.34, M.steel, s * 0.26, 0.012, 0, tray); }
  const months = []; for (let i = 0; i < 14; i++) { const m = 3 + i, y = 16 + Math.floor((m - 1) / 12), mm = ((m - 1) % 12) + 1; months.push(`${String(10 + (i * 7) % 18).padStart(2, '0')}.${String(mm).padStart(2, '0')}.${y}`); }
  const NSY = 12, lab = canvasTex(1024, 128 * 3, (g, w, h) => { g.fillStyle = '#f3f1ea'; g.fillRect(0, 0, w, h); g.fillStyle = '#1d2026'; g.font = 'bold 44px monospace'; g.textAlign = 'center';
    for (let i = 0; i < NSY; i++) { const cx = (i % 4) * w / 4 + w / 8, cy = Math.floor(i / 4) * 128 + 80; g.fillText(months[i], cx, cy); g.fillStyle = '#b8262a'; g.fillRect(cx - 100, cy - 66, 200, 8); g.fillStyle = '#1d2026'; } });
  const labM = texMat(lab, '#ffffff', '#a4abb3'), bar = K.toon('#e9eef0', '#8d979e'), plung = K.toon('#d5dbe0', '#7a838b'), red = K.toon('#7a1a1a', '#3a0a0a'), needle = K.toon('#e8ecef', '#9aa3aa');
  const syringes = []; for (let i = 0; i < NSY; i++) { const s = new THREE.Group(); tray.add(s); const row = Math.floor(i / 4), col = i % 4; s.position.set(-0.19 + col * 0.125 + (r() - 0.5) * 0.02, 0.02, -0.11 + row * 0.11); s.rotation.y = (r() - 0.5) * 0.25 + Math.PI / 2;
    const b = cyl(0.011, 0.011, 0.1, bar, 0, 0, 0, s, 12); b.rotation.z = Math.PI / 2; const res = cyl(0.0105, 0.0105, 0.025, red, -0.035, 0, 0, s, 10); res.rotation.z = Math.PI / 2;
    const p = cyl(0.004, 0.004, 0.06, plung, -0.075, 0, 0, s, 6); p.rotation.z = Math.PI / 2; box(0.004, 0.025, 0.025, plung, -0.105, 0, 0, s); box(0.006, 0.03, 0.006, plung, -0.05, 0, 0, s);
    const n = cyl(0.0012, 0.0012, 0.05, needle, 0.075, 0, 0, s, 4); n.rotation.z = Math.PI / 2;
    const lg = new THREE.PlaneGeometry(0.07, 0.018); const uv = lg.attributes.uv; const u0 = (i % 4) / 4, v0 = 1 - (Math.floor(i / 4) + 1) / 3; for (let k = 0; k < uv.count; k++) uv.setXY(k, u0 + uv.getX(k) / 4, v0 + uv.getY(k) / 3);
    const lm = K.tagMesh(new THREE.Mesh(lg, labM)); lm.rotation.x = -Math.PI / 2; lm.position.set(0.005, 0.0115, 0); s.add(lm); syringes.push(s); }
  // photo wall (-x wall): four photos on a cork strip, each a pinned print; the corner of photo 1 can lift in the vent air
  box(0.03, 0.62, 2.9, K.toon('#a88a62', '#5e4a30'), WALLX + 0.02, PHOTOY, 0); const vent = box(0.04, 0.3, 0.5, M.steel, WALLX + 0.03, 2.55, 0.2); for (let i = 0; i < 5; i++) box(0.05, 0.02, 0.46, M.dark, WALLX + 0.05, 2.43 + i * 0.06, 0.2);
  const photos = SUBJECTS.map((s, i) => { const tex = canvasTex(400, 520, (g, w, h) => drawPortrait(g, w, h, s, opts.stamp !== false)); const W = 0.2, H = 0.26;
    const geo = new THREE.PlaneGeometry(W, H, 6, 8); const m = K.tagMesh(new THREE.Mesh(geo, texMat(tex, '#ffffff', '#9aa6b2'))); m.rotation.y = Math.PI / 2; m.position.set(WALLX + 0.04, PHOTOY + (i % 2 ? -0.02 : 0.015), PHOTOZ[i]); m.rotation.x = (r() - 0.5) * 0.06; root.add(m);
    const pin = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 6), K.toon('#c23b2f', '#5a1712'))); pin.position.set(WALLX + 0.045, m.position.y + H / 2 - 0.02, PHOTOZ[i]); root.add(pin);
    m.userData.base = geo.attributes.position.array.slice(); return { mesh: m, tex, s, W, H }; });
  // lift the lower corner of a photo (vent air): bend the vertices near the corner off the wall
  const lift = (i, a) => { const m = photos[i].mesh, pa = m.geometry.attributes.position, b = m.userData.base, W = photos[i].W, H = photos[i].H;
    for (let k = 0; k < pa.count; k++) { const x = b[k * 3], y = b[k * 3 + 1], w = Math.max(0, (x / W + 0.5) - 0.45) * Math.max(0, (0.5 - y / H) - 0.4) * 4.5; pa.setZ(k, a * w * w * 0.035); } pa.needsUpdate = true; m.geometry.computeVertexNormals(); };
  // lights: six cold point lights under the fixtures (slots 0-5); corridor bulkhead (slot 6)
  const PL = fix.slice(0, 6); PL.forEach((p, i) => { G.uPL.value[i].set(p[0], 1.9, p[2]); G.uPLc.value[i].set(K.hex('#d6e6ff')).multiplyScalar(0.22); G.uPLr.value[i] = 9; });
  G.uPL.value[6].set(DOORX, 2.3, 8); G.uPLc.value[6].set(K.hex('#8fa7c8')).multiplyScalar(0.5); G.uPLr.value[6] = 4.5; G.uNPL.value = 7;
  const base = PL.map((_, i) => G.uPLc.value[i].clone());
  const flick = t => { const s = Math.floor(t * 24), a = K.rnd(s * 7 + 3)(), b = K.rnd(Math.floor(t * 3) * 11)(); return b < 0.25 && a < 0.35 ? 0.62 + a : 1; };
  const update = t => { const f = flick(t); PL.forEach((_, i) => G.uPLc.value[i].copy(base[i]).multiplyScalar(i === 2 ? f : 0.92 + 0.08 * f)); M.tube.uniforms.uEmitCol.value.setScalar(0.8 + 0.2 * f); G.uSunI.value = 0.45 * (0.85 + 0.15 * f); return f; };
  return { root, door, doorPivot, photos, lift, tray, trolley, syringes, chair, tanks, flick, update, M };
}
