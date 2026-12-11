// c05 "The ladder" (absorb_touch, chunk 5, 67.72 s): Bram's ladder of materials. Steel (he sinks into the floor), diamond (hard, not tough:
// the hammer cracks him), tungsten (through the floor into the cellar), Lilia brings him back, three marks stay; Bram's hidden chalk word; subscribe gag.
// Shot table: film/absorb_touch/shots/c05.yml (every shot at its t0/dur; merged shots are split at the narration lines, see CUT below).
// Session ch-C. Set: forge + forge_cellar (scenes/set_forge.js until sets/forge.js lands), cast kit (Bram, Lilia), channel devices (lib/fx.js),
// Kirito's materials (lib/kmat.js). Sound cues for the mix: window.CUES ([t, name]).
DUR = 67.72;
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
//#include sets/forge.js
buildForge(); buildForgeExterior(); buildForgeCellar(); forgeLights(); const CH = [makeChar('K')];
K_BLIND = false; K_BAND = false; CALM = 1; SMEAR_MIN = 9;
//#include lib/kmat.js

// ================================================================ plan (metres, Z up; the forge room x -4..4, y 0..6; FORGE_TRAP = trapdoor (1.7, 1.8))
const KX = 2.18, KY = 1.85;                                   // Kirito on the planks over the cellar, facing the bench (+x)
const BENCH = { x0: 2.42, x1: 3.0, y0: 1.3, y1: 2.4, top: 0.82 };
const CLOTH = { x0: 2.5, x1: 2.86, y0: 1.42, y1: 2.28 };
const ITEMZ = BENCH.top + 0.006;
const ITEM = { steel: V3(2.64, 2.08, ITEMZ), diamond: V3(2.64, 1.85, ITEMZ), tungsten: V3(2.64, 1.62, ITEMZ) };
const PATCH = { x0: 0.85, x1: 2.72, y0: 0.95, y1: 2.65 };   /* wide enough that both steel feet stand on bending planks */    // plank floor over the cellar (the rest of the forge is flagstone)
const CEL_Z = -2.6;                                           // cellar floor
const BRAM_AT = [V3(2.82, 2.8, 0), -2.16], LIL_AT = [V3(3.55, 0.6, 0), 2.41];
const TCUT = 31.30;                                           // tungsten: the floor gives way
const CUES = [];
const cue = (t, n) => CUES.push([+t.toFixed(3), n]);

// ================================================================ story time: freezes (sticker slaps, the crash freeze, the replay)
function storyT(t) {
  if (t >= 20.15 && t < 20.75) return 20.15;                  // sticker: diamond hardness
  if (t >= 31.96 && t < 33.9) return 31.76;                   // jump back to the crash instant and hold: hips at floor level, legs already through, splinters in the air
  return t;
}

// ================================================================ set changes for this chunk
const PARTS = {};
function hideNear(test) { const out = []; scene.traverse(m => { if (m.isMesh && m.parent === scene && test(m)) { m.visible = false; out.push(m); } }); return out; }
function buildC05() {
  const r = rng(505);
  // the swinging lantern hangs over the bench (one lamp swinging so the shadows breathe)
  FORGE_LIVE.lantern.position.set(2.62, 1.75, FORGE_H - 0.42);
  // flagstone floor with a cut for the plank patch
  let floor = null; scene.traverse(m => { if (m.isMesh && m.geometry.type === 'PlaneGeometry' && m.geometry.parameters.width === 8 && m.geometry.parameters.height === 6 && Math.abs(m.position.z) < 1e-6) floor = m; });
  { const s2 = new THREE.Shape(); s2.moveTo(FORGE_X0, FORGE_Y0); s2.lineTo(FORGE_X1, FORGE_Y0); s2.lineTo(FORGE_X1, FORGE_Y1); s2.lineTo(FORGE_X0, FORGE_Y1); s2.closePath();
    const hp = new THREE.Path(); hp.moveTo(PATCH.x0, PATCH.y0); hp.lineTo(PATCH.x1, PATCH.y0); hp.lineTo(PATCH.x1, PATCH.y1); hp.lineTo(PATCH.x0, PATCH.y1); hp.closePath(); s2.holes.push(hp);
    const fg2 = new THREE.ShapeGeometry(s2), uv = fg2.attributes.uv, pp = fg2.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, (pp.getX(i) - FORGE_X0) / 8, (pp.getY(i) - FORGE_Y0) / 6);
    const nf = new THREE.Mesh(fg2, floor.material); nf.receiveShadow = true; scene.add(nf); floor.visible = false; PARTS.floor = nf;
    floor.position.z = -0.25; PARTS.underFloor = floor; }   /* the old full floor drops 25 cm and backs the plank patch until the crash: no lane ground through the gaps, and it never covers the dented planks or his shoes */
  // the old trapdoor lies in the plank patch; it goes down with Kirito
  PARTS.trap = hideNear(m => Math.abs(m.position.x - FORGE_TRAP.x) < 0.5 && Math.abs(m.position.y - FORGE_TRAP.y) < 0.45 && m.position.z > 0 && m.position.z < 0.04);
  for (const m of PARTS.trap) m.visible = true;
  // planks: run along y, 0.155 wide, each bows under the steel feet; after the crash the ones over the hole are split in two pieces
  const plT = forgePlankTex(1.6, 1.7, 404, { base: '#4e3420', tint: '110,74,44', pw: 0.155, vert: true });
  const N = Math.round((PATCH.x1 - PATCH.x0) / 0.155); PARTS.planks = [];
  const hole = (y) => [];   // filled below
  for (let i = 0; i < N; i++) {
    const xc = PATCH.x0 + (i + 0.5) * 0.155, L = PATCH.y1 - PATCH.y0;
    const tx = plT.clone(); tx.needsUpdate = true; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(0.155 / 1.6, 1); tx.offset.set(i * 0.155 / 1.6, 0);
    const mat = toon('#ffffff', '#170d06', { map: tx, rimAmt: 0.25, rim: '#ffb070', mid: '#5a3a24', step: 0.4 });
    const gB = new THREE.BoxGeometry(0.15, L, 0.04, 6, 60, 1); gB.translate(0, 0, -0.02);
    const m = M(gB, mat, 0.004); m.position.set(xc, (PATCH.y0 + PATCH.y1) / 2, 0); m.castShadow = true;
    const base = Float32Array.from(gB.attributes.position.array);
    PARTS.planks.push({ m, mat, base, xc, L, pieces: [] });
  }
  // the hole Kirito leaves (top-down: a ragged man-shaped gap, shoulders wider than the head end)
  PARTS.holePoly = Array.from({ length: 24 }, (_, i) => { const a = i / 24 * 6.283, rr = 1 + 0.18 * Math.sin(a * 5 + 1) + 0.1 * Math.sin(a * 11), sh = 1 + 0.25 * Math.exp(-4 * (((Math.sin(a)) ** 2 - 1) ** 2));
    return [KX + 0.02 + Math.cos(a) * 0.22 * rr, KY + Math.sin(a) * 0.33 * rr * (a > 1 && a < 2.2 || a > 4.1 && a < 5.3 ? 1.08 : 1)]; });
  const inHole = (x, y) => { let c = false; const P2 = PARTS.holePoly; for (let i = 0, j = P2.length - 1; i < P2.length; j = i++) { const [xi, yi] = P2[i], [xj, yj] = P2[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
  for (const pl of PARTS.planks) {
    let ya = null, yb = null; for (let y = PATCH.y0; y <= PATCH.y1; y += 0.01) if (inHole(pl.xc, y) || inHole(pl.xc - 0.06, y) || inHole(pl.xc + 0.06, y)) { if (ya === null) ya = y; yb = y; }
    if (ya === null) continue;
    ya -= 0.02 + r() * 0.05; yb += 0.02 + r() * 0.05;
    for (const [y0, y1, end] of [[PATCH.y0, ya, 1], [yb, PATCH.y1, -1]]) { if (y1 - y0 < 0.05) continue;
      const gp = new THREE.BoxGeometry(0.15, y1 - y0, 0.04, 1, 4, 1); gp.translate(0, 0, -0.02);
      const pa = gp.attributes.position; for (let k = 0; k < pa.count; k++) { const yy = pa.getY(k), atEnd = end > 0 ? yy > 0 : yy < 0; if (atEnd) pa.setY(k, yy + end * (r() - 0.3) * 0.06 * (pa.getX(k) > 0 ? 1 : -0.6)); }
      gp.computeVertexNormals();
      const pm = M(gp, pl.mat, 0.004); pm.position.set(pl.xc, (y0 + y1) / 2, 0); pm.visible = false; pl.pieces.push(pm); }
    pl.broken = [ya, yb];
  }
  // falling plank chunks and splinters at the crash (rigid, ballistic)
  PARTS.debris = []; const spl = forgeDark('#6a4a30', '#1a0e06', { mid: '#4a321e' });
  for (let k = 0; k < 16; k++) { const big = k < 6, m = M(new THREE.BoxGeometry(big ? 0.13 : 0.03, big ? 0.18 + r() * 0.2 : 0.08 + r() * 0.12, big ? 0.035 : 0.012), big ? PARTS.planks[0].mat : spl, big ? 0.004 : 0.002);
    const a = r() * 6.28; m.visible = false; PARTS.debris.push({ m, p0: V3(KX + Math.cos(a) * 0.18, KY + Math.sin(a) * 0.28, -0.02), v: V3(Math.cos(a) * (0.3 + r() * 0.6), Math.sin(a) * (0.3 + r() * 0.6), big ? -0.5 - r() : 1.2 + r() * 1.6), w: V3(r() * 9 - 4.5, r() * 9 - 4.5, r() * 4), big }); }
  // the scarred bench (thick top with cuts and burns), the oilcloth that unrolls, the three things
  { const tt = forgePlankTex(1.1, 0.58, 909, { base: '#5a3a22', tint: '120,84,50', pw: 0.2, vert: false, extra: (c, w, h, PX, rr) => {
      for (let i = 0; i < 26; i++) { c.strokeStyle = `rgba(18,10,6,${0.5 + rr() * 0.4})`; c.lineWidth = 1 + rr() * 2; c.beginPath(); const x = rr() * w, y = rr() * h, a = rr() * 3; c.moveTo(x, y); c.lineTo(x + Math.cos(a) * (20 + rr() * 60), y + Math.sin(a) * (20 + rr() * 60)); c.stroke(); }
      for (let i = 0; i < 7; i++) { const x = rr() * w, y = rr() * h, rad = 8 + rr() * 26, gg = c.createRadialGradient(x, y, 0, x, y, rad); gg.addColorStop(0, 'rgba(8,4,2,.85)'); gg.addColorStop(0.6, 'rgba(30,14,6,.5)'); gg.addColorStop(1, 'rgba(30,14,6,0)'); c.fillStyle = gg; c.beginPath(); c.arc(x, y, rad, 0, 7); c.fill(); } } });
    const top = toon('#ffffff', '#1c1008', { map: tt, rimAmt: 0.35, rim: '#ffb070', mid: '#5a3c26' });
    const cx = (BENCH.x0 + BENCH.x1) / 2, cy = (BENCH.y0 + BENCH.y1) / 2, bw = BENCH.x1 - BENCH.x0, bl = BENCH.y1 - BENCH.y0;
    PARTS.benchTop = box(bw, bl, 0.08, top, [cx, cy, BENCH.top - 0.04], 0.008);
    const legM = forgeDark('#4a3020', '#160c04', { mid: '#32200f' });
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) box(0.08, 0.08, BENCH.top - 0.08, legM, [cx + sx * (bw / 2 - 0.07), cy + sy * (bl / 2 - 0.08), (BENCH.top - 0.08) / 2], 0.005);
    box(0.06, bl - 0.2, 0.06, legM, [cx, cy, 0.2], 0.004); }
  { const cT = texCanvas(512, 512, (c, w, h) => { const rr = rng(12); c.fillStyle = '#4a5a52'; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 4000; i++) { c.fillStyle = `rgba(${rr() < 0.5 ? '20,26,22' : '140,160,150'},${rr() * 0.12})`; c.fillRect(rr() * w, rr() * h, 2, 2); }
      for (let i = 0; i < 18; i++) { const x = rr() * w, y = rr() * h, rad = 10 + rr() * 50, gg = c.createRadialGradient(x, y, 0, x, y, rad); gg.addColorStop(0, 'rgba(10,8,6,.55)'); gg.addColorStop(1, 'rgba(10,8,6,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); }
      c.strokeStyle = 'rgba(200,210,200,.18)'; c.lineWidth = 3; c.strokeRect(14, 14, w - 28, h - 28); });
    PARTS.clothM = toon('#ffffff', '#141a16', { map: cT, rimAmt: 0.3, rim: '#ffd0a0', mid: '#36423c' }); PARTS.clothM.side = THREE.DoubleSide;
    const n = 30, gC = new THREE.PlaneGeometry(CLOTH.x1 - CLOTH.x0, CLOTH.y1 - CLOTH.y0, 4, n); PARTS.cloth = new THREE.Mesh(gC, PARTS.clothM); PARTS.cloth.receiveShadow = true; PARTS.cloth.castShadow = true; scene.add(PARTS.cloth);
    PARTS.clothBase = Float32Array.from(gC.attributes.position.array);
    PARTS.roll = M(new THREE.CylinderGeometry(0.03, 0.03, CLOTH.x1 - CLOTH.x0, 16).rotateZ(Math.PI / 2), PARTS.clothM, 0.004); }
  const steelT = CK.TX.steel || null;
  PARTS.steel = M(new RoundedBoxGeometry(0.26, 0.042, 0.042, 2, 0.006), CK.toonT('#c2cad6', '#3e4650', { map: steelT, ts: 14, rim: '#ffffff', rimAmt: 1, mid: '#848e9c', spec: 0.5 }), 0.004);
  { const crown = new THREE.CylinderGeometry(0.019, 0.032, 0.014, 8, 1).rotateX(Math.PI / 2).translate(0, 0, 0.007), pav = new THREE.ConeGeometry(0.032, 0.03, 8).rotateX(-Math.PI / 2).translate(0, 0, -0.015);
    const dg = new THREE.BufferGeometry(); { const a = crown.toNonIndexed(), b = pav.toNonIndexed(); const pa = new Float32Array(a.attributes.position.count * 3 + b.attributes.position.count * 3); pa.set(a.attributes.position.array); pa.set(b.attributes.position.array, a.attributes.position.count * 3); dg.setAttribute('position', new THREE.BufferAttribute(pa, 3)); dg.computeVertexNormals(); }
    const dm = toon('#f4fbff', '#5a7cac', { rim: '#ffffff', rimAmt: 1, mid: '#a4c4ec', step: 0.42 }); PARTS.diamond = M(dg, dm, 0.003);
    PARTS.dSpark = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.09), new THREE.MeshBasicMaterial({ map: texCanvas(64, 64, (c) => { const gg = c.createRadialGradient(32, 32, 0, 32, 32, 32); gg.addColorStop(0, 'rgba(255,255,255,1)'); gg.addColorStop(0.15, 'rgba(220,240,255,.8)'); gg.addColorStop(1, 'rgba(200,230,255,0)'); c.fillStyle = gg; c.fillRect(0, 0, 64, 64); c.fillStyle = '#fff'; c.fillRect(30, 0, 4, 64); c.fillRect(0, 30, 64, 4); }), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); scene.add(PARTS.dSpark); }
  PARTS.tung = M(new THREE.CylinderGeometry(0.019, 0.019, 0.24, 18).rotateZ(Math.PI / 2), CK.toonT('#80828a', '#2a2b30', { map: CK.TX.concrete, ts: 40, rim: '#c8ccd4', rimAmt: 0.5, mid: '#5a5c64' }), 0.004);
  PARTS.steel.position.copy(ITEM.steel).add(V3(0, 0, 0.021)); PARTS.diamond.position.copy(ITEM.diamond).add(V3(0, 0, 0.023)); PARTS.tung.position.copy(ITEM.tungsten).add(V3(0, 0, 0.014));
  // the subscribe button (s034+): red plastic, white label, flips to SUBSCRIBED
  { const lab = (txt, col) => texCanvas(512, 160, (c, w, h) => { c.fillStyle = col; c.fillRect(0, 0, w, h); c.font = '900 76px "PB Display", "Arial Black", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#ffffff'; c.fillText(txt, w / 2, h / 2 + 4); });
    PARTS.btnTex = [lab('SUBSCRIBE', '#d8202e'), lab('SUBSCRIBED', '#4a4650')];
    PARTS.btnM = toon('#ffffff', '#5a0a10', { map: PARTS.btnTex[0], rim: '#ffd0c0', rimAmt: 0.7, mid: '#a01820' });
    PARTS.btnBody = new THREE.Mesh(new RoundedBoxGeometry(0.21, 0.07, 0.026, 3, 0.01), [toon('#c81c28', '#4a060c', { rim: '#ffb0a0' }), toon('#c81c28', '#4a060c'), toon('#c81c28', '#4a060c'), toon('#c81c28', '#4a060c'), PARTS.btnM, toon('#c81c28', '#4a060c')]);
    PARTS.btnBody.add(new THREE.Mesh(PARTS.btnBody.geometry, inkMat(0.004))); PARTS.btnBody.castShadow = true; scene.add(PARTS.btnBody);
    PARTS.btnBase = box(0.23, 0.09, 0.012, toon('#2a2a30', '#0a0a0c', { rim: '#ffd0a0' }), [0, 0, 0], 0.003); }
  // Lilia's stool by the door; a second stool shape is the set's own (near the barrel)
  { const sm = forgeDark('#5a3a22', '#1c0e06', { mid: '#40281a' }), [lp] = LIL_AT, sx = lp.x, sy = lp.y; PARTS.stoolAt = V3(sx, sy, 0.5);
    M(new THREE.CylinderGeometry(0.18, 0.18, 0.05, 18).rotateX(Math.PI / 2), sm, 0.006).position.set(sx, sy, 0.5);
    for (let k = 0; k < 3; k++) { const a = k * 2.09 + 0.3; forgeRod(V3(sx + Math.cos(a) * 0.1, sy + Math.sin(a) * 0.1, 0.48), V3(sx + Math.cos(a) * 0.21, sy + Math.sin(a) * 0.21, 0), 0.018, sm); } }
  // a mouse (runs across the bench corner in s001, pops out of the gap in s009)
  { const mm = toon('#7a7478', '#2a2628', { rim: '#ffd0a0', rimAmt: 0.8 }), G2 = new THREE.Group(); scene.add(G2); PARTS.mouse = G2;
    const body = M(geo(...ellipGeo(0.05, 0.03, 0.028)), mm, 0.003); scene.remove(body); G2.add(body);
    const hd = M(geo(...ellipGeo(0.026, 0.02, 0.02)), mm, 0.002); scene.remove(hd); hd.position.set(0.055, 0, 0.008); G2.add(hd);
    for (const s of [-1, 1]) { const e = M(geo(...ellipGeo(0.004, 0.014, 0.014)), toon('#c89aa0', '#5a3a40'), 0.0015); scene.remove(e); e.position.set(0.045, s * 0.016, 0.03); G2.add(e); }
    const tail = M(geo(...tubeGeo([V3(-0.05, 0, 0), V3(-0.09, 0.01, 0.005), V3(-0.13, -0.01, 0.0), V3(-0.16, 0.01, -0.01)], 0.004, 5)), mm, 0.0015); scene.remove(tail); G2.add(tail);
    const eye2 = new THREE.Mesh(new THREE.SphereGeometry(0.004, 6, 4), flatM('#000000')); eye2.position.set(0.075, 0.01, 0.014); G2.add(eye2); G2.visible = false; }
  // rainbow flecks thrown by the diamond body (quads on the walls and floor; crawl while he moves)
  { const fT = texCanvas(64, 64, (c) => { const gg = c.createRadialGradient(32, 32, 0, 32, 32, 32); gg.addColorStop(0, 'rgba(255,255,255,1)'); gg.addColorStop(0.5, 'rgba(255,255,255,.5)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.fillRect(0, 0, 64, 64); });
    const cols = ['#ff5a6a', '#ffb03a', '#fff05a', '#5aff8a', '#5ac8ff', '#a87aff']; PARTS.flecks = [];
    for (let k = 0; k < 90; k++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.06 + r() * 0.05, 0.025 + r() * 0.02), new THREE.MeshBasicMaterial({ map: fT, color: hex(cols[k % 6]), transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      const wall = k % 3; let p, n;
      if (wall === 0) { p = V3(FORGE_X1 - 0.02, 0.3 + r() * 5.4, 0.3 + r() * 2.6); n = V3(-1, 0, 0); } else if (wall === 1) { p = V3(-1 + r() * 4.8, FORGE_Y1 - 0.02, 0.3 + r() * 2.6); n = V3(0, -1, 0); } else { p = V3(0.5 + r() * 3.2, 0.2 + r() * 3.6, 0.012); n = V3(0, 0, 1); }
      m.position.copy(p); m.lookAt(p.clone().add(n)); m.rotateZ(r() * 3); scene.add(m); m.visible = false; PARTS.flecks.push({ m, p, n, ph: r() * 6.28, sp: 0.4 + r() }); } }
  // the crack across the diamond chest (white, jagged), branches after the replay
  PARTS.crack = M(new THREE.BufferGeometry(), flatM('#1c2a48'), 0.0, false); PARTS.crack2 = M(new THREE.BufferGeometry(), flatM('#1c2a48'), 0.0, false);   // dark ink: a white crack vanished on white diamond
  PARTS.chips = Array.from({ length: 7 }, (_, k) => { const m = M(new THREE.OctahedronGeometry(0.012 + r() * 0.01, 0), toon('#eaf8ff', '#6a8cb8', { rim: '#ffffff', rimAmt: 1 }), 0.002); m.visible = false; return { m, v: V3((r() - 0.2) * 1.2, (r() - 0.5) * 1.4, 0.4 + r() * 1.2), w: r() * 12 }; });
  // dust cloud (crash) + dust trickle in the cellar shaft: soft sprites
  { const dT = texCanvas(64, 64, (c) => { const gg = c.createRadialGradient(32, 32, 0, 32, 32, 32); gg.addColorStop(0, 'rgba(255,255,255,.75)'); gg.addColorStop(0.5, 'rgba(255,255,255,.3)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.fillRect(0, 0, 64, 64); });
    PARTS.puffs = Array.from({ length: 40 }, (_, k) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: dT, color: hex('#c8a888'), transparent: true, depthWrite: false, opacity: 0 })); sp.visible = false; scene.add(sp); return { sp, a: r() * 6.28, d: 0.2 + r() * 0.5, h: r(), s: 0.3 + r() * 0.6, k: r() }; }); }
  // sparks off the file (s016) and the white-hot coal (s025): additive streaks / an emissive lump with its own light
  { const n = 80, pos = new Float32Array(n * 6); const gS = new THREE.BufferGeometry(); gS.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    PARTS.sparks = new THREE.LineSegments(gS, new THREE.LineBasicMaterial({ color: hex('#ffd890'), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); PARTS.sparks.frustumCulled = false; scene.add(PARTS.sparks); PARTS.sparkSeeds = Array.from({ length: n }, () => [r(), r(), r(), r()]); PARTS.sparks.visible = false; }
  { PARTS.coalM = new THREE.MeshBasicMaterial({ color: hex('#fff4c8') }); PARTS.coal = new THREE.Mesh(new THREE.IcosahedronGeometry(0.045, 1), PARTS.coalM); PARTS.coal.add(new THREE.Mesh(PARTS.coal.geometry, inkMat(0.003))); scene.add(PARTS.coal);
    { const pa = PARTS.coal.geometry.attributes.position; for (let k = 0; k < pa.count; k++) { const v = V3(pa.getX(k), pa.getY(k), pa.getZ(k)); v.multiplyScalar(0.8 + 0.4 * Math.abs(Math.sin(v.x * 300 + v.y * 170))); pa.setXYZ(k, v.x, v.y * 0.85, v.z * 0.7); } PARTS.coal.geometry.computeVertexNormals(); }
    PARTS.coalL = new THREE.PointLight(hex('#ffb050'), 0, 1.6, 1.5); scene.add(PARTS.coalL); PARTS.coal.visible = false;
    PARTS.ash = Array.from({ length: 14 }, () => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.006 + r() * 0.006, 0), flatM('#6a6460')); m.visible = false; scene.add(m); return { m, v: V3((r() - 0.5) * 0.4, (r() - 0.5) * 0.4, 0.1 + r() * 0.3) }; }); }
  // cellar: smashed jars, pickled cucumbers on the floor, brine drips; two jars survive (side by side on the middle shelf)
  { const [cx0, cx1, cy0, cy1, cz0] = FORGE_LIVE.cellarBox; PARTS.jarsHidden = [];
    scene.traverse(m => { if (m.isMesh && m.geometry.type === 'CylinderGeometry' && m.geometry.parameters.radiusTop > 0.3 && FORGE_LIVE.cellar.includes(m) && m.position.y > FORGE_LIVE.cellarBox[2] + 1.0) { m.visible = false; PARTS.jarsHidden.push(m); }   // the barrel in the sight line of the hand hold (s028)
    if (m.isMesh && m.geometry.type === 'CylinderGeometry' && FORGE_LIVE.cellar.includes(m) && m.position.y > cy1 - 0.3 && m.geometry.parameters.radiusTop <= 0.075) { m.visible = false; PARTS.jarsHidden.push(m); } });
    PARTS.cellarExtra = [];
    const reg2 = m => { PARTS.cellarExtra.push(m); return m; };
    const glassM = toon('#c8d8c8', '#3a4a44', { rim: '#ffffff', rimAmt: 1 }), brineM = toon('#a8a040', '#3a3810', { rim: '#ffffa0', rimAmt: 0.6 }), cucM = toon('#5a7a2a', '#1e2a0a', { rim: '#d8f0a0', rimAmt: 0.8, mid: '#3e5a1a' });
    // shelf stumps of broken jars (a bottom ring + 3 shards each)
    for (const z of [-2.1, -1.5, -0.9]) for (let k = 0; k < 9; k++) { if (z === -1.5 && (k === 4 || k === 5)) continue; const jx = cx0 + 0.3 + k * 0.32 + r() * 0.04, jy = cy1 - 0.2, zz = z + 0.02;
      const b = reg2(M(new THREE.CylinderGeometry(0.07, 0.07, 0.03 + r() * 0.04, 14, 1, true).rotateX(Math.PI / 2), glassM, 0.002)); b.position.set(jx, jy, zz + 0.025); b.material = glassM;
      for (let s = 0; s < 3; s++) { const sh = reg2(M(new THREE.BoxGeometry(0.03 + r() * 0.03, 0.004, 0.04 + r() * 0.05), glassM, 0.0015)); sh.position.set(jx + (r() - 0.5) * 0.16, jy - 0.05 + (r() - 0.5) * 0.08, zz + 0.04 + r() * 0.03); sh.rotation.set(r() * 3, r() * 3, r() * 3); } }
    // the two survivors
    PARTS.jar2 = [0, 1].map(k => { const G2 = new THREE.Group(); scene.add(G2); reg2(G2); const hh = 0.24;
      const j = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, hh, 18).rotateX(Math.PI / 2), toon('#9ab890', '#28382a', { rim: '#ffffff', rimAmt: 1, mid: '#6a8a64' })); j.position.z = hh / 2; j.castShadow = true; j.add(new THREE.Mesh(j.geometry, inkMat(0.004))); G2.add(j);
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.03, 18).rotateX(Math.PI / 2), forgeDark('#8a6a3a', '#2a1a0a')); lid.position.z = hh + 0.015; lid.add(new THREE.Mesh(lid.geometry, inkMat(0.003))); G2.add(lid);
      for (let c2 = 0; c2 < 4; c2++) { const cc = new THREE.Mesh(geo(...capsuleGeo(0.12, 0.022, 0.02)), cucM); cc.scale.set(0.8, 0.8, 0.9); cc.position.set((c2 - 1.5) * 0.018, (c2 % 2 - 0.5) * 0.02, 0.03); G2.add(cc); }
      const lab = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.08), new THREE.MeshBasicMaterial({ map: texCanvas(128, 96, (c, w, h) => { c.fillStyle = '#efe4c8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#6a4a2a'; c.lineWidth = 4; c.strokeRect(4, 4, w - 8, h - 8); c.fillStyle = '#3a2a1a'; c.font = 'bold 26px serif'; c.textAlign = 'center'; c.fillText(k ? 'DILL' : 'GARLIC', w / 2, h / 2 + 8); }) }));
      lab.position.set(0, -0.077, 0.11); lab.lookAt(V3(0, -1, 0.11)); G2.add(lab);
      G2.position.set(cx0 + 0.3 + (4 + k) * 0.32 - 0.1 + k * -0.12, cy1 - 0.2, -1.5 + 0.02); return G2; });
    // cucumbers and glass on the floor, a brine puddle under the shelves
    for (let k = 0; k < 26; k++) { const c3 = reg2(M(geo(...capsuleGeo(0.09 + r() * 0.05, 0.022, 0.018)), cucM, 0.003)); c3.position.set(cx0 + 0.3 + r() * 2.6, cy1 - 0.25 - r() * 0.9, cz0 + 0.02); c3.quaternion.setFromUnitVectors(ZUP, V3(Math.cos(k), Math.sin(k), 0.05).normalize()); }
    for (let k = 0; k < 30; k++) { const sh = reg2(M(new THREE.BoxGeometry(0.02 + r() * 0.05, 0.004, 0.02 + r() * 0.04), glassM, 0.0015)); sh.position.set(cx0 + 0.3 + r() * 2.6, cy1 - 0.2 - r() * 1.0, cz0 + 0.004); sh.rotation.set(Math.PI / 2 * 0 + (r() - 0.5) * 0.3, (r() - 0.5) * 0.3, r() * 3); }
    const pud = reg2(new THREE.Mesh(new THREE.CircleGeometry(0.9, 28), new THREE.MeshBasicMaterial({ color: hex('#5a5420'), transparent: true, opacity: 0.55, depthWrite: false }))); pud.scale.set(1.6, 0.5, 1); pud.position.set((cx0 + cx1) / 2, cy1 - 0.45, cz0 + 0.003); scene.add(pud);
    PARTS.drips = Array.from({ length: 10 }, (_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.008, 6, 4), flatM('#e8e090', 1.2)); scene.add(m); reg2(m); return { m, x: cx0 + 0.4 + k * 0.28, ph: r(), z0: [-2.1, -1.5, -0.9][k % 3] }; });
    // the crater where he landed: broken flags tilted up around a dent
    for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283 + r() * 0.3, d = 0.42 + r() * 0.18, f = reg2(M(new THREE.BoxGeometry(0.18 + r() * 0.16, 0.14 + r() * 0.1, 0.05), toon('#6a5e52', '#1a1410', { rim: '#ffd0a0', rimAmt: 0.6, mid: '#4a4038' }), 0.004));
      f.position.set(KX + Math.cos(a) * d, KY + Math.sin(a) * d, CEL_Z + 0.02 + r() * 0.03); f.rotation.set(Math.sin(a) * 0.35, -Math.cos(a) * 0.35, a); }
    const dent = reg2(new THREE.Mesh(new THREE.CircleGeometry(0.45, 24), new THREE.MeshBasicMaterial({ color: hex('#120c08'), transparent: true, opacity: 0.7, depthWrite: false }))); dent.position.set(KX, KY, CEL_Z + 0.004); scene.add(dent);
    for (const m of PARTS.cellarExtra) m.visible = false; }
  // the chalk ladder drawn on the cellar wall (s029) and over the three objects (s003): 2D overlays, see chalkLadder()
  // Bram's chalk word under the tally (s033): strokes hidden behind his back; never readable here
  PARTS.chalkWord = plane(0.6, 0.18, new THREE.MeshBasicMaterial({ map: texCanvas(300, 90, (c, w, h) => { const rr = rng(77); c.strokeStyle = 'rgba(240,236,226,.9)'; c.lineWidth = 6; c.lineCap = 'round'; for (let k = 0; k < 9; k++) { c.beginPath(); const x = 20 + k * 30; c.moveTo(x, 20 + rr() * 10); c.quadraticCurveTo(x + 18, 40 + rr() * 30, x + 6, 70); c.stroke(); } }), transparent: true, depthWrite: false }), V3(1.6, FORGE_Y1 - 0.015, 1.34), V3(0, -1, 0));
  PARTS.chalkWord.visible = false;
}

