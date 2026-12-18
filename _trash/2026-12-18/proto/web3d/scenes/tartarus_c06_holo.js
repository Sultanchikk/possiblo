// tartarus c06: holograms (included by scenes/tartarus_c06.js inside its block, after the sets are built).
// Two places: (1) the workshop projection over Nox's planning table / terminal (manifests, chart, folder, the photo ring, her file),
// (2) hologram_space: a self-lit void far from the sets (HS0 = (0, 200, 0)) for the full-frame maps (allocation memory, delivery map,
// the Broker's ship, the planets) with stars and glitch lines.
// Every function is a pure function of absolute time T (seekable). Materials: additive cyan for light, normal blend for photos
// (a photo of a black face must stay black: additive would erase it).
const HCOL = 0x7ff3ff;
const holoM = (op = .55, col = HCOL) => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false });
const holoL = (op = .9, col = 0xbffaff) => new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
const holoTex = (w2, h2, paint) => { const t = texCanvas(w2, h2, paint); t.colorSpace = THREE.SRGBColorSpace; return t; };
const holoPlane = (tex, w2, h2, op = .9, add2 = true) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w2, h2), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, blending: add2 ? THREE.AdditiveBlending : THREE.NormalBlending })); m.up.set(0, 0, 1); return m; };
const faceTo = (m, eye) => { m.up.set(0, 0, 1); m.lookAt(eye); };   // plane +Z toward the eye, text upright in Z
const HROOT = new THREE.Group(); scene.add(HROOT);
// ------------------------------------------------------------------ manifests: one card texture per cargo, Helix logo, a big stamp word
const CARGO = ['MEDICINE', 'CLEAN ENERGY', 'FARMING MACHINES', 'SEEDS', 'WATER FILTERS', 'MEDICINE', 'FOOD', 'CLEAN ENERGY'];
const cardTex = (word, seed, stamp = null) => holoTex(512, 360, (c, w2, h2) => { const r = rng(seed); c.clearRect(0, 0, w2, h2);
  c.fillStyle = 'rgba(30,90,110,.35)'; c.fillRect(0, 0, w2, h2); c.strokeStyle = 'rgba(190,250,255,.95)'; c.lineWidth = 5; c.strokeRect(4, 4, w2 - 8, h2 - 8);
  c.fillStyle = 'rgba(190,250,255,.95)'; c.font = '700 26px "DejaVu Sans Mono", monospace'; c.fillText('CARGO MANIFEST', 20, 40); c.fillText('No ' + (40000 + Math.floor(r() * 59999)), 300, 40);
  helixLogo(c, w2 - 52, 92, 30, 'rgba(190,250,255,.95)');
  c.fillStyle = 'rgba(190,250,255,.5)'; for (let i = 0; i < 7; i++) c.fillRect(20, 70 + i * 18, 120 + r() * 200, 6);
  c.save(); c.translate(w2 / 2, 250); c.rotate(-.06); c.strokeStyle = 'rgba(255,255,255,.98)'; c.lineWidth = 7; const fs = word.length > 12 ? 44 : 60; c.font = `900 ${fs}px "DejaVu Sans", sans-serif`; c.textAlign = 'center'; const tw = c.measureText(word).width;
  c.strokeRect(-tw / 2 - 18, -fs * .85, tw + 36, fs * 1.2); c.fillStyle = 'rgba(255,255,255,.98)'; c.fillText(word, 0, 0); c.restore();
  if (stamp) { c.save(); c.translate(w2 * .62, 300); c.rotate(-.18); c.strokeStyle = stamp.col; c.fillStyle = stamp.col; c.lineWidth = 8; c.font = '900 52px "DejaVu Sans", sans-serif'; c.textAlign = 'center'; const tw = c.measureText(stamp.t).width; c.strokeRect(-tw / 2 - 14, -50, tw + 28, 66); c.fillText(stamp.t, 0, 0); c.restore(); } });
