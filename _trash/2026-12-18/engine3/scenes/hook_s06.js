// Hook shot 6 (0:11-0:13): insert, extreme close. A pressure gauge on a sub's hull: the needle swings into the red, the glass cracks across.
// Dial face + cracks are drawn on a 2D canvas each frame (CanvasTexture); everything else is toon geometry.
import * as K from '/core/kit.js'; import { FPS } from '/scenes/lib/hookworld.js'; const { THREE } = K;
function dialCanvas() { const c = document.createElement('canvas'); c.width = c.height = 1024; return c; }
const A0 = Math.PI * 1.25, A1 = -Math.PI * 0.25;                               // dial sweep 270°, clockwise from lower-left
const ang = v => A0 + (A1 - A0) * (v / 16);                                    // v in 0..16 (x1000 PSI)
function drawDial(c, crack, seed) {
  const g = c.getContext('2d'), S = 1024, C = S / 2; g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = '#ece3cf'; g.fillRect(0, 0, S, S);
  const grd = g.createRadialGradient(C - 120, C - 160, 50, C, C, 520); grd.addColorStop(0, 'rgba(255,255,255,0.25)'); grd.addColorStop(1, 'rgba(120,100,70,0.25)'); g.fillStyle = grd; g.fillRect(0, 0, S, S);
  g.translate(C, C); g.scale(1, -1);                                          // canvas y down -> math y up
  // red zone 12..16
  g.beginPath(); g.arc(0, 0, 400, ang(12), ang(16), true); g.arc(0, 0, 340, ang(16), ang(12), false); g.closePath(); g.fillStyle = '#c4362c'; g.fill();
  g.beginPath(); g.arc(0, 0, 400, ang(9), ang(12), true); g.arc(0, 0, 370, ang(12), ang(9), false); g.closePath(); g.fillStyle = '#e0a52c'; g.fill();
  g.strokeStyle = '#1d1a18'; g.lineCap = 'round';
  for (let i = 0; i <= 80; i++) { const v = i / 5, a = ang(v), big = i % 5 === 0, r1 = big ? 330 : 365;
    g.lineWidth = big ? 10 : 4; g.beginPath(); g.moveTo(Math.cos(a) * 405, Math.sin(a) * 405); g.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); g.stroke(); }
  g.scale(1, -1); g.fillStyle = '#1d1a18'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 64px Helvetica, Arial, sans-serif';
  for (let v = 0; v <= 16; v += 2) { const a = ang(v); g.fillText(String(v), Math.cos(a) * 270, -Math.sin(a) * 270); }
  g.font = 'bold 44px Helvetica, Arial, sans-serif'; g.fillText('PSI × 1000', 0, 170); g.font = '34px Helvetica, Arial, sans-serif'; g.fillText('HELIX · DSV-2', 0, 225);
  g.beginPath(); g.arc(0, 0, 440, 0, Math.PI * 2); g.lineWidth = 6; g.stroke();
  // cracks in the glass: jagged lines from an impact point, drawn progressively
  if (crack > 0) { let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; const P = [120, -60];
    g.strokeStyle = 'rgba(250,252,255,0.95)'; g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 6;
    for (let k = 0; k < 9; k++) { let a = rnd() * 6.283, x = P[0], y = P[1]; const L = (420 + rnd() * 700) * Math.min(1, crack * (1 + k * 0.15)); let d = 0;
      g.lineWidth = 5 - k * 0.3; g.beginPath(); g.moveTo(x, y);
      while (d < L) { const st = 25 + rnd() * 45; a += (rnd() - 0.5) * 0.9; x += Math.cos(a) * st; y += Math.sin(a) * st; d += st; g.lineTo(x, y); }
      g.stroke(); }
    for (let k = 0; k < 3; k++) { g.lineWidth = 3; g.beginPath(); g.arc(P[0], P[1], 30 + k * 40 * Math.min(1, crack * 2), rnd() * 6, rnd() * 6 + 1.2); g.stroke(); }
    g.shadowBlur = 0; }
}
export async function build(E) {
  const { scene, camera, G, INK, SKY, GLOW, addParticles } = E; const r = K.rnd(66);
  Object.assign(SKY, { under: true, top: K.hex('#0a2436'), deep: K.hex('#03080f'), hor: K.hex('#0d2d42'), glowA: 0, cover: 0 });
  G.uSunL.value.set(-0.55, 0.6, 0.6).normalize(); G.uSunI.value = 1.0; G.uAmb.value = 0.05;
  Object.assign(G, {}); G.uFogCol.value = K.hex('#06141f'); G.uFogStart.value = 6; G.uFogEnd.value = 30; G.uFogMax.value = 1; G.uFogH.value = 1e9;
  G.uPL.value[0].set(-0.8, 1.2, 2.2); G.uPLc.value[0].set(K.hex('#ffe6b8')); G.uPLr.value[0] = 4.2; G.uNPL.value = 1;
  Object.assign(INK, { col: K.hex('#0a0c12'), far: K.hex('#1a2430'), near: 6, farD: 40, width: 1.6 });
  GLOW.amount = 0.35; GLOW.thresh = 0.7;
  const hull = K.toon('#3a4653', '#11171e', { mid: '#222a33', edge: 0.75 }), brass = K.toon('#d9b26a', '#7d5a26', { mid: '#a9843f' }), steel = K.toon('#9aa3ad', '#4a525c'), rust = K.toon('#8a5a3c', '#4a2e20');
  // hull plate with rivets + weld seam, pipe into the gauge
  K.box([0, 0, -0.6], [14, 10, 0.4], hull);
  for (let x = -6; x <= 6; x += 0.7) for (const y of [-2.4, 2.6]) K.sphere([x, y, -0.38], 0.09, steel, [1, 1, 0.5], 10);
  K.box([0, 2.25, -0.4], [14, 0.08, 0.05], rust);
  K.cyl([2.2, -2.6, -0.1], 0.22, 2.0, steel, [0, 0, 1.2], 16); K.cyl([0.9, -1.3, -0.15], 0.25, 0.5, brass, [Math.PI / 2, 0, 0], 16);
  // bezel: thick ring + back case; bolts on the bezel
  const ring = new THREE.TorusGeometry(1.08, 0.12, 16, 64); K.add(ring, brass, K.M4([0, 0, 0.05]));
  K.cyl([0, 0, -0.15], 1.12, 0.4, brass, [Math.PI / 2, 0, 0], 64);
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + 0.2; K.cyl([Math.cos(a) * 1.08, Math.sin(a) * 1.08, 0.16], 0.045, 0.06, steel, [Math.PI / 2, 0, 0], 8); }
  K.flush(scene);
  // dial face (canvas texture)
  const cv = dialCanvas(); const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const face = K.toon('#ffffff', '#ffffff', { uniforms: { uTex: { value: tex } }, decl: 'uniform sampler2D uTex;', surface: 'vec3 tc = texture(uTex, vUv).rgb; lit = tc; shd = tc * 0.72; mid = tc;', fog: false });
  const fm = new THREE.Mesh(new THREE.CircleGeometry(1.0, 64), face); fm.position.z = 0.075; K.tagMesh(fm); scene.add(fm);
  // needle + hub
  const nd = K.toon('#20201f', '#0f0f0f'), red = K.toon('#d43a2e', '#7c1d17');
  const ng = new THREE.Group(); ng.position.z = 0.1; scene.add(ng);
  const needle = new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape([[-0.035, -0.18], [0.035, -0.18], [0.012, 0.82], [-0.012, 0.82]].map(p => new THREE.Vector2(...p))), { depth: 0.02, bevelEnabled: false }), red);
  needle.rotation.z = 0; K.tagMesh(needle); ng.add(needle);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 20), nd); hub.rotation.x = Math.PI / 2; hub.position.z = 0.03; K.tagMesh(hub); ng.add(hub);
  // glass glare: two soft flat streaks (no ink)
  const glare = K.flat('#ffffff', { ink: false }); glare.transparent = true; glare.uniforms.uAlpha.value = 0.07; glare.depthWrite = false;
  for (const [x, w] of [[-0.35, 0.22], [-0.05, 0.08]]) { const gm = new THREE.Mesh(new THREE.PlaneGeometry(w, 2.0), glare); gm.position.set(x, 0.05, 0.12); gm.rotation.z = -0.6; K.tagMesh(gm); scene.add(gm); }
  // floating silt in front of the lens + tiny bubbles squeezed out of the seam
  const NS = 260, S = addParticles(NS, { col: '#6f98aa', soft: 0.6 }), sp = []; for (let i = 0; i < NS; i++) sp.push([(r() - 0.5) * 7, (r() - 0.5) * 4, 0.3 + r() * 2.5, 0.006 + r() * 0.012, r() * 6]);
  const NB = 40, B = addParticles(NB, { col: '#b9dceb', ring: true }), bq = []; for (let i = 0; i < NB; i++) bq.push([-1.0 + (r() - 0.5) * 0.4, 2.25, -0.35, 0.01 + r() * 0.02, r() * 1.2, 0.4 + r() * 0.8]);
  camera.fov = 32; const CR = 54;                                                  // CR = crack frame
  return { frames: 60, update(f) {
    const t = f / FPS; G.uTime.value = t;
    // needle: climbs fast, shivers, slams into the red; at the crack it overshoots and trembles
    let v = 16 * (1 - Math.exp(-t * 1.25)) * 0.86 + Math.sin(t * 37) * 0.08 * Math.min(1, t);
    if (f >= CR) v = 15.4 + Math.sin(f * 2.3) * 0.25;
    ng.rotation.z = ang(v) - Math.PI / 2;
    drawDial(cv, f >= CR - 2 ? Math.min(1, (f - CR + 2) / 4) : 0, 77); tex.needsUpdate = true;
    // camera: slow push-in (reference default), a hard shake at the crack
    const push = 1 - 0.08 * K.ease(f / 59); const sh = f >= CR - 2 && f < CR + 6 ? (CR + 6 - f) / 8 : 0;
    camera.position.set(0.35 + Math.sin(f * 7.1) * 0.06 * sh, -0.1 + Math.cos(f * 5.3) * 0.06 * sh, 4.4 * push); camera.lookAt(0.05, 0, 0);
    camera.rotateZ(0.08 + Math.sin(f * 3.7) * 0.02 * sh);
    for (let i = 0; i < NS; i++) { const q = sp[i]; S.pos[i * 3] = q[0] + Math.sin(t * 0.5 + q[4]) * 0.1; S.pos[i * 3 + 1] = q[1] + t * 0.05; S.pos[i * 3 + 2] = q[2]; S.size[i] = q[3]; S.alpha[i] = 0.5; }
    S.commit();
    for (let i = 0; i < NB; i++) { const q = bq[i], tt = t - q[4]; B.pos[i * 3] = q[0] + Math.sin(tt * 9) * 0.02; B.pos[i * 3 + 1] = q[1] + Math.max(0, tt) * q[5]; B.pos[i * 3 + 2] = q[2] + 0.05; B.size[i] = tt > 0 ? q[3] : 0; B.alpha[i] = 0.8; }
    B.commit();
  } };
}