// ================================================================ characters
const KC = CH[0]; kmatChar(KC);
for (const s of ['L', 'R']) setBare(KC, s, true);
HOME.K = [V3(KX, KY, 0), 0];
// marks of his age (BIBLE): brass freckle L wrist, glass nail L index, rubber knuckle (L middle), bark patch L elbow (under the sleeve);
// from this chunk: brushed-steel patch L shoulder, diamond chip in the L eyebrow, tungsten stripe down the left ribs
const MARK = {}, SH_R = 0.072;
{ MARK.brass = new THREE.Mesh(new THREE.CircleGeometry(0.009, 14), toon('#e0a63c', '#6a4410', { rim: '#fff3c4', rimAmt: 1 })); scene.add(MARK.brass);
  MARK.rubber = new THREE.Mesh(geo(...ellipGeo(0.012, 0.011, 0.004, 14, 8)), toon('#e0503e', '#5e1410', { rim: '#ffd0c4', rimAmt: 0.8 })); scene.add(MARK.rubber);
  KC.o.nl0L.material = toon('#bfeaf4', '#3c7890', { rim: '#ffffff', rimAmt: 1, mid: '#7cc0d6' });
  MARK.steel = new THREE.Mesh(new THREE.SphereGeometry(SH_R, 22, 8, 0, Math.PI * 2, 0, 0.8),   // a curved shell that hugs the shoulder (not a flat disc)
     toon('#aeb8c6', '#2e3440', { rim: '#ffffff', rimAmt: 1, mid: '#6e7888' })); scene.add(MARK.steel);
  MARK.chip = new THREE.Mesh(new THREE.OctahedronGeometry(0.012, 0), toon('#f0fbff', '#6a8cb8', { rim: '#ffffff', rimAmt: 1 })); scene.add(MARK.chip);
  MARK.chipGlint = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.07), PARTS.dSpark ? null : null); }
const bram = CK.person('bram', { home: BRAM_AT, keys: [[0, CK.P0()]] });
const lil = CK.person('lilia14', { home: LIL_AT, keys: [[0, CK.P0()]] });
const hammer = CK.hammerProp({ len: 0.36 }); const fileP = (() => { const g2 = new THREE.Group(); scene.add(g2); const st = CK.toonT('#7a828c', '#24282e', { map: CK.TX.steel, ts: 30, rim: '#ffffff', rimAmt: 0.8 });
  const bl = M(new THREE.BoxGeometry(0.02, 0.26, 0.006), st, 0.002); scene.remove(bl); bl.position.set(0, 0.17, 0); g2.add(bl); const hd = M(geo(...capsuleGeo(0.1, 0.014, 0.012, 10, 3)), forgeDark('#6a4a2a', '#24140a'), 0.003); scene.remove(hd); hd.position.set(0, -0.05, 0); hd.quaternion.setFromUnitVectors(ZUP, V3(0, 1, 0)); g2.add(hd); g2.userData.tip = () => bl.localToWorld(V3(0, 0.1, 0)); return g2; })();
const tongs = CK.tongsProp(); tongs.userData.heat(0);
const book = CK.notebookProp();
const pencil = (() => { const G2 = new THREE.Group(); scene.add(G2); const m = M(geo(...capsuleGeo(0.13, 0.0055, 0.0055, 8, 2)), toon('#e8b020', '#8a5a08', { rim: '#fff' }), 0.002); scene.remove(m); m.quaternion.setFromUnitVectors(ZUP, V3(1, 0.15, -0.55).normalize()); m.position.set(-0.03, 0.01, 0.0); G2.add(m);
  const tip = M(new THREE.ConeGeometry(0.0055, 0.02, 8).rotateX(Math.PI / 2), toon('#3a3030', '#0a0808'), 0.001); scene.remove(tip); tip.position.copy(V3(1, 0.15, -0.55).normalize().multiplyScalar(0.105).add(V3(-0.03, 0.01, 0))); tip.quaternion.copy(m.quaternion); G2.add(tip); return G2; })();

// ================================================================ Kirito: poses (core P(), his local frame: x forward, y left; heights over his home)
const KST = P({ cL: 0.4, cR: 0.4, hz: 0.85, lean: 0.04, twist: 0.0, hp: 0.06, LF: [0.05, 0.13], RF: [-0.04, -0.13], LH: [0.04, 0.27, 0.8], RH: [0.04, -0.27, 0.8], poleL: [-0.3, 0.6, -1], poleR: [-0.3, -0.6, -1], idle: 1 });
const KTOUCH = (side, tgtY) => add(KST, { lean: 0.32, twist: side === 'L' ? -0.18 : 0.18, hp: 0.38, hyw: side === 'L' ? 0.12 : -0.12, hz: 0.83,
  [side + 'H']: [0.44, tgtY, 0.86], ['c' + side]: 0.85, ['ix' + side]: 1, ['pr' + side]: 1.45, ['wf' + side]: 0.7, LF: [0.1, 0.13], RF: [-0.06, -0.13],
  ['pole' + side]: [-0.3, side === 'L' ? 1 : -1, -0.5] });