const CARD_T = CARGO.map((wd, i) => cardTex(wd, 70 + i));
const CARDS = new THREE.Group(); HROOT.add(CARDS);
const cardList = []; for (let i = 0; i < 40; i++) { const m = holoPlane(CARD_T[i % CARD_T.length], .36, .26, .85); m.userData.r = [tkHash01(i * 3 + 1), tkHash01(i * 3 + 2), tkHash01(i * 3 + 3)]; CARDS.add(m); cardList.push(m); }
// a hand-drawn deck shuffle: cards pour out of the terminal (src) and stream right-to-left past a focus point at an accelerating rate
function holoCards(T, o) {
  CARDS.visible = true; const eye = o.eye || cam.position, n = cardList.length, rate = o.rate ?? 1, t = T - o.t0;
  const fwd = o.dir || V3(-1, 0, 0), up = V3(0, 0, 1), side = fwd.clone().cross(up).normalize();
  const clock = .6 * t + .45 * t * t * rate;   // accelerating shuffle
  cardList.forEach((m, i) => { const [a, b, c2] = m.userData.r, ph = (clock * (1.1 + a * .6) + i / n) % 1, burst = clamp(t * 2.2 - i / n * .8, 0, 1);
    const p = o.center.clone().addScaledVector(fwd, (ph - .5) * o.len).addScaledVector(side, (b - .5) * o.depth).add(V3(0, 0, (c2 - .5) * o.height + .05 * Math.sin(t * 3 + i)));
    m.position.copy(o.src.clone().lerp(p, 1 - (1 - burst) ** 3)); m.visible = burst > 0; faceTo(m, eye); m.rotateZ((a - .5) * .5 + Math.sin(ph * 6 + i) * .12);
    m.scale.setScalar(.55 + .35 * b); m.material.opacity = .5 * Math.sin(Math.PI * ph) ** .5 * burst; });
}
// focus cards (the three named ones: MEDICINE, CLEAN ENERGY, FARMING MACHINES) pass close to the lens, one per word cue
const FOCUS = [0, 1, 2].map(i => { const m = holoPlane(CARD_T[i], .56, .4, .95); HROOT.add(m); return m; });
// ------------------------------------------------------------------ the manifest mountain (s007): wire machines, crates and seed sacks over a tiny Earth
const MTN = new THREE.Group(); HROOT.add(MTN); const mtnParts = [];
{ const r = rng(707); for (let i = 0; i < 70; i++) { const k = r(); let G;
    if (k < .35) G = new THREE.BoxGeometry(.12 + r() * .14, .12 + r() * .14, .1 + r() * .12); else if (k < .55) G = new THREE.CylinderGeometry(.05 + r() * .05, .05 + r() * .05, .14 + r() * .12, 10); else if (k < .7) G = new THREE.TorusGeometry(.06 + r() * .05, .02, 6, 14); else if (k < .85) G = new THREE.SphereGeometry(.07 + r() * .04, 10, 6).scale(1, 1, .7); else G = new THREE.ConeGeometry(.08, .2, 8);
    const m = new THREE.Mesh(G, holoM(.04, 0xdfffff)); m.add(new THREE.LineSegments(new THREE.EdgesGeometry(G, 20), holoL(.75, 0xffffff)));
    const lay = Math.sqrt(r()), an = r() * Math.PI * 2, rad = (1 - lay) * .55; m.userData.home = V3(Math.cos(an) * rad, Math.sin(an) * rad * .5, .1 + lay * .8 + r() * .06); m.userData.rot = [r() * 3, r() * 3, r() * 3]; m.userData.d = r(); MTN.add(m); mtnParts.push(m); } }
const MTN_EARTH = new THREE.Mesh(new THREE.SphereGeometry(.07, 20, 12), holoM(.3, 0xffffff)); MTN_EARTH.add(new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.SphereGeometry(.07, 10, 6)), holoL(.7, 0xffffff))); MTN.add(MTN_EARTH); MTN_EARTH.position.set(0, -.15, -.08);
function holoMountain(T, o) { MTN.visible = true; MTN.position.copy(o.at); const t = T - o.t0;
  mtnParts.forEach((m, i) => { const u = clamp(t * 1.6 - m.userData.d * 1.2, 0, 1), drop = o.drop ? clamp((T - o.drop) * 3, 0, 1) : 0; m.visible = u > 0;
    m.position.copy(m.userData.home).multiplyScalar(.2 + .8 * (1 - (1 - u) ** 3)).add(V3(0, 0, -(drop ** 2) * .9)); m.rotation.set(...m.userData.rot); m.scale.setScalar(o.s ?? 1); }); MTN_EARTH.rotation.z = T * .4; }
// ------------------------------------------------------------------ the chart over the terminal (s010): a canvas panel redrawn per frame
const chC = document.createElement('canvas'); chC.width = 768; chC.height = 512; const chT = new THREE.CanvasTexture(chC); chT.colorSpace = THREE.SRGBColorSpace;
const CHART = holoPlane(chT, 1.05, .7, 1); HROOT.add(CHART);
function holoChart(T, o) { CHART.visible = true; CHART.position.copy(o.at); faceTo(CHART, o.face || cam.position); const c = chC.getContext('2d'), u = clamp((T - o.t0) / o.dur, 0, 1), sh = o.shoot != null ? clamp((T - o.shoot) / .35, 0, 1) : 0;
  c.clearRect(0, 0, 768, 512); c.fillStyle = 'rgba(20,80,100,.3)'; c.fillRect(0, 0, 768, 512); c.strokeStyle = 'rgba(190,250,255,.9)'; c.lineWidth = 4; c.strokeRect(3, 3, 762, 506);
  c.strokeStyle = 'rgba(190,250,255,.25)'; c.lineWidth = 2; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(60, 470 - i * 75); c.lineTo(740, 470 - i * 75); c.stroke(); }
  c.strokeStyle = 'rgba(190,250,255,.9)'; c.lineWidth = 4; c.beginPath(); c.moveTo(60, 30); c.lineTo(60, 470); c.lineTo(740, 470); c.stroke();
  c.font = '700 26px "DejaVu Sans Mono", monospace'; c.fillStyle = '#bffaff'; c.fillText('YEAR 1 → 26', 560, 500);
  const pts = (k, f) => { const P2 = []; for (let i = 0; i <= 60; i++) { const x = i / 60; if (x > u) break; P2.push([60 + x * 680, 470 - f(x) * 420 * k]); } return P2; };
  const draw = (P2, col, lw) => { if (P2.length < 2) return; c.strokeStyle = col; c.lineWidth = lw; c.lineJoin = 'round'; c.beginPath(); P2.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); const [x, y] = P2[P2.length - 1]; c.fillStyle = col; c.beginPath(); c.arc(x, y, lw * 1.6, 0, 7); c.fill(); };
  const del = pts(1, x => .08 + .45 * x), price = pts(1, x => .1 + .85 * x ** 2.2);
  draw(del, 'rgba(160,255,230,.95)', 7); if (sh <= 0) draw(price, 'rgba(255,200,110,.98)', 9);
  else { const P2 = price.slice(); const [x0, y0] = P2[P2.length - 1] || [740, 70]; P2.push([x0 + 10, y0 - 900 * sh]); draw(P2, 'rgba(255,200,110,.98)', 9); }
  c.font = '800 30px "DejaVu Sans", sans-serif'; if (del.length) { const [x, y] = del[del.length - 1]; c.fillStyle = 'rgba(160,255,230,.95)'; c.fillText('DELIVERED', Math.min(x - 40, 560), y + 42); }
  if (price.length && sh < .3) { const [x, y] = price[price.length - 1]; c.fillStyle = 'rgba(255,200,110,.98)'; c.fillText('PRICE', Math.min(x - 120, 560), Math.max(40, y - 18)); }
  chT.needsUpdate = true; CHART.material.opacity = (o.op ?? 1) * (1 - .15 * (Math.sin(T * 41) > .8)); }
