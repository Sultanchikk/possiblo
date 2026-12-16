// Tartarus fight and 2D overlay kit (lead, 2026-12-16): moved verbatim from scenes/tartarus_c01.js so every chunk shares one look.
// const FX = tkOverlay(w, h) after the scene's canvas size is set; draw calls go on g after grade(). Contents:
//   S2(v) world -> [x, y, z] screen; PX = w/1280; brackets, impactFrame (2-3 f inverted, radial lines), hitSpark (0.2 s anime spark; hold by fixed age),
//   hitClock(T, contacts, d) hit-stop actor clock, gouges/setGouge floor scrapes, desat, smear, vignette, ring2, ghostHuman, dashedPath, strikeArc, vhs, shake.
function tkOverlay(w, h) {
const eo = u => 1 - (1 - clamp(u, 0, 1)) ** 3;
const S2 = v => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * w, (1 - p.y) / 2 * h, p.z]; };
const PX = w / 1280;
function brackets(x, y, s, a = 1, col = '255,255,255', lw = 3) { g.save(); g.strokeStyle = `rgba(${col},${a})`; g.lineWidth = lw * PX; g.shadowColor = `rgba(${col},${a})`; g.shadowBlur = 8 * PX;
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { g.beginPath(); g.moveTo(x + sx * s, y + sy * s * .55); g.lineTo(x + sx * s, y + sy * s); g.lineTo(x + sx * s * .55, y + sy * s); g.stroke(); } g.restore(); }
function impactFrame(cx, cy, invert = true, seed = 1) {   // black-and-white silhouette frame with radial lines (2-3 frames)
  g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'source-over'; const img = g.getImageData(0, 0, w, h), D = img.data; let mean = 0; for (let i = 0; i < D.length; i += 64) mean += D[i]; mean /= D.length / 64;
  for (let i = 0; i < D.length; i += 4) { const v = D[i] > mean * .78 ? 255 : 0, o = invert ? 255 - v : v; D[i] = D[i + 1] = D[i + 2] = o; }
  g.putImageData(img, 0, 0); const r = rng(seed); g.fillStyle = invert ? '#000' : '#fff';
  for (let k = 0; k < 70; k++) { const a = r() * Math.PI * 2, da = .004 + r() * .012, r0 = (.12 + r() * .25) * w; g.beginPath(); g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a - da) * w * 1.2, cy + Math.sin(a - da) * w * 1.2); g.lineTo(cx + Math.cos(a + da) * w * 1.2, cy + Math.sin(a + da) * w * 1.2); g.fill(); }
  g.restore(); }
// fight contact kit (user 2026-12-16: every hit crisp): a 2D anime hit spark, a hit-stop actor clock, floor gouges
function hitSpark(cx, cy, age, size = 1, seed = 1) {   // white tapered spikes + core with ink edge; 0.2 s life; hold it by passing a fixed age
  if (age < 0 || age > .2) return; const q = age / .2, r = rng(seed), R = 150 * PX * size * (.55 + .45 * eo(q * 2.2)), wd = (1 - q) ** 1.4;
  const spikes = []; for (let k = 0; k < 11; k++) spikes.push([k / 11 * Math.PI * 2 + (r() - .5) * .4, R * (.45 + .75 * r()), .07 + .06 * r()]);
  g.save(); g.lineJoin = 'round';
  for (const pass of [0, 1]) {   // 0: ink underlay, 1: white
    g.fillStyle = pass ? '#ffffff' : '#0E1015';
    for (const [a, L, th] of spikes) { const e = pass ? 0 : 5 * PX, Lq = L * (1 - .25 * q) + e, t2 = th * wd + (pass ? 0 : .02);
      g.beginPath(); g.moveTo(cx + Math.cos(a + 1.57) * R * .16 * wd, cy + Math.sin(a + 1.57) * R * .16 * wd); g.lineTo(cx + Math.cos(a - t2) * Lq * .35, cy + Math.sin(a - t2) * Lq * .35);
      g.lineTo(cx + Math.cos(a) * Lq, cy + Math.sin(a) * Lq); g.lineTo(cx + Math.cos(a + t2) * Lq * .35, cy + Math.sin(a + t2) * Lq * .35); g.lineTo(cx + Math.cos(a - 1.57) * R * .16 * wd, cy + Math.sin(a - 1.57) * R * .16 * wd); g.fill(); }
    const cr = R * .3 * (1 - q * .8) + (pass ? 0 : 5 * PX); g.beginPath(); g.arc(cx, cy, Math.max(cr, 0), 0, 7); g.fill(); }
  g.restore(); }