const KT_STEEL = KTOUCH('L', 0.23), KT_DIA = KTOUCH('L', 0.0), KT_TUNG = KTOUCH('L', -0.23);
const KSTIFF = add(KST, { hp: 0.32, hyw: 0.0, lean: 0.06, LH: [0.1, 0.3, 0.86], RH: [0.08, -0.3, 0.85], cL: 0.55, cR: 0.5, idle: 0 });   // steel statue, looking down at the floor
const KADMIRE = add(KST, { hp: 0.3, lean: 0.08, LH: [0.3, 0.12, 1.12], RH: [0.3, -0.14, 1.1], cL: 0.15, cR: 0.15, prL: -0.9, prR: -0.9, poleL: [-0.4, 0.8, -0.6], poleR: [-0.4, -0.8, -0.6] });
const KHIT = add(KST, { lean: -0.32, hp: -0.3, twist: -0.12, hz: 0.82, RH: [0.02, -0.3, 0.82], LH: [0.34, 0.14, 1.0], cL: 0.75, prL: -1.4, poleL: [-0.3, 1, -0.5], cR: 0.2, LF: [0.02, 0.14], RF: [-0.14, -0.14] });
const KCRACK = add(KST, { lean: 0.12, hp: 0.45, twist: -0.05, RH: [0.08, -0.28, 0.84], LH: [0.36, 0.12, 1.1], cR: 0.3, cL: 0.7, prL: -1.2, poleL: [-0.3, 1, -0.5] });   // looks down at the crack on his forearm
const KOFFER = add(KST, { hp: 0.25, lean: 0.06, RH: [0.06, -0.28, 0.82], LH: [0.4, 0.1, 1.02], cL: 0.75, prL: -1.4, cR: 0.3, poleL: [-0.3, 1, -0.5] });   /* the bare LEFT forearm held out level in front, clear of the hoodie: the hammer and the crack on it read */
let PRX = 1.6, WFX = 1.2;
const KSCRATCH0 = add(KOFFER, { RH: [0.2, 0.075, 1.05], cR: 0.85, ixR: 1, prR: PRX, wfR: WFX, poleR: [-0.3, -1, 0.2] });   /* left forearm held out level (as for the hammer); the right index nail rests on top of it */
const KSCRATCH1 = add(KSCRATCH0, { RH: [0.31, 0.065, 1.04] });   // the nail drags along the forearm toward the wrist
const KFILE = add(KST, { lean: 0.3, hp: 0.4, twist: -0.12, hz: 0.83, LH: [0.5, 0.06, 0.88], cL: 0.4, prL: 0.25, poleL: [-0.2, 1, -0.2], RH: [0.12, -0.28, 0.84], LF: [0.1, 0.13] });
const KDROP = add(KST, { hp: 0.25, LH: [0.05, 0.3, 0.95], RH: [0.05, -0.3, 0.95], cL: 0.2, cR: 0.2, idle: 0 });
const KLIE = P({ hz: 0.13, lean: -1.25, hp: -0.15, hyw: 0.2, twist: 0.05, LF: [0.62, 0.17], RF: [0.55, -0.2], LH: [-0.05, 0.42, 0.72], RH: [0.0, -0.42, 0.72], cL: 0.3, cR: 0.3, idle: 1, poleL: [-0.5, 0.6, -0.4], poleR: [-0.5, -0.6, -0.4] });
const KSIT = P({ hz: 0.16, lean: 0.12, hp: -0.1, twist: 0, LF: [0.5, 0.16], RF: [0.48, -0.16], LH: [0.2, 0.28, 0.72], RH: [0.25, -0.26, 0.72], cL: 0.35, cR: 0.35, idle: 1, poleL: [-0.5, 0.6, -0.4], poleR: [-0.5, -0.6, -0.4] });
const KSIT_UP = add(KSIT, { hp: -0.62, lean: -0.05 });
const KSIT_PALM = add(KSIT, { hp: 0.3, LH: [0.5, 0.2, 1.06], cL: 0.15, puL: 1, prL: 0, wfL: -0.2, poleL: [-0.5, 0.8, -0.3], lean: 0.18 });
const KSIT_BLOW = add(KSIT_PALM, { lean: 0.36, hp: 0.42 });
const KSIT_HOLD = add(KSIT, { RH: [0.34, -0.36, 1.14], cR: 0.4, prR: 0.3, hp: 0.12, hyw: -0.25, hr: 0, roll: 0, LH: [0.2, 0.28, 0.72] });
const KSIT_GASP = add(KSIT_HOLD, { lean: -0.2, hp: -0.12, hyw: -0.45 });
const KCST = add(KST, { hp: -0.25, hyw: 0.35 });   // cellar: standing, looking up at the chalk ladder on the wall to his left
const KLIFT = add(KST, { hp: 0.35, hyw: 0.3, LH: [0.08, 0.24, 0.9], cL: 0.4, poleL: [-0.3, 1, -0.6], RH: [0.06, -0.3, 0.82], twist: -0.15, lean: 0.06 });   // lifts the hoodie on the left
const KKNOCK0 = add(KLIFT, { RH: [0.14, 0.08, 1.02], cR: 1.0, prR: 0.4, poleR: [-0.3, -1, -0.3], LH: [-0.05, 0.36, 1.2], cL: 0.4, poleL: [-0.3, 1, 0.2], twist: 0.25 }), KKNOCK1 = add(KKNOCK0, { RH: [0.05, 0.15, 1.0] });   /* left elbow up, right knuckles on his own left ribs (it read as touching Lilia) */
const KPEEK = add(KST, { hp: 0.05 }), KPEEK_L = add(KPEEK, { roll: -0.22, hx: 0.0, hy: 0.12, hyw: -0.15 }), KPEEK_R = add(KPEEK, { roll: 0.22, hy: -0.12, hyw: 0.15 });
const KWARY = add(KST, { hp: 0.42, lean: 0.1, cL: 0.5, cR: 0.5 });
const KGLANCE = add(KWARY, { hyw: -0.75, hp: 0.15 });
const KPEEL0 = add(KWARY, { LH: [0.3, 0.06, 1.08], RH: [0.32, -0.02, 1.1], cL: 0.2, cR: 0.75, prL: 0.6, prR: 0.9, poleL: [-0.4, 0.8, -0.5], poleR: [-0.4, -0.8, -0.5], hp: 0.3 });
const KPEEL1 = add(KPEEL0, { RH: [0.34, -0.16, 1.08] });
const KTAP0 = add(KTOUCH('L', 0.0), { hp: 0.4 }), KTAP_UP = add(KTAP0, {});
const KGRIN = add(KST, { hp: -0.02, hyw: -0.1, LH: [0.1, 0.27, 0.82], cL: 0.3 });

function kHome(t) {
  if (t < TCUT) return [V3(KX, KY, -sinkZ(t)), 0];
  if (t < 58.81) { const k = t - TCUT; return [V3(KX, KY, Math.max(CEL_Z, -sinkZ(TCUT) - 4.9 * k * k)), 0]; }
  if (t < 60.6) return [V3(2.7, 3.9, 0), Math.PI / 2];
  if (t < 62.45) return [V3(1.95, 4.72, 0), Math.PI / 2];
  return [V3(2.71, 0.92, 0), Math.PI / 2];
}
// how deep the steel (and later the tungsten) feet have sunk into the planks
function sinkZ(t) {
  let z = 0;
  if (t >= 9.62) z = 0.06 * EASE.snap(clamp((t - 9.62) / 0.06, 0, 1));
  if (t >= 9.98) z = 0.06 + 0.06 * EASE.snap(clamp((t - 9.98) / 0.06, 0, 1));   // two 2-frame drops: ankle, then shin
  if (t >= 10.1) z = 0.12 + 0.01 * clamp((t - 10.1) / 3.0, 0, 1);
  if (t >= 13.4) z = 0.13 + 0.04 * EASE.io(clamp((t - 13.4) / 1.5, 0, 1));   // the insert: he keeps sliding down into the bowed boards
  if (t >= 18.8) z = 0.17 * (1 - EASE.io(clamp((t - 18.8) / 0.45, 0, 1)));   // diamond: light again, he steps up out of the holes
  if (t >= 30.85 && t < TCUT) z = 0.03 * EASE.in(clamp((t - 30.85) / 0.45, 0, 1));
  return z;
}
const RT = 19.72;   // hammer hits the diamond chest
KEYS = { K: [
  [0, KST], [6.95, KST], [7.5, KT_STEEL, 'io'], [9.34, KT_STEEL], [9.5, add(KSTIFF, { idle: 1 }), 'out'], [10.2, KSTIFF, 'io'], [16.55, KSTIFF],
  [17.25, KT_DIA, 'io'], [18.3, KT_DIA], [18.55, add(KT_DIA, { hp: 0.2 }), 'out'], [18.85, add(KADMIRE, { LF: [0.12, 0.13] }), 'io'], [19.3, KOFFER, 'io'], [19.62, add(KOFFER, { hp: 0.2 })],   /* sleeve pushed up, the bare diamond forearm held out: 'go on' */
  [19.72, KHIT, 'snap'], [20.05, add(KHIT, { lean: -0.22 }), 'out'], [20.15, add(KHIT, { lean: -0.2 })], [20.9, KCRACK, 'io'], [21.9, KCRACK],
  [22.05, KSCRATCH0, 'io'], [22.15, KSCRATCH0], [22.75, KSCRATCH1, 'io'], [23.0, KSCRATCH1], [24.7, add(KCRACK, { hp: 0.3 }), 'io'], [25.15, KFILE, 'io'], [27.0, KFILE],
  [28.9, KST, 'io'], [29.2, KT_TUNG, 'io'], [30.35, KT_TUNG], [30.45, add(KDROP, { idle: 1 }), 'out'], [30.9, add(KDROP, { hp: 0.4 }), 'io'], [31.3, KDROP],
  [31.6, add(KDROP, { LH: [0.0, 0.32, 1.3], RH: [0.0, -0.32, 1.3], cL: 0.1, cR: 0.1, hp: -0.3 }), 'out'], [32.0, KLIE, 'io'], [36.35, KLIE],
  [37.0, KSIT, 'io'], [37.3, KSIT_UP, 'io'], [38.1, KSIT_UP], [38.8, add(KSIT_UP, { hyw: 0.9, hp: -0.25 }), 'io'], [40.0, add(KSIT_UP, { hyw: 1.2, hp: -0.1 }), 'io'], [41.9, add(KSIT_UP, { hyw: 1.15 })],
  [42.3, add(KSIT_PALM, { hp: -0.45 }), 'io'], [43.1, add(KSIT_PALM, { hp: -0.3 })], [43.4, KSIT_PALM, 'io'], [43.5, add(KSIT_PALM, { LH: [0.5, 0.2, 1.02] }), 'out'], [43.65, KSIT_PALM, 'io'], [46.0, KSIT_PALM],
  [46.25, KSIT_BLOW, 'io'], [46.6, KSIT_BLOW], [47.0, add(KSIT_HOLD, { cR: 0.08, puR: 1, prR: 0 }), 'io'], [47.5, add(KSIT_HOLD, { cR: 0.08, puR: 1, prR: 0 })], [47.68, add(KSIT_HOLD, { cR: 0.55, puR: 1, prR: 0 }), 'out'], [50.2, add(KSIT_HOLD, { cR: 0.55, puR: 1, prR: 0 })], [50.3, KSIT_GASP, 'snap'], [50.93, KSIT_GASP],
  [50.94, KCST], [52.9, KCST], [53.2, KLIFT, 'io'], [54.3, KKNOCK0], [54.45, KKNOCK1, 'snap'], [54.55, KKNOCK0, 'out'], [54.75, KKNOCK1, 'snap'], [54.85, KKNOCK0, 'out'], [55.05, add(KKNOCK0, { hp: 0.62 }), 'io'], [55.3, add(KKNOCK0, { hp: 0.42 }), 'io'], [57.85, add(KKNOCK0, { hp: 0.42 })], [58.1, add(KKNOCK1, { hp: 0.42 }), 'snap'], [58.22, add(KKNOCK0, { hp: 0.42 }), 'out'], [58.8, KLIFT],   /* lead: no stripe reveal, hoodie down: knuckles on his side through the hoodie (TUNK), a small resigned nod; the second knock in s032c */
  [58.82, KPEEK], [60.8, KPEEK], [60.95, KPEEK_L, 'io'], [61.25, KPEEK_L], [61.4, KPEEK_R, 'io'], [61.75, KPEEK_R], [62.0, KPEEK, 'io'], [62.44, KPEEK],
  [62.46, KWARY], [63.85, KWARY], [64.0, KGLANCE, 'io'], [64.3, KGLANCE], [64.5, KPEEL0, 'io'], [64.75, KPEEL0], [65.05, KPEEL1, 'io'], [65.25, KTAP0, 'io'],
  [65.6, add(KTAP0, { LH: [0.44, 0.0, 0.85] }), 'in'], [66.25, add(KTAP0, { LH: [0.44, 0.0, 0.85] })], [66.45, add(KTAP0, { LH: [0.36, 0.06, 0.98], ixL: 0.6, cL: 0.6 }), 'out'],   /* the fingertip stays on the button while the ring fills and fades */
  [66.6, KGRIN, 'io'], [68, KGRIN]] };
// faces (core EMO: calm smug joy irrit shock pain dizzy; never angry/grit: teeth), blinks, eye darts toward the cause
K_FACE = [[[0, 'calm'], [7.0, 'irrit', 0.2], [9.3, 'shock', 0.08], [10.6, 'calm', 0.5], [13.3, 'shock', 0.1], [14.5, 'irrit', 0.3], [18.3, 'shock', 0.08], [18.9, 'joy', 0.2],
  [19.5, 'shock', 0.04], [19.66, 'shock', 0.04],   /* he sees the hammer coming (also the replay's face) */ [19.74, 'pain', 0.04], [20.3, 'shock', 0.2], [21.95, 'calm', 0.3], [22.3, 'smug', 0.3], [24.8, 'calm', 0.3], [25.4, 'smug', 0.2], [26.9, 'calm', 0.3],
  [29.25, 'irrit', 0.2], [30.25, 'calm', 0.2], [30.95, 'shock', 0.06], [32.0, 'dizzy', 0.1], [36.6, 'pain', 0.2], [37.25, 'shock', 0.15], [38.2, 'calm', 0.3], [40.3, 'irrit', 0.3],
  [42.3, 'calm', 0.3], [43.4, 'shock', 0.06], [43.9, 'calm', 0.4], [45.4, 'smug', 0.3], [46.2, 'calm', 0.2], [47.4, 'calm', 0.2], [50.25, 'shock', 0.05], [50.7, 'joy', 0.3],
  [51.0, 'calm', 0.3], [52.6, 'irrit', 0.3], [54.4, 'calm', 0.2], [56.6, 'calm'], [58.82, 'calm'], [60.9, 'smug', 0.15], [61.9, 'irrit', 0.2], [62.46, 'irrit'], [64.0, 'calm', 0.15],
  [64.5, 'irrit', 0.2], [65.6, 'shock', 0.05], [66.1, 'calm', 0.2], [66.6, 'joy', 0.15]],
  [1.2, 4.6, 8.2, 11.4, 15.6, 21.1, 24.0, 27.5, 33.0, 38.7, 41.4, 44.6, 48.0, 52.0, 55.8, 59.6, 62.9, 64.2, 67.1],
  [[7.0, 0.3, -0.5], [9.35, 0.0, -0.8], [10.6, 0.2, -0.9], [13.3, 0.0, -1.0], [17.2, 0.3, -0.6], [18.9, 0.2, -0.5], [19.5, 0.6, 0.1], [20.2, 0.0, -0.8], [22.0, 0.2, -0.7],
    [24.8, 0.5, 0.0], [25.3, 0.3, -0.7], [29.2, -0.1, -0.6], [30.9, 0.0, -0.9], [37.2, 0.0, 1.0], [38.8, 0.6, 0.3], [40.3, 0.7, 0.0], [42.3, 0.0, 0.9], [43.4, 0.2, -0.8], [46.2, 0.2, -0.7],
    [47.4, -0.5, -0.3], [50.3, -0.6, 0.2], [51.0, 0.6, 0.4], [53.2, 0.4, -0.8], [55.3, -0.3, -0.2], [58.82, 0.0, 0.2], [60.95, -0.6, 0.0], [61.4, 0.6, 0.0], [62.46, 0.0, -0.7],
    [64.0, -0.8, -0.2], [64.3, 0.0, -0.7], [66.6, 0.0, 0.0]]];

// ================================================================ Bram (cast kit). Keys in his frame (x forward, y left), world targets for contact.
const BP = CK.P0({ lean: 0.12, hp: -0.12, hz: 0.77, LH: [0.06, 0.26, 0.72], RH: [0.06, -0.26, 0.72] });
const BRAM2 = [V3(2.62, 2.62, 0), -2.09];
bram.held.R = hammer; bram.grip = { R: true };
bram.home = t => t < 5.45 ? BRAM_AT : t < 58.81 ? (t >= 33.9 && t < 35.98 ? [V3(2.2, 2.72, 0), -Math.PI / 2] : t >= 42.0 && t < 45.16 ? [V3(2.22, 2.5, 0), -Math.PI / 2] : BRAM2)
  : t < 62.3 ? [V3(1.62 + (t > 61.95 ? (t - 61.95) * 1.1 : 0), 5.58 - (t > 61.95 ? (t - 61.95) * 0.4 : 0), 0), Math.PI / 2 - (t > 61.95 ? 1.2 * clamp((t - 61.95) / 0.3, 0, 1) : 0)] : [V3(2.25, 0.25, 0), 0.88];