// ------------------------------------------------------------------ the folder (s011): an icon with its label, then it spills into a grid
const fdC = document.createElement('canvas'); fdC.width = 768; fdC.height = 512; const fdT = new THREE.CanvasTexture(fdC); fdT.colorSpace = THREE.SRGBColorSpace;
const FOLDER = holoPlane(fdT, 1.05, .7, 1); HROOT.add(FOLDER);
function holoFolder(T, o) { FOLDER.visible = true; FOLDER.position.copy(o.at); faceTo(FOLDER, o.face || cam.position); const c = fdC.getContext('2d'), op = o.open != null ? clamp((T - o.open) / .5, 0, 1) : 0, lab = o.label != null ? clamp((T - o.label) / .3, 0, 1) : 0;
  c.clearRect(0, 0, 768, 512); c.fillStyle = 'rgba(20,80,100,.3)'; c.fillRect(0, 0, 768, 512);
  const icon = (x, y, s, hi) => { c.fillStyle = hi ? 'rgba(220,255,255,.95)' : 'rgba(150,230,240,.6)'; c.beginPath(); c.moveTo(x, y + 14 * s); c.lineTo(x + 40 * s, y + 14 * s); c.lineTo(x + 52 * s, y); c.lineTo(x + 120 * s, y); c.lineTo(x + 120 * s, y + 90 * s); c.lineTo(x, y + 90 * s); c.closePath(); c.fill(); };
  for (let i = 0; i < 6; i++) if (i !== 4) icon(40 + (i % 3) * 140, 40 + Math.floor(i / 3) * 120, .75, false);
  c.font = '700 20px "DejaVu Sans Mono", monospace'; c.fillStyle = 'rgba(190,250,255,.7)'; ['MANIFESTS', 'PRICING', 'CONTRACTS', '', 'ROUTES'].forEach((t2, i) => t2 && c.fillText(t2, 40 + (i % 3) * 140, 130 + Math.floor(i / 3) * 120));
  const k = 1 + .25 * Math.sin(T * 6) * (op > 0 ? 0 : 1); if (op <= 0) icon(180 + 140 - 20, 160, 1.1 * k, true); else { c.fillStyle = 'rgba(220,255,255,.95)'; for (let i = 0; i < 48; i++) { const q = clamp(op * 1.6 - i / 48 * .6, 0, 1); if (q <= 0) continue; const gx = 30 + (i % 12) * 60, gy = 300 + Math.floor(i / 12) * 50; c.globalAlpha = q; c.fillRect(gx, gy, 50, 42); c.fillStyle = '#123a44'; c.beginPath(); c.arc(gx + 25, gy + 18, 11, 0, 7); c.fill(); c.fillStyle = 'rgba(220,255,255,.95)'; } c.globalAlpha = 1; }
  if (lab > 0) { c.globalAlpha = lab; c.fillStyle = '#ffffff'; c.font = '900 38px "DejaVu Sans", sans-serif'; c.fillText('BIOLOGICAL MATERIAL:', 40, 290 - (op > 0 ? 40 : 0)); c.fillText('EARTH ORIGIN', 40, 334 - (op > 0 ? 40 : 0)); c.globalAlpha = 1; }
  fdT.needsUpdate = true; }