// actor clock with a hit-stop of d seconds at each contact time (contacts given in actor time)
function hitClock(T, hits, d) { let lag = 0; for (const c of hits) { if (T < c + lag) break; if (T < c + lag + d) return c; lag += d; } return T - lag; }
const gougeM = new THREE.MeshBasicMaterial({ color: hex('#16181f'), transparent: true, opacity: .85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
const gouges = Array.from({ length: 4 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), gougeM); m.visible = false; scene.add(m); return m; });
const setGouge = (m, x0, x1, y, wd = .07) => { m.visible = Math.abs(x1 - x0) > .02; m.position.set((x0 + x1) / 2, y, .007); m.scale.set(Math.abs(x1 - x0), wd, 1); };
function desat(k) { g.save(); g.globalAlpha = k; g.globalCompositeOperation = 'saturation'; g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); g.restore(); }
const tmp = document.createElement('canvas'); tmp.width = w; tmp.height = h; const tg = tmp.getContext('2d');
function smear(dx, dy, n = 8) { if (Math.abs(dx) + Math.abs(dy) < 1) return; tg.clearRect(0, 0, w, h); tg.drawImage(cv, 0, 0); g.save(); for (let i = 1; i <= n; i++) { g.globalAlpha = .5 / i ** .6; g.drawImage(tmp, dx * i / n, dy * i / n); } g.restore(); }
function vignette(k) { if (k <= 0) return; const r = g.createRadialGradient(w / 2, h / 2, h * (.62 - .3 * k), w / 2, h / 2, w * .62); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, `rgba(0,0,0,${.95 * clamp(k, 0, 1)})`); g.fillStyle = r; g.fillRect(0, 0, w, h); }
function ring2(x, y, r, a, lw = 6) { if (a <= 0) return; g.save(); g.strokeStyle = `rgba(255,255,255,${a})`; g.lineWidth = lw * PX; g.shadowColor = '#fff'; g.shadowBlur = 14 * PX; g.beginPath(); g.ellipse(x, y, r, r * .32, 0, 0, 7); g.stroke(); g.restore(); }
function ghostHuman(fx, fy, hh, a) {   // white outline of a standing human of screen height hh with feet at (fx, fy)
  if (a <= 0) return; g.save(); g.strokeStyle = `rgba(255,255,255,${a})`; g.lineWidth = 4 * PX; g.lineJoin = 'round'; g.shadowColor = '#fff'; g.shadowBlur = 4 * PX; const u = hh / 10;
  g.beginPath(); g.arc(fx, fy - 9 * u, u * 1.05, 0, 7); g.stroke();
  g.beginPath(); g.moveTo(fx - .6 * u, fy - 7.8 * u); g.lineTo(fx - 2.1 * u, fy - 7.3 * u); g.lineTo(fx - 2.4 * u, fy - 4.3 * u); g.lineTo(fx - 1.6 * u, fy - 4.4 * u); g.lineTo(fx - 1.4 * u, fy - 6.3 * u); g.lineTo(fx - 1.3 * u, fy - 4.1 * u); g.lineTo(fx - 1.2 * u, fy); g.lineTo(fx - .2 * u, fy); g.lineTo(fx, fy - 3.6 * u);
  g.lineTo(fx + .2 * u, fy); g.lineTo(fx + 1.2 * u, fy); g.lineTo(fx + 1.3 * u, fy - 4.1 * u); g.lineTo(fx + 1.4 * u, fy - 6.3 * u); g.lineTo(fx + 1.6 * u, fy - 4.4 * u); g.lineTo(fx + 2.4 * u, fy - 4.3 * u); g.lineTo(fx + 2.1 * u, fy - 7.3 * u); g.lineTo(fx + .6 * u, fy - 7.8 * u); g.closePath(); g.stroke();
  g.beginPath(); g.moveTo(fx - 3 * u, fy); g.lineTo(fx + 3 * u, fy); g.moveTo(fx + 3.4 * u, fy); g.lineTo(fx + 3.4 * u, fy - 10 * u); g.stroke(); g.restore(); }
