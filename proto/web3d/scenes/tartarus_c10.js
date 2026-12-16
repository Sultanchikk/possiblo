// tartarus c10 (film/tartarus/shots/c10.yml, 63 shots, 175.9 s). Lead scene. Earth, five years later: the summit, the exposure, the fight.
// Earth rig (characters/earthkit417.js, as c02) for the humans; Kael on the Tartarus rig (characters/kael.js). Every shot is a pure function
// of absolute time T. Blocks: A city + Elena's flat s001-s025 (scenes/tartarus_c10_A.js); B the summit s026-s048 (_B); C the fight s049-s053 (_C);
// D the end s054-s062 (_D). Kirito: coat_old s007-s022, summit jacket s023-s047, jacket off s048 on (characters/kirito_earth_c10.js).
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include scenes/data/sync_tartarus_c10.js
//#include src/audio/AudioSyncDirector.js
//#include src/animation/AnimeLipSyncController.js
//#include src/animation/FaceActing417.js
//#include characters/earthkit417.js
//#include characters/kirito_earth_c10.js
//#include characters/director.js
//#include characters/officer.js
//#include characters/helix_security.js
//#include characters/commuter.js
//#include characters/elena.js
//#include characters/helix_soldier.js
//#include characters/tartarus417_kit.js
//#include characters/kael.js
//#include sets/tartarus/kit.js
//#include sets/tartarus/apartment.js
//#include sets/tartarus/street.js
//#include sets/tartarus/helix.js
//#include sets/tartarus/summit.js
//#include sets/tartarus/c10sets.js
//#include lib/tartarusVFX417.js
//#include lib/tartarusFight417.js
//#include src/animation/ProceduralAnimeMotionPipeline.js
{
const w = W, h = H;
const FXL = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FXL.ready;
K_BLIND = false; K_BAND = false; CALM = 1; SMEAR_MIN = 9;
anime.ink2 = true; INKC.set('#0E1015'); anime.outline = .0065; anime.edge = .9; anime.grain = .026; anime.bloom = .4; anime.rim = 1;
cam.far = 600; cam.updateProjectionMatrix();
const grade = compose417(w, h), paperFx = vfxPaper(w, h), finishFx = vfxFinish(w, h);
const PUFF = vfxCombo(90, 300), SPK = vfxSparks(400), GLS = vfxGlass(300);
const SY = SYNC_TARTARUS_C10, AS = new AudioSyncDirector(SY), DUR = 175.91;
const wt = (word, after = 0) => { const x = SY.words.find(q => q.word.replace(/[^A-Za-z0-9']/g, '').toLowerCase() === word && q.start >= after - 1e-6); return x ? x.start : after; };
const ss = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, eo = u => 1 - (1 - clamp(u, 0, 1)) ** 3, ei = u => clamp(u, 0, 1) ** 2.4, eio = u => { u = clamp(u, 0, 1); return u < .5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2; };
const spring = u => FaceActing417.spring(clamp(u, 0, 1));
const SHOTS = SY.shots.map(s => [s.id, s.t0, s.t1]);
const lookF = (p, t, lens, roll = 0) => look(p, t, Math.max(lens, 29.4), roll);
// ---------------------------------------------------------------- voice: faces and lips
const FACES = {}, LIPS = {};
for (const who of ['kirito', 'director', 'elena', 'kael']) { const F = new FaceActing417(SY, who, { director: AS }); FACES[who] = F; const L = new AnimeLipSyncController(SY, who, { director: AS, map: LIP_417, emotion: t => F.emotionAt(t) }); LIPS[who] = L; F.o.lips = L; }
const KF = FACES.kirito, KFL = t => Object.assign(KF.sample(t), tkSaccade(t));
const mouthOpen = (who, t) => { const s = LIPS[who].stateAt(t); return s === 'OPEN_WIDE' ? .9 : s === 'HALF_OPEN' ? .5 : s === 'EMOTION_ALT' ? .7 : 0; };
const blinkAt = (t, seed) => { const p = 3.1 + (seed % 5) * .37, ph = ((t + seed * .71) % p) / p; return ph > .96 ? 1 : 0; };
// ---------------------------------------------------------------- cast
const K = kiritoEarth417('K', 'coat_old', KFL);
const DIR = director417('D'), EL = elena417('EL'), OFF = officer417('O');
const SEC = [helixSecurity417('H0', 0), helixSecurity417('H1', 1)];
const SOL = [0, 1, 2, 3, 4].map(i => helixSoldier417('HS' + i, i));
const COM = Array.from({ length: 14 }, (_, i) => commuter417('C' + i, i));
const KA = kael417('KA');
const ALL = [K, DIR, EL, OFF, ...SEC, ...SOL, ...COM, KA];
for (const a of ALL) a.root.traverse(m => { if (m.isMesh && !m.material.transparent && m.material.side !== THREE.BackSide) m.layers.enable(1); });
for (const a of ALL) { if (!a.id) a.id = a.who; const k = a === K; tkWarp(a, k ? .045 : .06, k ? [a.o.head] : []); }
// the Earth rig reads S.open as EYES open (FaceActing's open is the mouth): eyes open with blinks, the mouth from the lip-sync (fixed in c08)
const ekFace = (who, seed) => t => { const f = FACES[who].sample(t), st = LIPS[who].stateAt(t), m = st === 'OPEN_WIDE' ? .9 : st === 'HALF_OPEN' ? .5 : st === 'EMOTION_ALT' ? .7 : 0; return Object.assign({}, f, { open: blinkAt(t, seed) ? 0 : 1, look: Object.assign({}, f.look, m > 0 ? { mh: .018 + .034 * m, mc: .5 } : {}) }); };
DIR.faceAt = ekFace('director', 3); EL.faceAt = ekFace('elena', 5);
for (const c of [...COM, OFF, ...SEC]) c.faceAt = t => ({ open: (t * 7 + c.who.length) % 4.3 < .12 ? 0 : 1, look: { brow: [.072, -.012, .004], mouth: 'line', mw: .024 } });
const MOTION = new ProceduralAnimeMotionPipeline();
// ---------------------------------------------------------------- sets
const A = apartmentSet(), ST = streetSet(), OF = helixOfficeSet(), DO = directorOfficeSet(), SU = summitSet(), EA = elenaSet(), CS = cafeSet(), SKY = skylineSet(), KH = homeworldSet();
for (const X of [SU, EA, CS, SKY, KH]) Object.assign(X, X.root.userData);   // the c10 sets keep their API on root.userData
const SETS = { apt: A, st: ST, off: OF, dir: DO, su: SU, ea: EA, cs: CS, sky: SKY, kh: KH };
// ---------------------------------------------------------------- actor helpers: one API for the Earth rig (EK, root scaled at the origin) and the Tartarus rig (tk, root moved)
const isEK = a => !!a.D || a === K;
function use(a, x, y, yaw, keys, z = 0) { a.root.visible = true; a.used = true;
  if (isEK(a)) { EK.home(a, V3(x, y, z), yaw); KEYS[a.who] = keys; } else { a.root.position.set(x, y, z); HOME[a.id][1] = yaw; KEYS[a.id] = keys; } }
const wtgt = (a, v) => isEK(a) ? v.clone().divideScalar(a.s || 1) : v.clone().sub(a.root.position).divideScalar(a.scale);   // a world point as a world hand target (wL/wR)
const headOf = a => { const J = a.W || rig(a.who || a.id, 0); return isEK(a) ? J.hc.clone().multiplyScalar(a.s || 1) : J.hc.clone(); };
const yawTo = (f, t2) => Math.atan2(t2.y - f.y, t2.x - f.x);
const fwdOf = yaw => V3(Math.cos(yaw), Math.sin(yaw), 0), leftOf = yaw => V3(-Math.sin(yaw), Math.cos(yaw), 0);
const stand = (e = {}) => tkAt(0, { hz: .91, lean: .02, hp: .02, LH: [.05, .23, .71], RH: [.05, -.23, .71], cL: .35, cR: .35, idle: 1, ...e });
function walk(t0, x0, n, L, T, base = {}) { const out = []; for (let i = 0; i < n; i++) { const s = i % 2 ? -1 : 1, x = x0 + (i + .5) * L, lf = x0 + (i + (s > 0 ? 1 : 0)) * L, rf = x0 + (i + (s < 0 ? 1 : 0)) * L;
  out.push([t0 + (i + 1) * T, tkAt(x, { hz: .925, lean: .05, twist: -s * .12, roll: s * .02, LF: [lf, .1], RF: [rf, -.1], LH: [.05 - s * .16, .23, .71], RH: [.05 + s * .16, -.23, .71], ...base }), 'io']); } return out; }
function run(t0, x0, n, L, T, base = {}) { const out = []; for (let i = 0; i < n; i++) { const s = i % 2 ? -1 : 1, x = x0 + (i + .5) * L, lf = x0 + (i + (s > 0 ? 1 : 0)) * L, rf = x0 + (i + (s < 0 ? 1 : 0)) * L;
  out.push([t0 + (i + 1) * T, tkAt(x, { hz: .84, lean: .38, hp: -.1, twist: -s * .3, LF: [lf, .1], RF: [rf, -.1], LFz: s < 0 ? .16 : 0, RFz: s > 0 ? .16 : 0, LH: [.12 - s * .36, .24, 1.0 - s * .14], RH: [.12 + s * .36, -.24, 1.0 + s * .14], cL: 1, cR: 1, ...base }), 'out']); } return out; }
// ---------------------------------------------------------------- 2D overlay kit
const { S2, PX, brackets, impactFrame, hitSpark, hitClock, smear, vignette, ghostHuman, dashedPath, strikeArc, shake } = tkOverlay(w, h);
const proj = v => S2(v), decay = (q, amp, k = 9) => q > 0 ? amp * Math.exp(-q * k) : 0;
const softCv = document.createElement('canvas'); softCv.width = w; softCv.height = h; const softG = softCv.getContext('2d');
function softFocus(v, rx, ry, px = 7) { const [cx, cy] = proj(v); softG.clearRect(0, 0, w, h); softG.save(); softG.filter = `blur(${px * PX}px)`; softG.drawImage(cv, 0, 0); softG.restore();
  softG.globalCompositeOperation = 'destination-in'; const gr = softG.createRadialGradient(cx, cy, 0, cx, cy, 1); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(.7, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  softG.save(); softG.translate(cx, cy); softG.scale(rx, ry); softG.translate(-cx, -cy); softG.fillStyle = gr; softG.fillRect(cx - 1, cy - 1, 2, 2); softG.restore(); softG.globalCompositeOperation = 'source-over'; g.drawImage(softCv, 0, 0); }
function whipSide(u, dir = 1) { if (u <= 0) return; smear(dir * 80 * PX * u, 0, 9); g.save(); g.fillStyle = `rgba(10,10,14,${.5 * u})`; g.fillRect(0, 0, w, h); g.restore(); }
function whipDown(u, dir = 1) { if (u <= 0) return; smear(0, dir * 60 * PX * u, 9); g.save(); g.fillStyle = `rgba(10,10,14,${.55 * u})`; g.fillRect(0, 0, w, h); g.restore(); }
function flashW(u, col = '255,255,255') { if (u <= 0) return; g.save(); g.fillStyle = `rgba(${col},${Math.min(1, u)})`; g.fillRect(0, 0, w, h); g.restore(); }
function rainFx(T, a = .5) { const r = rng(Math.floor(T * 30)); g.save(); g.strokeStyle = `rgba(200,215,240,${a})`; g.lineWidth = 1.5 * PX; for (let i = 0; i < 160; i++) { const x = r() * w, y = r() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 6 * PX, y + 40 * PX); g.stroke(); } g.restore(); }
function paperUI(x, y, pw, ph, draw, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 30 * PX; g.fillStyle = '#efe9da'; g.fillRect(-pw / 2, -ph / 2, pw, ph); g.shadowBlur = 0; draw(g, pw, ph); g.restore(); }
function stampText(txt, x, y, k, size = 70, rot = -.08, col = '#d8261c') { if (k <= 0) return; const s = 1 + .6 * Math.max(0, 1 - k / .12) ** 2; g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.globalAlpha = Math.min(1, k / .06); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 5 * PX; g.font = `900 ${size * PX}px "DejaVu Sans", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; const tw = g.measureText(txt).width; g.strokeRect(-tw / 2 - 14 * PX, -size * .62 * PX, tw + 28 * PX, size * 1.24 * PX); g.fillText(txt, 0, 2 * PX); g.restore(); }
// ---------------------------------------------------------------- shots
const SH = {}, RESETS = [];
//#include scenes/tartarus_c10_A.js
//#include scenes/tartarus_c10_B.js
//#include scenes/tartarus_c10_C.js
//#include scenes/tartarus_c10_D.js
SH._stub = T => { SU.light(T); lookF(V3(0, -12, 4), V3(0, 9, 3), 30); return { set: 'su', after: () => { g.save(); g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(0, h * .42, w, h * .16); g.fillStyle = '#fff'; g.font = `700 ${40 * PX}px "DejaVu Sans", sans-serif`; g.textAlign = 'center'; g.fillText('c10 ' + (SHOTS.find(s => T >= s[1] && T < s[2]) || ['?'])[0] + ' (not built yet)', w / 2, h / 2 + 14 * PX); g.restore(); } }; };
tkInk2(scene);
// ---------------------------------------------------------------- frame
window.renderFrame = T => {
  cache.clear();
  const S = SHOTS.find(s => T >= s[1] - 1e-6 && T < s[2] - 1e-6) || SHOTS[SHOTS.length - 1], u = T - S[1];
  for (const a of ALL) { a.root.visible = false; a.used = false; a.freezeAt = undefined; a.motion = undefined; a.cadence = undefined; if (!isEK(a)) { a.root.rotation.set(0, 0, 0); a.root.scale.setScalar(a.scale); } }
  K.setOutfit(T < 49.51 ? 'coat_old' : T < 126.28 ? 'summit' : 'summit_tee'); K.seam = false;
  for (const f of RESETS) f(T);
  PUFF.begin(); SPK.begin(); GLS.begin();
  EK.CL.wind = 0; SKY.rain.visible = true;
  const r = (SH[S[0]] || SH._stub)(T, u);
  SPK.end(); GLS.end();
  for (const k in SETS) SETS[k].root.visible = r.set === k;
  if (r.bg) scene.background = hex(r.bg); if (r.fog !== undefined) scene.fog = r.fog;
  tkLook(r.base || '#fff4ea', r.shade || [.5, .52, .68], .15);
  MOTION.begin(); for (const a of ALL) if (a.root.visible) MOTION.pose(a, a.freezeAt ?? T);
  if (r.post) r.post(T);
  PUFF.ink(); tkInk2Tick(T);
  grade(T, r.speed || 0);
  if (r.after) r.after(T);
  finishFx(g, T); paperFx(g, T, 1);
};
window.renderFrame(0); window.DUR = DUR; window.READY = true;
}