// ------------------------------------------------------------------ the photo atlas: 64 ID photos (48 Earth people, the old woman = 0, Kael's brother = 49, aliens 50..63)
const PH_W = 256, PH_H = 320, PH = document.createElement('canvas'); PH.width = PH_W * 8; PH.height = PH_H * 8;
{ const c = PH.getContext('2d');
  for (let i = 0; i < 64; i++) { const r = rng(900 + i), x0 = (i % 8) * PH_W, y0 = Math.floor(i / 8) * PH_H; c.save(); c.beginPath(); c.rect(x0, y0, PH_W, PH_H); c.clip(); c.translate(x0, y0);
    const g2 = c.createLinearGradient(0, 0, 0, 240); g2.addColorStop(0, '#4a7a86'); g2.addColorStop(1, '#2a4e58'); c.fillStyle = g2; c.fillRect(0, 0, PH_W, PH_H);
    const cx = 128 + (r() - .5) * 14, alien = i >= 50, old = i < 24 || i === 0;
    // shoulders and coat
    const coat = ['#2c3438', '#3c3428', '#283044', '#443a30', '#30302c'][Math.floor(r() * 5)]; c.fillStyle = coat; c.beginPath(); c.ellipse(cx, 262, 104, 70, 0, Math.PI, 0); c.fill();
    if (i === 0) { c.fillStyle = '#b8323a'; c.beginPath(); c.ellipse(cx, 196, 64, 26, 0, 0, 7); c.fill(); c.fillStyle = '#f1e4cc'; c.fillRect(cx - 60, 188, 120, 5); c.fillRect(cx - 58, 200, 116, 5); c.fillStyle = '#7a1a20'; for (let k = -5; k <= 5; k++) c.fillRect(cx + k * 11 - 1, 176, 2, 40); c.fillStyle = '#b8323a'; c.fillRect(cx + 20, 196, 22, 60); }   // the knitted scarf
    else if (r() < .4) { c.strokeStyle = 'rgba(200,200,190,.6)'; c.lineWidth = 6; c.beginPath(); c.moveTo(cx - 40, 210); c.lineTo(cx, 250); c.lineTo(cx + 40, 210); c.stroke(); }   // collar
    if (alien) { const sp = i % 4; c.fillStyle = ['#5a6070', '#7a8a58', '#a07a6a', '#647487'][sp]; if (sp === 0) { c.beginPath(); for (let k = 0; k < 9; k++) { const a = k / 9 * 7; c.lineTo(cx + Math.cos(a) * (70 + r() * 14), 130 + Math.sin(a) * (66 + r() * 12)); } c.fill(); }
      else if (sp === 1) { c.beginPath(); c.ellipse(cx, 120, 48, 70, 0, 0, 7); c.fill(); c.strokeStyle = c.fillStyle; c.lineWidth = 6; c.beginPath(); c.moveTo(cx - 20, 60); c.lineTo(cx - 50, 10); c.moveTo(cx + 20, 60); c.lineTo(cx + 50, 10); c.stroke(); }
      else if (sp === 2) { c.beginPath(); c.ellipse(cx, 135, 66, 56, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(cx - 60, 110, 26, 12, -.6, 0, 7); c.ellipse(cx + 60, 110, 26, 12, .6, 0, 7); c.fill(); }
      else { c.beginPath(); c.ellipse(cx, 120, 44, 66, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(cx - 40, 110); c.lineTo(cx - 90, 80); c.lineTo(cx - 44, 130); c.moveTo(cx + 40, 110); c.lineTo(cx + 90, 80); c.lineTo(cx + 44, 130); c.fill(); }
      c.fillStyle = '#f4f4ea'; for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(cx + sd * 20, 124, 10, sp === 1 ? 14 : 8, 0, 0, 7); c.fill(); } c.fillStyle = '#101418'; for (const sd of [-1, 1]) { c.beginPath(); c.arc(cx + sd * 20, 126, 4.5, 0, 7); c.fill(); } }
    else if (i === 49) { c.fillStyle = '#6f7f92'; c.beginPath(); c.ellipse(cx, 118, 44, 70, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(cx + 4, 168, 30, 34, 0, 0, 7); c.fill(); c.fillStyle = '#4f5c6c'; c.beginPath(); c.ellipse(cx - 50, 96, 30, 8, -.5, 0, 7); c.ellipse(cx + 50, 96, 30, 8, .5, 0, 7); c.fill();
      c.fillStyle = '#e7c98a'; for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(cx + sd * 18, 116, 9, 6, 0, 0, 7); c.fill(); } c.fillStyle = '#0b0d12'; for (const sd of [-1, 1]) { c.beginPath(); c.arc(cx + sd * 18, 117, 3.5, 0, 7); c.fill(); } }   // Kael's brother: Kael's species, young, no scar
    else { c.fillStyle = '#16151a'; c.beginPath(); c.arc(cx, 128, 64, 0, 7); c.fill();   // a black stickman head (Earth people in this film)
      if (old && r() < .7) { c.fillStyle = '#c9c6c8'; c.beginPath(); c.arc(cx, 112, 66, Math.PI * 1.05, Math.PI * 1.95); c.fill(); if (i === 0) { c.beginPath(); c.arc(cx - 6, 58, 20, 0, 7); c.fill(); } }
      const hat = i === 0 ? -1 : Math.floor(r() * 5); if (hat === 0) { c.fillStyle = '#5a3a2a'; c.beginPath(); c.arc(cx, 98, 66, Math.PI, 0); c.fill(); c.fillRect(cx - 80, 90, 160, 12); } else if (hat === 1) { c.fillStyle = '#3a4a3a'; c.beginPath(); c.arc(cx, 100, 64, Math.PI, 0); c.fill(); c.fillStyle = '#2a382a'; c.fillRect(cx - 66, 88, 132, 16); }
      c.fillStyle = '#f4f4ea'; const ey = 132; for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(cx + sd * 22, ey, 10, 12, 0, 0, 7); c.fill(); } c.fillStyle = '#101418'; for (const sd of [-1, 1]) { c.beginPath(); c.arc(cx + sd * 22 + (r() - .5) * 4, ey + 2, 5, 0, 7); c.fill(); }
      if (old || r() < .3) { c.strokeStyle = 'rgba(230,230,220,.7)'; c.lineWidth = 2; c.beginPath(); c.moveTo(cx - 36, 118); c.lineTo(cx - 10, 116); c.moveTo(cx + 10, 116); c.lineTo(cx + 36, 118); c.stroke(); }
      if (i === 0 || r() < .25) { c.strokeStyle = i === 0 ? '#c8a060' : '#c8ccd4'; c.lineWidth = 3; for (const sd of [-1, 1]) { c.beginPath(); c.arc(cx + sd * 22, ey, 16, 0, 7); c.stroke(); } c.beginPath(); c.moveTo(cx - 6, ey); c.lineTo(cx + 6, ey); c.stroke(); }
      c.strokeStyle = '#f4f4ea'; c.lineWidth = 3; c.beginPath(); c.moveTo(cx - 12, 166); c.lineTo(cx + 12, 166 + (old ? 2 : 0)); c.stroke();
      if (!old && r() < .4) { c.fillStyle = 'rgba(160,160,150,.35)'; for (let k = 0; k < 60; k++) c.fillRect(cx - 34 + r() * 68, 160 + r() * 26, 2, 2); } }   // stubble
    // the record strip: id, tag, next of kin
    c.fillStyle = 'rgba(10,30,36,.88)'; c.fillRect(0, 238, PH_W, 82); c.fillStyle = '#bffaff'; c.font = '700 19px "DejaVu Sans Mono", monospace'; c.fillText('ID ' + (40000 + i * 977 % 59999), 10, 260);
    const tag = alien ? ['ORIGIN: R-7', 'ORIGIN: VESK', 'ORIGIN: TAL', 'ORIGIN: OORN'][i % 4] : i === 49 ? 'ORIGIN: KAEL\'S WORLD' : old ? 'AGE ' + (68 + (i * 7) % 24) : 'NO FIXED ADDRESS'; c.fillStyle = '#ffe08a'; c.fillText(i === 0 ? 'AGE 81' : tag, 10, 284);
    c.fillStyle = '#bffaff'; c.fillText('NEXT OF KIN: —', 10, 308);
    c.strokeStyle = 'rgba(190,250,255,.9)'; c.lineWidth = 6; c.strokeRect(3, 3, PH_W - 6, PH_H - 6);
    c.fillStyle = 'rgba(0,0,0,.12)'; for (let y = 0; y < PH_H; y += 4) c.fillRect(0, y, PH_W, 1.5);   // scanlines
    c.restore(); } }