function dashedPath(pts, a, prog = 1) { if (a <= 0 || pts.length < 2) return; g.save(); g.strokeStyle = `rgba(255,255,255,${a})`; g.lineWidth = 3 * PX; g.setLineDash([12 * PX, 8 * PX]); g.shadowColor = '#fff'; g.shadowBlur = 8 * PX; g.beginPath(); const n = Math.max(2, Math.round(pts.length * prog)); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < n; i++) g.lineTo(pts[i][0], pts[i][1]); g.stroke();
  const [x1, y1] = pts[n - 1], [x0, y0] = pts[n - 2], an = Math.atan2(y1 - y0, x1 - x0); g.setLineDash([]); g.beginPath(); g.moveTo(x1 + Math.cos(an - 2.6) * 18 * PX, y1 + Math.sin(an - 2.6) * 18 * PX); g.lineTo(x1, y1); g.lineTo(x1 + Math.cos(an + 2.6) * 18 * PX, y1 + Math.sin(an + 2.6) * 18 * PX); g.stroke(); g.restore(); }
function strikeArc(pts, a) { if (a <= 0 || pts.length < 3) return; g.save(); g.lineCap = 'round'; for (let i = 1; i < pts.length; i++) { const u = i / (pts.length - 1); g.strokeStyle = `rgba(255,255,255,${a * u})`; g.lineWidth = (2 + 16 * u) * PX; g.beginPath(); g.moveTo(pts[i - 1][0], pts[i - 1][1]); g.lineTo(pts[i][0], pts[i][1]); g.stroke(); } g.restore(); }
function vhs(k, T) {   // rewind: scan lines, tracking tear, chroma shift
  if (k <= 0) return; tg.clearRect(0, 0, w, h); tg.drawImage(cv, 0, 0); const r = rng(Math.floor(T * 30) + 7);
  g.save(); g.globalAlpha = .55 * k; g.globalCompositeOperation = 'lighter'; g.drawImage(tmp, 6 * PX * k, 0); g.restore();
  for (let i = 0; i < 7; i++) { const y = r() * h, hh = (4 + r() * 26) * PX, dx = (r() - .5) * 90 * PX * k; g.drawImage(tmp, 0, y, w, hh, dx, y, w, hh); }
  g.save(); g.fillStyle = `rgba(0,0,0,${.28 * k})`; for (let y = 0; y < h; y += 4 * PX) g.fillRect(0, y, w, 2 * PX); g.fillStyle = `rgba(255,255,255,${.5 * k})`; const by = (T * 900) % h; g.fillRect(0, by, w, 10 * PX);
  g.font = `700 ${34 * PX}px "DejaVu Sans Mono", monospace`; g.fillStyle = `rgba(255,255,255,${.9 * k})`; g.fillText('◀◀', 40 * PX, 60 * PX); g.restore(); }