const BK = (kw) => CK.PK(BP, kw);
bram.keys = [
  [0, BK({ lean: 0.5, hp: 0.25, LH: [0.4, 0.12, 0.8], RH: [0.4, -0.08, 0.8], LHc: CK.CURL.cup, RHc: CK.CURL.cup })], [0.32, BK({ lean: 0.5, hp: 0.3, LH: [0.42, 0.12, 0.8], RH: [0.42, -0.08, 0.8] })],
  [0.42, BK({ lean: 0.58, hp: 0.3, LH: [0.5, 0.12, 0.82], RH: [0.5, -0.08, 0.82], LHc: CK.CURL.open, RHc: CK.CURL.open }), 'snap'], [1.0, BK({ lean: 0.5, hp: 0.35, LH: [0.44, 0.18, 0.82], RH: [0.44, -0.12, 0.82] }), 'out'],
  [2.6, BK({ lean: 0.4, hp: 0.3, LH: [0.38, 0.2, 0.82], RH: [0.4, -0.14, 0.82] })], [3.15, BK({ lean: 0.4, hp: 0.3 })],
  [4.4, BK({ lean: 0.45, hp: 0.4, RH: [0.5, -0.12, 0.8], RHc: CK.CURL.grip, RHa: 1.9 })], [5.45, BK({ lean: 0.45, hp: 0.4, RH: [0.5, -0.12, 0.8], RHc: CK.CURL.grip, RHa: 1.9 })],
  [5.5, BK({ lean: 0.1, hp: 0.05, RH: [0.3, -0.2, 0.86], RHc: CK.CURL.grip, RHa: 1.6, yaw: 0.0 })], [5.85, BK({ lean: 0.1, hp: 0.0, RH: [0.5, -0.12, 1.12], RHc: CK.CURL.grip, RHa: 1.55, yaw: 0.9, twist: 0.2 }), 'snap'],
  [7.54, BK({ lean: 0.1, hp: 0.0, RH: [0.5, -0.12, 1.12], RHc: CK.CURL.grip, RHa: 1.55, yaw: 0.9, twist: 0.2 })],
  [7.6, BK({ RHc: CK.CURL.grip, RHa: 0.2, RH: [0.08, -0.27, 0.74] })], [15.3, BK({ RHc: CK.CURL.grip, RHa: 0.2, RH: [0.08, -0.27, 0.74], hp: 0.1 })],
  [15.9, BK({ RHc: CK.CURL.grip, RHa: 0.2, RH: [0.08, -0.27, 0.78], hp: 0.28, hz: 0.79, lean: 0.06 }), 'io'], [16.6, BK({ RHc: CK.CURL.grip, RHa: 0.2, RH: [0.06, -0.27, 0.7], hp: 0.36, hz: 0.76, lean: 0.16 }), 'io'],
  [19.3, BK({ RHc: CK.CURL.grip, RHa: 0.3, RH: [0.06, -0.27, 0.7], hp: 0.0 })],
  [19.6, BK({ RHc: CK.CURL.grip, RHa: 1.3, RH: [-0.1, -0.42, 1.2], twist: -0.5, lean: 0.05, hp: -0.05, RF: [-0.14, -0.13] }), 'out'],
  [19.72, BK({ RHc: CK.CURL.grip, RHa: 0.12, RH: [0.5, 0.02, 1.05], twist: 0.35, lean: 0.25, hp: 0.05, RF: [-0.14, -0.13] }), 'snap'],
  [20.3, BK({ RHc: CK.CURL.grip, RHa: 0.2, RH: [0.46, 0.0, 1.0], twist: 0.3, lean: 0.22, hp: 0.05 })], [21.0, BK({ RHc: CK.CURL.grip, RHa: 0.3, RH: [0.08, -0.27, 0.76] })],
  [22.9, BK({ RHc: CK.CURL.grip, RHa: 2.9, RH: [0.0, -0.3, 1.3], hp: -0.05 }), 'io'], [24.9, BK({ RHc: CK.CURL.grip, RHa: 2.9, RH: [0.0, -0.3, 1.3], hp: -0.02 })],
  [25.25, BK({ RHc: CK.CURL.grip, RHa: 0.6, RH: [0.45, -0.1, 0.9], lean: 0.3, hp: 0.35 }), 'io'], [26.95, BK({ RHc: CK.CURL.grip, RHa: 0.6, RH: [0.45, -0.1, 0.9], lean: 0.3, hp: 0.35 })],
  [27.3, BK({ RHc: CK.CURL.grip, RHa: 0.3, RH: [0.08, -0.27, 0.74] }), 'io'], [33.9, BK({ RHc: CK.CURL.grip, RHa: 0.3, RH: [0.08, -0.27, 0.74] })],
  [33.91, BK({ lean: 0.42, hp: 0.7, hz: 0.72, LH: [0.18, 0.24, 0.7], RH: [0.18, -0.24, 0.7], LHc: CK.CURL.hold, RHc: CK.CURL.hold, RHa: 0.1 })], [35.98, BK({ lean: 0.45, hp: 0.75, hz: 0.72, LH: [0.18, 0.24, 0.7], RH: [0.18, -0.24, 0.7], LHc: CK.CURL.hold, RHc: CK.CURL.hold })],
  [42.0, BK({ hz: 0.34, lean: 0.95, hp: 0.6, LF: [-0.36, 0.13], RF: [-0.36, -0.13], LH: [0.32, 0.22, 0.7], RH: [0.42, -0.06, 0.62], RHc: CK.CURL.grip, RHa: -1.2, LHc: CK.CURL.open })],
  [43.0, BK({ hz: 0.34, lean: 0.95, hp: 0.6, LF: [-0.36, 0.13], RF: [-0.36, -0.13], LH: [0.32, 0.22, 0.7], RH: [0.44, -0.06, 0.58], RHc: CK.CURL.grip, RHa: -1.2 })],
  [45.16, BK({ hz: 0.34, lean: 0.95, hp: 0.6, LF: [-0.36, 0.13], RF: [-0.36, -0.13], LH: [0.32, 0.22, 0.7], RH: [0.42, -0.06, 0.62], RHc: CK.CURL.grip, RHa: -1.0 })],
  [58.81, BK({ lean: 0.06, hp: 0.05, RH: [0.4, -0.12, 1.12], RHc: CK.CURL.pinch, RHa: 0 })], [59.2, BK({ lean: 0.06, hp: 0.08, RH: [0.4, -0.05, 1.06], RHc: CK.CURL.pinch }), 'io'],
  [59.6, BK({ lean: 0.06, hp: 0.08, RH: [0.4, -0.16, 1.1], RHc: CK.CURL.pinch }), 'io'], [60.0, BK({ lean: 0.06, hp: 0.06, RH: [0.4, -0.04, 1.04], RHc: CK.CURL.pinch }), 'io'], [60.5, BK({ lean: 0.06, hp: 0.06, RH: [0.4, -0.14, 1.08], RHc: CK.CURL.pinch }), 'io'],
  [60.95, BK({ lean: 0.06, hp: 0.06, RH: [0.4, -0.08, 1.06], RHc: CK.CURL.pinch, roll: -0.18, hy: 0.1 }), 'io'], [61.25, BK({ lean: 0.06, RH: [0.4, -0.08, 1.06], RHc: CK.CURL.pinch, roll: -0.18, hy: 0.1 })],
  [61.45, BK({ lean: 0.06, RH: [0.4, -0.08, 1.06], RHc: CK.CURL.pinch, roll: 0.18, hy: -0.1 }), 'io'], [61.7, BK({ lean: 0.06, RH: [0.4, -0.08, 1.06], RHc: CK.CURL.pinch, roll: 0.18, hy: -0.1 })],
  [61.85, BK({ lean: 0.1, RH: [0.12, -0.22, 0.7], RHc: CK.CURL.open, RHr: 1.4 }), 'io'], [61.95, BK({ lean: 0.1, RH: [0.12, -0.22, 0.62], RHc: CK.CURL.open, RHr: 1.4 }), 'io'], [62.4, BK({})], [68, BK({ hp: 0.1 })]];
bram.face = [[[0, 'normal, level, dash'], [9.4, 'normal, raised, dash'], [10.6, 'normal, level, dash'], [15.3, 'normal, sad, dash'], [17.3, 'normal, level, dash'], [18.3, 'normal, raised, o'], [18.9, 'normal, level, dash'], [19.5, 'normal, frown, grim'], [20.4, 'normal, level, dash'], [22.9, 'sleepy, level, dash'], [25.2, 'normal, level, dash'], [33.9, 'normal, level, dash'], [42.0, 'normal, frown, dash'], [45.2, 'normal, level, dash'], [61.0, 'normal, frown, dash'], [62.3, 'normal, level, dash']], [2.2, 9.8, 16.1, 23.7, 26.4, 31.8, 40.1, 44.0, 60.3, 64.6, 67.0], [[0, 0.3, -0.7], [5.5, 0.6, 0.0], [7.6, 0.2, -0.2], [15.4, 0.0, -0.9], [17.4, 0.2, -0.2], [19.4, 0.3, 0.0], [22.9, 0.0, 0.0], [25.2, 0.2, -0.8], [29.3, 0.2, -0.3], [33.9, 0.0, -1.0], [58.8, 0.0, -0.2], [60.9, -0.5, 0], [61.3, 0.5, 0], [62.4, 0.2, -0.3], [64.0, 0.3, -0.5]]];
const BLINE = [22.94, 0.005, [0.01, 0.05, 0.11, 0.14, 0.64, 1.0, 1.0, 1.0, 1.0, 0.95, 0.9, 0.73, 0.66, 0.89, 0.73, 0.41, 0.07, 0.16, 0.03, 0.0, 0.0, 0.02, 0.66, 0.68, 0.24, 0.13, 0.1, 0.07, 0.3, 0.31, 0.32, 0.29, 0.37, 0.84, 0.79, 0.91, 0.84, 0.67, 0.12, 0.01, 0.01, 0.0, 0.01, 0.18, 0.21, 0.1, 0.67, 0.6, 0.55, 0.68, 0.49, 0.4, 0.24, 0.02, 0.02, 0.02, 0.02, 0.02, 0.01, 0.01, 0.0, 0.0, 0.0]];
const LLINE = [48.42, 0.01, [0.06, 0.44, 0.74, 1.0, 1.0, 1.0, 0.96, 0.67, 0.62, 0.7, 0.6, 0.44, 0.27, 0.17, 0.08, 0.03, 0.02, 0.01, 0.01, 0.01, 0.01, 0.01, 0.01, 0.01, 0.01, 0.1, 0.23, 0.23, 0.14, 0.76, 0.84, 0.81, 0.76, 0.73, 0.66, 0.57, 0.47, 0.32, 0.29, 0.19, 0.07, 0.02, 0.02, 0.01, 0.01, 0.01, 0.01, 0.01, 0.01, 0.01, 0.02, 0.03, 0.08, 0.53, 0.73, 1.0, 0.65, 0.28, 0.18, 0.13, 0.12, 0.13, 0.08, 0.03, 0.02, 0.01, 0.0, 0.0, 0.0, 0.0]];
function lipWord(L, t) { const i = Math.round((t - L[0] + L[1]) * 30); if (i < 0 || i >= L[2].length) return null; const v = L[2][i]; return v > 0.62 ? 'shout' : v > 0.22 ? 'o' : 'dash'; }
const lipWordCalm = (L, t) => { const w = lipWord(L, t); return w === 'shout' ? 'o' : w; };   // Bram's flat verdict: small mouth shapes only

// ================================================================ Lilia (cast kit): stool by the door, the rim of the hole, the cellar
const LST = CK.P0({ hz: 0.63, lean: 0.12, hp: 0.0, LF: [0.34, 0.12], RF: [0.36, -0.1], LH: [0.28, 0.14, 0.86], RH: [0.3, -0.12, 0.86], LHc: CK.CURL.relax, RHc: CK.CURL.relax, poleL: [-0.3, 0.6, -1], poleR: [-0.3, -0.6, -1] });
const LK = kw => CK.PK(LST, kw);
const LKNEEL = CK.P0({ hz: 0.47, lean: 0.3, hp: 0.25, LF: [-0.34, 0.12], RF: [-0.34, -0.12], LH: [0.25, 0.18, 0.8], RH: [0.3, -0.12, 0.8] });
const LCSTAND = CK.P0({ lean: 0.08, hp: 0.3, LH: [0.24, 0.12, 0.98], RH: [0.28, -0.08, 0.98], LHc: CK.CURL.hold, RHc: CK.CURL.pinch, LHr: 1.2, poleL: [-0.3, 0.8, -0.6], poleR: [-0.3, -0.8, -0.6] });
lil.home = t => t < 33.9 ? LIL_AT : t < 35.98 ? [V3(1.42, 1.85, 0), 0.05] : t < 58.81 ? (t < 46.9 ? [V3(1.7, 1.82, 0), 0.05] : [V3(2.45, 1.22, CEL_Z), 1.75]) : LIL_AT;
lil.keys = [[0, LK({})], [5.9, LK({})], [6.1, LK({ RH: [0.34, -0.05, 0.96], LH: [0.34, 0.02, 0.96], LHc: CK.CURL.pinch, hp: 0.15 }), 'io'], [6.45, LK({ RH: [0.3, -0.12, 0.96], LH: [0.36, 0.14, 0.94], LHc: CK.CURL.pinch, hp: 0.1 }), 'out'],
  [6.7, LK({ RH: [0.36, -0.16, 1.12], RHc: CK.CURL.wave, RHr: -0.4, LH: [0.3, 0.14, 0.86], LHc: CK.CURL.pinch, hp: -0.05, hyw: 0.2 }), 'io'], [7.54, LK({ RH: [0.36, -0.14, 1.14], RHc: CK.CURL.wave, RHr: -0.2, LH: [0.3, 0.14, 0.86], LHc: CK.CURL.pinch, hp: -0.05, hyw: 0.2 })],
  [7.6, LK({ RH: [0.3, -0.06, 0.88], RHc: CK.CURL.pinch, LH: [0.3, 0.12, 0.86], LHc: CK.CURL.hold, hp: 0.3 })], [31.3, LK({ RH: [0.3, -0.06, 0.88], RHc: CK.CURL.pinch, LH: [0.3, 0.12, 0.86], LHc: CK.CURL.hold, hp: 0.2 })],
  [31.42, LK({ RH: [0.2, -0.1, 1.0], RHc: CK.CURL.open, LH: [0.2, 0.14, 1.0], LHc: CK.CURL.hold, hp: -0.1, lean: -0.15, LF: [0.24, 0.12], RF: [0.24, -0.1], LFz: 0.42, RFz: 0.42 }), 'snap'],
  [31.9, LK({ RH: [0.2, -0.1, 1.0], RHc: CK.CURL.open, LH: [0.2, 0.14, 1.0], hp: -0.1, lean: -0.12, LF: [0.24, 0.12], RF: [0.24, -0.1], LFz: 0.42, RFz: 0.42 })],
  [33.9, CK.P0({ lean: 0.4, hp: 0.75, hz: 0.72, LH: [0.22, 0.2, 0.7], RH: [0.22, -0.2, 0.7], LHc: CK.CURL.hold, RHc: CK.CURL.hold })], [35.98, CK.P0({ lean: 0.42, hp: 0.8, hz: 0.71, LH: [0.22, 0.2, 0.7], RH: [0.22, -0.2, 0.7] })],
  [36.0, LKNEEL], [47.1, LKNEEL], [47.5, CK.PK(LKNEEL, { RH: [0.36, -0.2, 0.86], RHc: CK.CURL.cup, RHr: 0.6 }), 'io'], [47.62, CK.PK(LKNEEL, { RH: [0.36, -0.2, 0.84], RHc: CK.CURL.hold, RHr: 0.6 }), 'out'],
  [50.9, CK.PK(LKNEEL, { RH: [0.36, -0.2, 0.84], RHc: CK.CURL.hold, RHr: 0.6 })], [50.94, LCSTAND], [58.8, LCSTAND], [58.81, LK({ LH: [0.28, 0.14, 0.86], RH: [0.3, -0.12, 0.86] })], [68, LK({})]];
// s008b: her pencil hand rides the page while STEEL - 540 KG is written and underlined (it hovered 30 cm above the book)
const PEN_OFF = V3(0.015, -0.045, 0.075);
function penTip(st) { const w = clamp((st - 12.55) / 0.5, 0, 1), ul = clamp((st - 13.05) / 0.28, 0, 1); let px, py;
  if (ul <= 0) { px = 410 + Math.min(300 * w, 235); py = 92; } else { const k = ul < 0.5 ? ul * 2 : 2 - ul * 2; px = 410 + 235 * k; py = 108 + (ul < 0.5 ? 0 : 6); }
  return V3((px / 700 - 0.5) * 0.3, (0.5 - py / 480) * 0.205, 0); }
let penBusy = false;
function bookMatrix(J) { const kn = J.knL.clone().lerp(J.knR, 0.5), pos = kn.lerp(J.hip, 0.35).add(V3(0, 0, 0.07)), q = new THREE.Quaternion().setFromRotationMatrix(mul(J.Y, Rz(-Math.PI / 2), Rx(0.25))); return new THREE.Matrix4().compose(pos, q, V3(1, 1, 1)); }   // same pose as the seated book2 placement in the update
CK.hold(lil, 'R', (t) => { const w = env(t, 12.42, 13.37, 0.12, 0.1); if (w <= 0.001 || penBusy) return [V3(), 0]; penBusy = true; const J = CK.rigC(lil, t); penBusy = false; return [penTip(t).add(PEN_OFF).applyMatrix4(bookMatrix(J)), w]; });   /* the book pose comes from this frame's rig (a stale book2 matrix sent the hand 2.8 arm lengths away) */
// counting with the free (left, gloved) hand on "one, two, three"
{ const ck = CK.countKeys(CK.PK(LKNEEL, { RH: [0.36, -0.2, 0.84], RHc: CK.CURL.hold, RHr: 0.6 }), 'L', [48.45, 49.4, 50.2], { down: 50.85, dz: -0.32 });
  const i0 = lil.keys.findIndex(k => k[0] >= 47.62), i1 = lil.keys.findIndex(k => k[0] >= 50.9); lil.keys.splice(i0 + 1, i1 - i0 - 1, ...ck.filter(k => k[0] > 47.65 && k[0] < 50.9)); }
lil.gl.R = { on: t => ((t >= 6.3 && t < 7.6) || (t >= 47.0 && t < 58.81) ? 0 : 1), slide: t => t < 7.6 ? clamp((t - 6.05) / 0.28, 0, 1) : 0, by: t => (t >= 6.3 && t < 7.6 ? 'L' : null) };   // BIBLE: gloves on in public; bare only for the smug wiggle and to bring him back
lil.face = [[[0, 'normal, level, dash'], [5.9, 'normal, raised, smirk'], [7.6, 'normal, level, dash'], [12.4, 'normal, raised, o'], [13.4, 'normal, level, dash'], [19.7, 'normal, raised, o'], [21.0, 'normal, level, dash'],
  [31.3, 'wide, raised, o'], [33.9, 'normal, raised, o'], [36.0, 'normal, sad, dash'], [47.4, 'normal, level, dash'], [50.25, 'happy, raised, smile'], [50.94, 'normal, sad, dash'], [58.81, 'normal, level, dash'], [64.0, 'normal, raised, smirk']],
  [3.1, 8.9, 14.2, 22.6, 28.1, 37.5, 44.1, 49.9, 53.4, 57.0, 60.2, 65.1], [[0, -0.4, -0.2], [6.0, 0.0, -0.5], [6.7, 0.3, 0.1], [7.6, 0.0, 0.0], [12.4, 0.2, -0.8], [19.7, 0.0, 0.1], [31.3, 0.2, -0.3], [33.9, 0.0, -1.0], [47.4, 0.3, -0.6], [50.94, 0.2, -0.7], [54.42, -0.25, -0.8], [55.6, 0.2, -0.3], [64.0, 0.4, 0.0]]];
const book2 = (() => { // the open notebook MATERIALS TRIED on Lilia's knee (inserts): two pages, her lines written over time
  const G2 = new THREE.Group(); scene.add(G2);
  const pc = document.createElement('canvas'); pc.width = 700; pc.height = 480; const tx = new THREE.CanvasTexture(pc); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  const pg = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.205), toon('#ffffff', '#8a8070', { map: tx, rimAmt: 0, step: 0.2 })); G2.add(pg); pg.receiveShadow = true;
  const cv2 = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.215, 0.008), toon('#2a5a8a', '#10243a', { rim: '#a8c8ff' })); cv2.position.z = -0.006; cv2.add(new THREE.Mesh(cv2.geometry, inkMat(0.003))); G2.add(cv2);
  const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.205, 8), flatM('#c8c0b0')); spine.position.z = 0.002; G2.add(spine);
  let last = '';
  G2.userData.draw = (lines, ticks) => { const key = JSON.stringify([lines, ticks]); if (key === last) return; last = key; const c = pc.getContext('2d'), w = pc.width, h = pc.height;
    c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(w / 2 - 8, 0, 16, h);
    c.strokeStyle = 'rgba(80,120,200,.35)'; c.lineWidth = 2; for (let y = 70; y < h; y += 38) { c.beginPath(); c.moveTo(18, y); c.lineTo(w - 18, y); c.stroke(); }
    c.strokeStyle = 'rgba(220,80,80,.45)'; c.beginPath(); c.moveTo(60, 0); c.lineTo(60, h); c.moveTo(w / 2 + 50, 0); c.lineTo(w / 2 + 50, h); c.stroke();
    c.fillStyle = '#2a2a3a'; c.font = 'bold 30px "Comic Sans MS", cursive'; c.fillText('MATERIALS TRIED', 70, 50);
    const old = ['brass (6)', 'glass', 'rubber', 'bark', 'ice', 'copper', 'wax'];
    c.font = '27px "Comic Sans MS", cursive'; old.forEach((s, i) => { c.fillStyle = '#3a3a52'; c.fillText(s, 72, 102 + i * 38); c.strokeStyle = '#3a3a52'; c.lineWidth = 3; c.beginPath(); c.moveTo(250, 92 + i * 38); c.lineTo(262, 102 + i * 38); c.lineTo(285, 80 + i * 38); c.stroke(); });
    lines.forEach(([s, u, ul], i) => { const y = 102 + i * 38; c.save(); c.beginPath(); c.rect(w / 2 + 56, y - 34, 300 * u, 46); c.clip(); c.fillStyle = '#1e2a6a'; c.font = 'bold 29px "Comic Sans MS", cursive'; c.fillText(s, w / 2 + 60, y); c.restore();
      if (ul > 0) { c.strokeStyle = '#1e2a6a'; c.lineWidth = 3; for (let k = 0; k < Math.ceil(ul * 2); k++) { const f = clamp(ul * 2 - k, 0, 1); c.beginPath(); c.moveTo(w / 2 + 58, y + 8 + k * 7); c.lineTo(w / 2 + 58 + 250 * f, y + 6 + k * 7); c.stroke(); } }
      if (ticks && ticks[i] > 0) { c.strokeStyle = '#c8282a'; c.lineWidth = 6; c.lineCap = 'round'; const f = ticks[i]; c.beginPath(); c.moveTo(w - 70, y - 12); c.lineTo(w - 70 + 12 * Math.min(1, f * 2), y - 12 + 12 * Math.min(1, f * 2)); if (f > 0.5) c.lineTo(w - 58 + 26 * (f - 0.5) * 2, y - (f - 0.5) * 2 * 30); c.stroke(); } });
    tx.needsUpdate = true; };
  G2.visible = false; return G2; })();