const PH_TEX = new THREE.CanvasTexture(PH); PH_TEX.colorSpace = THREE.SRGBColorSpace;
const photoGeo = cell => { const G = new THREE.PlaneGeometry(.3, .375), U = G.attributes.uv, cx = cell % 8, cy = Math.floor(cell / 8); for (let i = 0; i < U.count; i++) U.setXY(i, (cx + U.getX(i)) / 8, 1 - (cy + 1 - U.getY(i)) / 8); return G; };
const photoMat = () => new THREE.MeshBasicMaterial({ map: PH_TEX, transparent: true, opacity: .92, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
// the ring of photos that walls in the four (radius 2.1 round the table, 5 rows, 44 columns); RING_ORDER sets the tile-in order (row by row)
const RING = new THREE.Group(); HROOT.add(RING); const ringPh = [], RING_C = 44, RING_R = 5;
for (let row = 0; row < RING_R; row++) for (let col = 0; col < RING_C; col++) { const i = row * RING_C + col, cell = (i * 37 + 5) % 48 === 0 ? 1 : (i * 37 + 5) % 48;
  const m = new THREE.Mesh(photoGeo(cell), photoMat()); const an = col / RING_C * Math.PI * 2; m.position.set(Math.cos(an) * 2.1, Math.sin(an) * 2.1, .75 + row * .42); m.up.set(0, 0, 1); m.lookAt(0, 0, m.position.z); m.userData.k = i; m.userData.an = an; m.userData.row = row; RING.add(m); ringPh.push(m); }
// her photo and file (index: column 33 row 2 is replaced with cell 0; s022 zooms on it)
const HER = ringPh[2 * RING_C + 33]; HER.geometry = photoGeo(0);
// photo ring: n = how many tiles are in (0..1), flick = flicker amount; ringAt = ring centre (world)
function holoRing(T, o) { RING.visible = true; RING.position.copy(o.at); const n = o.n ?? 1, N = ringPh.length;
  ringPh.forEach((m, i) => { const ord = (m.userData.row * RING_C + ((m.userData.k * 7) % RING_C)) / N, q = clamp((n - ord) * 12, 0, 1); m.visible = q > 0;
    const fl = (o.flick || 0) * (Math.sin(T * 31 + i * 1.7) > .93 ? .5 : 0); m.material.opacity = (o.op ?? .9) * q * (1 - fl) * (m === HER && o.her != null ? 1 : (o.dim ?? 1));
    m.scale.setScalar(.6 + .4 * q); }); }
// her file panel (s024): date + red PROCESSED stamp + calendar icon, opens under her photo
const hfC = document.createElement('canvas'); hfC.width = 512; hfC.height = 384; const hfT = new THREE.CanvasTexture(hfC); hfT.colorSpace = THREE.SRGBColorSpace;
const HERFILE = holoPlane(hfT, .5, .375, 1, false); HROOT.add(HERFILE);
function holoHerFile(T, o) { HERFILE.visible = true; const op = clamp((T - o.t0) / .35, 0, 1), st = o.stamp != null ? clamp((T - o.stamp) / .12, 0, 1) : 0;
  HERFILE.position.copy(HER.getWorldPosition(V3())).add(V3(0, 0, -.42 * op)); HERFILE.quaternion.copy(HER.getWorldQuaternion(new THREE.Quaternion())); HERFILE.scale.set(1, Math.max(.01, op), 1);
  const c = hfC.getContext('2d'); c.clearRect(0, 0, 512, 384); c.fillStyle = 'rgba(16,46,54,.92)'; c.fillRect(0, 0, 512, 384); c.strokeStyle = 'rgba(190,250,255,.9)'; c.lineWidth = 5; c.strokeRect(3, 3, 506, 378);
  c.fillStyle = '#bffaff'; c.font = '700 30px "DejaVu Sans Mono", monospace'; c.fillText('INTAKE DATE', 24, 52); c.font = '900 40px "DejaVu Sans Mono", monospace'; c.fillText('ARREST +21 DAYS', 24, 106);
  c.strokeStyle = '#bffaff'; c.lineWidth = 4; c.strokeRect(400, 22, 80, 74); c.fillRect(400, 22, 80, 18); c.font = '700 34px "DejaVu Sans Mono", monospace'; c.fillText('21', 418, 84);
  c.font = '700 28px "DejaVu Sans Mono", monospace'; c.fillText('STATUS:', 24, 180);
  if (st > 0) { const s = 1 + 1.4 * (1 - st) ** 2; c.save(); c.translate(256, 270); c.rotate(-.14); c.scale(s, s); c.globalAlpha = st; c.strokeStyle = '#ff3a32'; c.fillStyle = '#ff3a32'; c.lineWidth = 9; c.font = '900 66px "DejaVu Sans", sans-serif'; c.textAlign = 'center'; c.strokeRect(-200, -60, 400, 84); c.fillText('PROCESSED', 0, 0); c.restore(); }
  hfT.needsUpdate = true; }
// ------------------------------------------------------------------ hologram_space (far void): Earth, lines, towers, ships, planets
const HS0 = V3(0, 200, 0), HSP = new THREE.Group(); scene.add(HSP); HSP.position.copy(HS0);
{ const st = new THREE.BufferGeometry(), P2 = [], r = rng(808); for (let i = 0; i < 900; i++) { const a = r() * Math.PI * 2, b = (r() - .5) * Math.PI, d = 30 + r() * 30; P2.push(Math.cos(a) * Math.cos(b) * d, Math.sin(a) * Math.cos(b) * d, Math.sin(b) * d); }
  st.setAttribute('position', new THREE.Float32BufferAttribute(P2, 3)); const pts = new THREE.Points(st, new THREE.PointsMaterial({ color: 0x9fdfff, size: 2, sizeAttenuation: false, transparent: true, opacity: .55, depthWrite: false })); pts.layers.enable(2); HSP.add(pts); }
const EARTH = new THREE.Group(); HSP.add(EARTH);
const eSph = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 24), holoM(.16)); EARTH.add(eSph); eSph.add(new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.SphereGeometry(1, 20, 12)), holoL(.28)));
const eCont = new THREE.Mesh(new THREE.SphereGeometry(1.01, 40, 24), new THREE.MeshBasicMaterial({ map: texCanvas(512, 256, (c, w2, h2) => { c.clearRect(0, 0, w2, h2); c.fillStyle = 'rgba(200,255,255,.3)'; for (const [x, y, rx, ry] of [[100, 100, 60, 44], [140, 180, 28, 52], [260, 90, 80, 40], [280, 160, 32, 44], [400, 180, 44, 24], [380, 80, 60, 28]]) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); } }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); EARTH.add(eCont);
// cities: warm dots in clusters on the visible side; towers: three tall Helix spires
const CITY = [], TOWERS = [];
const onSph = (lat, lon, r2 = 1) => V3(Math.cos(lat) * Math.cos(lon), Math.cos(lat) * Math.sin(lon), Math.sin(lat)).multiplyScalar(r2);
{ const r = rng(809); for (let k = 0; k < 9; k++) { const la = (r() - .5) * 1.4, lo = -Math.PI / 2 + (r() - .5) * 2; for (let i = 0; i < 14; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(.012, 6, 4), holoM(.95, 0xffe0a0)); d.position.copy(onSph(la + (r() - .5) * .12, lo + (r() - .5) * .14, 1.012)); EARTH.add(d); CITY.push(d); } } }
const logoT = holoTex(256, 256, (c, w2, h2) => { c.clearRect(0, 0, w2, h2); helixLogo(c, 128, 128, 80, '#e9fdff'); });
for (const [la, lo] of [[.5, -1.1], [-.15, -2.0], [.15, -1.55]]) { const tw = new THREE.Group(), base = onSph(la, lo, 1); tw.position.copy(base); tw.quaternion.setFromUnitVectors(V3(0, 0, 1), base.clone().normalize()); EARTH.add(tw);
  const sp = new THREE.Mesh(new THREE.CylinderGeometry(.03, .07, .5, 6).rotateX(Math.PI / 2).translate(0, 0, .25), holoM(.55, 0xffe6a0)); sp.add(new THREE.LineSegments(new THREE.EdgesGeometry(sp.geometry), holoL(.95, 0xfff0c0))); tw.add(sp);
  const lg = holoPlane(logoT, .22, .22, .95); lg.position.set(0, 0, .62); tw.add(lg); tw.userData.logo = lg; TOWERS.push(tw); }