// ---------------------------------------------------------------- camera helpers
const shake = (T, amp, f = 1) => V3(amp * (Math.sin(T * 13.1 * f) * .6 + Math.sin(T * 29.3 * f + 1) * .4), amp * .5 * Math.sin(T * 17.7 * f + 2), amp * .7 * (Math.sin(T * 21.1 * f + .5) * .6 + Math.sin(T * 7.3 * f) * .4));
return { S2, PX, brackets, impactFrame, hitSpark, hitClock, gougeM, gouges, setGouge, desat, tmp, tg, smear, vignette, ring2, ghostHuman, dashedPath, strikeArc, vhs, shake };
}
// ---------------------------------------------------------------- 3D ghost outline and paper cut-out (c04, lead 2026-12-16)
// tkGhost(obj, on, col): the film's ghost_outline device on 3D geometry. Bodies write depth only (the background shows through), ink hulls turn
//   white (col), decals hide: only the silhouette line remains. Works inside a normal scene (a ghost passenger) and on a black void (memories).
// tkPaper(obj, on, col): bodies become flat paper white (ink stays), decals hide: the "made of paper" cut-out.
// Both store the originals on the mesh and restore them with on = false; call every frame (pure state per frame).
const TK_DEPTH = new THREE.MeshBasicMaterial({ colorWrite: false }), TK_WHITE = new THREE.Color('#ffffff');
function tkSwap(obj, on, mode, col) {
  obj.traverse(m => { if (!(m.isMesh || m.isInstancedMesh)) return; const U = m.material && m.material.uniforms, hull = !!(U && U.ink && U.w);
    const d = m.userData.gh || (m.userData.gh = { mat: m.material, cs: m.castShadow, ro: m.renderOrder, vis: m.visible, ink: hull ? U.ink.value.clone() : null });
    if (!on) { if (m.userData.ghOn) { m.material = d.mat; m.castShadow = d.cs; m.renderOrder = d.ro; if (hull) U.ink.value.copy(d.ink); if (m.userData.ghHid) m.visible = true; m.userData.ghOn = m.userData.ghHid = false; } return; }
    m.userData.ghOn = true;
    if (hull) { U.ink.value.set(mode === 'ghost' ? col : d.ink); m.renderOrder = 6; return; }
    if (m.material && m.material.transparent && !m.userData.puff) { if (m.visible) { m.visible = false; m.userData.ghHid = true; } return; }
    m.material = mode === 'ghost' ? TK_DEPTH : (m.userData.paperM || (m.userData.paperM = new THREE.MeshBasicMaterial({ color: col }))); m.castShadow = false; m.renderOrder = mode === 'ghost' ? 5 : d.ro; });
}
const tkGhost = (obj, on, col = '#ffffff') => tkSwap(obj, on, 'ghost', col);
const tkPaper = (obj, on, col = '#f4f1ea') => tkSwap(obj, on, 'paper', col);
// 2D helpers for c04+: chalk text in the film's chalk hand (rough white strokes), sweat drops, a paper sheet wipe, a glow pass for ghost scenes
function tkChalk(g, txt, x, y, size, a = 1, rot = 0, prog = 1) {
  if (a <= 0 || prog <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha = a; g.font = `700 ${size}px "DejaVu Sans", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const wd = g.measureText(txt).width; g.beginPath(); g.rect(-wd / 2 - size, -size, (wd + 2 * size) * prog, size * 2); g.clip();
  g.lineJoin = 'round'; g.strokeStyle = 'rgba(14,16,21,.55)'; g.lineWidth = size * .2; g.strokeText(txt, 2, 3); g.strokeStyle = 'rgba(250,250,245,.95)'; g.lineWidth = size * .085; g.strokeText(txt, 0, 0);
  const r = rng(txt.length * 7 + 3); g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 90 * txt.length; i++) { g.fillStyle = `rgba(0,0,0,${r() * .55})`; g.fillRect(-wd / 2 - size * .2 + r() * (wd + size * .4), -size * .6 + r() * size * 1.2, 1 + r() * size * .05, 1 + r() * size * .02); }
  g.restore(); }
function tkSweat(g, x, y, s, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.beginPath(); g.moveTo(0, -s); g.bezierCurveTo(s * .7, -s * .2, s * .6, s * .7, 0, s * .7); g.bezierCurveTo(-s * .6, s * .7, -s * .7, -s * .2, 0, -s); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = Math.max(2, s * .18); g.strokeStyle = '#0E1015'; g.stroke(); g.fillStyle = '#bfe6ff'; g.beginPath(); g.ellipse(-s * .15, s * .2, s * .15, s * .22, 0, 0, 7); g.fill(); g.restore(); }
function tkGlow(g, cv, w, h, k = .8, r = 6) { if (k <= 0) return; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = k; g.filter = `blur(${r}px)`; g.drawImage(cv, 0, 0, w, h); g.filter = 'none'; g.restore(); }
function tkPaperWipe(g, w, h, u, x0, y0, seed = 1) {   // a sheet of paper blows from (x0, y0) to the lens and covers the frame (u 0..1)
  if (u <= 0) return; const e = u * u * (3 - 2 * u), r = rng(seed), cx = lerp(x0, w * .5, e), cy = lerp(y0, h * .5, e), s = lerp(.04, 1.9, e * e) * w, rot = lerp(-.9, .15, e) + Math.sin(u * 9) * .2 * (1 - e);
  g.save(); g.translate(cx, cy); g.rotate(rot); g.scale(1, .72 + .2 * Math.sin(u * 13)); const pts = [[-.5, -.36], [.5, -.4], [.47, .36], [-.48, .39]].map(([a, b]) => [a * s + (r() - .5) * s * .03, b * s]);
  g.beginPath(); pts.forEach(([a, b], i) => i ? g.lineTo(a, b) : g.moveTo(a, b)); g.closePath(); g.fillStyle = '#f6f3ec'; g.fill(); g.lineWidth = Math.max(3, s * .006); g.strokeStyle = '#0E1015'; g.stroke();
  g.strokeStyle = 'rgba(120,130,160,.35)'; g.lineWidth = Math.max(1, s * .002); for (let i = 1; i < 9; i++) { g.beginPath(); g.moveTo(-.45 * s, (-.36 + i * .08) * s); g.lineTo(.45 * s, (-.36 + i * .08) * s); g.stroke(); } g.restore(); }
