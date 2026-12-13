// stick_dots_egg (2026-12-13): stick_dots with the inverted-egg head (cast kflatEgg), to compare.
// stick_dots (2026-12-13): the "dot face" F6 (lib/kref_char.js) on the kflat Kirito: a 6 x 2 sheet of 12 emotions after the user's face-sheet reference
// (solid cream eyes without pupils, thin cream brows and mouths), head and chest only, a warm rim. t = 0 the sheet. Render with STYLE=E.
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
scene.background = hex('#00ff00');
window.STYLE_EDGE_EVERY = true;   // style E: ink lines from the last (character) pass only, so the soft background gets none
K_BLIND = false; try { K_BAND = false; } catch (e) {} try { CALM = 1; } catch (e) {}


//#include lib/kref_char.js

const FD = CK.CAST.kflat.D, fz = (FD.th + FD.sh) * 0.985 + 0.125, fsh = fz + FD.torso - 0.06, farm = FD.ua + FD.fa;
const FIDLE = CK.P0({ hz: fz, LF: [0.01, 0.05], RF: [-0.01, -0.05], LHr: 0.9, RHr: 0.9, LH: [0.1, FD.shW - 0.005, hl(fsh - farm * 0.88, fz)], RH: [0.1, -FD.shW + 0.005, hl(fsh - farm * 0.88, fz)] });
const headZ = fz + FD.torso + FD.neck + FD.headR * 0.93, YAW = -Math.PI / 2, GAP = 0.8;
const ROWS = [['serious', 'smile', 'laugh', 'surprised', 'shocked', 'angry'], ['sad', 'worried', 'determined', 'smug', 'kind', 'cry']];
const RU = { serious: 'СЕРЬЁЗНЫЙ', smile: 'УЛЫБКА', laugh: 'СМЕХ', surprised: 'УДИВЛЁН', shocked: 'В ШОКЕ', angry: 'ЗЛОЙ', sad: 'ГРУСТНЫЙ', worried: 'ВОЛНУЕТСЯ', determined: 'РЕШИТЕЛЕН', smug: 'САМОДОВОЛЕН', kind: 'ДОБРЫЙ', cry: 'ПЛАЧЕТ' };
const KS = [];
for (let i = 0; i < 6; i++) { const ch = CK.person('kflatEgg', { id: 'K' + i, home: [V3((i - 2.5) * GAP, 0, 0), YAW], keys: (t) => Object.assign({}, FIDLE, dotHead(ch)) }); ch.fstyle = 5; ch.blinkOff = 0.9 + i * 0.37; KS.push(ch); }
scene.add(new THREE.AmbientLight(hex('#8a7a90'), 0.7));
{ const key = new THREE.DirectionalLight(hex('#ffeede'), 1.8); key.position.set(-2, -6, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(hex('#ffb060'), 1.4); rim.position.set(3, 5, 3); scene.add(rim); }
const keyC = document.createElement('canvas'); keyC.width = W; keyC.height = H; const kg = keyC.getContext('2d', { willReadFrequently: true });
function keyOut() {
  kg.clearRect(0, 0, W, H); kg.drawImage(gl.domElement, 0, 0); const id = kg.getImageData(0, 0, W, H), d = id.data;
  for (let i = 0; i < d.length; i += 4) { const r = d[i], gg = d[i + 1], b = d[i + 2], s = gg - Math.max(r, b);
    if (s > 40) { const a = clamp(1 - (s - 40) / 120, 0, 1); d[i + 3] = a * 255; d[i + 1] = Math.max(r, b) + Math.min(s, 40) * 0.2; } }
  kg.putImageData(id, 0, 0); }
const rimC = document.createElement('canvas'); rimC.width = W; rimC.height = H; const rc = rimC.getContext('2d');
function rimDraw() { rc.globalCompositeOperation = 'source-over'; rc.clearRect(0, 0, W, H); rc.drawImage(keyC, 5, -3); rc.globalCompositeOperation = 'source-in'; rc.fillStyle = '#f0c088'; rc.fillRect(0, 0, W, H); }
function bg() { const gr = g.createRadialGradient(W / 2, H * 0.45, 50, W / 2, H / 2, H * 1.05); gr.addColorStop(0, '#6e5e66'); gr.addColorStop(0.6, '#4c3f4c'); gr.addColorStop(1, '#2a222c'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.fillStyle = '#000'; g.fillRect(0, 0, W, 60); g.fillRect(0, H - 60, W, 60); }
function txt(s2, x, y, size, col, sp) { g.save(); g.font = `800 ${size}px sans-serif`; g.textAlign = 'center'; g.fillStyle = col; try { g.letterSpacing = sp + 'px'; } catch (e) {} g.fillText(s2, x, y); g.restore(); }
const SY0 = 300, SH = 330;   // crop band of each row render (head top .. chest)
// green wall behind and a green card in front of the bodies below the chest: keyed out, and close enough in depth that the edge pass draws no line between them
const GRN = new THREE.MeshBasicMaterial({ color: hex('#00ff00') });
const WALL = new THREE.Mesh(new THREE.PlaneGeometry(30, 20), GRN); WALL.rotation.x = Math.PI / 2; WALL.position.set(0, 0.28, 1); scene.add(WALL);
const CARD = new THREE.Mesh(new THREE.PlaneGeometry(30, 10), GRN); CARD.rotation.x = Math.PI / 2; scene.add(CARD);
function cutAt(sy) {   // put the card's top edge on screen row sy (plane y = -0.22)
  const p0 = cam.position.clone(), q = V3(0, 1 - 2 * sy / H, 0.5).unproject(cam), d = q.sub(p0), k = (-0.22 - p0.y) / d.y; const z = p0.z + d.z * k;
  CARD.position.set(0, -0.22, z - 5); CARD.updateMatrixWorld(); }
const HEADY = [325, 695];   // head centres on screen, as on the user's sheet
function renderFrame(t) {   // t < 1: top row, t >= 1: bottom row (the edge pass outlines only the last render, so each row is its own frame; the two halves are glued after)
  bg(); txt('KIRITO — ЛИЦА', W / 2, 125, 46, '#e8dcc4', 6);
  const r = t < 1 ? 0 : 1, row = ROWS[r], D = 9, FOV = 30 * 9 / 5.7;   // FOV here is look()'s lens (mm): the same framing as 30 mm at 5.7 m   // far camera + narrow lens: tiny relative depth steps, so no edge line at the card
  let sh = 0; for (let it = 0; it < 3; it++) { look(V3(0, -D, headZ - 0.12 - sh), V3(0, 0, headZ - 0.2 - sh), FOV); cam.updateMatrixWorld();
    sh += ((1 - V3(0, 0, headZ).project(cam).y) / 2 * H - HEADY[r]) * 2 * D * Math.tan(cam.fov / 2 * Math.PI / 180) / H; }
  look(V3(0, -D, headZ - 0.12 - sh), V3(0, 0, headZ - 0.2 - sh), FOV); cam.updateMatrixWorld(); cutAt(HEADY[r] + 165);
  cache.clear(); EXPR = 0;
  KS.forEach((ch, i) => { ch.dotEmo = row[i]; CK.pose(ch, t); });
  gl.render(scene, cam); keyOut(); rimDraw(); g.drawImage(rimC, 0, 0); g.drawImage(keyC, 0, 0);
  ROWS.forEach((rw, rr) => KS.forEach((ch, i) => { const v = V3((i - 2.5) * GAP, 0, headZ).project(cam); txt(RU[rw[i]], (v.x + 1) / 2 * W, HEADY[rr] + 200, 24, 'rgba(232,220,200,.78)', 3); }));
}
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = 2; window.READY = true;