// delivery lines: from ships high above, down toward the cities, then they bend away into the towers
const DLINES = []; { const r = rng(810); for (let i = 0; i < 16; i++) { const tw = TOWERS[i % 3], from = onSph((r() - .5) * 1.2, -Math.PI / 2 + (r() - .5) * 1.6, 2.6), mid = onSph((r() - .5) * .8, -Math.PI / 2 + (r() - .5) * 1.0, 1.25), to = tw.position.clone().multiplyScalar(1.5);
    const cv2 = new THREE.CatmullRomCurve3([from, mid, to]); const ln = new THREE.Line(new THREE.BufferGeometry().setFromPoints(cv2.getPoints(60)), holoL(.8)); EARTH.add(ln); DLINES.push({ ln, cv2 }); } }
const DBEADS = []; for (let i = 0; i < 90; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.018, 6, 4), holoM(.95, 0xdfffff)); EARTH.add(b); DBEADS.push(b); }
// the trickle (s009): one thin line that reaches a crowd of outline people at a city, and the crowd reaching up
const TRK = new THREE.Line(new THREE.BufferGeometry().setFromPoints(new THREE.CatmullRomCurve3([TOWERS[2].position.clone().multiplyScalar(1.5), onSph(-.35, -1.3, 1.15), onSph(-.42, -1.05, 1.02)]).getPoints(40)), holoL(.9, 0xffe0a0)); EARTH.add(TRK);
// allocation memory (s003): white beads from Earth along lines to planets
const APLAN = [], ALINES = [], ABEADS = []; { const r = rng(811); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + r() * .3, p = V3(Math.cos(a) * (2.4 + r() * .8), Math.sin(a) * (1.3 + r() * .5), (r() - .5) * 1.6);
    const pm = new THREE.Mesh(new THREE.SphereGeometry(.1 + r() * .1, 14, 10), holoM(.4, 0xffffff)); pm.add(new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.SphereGeometry(pm.geometry.parameters.radius, 8, 5)), holoL(.6, 0xffffff))); pm.position.copy(p); HSP.add(pm); APLAN.push(pm);
    const cv2 = new THREE.QuadraticBezierCurve3(V3(), p.clone().multiplyScalar(.5).add(V3(0, 0, .6)), p); const ln = new THREE.Line(new THREE.BufferGeometry().setFromPoints(cv2.getPoints(40)), holoL(.7, 0xffffff)); HSP.add(ln); ALINES.push({ ln, cv2 }); } }