// ================================================================ build + contact fits (load time)
buildC05();
PARTS.bramKey = new THREE.PointLight(hex('#ffb070'), 0, 5, 1.3); PARTS.bramKey.position.set(3.3, 4.0, 2.1); scene.add(PARTS.bramKey);
PARTS.celFill = new THREE.PointLight(hex('#ffa868'), 0, 4.5, 1.4); PARTS.celFill.position.set(KX + 0.3, KY + 0.2, -0.5); scene.add(PARTS.celFill);
PARTS.nightL = [[V3(2.1, 5.2, 2.3), 9], [V3(2.9, 1.2, 2.0), 7]].map(([p, i]) => { const l = new THREE.PointLight(hex('#ffb870'), 0, 4, 1.3); l.position.copy(p); l.userData.i = i; scene.add(l); return l; });
FORGE_VARIANTS.c05night = Object.assign({}, FORGE_VARIANTS.embers, { broken: 0, rain: 0, door: 0.0, doorAng: 0, lamp: 1, lantern: 0.9, fire: 0.16 });
const tipL = () => { const f = KC.o.f0bL; return f.position.clone().add(V3(0, 0, 1).applyQuaternion(f.quaternion).multiplyScalar(0.036)); };
const palmUpL = () => { const o = KC.o.glL, Z = V3(0, 0, 1).applyQuaternion(o.quaternion); return o.position.clone().addScaledVector(Z, -0.035); };
function poseK(t) { HOME.K = kHome(t); cache.clear(); poseChar(KC, t); }
function fitTip(key, t, target, n = 7) {
  for (let i = 0; i < n; i++) { poseK(t); const d = target.clone().sub(tipL()).applyMatrix4(Rz(-HOME.K[1])); key.LH = [key.LH[0] + d.x, key.LH[1] + d.y, key.LH[2] + d.z]; }
  poseK(t); console.log('fit', t, target.distanceTo(tipL()).toFixed(4)); }
const C_STEEL = V3(ITEM.steel.x - 0.1, ITEM.steel.y, ITEMZ + 0.043), C_DIA = V3(ITEM.diamond.x - 0.012, ITEM.diamond.y, ITEMZ + 0.046), C_TUNG = V3(ITEM.tungsten.x - 0.095, ITEM.tungsten.y, ITEMZ + 0.034);
const BTN = V3(2.71, 1.5, BENCH.top + 0.026);
const KTAPD = add(KTAP0, { LH: [0.44, 0.0, 0.85] }); { const i = KEYS.K.findIndex(k => k[0] === 65.6); KEYS.K[i][1] = KTAPD; KEYS.K[i + 1][1] = KTAPD; }
fitTip(KT_STEEL, 9.0, C_STEEL); fitTip(KT_DIA, 18.0, C_DIA); fitTip(KT_TUNG, 30.0, C_TUNG); fitTip(KTAPD, 65.8, BTN.clone().add(V3(0, 0, 0.004)));
{ const t = 26.0; for (let i = 0; i < 6; i++) { poseK(t); const d = V3(2.66, 1.93, BENCH.top + 0.05).sub(KC.o.glL.position).applyMatrix4(Rz(-HOME.K[1])); KFILE.LH = [KFILE.LH[0] + d.x, KFILE.LH[1] + d.y, KFILE.LH[2] + d.z]; } }

// ================================================================ per-frame state of the set and props
const env = (t, a, b, ra = 0.15, rb = 0.15) => ss((t - a) / ra) * (1 - ss((t - b) / rb));
let KRH = V3(), KCHEST = V3();
function matState(st) {   // Kirito's material flood: [name, prev, origin, radius, seam]
  const tip = () => tipL();
  if (st < 9.34) return ['steel', null, tip(), 0, 0];
  if (st < 18.25) { const u = clamp((st - 9.34) / 1.0, 0, 1); return ['steel', null, st < 10.4 ? C_STEEL : null, 2.1 * EASE.io(u) ** 1.1, u < 1 ? 1 : 0]; }
  if (st < 30.09) { const u = clamp((st - 18.25) / 0.45, 0, 1); return ['diamond', 'steel', st < 18.8 ? C_DIA : null, 2.1 * EASE.out(u), u < 1 ? 1 : 0]; }
  if (st < 50.2) { const u = clamp((st - 30.09) / 0.42, 0, 1); return ['tungsten', 'diamond', st < 30.6 ? C_TUNG : null, 2.1 * EASE.out(u), u < 1 ? 1 : 0]; }
  if (st < 58.81) { const u = clamp((st - 50.2) / 0.8, 0, 1); return ['skin', 'tungsten', st < 51.1 ? null : null, 2.1 * EASE.io(u), u < 1 ? 1 : 0, true]; }
  return ['skin', null, null, 0, 0];
}
let MS_ORIG = V3();
function applyMat(st) {
  const [name, prev, org, rad, seam, rev] = matState(st);
  setMat(name, prev);
  if (org) MS_ORIG.copy(org); else if (rev) MS_ORIG.copy(KRH); else if (st >= 50.2 && st < 51.1) MS_ORIG.copy(KRH);
  SPREAD.uOrigin.value.copy(MS_ORIG); SPREAD.uRadius.value = !seam && rad >= 2.09 ? 99 : rad; SPREAD.uSeam.value = seam;
  const J = rig('K', st), hd = J.hc.distanceTo(MS_ORIG), ue = clamp((rad - hd + 0.1) / 0.25, 0, 1);
  if (name === 'skin' && prev) faceMaterial(KC, 0.35 * (1 - ue), prev); else if (name !== 'skin') { if (prev) { const k = ue; faceMaterial(KC, 0.35, k > 0.5 ? name : prev); } else faceMaterial(KC, 0.35 * ue, name); }   // eyes keep their contrast (a full tint erased the pupils on diamond)
  else faceMaterial(KC, 0, null);
  { const headIs = ue > 0.5 ? name : prev, bare = !headIs || headIs === 'skin'; KC.faceMats[8].visible = bare; KC.faceMats[9].visible = bare; }   /* the black head's gloss decal (purple arc + pale oval) reads as a third eye on grey material heads: off while the head is a material */
  return name === 'skin' ? (prev ? (rad > 2 ? 'skin' : prev) : 'skin') : name;
}
function planksAt(t, st) {
  const J = rig('K', st), feet = [J.anL, J.anR], crash = st >= TCUT;
  const steelDent = st >= 9.5 && st < 18.8 ? 0.06 * clamp((st - 9.5) / 0.3, 0, 1) + (st >= 13.4 ? 0.03 * clamp((st - 13.4) / 1.5, 0, 1) : 0) : st >= 18.8 && st < 19.3 ? 0.09 * (1 - (st - 18.8) / 0.5) : 0;
  const tungDent = st >= 30.85 && st < TCUT ? 0.05 * EASE.in(clamp((st - 30.85) / 0.45, 0, 1)) : 0;
  const D = Math.max(steelDent, tungDent, st >= 9.5 && st < 18.8 ? sinkZ(st) + 0.025 : 0), groan = st >= 30.85 && st < TCUT ? 0.004 * Math.sin(st * 90) : 0;
  for (const pl of PARTS.planks) {
    const whole = !crash || !pl.broken; pl.m.visible = whole; for (const p of pl.pieces) p.visible = !whole;
    if (!whole) continue;
    const pa = pl.m.geometry.attributes.position, b = pl.base; let any = false;
    for (let k = 0; k < pa.count; k++) { const x = b[3 * k] + pl.xc, y = b[3 * k + 1] + (PATCH.y0 + PATCH.y1) / 2; let dz = 0;
      if (D > 0) for (const f of feet) { const dx = (x - f.x) / 0.24, dy = (y - f.y) / 0.42; dz -= D * Math.exp(-(dx * dx + dy * dy)); }
      if (groan) dz += groan * Math.exp(-(((x - KX) / 0.4) ** 2 + ((y - KY) / 0.6) ** 2));
      if (Math.abs(pa.getZ(k) - (b[3 * k + 2] + dz)) > 1e-5) any = true; pa.setZ(k, b[3 * k + 2] + dz); }
    if (any) { pa.needsUpdate = true; pl.m.geometry.computeVertexNormals(); }
  }
  for (const m of PARTS.trap) m.visible = !crash && !(st >= 9.4 && st < 19.3);
  PARTS.underFloor.visible = !crash;   // the rigid trapdoor boards give way to the bending planks while the steel feet dent them
  // falling chunks
  for (const d of PARTS.debris) { const k = st - TCUT; d.m.visible = crash && k < 2.5;
    if (d.m.visible) { const p = d.p0.clone().addScaledVector(d.v, k); p.z -= 4.9 * k * k; if (p.z < CEL_Z + 0.03) p.z = CEL_Z + 0.03; d.m.position.copy(p); d.m.rotation.set(d.w.x * k, d.w.y * k, d.w.z * k); } }
}
function clothAt(st) {   // the oilcloth unrolls from the +y end toward -y (0.42 .. 1.15 s), the roll travels and flattens out
  const u = clamp((st - 0.42) / 0.72, 0, 1), e = EASE.out(u), yEdge = lerp(CLOTH.y1, CLOTH.y0, e);
  const pa = PARTS.cloth.geometry.attributes.position, b = PARTS.clothBase, cy = (CLOTH.y0 + CLOTH.y1) / 2;
  for (let k = 0; k < pa.count; k++) { const x = b[3 * k], y = b[3 * k + 1] + cy; let z = 0, yy = y;
    if (y < yEdge) { yy = yEdge; z = 0.03 + 0.003 * Math.sin(k); }   // still rolled: gathered at the roll
    pa.setXYZ(k, x, yy - cy, z); }
  pa.needsUpdate = true; PARTS.cloth.geometry.computeVertexNormals();
  PARTS.cloth.position.set((CLOTH.x0 + CLOTH.x1) / 2, cy, ITEMZ - 0.004);
  PARTS.roll.visible = u < 1; PARTS.roll.position.set((CLOTH.x0 + CLOTH.x1) / 2, yEdge - 0.02, ITEMZ + 0.028); PARTS.roll.rotation.x = -e * 18;
  PARTS.cloth.visible = st >= 0.38;
  // items appear as the cloth passes them (they were rolled up inside), each lands with a small bounce
  const land = (m, y, z0, t0) => { const passed = yEdge < y + 0.03; m.visible = passed && st < 62.4; const k = st - (0.42 + (CLOTH.y1 - y) / (CLOTH.y1 - CLOTH.y0) * 0.72 * 0.6);
    m.position.z = z0 + (passed ? 0.012 * Math.max(0, Math.sin(Math.min(k, 0.3) * 20)) * Math.exp(-k * 8) : 0); };
  land(PARTS.steel, ITEM.steel.y, ITEMZ + 0.021); land(PARTS.diamond, ITEM.diamond.y, ITEMZ + 0.023); land(PARTS.tung, ITEM.tungsten.y, ITEMZ + 0.014);
  PARTS.diamond.rotation.z = 0.3;
  PARTS.dSpark.visible = PARTS.diamond.visible && st > 0.9 && st < 3.15; PARTS.dSpark.position.copy(PARTS.diamond.position).add(V3(0.01, 0.0, 0.03)); PARTS.dSpark.lookAt(cam.position);
  { const k = (st - 1.1) % 1.6; PARTS.dSpark.scale.setScalar(Math.max(0.05, Math.exp(-k * 5) * (k > 0 ? 1 : 0))); }
  // the button sits on the cloth where the three materials were (night)
  const nb = st >= 62.4; PARTS.btnBody.visible = nb; PARTS.btnBase.visible = nb;
  PARTS.btnBase.position.copy(BTN).add(V3(0, 0, -0.02)); PARTS.btnBody.position.copy(BTN).add(V3(0, 0, -0.004 - (st > 65.6 && st < 65.75 ? 0.008 : 0)));
  PARTS.btnM.map = PARTS.btnTex[st >= 66.75 ? 1 : 0]; PARTS.btnBody.rotation.set(0, 0, 0);
  if (st >= 66.6 && st < 66.9) PARTS.btnBody.rotation.x = Math.PI * 2 * EASE.io((st - 66.6) / 0.3);   // flips to SUBSCRIBED
}
function mouseAt(st) {
  const M2 = PARTS.mouse; M2.visible = false;
  if (st > 1.9 && st < 3.0) { const u = (st - 1.9) / 1.1; M2.visible = true; M2.position.set(2.94, 1.32 + u * 1.05, BENCH.top + 0.028 + 0.006 * Math.abs(Math.sin(st * 40))); M2.rotation.set(0, 0, Math.PI / 2); M2.scale.setScalar(0.9); }
  if (st > 14.25 && st < 15.2) { const u = clamp((st - 14.25) / 0.9, 0, 1), e = EASE.in(u); M2.visible = true; M2.position.set(2.26 + e * 0.9, 1.6 - e * 0.65, -0.01 + 0.03 * Math.min(1, u * 6) + 0.005 * Math.abs(Math.sin(st * 40))); M2.rotation.set(0, 0, -0.62); M2.scale.setScalar(0.8); }
}
function cellarVis(on) { PARTS.celFill.visible = on; PARTS.celFill.intensity = on ? 7 : 0; for (const m of FORGE_LIVE.cellar) m.visible = on; for (const m of PARTS.cellarExtra) m.visible = on; for (const m of PARTS.jarsHidden) m.visible = false; FORGE_LIVE.shafts.cellar.visible = on; FORGE_LIVE.lights.cellar.visible = on; FORGE_LIVE.lights.cellar.intensity = on ? 30 : 0; }
function crackAt(st, t, J) {   // the white crack across the diamond chest: grows in 2 frames at the hit; branches after the replay freeze
  const show = st >= RT && st < 30.3, sh2 = show && t >= 27.78;
  PARTS.crack.visible = show; PARTS.crack2.visible = sh2; if (!show) return;
  // the crack runs over the diamond SKIN (face and jaw): the hoodie keeps its cloth (user rule: clothes never take the material)
  const fa0 = J.elL, fa1 = J.wrL, dd = fa1.clone().sub(fa0), up = V3(0, 0, 1), sd = dd.clone().normalize().cross(up).normalize();
  const pt = (y, z, out = 0.004) => fa0.clone().addScaledVector(dd, clamp(0.38 + 0.55 * (1 - (z - 0.1) / 0.33), 0.3, 0.95)).addScaledVector(sd, y * 0.28).add(V3(0, 0, 0.078 + out));   // along the top of the bare forearm, from the impact point
  const g1 = clamp((st - RT) / 0.07, 0, 1);
  const P1 = [[0.1, 0.42], [0.06, 0.38], [0.075, 0.33], [0.02, 0.29], [0.035, 0.24], [-0.02, 0.2], [-0.01, 0.15], [-0.07, 0.11]];
  const n1 = Math.max(2, Math.round(P1.length * g1)), pts = P1.slice(0, n1).map(([y, z]) => pt(y, z)); const [v, f] = tubeGeo(pts, 0.008, 5); setGeo(PARTS.crack, v, f);
  if (sh2) { const g2 = clamp((t - 27.78) / 0.25, 0, 1), br = [[[0.075, 0.33], [0.12, 0.3], [0.14, 0.26]], [[0.035, 0.24], [0.0, 0.27], [-0.05, 0.3], [-0.09, 0.34]], [[-0.02, 0.2], [0.04, 0.16], [0.06, 0.1]], [[0.02, 0.29], [-0.03, 0.33]]];
    let V = [], F2 = []; for (const b of br) { const n = Math.max(2, Math.round(b.length * g2)); const [vv, ff] = tubeGeo(b.slice(0, n).map(([y, z]) => pt(y, z)), 0.0045, 5); const o = V.length; V = V.concat(vv); F2 = F2.concat(ff.map(q => q.map(i => i + o))); } setGeo(PARTS.crack2, V, F2); }
}
function flecksAt(st, on) { for (const f of PARTS.flecks) { f.m.visible = on; if (!on) continue; const w = Math.sin(st * f.sp + f.ph); f.m.position.copy(f.p).add(V3(f.n.x === 0 ? 0.08 * w : 0, f.n.y === 0 ? 0.08 * Math.cos(st * f.sp * 0.8 + f.ph) : 0, f.n.z === 0 ? 0.05 * w : 0)); f.m.material.opacity = 0.55 + 0.4 * Math.sin(st * 3 * f.sp + f.ph) ** 2; } }
function sparksAt(t, on, at, dir) {
  PARTS.sparks.visible = on; if (!on) return; const P2 = PARTS.sparks.geometry.attributes.position, n = PARTS.sparkSeeds.length;
  for (let i = 0; i < n; i++) { const [a, b, c2, d] = PARTS.sparkSeeds[i], life = (t * (1.6 + a) + b) % 1, v = V3(dir.x + (c2 - 0.5) * 0.9, dir.y + (d - 0.5) * 0.9, 0.6 + a * 0.9).multiplyScalar(1.4 + a);
    const p = at.clone().addScaledVector(v, life * 0.35); p.z -= 1.6 * life * life * 0.35; const L2 = 0.04 + 0.03 * a; P2.setXYZ(2 * i, p.x, p.y, p.z); P2.setXYZ(2 * i + 1, p.x - v.x * L2 * 0.3, p.y - v.y * L2 * 0.3, p.z - v.z * L2 * 0.3); }
  P2.needsUpdate = true; }
function puffsAt(st) {   // dust: the two steel drops (small rings at the feet), the crash (a cloud rising through the hole), the trickle in the cellar
  for (const p of PARTS.puffs) p.sp.visible = false;
  const ring = (t0, n, R, col, rise, size, life) => { const k = st - t0; if (k < 0 || k > life) return; for (let i = 0; i < n; i++) { const p = PARTS.puffs[i]; p.sp.visible = true; const e = 1 - Math.exp(-k * 4);
    p.sp.position.set(KX + Math.cos(p.a) * (0.2 + R * e * p.d), KY + Math.sin(p.a) * (0.25 + R * e * p.d), 0.03 + rise * k * p.h); p.sp.scale.setScalar(size * (0.5 + e) * p.s); p.sp.material.opacity = 0.55 * (1 - k / life); p.sp.material.color = hex(col); } };
  ring(9.62, 12, 0.4, '#b89878', 0.15, 0.16, 0.8); ring(9.98, 14, 0.5, '#b89878', 0.2, 0.18, 0.9); ring(13.5, 10, 0.3, '#b89878', 0.1, 0.12, 1.5);
  { const k = st - TCUT; if (k >= 0 && k < 3.2) for (let i = 0; i < 40; i++) { const p = PARTS.puffs[i], e = 1 - Math.exp(-k * 2.2); p.sp.visible = true; p.sp.material.color = hex('#c8a88a');
      p.sp.position.set(KX + Math.cos(p.a) * (0.1 + 0.6 * e * p.d), KY + Math.sin(p.a) * (0.15 + 0.7 * e * p.d), -0.1 + (0.3 + 1.0 * p.h) * e - (i % 3 === 0 ? 1.6 * e : 0)); p.sp.scale.setScalar((0.25 + 0.6 * e) * p.s); p.sp.material.opacity = 0.5 * Math.min(1, k * 6) * Math.max(0, 1 - k / 3.2); } }
}

