// tartarus c01: the hook (film/tartarus/shots/c01.yml, 14 shots, 39.99 s). Lead scene.
// Sets: sets/tartarus_space.js (s001-s002), sets/tartarus_corridor.js (s003-s014). Cast: jumpsuit Kirito, six guards, the Warden,
// three hero prisoners (rock R0, insect I0, four-arm F0) and a crowd of twelve low-LOD runners of the three species.
// Screen direction (shot table): the crowd runs -X (screen left for cameras on -Y looking +Y, toward the hangar); guards march +X;
// Kirito's mark x -4.5 (cell 417 at x -3.02, +Y side), steel door at x -7, the Warden's bay x 2.6..6.4 (-Y), blast door x 8.
// Every shot is a function of absolute time T (seekable, render_par safe). 2D overlays (brackets, impact frames, ghosts, VHS) draw on g after grading.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include characters/kirito_jumpsuit417.js
//#include characters/tartarus_guard.js
//#include characters/warden.js
//#include characters/prisoner_rock.js
//#include characters/prisoner_insect.js
//#include characters/prisoner_fourarm.js
//#include sets/tartarus_corridor.js
//#include sets/tartarus_space.js
//#include scenes/data/sync_tartarus_c01.js
//#include src/audio/AudioSyncDirector.js
//#include src/animation/AnimeLipSyncController.js
//#include src/animation/FaceActing417.js
//#include lib/tartarusVFX417.js
{
const w = globalThis.testFilm ? 960 : W, h = Math.round(w * 9 / 16);
gl.setSize(w, h, false); cv.width = w; cv.height = h; gl.shadowMap.enabled = true;
K_BLIND = false; K_BAND = false; CALM = 1;
// flat 2D anime look (user 2026-12-16): dark ink #0E1015, crisp outlines, rim capped (tkLook), stronger Sobel creases, light grain; set before any material
INKC.set('#0E1015'); anime.outline = .0065; anime.edge = .9; anime.grain = .026; anime.bloom = .4; anime.rim = 1;
// lens: never wider than a 38 deg vertical fov (anime telephoto compression); closer framings keep their longer lens
const lookF = (p, t, lens, roll = 0) => look(p, t, Math.max(lens, 29.4), roll);
const SY = SYNC_TARTARUS_C01, AS = new AudioSyncDirector(SY);
const wt = (word, after = 0) => { const x = SY.words.find(q => q.word.replace(/[^A-Za-z0-9']/g, '').toLowerCase() === word && q.start >= after - 1e-6); return x ? x.start : after; };
const sent = (who, i = 0) => SY.sentences.filter(s => s.speaker === who)[i];
const ss = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, eo = u => 1 - (1 - clamp(u, 0, 1)) ** 3, ei = u => clamp(u, 0, 1) ** 2.4;
const lv = (a, b, u) => a.clone().lerp(b, u);
const SHOTS = SY.shots.map(s => [s.id, s.t0, s.t1]);
// ---------------------------------------------------------------- build
const TS = tartarusSpace(), CB = tartarusCorridor(), grade = compose417(w, h);
const K = kiritoJumpsuit417({ home: [V3(), 0] });
const G = [1, 2, 3, 4, 5, 6].map(i => tartarusGuard417('G' + i, { seed: i }));
const WD = warden417('W');
const R0 = prisonerRock417('R0', { seed: 3, scale: 1.32 }), I0 = prisonerInsect417('I0', { seed: 2, scale: 1.04 }), F0 = prisonerFourarm417('F0', { seed: 4, scale: 1.16 });
const SPEC = [prisonerRock417, prisonerInsect417, prisonerFourarm417];
const CROWD = Array.from({ length: 12 }, (_, i) => SPEC[i % 3]('C' + i, { seed: 10 + i, lod: 'low' }));
const ALL = [K, ...G, WD, R0, I0, F0, ...CROWD];
for (const a of ALL) a.root.traverse(m => { if (m.isMesh && !m.material.transparent && m.material.side !== THREE.BackSide) m.layers.enable(1); });   // Sobel crease lines inside the silhouettes (collars, folds, plates)
const SLASH = [vfxSlash(), vfxSlash()], PUFF = vfxCombo(90, 420), SPK = vfxSparks(500), GLS = vfxGlass(700), paperFx = vfxPaper(w, h);
const KF = new FaceActing417(SY, 'kirito', { director: AS });
const KL = new AnimeLipSyncController(SY, 'kirito', { director: AS, map: LIP_417, emotion: t => KF.emotionAt(t) }); KF.o.lips = KL;
KF.add(13.31, 'normal, level, dash', true).add(19.05, 'closed, level, dash', true).add(19.2, 'normal, sad, dash').add(29.13, 'normal, level, dash', true).add(29.55, 'rage, frown, dash').add(30.63, 'rage, frown, grim', true).add(32.66, 'normal, level, dash', true);
// props made for this chunk: crack decals, the wall dent, the chalk x2, the foreground slab, glass and spark clouds, the backlight beyond the steel door
const makeCrackTex = tapered => texCanvas(512, 512, (c, w2) => { const r = rng(77); c.translate(w2 / 2, w2 / 2); c.strokeStyle = 'rgba(10,8,8,.95)'; c.lineCap = 'round';
  for (let k = 0; k < 9; k++) { let x = 0, y = 0, a = k / 9 * 7 + r() * .4; c.lineWidth = 7; c.beginPath(); c.moveTo(0, 0); for (let j = 0; j < 7; j++) { a += (r() - .5) * .7; x += Math.cos(a) * 32; y += Math.sin(a) * 32; c.lineTo(x, y); if (tapered) { c.stroke(); c.beginPath(); c.moveTo(x, y); } c.lineWidth *= .8; } if (!tapered) c.stroke(); }
  c.strokeStyle = 'rgba(240,240,250,.55)'; c.lineWidth = 2; for (let k = 0; k < 9; k++) { const a = k / 9 * 7; c.beginPath(); c.moveTo(Math.cos(a) * 6, Math.sin(a) * 6); c.lineTo(Math.cos(a) * 60, Math.sin(a) * 60); c.stroke(); }
  c.fillStyle = 'rgba(0,0,0,.7)'; c.beginPath(); c.arc(0, 0, 26, 0, 7); c.fill(); });
const crackM = new THREE.MeshBasicMaterial({ map: makeCrackTex(false), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
const mkCrack = () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), crackM); m.visible = false; scene.add(m); return m; };
const crackA = mkCrack(), crackB = mkCrack(), clashCrack = mkCrack();
clashCrack.material = crackM.clone(); clashCrack.material.map = makeCrackTex(true);
const dent = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), crackM); dent.rotation.set(Math.PI / 2, 0, 0); dent.visible = false; scene.add(dent);
const chalkT = texCanvas(512, 256, (c, w2, h2) => { c.font = '700 190px "DejaVu Sans", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.strokeStyle = 'rgba(250,250,245,.95)'; c.lineWidth = 13; c.lineJoin = 'round'; c.strokeText('×2', w2 / 2, h2 / 2 + 8);
  const r = rng(5); c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(0,0,0,${r() * .6})`; c.fillRect(r() * w2, r() * h2, 2 + r() * 5, 1 + r() * 2); } });
const chalkX2 = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .7), new THREE.MeshBasicMaterial({ map: chalkT, transparent: true, depthWrite: false, toneMapped: false })); chalkX2.visible = false; scene.add(chalkX2);
const slab = new THREE.Mesh(new THREE.BoxGeometry(3, .25, 3), CB.blastDoor.material); slab.visible = false; scene.add(slab);
const back = new THREE.Mesh(new THREE.PlaneGeometry(6, 4.2), new THREE.MeshBasicMaterial({ color: hex('#f4f6ff').multiplyScalar(1.6), toneMapped: false })); back.position.set(-10.5, 0, 2.1); back.rotation.set(Math.PI / 2, -Math.PI / 2, 0); back.layers.enable(2); back.visible = false; scene.add(back);
const cloud = (n, col, size) => { const G2 = new THREE.BufferGeometry(); G2.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); const p = new THREE.Points(G2, new THREE.PointsMaterial({ color: col, size, sizeAttenuation: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); p.layers.enable(2); p.frustumCulled = false; scene.add(p); p.n = n; return p; };
const glass = cloud(900, 0xdfeaff, 2.4), embers = cloud(240, 0xffc070, 3.2);
const setCloud = (p, pts) => { const A = p.geometry.attributes.position; for (let i = 0; i < p.n; i++) { const q = pts[i]; if (q) A.setXYZ(i, q.x, q.y, q.z); else A.setXYZ(i, 0, 0, -50); } A.needsUpdate = true; p.visible = pts.length > 0; };
// ---------------------------------------------------------------- per-shot actor helpers
const use = (a, x, y, yaw, keys) => { a.root.visible = true; a.root.position.set(x, y, 0); a.root.rotation.set(0, 0, 0); HOME[a.id][1] = yaw; KEYS[a.id] = keys; a.used = true; };
const runK = (t0, n, stride = 1.5, dt = .17, base = {}, side = 0) => tkRun(t0 - dt, -stride * .5, n + 1, stride, dt, base, side);
const runPos = (a, t0, stride = 1.5, dt = .17) => (T) => Math.max(0, T - t0) * stride * .5 / dt * a.scale;   // metres travelled (world) along the home yaw
const marchBase = { hz: .9, RH: [.1, -.27, .8], cR: .8, LH: [.04, .25, .72] };
const march = (t0, n, step = .56, dt = .5) => [[t0, tkAt(0, marchBase)], ...tkWalk(t0, 0, n, step, dt, marchBase, .12, .12)];
const GUARD_IDLE = tkAt(0, { hz: .9, RH: [.14, -.26, .86], LH: [.16, .2, .86], cL: .5, cR: .8, idle: 1 });
// crowd lanes for a shot: [actor, x, y, yaw, t0, stride, dt]
function crowdRun(list, T, period = 0) { for (let [a, x, y, yaw, t0, stride = 1.5, dt = .17, n = 40] of list) { if (period) t0 += Math.max(0, Math.floor((T - t0) / period)) * period; use(a, x, y, yaw, runK(t0, n, stride, dt)); a.root.visible = T >= t0 - .01; a.buzz = 1; a.face = 'normal, raised, shout'; } }
// ---------------------------------------------------------------- 2D overlay helpers (on g, after grading)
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
// ---------------------------------------------------------------- shots: each returns { set, speed, after(T) } and sets actors and camera
const SH = {};
// s001: deep space push-in; ghost rings; pod out of the hangar; turret kill; debris into the lens (particle wipe)
SH.c01_s001 = (T, u) => {
  const e = ss(u / 2.03), cp = lv(V3(-13, -78, 7.5), V3(-6.5, -54, 5.2), e), ctg = lv(V3(18, 0, 2), V3(10.5, 0, 1.2), e);
  lookF(cp, ctg, 30 + 2 * e);
  TS.update(T, { ghost: .85 * ss(u / .3) * ss((1.25 - u) / .3) });
  const n = V3(Math.cos(TS.aH), Math.sin(TS.aH), 0), m0 = TS.onBand(TS.aH, -.2, .4), tl = 1.1, th = 1.42;
  const podAt = q => m0.clone().addScaledVector(n, (q - tl) * 15).add(V3(0, 0, (q - tl) * 1.5));
  TS.pod.visible = u > tl && u < th; if (TS.pod.visible) { TS.pod.position.copy(podAt(u)); TS.pod.quaternion.setFromUnitVectors(V3(1, 0, 0), n); }
  const blast = podAt(th), muz = TS.muzzle.getWorldPosition(V3());
  TS.turretHead.rotation.z = -.4 * ss((u - .9) / .4);
  TS.beam.visible = u > th - .07 && u < th + .03; if (TS.beam.visible) { const d = blast.clone().sub(muz); TS.beam.position.copy(muz).addScaledVector(d, .5); TS.beam.scale.set(1, d.length(), 1); TS.beam.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); }
  TS.muzzle.scale.setScalar(u > th - .08 && u < th ? 2.5 : 0);
  TS.flash.visible = u >= th && u < th + .35; if (TS.flash.visible) { TS.flash.position.copy(blast); TS.flash.scale.setScalar(14 * (1 - (u - th) / .35) ** .5); }
  const R = rng(21), sp = [];
  TS.debris.forEach((D, i) => { D.m.visible = u > th; if (!D.m.visible) return; const q = u - th, wipe = ss((u - 1.62) / .41) ** 1.6;
    const free = blast.clone().addScaledVector(D.v, q * (5 + 3 * D.ph)); const fwd = V3(0, 0, -1).applyQuaternion(cam.quaternion), right = V3(1, 0, 0).applyQuaternion(cam.quaternion), up = V3(0, 1, 0).applyQuaternion(cam.quaternion);
    const near = cp.clone().addScaledVector(fwd, i === 0 ? .55 : 1.2 + D.ph * 2).addScaledVector(right, i === 0 ? 0 : (D.v.x) * 2.2).addScaledVector(up, i === 0 ? 0 : D.v.z * 1.3);
    D.m.position.copy(free.lerp(near, wipe)); D.m.rotation.set(D.spin.x * q, D.spin.y * q, D.spin.z * q); D.m.scale.setScalar(1 + (i === 0 ? 1.5 : .4) * wipe); D.fire.material.opacity = .9 * (1 - .4 * q);
    for (let k = 0; k < 12; k++) sp.push(blast.clone().addScaledVector(V3(R() - .5, R() - .5, R() - .5).normalize(), q * (6 + R() * 10))); });
  TS.sparks.visible = false;
  if (u > th) { PUFF.clump(u - th, blast, { count: 14, r: 2.6, size: 1.1, life: .9, fire: 1, seed: 5 }); SPK.emit(u - th, blast, { count: 160, speed: 12, cone: 1.2, life: 1.0, g: 0, streak: .05, seed: 6 });
    TS.debris.forEach((D, i) => { if (!D.m.visible || i === 0) return; const q = u - th; if (q > .5) return; const pts = []; for (let k = 8; k >= 0; k--) pts.push(blast.clone().addScaledVector(D.v, Math.max(0, q - k * .03) * (5 + 3 * D.ph))); PUFF.trail(pts, D.s * 2.2, 1); }); }
  return { set: 'space', speed: u > 1.62 && u < 1.92 ? .9 * Math.sin(Math.PI * (u - 1.62) / .3) : 0 };
};
// s002: among the debris along the hull; the hangar door jerks and slams; spark fountain; whip pan with the biggest chunk into a lit round window
SH.c01_s002 = (T, u) => {
  const n = V3(Math.cos(TS.aH), Math.sin(TS.aH), 0), wp = .52, wk = ss((u - wp) / .3);
  const cp0 = TS.onBand(TS.aH + .14 - u * .02, .7, 3.2), tg0 = TS.onBand(TS.aH + .02, -.2, 0), por = TS.porthole.position.clone(), pn = V3(Math.cos(TS.aH + .33), Math.sin(TS.aH + .33), 0);
  const cp = lv(cp0, por.clone().addScaledVector(pn, .95).add(V3(0, 0, .02)), wk), tgt = lv(tg0, por, ss((u - wp) / .16));
  lookF(cp.add(shake(T, .03)), tgt, 26 + 6 * wk);
  TS.update(T, { door: u < .1 ? 0 : u < .18 ? eo((u - .1) / .08) : u < .32 ? 1 : u < .36 ? 1 - ei((u - .32) / .04) : 0 });
  for (const x of [TS.pod, TS.flash, TS.beam]) x.visible = false;
  const fwd = V3(0, 0, -1).applyQuaternion(cam.quaternion), right = V3(1, 0, 0).applyQuaternion(cam.quaternion), up = V3(0, 1, 0).applyQuaternion(cam.quaternion);
  TS.debris.forEach((D, i) => { D.m.visible = i < 9; if (!D.m.visible) return; const q = T;
    if (i === 0) { const p0 = cp0.clone().addScaledVector(V3(0, 0, -1), 0).add(V3(0, 0, 0)), a = TS.onBand(TS.aH + .1, .4, 1.6), b = por.clone().addScaledVector(pn, .1);
      D.m.position.copy(u < wp ? a.clone().addScaledVector(V3(-Math.sin(TS.aH), Math.cos(TS.aH), 0), (u - wp) * 3) : lv(a, b, ei((u - wp) / .26))); D.m.scale.setScalar(1.2); }
    else D.m.position.copy(cp0.clone().addScaledVector(V3(0, 0, 0), 0).add(V3(0, 0, 0))).addScaledVector(n, -1.5 - D.ph * 1.5).addScaledVector(V3(-Math.sin(TS.aH), Math.cos(TS.aH), 0), -2.5 + 6 * u + D.v.x * 2).add(V3(0, 0, D.v.z * 1.6));
    D.m.rotation.set(D.spin.x * q, D.spin.y * q, D.spin.z * q); D.fire.material.opacity = .8; });
  const R = rng(5), sp = [], pp = TS.panel.position, pnN = n.clone().add(V3(0, 0, .4)).normalize();
  for (let i = 0; i < TS.NSP; i++) { const age = ((u * 1.0 + R()) % .5) / .5 * .5, v = pnN.clone().add(V3(R() - .5, R() - .5, R() - .5).multiplyScalar(.9)).normalize().multiplyScalar(3 + R() * 3);
    sp.push(pp.clone().addScaledVector(v, age).add(V3(0, 0, -4.9 * age * age))); }
  TS.sparks.visible = false; SPK.emit(u + .6, pp, { count: 220, speed: 4.5, dir: pnN, cone: .35, life: .55, spread: 1.4, g: 0, streak: .05, seed: 7 });
  PUFF.trail([pp.clone(), pp.clone().addScaledVector(pnN, .6), pp.clone().addScaledVector(pnN, 1.3)], .9, .2);
  return { set: 'space', speed: u > wp && u < wp + .3 ? .7 * Math.sin(Math.PI * (u - wp) / .3) : 0, after: () => smear(-160 * PX * Math.sin(Math.PI * clamp((u - wp) / .3, 0, 1)), 0, 10) };
};
// s003: one-point corridor, handheld; the crowd stampedes at the lens; four-arm shoves an insect; CELLS OPEN rolls to 14,000 on "prisoners"; tilt cut down
SH.c01_s003 = (T, u) => {
  const t0 = 2.87, tp = wt('prisoners'), tilt = ss((u - 1.42) / .25);
  const cp = V3(-3.2, .25, 1.72).add(shake(T, .035)), tgt = V3(30, 0, 2.55 - 30 * ei(tilt));
  lookF(cp, tgt, 30 - 4 * tilt);
  const roll = T < t0 + .3 ? 13998 : T < tp ? 13999 : 14000; CB.counter(roll, 1);
  const lanes = [-2.2, -1.5, -.75, .8, 1.55, 2.25, -1.9, 1.9, -.9, .95, -2.4, 2.4];
  crowdRun(CROWD.map((a, i) => [a, 2.5 + i * 1.15 + (i % 2) * .5, lanes[i], Math.PI, t0 - .4 - (i % 4) * .05, 1.6, .16]), T);
  use(F0, 3.2, -.95, Math.PI, runK(t0 - .3, 30, 1.6, .16)); use(I0, 2.2, -.35, Math.PI, runK(t0 - .35, 30, 1.7, .15));
  const ts = t0 + .75;   // the shove: F0's upper right arm out, I0 lurches toward the wall
  for (const k of KEYS.F0) if (k[0] > ts - .1 && k[0] < ts + .3) k[1] = { ...k[1], RH: [.5, -.35, 1.2], cR: .2, twist: .35 };
  for (const k of KEYS.I0) if (k[0] > ts) k[1] = { ...k[1], hy: k[1].hy + .5 * clamp((k[0] - ts) / .3, 0, 1), roll: -.25 };
  F0.face = 'rage, frown, zigzag'; I0.face = 'normal, raised, o'; I0.buzz = 1;
  CB.alarm(T, cp.x);
  return { set: 'corridor', speed: .6 * tilt * (1 - tilt) * 4, after: () => smear(0, -220 * PX * tilt * (1 - tilt) * 4, 10) };
};
// s004: floor-level river of legs; the rock stamps a star crack on "burned"; track right->left to OWNED 2 PLANETS; the poster tears into the lens
SH.c01_s004 = (T, u) => {
  const t0 = 4.54, tb = wt('burned'), t2 = 6.19, tear = 7.42;
  const tr = ss((T - (t2 + .1)) / 1.0), cx = .55 - 2.45 * tr;
  const cp = V3(cx, -.95, .26).add(shake(T, .012 + .03 * Math.max(0, 1 - Math.abs(T - tb) / .25))), tgt = V3(cx - .1, 3, 1.25);
  lookF(cp, tgt, 24);
  // R0 stamps: a contact lands at tb under the BURNED poster (x .38 + .3)
  const st = 1.6, dt = .2, kSt = 8, xr = .68 + kSt * st * .5 * R0.scale;
  use(R0, xr, 1.55, Math.PI, runK(tb - kSt * dt, 40, st, dt, { hz: .74 })); R0.face = 'rage, frown, grim';
  const Jr = rig('R0', tb); R0.root.updateMatrixWorld(true); const foot = R0.root.localToWorld((Jr.anL.z < Jr.anR.z ? Jr.anL : Jr.anR).clone());
  crackA.visible = T >= tb; crackA.position.set(foot.x, foot.y, .006); crackA.scale.setScalar(.9 * eo((T - tb) / .08));
  const lanes = [2.2, 1.0, 2.5, 1.9, .7, 2.35, 1.3, 2.1, .9, 1.7, 2.45, 1.15];
  crowdRun(CROWD.map((a, i) => [a, 3.2 + (i % 4) * .9, lanes[i], Math.PI, t0 - .5 + i * .2, 1.7, .16]), T, 2.4);
  use(I0, 4.4, 2.0, Math.PI, runK(t2 - .2, 30, 1.7, .15)); I0.face = 'normal, raised, o'; I0.buzz = 1;
  F0.root.visible = false;
  // the OWNED poster tears at `tear`, flutters toward the lens
  const P = CB.posterBug; P.userData.home ||= { p: P.position.clone(), r: P.rotation.clone() };
  if (T < tear) { P.position.copy(P.userData.home.p); P.rotation.copy(P.userData.home.r); }
  else { const q = (T - tear) / (8.12 - tear), dest = cp.clone().add(V3(0, 0, 0)).addScaledVector(V3(0, 0, -1).applyQuaternion(cam.quaternion), .22);
    P.position.copy(lv(P.userData.home.p.clone().add(V3(-.6 * q, -.4 * q, .25 * Math.sin(q * 6))), dest, ei(q))); P.quaternion.copy(cam.quaternion); P.rotateZ(.6 * Math.sin(q * 9) * (1 - q)); P.rotateX(.4 * Math.sin(q * 7 + 1) * (1 - q)); }
  CB.alarm(T, cx);
  PUFF.burst(T - tb, V3(foot.x, foot.y, 0), { count: 10, r0: .1, r1: .7, size: .2, life: .6, up: .1, seed: 4 });
  return { set: 'corridor', speed: 0, after: () => { if (T > tear + .45) { const k = ss((T - tear - .45) / .2); g.save(); g.globalAlpha = k; g.drawImage(P.material.map.image, -w * .05, -h * .4, w * 1.1, h * 1.8); g.restore(); } } };
};
// s005: the squad marches +X through the stampede; visors bracket; four-arm hands-up gag; brackets converge on "one human"; whip pan right
SH.c01_s005 = (T, u) => {
  const t0 = 8.12, tg = wt('ignoring', t0), to = wt('one', t0), te = 13.31, sx = -15.5 + (T - t0) * .56 / .5 * 1.12;
  const whip = ss((T - 13.02) / .29);
  const cp = V3(sx + 3.6, -2.55, 1.5).add(shake(T, .015)), tgt = V3(sx + .2 + 9 * ei(whip), .35 + 1 * whip, 1.62);
  lookF(cp, tgt, 28);
  const slots = [[0, -.9], [0, 0], [0, .9], [-1.2, -.9], [-1.2, 0], [-1.2, .9]];
  G.forEach((a, i) => { const [dx, dy] = slots[i]; use(a, -15.5 + dx, dy, 0, march(t0 - .5 - (i % 2) * .05, 14)); const turn = ss((T - to) / .35);
    for (const k of KEYS[a.id]) if (k[0] > to) k[1] = { ...k[1], hyw: -Math.sign(dy) * .14, hp: -.04 }; a.visor = { lock: .6 + .4 * turn, aim: [0, 0], scan: 0, on: 1 }; a.batonVisible = true; });
  const lanes = [-2.3, 2.3, -2.0, 1.9, 2.5, -2.45, 1.6, -1.7, 2.1, -2.2, 2.4, 1.8];
  crowdRun(CROWD.map((a, i) => [a, -4 + (i % 3) * .8, lanes[i], Math.PI, t0 - .8 + i * .3, 1.6, .16]), T, 3.6);
  // F0 runs down the -Y lane, meets the squad on "ignoring", freezes with all four hands up, then bolts on
  const tStop = tg - .05, base = { hz: .9 };
  const run1 = runK(t0 - .2, Math.floor((tStop - (t0 - .2)) / .16), 1.6, .16), last = run1[run1.length - 1][1];
  const hx = last.hx, up = tkAt(hx + .15, { hz: .95, lean: -.18, hp: .2, LH: [.12, .34, 1.62], RH: [.12, -.34, 1.62], L2H: [.1, .5, 1.25], R2H: [.1, -.5, 1.25], cL: .1, cR: .1, idle: 1 });
  const fk = [...run1, [tStop + .12, up, 'snap'], [tg + .85, { ...up, hz: .93 }], [tg + 1.0, tkAt(hx + .3, { hz: .82, lean: .3 })], ...runK(tg + 1.0, 30, 1.6, .16).map(([t, p, e]) => [t, { ...p, hx: p.hx + hx + .3, LF: [p.LF[0] + hx + .3, p.LF[1]], RF: [p.RF[0] + hx + .3, p.RF[1]] }, e])];
  use(F0, -11.3 + (tStop - (t0 - .2)) * 1.6 * .5 / .16 * F0.scale, -1.75, Math.PI, fk); F0.face = T > tStop && T < tg + 1 ? 'wide, raised, o' : 'normal, raised, shout';
  I0.root.visible = false; R0.root.visible = false;
  CB.alarm(T, sx);
  return { set: 'corridor', speed: .5 * whip, after: () => {
    const conv = ss((T - to) / (te - .2 - to)), dest = [w * 1.15, h * .44];
    G.forEach((a, i) => { if (!a.W) return; const v = S2(a.W.hc.clone().add(V3(.15, 0, 0))); if (v[2] > 1) return; const s = 22 * PX * (1 - .4 * conv);
      const x = lerp(v[0], dest[0], conv), y = lerp(v[1], dest[1], conv);
      if (conv > 0) { g.save(); g.strokeStyle = `rgba(255,255,255,${.35 * conv})`; g.lineWidth = 1.5 * PX; g.setLineDash([6 * PX, 6 * PX]); g.beginPath(); g.moveTo(v[0], v[1]); g.lineTo(dest[0], dest[1]); g.stroke(); g.restore(); }
      brackets(x, y, s, .95); });
    smear(260 * PX * Math.sin(Math.PI * whip) * (whip > 0 ? 1 : 0), 0, 10);
    if (T < t0 + .28) { const k = ss((T - t0) / .28); const im = CB.posterBug.material.map.image; g.drawImage(im, -w * .05 - k * w * 1.2, -h * .4, w * 1.1, h * 1.8); } } };
};
// s006: from behind; "417" on the back; brackets snap onto it on "You."; the strobe holds one red flash; a baton swing enters frame left (motion cut)
SH.c01_s006 = (T, u) => {
  const t0 = 13.31, ty = 13.31;
  lookF(V3(-6.15, -.42, 1.42), V3(-4.35, .02, 1.18), 38);
  use(K, -4.5, 0, 0, [[0, tkAt(0, { hz: .9, LH: [.02, .23, .7], RH: [.02, -.23, .7] })]]); K.screenFace = null;
  const lanes = [-2.3, 2.2, -1.5, 1.4, -2.4, 2.4, -1.2, 1.7, -2.0, 1.1, 2.6, -2.6];
  crowdRun(CROWD.map((a, i) => [a, 4 + (i % 3) * .7, lanes[i], Math.PI, t0 - 1.6 + i * .18, 1.6, .16]), T, 2.2);
  use(G[0], -5.9, -.75, 0, [[0, GUARD_IDLE], [14.55, tkAt(0, { hz: .88, RH: [-.2, -.3, 1.85], cR: .9, lean: -.1, twist: .4 })], [14.81, tkAt(.15, { hz: .84, RH: [.55, -.1, 1.25], cR: .9, lean: .25, twist: -.35 }), 'snap']]);
  G[0].visor = { lock: 1, on: 1 }; G[0].stun = 1;
  const hold = T < ty + .5 ? .95 : undefined;
  CB.alarm(T, -4.5, { hold });
  return { set: 'corridor', speed: 0, after: () => {
    const b = S2(K.W.hip.clone().add(ap(K.W.Mc, -.17, 0, .34))), k = ss((T - ty) / .22);
    for (let i = 0; i < 6; i++) { const sx = -60 * PX, sy = h * (.2 + i * .12); brackets(lerp(sx, b[0], k), lerp(sy, b[1], k), (30 - 8 * k) * PX, 1); }
    if (k >= 1) { const pulse = 1 - ss((T - ty - .22) / .4); brackets(b[0], b[1], (26 + 40 * pulse) * PX, pulse * .8); } } };
};
// Broken brush strokes on ones, with clear space around the hand.
function strikeInk(p, age, seed, scale = 1) {
  const f = Math.floor(age * 30);
  if (f < 0 || f >= 4) return;
  const r = rng(seed * 83 + f), k = PX * scale;
  g.save(); g.translate(p[0], p[1]); g.scale(k, k);
  for (let i = 0; i < 15; i++) {
    const x = 65 + f * 29 + r() * 58, l = (55 + r() * 165) * (1 - f * .19), b = 3 + r() * 9;
    g.save(); g.rotate((i + r() * .75) * Math.PI * 2 / 15);
    g.fillStyle = i % 3 === 0 ? '#0E1015' : '#fff9e6';
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x + .39*l, -b); g.lineTo(x + .34*l, -b*.32);
    g.lineTo(x + l, -b*1.6); g.lineTo(x + .47*l, b*.35); g.lineTo(x + .51*l, -b*.22); g.fill();
    g.fillRect(x + l + 6, -b*1.8, l*.09, 2); g.restore();
  }
  g.restore();
}
const kick417 = d => d < 0 || d >= .3 ? 0 : Math.exp(-14 * d);
// s007: three cuts, one hit each, camera orbiting a quarter turn per cut
SH.c01_s007 = (T, u) => {
  const t0 = 14.81, cA = t0 + 1.2, cB = t0 + 2.6;
  const lanes = [-2.6, 2.6, -2.4, 2.5]; if (T >= cB) crowdRun(CROWD.slice(0, 4).map((a, i) => [a, 2 + i * .8, lanes[i], Math.PI, t0 - .5 + i * .45, 1.6, .16]), T, 1.8);
  const kStand = tkAt(0, { hz: .88, LH: [.12, .2, .95], RH: [.12, -.2, .95], cL: .7, cR: .7, idle: 1 });
  if (T < cA) {   // (a) speed insert on the baton, then the swing passes over the ducked head
    const td = t0 + .52;
    use(K, -4.5, 0, 0, [[0, kStand], [td - .1, kStand], [td, tkAt(.05, { hz: .55, lean: .55, hp: .3, LH: [.25, .18, .8], RH: [.25, -.18, .8], LF: [.2, .16], RF: [-.15, -.14], cL: .8, cR: .8 }), 'snap'], [td + .45, tkAt(.05, { hz: .6, lean: .45, LH: [.25, .18, .85], RH: [.25, -.18, .85], LF: [.2, .16], RF: [-.15, -.14], cL: .8, cR: .8 })], [td + .7, tkAtYaw(0, Math.PI * .9, { hz: .82, LH: [.2, .2, 1.0], RH: [.25, -.2, 1.05], cL: .7, cR: .7 }), 'out']]);
    use(G[0], -5.4, -.15, 0, [[0, tkAt(0, { hz: .88, RH: [-.25, -.25, 1.9], cR: .9, lean: -.15, twist: .45 })], [td - .05, tkAt(0, { hz: .88, RH: [-.2, -.3, 1.95], cR: .9, lean: -.1, twist: .5 })], [td + .12, tkAt(.3, { hz: .8, RH: [.75, .25, 1.35], cR: .9, lean: .35, twist: -.6, LF: [.45, .12] }), 'snap'], [td + .7, tkAt(.35, { hz: .82, RH: [.6, .35, 1.0], cR: .9, lean: .25, twist: -.5, LF: [.45, .12] })]]);
    G[0].stun = 1; G[0].visor = { lock: 1, on: 1 };
    if (T < t0 + .4) { const J = rig('G1', T); G[0].root.updateMatrixWorld(true); const wr = G[0].root.localToWorld(J.wrR.clone()); lookF(wr.clone().add(V3(.35, -1.1, .15)), wr.clone().add(V3(.1, 0, .05)), 36); }   // the speed insert: the raised baton
    else lookF(V3(-4.7, -2.55, 1.15), V3(-4.9, 0, 1.19), 34);
    CB.alarm(T, -4.5);
    { const pts = []; G[0].root.updateMatrixWorld(true); for (let k = 10; k >= 0; k--) { const q = T - k / 75, J = rig('G1', q); pts.push(G[0].root.localToWorld(J.wrR.clone().add(J.wrR.clone().sub(J.elR).normalize().multiplyScalar(.5)))); }
      const a = T > td - .05 && T < td + .35 ? 1 - ss((T - td) / .35) : 0; if (a > 0) SLASH[0].draw(pts, .16, a, [1, 1, 1]); }
    return { set: 'corridor', speed: T < t0 + .3 ? .9 : 0 };
  }
  if (T < cB) {   // (b) catch the wrist, redirect the throw into guard 3, both hit the wall; the panel dents
    const tc = 16.31, tw = 16.96, kx = -4.5, A = hitClock(T, [tc, tw], .1), TW = 17.06;   // A: actor clock with a 3-frame hit-stop at the catch and at the wall; TW: real time of the wall hit
    use(K, kx, 0, Math.PI, [[0, tkAt(0, { hz: .84, LH: [.2, .2, 1.0], RH: [.25, -.2, 1.05], cL: .7, cR: .7 })], [tc - .08, tkAt(0, { hz: .82, RH: [.5, -.12, 1.25], cR: .3, twist: .25 })], [tc, tkAt(.05, { hz: .8, RH: [.55, -.05, 1.25], cR: .9, LH: [.35, .25, 1.15], twist: .3, lean: .15 }), 'snap'],
      [tc + .3, tkAtYaw(.05, -1.2, { hz: .74, RH: [.45, .1, 1.3], LH: [.4, .3, 1.2], cR: .9, cL: .7, lean: .3, twist: -.5, LF: [.1, .2], RF: [-.15, -.15] }), 'out'], [cB, tkAtYaw(.05, -1.2, { hz: .8, RH: [.3, -.1, 1.0], LH: [.3, .2, 1.0], lean: .1, LF: [.1, .2], RF: [-.15, -.15] })]]);
    // G2 lunges from -X; after the catch his root rides an arc to the +Y wall (thrown), rotating
    const g2 = G[1], g3 = G[2], thr = Math.max(0, Math.min(1, (A - tc - .05) / (tw - tc - .05))) ** 1.35, wallY = 2.45;
    const p0 = V3(kx - 1.21, .14, 0), p1 = V3(kx - .64, wallY - .72, .55);
    use(g2, p0.x, p0.y, 0, [[0, tkAt(0, { hz: .86, RH: [.3, -.25, 1.5], cR: .9, lean: .2 })], [tc, tkAt(.15, { hz: .84, RH: [.46, -.08, 1.12], cR: .9, lean: .35, LF: [.35, .1] }), 'out'], [tc + .2, tkAt(.15, { hz: .8, RH: [.6, 0, 1.5], LH: [.2, .4, 1.4], lean: -.3, air: .5, LF: [.35, .1] })], [tw + .5, tkAt(.15, { hz: .7, lean: -.5, LH: [.1, .4, .9], RH: [.1, -.4, .9], air: .6, LF: [.35, .1] })]]);
    if (A > tc + .05) { const q = Math.min(thr, 1); g2.root.position.copy(lv(p0, p1, q)).add(V3(0, 0, 1.8 * q * (1 - q))); g2.root.rotation.set(-.55 * q, .42 * q, 1.4 * q); if (A > tw) g2.root.position.z = .55 - 1.6 * ei((A - tw - .1) / .5) * .5; }
    const p3 = V3(kx - .3, 1.45, 0);
    use(g3, p3.x, p3.y, -Math.PI / 2, [[0, tkAt(0, { hz: .88, RH: [.3, -.25, 1.2], cR: .9, LH: [.25, .2, 1.1] })], [tw - .05, tkAt(.15, { hz: .86, RH: [.35, -.25, 1.3], cR: .9, LH: [.3, .2, 1.2] })], [tw + .08, tkAt(-.1, { hz: .82, lean: -.4, LH: [-.1, .4, 1.2], RH: [-.1, -.4, 1.2], air: .3 }), 'snap'], [tw + .7, tkAt(-.2, { hz: .6, lean: -.5, LH: [-.2, .4, .8], RH: [-.2, -.4, .8], air: .2 })]]);
    if (A > tw - .17) { const q = ss((A - tw + .17) / .17); g3.root.position.copy(lv(p3, V3(kx - .2, wallY - .15, 0), q)); g3.root.rotation.set(-.23 * q, 0, 0); }
    K.freezeAt = g2.freezeAt = g3.freezeAt = A; g2.batonVisible = A < tc + .1; g2.visor = g3.visor = { lock: 1, on: 1 };
    dent.visible = A >= tw; dent.position.set(kx - .3, 2.98, 1.35); dent.scale.setScalar(eo((T - TW) / .06));
    { const q = Math.min(thr, 1), pts = []; for (let i = 0; i <= 18; i++) { const qq = Math.max(0, q - .55 + .55 * i / 18); pts.push(lv(p0, p1, qq).add(V3(1.15 * Math.sin(.42 * qq), 1.15 * Math.sin(.55 * qq) * Math.cos(.42 * qq), 1.15 * Math.cos(.55 * qq) * Math.cos(.42 * qq) + 1.8 * qq * (1 - qq)))); }
      const a = A > tc + .05 && T < TW + .35 ? 1 - ss((T - TW) / .35) : 0; if (a > 0) {
        SLASH[1].draw(pts, .32, .94 * a);
        SLASH[0].draw(pts.map((p, i) => p.clone().add(V3(.09, 0, .12 + .15 * Math.sin(i * Math.PI / 18)))), .046, a);
      } }
    PUFF.clump(T - TW, V3(kx - .3, 2.75, 1.3), { count: 9, r: .6, size: .22, life: .7, seed: 8 }); PUFF.burst(T - TW - .15, V3(kx - .25, 2.5, 0), { count: 10, r1: 1.1, size: .2, life: .7, arc: [Math.PI, Math.PI * 2], seed: 9 });
    // Track across the corridor on release to separate both guards in projection.
    const follow = ss((A - tc - .05) / .42), lift = Math.sin(Math.PI * thr);
    lookF(V3(-2.5 + .96 * follow, -2.45 + 2.57 * follow, 1.35 + .45 * follow).add(shake(T, .055 * kick417(T - tc) + .1 * kick417(T - TW), 2)), V3(-4.85, .55 + .78 * follow, 1.2 + .37 * lift + .14 * follow), 32 - 2.4 * follow);
    CB.alarm(T, kx);
    return { set: 'corridor', speed: 0, after: () => {
      const d = S2(V3(kx - .3, 2.9, 1.35)); if (T >= TW && T < TW + 2 / 30) impactFrame(d[0], d[1], false, 11);
      const c = S2(K.W.wrR);
      strikeInk(d, T - TW, 11); strikeInk(c, T - tc, 5, .64);
      hitSpark(d[0], d[1], A - tw, 1.25, 11); hitSpark(c[0], c[1], A - tc, .8, 5); } };
  }
  // (c) guard 4 sprints straight at the lens and fills it (body wipe)
  // guard 4 comes through the bulkhead's side gap (y 1.4..3), not the closed steel door, and runs straight down the lens axis
  const g4 = G[3], tr0 = 18.98 - (16 - 4.3) / (1.8 * .5 / .15 * g4.scale);
  use(g4, -16, 1.95, 0, runK(tr0, 40, 1.8, .15, { RH: [.3, -.25, 1.2] }));
  g4.visor = { lock: 1, on: 1 }; g4.batonVisible = false;
  use(K, -4.4, .38, Math.PI, [[0, tkAt(0, { hz: .84, LH: [.2, .2, 1.0], RH: [.25, -.2, 1.05], cL: .7, cR: .7 })]]);
  lookF(V3(-3.55, 1.9, 1.3), V3(-14, 1.95, 1.35), 34);
  CB.alarm(T, -6);
  return { set: 'corridor', speed: T > 19.05 - .3 ? .8 : 0 };
};
// s008: profile; palm on guard 4's chest; impact frame 3f; hold 0.6 s; slow motion through the steel door; the guard-shaped hole
SH.c01_s008 = (T, u) => {
  const t0 = 19.05, tc = 19.35, tH = 19.45, tS = 20.05, kx = -4.9;
  const at = T < tc ? T : T < tS ? tc : tc + (T - tS) * .25;   // actor clock: live, frozen at contact, then slow motion
  use(K, kx, 0, Math.PI, [[0, tkAt(0, { hz: .86, LH: [.2, .2, 1.0], RH: [.2, -.2, 1.05], cL: .7, cR: .7 })], [tc - .12, tkAt(0, { hz: .84, RH: [.05, -.15, 1.2], cR: .2, twist: .3, LH: [.15, .22, 1.0] })], [tc, tkAt(.12, { hz: .8, RH: [.62, -.02, 1.3], cR: 0, twist: -.35, lean: .2, LH: [-.05, .25, .95], LF: [.3, .12] }), 'snap'], [tc + .5, tkAt(.12, { hz: .82, RH: [.58, -.02, 1.28], cR: .1, twist: -.3, lean: .15, LH: [-.05, .25, .95], LF: [.3, .12] })]]);
  // the run comes in on a diagonal from the bulkhead's side gap (s007c) and ends on the corridor axis at contact
  const g4 = G[3], xg = kx - .75, P0 = V3(-7.55, 1.75, 0), D4 = Math.hypot(xg - P0.x, P0.y), st4 = 2 * D4 * .15 / ((tc - (t0 - .2)) * g4.scale);
  use(g4, P0.x, P0.y, Math.atan2(-P0.y, xg - P0.x), [[0, tkAt(0, { hz: .8, lean: .35 })], ...runK(t0 - .2, 5, st4, .15).slice(1)]);
  K.freezeAt = g4.freezeAt = at;
  const flight = Math.max(0, at - tc);   // slow-motion seconds of flight
  if (at >= tc) { g4.root.position.set(xg - flight * 9.5, 0, Math.sin(Math.min(flight * 9.5 / 3, 1) * Math.PI) * .35); g4.root.rotation.set(0, -.5 * Math.min(1, flight * 4), 0); HOME.G4[1] = 0; KEYS.G4 = [[0, tkAt(0, { hz: .82, lean: -.45, hp: -.3, LH: [-.12, .41, 1.05], RH: [-.18, -.4, 1.13], air: .7, LF: [.3, .1], RF: [.25, -.1] })]]; }
  g4.visor = { lock: 1, on: 1 }; g4.batonVisible = false;
  // the guard's back hits the door when his root passes x -6.62: from then the door really breaks (CB.doorBreak, actor clock = slow motion)
  const ageB = at >= tc ? flight - (xg + 6.62) / 9.5 : -1; CB.doorBreak(ageB); back.visible = true;
  g4.root.visible = g4.root.position.x > -12;
  const shk = shake(T, (.065 * kick417(T - tc)) + (ageB > 0 ? .07 * Math.exp(-ageB * 18) : 0));
  const entry = 1 - ss((T - t0) / .3);
  if (T < tS) lookF(V3(-5.83 - .23 * entry, 2.65 + .23 * entry, 1.32).add(shk), V3(-5.42 - .54 * entry, 0, 1.28), 33);   // profile two-shot from Kirito's right: the palm lands on the chest in full view
  else lookF(V3(-4.25, 2.18, 1.54).add(shk), V3(-6.64, 0, 1.16), 34);   // cut on the unfreeze: down the corridor axis from behind Kirito's right shoulder, the guard flies into depth and breaks the door
  if (ageB >= 0) { const tt = ageB * 1.8;   // effects a little faster than the slowed actors so the burst reads
    PUFF.clump(tt, V3(-7.6, .1, 1.0), { count: 9, r: .8, size: .2, life: .9, seed: 12 });   // behind the door: the hole stays clear against the backlight
    PUFF.burst(tt, V3(-6.9, 0, 0), { count: 10, r0: .3, r1: 1.4, size: .2, life: .8, up: .2, flat: .8, seed: 14 });
    SPK.emit(tt, V3(-7.0, 0, 1.3), { count: 90, speed: 6, dir: V3(-1, 0, .15), cone: 1.1, life: .7, floor: .01, seed: 13 }); SPK.emit(tt, V3(-6.95, 0, 1.3), { count: 35, speed: 4, dir: V3(1, -.3, .2), cone: .8, life: .45, floor: .01, seed: 15 }); }
  CB.alarm(at, -5.8, { hold: T >= tc && T < tS ? .9 : undefined });
  return { set: 'corridor', speed: 0, after: () => {
    const c = S2(K.W.wrR); if (T >= tc && T < tH) impactFrame(c[0], c[1], false, 3);
    else if (T >= tH && T < tS) desat(.25);
    strikeInk(c, T - tc, 3); strikeInk(S2(V3(-6.95, 0, 1.3)), ageB * 4, 13, .72);
    hitSpark(c[0], c[1], T < tH ? T - tc : T < tS ? .05 : .05 + (T - tS), 1, 3); } };   // the spark holds through the freeze
};
// s009: close on hand and face; touches the earpiece; bracelet 02:00 on "Two minutes", ticks down; slow blink; the blast slab drops into frame
SH.c01_s009 = (T, u) => {
  const t0 = 20.93, tTwo = wt('two', t0), kx = -4.9;
  use(K, kx, 0, Math.PI, [[0, tkAt(0, { hz: .86, LH: [.2, .2, 1.0], RH: [.2, -.2, 1.0], cL: .7, cR: .7 })], [t0 + .45, tkAt(0, { hz: .87, RH: [.04, -.15, 1.53], cR: .4, LH: [.3, .06, 1.36], cL: .6, hyw: -.1, hp: .12 })], [24.6, tkAt(0, { hz: .87, RH: [.04, -.15, 1.51], cR: .4, LH: [.31, .07, 1.37], cL: .6, hyw: -.08, hp: .14 })], [25.3, tkAt(0, { hz: .86, RH: [.1, -.2, 1.1], cR: .6, LH: [.31, .06, 1.34], cL: .6, hyw: .1, hp: .04 })]]);
  const e = ss(u / 5.24), cp = lv(V3(kx - 1.05, .5, 1.5), V3(kx - .72, .3, 1.58), e), tgt = lv(V3(kx - .18, .04, 1.42), V3(kx - .05, .02, 1.56), e);
  lookF(cp, tgt, 34 + 10 * e);
  K.screenFace = cp.clone().sub(V3(kx, 0, 1.2)).normalize();
  const secs = Math.floor(Math.max(0, T - tTwo)), txt = T < tTwo ? '' : '01:' + String(60 - secs).padStart(2, '0').replace('60', '00');
  K.display(T < tTwo ? '' : secs === 0 ? '02:00' : txt, T < tTwo ? 0 : 1 + .6 * Math.max(0, 1 - (T - tTwo) / .2));
  const sd = ss((T - 25.92) / .25); slab.visible = sd > 0; if (slab.visible) { const f = V3(0, 0, -1).applyQuaternion(cam.quaternion); slab.position.copy(cam.position).addScaledVector(f, .55).add(V3(0, 0, 2.2 - 2.6 * sd)); slab.quaternion.copy(cam.quaternion); slab.rotateX(Math.PI / 2); }
  CB.alarm(T, kx, { gain: .8 });
  return { set: 'corridor', speed: 0 };
};
// s010: low angle; the blast door slams; the Warden steps out of the bay (dust rings, chain rattle); ghost outline + chalk x2; tilt up to the visor
const KX2 = 0.2, WX = 5.6;
SH.c01_s010 = (T, u) => {
  const t0 = 26.17;
  CB.blast(clamp(ei((T - t0 + .05) / .22), 0, 1));
  use(K, KX2, 0, 0, [[0, tkAt(0, { hz: .87, LH: [.05, .24, .72], RH: [.05, -.24, .72] })]]); K.display('01:55', .8);
  const steps = [26.85, 27.55, 28.25];
  const wk = [[0, tkAt(0, { hz: .88, LH: [.15, .3, .8], RH: [.15, -.3, .8] })], ...tkWalk(steps[0] - .7, 0, 3, .48, .7, { hz: .88, LH: [.15, .3, .8], RH: [.15, -.3, .8] }, .08, .15)];
  wk.push([28.8, tkAtYaw(1.44, Math.PI / 2, { hz: .88, LF: [1.44 - .05, .18], RF: [1.44 + .05, -.12], LH: [.15, .3, .8], RH: [.15, -.3, .8] }), 'out']);
  use(WD, WX, -3.1, Math.PI / 2, wk);
  WD.slit = T < 26.62 ? 0 : clamp(ss((T - 26.62) / .12) * (.55 + .8 * AS.rms('warden', T)), 0, 1.4);
  const tl = ss((T - 27.1) / 1.85);
  lookF(V3(KX2 - 2.6, -2.7, .22).add(shake(T, steps.some(s => T > s && T < s + .25) ? .04 : .006)), lv(V3(3.2, .2, .85), V3(4.6, -.6, 3.2), tl), 20);
  chalkX2.visible = T > 27.7; chalkX2.position.set((KX2 + WX) / 2 - .3, -.2, .006); chalkX2.rotation.set(0, 0, Math.PI / 2 - .5); chalkX2.material.opacity = ss((T - 27.7) / .3);
  for (const s of steps) if (T > s && T < s + .8) { const J = rig('W', s); WD.root.updateMatrixWorld(true); const an = WD.root.localToWorld((J.anL.z < J.anR.z ? J.anL : J.anR).clone()); PUFF.burst(T - s, V3(an.x, an.y, 0), { count: 13, r0: .25, r1: 1.3, size: .28, life: .85, up: .12, flat: .8, seed: Math.round(s * 10) }); }
  CB.alarm(T, 3, { gain: 1 });
  return { set: 'corridor', speed: 0, after: () => {
    const a = ss((T - 27.5) / .4); if (a > 0) { const f0 = S2(V3(WX - .3, .75, 0)), f1 = S2(V3(WX - .3, .75, 1.78)); ghostHuman(f0[0], f0[1], f0[1] - f1[1], .9 * a); } } };
};
// s011: ECU on the eyes, calm -> rage; "You first."; pull out to the profile two-shot; one step each, the plate bends; POV vignette pulses
SH.c01_s011 = (T, u) => {
  const t0 = 29.13, stK = 29.95, po = ss((T - 29.85) / .6);
  use(K, KX2, 0, 0, [[0, tkAt(0, { hz: .87, LH: [.05, .24, .72], RH: [.05, -.24, .72], hp: .12 })], [29.6, tkAt(0, { hz: .86, LH: [.12, .24, .8], RH: [.12, -.24, .8], cL: .9, cR: .9, hp: -.05 })], [stK, tkAt(.45, { hz: .84, LH: [.2, .22, .9], RH: [.2, -.22, .9], cL: .9, cR: .9, lean: .1, LF: [.65, .12] })], [30.4, tkAt(.45, { hz: .84, LH: [.2, .22, .95], RH: [.2, -.22, .95], cL: .9, cR: .9, lean: .12, LF: [.65, .12], RF: [.25, -.12] })]]);
  use(WD, WX, -.1, Math.PI, [[0, tkAt(0, { hz: .88, LH: [.15, .3, .8], RH: [.15, -.3, .8] })], [stK + .05, tkAt(.25, { hz: .86, LH: [.25, .3, .9], RH: [.25, -.3, .9], LF: [.42, .18] })], [30.5, tkAt(.25, { hz: .86, LH: [.25, .3, .9], RH: [.25, -.3, .9], LF: [.42, .18], RF: [.12, -.18] })]]);
  WD.slit = .9;
  const W0 = rig('K', T); const head = K.root.localToWorld(W0.hc.clone());
  const ecuP = head.clone().add(V3(.6, -.03, .05)), ecuT = head.clone().add(V3(0, 0, .035));
  const wideP = V3(-3.3, -2.75, 1.45), wideT = V3(2.9, .3, 1.8);
  lookF(lv(ecuP, wideP, po).add(shake(T, po > 0 ? .01 : .002)), lv(ecuT, wideT, po), 50 - 30 * po);
  PUFF.burst(T - stK, V3(KX2 + .75, .12, 0), { count: 9, r1: .8, size: .2, life: .6, flat: .8, seed: 21 });
  crackB.visible = T > stK; crackB.position.set(KX2 + .45 * 1 + .3, .12, .006); crackB.scale.setScalar(.7 * eo((T - stK) / .08));
  CB.alarm(T, 3, { gain: .85 });
  return { set: 'corridor', speed: 0, after: () => { vignette(.55 - .4 * po + .25 * Math.max(0, 1 - Math.abs(T - stK) / .15)); } };
};
// s012: wide side; charge; fists meet at frame centre; impact frame 3f inverted; freeze 0.6 s (desaturated, stamp hit, no title); shockwave; lamp chain burst; glass rain; black
const XC = 4.0;
SH.c01_s012 = (T, u) => {
  const t0 = 30.63, tc = 31.13, tF = 31.23, tU = 31.83;
  const at = T < tc ? T : T < tU ? tc : T - .7;   // actors freeze at contact through the impact and freeze frames
  const kRun = runK(t0 - .02, 3, 1.9, .16, { hz: .78 }).map(([t, p, e]) => [t, { ...p, hx: p.hx + .3 }, e]);
  const punch = tkAt(XC - KX2 - .78, { hz: .78, lean: .35, RH: [.75, -.05, 1.38], cR: 1, LH: [-.1, .25, 1.05], cL: .9, twist: -.45, LF: [XC - KX2 - .45, .14], RF: [XC - KX2 - 1.25, -.14] });
  use(K, KX2, 0, 0, [...kRun.map(([t, p, e]) => [t, { ...p, LF: [p.LF[0] + .3, p.LF[1]], RF: [p.RF[0] + .3, p.RF[1]] }, e]), [tc, punch, 'snap'], [tc + .1, { ...punch, lean: -.15, hz: .72, RH: [.55, -.05, 1.52], twist: -.2 }, 'snap'], [tc + .55, { ...punch, lean: .15, hz: .7, RH: [.5, -.1, 1.2], LH: [.12, .28, 1.0], twist: -.3 }, 'out']]);   // recoil, then a low skid
  const wx = (WX - XC - 1.0) / 2, wPunch = tkAt(wx, { hz: .82, lean: .3, RH: [.5, -.02, .7], cR: 1, LH: [-.05, .3, .65], twist: -.4, LF: [wx + .17, .18], RF: [wx - .25, -.18] });
  use(WD, WX, -.1, Math.PI, [[0, tkAt(.25, { hz: .86, LH: [.25, .3, .9], RH: [.25, -.3, .9], LF: [.42, .18], RF: [.12, -.18] })], [t0 + .2, tkAt(.27, { hz: .8, lean: .2, RH: [.05, -.3, .95], cR: 1, LF: [.42, .18], RF: [.5, -.18] })], [tc, wPunch, 'snap'], [tc + .1, { ...wPunch, hz: .8, lean: -.5, twist: .25, RH: [.1, -.55, 1.05], LH: [-.1, .5, 1.0] }, 'snap'], [tc + .6, { ...wPunch, hz: .76, lean: -.2, twist: .05, RH: [.25, -.4, .8], LH: [.1, .4, .75] }, 'out']]);   // thrown back: chest up, arms flung
  K.freezeAt = WD.freezeAt = at;
  // knockback after the unfreeze: the Warden skids 1.9 m back on his heels, Kirito 0.9 m; heel gouges, grinding sparks, a crater crack under the clash
  const dW = q => 1.9 * eo(q / .6), dK = q => -.9 * eo(q / .45), qU = T - tU;
  if (qU > 0) { WD.root.position.x = WX + dW(qU); K.root.position.x = KX2 + dK(qU);
    setGouge(gouges[0], 4.66, 4.66 + dW(qU), .36, .09); setGouge(gouges[1], 5.5, 5.5 + dW(qU), -.36, .09); setGouge(gouges[2], XC - .45, XC - .45 + dK(qU), .14, .05); setGouge(gouges[3], XC - 1.25, XC - 1.25 + dK(qU), -.14, .05);
    clashCrack.visible = true; clashCrack.position.set(XC + .3, 0, .006); clashCrack.rotation.set(0, 0, .4); clashCrack.scale.setScalar(3.65 * eo(qU / .11));
    for (let k = 0; k < 8; k++) { const tk = tU + .02 + k * .05; if (T < tk) break; const xw = dW(tk - tU), xk = dK(tk - tU);
      SPK.emit(T - tk, V3(5.5 + xw, -.36, .05), { count: 12, speed: 2.6, dir: V3(1, 0, .55), cone: .55, life: .35, floor: .01, seed: 300 + k });
      SPK.emit(T - tk, V3(4.66 + xw, .36, .05), { count: 12, speed: 2.6, dir: V3(1, 0, .55), cone: .55, life: .35, floor: .01, seed: 320 + k });
      if (k < 6) SPK.emit(T - tk, V3(XC - 1.25 + xk, -.14, .04), { count: 6, speed: 2, dir: V3(-1, 0, .5), cone: .5, life: .3, floor: .01, seed: 340 + k }); } }
  WD.slit = 1.2;
  const pull = eo(Math.max(0, qU) / .42);
  cam.near = 3.72 + .58 * pull;   // cut through the near wall for this exterior angle
  lookF(V3(XC + .86 * pull, -5.65 - .78 * pull, 1.85 + 1.05 * pull).add(shake(T, .07 * kick417(T - tc) + .145 * kick417(qU), 2)), V3(XC + .66 * pull, 0, 1.68 + .12 * pull), 32 - 2.5 * pull);   // pans with the Warden's skid
  const burstAt = x => tU + .02 + Math.abs(x - XC) * .028, alive = CB.lamps.filter(L => T < burstAt(L.x)).length / CB.lamps.length;
  CB.alarm(T < tU ? tc : T, XC, { hold: T >= tc && T < tU ? 1 : undefined, dead: x => T >= burstAt(x), gain: T < tU ? 1 : Math.max(alive, 0) * (T > 32.58 ? 0 : 1) });
  const pts = []; if (T > tU) { const R = rng(31); for (const L of CB.lamps) { const tb = burstAt(L.x); if (T < tb) continue; const q = T - tb; for (let k = 0; k < 18; k++) { const v = V3(R() - .5, R() - .5, -R() * .3).multiplyScalar(3); pts.push(V3(L.x, 0, CB.HH - .35).addScaledVector(v, q).add(V3(0, 0, -4.9 * q * q))); } } }
  setCloud(glass, []); if (T > tU) CB.lamps.forEach((L, i) => { const tb = burstAt(L.x), lp = V3(L.x, 0, CB.HH - .35); if (T < tb) return; GLS.emit(T - tb, lp, { count: 26, speed: 2.6, seed: 100 + i }); SPK.emit(T - tb, lp, { count: 16, speed: 3.2, dir: V3(0, 0, -.3), cone: 1, life: .75, floor: .01, seed: 200 + i }); });
  if (T > tU) SPK.emit(T - tU, V3(XC, 0, 1.45), { count: 60, speed: 6, cone: 1.2, life: .6, floor: .01, seed: 33 });
  // One moving pressure front. Each paired clump stays anchored to the same expanding ellipse.
  if (qU > 0 && qU < .75) {
    const radius = .34 + 2.64 * eo(qU / .55);
    for (let i = 0; i < 38; i++) {
      const a = i * Math.PI / 19, r = radius + .055 * Math.sin(7 * a);
      PUFF.clump(qU, V3(XC + r * Math.cos(a), .82 * r * Math.sin(a), .045),
        { count: 1, size: .33 + .04 * Math.sin(11 * a), r: .065, life: .68, seed: 411 + i });
    }
  }
  PUFF.clump(T - tU, V3(XC + .1, 0, 1.45), { count: 8, r: .6, size: .18, life: .5, seed: 32 });   // low ring + small core: the skid and the heels stay readable
  return { set: 'corridor', speed: T > tU && T < tU + .3 ? .8 * (1 - (T - tU) / .3) : 0, after: () => {
    const c = S2(V3(XC, 0, 1.45));
    if (T >= tc && T < tF) impactFrame(c[0], c[1], true, 7);
    else if (T >= tF && T < tU) desat(.85);
    strikeInk(c, T - tc, 7, 1.45); strikeInk(c, qU, 17, 1.75);
    hitSpark(c[0], c[1], T < tF ? T - tc : T < tU ? .05 : .05 + (T - tU) * .8, 1.5, 7);   // held through the freeze, bursts on the unfreeze
    if (T > 32.58) { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); } } };
};
// s013: near darkness in cell 417; falling sparks light the tally wall; chalk "100 YEARS" writes itself; track out to the wrist 01:54
SH.c01_s013 = (T, u) => {
  const t0 = 32.66, th = wt('hundred', t0), cx = CB.x417, out = ss((T - 34.45) / .85);
  use(K, cx - .1, 2.15, -Math.PI / 2, [[0, tkAt(0, { hz: .87, LH: [.04, .24, .7], RH: [.04, -.24, .7] })]]); K.display('01:54', .9); K.screenFace = V3(0, 1, .3).normalize(); K.screenFlip = true;
  const W0 = rig('K', T); K.root.updateMatrixWorld(true); const wr = K.root.localToWorld(W0.wrL.clone());
  const cp = lv(V3(cx - .35 + .4 * ss(u / 1.8), 4.25, 1.42), wr.clone().add(V3(.05, .45, .05)), out), tgt = lv(V3(cx - .3 + .4 * ss(u / 1.8), 5.6, 1.48), wr, out);
  lookF(cp, tgt, 22 + 22 * out);
  const R = rng(13), sparks = [], pts = [];
  for (let i = 0; i < 70; i++) { const tb = t0 - .3 + R() * 2.4, life = .9 + R() * .5, q = T - tb; const x0 = cx - .6 + R() * 1.2, y0 = 4.4 + R() * 1.1, vx = (R() - .5) * .6;
    if (q < 0 || q > life) continue; const p = V3(x0 + vx * q * .9, y0, 2.35 - .9 * q - 1.2 * q * q); if (p.z < .05) continue; const k = (1 - q / life) * (.6 + .4 * Math.sin(T * 40 + i));
    sparks.push({ p, k }); for (let j = 0; j < 3; j++) pts.push(p.clone().add(V3(0, 0, .04 * j))); }
  sparks.sort((a, b) => b.k - a.k);
  CB.dark(T, sparks.slice(0, 4));
  CB.chalk(ss((T - th) / 1.0));
  setCloud(embers, []);
  { const R2 = rng(13); for (let i = 0; i < 70; i++) { const tb = t0 - .3 + R2() * 2.4, life = .9 + R2() * .5, x0 = cx - .6 + R2() * 1.2, y0 = 4.4 + R2() * 1.1, vx = (R2() - .5) * .6; SPK.emit(T - tb, V3(x0, y0, 2.35), { count: 1, speed: .9, dir: V3(vx, 0, -1), cone: .05, life, floor: .01, streak: .028, g: 2.4, seed: 300 + i }); } }   // embers: air drag keeps them slow (g 2.4)
  return { set: 'corridor', speed: 0 };
};
// s014: macro on the bracelet; 01:54 blinks with the chain; the old cuff ring; VHS rewind; the digits run back into the alarm clock "6:00"
SH.c01_s014 = (T, u) => {
  const t0 = 35.33, tcr = wt('crime', t0), vh = ss((T - 38.95) / .25);
  use(K, CB.x417 - .1, 2.15, -Math.PI / 2, [[0, tkAt(0, { hz: .87, LH: [.04, .24, .7], RH: [.04, -.24, .7], idle: 1 })], [36.4, tkAt(0, { hz: .87, LH: [.07, .24, .72], RH: [.04, -.24, .7] })], [37.6, tkAt(0, { hz: .87, LH: [.02, .23, .7], RH: [.04, -.24, .7] })], [38.8, tkAt(0, { hz: .87, LH: [.06, .24, .71], RH: [.04, -.24, .7] })]]);
  const W0 = rig('K', T); K.root.updateMatrixWorld(true); const wr = K.root.localToWorld(W0.wrL.clone()), el = K.root.localToWorld(W0.elL.clone());
  const d = wr.clone().sub(el).normalize(), side = V3(0, 1, .62).normalize();   // from above: the hanging chain stays under the digits
  K.screenFace = side.clone(); K.screenFlip = true; K.chainAway = side.clone().negate();
  const ring = ss((T - tcr + .3) / 1.4) * (1 - ss((T - 38.6) / .5));
  const focus = wr.clone().addScaledVector(d, -.035 - .03 * ring);
  const dist = lerp(.42, .24, ss(u / 3.4));
  lookF(focus.clone().addScaledVector(side, dist).add(V3(0, 0, .02)), focus, 50);
  let txt = Math.floor(T * 2) % 2 ? '01:54' : '01:54'; const blinkOn = (T * 1.25) % 1 < .62;
  if (T > 38.95) { const k = (T - 38.95) / .85, seq = ['01:54', '01:39', '01:12', '00:47', '00:21', '00:00', '9:41', '7:13', '6:00']; txt = seq[Math.min(seq.length - 1, Math.floor(ss(k) * seq.length))]; }
  K.display(T > 38.95 || blinkOn ? txt : '', 1.1);
  CB.dark(T, []);
  setCloud(embers, []);
  return { set: 'corridor', speed: vh * .3, after: () => vhs(vh, T) };
};
// ---------------------------------------------------------------- frame
window.renderFrame = T => {
  cache.clear();
  cam.near = .08;
  const S = SHOTS.find(s => T >= s[1] - 1e-6 && T < s[2] - 1e-6) || SHOTS[SHOTS.length - 1], u = T - S[1];
  for (const a of ALL) { a.root.visible = false; a.used = false; a.screenFace = null; a.screenFlip = false; a.chainAway = null; a.freezeAt = undefined; }
  K.display('', 0); CB.posterBug.visible = S[0] <= 'c01_s004';
  for (const m of gouges) m.visible = false; crackA.rotation.set(0, 0, 0); clashCrack.visible = crackA.visible = crackB.visible = dent.visible = chalkX2.visible = slab.visible = back.visible = false; glass.visible = embers.visible = false;
  CB.doorBreak(S[0] > 'c01_s008' ? 6 : -1); CB.blast(S[0] >= 'c01_s010' ? 1 : 0); CB.chalk(0); CB.counter(14000, 1);
  if (CB.posterBug.userData.home) { CB.posterBug.position.copy(CB.posterBug.userData.home.p); CB.posterBug.rotation.copy(CB.posterBug.userData.home.r); }
  for (const D of TS.debris) D.m.visible = false; TS.sparks.visible = false; PUFF.begin(); SPK.begin(); GLS.begin(); for (const x of SLASH) x.hide();
  const r = SH[S[0]](T, u);
  SPK.end(); GLS.end();
  TS.root.visible = r.set === 'space'; CB.root.visible = r.set !== 'space';
  if (r.set === 'space') { scene.fog = null; }
  // faces and per-frame acting
  K.face = KF.sample(T);
  for (const a of [R0, I0, F0, ...CROWD]) a.live = { open: .4 + .4 * Math.sin(T * 9 + a.id.length), blink: 0 };
  for (const a of ALL) if (a.root.visible) { const at = a.freezeAt ?? T; tkPose(a, at); }
  PUFF.ink();
  grade(T, r.speed || 0);
  if (r.after) r.after(T);
  paperFx(g, T, r.set === 'space' ? .6 : 1);
};
window.renderFrame(0); window.DUR = 39.99; window.READY = true;
}