const humanBead = new THREE.CapsuleGeometry(.018, .04, 3, 6).rotateX(Math.PI / 2); for (let i = 0; i < 120; i++) { const b = new THREE.Mesh(humanBead, holoM(.95, 0xffffff)); const hd = new THREE.Mesh(new THREE.SphereGeometry(.02, 6, 4), b.material); hd.position.z = .052; b.add(hd); HSP.add(b); ABEADS.push(b); }
const ALLOC_T = holoPlane(holoTex(1024, 160, (c, w2, h2) => { c.clearRect(0, 0, w2, h2); c.fillStyle = '#ffffff'; c.font = '900 92px "DejaVu Sans Mono", monospace'; c.textAlign = 'center'; c.fillText('HUMAN ALLOCATION', w2 / 2, 112); }), 2.4, .375, .95); HSP.add(ALLOC_T);
// the Broker's ship (s018): a long hull with a ramp, tanks of cells riding up a conveyor
const SHIP = new THREE.Group(); HSP.add(SHIP); const TANKS = [];
{ const hull = new THREE.Mesh(new THREE.CylinderGeometry(.5, .7, 3.4, 10, 1).rotateZ(Math.PI / 2), holoM(.12)); hull.add(new THREE.LineSegments(new THREE.EdgesGeometry(hull.geometry, 10), holoL(.9))); hull.position.set(0, 0, 1.2); SHIP.add(hull);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(.5, 1.2, 10).rotateZ(-Math.PI / 2), holoM(.12)); nose.add(new THREE.LineSegments(new THREE.EdgesGeometry(nose.geometry, 10), holoL(.9))); nose.position.set(2.3, 0, 1.2); SHIP.add(nose);
  for (const sd of [-1, 1]) { const wing = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.6, .06), holoM(.1)); wing.add(new THREE.LineSegments(new THREE.EdgesGeometry(wing.geometry), holoL(.8))); wing.position.set(-.6, sd * 1.1, 1.0); wing.rotation.x = sd * .3; SHIP.add(wing); }
  const ramp = new THREE.Mesh(new THREE.BoxGeometry(1.6, .6, .04), holoM(.18)); ramp.add(new THREE.LineSegments(new THREE.EdgesGeometry(ramp.geometry), holoL(.9))); ramp.position.set(-.3, -.95, .5); ramp.rotation.x = -.6; SHIP.add(ramp); SHIP.userData.rampTop = V3(-.3, -.75, .75);
  for (let i = 0; i < 9; i++) { const tk = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .3, 12).rotateX(Math.PI / 2), holoM(.6, 0x9fffc8)); tk.add(new THREE.LineSegments(new THREE.EdgesGeometry(tk.geometry, 20), holoL(.95, 0xdfffe8))); SHIP.add(tk); TANKS.push(tk); } }