// ================================================================ the shots (t0 / t1 in chunk time; merged shot-table rows split at the narration)
// cam(t, u) -> look(...); v = forge light variant; dof = background blur px; fg() = objects kept sharp; ov(t, st) = 2D devices after the grade
const K_ALL = () => Object.values(KC.o).filter(m => m && m.isObject3D).concat(Object.values(MARK));
const C_ALL = ch => ch.all.concat(ch.o.face ? [ch.o.face] : [], ch.skirts.map(s => s.mesh), Object.values(ch.held));
const ITEMS = () => [PARTS.steel, PARTS.diamond, PARTS.tung, PARTS.cloth, PARTS.roll, PARTS.btnBody, PARTS.btnBase, PARTS.benchTop];
const SH = [];
const S = (a, b, id, o) => SH.push(Object.assign({ a, b, id, v: 'fire', dof: 0, fg: null, ov: null, cel: false }, o));
// s001 top-down on the bench: the oilcloth rolls open, steel / diamond / tungsten, a mouse on the far corner
S(0.0, 3.15, 'c05_s001', { cam: (t, u) => look(V3(2.72, 1.86, 2.3), V3(2.72, 1.85, 0.82), 31 + 2 * u), dof: 0, fg: null });
// s003 the chalk ladder draws itself over the three objects
S(3.15, 4.45, 'c05_s003', { cam: (t, u) => look(V3(2.47, 1.86, 1.82), V3(2.7, 1.85, 0.82), 34 + 3 * u), ov: (t, st) => chalkOver(t) });
// s004 insert track: the hammer taps steel, diamond, tungsten; chalk arrows jump rung to rung
S(4.45, 5.45, 'c05_s004', { cam: (t, u) => look(V3(2.72 + 0.06 * u, 1.18, 1.02), V3(2.62, 1.86 + 0.06 * u, 0.86), 30), dof: 5, fg: () => ITEMS().concat([hammer]), ov: (t, st) => chalkArrows(t) });
// s005 medium: Bram points the hammer at Lilia on her stool; she tugs the right glove off and wiggles the fingers, smug
S(5.45, 7.54, 'c05_s005', { cam: (t, u) => look(V3(2.42, 1.62, 1.25), V3(3.52, 0.62, 0.92), 26 + 2 * u), dof: 2, fg: () => C_ALL(lil) });
// s006 touch count, steel (slow, 3 clear ticks)
S(7.54, 9.45, 'c05_s006', { cam: (t, u) => look(C_STEEL.clone().add(V3(0.06, 0.3, 0.17)), C_STEEL.clone().add(V3(-0.02, 0.0, 0.0)), 40), dof: 7, fg: () => K_ALL().concat(ITEMS()),
  ov: (t, st) => FX.touchCount(t, { t0: 7.6, at: C_STEEL, r: 170, pace: 'slow', tint: '#e4eef8' }) });
// s006b wide, low at floor level: the whole body steel, the boards bow and split, two sharp drops
S(9.45, 10.2, 'c05_s006b', { cam: (t, u) => look(V3(1.35, 0.7, 0.4), V3(2.2, 1.85, 0.42), 20), dof: 0 });   /* feet and a metre of boards in the lower third: the two drops read */
// s008 medium push in: odometer 540 kg
S(10.2, 12.45, 'c05_s008', { cam: (t, u) => look(V3(3.2 - 0.12 * u, -0.45 + 0.12 * u, 1.6), V3(2.2, 1.88, 1.2), 27 + 3 * EASE.io(u)), dof: 2, fg: () => K_ALL(),
  ov: (t, st) => FX.odometer(t, { t0: 10.75, value: 540, suffix: ' kg', at: [W * 0.62, H * 0.34], anchor: V3(KX + 0.05, KY - 0.15, 1.15), size: 104, dur: 1.1, hold: 0.7 }) });
// s008b insert: Lilia's notebook, STEEL - 540 KG, underlined twice
S(12.45, 13.35, 'c05_s008b', { cam: (t, u) => { const J = CK.rigC(lil, t); look(book2.position.clone().add(ap(J.Y, 0.1, -0.32, 0.34)), book2.position.clone(), 30, -Math.PI / 2); }   /* round 14: rolled so STEEL - 540 KG reads upright */   /* round 14: from the page's foot, looking down: the line reads upright and her arm comes in from the top, not across the text */, dof: 6, fg: () => [book2, pencil].concat(C_ALL(lil)) });
// s009 floor-level insert: steel sneakers slide down through the split boards; splinters; a mouse pops out
S(13.35, 15.14, 'c05_s009', { cam: (t, u) => look(V3(1.6, 1.3, 0.85), V3(2.2, 1.88, -0.04), 34), dof: 4, fg: () => K_ALL().concat(PARTS.planks.map(p => p.m), [PARTS.mouse]) });
// s010 Bram, level close: looks down at the floor, one long sigh, the shoulders drop
S(15.14, 17.35, 'c05_s010', { cam: (t, u) => look(V3(2.95, 1.5, 1.45), V3(2.6, 2.62, 1.22), 30), dof: 4, fg: () => C_ALL(bram) });
// s011 touch count, diamond (steel fingertip)
S(17.35, 18.75, 'c05_s011', { cam: (t, u) => look(C_DIA.clone().add(V3(0.08, 0.28, 0.17)), C_DIA.clone().add(V3(-0.02, 0, 0.0)), 40), dof: 7, fg: () => K_ALL().concat(ITEMS()),
  ov: (t, st) => FX.touchCount(t, { t0: 17.4, at: C_DIA, r: 160, pace: 'mid', tint: '#ffffff' }) });
// s011b medium: he steps up out of the holes, clear and blazing; rainbow flecks over the walls
S(18.75, 19.45, 'c05_s011b', { cam: (t, u) => look(V3(3.25, 0.5, 1.1), V3(2.2, 1.88, 0.98), 23), dof: 1 });
// s011c close: Bram swings the hammer into his chest; impact frame; a white crack
S(19.45, 20.01, 'c05_s011c', { cam: (t, u) => look(KCHEST.clone().add(V3(0.85, -0.45, 0.45)), KCHEST.clone().add(V3(0, 0, 0.04)), 34)   /* side-on to the bare forearm: the hammer face lands on the diamond skin, the rolled sleeve above it */, dof: 2, fg: () => K_ALL().concat(C_ALL(bram), [PARTS.crack]),
  ov: (t, st) => { const s = FX.impactFrame(t, { t0: RT, at: KCHEST.clone() }); return s; } });
// s013 low angle: clear blazing Kirito, crack on the chest; freeze + sticker 10/10
S(20.01, 21.95, 'c05_s013', { cam: (t, u) => look(V3(2.95, 0.95, 0.85), V3(2.2, 1.86, 1.35), 24), dof: 1,
  ov: (t, st) => FX.sticker(t, { t0: 20.15, t1: 21.75, big: '10 / 10', cap: 'hardest natural substance', src: 'Encyclopaedia Britannica (Mohs scale)', at: [W * 0.24, H * 0.3], ang: -0.12 }) });
// s014 insert: his own diamond fingertip draws across the diamond forearm; a thin white scratch follows the nail
S(21.95, 22.94, 'c05_s014', { cam: (t, u) => { const m = KC.o.glL.position.clone(); const J = rig('K', t); look(KCHEST.clone().add(ap(J.Y, 0.3, 0.7, 0.45)), KCHEST.clone().add(V3(0, 0, 0.05)), 30); }, dof: 4, fg: () => K_ALL(), ov: (t, st) => scratchLine(t) });
// s015 Bram close, hammer on the shoulder: "Hard is not tough." The clear figure soft in the foreground
S(22.94, 25.22, 'c05_s015', { cam: (t, u) => look(V3(2.62, 1.6, 1.42), V3(2.64, 2.66, 1.24), 32), dof: 4, fg: () => C_ALL(bram) });
// s016 insert: the file rasps across the diamond forearm; sparks; the arm stays perfect
S(25.22, 27.0, 'c05_s016', { cam: (t, u) => look(V3(3.1, 1.42, 1.28), V3(2.66, 1.96, 0.92), 42), dof: 6, fg: () => K_ALL().concat([fileP], C_ALL(bram)) });
// s017 slow-motion replay over Bram's shoulder: the hammer meets the chest, 3 frames frozen, the crack branches like ice, chips spin off
S(27.0, 29.3, 'c05_s017', { cam: (t, u) => look(KCHEST.clone().add(V3(0.8 - 0.15 * EASE.io(u), -0.42, 0.42)), KCHEST.clone().add(V3(0, 0, 0.04)), 36 + 6 * EASE.io(u)), dof: 3, fg: () => K_ALL().concat(C_ALL(bram), [PARTS.crack, PARTS.crack2]),
  ov: (t, st) => { if (t >= 27.68 && t < 27.78) { g.save(); g.globalCompositeOperation = 'difference'; g.fillStyle = 'rgba(255,255,255,0.85)'; g.fillRect(0, 0, W, H); g.restore(); } replayTag(t); } });
// s018 touch count, tungsten (cracked diamond fingertip)
S(29.3, 30.55, 'c05_s018', { cam: (t, u) => look(C_TUNG.clone().add(V3(0.08, -0.3, 0.17)), C_TUNG.clone().add(V3(-0.02, 0, 0.0)), 40), dof: 7, fg: () => K_ALL().concat(ITEMS()),
  ov: (t, st) => FX.touchCount(t, { t0: 29.35, at: C_TUNG, r: 150, ticks: [0.22, 0.48, 0.74], pace: 'mid', tint: '#9a9ca4' }) });
// s018b wide: one beat, the floor groans, he drops straight down like a lift; Bram does not move; Lilia jerks her feet up
S(30.55, 31.96, 'c05_s018b', { cam: (t, u) => look(V3(3.05, -0.25, 1.6), V3(2.4, 1.95, 0.82), 19), dof: 0 });
// s020 freeze on the crash instant + sticker 19.3 g/cm3
S(31.96, 33.9, 'c05_s020', { cel: true, cam: (t, u) => look(V3(3.05, -0.25, 1.6), V3(2.4, 1.95, 0.82), 19), dof: 0,
  ov: (t, st) => { freezeTint(t); const s = FX.sticker(t, { t0: 32.1, t1: 33.7, big: '19.3 g/cm³', cap: 'as dense as gold', src: 'Los Alamos National Laboratory', at: [W * 0.17, H * 0.24], ang: -0.1 }); goldBars(t, 32.1, 33.7, [W * 0.17, H * 0.24], -0.1); } });
// s021 top-down from the rafters: the hole, Bram and Lilia over its rim, dust; one last plank drops; odometer 1,300 kg
S(33.9, 35.98, 'c05_s021', { cel: true, cam: (t, u) => look(V3(KX + 0.03, KY - 0.03, 1.2 + 0.2 * u), V3(KX + 0.02, KY, -2.6), 15), dof: 0,
  ov: (t, st) => FX.odometer(t, { t0: 34.15, value: 1300, suffix: ' kg', at: [W * 0.58, H * 0.2], anchor: V3(KX, KY, -1.3), size: 100, dur: 1.15, hold: 0.6 }) });
// s022 cellar, wide and low from the barrels' corner: he lies in the shaft of light, sits up and looks up; the camera tilts with him to the hole (Bram peering down)
S(35.98, 38.0, 'c05_s022', { v: 'cellar', cel: true, cam: (t, u) => { const k = EASE.io(clamp((t - 36.75) / 0.8, 0, 1)); look(V3(3.0, 2.65, CEL_Z + 0.35), V3(2.1, 1.8, CEL_Z + 0.8 + 0.55 * k), 17); }, dof: 0 });
// s023 pan along the shelves: jar after jar smashed, pickles on the floor, brine dripping; he turns his head to follow
S(38.0, 40.2, 'c05_s023', { v: 'cellar', cel: true, cam: (t, u) => { const e = EASE.io(u); look(V3(1.7, 0.85, CEL_Z + 1.35), V3(lerp(0.6, 3.0, e), 3.4, CEL_Z + 0.75 + 0.2 * e), 24); }, dof: 1 });
// s024 comedy insert: two intact jars side by side; one wobbles, almost tips, settles
S(40.2, 42.0, 'c05_s024', { v: 'cellar', cel: true, cam: (t, u) => { const j = PARTS.jar2[0].position.clone().lerp(PARTS.jar2[1].position, 0.5); look(j.clone().add(V3(0.02, -0.55, 0.16)), j.clone().add(V3(0, 0, 0.12)), 38); }, dof: 6, fg: () => PARTS.jar2 });
// s025 Bram's arm reaches down through the hole with tongs and drops a white-hot coal into the grey left palm; tilt down; odometer 3,422 C
S(42.0, 45.16, 'c05_s025', { v: 'cellar', cel: true, cam: (t, u) => { const k = EASE.io(clamp((t - 42.95) / 0.55, 0, 1)); const tg = V3(2.25, 2.12, -0.35).lerp(palmUpL().add(V3(0, 0, 0.12)), k); look(V3(3.1, 2.8, CEL_Z + 1.2 + 0.2 * (1 - k)), tg, 24 + 8 * k); }, dof: 1,
  ov: (t, st) => FX.odometer(t, { t0: 43.65, value: 3422, suffix: ' °C', at: [W * 0.6, H * 0.3], anchor: PARTS.coal.position.clone(), size: 100, dur: 1.15, hold: 0.25 }) });
// s026 insert: the coal fades on the palm; he blows; it falls apart into ash; the palm unmarked
S(45.16, 47.02, 'c05_s026', { v: 'cellar', cel: true, cam: (t, u) => { const p = palmUpL(); look(p.clone().add(V3(0.36, 0.12, 0.32)), p.clone().add(V3(0.0, 0.0, 0.03)), 34); }, dof: 6, fg: () => K_ALL().concat([PARTS.coal], PARTS.ash.map(a => a.m)) });
// s027 Lilia's bare right hand closes on his grey right hand; her yellow ring
S(47.02, 48.42, 'c05_s027', { v: 'cellar', cel: true, cam: (t, u) => look(KRH.clone().add(V3(0.34, 0.12, 0.42)), KRH.clone().add(V3(0, -0.02, 0.0)), 34), dof: 6, fg: () => K_ALL().concat(C_ALL(lil)),
  ov: (t, st) => liliaRing(t) });
// s028 two-shot: Lilia counts "one, two, three" on the fingers of her gloved hand; on three his eyes turn human, he gasps; the diamond chip catches the light
S(48.42, 50.93, 'c05_s028', { v: 'cellar', cel: true, cam: (t, u) => look(V3(3.4, 2.4, CEL_Z + 1.12), V3(2.3, 1.62, CEL_Z + 0.8), 30), dof: 2, fg: () => K_ALL().concat(C_ALL(lil)),
  ov: (t, st) => { liliaRing(t); chipGlint(t, 50.6); } });
// s029 medium: the chalk ladder draws itself up the cellar wall beside him; under each rung a small chip breaks off and falls
S(50.93, 53.0, 'c05_s029', { v: 'cellar', cel: true, cam: (t, u) => look(V3(1.35, 0.45, CEL_Z + 1.55), V3(2.95, 1.35, CEL_Z + 1.45), 22), dof: 0, ov: (t, st) => chalkWall(t) });
// s030 insert tilt: he lifts the hoodie, a dull grey stripe down the left ribs; knocks it with a knuckle
S(53.0, 55.3, 'c05_s030', { v: 'cellar', cel: true, cam: (t, u) => look(V3(3.25 - 0.08 * u, 2.75, CEL_Z + 1.5), V3(2.32, 1.55, CEL_Z + 1.12), 21 + 2 * EASE.io(u)), dof: 2, fg: () => K_ALL().concat(C_ALL(lil)) });   /* two-shot: he knocks his side through the hoodie (TUNK), her eyes drop to the spot, he nods */
// s031 over Lilia's shoulder onto the notebook: she ticks the three new names
S(55.3, 56.6, 'c05_s031', { v: 'cellar', cel: true, cam: (t, u) => { const J = CK.rigC(lil, t); look(book2.position.clone().add(ap(J.Y, 0.05, -0.34, 0.3)), book2.position.clone(), 32); }, dof: 6, fg: () => [book2, pencil].concat(C_ALL(lil)) });
// s032 triptych: steel patch on the shoulder / the diamond chip in the eyebrow / the tungsten stripe on the ribs
S(56.6, 57.33, 'c05_s032a', { v: 'cellar', cel: true, cam: (t, u) => { const J = rig('K', t); look(J.shL.clone().add(ap(J.Y, 0.34, 0.48, 0.2)), J.shL.clone().add(V3(0, 0, 0.03)), 36); }, dof: 5, fg: () => K_ALL() });
S(57.33, 58.07, 'c05_s032b', { v: 'cellar', cel: true, cam: (t, u) => { const c = MARK.chip.position; const J = rig('K', t); look(c.clone().add(ap(J.Mh, 0.62, 0.12, 0.0)), c.clone().add(ap(J.Mh, 0, -0.06, -0.06)), 38); }, dof: 5, fg: () => K_ALL(), ov: (t, st) => chipGlint(t, 57.55) });
S(58.07, 58.81, 'c05_s032c', { v: 'cellar', cel: true, cam: (t, u) => { const J = rig('K', t); const c = J.hip.clone().add(ap(J.Mc, 0.03, 0.14, 0.21)); look(c.clone().add(ap(J.Y, 0.52, 0.38, -0.1)), c.clone().add(ap(J.Y, 0.03, 0.06, 0)), 34); }, dof: 5, fg: () => K_ALL() });
// s033 night: over the shoulder behind Bram at the chalk wall; he writes, his back covers the word
S(58.81, 60.6, 'c05_s033', { v: 'c05night', cam: (t, u) => look(V3(2.75, 4.95, 1.55), V3(1.5, 5.95, 1.48), 26)   /* from his right, behind: the chalk hand moving on the wall, the tally above, his back hiding the word */, dof: 1 });
// s033b medium: Kirito leans left to peek, Bram leans left; right, right; Bram wipes the chalk on his apron and walks off; the word stays off frame
S(60.6, 62.45, 'c05_s033b', { v: 'c05night', cam: (t, u) => look(V3(3.15, 5.62, 1.48), V3(1.8, 5.05, 1.25), 30), dof: 1 });
// s034 snap zoom onto the red SUBSCRIBE button on the cloth
S(62.45, 63.55, 'c05_s034', { v: 'c05night', cam: (t, u) => { const k = EASE.snap(clamp((t - 62.5) / 0.16, 0, 1)); look(V3(3.25, 1.05, 1.4), BTN, lerp(20, 62, k)); }, dof: 3, fg: () => ITEMS() });
// s035 close: he eyes the button, glances at Lilia, peels the left glove off; Bram watches flat from behind
S(63.55, 65.35, 'c05_s035', { v: 'c05night', cam: (t, u) => { const J = rig('K', t), e = EASE.io(clamp((t - 64.2) / 0.5, 0, 1)); const tg = J.hc.clone().lerp(J.wrL.clone().lerp(J.wrR, 0.5), 0.55 * e); look(tg.clone().add(ap(J.Y, 0.95 + 0.25 * e, -0.45 - 0.15 * e, 0.12)), tg, 30 + 6 * e); }, dof: 3, fg: () => K_ALL().concat(ITEMS()) });
// s036 insert: the bare fingertip taps the button: the ring fills one third, click, nothing happens, the ring fades
S(65.35, 66.6, 'c05_s036', { v: 'c05night', cam: (t, u) => look(BTN.clone().add(V3(0.2, -0.3, 0.18)), BTN.clone().add(V3(0, 0.01, 0.0)), 38), dof: 6, fg: () => K_ALL().concat(ITEMS()),
  ov: (t, st) => FX.touchCount(t, { t0: 65.62, at: BTN.clone().add(V3(0, 0, 0.03)), r: 140, mode: 'empty', ticks: [0.3, 9, 9], fadeAt: 0.75 }) });
// s036b close: relieved, he grins at the camera; the button flips to SUBSCRIBED
S(66.6, 67.72, 'c05_s036b', { v: 'c05night', cam: (t, u) => look(V3(2.9, 1.85, 1.5), V3(2.7, 0.94, 1.45), 30), dof: 2, fg: () => K_ALL().concat(ITEMS()) });

// ================================================================ cellar ceiling with Kirito's hole (replaces the set's ceiling hole around the trapdoor)
{ const [x0, x1, y0, y1] = FORGE_LIVE.cellarBox; let setCeil = null;
  for (const m of FORGE_LIVE.cellar) { if (m.geometry && m.geometry.type === 'ShapeGeometry' && m.position.z < 0 && m.position.z > -0.1) setCeil = m; }
  const s2 = new THREE.Shape(); s2.moveTo(x0, y0); s2.lineTo(x1, y0); s2.lineTo(x1, y1); s2.lineTo(x0, y1); s2.closePath();
  const hp = new THREE.Path(); PARTS.holePoly.forEach(([a, b], i) => i ? hp.lineTo(a, b) : hp.moveTo(a, b)); hp.closePath(); s2.holes.push(hp);
  const cg = new THREE.ShapeGeometry(s2), uv = cg.attributes.uv, pp = cg.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, (pp.getX(i) - x0) / (x1 - x0), (pp.getY(i) - y0) / (y1 - y0));
  const ce = new THREE.Mesh(cg, setCeil.material); ce.position.z = -0.045; ce.castShadow = true; scene.add(ce); FORGE_LIVE.cellar.push(ce); setCeil.visible = false; FORGE_LIVE.cellar.splice(FORGE_LIVE.cellar.indexOf(setCeil), 1);
  // the set's splinters hang around the trapdoor, and one joist runs under Kirito: hide them, break the joist, hang splinters round the real hole
  const out = []; for (const m of FORGE_LIVE.cellar) { const p = m.position; if (m.geometry && m.geometry.type === 'BoxGeometry' && ((p.z < -0.15 && p.z > -0.8 && Math.hypot(p.x - FORGE_TRAP.x, p.y - FORGE_TRAP.y) < 0.8) || (Math.abs(p.x - 2.1) < 0.05 && Math.abs(p.z + 0.12) < 0.02))) out.push(m); }
  for (const m of out) { m.visible = false; FORGE_LIVE.cellar.splice(FORGE_LIVE.cellar.indexOf(m), 1); }
  const jm = forgeDark('#3a2618', '#0c0604'), r = rng(77);
  for (const [ya, yb] of [[y0, KY - 0.42], [KY + 0.4, y1]]) { const b = box(0.12, yb - ya, 0.18, jm, [2.1, (ya + yb) / 2, -0.12], 0.004); FORGE_LIVE.cellar.push(b); }
  const spl = forgeDark('#6a4a30', '#1a0e06');
  PARTS.holePoly.forEach(([a, b], i) => { if (i % 2) return; const L = 0.12 + r() * 0.28, m = box(0.05 + r() * 0.06, 0.02, L, spl, [a + (a - KX) * 0.1, b + (b - KY) * 0.06, -0.05 - L / 2], 0.003); m.rotation.set((r() - 0.5) * 0.7, (r() - 0.5) * 0.7, Math.atan2(b - KY, a - KX)); FORGE_LIVE.cellar.push(m); });
  for (const m of FORGE_LIVE.cellar) m.visible = false; }
// the lane's ground plane runs under the whole forge, 1 cm below its floor: through the plank patch it showed as grey cobbles round his feet and capped the hole from above -> cut the forge's footprint out of it (same uv)
{ let g = null; scene.traverse(m => { if (m.isMesh && m.geometry.type === 'PlaneGeometry' && m.geometry.parameters.width > 40 && m.position.z < 0 && m.position.z > -0.05) g = m; });
  if (g) { const w = g.geometry.parameters.width, h = g.geometry.parameters.height, gx = g.position.x, gy = g.position.y, sh = new THREE.Shape();
    sh.moveTo(-w / 2, -h / 2); sh.lineTo(w / 2, -h / 2); sh.lineTo(w / 2, h / 2); sh.lineTo(-w / 2, h / 2); sh.closePath();
    const hp = new THREE.Path(); hp.moveTo(FORGE_X0 + 0.05 - gx, FORGE_Y0 + 0.05 - gy); hp.lineTo(FORGE_X1 - 0.05 - gx, FORGE_Y0 + 0.05 - gy); hp.lineTo(FORGE_X1 - 0.05 - gx, FORGE_Y1 - 0.05 - gy); hp.lineTo(FORGE_X0 + 0.05 - gx, FORGE_Y1 - 0.05 - gy); hp.closePath(); sh.holes.push(hp);
    const gg = new THREE.ShapeGeometry(sh), uv = gg.attributes.uv, pp = gg.attributes.position; for (let k = 0; k < uv.count; k++) uv.setXY(k, pp.getX(k) / w + 0.5, pp.getY(k) / h + 0.5);
    g.geometry.dispose(); g.geometry = gg; } }
const TORSO = M(geo(...ellipGeo(0.112, 0.16, 0.245, 24, 14)), kmatMaterial(toon('#1d1628', '#0b0810', { rim: '#c9b8ff', rimAmt: 0.9 }).userData.U, false), 0.008);
const STRIPE = M(geo(...ellipGeo(0.034, 0.008, 0.11, 14, 8)), toon('#7c7e86', '#26272d', { rim: '#d8dbe4', rimAmt: 0.6, mid: '#55575f' }), 0.002);
TORSO.visible = STRIPE.visible = false;

// ================================================================ 2D devices drawn after the grade
const P2D = v => FX.project(v);
function chalkPath(pts, u, seed, wd = 6, a = 0.9) {
  if (u <= 0 || pts.length < 2) return; const segs = []; let L = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(l); L += l; }
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  for (let pass = 0; pass < 3; pass++) { const r = rng(seed * 7 + pass); g.strokeStyle = '#f4f0e6'; g.globalAlpha = a * [0.85, 0.4, 0.22][pass]; g.lineWidth = wd * [1, 0.55, 1.7][pass];
    g.beginPath(); let left = L * u; g.moveTo(pts[0][0] + (r() - 0.5) * 2, pts[0][1] + (r() - 0.5) * 2);
    for (let i = 1; i < pts.length && left > 0; i++) { const f = Math.min(1, left / segs[i - 1]), x = lerp(pts[i - 1][0], pts[i][0], f), y = lerp(pts[i - 1][1], pts[i][1], f); g.lineTo(x + (r() - 0.5) * 2.5, y + (r() - 0.5) * 2.5); left -= segs[i - 1]; }
    g.stroke(); }
  g.restore(); }