// planets of many species (s030): photo clusters at each planet, lines to one Helix logo
const SPEC = new THREE.Group(); HSP.add(SPEC); const SP_PL = [], SP_LN = [], SP_PH = [];
const SP_LOGO = holoPlane(logoT, .9, .9, .95); SPEC.add(SP_LOGO); SP_LOGO.position.set(0, 0, 0);
{ const r = rng(812); for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2 + .3, p = V3(Math.cos(a) * 2.6, Math.sin(a) * .9, Math.sin(a * 1.3) * 1.1 + (i % 2 ? .3 : -.3)); const pm = new THREE.Mesh(new THREE.SphereGeometry(.22, 16, 10), holoM(.3)); pm.add(new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.SphereGeometry(.22, 10, 6)), holoL(.6))); pm.position.copy(p); SPEC.add(pm); SP_PL.push(pm);
    const cv2 = new THREE.QuadraticBezierCurve3(p, p.clone().multiplyScalar(.5).add(V3(0, 0, .5)), V3()); const ln = new THREE.Line(new THREE.BufferGeometry().setFromPoints(cv2.getPoints(40)), holoL(.85)); SPEC.add(ln); SP_LN.push({ ln, cv2 });
    for (let k = 0; k < 4; k++) { const cell = i === 0 && k === 0 ? 0 : i === 3 && k === 1 ? 49 : i % 3 === 0 ? (i * 4 + k) % 48 : 50 + (i * 4 + k) % 14; const m = new THREE.Mesh(photoGeo(cell), photoMat()); m.layers.enable(2); m.scale.setScalar(.8); m.position.copy(p).add(V3((k % 2 - .5) * .3, 0, .4 + Math.floor(k / 2) * .32 + (k % 2) * .03)); SPEC.add(m); SP_PH.push(m); } } }
const HSP_PARTS = { earth: EARTH, alloc: [...APLAN, ...ALINES.map(x => x.ln), ...ABEADS, ALLOC_T], ship: SHIP, spec: SPEC };
function hsShow(mode) { EARTH.visible = mode === 'map' || mode === 'alloc'; for (const m of HSP_PARTS.alloc) m.visible = mode === 'alloc'; SHIP.visible = mode === 'ship'; SPEC.visible = mode === 'spec';
  for (const d of [...CITY, ...TOWERS, ...DLINES.map(x => x.ln), ...DBEADS, TRK]) d.visible = mode === 'map'; eCont.material.color.set(mode === 'alloc' ? 0xffffff : 0xbffaff); }
function hsAlloc(T, o) { hsShow('alloc'); EARTH.rotation.z = T * .3; EARTH.scale.setScalar(.8); const sc = o.scatter || 0;
  ABEADS.forEach((b, i) => { const L = ALINES[i % ALINES.length], u = (T * .28 + i * .113) % 1, p = L.cv2.getPoint(u); const r3 = V3(tkHash01(i) - .5, tkHash01(i + 7) - .5, tkHash01(i + 13) - .5).multiplyScalar(6 * sc * sc); b.position.copy(p).add(r3); b.lookAt(HSP.localToWorld(L.cv2.getPoint(Math.min(1, u + .02)))); b.scale.setScalar(1 - .6 * sc); });
  ALLOC_T.position.set(0, 0, 1.6); faceTo(ALLOC_T, cam.position); ALLOC_T.material.opacity = .95 * (1 - sc); }
function hsMap(T, o) { hsShow('map'); EARTH.rotation.set(0, 0, o.spin ?? 0); EARTH.scale.setScalar(1);
  DBEADS.forEach((b, i) => { const L = DLINES[i % DLINES.length], u = (T * .22 + i * .171) % 1; b.position.copy(L.cv2.getPoint(u)); });
  for (const tw of TOWERS) { tw.userData.logo.material.opacity = .7 + .3 * Math.sin(T * 5); faceTo(tw.userData.logo, cam.position); }
  TRK.material.opacity = .4 + .4 * Math.sin(T * 9); }
function hsShip(T, o) { hsShow('ship'); SHIP.position.set(0, 0, 0); const top = SHIP.userData.rampTop;
  TANKS.forEach((tk, i) => { const u = ((T - o.t0) * .45 + i / TANKS.length) % 1, start = V3(-1.9, -2.6, 0); tk.position.copy(start.clone().lerp(top, ss(u))); tk.visible = u < .96; tk.material.opacity = .5 + .3 * Math.sin(T * 6 + i); }); }
function hsSpec(T, o) { hsShow('spec'); const k = o.k ?? 1; SP_LOGO.material.opacity = .95 * (.75 + .25 * Math.sin(T * 4)); faceTo(SP_LOGO, cam.position);
  SP_LN.forEach((L, i) => { L.ln.geometry.setDrawRange(0, Math.floor(41 * clamp(k * 1.5 - i * .08, 0, 1))); }); SP_PH.forEach(m => faceTo(m, cam.position)); SP_PL.forEach((p, i) => p.rotation.z = T * .3 + i); }
const HOLO_EXTRA = []; function holoHideAll() { for (const o of [CARDS, ...FOCUS, MTN, CHART, FOLDER, RING, HERFILE, ...HOLO_EXTRA]) o.visible = false; }