function chalkText(s, x, y, size, u, ang = 0, seed = 1) { if (u <= 0) return; g.save(); g.translate(x, y); g.rotate(ang); g.font = `700 ${size}px ${FX.FONT.ui}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(s).width; g.beginPath(); g.rect(-w / 2 - 4, -size, (w + 8) * u, size * 2); g.clip(); g.fillStyle = 'rgba(244,240,230,0.9)'; g.fillText(s, 0, 0);
  const r = rng(seed); g.fillStyle = 'rgba(40,30,24,0.35)'; for (let i = 0; i < w * 1.2; i++) g.fillRect(-w / 2 + r() * w, -size / 2 + r() * size, 1.5, 1.5); g.restore(); }
function chalkOver(t) {   // s003: the ladder over the three objects, rising left to right, a label under each rung
  const p = ['steel', 'diamond', 'tungsten'].map(k => P2D(ITEM[k].clone().add(V3(0, 0, 0.03))));
  const A = [p[0][0] - 150, p[0][1] + 120], B = [p[2][0] + 150, p[2][1] - 170], dx = B[0] - A[0], dy = B[1] - A[1], Lr = Math.hypot(dx, dy), ux = dx / Lr, uy = dy / Lr, nx = -uy, ny = ux, hw = 95;
  const k = t - 3.2;
  chalkPath([[A[0] + nx * hw, A[1] + ny * hw], [B[0] + nx * hw, B[1] + ny * hw]], clamp(k / 0.45, 0, 1), 11, 7);
  chalkPath([[A[0] - nx * hw, A[1] - ny * hw], [B[0] - nx * hw, B[1] - ny * hw]], clamp((k - 0.08) / 0.45, 0, 1), 12, 7);
  const names = ['STEEL', 'DIAMOND', 'TUNGSTEN'];
  p.forEach((q, i) => { const s = (q[0] - A[0]) * ux + (q[1] - A[1]) * uy, cx = A[0] + ux * s, cy = A[1] + uy * s;
    chalkPath([[cx + nx * (hw + 14), cy + ny * (hw + 14)], [cx - nx * (hw + 14), cy - ny * (hw + 14)]], clamp((k - 0.4 - i * 0.14) / 0.16, 0, 1), 20 + i, 8);
    chalkText(names[i], cx + nx * (hw + 62), cy + ny * (hw + 62), 44, clamp((k - 0.62 - i * 0.14) / 0.25, 0, 1), Math.atan2(uy, ux), 30 + i); });
}
function chalkArrows(t) {   // s004: arrows hop rung to rung with each tap (no stop between)
  const p = ['steel', 'diamond', 'tungsten'].map(k => P2D(ITEM[k].clone().add(V3(0, 0, 0.06))));
  for (let i = 0; i < 2; i++) { const u = clamp((t - 4.66 - i * 0.3) / 0.16, 0, 1); if (u <= 0) continue; const a = p[i], b = p[i + 1], c = [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - 150], pts = [];
    for (let k = 0; k <= 16; k++) { const s = k / 16; pts.push([(1 - s) ** 2 * a[0] + 2 * (1 - s) * s * c[0] + s * s * b[0], (1 - s) ** 2 * a[1] + 2 * (1 - s) * s * c[1] + s * s * b[1] - 40]); }
    chalkPath(pts, u, 40 + i, 7); if (u >= 1) { const e = pts[16], d = pts[13], an = Math.atan2(e[1] - d[1], e[0] - d[0]); chalkPath([[e[0] - 34 * Math.cos(an - 0.5), e[1] - 34 * Math.sin(an - 0.5)], e, [e[0] - 34 * Math.cos(an + 0.5), e[1] - 34 * Math.sin(an + 0.5)]], 1, 50 + i, 7); } }
}
function chalkWall(t) {   // s029: the ladder up the cellar wall (x = 3.29); under each rung a chip breaks off and falls
  const X = 3.28, Z0 = CEL_Z + 1.0, Z1 = CEL_Z + 2.3, ya = 0.62, yb = 1.18,   /* on a clear patch of wall right of the two (it overlapped Lilia from the camera); the overlay always draws on top, so nothing may stand in front of it */ k = t - 51.0, P3 = (y, z) => P2D(V3(X, y, z));
  chalkPath([P3(ya, Z0), P3(ya, Z1)].map(q => [q[0], q[1]]), clamp(k / 0.5, 0, 1), 61, 9); chalkPath([P3(yb, Z0), P3(yb, Z1)].map(q => [q[0], q[1]]), clamp((k - 0.1) / 0.5, 0, 1), 62, 9);
  ['STEEL', 'DIAMOND', 'TUNGSTEN'].forEach((nm, i) => { const z = CEL_Z + 1.2 + i * 0.36, a = P3(ya - 0.03, z), b = P3(yb + 0.03, z), u = clamp((k - 0.45 - i * 0.18) / 0.15, 0, 1);
    chalkPath([[a[0], a[1]], [b[0], b[1]]], u, 63 + i, 10); const lb = P3(ya - 0.3, z); chalkText(nm, lb[0], lb[1], 40, clamp((k - 0.6 - i * 0.18) / 0.25, 0, 1), 0, 70 + i);
    // the chip: a short piece of the rung's underside breaks off and falls
    const kc = t - (51.95 + i * 0.32); if (kc > 0) { const m = P3((ya + yb) / 2 + 0.06, z - 0.03), fall = 900 * kc * kc, sp = kc * 2.5; g.save(); g.translate(m[0] + 8 * kc * 30 * 0.1, m[1] + fall); g.rotate(sp); g.fillStyle = '#f4f0e6'; g.globalAlpha = clamp(1 - kc / 0.9, 0, 1); g.fillRect(-12, -4, 24, 8); g.restore();
      g.save(); g.globalCompositeOperation = 'source-over'; g.fillStyle = 'rgba(30,22,18,0.9)'; g.fillRect(m[0] - 13, m[1] - 5, 26, 10); g.restore(); } });
}
function scratchLine(t) { const u = clamp((t - 22.15) / 0.6, 0, 1); if (u <= 0) return; const J = rig('K', t), up = V3(0, 0, 0.042), ax = J.wrL.clone().sub(J.elL), sb = clamp(KC.o.glR.position.clone().sub(J.elL).dot(ax) / ax.lengthSq() + 0.08, 0.2, 1.0), a = J.elL.clone().lerp(J.wrL, Math.max(0.1, sb - 0.4 * u)).add(up), b = J.elL.clone().lerp(J.wrL, sb).add(up);   /* the line ends under the nail and grows behind it */
  const pts = []; for (let i = 0; i <= 12; i++) { const q = P2D(a.clone().lerp(b, u * i / 12)); pts.push([q[0], q[1]]); } g.save(); g.strokeStyle = 'rgba(20,40,70,0.85)'; g.lineWidth = 7; g.beginPath(); pts.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); g.restore(); g.save(); g.strokeStyle = '#ffffff'; g.lineWidth = 3; g.globalAlpha = 0.95; g.shadowColor = '#bfe8ff'; g.shadowBlur = 8; g.beginPath(); pts.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); g.restore(); }
function replayTag(t) { if (t < 27.07) { g.save(); g.fillStyle = `rgba(255,255,255,${0.7 * (1 - (t - 27.0) / 0.07)})`; g.fillRect(0, 0, W, H); g.restore(); }
  // slow-motion frame: thin white border and soft desaturation of the edges
  g.save(); g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 6; g.strokeRect(26, 26, W - 52, H - 52); g.restore(); }
function freezeTint(t) { const k = t - 31.96; if (k < 0.12) { const r = rng(Math.floor(t * 30)); g.save(); for (let i = 0; i < 18; i++) { const y = r() * H, h = 4 + r() * 30; g.drawImage(cv, 0, y, W, h, (r() - 0.5) * 60, y, W, h); } g.restore(); }
  g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(128,128,128,0.35)'; g.fillRect(0, 0, W, H); g.restore(); g.save(); g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 5; g.strokeRect(22, 22, W - 44, H - 44); g.restore(); }
function goldBars(t, t0, t1, at, ang) { const k = t - t0; if (k < 0.13 || k > t1 - t0) return; g.save(); g.translate(at[0], at[1]); g.rotate(ang); const w = 760, bx = w * 0.41;
  const bar = (x, y, c1, c2, lab) => { g.save(); g.translate(x, y); g.beginPath(); g.moveTo(-34, 14); g.lineTo(34, 14); g.lineTo(24, -12); g.lineTo(-24, -12); g.closePath(); g.fillStyle = c1; g.fill(); g.lineWidth = 3; g.strokeStyle = '#1a0a24'; g.stroke();
    g.fillStyle = c2; g.fillRect(-20, -10, 40, 5); g.font = `900 17px ${FX.FONT.ui}`; g.textAlign = 'center'; g.fillStyle = '#1a0a24'; g.fillText(lab, 0, 36); g.restore(); };
  bar(-bx, -34, '#8a8c94', '#c8ccd4', 'W'); bar(-bx, 44, '#e8b830', '#fff0a0', 'Au'); g.font = `900 30px ${FX.FONT.big}`; g.fillStyle = '#2a0f45'; g.textAlign = 'center'; g.fillText('≈', -bx, 14); g.restore(); }
function liliaRing(t) { const xcu = t < 48.42; FX.touchCount(t, { t0: 47.45, at: KRH.clone(), r: xcu ? 200 : 105, color: 'yellow', ticks: [1.0, 1.95, 2.75], tint: '#fff2b8', labels: true }); }
function chipGlint(t, t0) { const k = t - t0; if (k < 0 || k > 0.4) return; const [x, y] = P2D(MARK.chip.position), s = Math.sin(Math.PI * k / 0.4); g.save(); g.globalCompositeOperation = 'lighter'; FX.star4(g, x, y, 46 * s, 'rgba(230,246,255,0.95)'); FX.star4(g, x, y, 18 * s, '#ffffff'); g.restore(); }

// ================================================================ render (DOF: blurred full pass + the sharp foreground on top)
let GL2 = null;
function render3(fg, px) {
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none';
  if (!px || !fg) { gl.render(scene, cam); g.drawImage(gl.domElement, 0, 0); return; }
  const fgSet = new Set(); for (const o of fg) if (o) o.traverse(m => fgSet.add(m));
  const bgMats = new Set(), fgMats = new Set(), all = [];
  scene.traverse(m => { if (!(m.isMesh || m.isPoints || m.isLine || m.isSprite)) return; all.push([m, m.visible]); const ms = Array.isArray(m.material) ? m.material : [m.material]; for (const x of ms) (fgSet.has(m) ? fgMats : bgMats).add(x); });
  const tog = [...fgMats].filter(x => x && !bgMats.has(x)); for (const x of tog) { x.userData._cw = x.colorWrite; x.userData._dw = x.depthWrite; x.colorWrite = false; x.depthWrite = false; }
  gl.render(scene, cam); for (const x of tog) { x.colorWrite = x.userData._cw; x.depthWrite = x.userData._dw; }
  const sc = satC.getContext('2d'); sc.clearRect(0, 0, W, H); sc.drawImage(gl.domElement, 0, 0);
  g.drawImage(satC, 0, 0); g.filter = `blur(${px}px)`; g.drawImage(satC, 0, 0); g.filter = 'none';
  if (!GL2) { GL2 = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); GL2.setSize(W, H, false); GL2.setPixelRatio(1); GL2.outputColorSpace = gl.outputColorSpace; GL2.shadowMap.enabled = true; GL2.shadowMap.type = gl.shadowMap.type; }
  // pass 2: the foreground in colour; everything else only fills the depth buffer, so walls in front still hide it
  const bgOnly = [...bgMats].filter(x => x && !fgMats.has(x)); for (const x of bgOnly) { x.userData._cw2 = x.colorWrite; x.colorWrite = false; }
  for (const [m] of all) if (!fgSet.has(m) && (m.isPoints || m.isSprite || m.isLine || (m.material && m.material.transparent) || [].concat(m.material).some(x => fgMats.has(x)))) m.visible = false;
  const bg = scene.background; scene.background = null; GL2.setClearColor(0x000000, 0); GL2.render(scene, cam); scene.background = bg;
  for (const x of bgOnly) x.colorWrite = x.userData._cw2;
  for (const [m, v] of all) m.visible = v;
  g.drawImage(GL2.domElement, 0, 0);
}
function shotAt(t) { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1].a) i++; return i; }
function replayT(t) { if (t < 27.68) return 19.55 + (t - 27.0) * 0.25; if (t < 27.78) return RT; return RT + (t - 27.78) * 0.2; }
let curV = null;
const SLV = { fa: null, roll: null };
function sleevesUp(on) {   // sleeves pushed up: bare forearms take his skin material (diamond), a hoodie roll at each elbow
  const o = KC.o; if (!SLV.fa) { SLV.fa = { L: o.faL.material, R: o.faR.material }; SLV.roll = ['L', 'R'].map(sn => { const m = M(new THREE.TorusGeometry(0.066, 0.03, 10, 24), o['cuff' + sn].material, 0.006); m.visible = false; return m; }); }
  ['L', 'R'].forEach((sn, i) => { o['fa' + sn].material = on ? o.neck.material : SLV.fa[sn]; if (on) o['cuff' + sn].visible = false; const r = SLV.roll[i]; r.visible = on;
    if (on) { const J = rig('K', curST), e = J['el' + sn], d = J['wr' + sn].clone().sub(e).normalize(); r.position.copy(e).addScaledVector(d, 0.03); r.quaternion.setFromUnitVectors(V3(0, 0, 1), d); } }); }
let curST = 0;
function frameC05(tIn) {
  const t = clamp(tIn, 0, DUR - 1e-4), si = shotAt(t), Sh = SH[si], u = (t - Sh.a) / (Sh.b - Sh.a);
  let st = storyT(t); if (Sh.id === 'c05_s017') st = replayT(t);
  if (curV !== Sh.v) { forgeSetVariant(Sh.v); curV = Sh.v; }
  cellarVis(!!Sh.cel || Sh.v === 'cellar'); if (Sh.id === 'c05_s021') { FORGE_LIVE.shafts.cellar.visible = false; PARTS.celFill.intensity = 20; }   /* looking down the shaft cone from above reads as grey blobs over him */ PARTS.bramKey.intensity = ['c05_s010', 'c05_s015'].includes(Sh.id) ? 14 : 0; for (const l of PARTS.nightL) l.intensity = Sh.v === 'c05night' ? l.userData.i : 0;
  FORGE_LIVE.lantern.position.set(...(Sh.v === 'c05night' && st < 62.45 ? [1.25, 4.95, FORGE_H - 0.42] : [2.62, 1.75, FORGE_H - 0.42]));
  // props
  clothAt(st); planksAt(t, st); mouseAt(st); puffsAt(st);
  // Kirito
  const night = st >= 58.81; setBare(KC, 'L', !night || st >= 64.95); setBare(KC, 'R', !night);
  for (const k in KC.o) { const m = KC.o[k]; if (m && m.isObject3D && !/^(nl|gcf|band|tail|smear|face)/.test(k)) m.visible = true; }
  poseK(st); const J = rig('K', st); curST = st; if (Sh.id === 'c05_s001') for (const m of K_ALL()) m.visible = false;   /* the top-down bench insert: his head from above read as a giant face */
  KRH.copy(KC.o.glR.position); KCHEST.copy(J.elL.clone().lerp(J.wrL, 0.55).add(V3(0, 0, 0.045)));   // the hit lands on the bare LEFT forearm, the one lying in front (the right one is hidden behind it against the belly)
  sleevesUp(st >= 18.75 && st < 30.3);
  const mat = applyMat(st);
  // marks
  { const q = KC.o.glL.quaternion, X = V3(1, 0, 0).applyQuaternion(q), Y = V3(0, 1, 0).applyQuaternion(q), Z = V3(0, 0, 1).applyQuaternion(q), skin = mat === 'skin';
    MARK.brass.visible = skin; MARK.brass.position.copy(J.wrL).addScaledVector(X, 0.006).addScaledVector(Z, 0.03); MARK.brass.lookAt(MARK.brass.position.clone().add(Z));
    MARK.rubber.visible = skin; MARK.rubber.position.copy(KC.o.glL.position).addScaledVector(X, 0.05).addScaledVector(Y, 0.012).addScaledVector(Z, 0.022); MARK.rubber.quaternion.copy(q);
    const after = st >= 50.55; MARK.steel.visible = after; MARK.chip.visible = after;
    if (after) { const n = ap(J.Mc, -0.1, 0.55, 1).normalize(); MARK.steel.position.copy(J.shL); MARK.steel.quaternion.setFromUnitVectors(V3(0, 1, 0), n);
      const p = proj(0.078, 0.122, 0.006); MARK.chip.position.copy(J.hc).add(ap(J.Mh, p.x, p.y, p.z)); MARK.chip.quaternion.setFromRotationMatrix(J.Mh); MARK.chip.rotateZ(0.6); } }
  // the hoodie lifted on the ribs (s030, s032c)
  { const lift = 0;   // lead: the lifted hem read as a sawn torso; the hoodie stays down and he knocks his ribs through it (the dull 'tonk' tells it) TORSO.visible = STRIPE.visible = lift > 0.01;
    if (lift > 0.01) { const sz = 1 - lift / 0.54; KC.o.chest.scale.set(1, 1, sz); KC.o.chest.position.add(ap(J.Mc, 0, 0, 0.52 * lift / 0.54)); KC.o.hem.position.add(ap(J.Mc, 0, 0, lift)); KC.o.pocket.visible = false;
      place(TORSO, J.hip.clone().add(ap(J.Mc, -0.005, 0, 0.27)), J.Mc); place(STRIPE, J.hip.clone().add(ap(J.Mc, 0.074, 0.124, 0.21)), mul(J.Mc, Rz(-0.64)));   /* front-left ribs, facing the insert camera */ }
    else { KC.o.chest.scale.set(1, 1, 1); KC.o.pocket.visible = true; } }
  crackAt(st, t, J); flecksAt(st, mat === 'diamond' || (st >= 18.4 && st < 30.3 && SPREAD.uRadius.value > 1.2 && st < 30.3));
  for (const c of PARTS.chips) { const k = t - 27.8; c.m.visible = Sh.id === 'c05_s017' && k > 0; if (c.m.visible) { c.m.position.copy(KCHEST).addScaledVector(c.v, k * 0.35); c.m.position.z -= 0.6 * k * k * 0.3; c.m.rotation.set(c.w * k, c.w * 0.7 * k, 0); } }
  // Bram: the held prop, contact fits (taps, the hit, the file, the coal)
  const heldB = st >= 42.0 && st < 45.16 ? tongs : st >= 25.2 && st < 27.0 && Sh.id !== 'c05_s017' ? fileP : st < 58.81 ? hammer : null;
  for (const p of [hammer, fileP, tongs]) p.visible = p === heldB; bram.held.R = heldB; bram.grip = { R: !!heldB };
  const bf = bram.face; const lw = lipWordCalm(BLINE, t); const fw = faceAtWords(bf, st); bram.face = [[[0, lw ? fw.replace(/,[^,]*$/, ', ' + lw) : fw]], bf[1], bf[2]];
  const tapT = [4.6, 4.9, 5.2], tapI = ['steel', 'diamond', 'tungsten'];
  let bfit = null;
  for (let i = 0; i < 3; i++) { const k = st - tapT[i]; if (k > -0.16 && k < 0.14) bfit = [ITEM[tapI[i]].clone().add(V3(0, 0, 0.06 + 0.09 * Math.min(1, Math.abs(k) / 0.12) ** 2)), hammer.userData.face, 1]; }
  if (st >= 19.5 && st < 20.4) { const Jk = rig('K', Math.min(st, RT - 0.005)); const tgt = Jk.elL.clone().lerp(Jk.wrL, 0.55).add(V3(0, 0, 0.05)); bfit = [st <= RT ? tgt : KCHEST.clone().add(V3(0.04, 0.03, 0)), hammer.userData.face, env(st, 19.6, 20.15, 0.1, 0.2)]; }
  if (heldB === fileP) { const ph = (st - 25.35) / 0.48, s = 0.5 - 0.5 * Math.cos(ph * Math.PI), a = J.wrL.clone().lerp(KC.o.glL.position, 0.1), b = KC.o.glL.position.clone(); bfit = [a.lerp(b, s).add(V3(0, 0, 0.045)),   /* the file rasps the back of the bare hand */ fileP.userData.tip, env(st, 25.3, 26.95)]; }
  if (heldB === tongs) bfit = [V3(2.22, 2.02, -0.3 + 0.06 * Math.sin(st * 1.3)), tongs.userData.tip, 0.85];
  if (st >= 58.9 && st < 60.75) { const k = clamp((st - 58.95) / 1.7, 0, 1); bfit = [V3(1.22 + 0.6 * k, FORGE_Y1 - 0.03, 1.34 + 0.025 * Math.sin(st * 38)), CK.fistAt(bram, 'R'), env(st, 58.9, 60.75, 0.15)]; }   /* the chalk hand on the wall at the growing end of the word */
  bram.ht = null; if (bfit && bfit[2] > 0.001) CK.fit(bram, 'R', st, bfit[0], bfit[1], bfit[2]); else { bram.hoffV = null; CK.pose(bram, st); }
  bram.face = bf;
  // Lilia: her right hand on his (cellar), the notebook and pencil, her lips on "one, two, three"
  const lf = lil.face, lw2 = lipWord(LLINE, t), fw2 = faceAtWords(lf, st); lil.face = [[[0, lw2 ? fw2.replace(/,[^,]*$/, ', ' + lw2) : fw2]], lf[1], lf[2]];
  const writing = (st >= 12.45 && st < 13.35) || (st >= 55.3 && st < 56.6); lil.held.R = writing ? pencil : null; pencil.visible = writing; if (writing) { pencil.userData.gx = 0.06; }
  { const wH = st >= 47.45 && st < 50.93 ? ss((st - 47.45) / 0.17) : 0;   /* his palm is up: her small bare hand lays into it (fitted on her palm, not the wrist), then his fingers close over it */
    lil.gripDir = wH > 0.001 ? { R: (tt, JJ) => JJ.wrR.clone().sub(JJ.elR).setZ(0).normalize().cross(V3(0, 0, 1)) } : null;   /* her hand lies flat, palm down, across his palm */
    if (wH > 0.001) { const o = KC.o.glR, Z = V3(0, 0, 1).applyQuaternion(o.quaternion), toL = V3(0, 0, 1); if (Z.dot(toL) < 0) Z.negate(); CK.fit(lil, 'R', st, KRH.clone().addScaledVector(Z, 0.045), CK.palmAt(lil, 'R'), wH); } else { lil.hoffV = null; CK.pose(lil, st); } }
  lil.face = lf;
  bookAt(st);
  // coal: white-hot in the tongs, drops at 43.0, lands in the palm, fades, crumbles to ash when he blows
  coalAt(st);
  // night: Bram's chalk word grows under his hand (his back hides most of it; s033b never shows it)
  { const k = clamp((st - 58.95) / 1.7, 0, 1), w = PARTS.chalkWord; w.visible = st >= 58.95; if (w.visible) { w.scale.x = Math.max(0.03, k); w.position.x = 1.22 + 0.3 * k; } }
  sparksAt(t, heldB === fileP && st > 25.35 && st < 26.9 && Math.sin(((st - 25.35) / 0.48) * Math.PI) ** 2 > 0.15, fileP.userData.tip(), V3(0.5, -0.6, 0));
  // camera, render, grade, devices, shake
  Sh.cam(t, u); cam.updateMatrixWorld();
  forgeLive(t);
  render3(Sh.fg ? Sh.fg() : null, Sh.dof);
  forgeGrade(Math.floor(t * 30) + 1);
  let shake = null; if (Sh.ov) { const r = Sh.ov(t, st); if (r && r.shake) shake = r.shake; }
  if (shake && (shake[0] || shake[1])) { const sc = satC.getContext('2d'); sc.drawImage(cv, 0, 0); g.drawImage(satC, shake[0] - 12, shake[1] - 8, W + 24, H + 16); }
}
function faceAtWords(track, t) { const [keys] = track; let i = 0; while (i + 1 < keys.length && keys[i + 1][0] <= t) i++; return keys[i][1]; }
function bookAt(st) {
  const seated = st < 33.9 || st >= 58.81, cellar = st >= 50.94 && st < 58.81; book2.visible = (st >= 7.6 && st < 31.3) || cellar;
  book.visible = (st < 7.6 && st >= 0) || st >= 58.81; if (book.visible) { const J = CK.rigC(lil, st); const kn = J.knL.clone().lerp(J.knR, 0.5); book.position.copy(kn.lerp(J.hip, 0.4)).add(V3(0, 0, 0.06)); book.quaternion.setFromRotationMatrix(mul(J.Y, Ry(Math.PI / 2 - 0.25))); }
  if (book2.visible) { const J = CK.rigC(lil, st);
    if (seated) { const kn = J.knL.clone().lerp(J.knR, 0.5); book2.position.copy(kn.lerp(J.hip, 0.35)).add(V3(0, 0, 0.07)); book2.quaternion.setFromRotationMatrix(mul(J.Y, Rz(-Math.PI / 2), Rx(0.25))); }
    else { const h = lil.hands.L.frame; book2.position.copy(h.Wr).addScaledVector(h.d, 0.12).addScaledVector(h.n, 0.03); book2.quaternion.setFromRotationMatrix(mul(J.Y, Rz(-Math.PI / 2), Rx(0.75))); }
    const w = clamp((st - 12.55) / 0.5, 0, 1), ul = clamp((st - 13.05) / 0.28, 0, 1);
    const lines = st >= 12.45 ? [['STEEL - 540 KG', w, ul]] : [];
    if (cellar) { lines.splice(0, 1, ['STEEL - 540 KG', 1, 1], ['DIAMOND - 10/10', 1, 0], ['TUNGSTEN - 1300 KG', 1, 0]); }
    book2.userData.draw(lines, cellar ? [0, 1, 2].map(i => clamp((st - 55.45 - i * 0.33) / 0.22, 0, 1)) : null);
    if (st >= 12.45 && st < 13.35) { const i = 0, f = w < 1 ? w : ul; }
  }
}
function coalAt(st) {
  const c = PARTS.coal; c.visible = st >= 42.0 && st < 46.5; PARTS.coalL.intensity = 0; for (const a of PARTS.ash) a.m.visible = false; if (!c.visible) return;
  const tip = tongs.userData.tip(), palm = palmUpL().add(V3(0, 0, 0.04));
  let heat = st < 45.2 ? 1 : 1 - clamp((st - 45.2) / 1.0, 0, 1);
  if (st < 43.0) c.position.copy(tip); else if (st < 43.42) { const k = (st - 43.0) / 0.42, kx = EASE.out(clamp(k * 2.5, 0, 1)); c.position.set(lerp(tip.x, palm.x, kx), lerp(tip.y, palm.y, kx), lerp(tip.z, palm.z, k * k)); }   /* a short toss off the tongs, then straight down into the palm */ else c.position.copy(palm).add(V3(0, 0, st < 43.55 ? 0.02 * Math.sin((st - 43.42) / 0.13 * Math.PI) : 0));
  c.rotation.set(st * 0.3, st * 0.5, 0);
  PARTS.coalM.color.copy(hex('#2a2420').lerp(hex('#ff6a10'), clamp(heat * 1.6, 0, 1)).lerp(hex('#fff8d8'), clamp(heat * 1.4 - 0.4, 0, 1)));
  PARTS.coalL.position.copy(c.position).add(V3(0, 0, 0.05)); PARTS.coalL.intensity = 3.2 * heat;
  if (st >= 46.42) { c.visible = false; const k = st - 46.42; for (const a of PARTS.ash) { a.m.visible = true; a.m.position.copy(palm).addScaledVector(a.v, k).add(V3(-0.25 * k, 0.1 * k, -0.6 * k * k)); } }
}

// ================================================================ sound cues for the mix (engine3/post); window.CUES
{ const add2 = (arr) => arr.forEach(([a, b]) => cue(a, b));
  add2([[0.4, 'cloth_sliding'], [0.75, 'metal_clink'], [0.92, 'glass_tink'], [1.05, 'metal_clink'], [1.95, 'mouse_scurry'], [3.25, 'chalk_scratch'], [4.6, 'tap'], [4.9, 'tap'], [5.2, 'tap'], [5.6, 'leather_creak'], [6.1, 'glove_pull']]);
  add2(FX.cues('touch_count', { t0: 7.6, pace: 'slow' })); add2([[9.4, 'metal_ring_spread'], [9.62, 'wood_creak'], [9.98, 'wood_split'], [10.9, 'wood_creak'], [12.5, 'pencil_scratch'], [13.4, 'wood_crack'], [13.6, 'splinters'], [14.3, 'mouse_squeak'], [15.3, 'long_sigh']]);
  add2(FX.cues('odometer', { t0: 10.75, value: 540 })); add2(FX.cues('touch_count', { t0: 17.4, pace: 'mid' })); add2([[18.3, 'glassy_chime'], [18.8, 'wood_creak'], [19.6, 'whoosh_short'], [19.72, 'crack_sharp'], [19.72, 'impact_big']]);
  add2(FX.cues('sticker_fact', { t0: 20.15, t1: 21.75 })); add2([[22.15, 'diamond_scritch'], [23.0, 'fire_crackle'], [25.35, 'file_screech'], [25.83, 'file_screech'], [26.31, 'file_screech'], [27.0, 'whoosh_slowmo'], [27.68, 'crack_sharp_slow'], [27.8, 'glass_tinkle']]);
  add2(FX.cues('touch_count', { t0: 29.35, ticks: [0.22, 0.48, 0.74] })); add2([[30.85, 'long_wood_groan'], [31.3, 'floor_crash'], [31.35, 'dust_rush'], [31.96, 'tape_stop'], [33.95, 'debris_settle'], [34.9, 'board_fall']]);
  add2(FX.cues('sticker_fact', { t0: 32.1, t1: 33.7 })); add2(FX.cues('odometer', { t0: 34.15, value: 1300 })); add2([[36.0, 'dust_trickle'], [38.0, 'brine_drip'], [38.6, 'glass_crunch'], [40.6, 'jar_wobble'], [41.3, 'glass_tink'], [43.0, 'coal_hiss'], [43.42, 'coal_land']]);
  add2(FX.cues('odometer', { t0: 43.65, value: 3422 })); add2([[45.3, 'coal_fizzle'], [46.25, 'blow'], [46.42, 'ash_crumble'], [47.45, 'hum_drop'], [48.45, 'tick'], [49.4, 'tick'], [50.2, 'tick_final'], [50.2, 'skin_flow'], [50.3, 'deep_breath'], [51.0, 'chalk_scratch'], [51.95, 'chalk_chip'], [53.2, 'fabric_rustle'], [54.45, 'metal_knock'], [54.75, 'metal_knock'], [55.45, 'pencil_tick'], [56.6, 'metal_knock_soft'], [57.33, 'glass_tink'], [58.07, 'metal_knock_soft']]);
  add2([[58.9, 'chalk_scratch'], [60.9, 'leather_creak'], [61.4, 'leather_creak'], [61.9, 'footsteps_wood'], [62.47, 'whoosh_short'], [64.5, 'glove_pull'], [65.62, 'hum_drop'], [65.92, 'tick'], [65.65, 'button_click'], [66.6, 'flip_whoosh']]); }
CUES.sort((a, b) => a[0] - b[0]);
// motion QA for the cast (prints into the render log)
CK.qa([[bram, 0, 5.44], [bram, 5.46, 33.89], [bram, 33.91, 35.97], [bram, 35.99, 41.99], [bram, 42.01, 45.15], [bram, 45.17, 58.8], [lil, 0, 33.89], [lil, 33.91, 35.97], [lil, 35.99, 46.89], [lil, 46.91, 50.92], [lil, 50.95, 58.8], [lil, 58.82, 67.7]], 0, 0);
frameC05(0);
window.renderFrame = frameC05; window.DUR = DUR; window.CUES = CUES; window.READY = true;
