// Cast kit for web3d (bx-cast): every character of the film besides Kirito, their hands, faces, costumes, and the shared verbs.
// It runs on the core (core/engine.js) and adds what the core does not have yet:
//   - characters of any size and build (kids, an old man, a 3-4 m statue, a 30 m lava giant) on the core's pose schema P()/keyed(),
//   - real hands with five posable fingers (bare or leather gloves): counting, holding hands, catching a wrist, gripping tools,
//   - dynamic skirts (coats, raincoat, apron, cassock) that follow the legs,
//   - a triplanar textured cel material with an emissive layer (concrete, lava crust, rust),
//   - faces from shot-table words ('normal, sad, dash'), the zigzag anger mouth, tears, lashes, human eyes for Vey and the giant.
// Use from a scene (top-level await works in the scene module):
//   const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
//     segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
//   const lilia = CK.person('lilia14_rain', { home: [V3(0, 0, 0), 0], keys: [[0, CK.P0()]] });   ... per frame: CK.pose(lilia, t)
// When the lead moves this into the core (docs/requests/bx-cast.md), the import line goes away and nothing else changes.
// ============================================================================================================================
// HOW TO USE (chunk sessions). Questions or missing pieces: docs/requests/<your branch>.md, the bx-cast session answers.
//
// LOAD (top of your scene; the module awaits):
//   const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
//     segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
//   const { P0, PK, CURL } = CK;
//
// CHARACTERS: const ch = CK.person(kind, { home: [V3(x, y, 0), yaw], keys, face, s, id, bare: ['R'] }); every frame: CK.pose(ch, t)  (clear ch._c first if you re-pose)
//   kinds (BIBLE.md): lilia14 (ch. 3-9: mustard cardigan), lilia14_rain (ch. 10-12: yellow raincoat), lilia3 (ch. 2: pyjamas, pigtails),
//   bram, vey (3 m statue; 4 m: s = 2.16; growth: s: t => lerp(1.62, 2.16, ss((t - a) / d))), vey_human (end of ch. 12), vey13 (ch. 6 flashback),
//   mother, father, child, priest, plumber, doctor, vey_mother; townsfolk: CK.townsfolk(seed, { umbrella, female, col, home, keys })
//   lava giant: const G = CK.lavaGiant({ home, keys, cool: t => 0..1, face }); every frame CK.poseGiant(G, t) (30 m; ink and light included; G.light)
//   home yaw: the character faces (cos yaw, sin yaw). Hide a character: set .visible on ch.all, ch.o.face, ch.skirts[i].mesh/.hemMesh, ch.held[*].
// POSES: the core pose schema in Kirito's metres (scaled per character). P0(kw) = calm stand (hands hang at height 0.72, CALM idle); PK(pose, kw) = copy + changes.
//   Hanging hands lower than ~0.68 or reaches beyond the arm overreach: the rig pulls them in to 97 % of the arm (soft reach) and CK.qa reports > 1.1x.
//   keys = [[t, pose, ease], ...] (ease: 'io' 'out' 'in' 'lin' 'back' 'snap'), or a function t => pose.
//   hands: LH/RH [fwd, left, height]; fingers LHc/RHc = CURL.relax|open|fist|grip|one|two|three|point|cup|hold|pinch|wave (or 5 numbers 0..1, thumb first);
//   LHr/RHr palm roll, LHf/RHf wrist flex, LHu/RHu wrist deviation; feet LF/RF [fwd, left], LFz/RFz foot height; stepH lift arc per step; hx hy hz hips.
// CONTACT: CK.hold(ch, 'L', (t, J) => [worldPoint, weight]) hand to a world point; CK.foot(ch, 'R', ...) same for feet;
//   CK.fit(ch, side, t, worldTarget, CK.fistAt(ch, side) | CK.palmAt(ch, side) | () => tool point, weight) moves the hand until that point sits on the target (call after CK.pose).
//   Tools: ch.held.R = CK.hammerProp() | CK.tongsProp() | CK.notebookProp() | CK.pencilProp() | CK.umbrella(seed); ch.grip = { R: true } and key RHa = tool pitch (0 level forward, + up, >1.57 back);
//   or ch.gripDir = { R: (t, J) => worldDir } (a lever, a forearm, a post). hammerProp().userData.face() = strike point; tongsProp().userData.heat(k), .tip().
// VERBS: walkKeys(t0, x0, steps, { L, T, sw, base, lift }) planted feet; countKeys(base, side, [t1, t2, t3], { down }) 1-2-3 on the fingers;
//   hammerKeys(base, blowTimes, { hit: [x, y, z], up: [x, y, z] }) wind-up 0.3 s, 2-frame blow, recovery to the side (fit the face to the bar, see cast_verbs.js);
//   hold_hands / catch_wrist / pump_bellows / quench / climb / stagger / take / step_over: worked examples in scenes/cast_verbs.js and scenes/cast_giant.js.
// GLOVES (Lilia, white cloth, yellow cuff): ch.gl.R = { on: 1|0 or t => .., slide: 0..1 (pulled to the fingertips), by: 'L' (the other hand carries it) }; bare: ['R'] at creation.
// FACES: face: [[[t, 'eyes, brows, mouth', blendSec], ...], [blink times], [[t, lookX, lookY], ...]] with the shot-table words
//   eyes normal|happy|closed|rage|wide; brows level|frown|raised|sad; mouth dash|smile|o|shout|grim|zigzag|tears|smirk (anger = 'rage, frown, zigzag').
//   React 0.1-0.2 s BEFORE the body moves (a key + an eye dart); listeners react too.
// LIP-SYNC: python3 tools/lips.py film/absorb_touch/lines/<clip>.mp3 <out.json>, then ch.lips = [{ t0: <scene time the clip starts>, fps: 30, mouth: json.mouth }, ...];
//   the mouth follows the clip only while it plays (mm eh ah o oo), the face words drive it otherwise. Mouths move only on the speaker's own lines.
// STAND-ALONE HANDS (inserts): CK.makeHand(list, mat, glove, ol) + CK.poseHand(H, wrist, dir, inward, sd, pose, side, k): poseHand places the parts for scale k but does not
//   scale the meshes; set m.scale.setScalar(k) on [H.palm, ...H.f.flat(), ...H.th] yourself. Giant contact: CK.fit(G, 'R', t, target, CK.giantFistAt(G, 'R')).
// QA: CK.qa([[ch, t0, t1], ...], 0, 0, t => setupShot(t)) prints OVERREACH / LEG_STRETCH / HAND_IN_HEAD / FOOT_SLIDE to the render log; fix all before a video.
// ============================================================================================================================
export function castKit(E) {
  const { THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex, segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE,
    Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS } = E;

  // ------------------------------------------------------------------ materials
  // triplanar textured cel material (no UVs needed) + optional emissive layer that survives the cel step
  function toonT(base, shade, o = {}) {
    const m = new THREE.MeshLambertMaterial({ color: 0xffffff });
    const U = { uBase: { value: hex(base) }, uShade: { value: hex(shade) }, uMid: { value: hex(o.mid || shade) }, uHasMid: { value: o.mid ? 1 : 0 },
      uRim: { value: hex(o.rim || '#ffd9a8') }, uRimAmt: { value: o.rimAmt ?? 0.8 }, uStep: { value: o.step ?? 0.3 },
      uMap: { value: o.map || null }, uHasMap: { value: o.map ? 1 : 0 }, uTS: { value: o.ts ?? 4 },
      uEMap: { value: o.emap || null }, uHasE: { value: o.emap ? 1 : 0 }, uECol: { value: hex(o.ecol || '#ff7a20') }, uEAmt: { value: o.eAmt ?? 0 },
      uSpec: { value: o.spec ?? 0 }, uSpecCol: { value: hex(o.specCol || '#ffffff') } };
    m.userData.U = U;
    m.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, U);
      sh.vertexShader = 'varying vec3 vObj; varying vec3 vObjN;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vObj = transformed; vObjN = objectNormal;');
      sh.fragmentShader = `uniform vec3 uBase, uShade, uMid, uRim, uECol, uSpecCol; uniform float uHasMid, uRimAmt, uStep, uHasMap, uTS, uHasE, uEAmt, uSpec; uniform sampler2D uMap, uEMap;
varying vec3 vObj; varying vec3 vObjN;
vec3 tri(sampler2D tx) { vec3 n = abs(normalize(vObjN)); n = pow(n, vec3(4.0)); n /= (n.x + n.y + n.z);
  return texture2D(tx, vObj.yz * uTS).rgb * n.x + texture2D(tx, vObj.xz * uTS).rgb * n.y + texture2D(tx, vObj.xy * uTS).rgb * n.z; }
` + sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n if (uHasMap > 0.5) diffuseColor.rgb *= tri(uMap);')
        .replace('#include <opaque_fragment>', `
      float lum0 = max(dot(diffuseColor.rgb, vec3(0.3333)), 0.04);
      float lf = dot(outgoingLight, vec3(0.3333)) * 3.14159 / lum0;
      vec3 cc = lf > uStep ? uBase : ((uHasMid > 0.5 && lf > uStep * 0.4) ? uMid : uShade);
      cc *= diffuseColor.rgb;
      #ifdef FLAT_SHADED
      vec3 nrmF = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));   // geometry without normals: three.js compiles it flat-shaded, no vNormal
      #else
      vec3 nrmF = normalize(vNormal);
      #endif
      float fr = 1.0 - abs(dot(nrmF, normalize(vViewPosition)));
      cc = mix(cc, uRim, step(0.62, fr) * step(uStep * 0.8, lf) * uRimAmt);
      if (uSpec > 0.0) cc = mix(cc, uSpecCol, smoothstep(uStep * 7.0, uStep * 9.0, lf) * uSpec);
      if (uHasE > 0.5) cc += tri(uEMap) * uECol * uEAmt;
      outgoingLight = cc;
      #include <opaque_fragment>`);
    };
    m.customProgramCacheKey = () => 'toonT';
    return m;
  }
  const tex = (w, h, draw) => { const t = texCanvas(w, h, draw); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  // painted textures (tileable by wrapping every stroke)
  const wrapDraw = (c, w, h, f) => { for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { c.save(); c.translate(dx, dy); f(); c.restore(); } };
  const TX = {};
  TX.concrete = tex(512, 512, (c, w, h) => { const r = rng(71); c.fillStyle = '#d8d6d0'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { const x = r() * w, y = r() * h, rr = 0.6 + r() * 2.4, k = r(); c.fillStyle = k < 0.7 ? `rgba(60,58,55,${0.15 + r() * 0.35})` : `rgba(255,255,250,${0.2 + r() * 0.3})`; c.beginPath(); c.arc(x, y, rr, 0, 7); c.fill(); }
    for (let i = 0; i < 40; i++) { const x = r() * w, y = r() * h; const gg = c.createRadialGradient(x, y, 0, x, y, 30 + r() * 50); gg.addColorStop(0, `rgba(70,66,60,${0.08 + r() * 0.1})`); gg.addColorStop(1, 'rgba(70,66,60,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); }
    c.lineCap = 'round';
    for (let i = 0; i < 9; i++) { let x = r() * w, y = r() * h, a = r() * 7; const pts = []; for (let k = 0; k < 14; k++) { pts.push([x, y]); a += (r() - 0.5) * 1.1; x += Math.cos(a) * 9; y += Math.sin(a) * 9; }
      wrapDraw(c, w, h, () => { c.strokeStyle = 'rgba(30,28,26,.75)'; c.lineWidth = 2.2; c.beginPath(); pts.forEach(([px, py], k) => k ? c.lineTo(px, py) : c.moveTo(px, py)); c.stroke();
        c.strokeStyle = 'rgba(255,255,250,.35)'; c.lineWidth = 1; c.beginPath(); pts.forEach(([px, py], k) => k ? c.lineTo(px + 1.5, py + 1.5) : c.moveTo(px + 1.5, py + 1.5)); c.stroke(); }); }
    // form-tie holes and rust bleed
    for (let i = 0; i < 5; i++) { const x = r() * w, y = r() * h; c.fillStyle = 'rgba(40,36,32,.8)'; c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); const gg = c.createLinearGradient(x, y, x, y + 50); gg.addColorStop(0, 'rgba(150,70,30,.45)'); gg.addColorStop(1, 'rgba(150,70,30,0)'); c.fillStyle = gg; c.fillRect(x - 4, y, 8, 50); } });
  TX.steel = tex(256, 256, (c, w, h) => { const r = rng(5); c.fillStyle = '#e4e8ee'; c.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(${r() < 0.5 ? '40,44,52' : '255,255,255'},${r() * 0.18})`; c.fillRect(0, r() * h, w, 1); }
    for (let i = 0; i < 30; i++) { const x = r() * w, y = r() * h; const gg = c.createRadialGradient(x, y, 0, x, y, 6 + r() * 16); gg.addColorStop(0, 'rgba(150,70,25,.55)'); gg.addColorStop(1, 'rgba(150,70,25,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); }
    for (let i = 0; i < 25; i++) { c.strokeStyle = `rgba(255,255,255,${0.2 + r() * 0.4})`; c.lineWidth = 1; c.beginPath(); const x = r() * w, y = r() * h; c.moveTo(x, y); c.lineTo(x + (r() - 0.5) * 40, y + (r() - 0.5) * 10); c.stroke(); } });
  TX.leather = tex(256, 256, (c, w, h) => { const r = rng(9); c.fillStyle = '#e0d4c8'; c.fillRect(0, 0, w, h); for (let i = 0; i < 1800; i++) { c.fillStyle = `rgba(60,36,20,${r() * 0.18})`; c.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 2); }
    for (let i = 0; i < 60; i++) { c.strokeStyle = `rgba(50,30,16,${0.15 + r() * 0.25})`; c.lineWidth = 0.8 + r(); c.beginPath(); const x = r() * w, y = r() * h; c.moveTo(x, y); c.quadraticCurveTo(x + (r() - 0.5) * 30, y + (r() - 0.5) * 8, x + (r() - 0.5) * 50, y + (r() - 0.5) * 14); c.stroke(); } });
  TX.apron = tex(512, 512, (c, w, h) => { const r = rng(13); c.fillStyle = '#d9cbb8'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 4000; i++) { c.fillStyle = `rgba(50,30,15,${r() * 0.16})`; c.fillRect(r() * w, r() * h, 1 + r() * 4, 1 + r() * 2); }
    for (let i = 0; i < 26; i++) { const x = r() * w, y = r() * h, rr = 3 + r() * 16; const gg = c.createRadialGradient(x, y, 0, x, y, rr); gg.addColorStop(0, 'rgba(20,10,6,.85)'); gg.addColorStop(0.5, 'rgba(60,30,12,.45)'); gg.addColorStop(1, 'rgba(60,30,12,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); }
    for (let i = 0; i < 10; i++) { const x = r() * w, y = r() * h; const gg = c.createRadialGradient(x, y, 0, x, y, 40 + r() * 60); gg.addColorStop(0, 'rgba(30,24,20,.25)'); gg.addColorStop(1, 'rgba(30,24,20,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); } });
  TX.crust = tex(512, 512, (c, w, h) => { const r = rng(23); c.fillStyle = '#bdb4ae'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(${r() < 0.6 ? '20,16,14' : '255,240,230'},${r() * 0.22})`; c.beginPath(); c.arc(r() * w, r() * h, 0.6 + r() * 3, 0, 7); c.fill(); }
    // ropy pahoehoe folds
    for (let i = 0; i < 40; i++) { const x = r() * w, y = r() * h, rr = 10 + r() * 30; wrapDraw(c, w, h, () => { c.strokeStyle = 'rgba(30,24,22,.35)'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, rr, 0.3, 2.6); c.stroke(); }); } });
  // magma cracks: a Voronoi-like web of bright seams (tileable), hot core yellow, edges orange
  TX.cracks = tex(512, 512, (c, w, h) => { const r = rng(29); c.fillStyle = '#000'; c.fillRect(0, 0, w, h); const pts = Array.from({ length: 26 }, () => [r() * w, r() * h]);
    const near = (x, y) => { let b1 = 1e9, b2 = 1e9; for (const [px, py] of pts) for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { const d = Math.hypot(x - px - dx, y - py - dy); if (d < b1) { b2 = b1; b1 = d; } else if (d < b2) b2 = d; } return b2 - b1; };
    const id = c.getImageData(0, 0, w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const e = near(x, y), wob = 2.5 + 1.8 * Math.sin(x * 0.07) * Math.sin(y * 0.05);
      const k = clamp(1 - e / wob, 0, 1), core = clamp(1 - e / (wob * 0.35), 0, 1), i = (y * w + x) * 4; id.data[i] = 255 * k; id.data[i + 1] = 255 * (0.25 * k + 0.6 * core); id.data[i + 2] = 255 * 0.35 * core; id.data[i + 3] = 255; }
    c.putImageData(id, 0, 0); });
  TX.denim = tex(256, 256, (c, w, h) => { const r = rng(41); c.fillStyle = '#e6e8ee'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 2) { c.fillStyle = `rgba(20,30,60,${0.05 + r() * 0.1})`; c.fillRect(0, y, w, 1); } for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(255,255,255,${r() * 0.2})`; c.fillRect(r() * w, r() * h, 3, 1); } });
  TX.knit = tex(256, 256, (c, w, h) => { const r = rng(43); c.fillStyle = '#eeeae4'; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 8) for (let y = 0; y < h; y += 8) { c.strokeStyle = `rgba(40,30,30,${0.12 + r() * 0.08})`; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 4, y + 7); c.lineTo(x + 8, y); c.stroke(); } });
  TX.plaid = tex(256, 256, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); for (let k = 0; k < 256; k += 64) { c.fillStyle = 'rgba(20,10,10,.38)'; c.fillRect(k, 0, 22, h); c.fillRect(0, k, w, 22); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(k + 40, 0, 4, h); c.fillRect(0, k + 40, w, 4); } });
  TX.rubber = tex(256, 256, (c, w, h) => { const r = rng(47); c.fillStyle = '#f4f2ee'; c.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(80,60,0,${r() * 0.08})`; c.beginPath(); c.arc(r() * w, r() * h, 1 + r() * 4, 0, 7); c.fill(); } for (let i = 0; i < 40; i++) { c.strokeStyle = `rgba(90,70,0,${0.1 + r() * 0.15})`; c.lineWidth = 1; c.beginPath(); const x = r() * w; c.moveTo(x, 0); c.lineTo(x + (r() - 0.5) * 20, h); c.stroke(); } });

  // ------------------------------------------------------------------ geometry helpers
  const G = (vf) => geo(...vf);
  function lumpGeo(a, b, c, seed, amp = 0.18, seg = 18, rings = 12) {   // a rock: ellipsoid with low-frequency noise
    const r = rng(seed), k = Array.from({ length: 6 }, () => [r() * 6, r() * 6, r() * 6, 1.5 + r() * 2.5]);
    return G(ellipGeo(a, b, c, seg, rings, (x, y, z) => { let n = 0; for (const [p, q, s2, f] of k) n += Math.sin(x / a * f + p) * Math.sin(y / b * f + q) * Math.sin(z / c * f + s2); const s = 1 + amp * n / 3; return [x * s, y * s, z * s]; }));
  }
  function rockGeo(a, b, c, seed) {   // a faceted rock plate (few segments, flat shading): reads as broken stone, not a blob
    let g = lumpGeo(a, b, c, seed, 0.14, 7, 5); if (g.index) g = g.toNonIndexed(); g.computeVertexNormals(); return g; }
  const ZQ = new THREE.Quaternion();
  function frameQ(xa, ya, za) { return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(xa, ya, za)); }

  // ------------------------------------------------------------------ the hand: palm + four 2-joint fingers + thumb, bare or leather glove
  // Pose keys per hand (in a P() pose): LHc / RHc = curls [thumb, index, middle, ring, pinky] 0 open .. 1 fist; LHr / RHr = palm roll about the forearm (rad);
  // LHf / RHf = wrist flex (+ toward the palm). Defaults: relaxed.
  const FING = [[0.042, 0.032, 0.0098, 0.026], [0.046, 0.034, 0.0102, 0.009], [0.043, 0.032, 0.0098, -0.009], [0.034, 0.026, 0.0088, -0.025]];   // len1, len2, radius, across
  const CURL = { relax: [0.35, 0.3, 0.38, 0.45, 0.52], open: [0, 0, 0, 0, 0], fist: [1, 1, 1, 1, 1], grip: [0.8, 0.78, 0.82, 0.85, 0.88], one: [0.95, 0, 1, 1, 1], two: [0.95, 0, 0, 1, 1], three: [0.95, 0, 0, 0, 1],
    point: [0.85, 0, 1, 1, 1], cup: [0.25, 0.3, 0.3, 0.32, 0.35], hold: [0.55, 0.5, 0.55, 0.6, 0.65], pinch: [0.6, 0.55, 1, 1, 1], wave: [0.1, 0.05, 0.05, 0.08, 0.12] };
  function makeHand(list, skin, glove, ol, o = {}) {
    const mat = glove || skin, H = { mat };
    H.palm = M(G(ellipGeo(0.047, 0.043, 0.019, 20, 12)), mat, ol); list.push(H.palm);
    H.f = FING.map(([l1, l2, rr]) => [M(G(capsuleGeo(l1, rr, rr * 0.95, 10, 4)), mat, ol * 0.7), M(G(capsuleGeo(l2, rr * 0.95, rr * 0.85, 10, 4)), mat, ol * 0.7)]);
    H.th = [M(G(capsuleGeo(0.03, 0.0115, 0.011, 10, 4)), mat, ol * 0.7), M(G(capsuleGeo(0.028, 0.011, 0.0095, 10, 4)), mat, ol * 0.7)];
    for (const f of H.f) list.push(...f); list.push(...H.th);
    if (glove) {   // cuff (o.cuff colour) with a button
      H.cuff = M(G(capsuleGeo(0.045, 0.047, 0.05, 18, 3)), o.cuff || glove, ol); list.push(H.cuff);
      H.snap = M(G(ellipGeo(0.008, 0.008, 0.004, 10, 6)), toon('#e8e0d0', '#8a7a60', { rim: '#ffffff', rimAmt: 1 }), 0.002); list.push(H.snap);
    }
    if (o.nails) H.nails = [...FING.map(() => 0), 0].map(() => { const m = M(G(ellipGeo(0.007, 0.006, 0.0022, 10, 6)), o.nails, 0.0012); list.push(m); return m; });
    return H;
  }
  // place a hand: wrist W, forearm direction d, inward vector (toward body midline), sd side sign, pose p, side key s ('L'/'R'), scale k
  function poseHand(H, Wr, d0, inward, sd, p, s, k, hdir = null) {
    const roll = p[s + 'Hr'] ?? 0, flex = p[s + 'Hf'] ?? 0, cu = p[s + 'Hc'] || CURL.relax;
    let n = inward.clone().addScaledVector(d0, -inward.dot(d0)); n = n.length() > 1e-5 ? n.normalize() : V3(0, 0, 1);
    if (hdir) { const h = hdir.clone().addScaledVector(d0, -hdir.dot(d0)).normalize(); n = h.clone().cross(d0).multiplyScalar(-sd).normalize(); }
    else n.applyAxisAngle(d0, roll * -sd);
    const d = d0.clone().applyAxisAngle(d0.clone().cross(n).normalize(), flex * 0.7).normalize(); n.addScaledVector(d, -n.dot(d)).normalize();
    const dev = p[s + 'Hu'] || 0; if (dev) d.applyAxisAngle(n, dev * sd).normalize();   // + = toward the little finger (the hammering flick)
    if(s==="R" && p.reveal){const up=V3(.04,.03,1).normalize(),inside=V3(-.78,.63,.016).normalize();d.lerp(up,p.reveal).normalize();n.lerp(inside,p.reveal);n.addScaledVector(d,-d.dot(n)).normalize()} const wT = d.clone().cross(n).multiplyScalar(-sd);   // toward the thumb / index side
    const q = frameQ(d, wT.clone().multiplyScalar(sd), n);
    H.palm.position.copy(Wr).addScaledVector(d, 0.045 * k).addScaledVector(n, -0.004 * k); H.palm.quaternion.copy(q);
    FING.forEach(([l1, l2, rr, ac], i) => {
      const c = cu[i + 1], a1 = c * 1.45, a2 = c * 1.75 + 0.08, spr = (1 - c) * (i - 1.5) * -0.22*sd;
      const base = Wr.clone().addScaledVector(d, 0.082 * k).addScaledVector(wT, ac * k).addScaledVector(n, 0.002 * k);
      const dd = d.clone().applyAxisAngle(n, spr);
      const d1 = dd.clone().multiplyScalar(Math.cos(a1)).addScaledVector(n, Math.sin(a1)).normalize();
      const mid = base.clone().addScaledVector(d1, l1 * k);
      const d2 = dd.clone().multiplyScalar(Math.cos(a1 + a2)).addScaledVector(n, Math.sin(a1 + a2)).normalize();
      H.f[i][0].position.copy(base); H.f[i][0].quaternion.setFromUnitVectors(ZUP, d1);
      H.f[i][1].position.copy(mid); H.f[i][1].quaternion.setFromUnitVectors(ZUP, d2);
    });
    const tc = cu[0], tb = Wr.clone().addScaledVector(d, 0.03 * k).addScaledVector(wT, 0.034 * k).addScaledVector(n, 0.012 * k);
    const t1 = d.clone().multiplyScalar(lerp(0.55, 0.2, tc)).addScaledVector(wT, lerp(0.75, -0.6, tc)).addScaledVector(n, lerp(0.25, 0.95, tc)).normalize();
    const tm = tb.clone().addScaledVector(t1, 0.03 * k);
    const t2 = t1.clone().addScaledVector(d, 0.5).addScaledVector(wT, -tc * 0.9).addScaledVector(n, tc * 0.2).normalize();
    H.th[0].position.copy(tb); H.th[0].quaternion.setFromUnitVectors(ZUP, t1); H.th[1].position.copy(tm); H.th[1].quaternion.setFromUnitVectors(ZUP, t2);
    if (H.nails) [...H.f.map((f, i) => [f[1], FING[i][1], FING[i][2]]), [H.th[1], 0.028, 0.011]].forEach(([seg, l2, rr], i) => { const dd = ZUP.clone().applyQuaternion(seg.quaternion), bn = n.clone().negate().addScaledVector(dd, n.dot(dd)).normalize();
      H.nails[i].position.copy(seg.position).addScaledVector(dd, l2 * 0.78 * k).addScaledVector(bn, rr * 0.82 * k); H.nails[i].quaternion.copy(frameQ(dd, bn.clone().cross(dd), bn)); });
    if (H.cuff) { H.cuff.position.copy(Wr).addScaledVector(d0, -0.035 * k); H.cuff.quaternion.setFromUnitVectors(ZUP, d0);
      H.snap.position.copy(Wr).addScaledVector(d0, -0.01 * k).addScaledVector(n, -0.05 * k); H.snap.quaternion.setFromUnitVectors(ZUP, n.clone().negate()); }
    H.frame = { d, n, wT, Wr };
    return H;
  }
  const handVisible = (H, v) => { for (const m of [H.palm, ...H.f.flat(), ...H.th, H.cuff, H.snap, ...(H.nails || [])]) if (m) m.visible = v; };

  // ------------------------------------------------------------------ faces
  const FM = FACE_MATS.concat([flatM('#6a3a1e'), flatM('#2a1408'), flatM('#ffb35a', 1.4), flatM('#b8d8ff'), flatM('#e8e2d8'), flatM('#ff9a3a', 1.6)]);   // 10 iris brown, 11 iris dark, 12 lava glow, 13 tear, 14 stone white, 15 hot slit
  const XEMO = {
    sadE: { lid: 0.38, tilt: -0.55, lidB: 0.05, open: 0.95, pup: 1, by: 0.104, bin: 0.022, bout: -0.012, arch: 0.004, mouth: 'sad' },
    rage: { lid: 0.42, tilt: 0.85, lidB: 0.08, open: 1, pup: 0.75, by: 0.09, bin: -0.036, bout: 0.016, arch: -0.004, mouth: 'zigzag' },
  };
  // shot-table words -> face params. eyes: normal happy closed rage blink metal_eyes; brows: level frown raised sad; mouth: dash smile o shout grim zigzag tears none smirk
  function faceWords(words) {
    const [e = 'normal', b = 'level', m = 'dash', x = ''] = (words || 'normal, level, dash').split(',').map(x => x.trim());   // 4th word (optional): 'blush', 'sweat', 'blush sweat'
    const G2 = Object.assign({}, EMO.calm);
    if (e === 'happy') G2.happy = 1; else if (e === 'closed') G2.lid = 1; else if (e === 'rage') Object.assign(G2, { lid: 0.42, tilt: 0.85, lidB: 0.08, pup: 0.75 });
    else if (e === 'wide') Object.assign(G2, { open: 1.18, pup: 0.6, lid: 0 });
    else if (e === 'sleepy') Object.assign(G2, { lid: 0.45, pup: 0.9 });   // calm, half-lidded (ch-D: the lava giant's calm eyes)
    if (b === 'frown') Object.assign(G2, { by: 0.092, bin: -0.032, bout: 0.014, arch: -0.004, tilt: e === 'normal' ? 0.35 : G2.tilt });
    else if (b === 'raised') Object.assign(G2, { by: 0.128, bin: 0.01, bout: 0.004, arch: 0.016, lid: e === 'normal' ? 0.05 : G2.lid });
    else if (b === 'sad') Object.assign(G2, { by: 0.104, bin: 0.024, bout: -0.012, arch: 0.004, tilt: e === 'normal' ? -0.55 : G2.tilt, lid: e === 'normal' ? 0.36 : G2.lid });
    G2.mouth = { dash: 'flat', none: 'flat', smile: 'smile', o: 'o', shout: 'shout', grim: 'grim', zigzag: 'zigzag', tears: 'sad', smirk: 'smirk', frown: 'sad', sad: 'sad', teeth: 'zigzag', snarl: 'zigzag', line: 'line' }[m] || 'flat';   // neutral = 'flat' (the core 'line' curves up and reads smug)
    G2.tears = m === 'tears' ? 1 : 0; G2.blush = x.includes('blush') ? 1 : 0; G2.sweat = x.includes('sweat') ? 1 : 0;
    return G2;
  }
  // a face track: [[t, words or G2, blendSec], ...], blinks [t...], darts [[t, lx, ly]]
  function faceAt(track, t) {
    const [keys, blinks = [], darts = []] = track; let i = 0; while (i + 1 < keys.length && keys[i + 1][0] <= t) i++;
    const toG = k => typeof k === 'string' ? faceWords(k) : Object.assign({}, EMO.calm, k);
    let G2 = toG(keys[i][1]);
    if (i > 0) { const t0 = keys[i][0], d = keys[i][2] ?? 0.2, u = ss((t - t0) / d);
      if (u < 1) { const A = toG(keys[i - 1][1]); for (const k in G2) if (typeof G2[k] === 'number' && typeof A[k] === 'number' && !['happy', 'spiral', 'tears'].includes(k)) G2[k] = lerp(A[k], G2[k], u);
        if (u < 0.5) for (const k of ['mouth', 'happy']) G2[k] = A[k]; } }
    for (const [td, lx, ly] of darts) if (t >= td) { const u = clamp((t - td) / 0.07, 0, 1); G2.lx = lerp(G2.lx, lx, u); G2.ly = lerp(G2.ly, ly, u); }
    for (const tb of blinks) { const k = (t - tb) * 30; if (k >= 0 && k <= 5) { const b = k < 2 ? k / 2 : 1 - (k - 2) / 3; G2.lid = lerp(G2.lid, 1, clamp(b, 0, 1)); } }
    return G2;
  }
  function mouthX(F, G2, t, side = 1) {
    const m = G2.mouth, my = -0.098, W2 = 0.075;
    if (m === 'zigzag') { const n = 7, pts = Array.from({ length: n }, (_, i) => [-W2 * 0.62 + i * W2 * 1.24 / (n - 1), my + (i % 2 ? -0.012 : 0.008)]); F.stroke(pts, 0.011, 0.011, 0, 0.004); }
    else if (m === 'smile') F.stroke(quad([-W2 * 0.58, my + 0.012], [0, my - 0.022], [W2 * 0.58, my + 0.012]), 0.011, 0.011, 0, 0.004);
    else if (m === 'sad') F.stroke(quad([-W2 * 0.5, my - 0.016], [0, my + 0.004], [W2 * 0.5, my - 0.016]), 0.01, 0.01, 0, 0.004);
    else if (m === 'eh') { const sh = quad([-W2 * 0.5, my + 0.004], [0, my - 0.03], [W2 * 0.5, my + 0.004], 10).concat([[W2 * 0.3, my + 0.008], [-W2 * 0.3, my + 0.008]]); F.fan(sh, 2, 0.004); F.stroke(quad([-W2 * 0.52, my + 0.004], [0, my + 0.012], [W2 * 0.52, my + 0.004]), 0.008, 0.008, 0, 0.0045); }
    else if (m === 'oo') { F.fan(ell(0, my - 0.008, W2 * 0.2, 0.02, 14), 0, 0.0035); F.fan(ell(0, my - 0.008, W2 * 0.13, 0.013, 12), 2, 0.0045); }
    else if (m === 'grim') { F.stroke([[-W2 * 0.55, my - 0.008], [-W2 * 0.4, my], [W2 * 0.4, my], [W2 * 0.55, my - 0.008]], 0.012, 0.012, 0, 0.004); }
    else if (m === 'shout') { const sh = ell(0, my - 0.02, W2 * 0.5, 0.05, 22); F.fan(sh.map(([u, v]) => [u * 1.12, my - 0.02 + (v - my + 0.02) * 1.12]), 0, 0.0025); F.fan(sh, 2, 0.004); F.fan(ell(0, my - 0.052, W2 * 0.3, 0.014, 14), 3, 0.0048); }
    else mouth(F, G2, t, side);
  }
  function tears(F, t, k = 1) { for (const s of [-1, 1]) { const u0 = s * 0.08, v0 = -0.03, ph = (t * 0.6 + (s > 0 ? 0.3 : 0)) % 1;
    F.stroke([[u0, v0 + 0.01], [u0 + s * 0.004, v0 - 0.03], [u0 + s * 0.006, v0 - 0.06 * k]], 0.008, 0.012, 13, 0.004);
    F.fan(ell(u0 + s * 0.007, v0 - 0.06 * k - ph * 0.05, 0.007, 0.01, 10), 13, 0.005); } }
  function lashes(F, G2, s) { if (G2.happy || G2.lid > 0.93) return; const cx = s * 0.074, cy = 0.018 + 0.052 * (1 - 2 * G2.lid) * G2.open; for (const k of [0, 1]) F.stroke([[cx + s * (0.022 + k * 0.007), cy - 0.004 - k * 0.006], [cx + s * (0.038 + k * 0.006), cy + 0.008 - k * 0.006]], 0.006, 0.003, 0, 0.0052); }
  // human eyes for Vey and the giant: white, brown iris with a wet double highlight, a lower lid line
  function eyeHuman(F, s, G2, t, wet = 1) {
    const cx = s * 0.074, cy = 0.02, rx = 0.032, ry = 0.04 * G2.open, lid = G2.lid;
    if (lid > 0.93) { F.stroke(quad([cx - rx, cy], [cx, cy - ry * 0.3], [cx + rx, cy]), 0.011, 0.011, 14, 0.004); return; }
    const top = u => cy + ry * (1 - 2 * lid) - (G2.tilt || 0) * ry * 0.6 * (1 - (u - cx) * s / rx) * 0.5, bot = () => cy - ry * 0.85 + 2 * ry * (G2.lidB || 0);
    F.fan(ell(cx, cy, rx, ry * 0.85, 26).map(([u, v]) => [u, clamp(v, bot(), top(u))]), 14, 0.003);
    const ix = cx + (G2.lx || 0) * rx * 0.4, iy = cy + (G2.ly || 0) * ry * 0.3 - 0.004, ir = 0.019;
    const ins = ([u, v]) => [u, clamp(v, bot() + 0.002, top(u) - 0.002)];
    F.fan(ell(ix, iy, ir, ir * 1.05, 18).map(ins), 10, 0.0042); F.fan(ell(ix, iy - 0.003, ir * 0.62, ir * 0.62, 14).map(ins), 11, 0.0046); F.fan(ell(ix, iy, ir * 0.36, ir * 0.38, 12).map(ins), 1, 0.005);
    const hy = iy + ir * 0.4; if (hy < top(ix) - 0.003) { F.fan(ell(ix - ir * 0.32, hy, ir * 0.22, ir * 0.22, 10), 0, 0.0058); F.fan(ell(ix + ir * 0.35, iy - ir * 0.35, ir * 0.1, ir * 0.1, 8), 0, 0.0058); }
    if (wet) F.stroke(quad([cx - rx * 0.8, bot() + 0.002], [cx, bot() - 0.004], [cx + rx * 0.8, bot() + 0.002]), 0.004, 0.004, 0, 0.0052);
    F.stroke(quad([cx - rx * 1.1, top(cx - rx)], [cx, top(cx) + 0.006], [cx + rx * 1.1, top(cx + rx)]), 0.009, 0.012, 1, 0.0055);
  }

  // ------------------------------------------------------------------ dynamic skirts (coat, raincoat, apron, cassock, dress)
  // o: { from: leg position of the hem 0 hip .. 1 knee .. 2 ankle, top: waist height over the hip joint, rx, ry (waist radii), flare, arc: [a0, a1] (0 = front),
  //      open: front gap (rad), lift: hem lift at the back }
  function legPoint(J, s, u) { const a = J['hj' + s], k = J['kn' + s], b = J['an' + s]; return u <= 1 ? a.clone().lerp(k, u) : k.clone().lerp(b, u - 1); }
  function skirtVF(J, sc, o, rings = 7, seg = 28) {
    const Mp = J.Mp, fw = ap(Mp, 1, 0, 0), sd = ap(Mp, 0, 1, 0), up = ap(Mp, 0, 0, 1);
    const top = J.hip.clone().addScaledVector(up, (o.top ?? 0.05) * sc), PL = legPoint(J, 'L', o.from), PR = legPoint(J, 'R', o.from);
    const bc = PL.clone().add(PR).multiplyScalar(0.5); let bs = PL.clone().sub(PR); const dL = bs.length(); bs = dL > 1e-4 ? bs.normalize() : sd;
    let bf = fw.clone().addScaledVector(bs, -fw.dot(bs)).normalize();
    const a0 = o.arc ? o.arc[0] : (o.open ? o.open / 2 : 0), a1 = o.arc ? o.arc[1] : (o.open ? 2 * Math.PI - o.open / 2 : 2 * Math.PI), full = !o.arc && !o.open;
    const n = full ? seg : seg + 1, vs = [], fs = [];
    for (let i = 0; i < rings; i++) {
      const v = i / (rings - 1), e = v * v * (3 - 2 * v);
      const c = top.clone().lerp(bc, v); const f = fw.clone().lerp(bf, e).normalize(), sv = sd.clone().lerp(bs, e).normalize();
      const rs = lerp(o.ry * sc, dL / 2 + (o.legR ?? 0.07) * sc + (o.flare ?? 0.06) * sc, Math.pow(v, 0.8)), rf = lerp(o.rx * sc, (o.rxB ?? o.rx) * sc + (o.flare ?? 0.06) * sc * 0.7, Math.pow(v, 0.8));
      for (let j = 0; j < n; j++) { const a = a0 + (a1 - a0) * j / (full ? seg : seg); const p = c.clone().addScaledVector(f, Math.cos(a) * rf).addScaledVector(sv, Math.sin(a) * rs);
        if (o.lift && v > 0.5) p.addScaledVector(up, (1 - Math.cos(a)) * 0.5 * o.lift * sc * (v - 0.5) * 2);
        if (o.wave) p.addScaledVector(up, Math.sin(a * 5 + (o.ph || 0)) * o.wave * sc * v);
        vs.push(p); } }
    for (let i = 0; i < rings - 1; i++) for (let j = 0; j < (full ? seg : seg); j++) { const a = i * n + j, b = i * n + (full ? (j + 1) % seg : j + 1); fs.push([a, a + n, b + n, b]); }
    return [vs, fs, n];
  }

  // ------------------------------------------------------------------ the rig (core rig() with size, build and per-character keys)
  // ch: { name, s (scale, number or t => number), D (dims at scale 1), keys ([[t, pose, ease]...] or t => pose), home: [V3, yaw] }
  const DEF_D = { torso: 0.5, neck: 0.07, shW: 0.15, hipW: 0.085, ua: 0.29, fa: 0.28, th: 0.4, sh: 0.4, ank: 0.075, headR: R_HEAD, wk: 1, rA: 0.05, rL: 0.06, bob: 0.012, bobF: 1.1 };
  const sOf = (ch, t) => typeof ch.s === 'function' ? ch.s(t) : ch.s;
  function rigC(ch, t) {
    const key = t.toFixed(5); if (ch._c.has(key)) return ch._c.get(key);
    let p = typeof ch.keys === 'function' ? ch.keys(t) : keyed(ch.keys, t); if (ch.life) p = ch.life(p, t); const D = ch.D, s = sOf(ch, t);
    const [home, yaw0] = typeof ch.home === 'function' ? ch.home(t) : ch.home, yaw = yaw0 + p.yaw, Y = Rz(yaw), idle = p.idle;
    // calm idle (user rule, MOTION_RULES §2c): no bounce; a slow weight shift from foot to foot and a tiny settle, breathing below
    const shift = Math.sin(t * 2 * Math.PI * 0.17 + ch.ph), bob = -0.004 * s * Math.abs(shift) * idle;
    const hip = home.clone().add(ap(Y, p.hx * s, (p.hy + 0.014 * shift * idle) * s, 0)).add(V3(0, 0, p.hz * s + bob));
    const Mp = mul(Y, Rz(p.hipYaw||0), Ry(p.pitch + p.lean * 0.25), Rx(p.roll * 0.5));
    const Mc = mul(Y, Ry(p.pitch), Rz(p.twist), Ry(p.lean), Rx(p.roll));
    const breath = 0.006 * s * Math.sin(t * 2 * Math.PI * 0.6 + ch.ph);
    const neck = hip.clone().add(ap(Mc, 0, 0, (D.torso * s + breath)));
    const J = { hip, neck, Mp, Mc, Y, p, s, home, yaw0 };
    const hp = p.hp + (0.02 * Math.sin(t * 1.7 + ch.ph) + 0.01 * Math.sin(t * 3.1 + 1 + ch.ph)) * idle;
    const Mh = mul(Mc, Rz(p.hyw - p.twist * 0.6), Ry(hp - p.lean * 0.45), Rx(p.hr));
    J.Mh = Mh; J.hc = neck.clone().add(ap(Mc, 0.015 * s, 0, D.neck * s)).add(ap(Mh, 0, 0, D.headR * 0.93 * s));
    for (const [sn, sd] of [['L', 1], ['R', -1]]) {
      const sh = neck.clone().add(ap(Mc, (p.slump || 0) * 0.05 * s, sd * D.shW * s * (1 - (p.slump || 0) * 0.15), (-0.06 + (p.shrug || 0) * 0.06) * s));   // shrug: shoulders up (+) / dropped (-); slump: rolled forward
      const hl = p[sn + 'H'], ground = V3(hip.x, hip.y, home.z);
      let hand = ground.clone().add(ap(Y, hl[0] * s, hl[1] * s, (hl[2] + (p.hz - 0.8)) * s + bob));
      if (ch.ht && ch.ht[sn]) { const [tw, w] = ch.ht[sn](t, J); if (w > 0) hand.lerp(tw, w); }
      if (ch.hoff && ch.hoff[sn]) hand.add(ch.hoff[sn](t));
      if (ch.hoffV && ch._hoffT === t && ch.hoffV[sn]) hand.add(ch.hoffV[sn]);   // a fit offset only lives in the frame it was fitted in (it leaked into later frames of a sequential render: ch-D c08)
      // soft reach: a target out of reach is pulled in to 97 % of the arm, so the elbow keeps a bend instead of locking (QA still reports the raw target)
      const raw = hand.clone(), arm = (D.ua + D.fa) * s, vv = hand.clone().sub(sh), held = ch.ht && ch.ht[sn] && ch.ht[sn](t, J)[1] > 0.5, lim = held ? 0.999 : 0.97; if (vv.length() > arm * lim) hand = sh.clone().addScaledVector(vv.normalize(), arm * lim);
      const [el, wr] = ik(sh, hand, D.ua * s, D.fa * s, ap(Mc, ...p['pole' + sn]));
      J['sh' + sn] = sh; J['el' + sn] = el; J['wr' + sn] = wr; J['tg' + sn] = raw;
      const hj = hip.clone().add(ap(Mp, 0, sd * D.hipW * s, -0.05 * s));
      const fw = home.clone().add(ap(Rz(yaw0), p[sn + 'F'][0] * s, p[sn + 'F'][1] * s, D.ank * s + (p[sn + 'Fz'] || 0) * s));
      const st = p['_step' + sn];
      if (st && (st[0][0] !== st[1][0] || st[0][1] !== st[1][1])) fw.z += Math.sin(Math.PI * st[2]) * (p.stepH ?? 0.09) * s;
      const fa = hip.clone().add(ap(Mp, p[sn + 'Fa'][0] * s, p[sn + 'Fa'][1] * s, p[sn + 'Fa'][2] * s));
      let foot = fw.clone().lerp(fa, p.air);
      if (ch.fo && ch.fo[sn]) { const [tw, w] = ch.fo[sn](t, J); if (w > 0) foot = foot.lerp(tw, w); }
      const [kn, an] = ik(hj, foot, D.th * s, D.sh * s, ap(Mp, 1, sd * 0.15, 0.1));
      J['hj' + sn] = hj; J['kn' + sn] = kn; J['an' + sn] = an; J['ft' + sn] = foot;
    }
    J.fdir = ap(Rz(yaw0 + (p.fyaw || 0)), 1, 0, 0).lerp(ap(Mp, 0, 0, -1), p.air);
    ch._c.set(key, J); return J;
  }

  // ------------------------------------------------------------------ person builder
  const MATS = {};
  const mt = (name, f) => MATS[name] || (MATS[name] = f());
  function person(kind, o = {}) {
    const spec = Object.assign({}, CAST[kind], o.spec || {});
    const D = Object.assign({}, DEF_D, spec.D || {});
    const ch = { name: kind + (o.id || ''), kind, spec, D, s: o.s ?? spec.s ?? 1, keys: o.keys || [[0, P0()]], home: o.home || [V3(0, 0, 0), 0], face: o.face || [[[0, spec.face0 || 'normal, level, dash']], [1.3, 4.1, 7.2], []],
      ph: o.ph ?? (kind.length * 1.37) % 6, _c: new Map(), parts: [], all: [], hands: {}, extra: [], skirts: [], dyn: [] };
    const ol = spec.ol ?? 0.011, L = ch.all;
    const add = (m) => { L.push(m); return m; };
    const E3 = (a, b, c, mat, olw = ol, sq = null, off = [0, 0, 0], seg = 28, rings = 16) => add(M(G(ellipGeo(a, b, c, seg, rings, sq, off)), mat, olw));
    const C = (len, r0, r1, mat, olw = ol) => add(M(G(capsuleGeo(len, r0, r1)), mat, olw));
    const SK = spec.skin(), wk = D.wk;
    const TOP = spec.top(), SLV = spec.sleeve ? spec.sleeve() : TOP, PANT = spec.pant(), SHOE = spec.shoe();
    const o2 = ch.o = {};
    o2.head = E3(D.headR, D.headR, D.headR, spec.headMat ? spec.headMat() : SK, ol * 1.15, spec.headSq || null, [0, 0, 0], 40, 24);
    o2.neck = C(D.neck + 0.06, 0.03 * wk, 0.03 * wk, SK, ol * 0.7);
    o2.chest = E3(0.125 * wk, 0.172 * wk, D.torso * 0.54, TOP, ol, (x, y, z) => [x, y * (0.84 + 0.16 * (z + D.torso * 0.54) / (D.torso * 1.08)), z], [0, 0, D.torso * 0.5]);
    o2.pelvis = E3(0.115 * wk, 0.15 * wk, 0.11, spec.pelvisMat ? spec.pelvisMat() : PANT, ol);
    for (const s of ['L', 'R']) {
      o2['ua' + s] = C(D.ua, D.rA * 1.06 * wk, D.rA * wk, SLV); o2['fa' + s] = C(D.fa - 0.05, D.rA * 0.96 * wk, D.rA * 0.86 * wk, spec.forearm ? spec.forearm() : SLV);
      if (spec.cuff) o2['cf' + s] = C(0.035, D.rA * 1.12 * wk, D.rA * 1.12 * wk, spec.cuff(), ol * 0.6);
      o2['tg' + s] = C(D.th, D.rL * 1.08 * wk, D.rL * wk, PANT); o2['sh' + s] = C(D.sh, D.rL * wk, D.rL * 0.84 * wk, spec.shin ? spec.shin() : PANT);
      o2['ft' + s] = E3(0.125, 0.056 * Math.sqrt(wk), 0.048, SHOE, ol * 0.9, (x, y, z) => [x, y, z < 0 ? z : z * (0.8 - 0.4 * x / 0.125)], [0.05, 0, -0.035]);
      o2['so' + s] = E3(0.13, 0.06 * Math.sqrt(wk), 0.014, spec.sole ? spec.sole() : SHOE, ol * 0.5, null, [0.05, 0, -0.076]);
      ch.hands[s] = makeHand(L, spec.handMat ? spec.handMat() : SK, null, ol * 0.55, { nails: spec.nails ? spec.nails() : null });
      if (spec.gloves) { ch.gloveH = ch.gloveH || {}; ch.gloveH[s] = makeHand(L, null, spec.gloves(), ol * 0.55, { cuff: spec.gloveCuff ? spec.gloveCuff() : null }); }
    }
    // hair, headwear, garments and extras come from the spec: a list of { at: 'head'|'chest'|'pelvis'|'neck', mesh, off, rot }
    if (spec.build) spec.build(ch, { E3, C, add, ol, SK, TOP, PANT, D, wk });
    // hand-held props: ch.held = { L: mesh-group, R: ... } placed in the hand frame
    ch.held = {}; ch.gl = { L: { on: spec.gloves ? 1 : 0 }, R: { on: spec.gloves ? 1 : 0 } };
    if (o.bare) for (const sn of o.bare) ch.gl[sn].on = 0;
    return ch;
  }
  const attach = (ch, at, mesh, off = [0, 0, 0], rot = null, scaleWith = true) => { ch.extra.push({ at, mesh, off, rot, scaleWith }); if (!ch.all.includes(mesh)) ch.all.push(mesh); return mesh; };
  function frameOf(J, at) { return at === 'head' ? [J.hc, J.Mh] : at === 'chest' ? [J.hip, J.Mc] : at === 'pelvis' ? [J.hip, J.Mp] : at === 'neck' ? [J.neck, J.Mc] : [J.hip, J.Y]; }

  function pose(ch, t) {
    const J = rigC(ch, t), o = ch.o, D = ch.D, s = J.s, wk = D.wk;
    for (const m of ch.all) m.scale.setScalar(s);
    const hk = s * (ch.spec.handK || 1); for (const sn of ['L', 'R']) for (const H of [ch.hands[sn], ch.gloveH && ch.gloveH[sn]]) if (H) for (const m of [H.palm, ...H.f.flat(), ...H.th, H.cuff, H.snap, ...(H.nails || [])]) if (m) m.scale.setScalar(H === ch.hands[sn] ? hk : hk * 1.03);
    place(o.pelvis, J.hip, J.Mp); place(o.chest, J.hip.clone().add(ap(J.Mc, 0, 0, 0.02 * s)), J.Mc);
    const hb = J.hc.clone().sub(ap(J.Mh, 0, 0, D.headR * 0.93 * s)); segPlace(o.neck, J.neck.clone().sub(ap(J.Mc, 0, 0, 0.04 * s)), hb);
    place(o.head, J.hc, J.Mh);
    if (!o.face) { o.face = new THREE.Mesh(new THREE.BufferGeometry(), FM); scene.add(o.face); }
    if (ch.spec.noFace) o.face.visible = false;
    else { place(o.face, J.hc, J.Mh); o.face.scale.setScalar(s * D.headR / R_HEAD); const F = new Face(); const G2 = faceAt(ch.face, t); (ch.spec.drawFace || drawFaceStd)(F, G2, t, ch); setGeo(o.face, F.vs, F.fs, F.mi); }
    for (const [sn, sd] of [['L', 1], ['R', -1]]) {
      segPlace(o['ua' + sn], J['sh' + sn], J['el' + sn]); segPlace(o['fa' + sn], J['el' + sn], J['wr' + sn]);
      const d = J['wr' + sn].clone().sub(J['el' + sn]).normalize();
      if (o['cf' + sn]) segPlace(o['cf' + sn], J['wr' + sn].clone().addScaledVector(d, -(ch.spec.cuffAt ?? 0.06) * s), J['wr' + sn].clone().addScaledVector(d, -((ch.spec.cuffAt ?? 0.06) - 0.035) * s));
      const inward = ap(J.Mc, 0, -sd, 0);
      // a tool held in grip mode: its handle direction = forearm rotated up about the body's side axis by p[side+'Ha'] (rad), in the swing plane
      let hdir = ch.gripDir && ch.gripDir[sn] ? ch.gripDir[sn](t, J) : null; if (!hdir && ch.grip && ch.grip[sn]) { const axis = ap(J.Mc, 0, 1, 0); hdir = ap(J.Mc, 1, 0, 0).applyAxisAngle(axis, -(J.p[sn + 'Ha'] ?? 0)); }
      poseHand(ch.hands[sn], J['wr' + sn], d, inward, sd, J.p, sn, s * (ch.spec.handK || 1), hdir);
      if (ch.gloveH) { // gloves: ch.gl[side] = { on: 0/1, slide: 0..1 (pulled toward the fingertips), by: other hand's side when it is carried }
        const gs = ch.gl[sn], GH = ch.gloveH[sn], on = typeof gs.on === 'function' ? gs.on(t) : gs.on, sl = typeof gs.slide === 'function' ? gs.slide(t) : (gs.slide || 0), by = typeof gs.by === 'function' ? gs.by(t) : gs.by;
        handVisible(GH, on > 0.5); handVisible(ch.hands[sn], !(on > 0.5 && sl < 0.35));
        if (on > 0.5) { if (by) { const fr = ch.hands[by].frame || ch.hands[by]; const ow = J['wr' + by], od = J['wr' + by].clone().sub(J['el' + by]).normalize();
            poseHand(GH, ow.clone().addScaledVector(od, 0.1 * s).add(V3(0, 0, -0.07 * s)), V3(0, 0, -1).lerp(od, 0.3).normalize(), ap(J.Mc, 0, -sd, 0), sd, { [sn + 'Hc']: [0.2, 0.15, 0.12, 0.18, 0.25], [sn + 'Hr']: 0.4, [sn + 'Hf']: -0.3 }, sn, s * (ch.spec.handK || 1)); }
          else poseHand(GH, J['wr' + sn].clone().addScaledVector(d, sl * 0.11 * s), d, inward, sd, Object.assign({}, J.p, { [sn + 'Hc']: (J.p[sn + 'Hc'] || CURL.relax).map(c => c * (1 - sl * 0.7)) }), sn, s * (ch.spec.handK || 1)); } }
      if (ch.held[sn]) { const fr = ch.hands[sn].frame, hk = s * (ch.spec.handK || 1); const g = ch.held[sn]; g.position.copy(fr.Wr).addScaledVector(fr.d, (g.userData.gx ?? 0.07) * hk).addScaledVector(fr.n, (g.userData.gz ?? 0.03) * hk);
        if (hdir) { const y = hdir.clone().normalize(), z = fr.n.clone().addScaledVector(y, -fr.n.dot(y)).normalize(), x = y.clone().cross(z); g.quaternion.copy(frameQ(x, y, z)); }   // grip mode: the tool points exactly where it is keyed, the wrist bends
        else g.quaternion.copy(frameQ(fr.d, fr.wT, fr.n)); g.scale.setScalar(s); }
      segPlace(o['tg' + sn], J['hj' + sn], J['kn' + sn]); segPlace(o['sh' + sn], J['kn' + sn], J['an' + sn]);
      const air = J.p.air; let fd = J.fdir.clone(); fd.z *= air; fd.normalize();
      let up = V3(0, 0, 1).lerp(ap(J.Mp, 1, 0, 0), air); const side = up.clone().cross(fd).normalize(); up = fd.clone().cross(side).normalize();
      const toe = J.p[sn + 'toe'] || 0; if (toe) { fd.applyAxisAngle(side, toe); up.applyAxisAngle(side, toe); }
      const q = frameQ(fd, side, up); o['ft' + sn].position.copy(J['an' + sn]); o['ft' + sn].quaternion.copy(q); o['so' + sn].position.copy(J['an' + sn]); o['so' + sn].quaternion.copy(q);
    }
    for (const e of ch.extra) { const [p0, Mx] = frameOf(J, e.at); e.mesh.position.copy(p0).add(ap(Mx, e.off[0] * s, e.off[1] * s, e.off[2] * s)); const R = e.rot ? mul(Mx, e.rot) : Mx; e.mesh.quaternion.setFromRotationMatrix(R); if (e.scaleWith) e.mesh.scale.setScalar(s); }
    for (const sk of ch.skirts) { const [vs, fs] = skirtVF(J, s, typeof sk.o === 'function' ? sk.o(t, J) : sk.o); sk.mesh.scale.setScalar(1); setGeo(sk.mesh, vs, fs); if (sk.hem) { const [v2, , n] = skirtVF(J, s, Object.assign({}, typeof sk.o === 'function' ? sk.o(t, J) : sk.o), 7, 28); const ring = v2.slice(v2.length - n).map((p, i, a) => p); if (!sk.o.arc && !sk.o.open) ring.push(ring[0].clone()); const [hv, hf] = tubeGeo(ring, sk.hem * s, 6); setGeo(sk.hemMesh, hv, hf); } }
    for (const f of ch.dyn) f(J, t, s);
    return J;
  }
  const LIP = { mm: 'line', eh: 'eh', ah: 'shout', o: 'o', oo: 'oo' };
  function lipAt(ch, t) { if (!ch.lips) return null; for (const L of ch.lips) { const f = Math.floor((t - L.t0) * (L.fps || 30)); if (f >= 0 && f < L.mouth.length) return L.mouth[f]; } return null; }
  function drawFaceStd(F, G2, t, ch) {
    const sp = ch.spec, lip = lipAt(ch, t); if (lip) G2 = Object.assign({}, G2, { mouth: LIP[lip] || 'line' });
    if (sp.faceBg) sp.faceBg(F, G2, t, ch);
    for (const sd of [-1, 1]) { if (!sp.noBrows) brow(F, sd, G2); if (sp.humanEyes) eyeHuman(F, sd, G2, t); else eye(F, sd, G2, t); if (sp.lashes) lashes(F, G2, sd); }
    mouthX(F, G2, t, sp.mouthSide || 1);
    if (G2.tears) tears(F, t);
    if (G2.blush > 0.05) for (const sd of [-1, 1]) F.fan(ell(sd * 0.112, -0.066, 0.03 * G2.blush, 0.013 * G2.blush, 14), 5, 0.0035);   // cheeks flush
    if (G2.sweat > 0.05) { F.fan(ell(0.152, 0.07 - (t * 0.04) % 0.04, 0.011, 0.017, 10), 4, 0.005); }   // a drop at the temple
    if (sp.faceFg) sp.faceFg(F, G2, t, ch);
  }
  function skirt(ch, mat, o, hem = 0, hemMat = null) { const m = M(new THREE.BufferGeometry(), mat, ch.spec.ol ?? 0.011); const sk = { mesh: m, o }; if (hem) { sk.hem = hem; sk.hemMesh = M(new THREE.BufferGeometry(), hemMat || mat, 0.003); } ch.skirts.push(sk); return sk; }

  // ------------------------------------------------------------------ hair (shells over the black head, read by colour and silhouette)
  // cap: the back/top of the head, from the hairline at the brow to the nape; bangs over the forehead
  function hairCap(ch, mat, o = {}) {
    const R = ch.D.headR * (o.k ?? 1.06), front = o.front ?? 0.55, nape = o.nape ?? -0.35;
    const g2 = G(ellipGeo(R, R * (o.w ?? 1.02), R * (o.h ?? 1.02), 96, 60, (x, y, z) => {
      const lim = lerp(front, -0.2, clamp((-x / R + 0.2), 0, 1));   // hairline: high at the face, low at the back
      const zn = z / R, side = ss((Math.abs(y) / R - 0.78) / 0.12), w = x > 0 ? Math.max(ss((zn - lim + 0.04) / 0.08), side) : 1; if (w < 1) { const k = 0.9 + 0.1 * w; return [x * k, y * k, z * k]; }
      if (zn < nape && x <= 0) return [x * 0.95, y * 0.95, nape * R * 0.98]; return [x, y, z]; }));
    attach(ch, 'head', M(g2, mat, ch.spec.ol ?? 0.011), [o.dx ?? -0.004, 0, o.dz ?? 0.004]);
  }

  function hairBand(ch, mat, o = {}) {   // a band of hair on the back of the head (zone lo..hi of the head height, behind x < front)
    const R = ch.D.headR * (o.k ?? 1.06), r = rng(ch.kind.length * 13);
    const g2 = G(ellipGeo(R, R, R, 72, 44, (x, y, z) => { const zn = z / R, a = Math.atan2(y, x), lo = (o.lo ?? -0.4) + (o.calm ? 0.025 : 0.06) * Math.sin(a * 9) + (o.calm ? 0.01 : 0.04) * Math.sin(a * 23), hi = (o.hi ?? 0.1) + 0.05 * Math.sin(a * 7) + 0.035 * Math.sin(a * 29) - 0.12 * Math.max(0, x / R + 0.6);
      if (x / R > (o.front ?? 0) || zn < lo || zn > hi) return [x * 0.92, y * 0.92, z * 0.92]; const puff = 1 + (o.tuft ? 0.09 * Math.abs(Math.sin(a * 23)) * Math.abs(Math.sin(zn * 14)) : 0.05 * Math.sin(a * 31) * Math.sin(zn * 9)); return [x * puff, y * puff, z]; }, [0, 0, 0]));
    attach(ch, 'head', M(g2, mat, ch.spec.ol ?? 0.011), [0, 0, 0]);
  }
  // ------------------------------------------------------------------ the cast
  const lm = (b, s, o = {}) => () => toon(b, s, Object.assign({ rim: '#ffe2c0', rimAmt: 0.8 }, o));
  const SKIN = () => mt('skin', () => toon('#1d1628', '#0b0810', { rim: '#c9b8ff', rimAmt: 0.9 }));
  const LEATHER = () => mt('leather', () => toonT('#8a5a34', '#3e2412', { map: TX.leather, ts: 9, rim: '#ffcf9a', rimAmt: 0.75, mid: '#5e3a1e', spec: 0.35, specCol: '#e8b888' }));
  const CLOTH = () => mt('clothW', () => toonT('#f6f3ee', '#b4aec4', { map: TX.knit, ts: 22, rim: '#ffffff', rimAmt: 0.5, mid: '#d8d2dc' }));
  const CUFF_Y = () => mt('cuffY', () => toonT('#ffd23f', '#c08a10', { map: TX.knit, ts: 22, rim: '#fff4c8', rimAmt: 0.6 }));
  const NAIL = () => mt('nail', () => toon('#c8b8c8', '#6a5a6a', { rim: '#ffffff', rimAmt: 0.8 }));
  const CAST = {};
  // Lilia, 14: ponytail, warm yellow; variants raincoat / casual / summer
  const liliaBase = { nails: NAIL, s: 0.92, rimK: 0.6, D: { headR: 0.205, torso: 0.46, rA: 0.044, rL: 0.054, wk: 0.92 }, skin: SKIN, lashes: true, face0: 'normal, level, dash',
    build(ch, k) { hairCap(ch, mt('hairL', () => toon('#5a3424', '#24120c', { rim: '#ffb890', rimAmt: 0.9, mid: '#3e2218' })), { front: 0.5, nape: -0.75 });
      // bangs: two swept locks over the forehead edge
      for (const sd of [-1, 1]) attach(ch, 'head', M(G(ellipGeo(0.06, 0.085, 0.035, 16, 10, (x, y, z) => [x, y, z + 0.4 * y * y * sd * 0])), MATS.hairL, 0.006), [0.16, sd * 0.07, 0.11], mul(Ry(-0.9), Rx(sd * 0.5)));
      // ponytail: a lagging tube from the crown, yellow scrunchie
      const tail = M(new THREE.BufferGeometry(), MATS.hairL, 0.007); ch.all.push(tail);
      const scr = attach(ch, 'head', M(G(tubeGeo(Array.from({ length: 17 }, (_, i) => V3(0.032 * Math.cos(i / 16 * 6.283), 0.032 * Math.sin(i / 16 * 6.283), 0)), 0.014, 8)), mt('scr', () => toon('#ffd23f', '#c07a10', { rim: '#ffffff' })), 0.004), [-0.212, 0, 0.1], Ry(-1.25));
      ch.dyn.push((J, t, s) => { const pts = []; for (let i = 0; i < 9; i++) { let Jp = rigC(ch, Math.max(0, t - i * 0.035)); if (Jp.hc.distanceTo(J.hc) > 0.12 * s * Math.max(i, 1)) Jp = J;   // a cut or a jump: no trail
          const base = Jp.hc.clone().add(ap(Jp.Mh, -0.225 * s, 0, 0.085 * s));
          const sw = Math.sin(t * 5 - i * 0.7) * 0.012 * s * i / 8; pts.push(base.add(V3(0, 0, -0.05 * s * i)).add(ap(Jp.Mh, -0.022 * s * i * (1 - i / 14), sw, 0))); }
        tail.scale.setScalar(1); const [vs, fs] = tubeGeo(pts, 0.042 * s, 12, u => (0.62 + 0.55 * Math.sin(Math.PI * Math.min(u * 1.1, 1))) * (1 - 0.5 * u * u) + 0.05 * Math.sin(u * 40)); setGeo(tail, vs, fs); }); } };
  CAST.lilia14_rain = Object.assign({}, liliaBase, {
    top: () => mt('rainY', () => toonT('#f2c232', '#b07a0c', { map: TX.rubber, ts: 6, rim: '#fff4d0', rimAmt: 0.5, mid: '#d89a1c', spec: 0.25, specCol: '#fff4d0' })),
    pant: () => mt('jeansL', () => toonT('#4a5a86', '#232a44', { map: TX.denim, ts: 10, mid: '#36426a' })), shoe: () => mt('bootR', () => toon('#c8283a', '#5a0a14', { rim: '#ffd0c0', spec: 0.4 })),
    gloves: CLOTH, gloveCuff: CUFF_Y, nails: NAIL,
    build(ch, k) { liliaBase.build(ch, k); const Y = MATS.rainY;
      skirt(ch, Y, { from: 0.85, top: 0.06, rx: 0.12, ry: 0.15, flare: 0.025, legR: 0.055, rxB: 0.12 }, 0.01, mt('refl', () => toon('#e8eef8', '#8a90a0', { rim: '#ffffff', rimAmt: 1 })));
      attach(ch, 'neck', k.E3(0.1, 0.17, 0.09, Y, k.ol * 0.8), [-0.08, 0, -0.04], Ry(-0.45));    // hood down on the back
      attach(ch, 'neck', M(G(tubeGeo(Array.from({ length: 21 }, (_, i) => V3(0.012 + 0.1 * Math.cos(i / 20 * 6.283), 0.115 * Math.sin(i / 20 * 6.283), 0)), 0.022, 8)), Y, 0.005), [0, 0, -0.01]);   // collar
      for (let i = 0; i < 4; i++) attach(ch, 'chest', k.E3(0.012, 0.022, 0.009, mt('toggle', () => toon('#3a2a1a', '#120a04', { rim: '#ffcf9a' })), 0.003), [0.128, 0, 0.42 - i * 0.1]);
      attach(ch, 'chest', k.E3(0.006, 0.01, 0.2, mt('placket', () => toon('#e09a18', '#9a5a06', { rimAmt: 0.3 })), 0), [0.124, 0.022, 0.27]);
      for (const sd of [-1, 1]) attach(ch, 'chest', k.E3(0.02, 0.05, 0.035, Y, 0.004), [0.09, sd * 0.11, 0.08]);   // pocket flaps
      attach(ch, 'chest', M(G(tubeGeo(Array.from({ length: 21 }, (_, i) => V3(0.111 * Math.cos(i / 20 * 6.283), 0.15 * Math.sin(i / 20 * 6.283), 0)), 0.008, 6)), MATS.refl, 0.002), [0, 0, 0.3]);  // reflective band, on the coat
    } });
  CAST.lilia14 = Object.assign({}, liliaBase, {   // casual (chunks 3-9): mustard knit cardigan over a white tee, dark jeans, white sneakers
    top: () => mt('cardi', () => toonT('#f2b632', '#a86a12', { map: TX.knit, ts: 14, rim: '#fff0c8', rimAmt: 0.5, mid: '#d08e22' })), pant: () => mt('jeansL', () => toonT('#4a5a86', '#232a44', { map: TX.denim, ts: 10, mid: '#36426a' })),
    shoe: () => mt('snk', () => toon('#f4f1f8', '#a29bb8', { rimAmt: 0.3 })), gloves: CLOTH, gloveCuff: CUFF_Y, nails: NAIL,
    build(ch, k) { liliaBase.build(ch, k); attach(ch, 'chest', k.E3(0.03, 0.055, 0.16, mt('tee', () => toon('#f4f0ea', '#aaa298', { rimAmt: 0.4 })), 0.004), [0.11, 0, 0.3]);
      for (let i = 0; i < 4; i++) attach(ch, 'chest', k.E3(0.006, 0.01, 0.01, mt('btn', () => toon('#6a3a1a', '#2a1408', { rim: '#ffcf9a' })), 0.002), [0.135, 0.05, 0.4 - i * 0.09]);
      for (const sd of [-1, 1]) attach(ch, 'chest', k.E3(0.005, 0.04, 0.025, mt('cardiD', () => toonT('#d8981e', '#8a5408', { map: TX.knit, ts: 14, rimAmt: 0.3 })), 0.002), [0.112, sd * 0.09, 0.09]); } });
  CAST.lilia3 = { s: 0.5, D: { headR: 0.32, torso: 0.4, ua: 0.24, fa: 0.22, th: 0.34, sh: 0.3, rA: 0.06, rL: 0.072, wk: 1.15, neck: 0.04, bob: 0.02, bobF: 1.6 }, skin: SKIN, lashes: true, face0: 'normal, level, dash',
    top: () => mt('pj', () => toonT('#ffe08a', '#d49a3a', { map: TX.knit, ts: 8, rim: '#fff4d0', mid: '#f0bc5a' })), pant: () => MATS.pj, shoe: () => mt('sock', () => toon('#fff4e0', '#c8b898', { rimAmt: 0.4 })), handK: 0.75,
    build(ch, k) { hairCap(ch, mt('hairL', () => toon('#5a3424', '#24120c', { rim: '#ffb890', rimAmt: 0.9, mid: '#3e2218' })), { front: 0.55 });
      // two tiny pigtails with yellow bobbles
      for (const sd of [-1, 1]) { attach(ch, 'head', k.E3(0.07, 0.05, 0.11, MATS.hairL, 0.006), [-0.06, sd * 0.38, 0.02], Rx(sd * 1.1)); attach(ch, 'head', k.E3(0.035, 0.035, 0.035, mt('bob', () => toon('#ffd23f', '#c07a10', { rim: '#fff' })), 0.004), [-0.06, sd * 0.3, 0.1]); }
      // pyjama stars
      for (let i = 0; i < 7; i++) { const r = rng(5 + i); attach(ch, 'chest', k.E3(0.004, 0.016, 0.016, mt('star', () => toon('#ffffff', '#d8c8a8', { rimAmt: 0 })), 0), [0.118 + 0.004 * Math.sin(i), (r() - 0.5) * 0.24, 0.05 + r() * 0.3], Rx(r() * 3)); }
      attach(ch, 'chest', M(G(tubeGeo(Array.from({ length: 21 }, (_, i) => V3(0.11 * Math.cos(i / 20 * 6.283), 0.14 * Math.sin(i / 20 * 6.283), 0)), 0.012, 6)), mt('pjc', () => toon('#e8b440', '#9a6a14', { rimAmt: 0.3 })), 0.002), [0, 0, 0.36]); } };
  // Bram, 74: small, bald with a white fringe, heavy brows, leather apron, rolled sleeves, rope forearms, burn-scarred left hand
  CAST.bram = { s: 0.9, D: { headR: 0.2, torso: 0.48, rA: 0.056, rL: 0.064, wk: 1.12, shW: 0.16 }, skin: SKIN, face0: 'normal, level, dash', handK: 1.12,
    top: () => mt('shirtB', () => toonT('#c9b79a', '#6e5a40', { map: TX.plaid, ts: 6, rim: '#ffcf9a', mid: '#9a8466' })), pant: () => mt('trB', () => toonT('#4a4038', '#1e1814', { map: TX.denim, ts: 9, mid: '#342c26' })),
    shoe: () => mt('bootB', () => toonT('#4a2e1a', '#1a0e06', { map: TX.leather, ts: 8, rim: '#ffb070', spec: 0.3 })), forearm: SKIN,
    cuff: () => mt('rollB', () => toonT('#d8c8aa', '#7a6648', { map: TX.plaid, ts: 6, rim: '#ffcf9a' })), cuffAt: 0.19,
    faceFg(F, G2, t, ch) { // white heavy brows over the standard ones, a grey stubble line on the chin
      for (const s of [-1, 1]) { const cx = s * 0.074, y = G2.by + 0.006; F.stroke(quad([cx - s * 0.05, y + G2.bin], [cx, y + 0.012 + G2.arch], [cx + s * 0.05, y + G2.bout - 0.004]), 0.03, 0.014, 0, 0.0062); }
      /* chin stubble line removed (critic: under the mouth it read as a second, wide grin) */
      // deep lines: crow's feet and the nasolabial fold
      for (const s of [-1, 1]) { F.stroke([[s * 0.118, 0.02], [s * 0.135, 0.008]], 0.004, 0.003, 8, 0.0046); F.stroke([[s * 0.118, 0.032], [s * 0.138, 0.034]], 0.004, 0.003, 8, 0.0046); F.stroke(quad([s * 0.06, -0.04], [s * 0.085, -0.07], [s * 0.08, -0.1]), 0.005, 0.003, 8, 0.0046); } },
    build(ch, k) {
      // (no fringe: from behind, any white band read as a toothy mouth on the back of his skull; bald Bram)
      if (false) hairBand(ch, mt('fringe2', () => toon('#ece8e2', '#8a847c', { rim: '#ffffff', rimAmt: 0.6, mid: '#c4beb6' })), { lo: -0.52, hi: -0.24, front: -0.2, k: 1.025, tuft: 0, calm: 1 });   // soft white horseshoe, no rock texture
      for (const sd of [-1, 1]) attach(ch, 'head', k.E3(0.018, 0.012, 0.032, SKIN(), 0.004), [-0.015, sd * 0.195, -0.03]);   // ears
      // apron: split-leather bib + skirt to the knee, neck strap, waist ties, chest pocket with a pencil, rivets, scorch marks (texture)
      const AP = mt('apron', () => toonT('#7a5032', '#30190a', { map: TX.apron, ts: 3.2, rim: '#ffc890', rimAmt: 0.85, mid: '#583520' })); AP.side = THREE.DoubleSide;
      skirt(ch, AP, { from: 1.15, top: 0.1, rx: 0.135, ry: 0.17, arc: [-1.25, 1.25], flare: 0.05, legR: 0.07 });
      const bibG = new THREE.BoxGeometry(0.018, 0.27, 0.3, 1, 8, 8); { const pa = bibG.attributes.position; for (let i = 0; i < pa.count; i++) { const y = pa.getY(i), z = pa.getZ(i); pa.setX(i, pa.getX(i) + 0.035 * Math.cos(y / 0.27 * 2.6) - 0.02 + 0.02 * (z / 0.3 + 0.5) * 0); pa.setY(i, y * (1 - 0.18 * (z / 0.3 + 0.5))); } bibG.computeVertexNormals(); }
      attach(ch, 'chest', M(bibG, AP, k.ol * 0.8), [0.122, 0, 0.29]);
      attach(ch, 'chest', k.E3(0.012, 0.07, 0.05, AP, 0.004), [0.143, 0.05, 0.3]);   // pocket
      attach(ch, 'chest', k.C(0.09, 0.006, 0.006, mt('pencil', () => toon('#e8b020', '#8a5a08', { rim: '#fff' })), 0.002), [0.15, 0.075, 0.3]);
      for (const sd of [-1, 1]) { attach(ch, 'neck', M(G(tubeGeo([V3(0.11, sd * 0.13, -0.2), V3(0.06, sd * 0.1, -0.02), V3(-0.02, sd * 0.06, 0.03), V3(-0.08, 0, 0.0)], 0.012, 6)), AP, 0.003));
        attach(ch, 'neck', k.E3(0.008, 0.008, 0.008, mt('rivet', () => toon('#d8c8a0', '#6a5a3a', { rim: '#ffffff', rimAmt: 1 })), 0.002), [0.122, sd * 0.13, -0.2]);   // on the strap end (it rides with the neck strap, not the chest)
        attach(ch, 'pelvis', M(G(tubeGeo([V3(0.11, sd * 0.15, 0.1), V3(0.02, sd * 0.19, 0.1), V3(-0.1, sd * 0.13, 0.1), V3(-0.13, sd * 0.02, 0.06)], 0.01, 6)), AP, 0.003)); }
      // rope forearms: tendons/veins on the bare forearms
      for (const sn of ['L', 'R']) { const vein = M(new THREE.BufferGeometry(), mt('vein', () => toon('#2c2238', '#120c18', { rim: '#d8c8ff', rimAmt: 1 })), 0.004); ch.all.push(vein);
        ch.dyn.push((J, t, s) => { const a = J['el' + sn], b = J['wr' + sn], d = b.clone().sub(a), up = ap(J.Mc, 1, 0, 0); const pts = []; for (let i = 0; i <= 8; i++) { const u = 0.15 + 0.7 * i / 8; pts.push(a.clone().addScaledVector(d, u).addScaledVector(up, 0.052 * s * (1 - u * 0.35)).add(ap(J.Mc, 0, 0.008 * s * Math.sin(i * 1.7), 0))); }
          vein.scale.setScalar(1); const [vs, fs] = tubeGeo(pts, 0.008 * s, 6, u => 0.6 + 0.4 * Math.sin(u * 9)); setGeo(vein, vs, fs); }); }
      // burn scars on the back of the left hand
      const H = ch.hands.L, SC = mt('scar', () => toon('#6a4a5a', '#2a1a24', { rim: '#ffc0c8', rimAmt: 0.8 }));
      for (const [a, b, c] of [[0.03, 0.012, 0.024], [-0.01, -0.012, 0.018], [0.015, 0.02, 0.014]]) { const m = M(G(ellipGeo(c, c * 0.8, 0.004, 12, 6)), SC, 0.0015); ch.all.push(m);
        ch.dyn.push((J, t, s) => { const f = H.frame, k2 = s * 1.12; m.position.copy(f.Wr).addScaledVector(f.d, (0.045 + a) * k2).addScaledVector(f.wT, b * k2).addScaledVector(f.n, -0.019 * k2); m.quaternion.copy(frameQ(f.d, f.wT, f.n)); m.scale.setScalar(k2); }); }
    } };
  // Vey: a walking statue of cracked concrete patched with scrap steel and glass, long dark coat; only the eyes are human
  const CONC = () => mt('conc', () => toonT('#b8b4ac', '#4e4c4a', { map: TX.concrete, ts: 2.6, rim: '#e8f0ff', rimAmt: 0.7, mid: '#86827c' }));
  CAST.vey = { s: 1.62, D: { headR: 0.2, torso: 0.52, rA: 0.07, rL: 0.08, wk: 1.3, shW: 0.17, bob: 0.004, bobF: 0.5 }, skin: CONC, headMat: CONC, humanEyes: true, noBrows: true, face0: 'normal, level, dash', handK: 1.25, ol: 0.009,
    headSq: (x, y, z) => [x * (1 + 0.06 * Math.sin(z * 30)), y * (1 + 0.05 * Math.sin(x * 25 + 1)), z * (z > 0 ? 0.96 : 1.02)],
    top: () => mt('coatV', () => toonT('#3a3640', '#141218', { map: TX.leather, ts: 3, rim: '#c8d0ff', rimAmt: 0.85, mid: '#26232c' })),
    pant: CONC, shoe: () => mt('bootV', () => toonT('#2a2620', '#0c0a08', { map: TX.leather, ts: 6, rim: '#c8d0ff' })),
    faceBg(F, G2) { // deep eye sockets in the concrete: darker rings around the human eyes, heavy stone brows
      for (const s of [-1, 1]) { F.fan(ell(s * 0.074, 0.02, 0.05, 0.058, 20), 1, 0.0022); F.stroke(quad([s * 0.025, 0.088 + (G2.bin || 0) * 0.6], [s * 0.075, 0.1 + (G2.arch || 0)], [s * 0.125, 0.082 + (G2.bout || 0)]), 0.03, 0.02, 9, 0.0035); } },
    faceFg(F) { F.stroke([[0.03, 0.16], [0.05, 0.13], [0.03, 0.11], [0.06, 0.06]], 0.006, 0.003, 1, 0.006); },
    build(ch, k) {
      const COAT = MATS.coatV; COAT.side = THREE.DoubleSide;
      skirt(ch, COAT, { from: 1.55, top: 0.12, rx: 0.17, ry: 0.21, open: 0.7, flare: 0.1, legR: 0.08, rxB: 0.2 });
      attach(ch, 'chest', k.E3(0.03, 0.08, 0.2, CONC(), k.ol), [0.13, 0, 0.3]);   // concrete chest in the open coat
      // turned-up collar
      attach(ch, 'neck', M(G(tubeGeo(Array.from({ length: 19 }, (_, i) => { const a = 0.6 + i / 18 * (2 * Math.PI - 1.2); return V3(0.13 * Math.cos(a), 0.15 * Math.sin(a), 0); }), 0.05, 8, u => 0.7 + 0.3 * Math.sin(Math.PI * u))), COAT, 0.006), [-0.01, 0, 0.02]);
      // scrap steel plates with rivets, glass shards
      const ST = mt('steelP', () => toonT('#9aa4b0', '#3a4048', { map: TX.steel, ts: 6, rim: '#ffffff', rimAmt: 0.9, spec: 0.5 }));
      const GLS = mt('glass', () => { const m = toon('#9ad8e8', '#3a7a90', { rim: '#ffffff', rimAmt: 1 }); m.transparent = true; m.opacity = 0.75; return m; });
      const RV = mt('rivetS', () => toon('#c8d0d8', '#4a5058', { rim: '#ffffff', rimAmt: 1 }));
      const plate = (at, off, rot, w, h) => { attach(ch, at, add(M(new THREE.BoxGeometry(0.012, w, h), ST, 0.004)), off, rot); for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) attach(ch, at, add(M(G(ellipGeo(0.007, 0.007, 0.007, 8, 6)), RV, 0.0015)), [off[0] + 0.008, off[1] + a * w * 0.38, off[2] + b * h * 0.38], rot); };
      const add = m => m;
      plate('head', [0.12, 0.12, 0.1], mul(Rz(0.6), Rx(0.3)), 0.09, 0.07);
      plate('chest', [0.14, -0.06, 0.38], Rx(0.2), 0.08, 0.09);
      plate('pelvis', [0.1, 0.12, 0.0], mul(Rz(0.5), Rx(-0.2)), 0.07, 0.06);
      for (const [at, off, r] of [['head', [0.1, -0.15, 0.08], 0.4], ['chest', [0.12, 0.08, 0.2], 1.2], ['head', [-0.12, 0.08, 0.15], 2.2], ['chest', [0.1, -0.12, 0.45], 0.8]]) {
        const sh = M(new THREE.ConeGeometry(0.018, 0.07, 3), GLS, 0.002); attach(ch, at, sh, off, mul(Rx(r), Ry(r * 0.7))); }
      // exposed rebar at a crack in the left forearm (rust)
      const RB = mt('rebar', () => toon('#8a4a2a', '#3a1a0a', { rim: '#ffb080' }));
      for (const sn of ['L']) { const rb = M(new THREE.BufferGeometry(), RB, 0.003); ch.all.push(rb);
        ch.dyn.push((J, t, s) => { const a = J['el' + sn], b = J['wr' + sn], d = b.clone().sub(a), o = ap(J.Mc, 0.0, 0.0, 0.07 * s); rb.scale.setScalar(1); const [vs, fs] = tubeGeo([0.35, 0.5, 0.62].map((u, i) => a.clone().addScaledVector(d, u).add(o.clone().multiplyScalar(i === 1 ? 1.0 : 0.85))), 0.008 * s, 6); setGeo(rb, vs, fs); }); }
    } };
  CAST.vey_human = { s: 1.0, D: { headR: 0.205, torso: 0.5, rA: 0.042, rL: 0.05, wk: 0.85 }, skin: SKIN, humanEyes: true, face0: 'normal, sad, dash',
    top: () => mt('shirtV', () => toonT('#6a6e78', '#2a2c34', { map: TX.knit, ts: 10, rim: '#d8e0ff', mid: '#4a4e58' })), pant: () => mt('trV', () => toonT('#2a2a30', '#0c0c10', { map: TX.denim, ts: 9 })),
    shoe: () => mt('bootV', () => toonT('#2a2620', '#0c0a08', { map: TX.leather, ts: 6, rim: '#c8d0ff' })),
    build(ch, k) { hairCap(ch, mt('hairV', () => toon('#2a2430', '#0a080c', { rim: '#c8d0ff', rimAmt: 0.9 })), { front: 0.62 });
      attach(ch, 'chest', k.E3(0.03, 0.06, 0.04, CONC(), 0.004), [0.1, 0.07, 0.46]); } };   // the concrete patch on the collarbone
  CAST.vey13 = Object.assign({}, CAST.vey_human, { s: 0.85, D: { headR: 0.215, torso: 0.46, rA: 0.042, rL: 0.05, wk: 0.85 } });
  delete CAST.vey13.build; CAST.vey13.build = (ch, k) => hairCap(ch, mt('hairV', () => toon('#2a2430', '#0a080c', { rim: '#c8d0ff', rimAmt: 0.9 })), { front: 0.62 });
  // parents, child, priest, plumber, doctor, Vey's mother, townsfolk
  CAST.mother = { s: 0.97, D: { headR: 0.205, torso: 0.48, rA: 0.045, rL: 0.054, wk: 0.92 }, skin: SKIN, lashes: true,
    top: () => mt('blouseM', () => toonT('#e86a5a', '#8a2a2a', { map: TX.knit, ts: 12, rim: '#ffe0c8', mid: '#c04a42' })), pant: () => mt('skirtM', () => toonT('#3a4a6a', '#18203a', { map: TX.denim, ts: 8 })), shoe: () => mt('flatM', () => toon('#5a2a1a', '#1a0a04', { rim: '#ffcf9a' })),
    build(ch, k) { hairCap(ch, mt('hairM', () => toon('#6a3a24', '#2a120a', { rim: '#ffc090', rimAmt: 0.9 })), { front: 0.52, nape: -0.55, h: 1.04, w: 1.08 });
      for (const sd of [-1, 1]) attach(ch, 'head', k.E3(0.08, 0.06, 0.15, MATS.hairM, 0.008), [-0.04, sd * 0.2, -0.06]);   // bob sides
      skirt(ch, MATS.skirtM, { from: 0.95, top: 0.04, rx: 0.12, ry: 0.15, flare: 0.1 });
      attach(ch, 'chest', k.E3(0.012, 0.085, 0.03, mt('apronM', () => toon('#f4ecd8', '#b0a48a', { rimAmt: 0.3 })), 0.003), [0.12, 0, 0.47]); } };
  CAST.father = { s: 1.04, D: { headR: 0.21, torso: 0.52, rA: 0.054, rL: 0.064, wk: 1.08 }, skin: SKIN,
    top: () => mt('shirtF', () => toonT('#4a7ab0', '#22406a', { map: TX.plaid, ts: 5, rim: '#ffe0c8', mid: '#3a6090' })), pant: () => mt('trF', () => toonT('#a08a6a', '#5a4a34', { map: TX.denim, ts: 9 })), shoe: () => mt('shoeF', () => toonT('#3a2a1e', '#120a06', { map: TX.leather, ts: 8, rim: '#ffcf9a' })),
    build(ch, k) { hairCap(ch, mt('hairF', () => toon('#2e2420', '#0c0806', { rim: '#ffc090', rimAmt: 0.9 })), { front: 0.6, k: 1.04 });
      const GL = mt('specs', () => toon('#c8b070', '#6a5020', { rim: '#ffffff', rimAmt: 1 }));
      for (const sd of [-1, 1]) attach(ch, 'head', M(G(tubeGeo(Array.from({ length: 17 }, (_, i) => V3(0, 0.044 * Math.cos(i / 16 * 6.283), 0.032 * Math.sin(i / 16 * 6.283))), 0.004, 5)), GL, 0.0015), [0.208, sd * 0.074, 0.02]);
      attach(ch, 'head', M(G(tubeGeo([V3(0.21, -0.03, 0.03), V3(0.215, 0, 0.036), V3(0.21, 0.03, 0.03)], 0.004, 5)), GL, 0.0015)); } };
  CAST.child = { s: 0.6, D: { headR: 0.3, torso: 0.4, ua: 0.24, fa: 0.22, th: 0.34, sh: 0.3, rA: 0.058, rL: 0.07, wk: 1.12, neck: 0.04, bob: 0.02, bobF: 1.6 }, skin: SKIN, handK: 0.75,
    top: () => mt('jackC', () => toonT('#e8483a', '#8a1a14', { map: TX.rubber, ts: 6, rim: '#ffe0c8', spec: 0.4 })), pant: () => mt('trC', () => toonT('#4a6a9a', '#203454', { map: TX.denim, ts: 9 })), shoe: () => mt('bootC', () => toon('#ffd23f', '#a86a10', { rim: '#fff' })),
    build(ch, k) { attach(ch, 'head', k.E3(0.31, 0.31, 0.2, mt('beanie', () => toonT('#2a8a7a', '#0e3a34', { map: TX.knit, ts: 10, rim: '#d8fff0' })), k.ol, (x, y, z) => [x, y, Math.max(z, -0.02)]), [-0.01, 0, 0.1]);
      attach(ch, 'head', k.E3(0.06, 0.06, 0.06, mt('pom', () => toon('#f4f0ea', '#a8a098', { rimAmt: 0.5 })), 0.004), [-0.02, 0, 0.33]); } };
  CAST.priest = { s: 1.0, D: { headR: 0.205, torso: 0.5, rA: 0.052, rL: 0.06, wk: 1.02 }, skin: SKIN,
    top: () => mt('cassock', () => toonT('#24202a', '#0a080c', { map: TX.knit, ts: 6, rim: '#d8c8ff', mid: '#16131a' })), pant: () => MATS.cassock, shoe: () => mt('shoeP', () => toon('#141018', '#050406', { rim: '#d8c8ff' })),
    build(ch, k) { skirt(ch, MATS.cassock, { from: 1.88, top: 0.06, rx: 0.13, ry: 0.16, flare: 0.08 });
      attach(ch, 'neck', k.E3(0.012, 0.022, 0.016, mt('tab', () => toon('#f8f6f2', '#b0aca4', { rimAmt: 0.3 })), 0.002), [0.075, 0, -0.035]);
      for (let i = 0; i < 9; i++) attach(ch, 'chest', k.E3(0.006, 0.008, 0.008, mt('btnP', () => toon('#3a343e', '#0a080c', { rim: '#ffffff' })), 0.0015), [0.127, 0, 0.47 - i * 0.055]);
      hairCap(ch, mt('hairP', () => toon('#b8b4b0', '#6a6662', { rim: '#ffffff', rimAmt: 0.9 })), { front: 0.3, k: 1.03 });
      attach(ch, 'chest', M(G(tubeGeo(Array.from({ length: 12 }, (_, i) => V3(0.125 + 0.015 * Math.sin(i / 11 * Math.PI), 0.07 * Math.cos(i / 11 * Math.PI), 0.42 - 0.22 * Math.sin(i / 11 * Math.PI))), 0.005, 5)), mt('chain', () => toon('#e8c860', '#8a6a20', { rim: '#ffffff' })), 0.001));
      attach(ch, 'chest', M(new THREE.BoxGeometry(0.008, 0.035, 0.05), MATS.chain, 0.002), [0.14, 0, 0.19]); attach(ch, 'chest', M(new THREE.BoxGeometry(0.008, 0.045, 0.012), MATS.chain, 0.002), [0.14, 0, 0.205]); } };
  CAST.plumber = { s: 1.0, D: { headR: 0.21, torso: 0.5, rA: 0.058, rL: 0.066, wk: 1.25 }, skin: SKIN,
    top: () => mt('tee', () => toon('#f4f0ea', '#aaa298', { rimAmt: 0.4 })), pant: () => mt('overall', () => toonT('#5f7a52', '#28361f', { map: TX.denim, ts: 8, rim: '#ffe0c8', mid: '#465c3c' })),   /* olive work overalls (red cap + blue overalls + moustache read as a famous game plumber) */ shoe: () => mt('bootB', () => toonT('#4a2e1a', '#1a0e06', { map: TX.leather, ts: 8, rim: '#ffb070', spec: 0.3 })),
    build(ch, k) { attach(ch, 'chest', k.E3(0.03, 0.14, 0.16, MATS.overall, k.ol), [0.12, 0, 0.2]);
      for (const sd of [-1, 1]) { attach(ch, 'neck', M(G(tubeGeo([V3(0.12, sd * 0.1, -0.33), V3(0.1, sd * 0.11, -0.06), V3(-0.04, sd * 0.1, -0.02), V3(-0.13, sd * 0.06, -0.3)], 0.016, 6)), MATS.overall, 0.003)); attach(ch, 'chest', k.E3(0.01, 0.014, 0.014, mt('brass', () => toon('#e8c060', '#8a6420', { rim: '#ffffff', rimAmt: 1 })), 0.002), [0.15, sd * 0.1, 0.35]); }
      attach(ch, 'head', k.E3(0.225, 0.225, 0.13, mt('capP', () => toon('#8a8f96', '#3a3e44', { rim: '#ffd8a8' })), k.ol, (x, y, z) => [x, y, Math.max(z, -0.01)]), [-0.01, 0, 0.07]);
      /* grey knit beanie: no visor */
      /* no moustache */
      // wrench in the back pocket
      attach(ch, 'pelvis', M(new THREE.BoxGeometry(0.012, 0.03, 0.2), mt('wrench', () => toonT('#c8ccd4', '#4a4e58', { map: TX.steel, ts: 8, rim: '#ffffff', spec: 0.5 })), 0.003), [-0.13, -0.07, 0.04], Ry(0.2)); } };
  CAST.doctor = { s: 1.0, D: { headR: 0.205, torso: 0.5, rA: 0.05, rL: 0.058, wk: 1.0 }, skin: SKIN, lashes: true,
    top: () => mt('coatD', () => toon('#f2f4f6', '#9aa4b0', { rim: '#ffffff', rimAmt: 0.6, mid: '#c8d0d8' })), pant: () => mt('trD', () => toonT('#3a4a5a', '#18202a', { map: TX.denim, ts: 9 })), shoe: () => mt('shoeD', () => toon('#2a2a30', '#0a0a0c', { rim: '#ffffff' })),
    build(ch, k) { const CO = MATS.coatD; CO.side = THREE.DoubleSide; skirt(ch, CO, { from: 0.95, top: 0.1, rx: 0.135, ry: 0.17, open: 0.5, flare: 0.07 });
      hairCap(ch, mt('hairD', () => toon('#1a1418', '#060406', { rim: '#ffc090' })), { front: 0.4, nape: -0.6, k: 1.07 });
      attach(ch, 'head', k.E3(0.08, 0.06, 0.07, MATS.hairD, 0.006), [-0.21, 0, 0.1]);   // bun
      attach(ch, 'neck', M(G(tubeGeo([V3(0.1, 0.12, -0.06), V3(0.12, 0.08, -0.2), V3(0.15, 0.03, -0.3), V3(0.15, 0.0, -0.34)], 0.007, 5)), mt('steth', () => toon('#3a3a44', '#0a0a0c', { rim: '#ffffff' })), 0.002));
      attach(ch, 'neck', M(G(tubeGeo([V3(0.1, -0.12, -0.06), V3(0.12, -0.08, -0.2), V3(0.15, -0.03, -0.3), V3(0.15, 0.0, -0.34)], 0.007, 5)), MATS.steth, 0.002));
      attach(ch, 'neck', k.E3(0.012, 0.022, 0.022, mt('chrome', () => toon('#e8ecf0', '#6a7078', { rim: '#ffffff', rimAmt: 1 })), 0.002), [0.155, 0, -0.36]); } };
  CAST.vey_mother = { s: 0.95, D: { headR: 0.2, torso: 0.47, rA: 0.044, rL: 0.052, wk: 0.88 }, skin: SKIN, lashes: true, face0: 'closed, sad, frown',
    top: () => mt('cardG', () => toonT('#8a8a92', '#3a3a42', { map: TX.knit, ts: 12, rim: '#e0e4ff', mid: '#6a6a74' })), pant: () => mt('skirtG', () => toonT('#4a4a52', '#1a1a20', { map: TX.denim, ts: 8 })), shoe: () => mt('shoeD', () => toon('#2a2a30', '#0a0a0c', { rim: '#ffffff' })),
    build(ch, k) { skirt(ch, MATS.skirtG, { from: 1.4, top: 0.04, rx: 0.12, ry: 0.15, flare: 0.09 });
      attach(ch, 'head', k.E3(0.23, 0.23, 0.22, mt('scarf', () => toonT('#5a6a8a', '#24304a', { map: TX.plaid, ts: 8, rim: '#e0e8ff' })), k.ol, (x, y, z) => [x < 0.06 ? x : 0.06 + (x - 0.06) * 0.2, y, z < -0.12 ? -0.12 : z]), [-0.02, 0, 0.02]); } };
  // townsfolk: a seeded mix of coats, hats, umbrellas (background people; ×26 in the film)
  const TOWN_COL = [['#6a4a3a', '#2a1a12'], ['#3a4a3a', '#141e14'], ['#4a4a6a', '#1a1a2a'], ['#7a3a3a', '#2a1010'], ['#5a5a5a', '#1e1e1e'], ['#8a6a3a', '#3a2a10'], ['#2a3a5a', '#0e1424']];
  CAST.townsfolk = { s: 1, skin: SKIN, top: () => null, pant: () => null, shoe: () => null };
  function townsfolk(seed, o = {}) {
    const r = rng(seed * 7 + 3), c0 = Math.floor(r() * TOWN_COL.length), [b, sh] = TOWN_COL[o.col ?? (c0 + seed) % TOWN_COL.length], female = o.female ?? r() < 0.5, hat = r(), umb = o.umbrella ?? r() < 0.45, s = 0.92 + r() * 0.14, wk = 0.9 + r() * 0.35;
    const spec = { s, D: { headR: 0.2 + r() * 0.015, torso: 0.48 + r() * 0.05, wk, rA: 0.05 * wk, rL: 0.058 * wk }, skin: SKIN, lashes: female,
      top: () => mt('tf' + b, () => toonT(b, sh, { map: r() < 0.5 ? TX.knit : TX.denim, ts: 8, rim: '#ffc8a0', rimAmt: 0.8 })), pant: () => mt('tfp', () => toonT('#2a2a30', '#0c0c10', { map: TX.denim, ts: 9 })), shoe: () => mt('shoeD', () => toon('#2a2a30', '#0a0a0c', { rim: '#ffffff' })),
      build(ch, k) { const co = MATS['tf' + b]; co.side = THREE.DoubleSide; skirt(ch, co, { from: female ? 1.2 : 0.9, top: 0.08, rx: 0.13, ry: 0.165, open: female ? 0 : 0.35, flare: 0.07 });
        if (hat < 0.3) attach(ch, 'head', k.E3(0.215, 0.215, 0.15, mt('cap' + seed % 3, () => toonT(['#3a3a40', '#5a3a2a', '#2a3a2a'][seed % 3], '#0c0c0e', { map: TX.knit, ts: 10, rim: '#ffd0b0' })), k.ol, (x, y, z) => [x, y, Math.max(z, -0.01)]), [-0.01, 0, 0.08]);
        else if (hat < 0.55) hairCap(ch, mt('hairT' + seed % 4, () => toon(['#3a2418', '#1a1414', '#6a4a2a', '#8a8480'][seed % 4], '#0a0604', { rim: '#ffc090' })), { front: 0.55, nape: female ? -0.6 : -0.3, k: 1.05 });
        else if (hat < 0.75) { attach(ch, 'head', k.E3(0.22, 0.22, 0.16, mt('hood' + b, () => toonT(b, sh, { map: TX.rubber, ts: 6, rim: '#ffd0b0', spec: 0.4 })), k.ol, (x, y, z) => [x > 0.1 ? 0.1 + (x - 0.1) * 0.15 : x, y, Math.max(z, -0.18)]), [-0.02, 0, 0.03]); } } };
    const ch = person('townsfolk', Object.assign({ spec }, o));
    if (umb) { const U = umbrella(seed); ch.held.R = U; }
    return ch;
  }
  function umbrella(seed) {
    const g = new THREE.Group(); scene.add(g); const r = rng(seed); const col = ['#2a2a34', '#7a2a2a', '#2a4a6a', '#3a5a3a', '#c8a030'][Math.floor(r() * 5)];
    const shaft = M(G(capsuleGeo(0.8, 0.009, 0.009, 6, 2)), toon('#3a3a40', '#0a0a0c', { rim: '#ffffff' }), 0.002); g.add(shaft); shaft.position.set(0, -0.05, 0); shaft.quaternion.setFromUnitVectors(ZUP, V3(0, 1, 0));
    const canopy = M(G(ellipGeo(0.55, 0.55, 0.22, 8, 8, (x, y, z) => [x, y, z < 0 ? 0 : z])), toon(col, '#0a0a10', { rim: '#ffd8c0', rimAmt: 0.9 }), 0.006); canopy.material.side = THREE.DoubleSide; g.add(canopy); canopy.position.set(0, 0.72, 0); canopy.quaternion.setFromUnitVectors(ZUP, V3(0, 1, 0));
    for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283, rib = M(G(tubeGeo([V3(0, 0.95, 0), V3(0.3 * Math.cos(a), 0.86, 0.3 * Math.sin(a)), V3(0.55 * Math.cos(a), 0.71, 0.55 * Math.sin(a))], 0.005, 4)), shaft.material, 0.001); g.add(rib); }
    const handle = M(G(tubeGeo([V3(0, -0.03, 0), V3(0, -0.1, 0), V3(0.03, -0.14, 0), V3(0.06, -0.11, 0)], 0.013, 6)), toon('#4a2a1a', '#1a0a04', { rim: '#ffcf9a' }), 0.002); g.add(handle);
    g.userData.up = true; return g;
  }

  // ------------------------------------------------------------------ poses and verbs (pose keys for any character, Kirito included)
  const B2 = { LHc: CURL.relax, RHc: CURL.relax, LHr: 0, RHr: 0, LHf: 0, RHf: 0, LHa: 0, RHa: 0, LHu: 0, RHu: 0, Ltoe: 0, Rtoe: 0, LFz: 0, RFz: 0, fyaw: 0, stepH: 0.09 };
  const P0 = (kw = {}) => Object.assign({}, BASE, { lean: 0.03, twist: 0, hz: 0.79, hp: 0, LH: [0.04, 0.21, 0.72], RH: [0.04, -0.21, 0.72], LF: [0.02, 0.11], RF: [-0.02, -0.11], idle: 1,
    poleL: [-0.3, 0.3, -1], poleR: [-0.3, -0.3, -1] }, B2, kw);
  const PK = (base, kw) => Object.assign({}, base, kw);
  // walk: planted feet, hips lead; n steps of length L along the facing direction, from x0 (feet together) to feet together
  function walkKeys(t0, x0, n, o = {}) {
    const L = o.L ?? 0.6, T = o.T ?? 0.5, sw = o.sw ?? 0.1, base = o.base || P0(), arm = o.arm ?? 1, hz = base.hz;
    let lf = x0, rf = x0; const keys = [[t0, PK(base, { hx: x0, LF: [lf, sw], RF: [rf, -sw] })]];
    for (let i = 0; i < n; i++) {
      const left = i % 2 === 0, stance = left ? rf : lf, old = left ? lf : rf, tgt = i === n - 1 ? stance : stance + (i === 0 ? L * 0.5 : L), sg = left ? 1 : -1;
      const midF = (old + tgt) / 2, a = 0.16 * arm;
      keys.push([t0 + (i + 0.5) * T, PK(base, { hx: stance + 0.03, hz: hz + 0.022, LF: [left ? midF : lf, sw], RF: [left ? rf : midF, -sw], [left ? 'LFz' : 'RFz']: o.lift ?? 0.07, twist: 0, LH: [0.03, 0.21, 0.73], RH: [0.03, -0.21, 0.73] }), 'io']);
      if (left) lf = tgt; else rf = tgt;
      keys.push([t0 + (i + 1) * T, PK(base, { hx: (lf + rf) / 2, hz: hz - (i === n - 1 ? 0 : 0.03), LF: [lf, sw], RF: [rf, -sw], twist: i === n - 1 ? 0 : -sg * 0.09 * arm,
        LH: [i === n - 1 ? 0.04 : -sg * a + 0.04, 0.21, 0.74], RH: [i === n - 1 ? 0.04 : sg * a + 0.04, -0.21, 0.74] }), 'io']);
    }
    return keys;
  }
  // ------------------------------------------------------------------ hand-held props (local frame of the hand: x along the fingers, y to the thumb, z out of the palm)
  // a grip prop's handle runs along the hand's thumb axis (y) through the closed fist
  function hammerProp(o = {}) {
    const g = new THREE.Group(); scene.add(g);
    const wood = mt('hwood', () => toonT('#a8784a', '#4a2a12', { map: TX.leather, ts: 14, rim: '#ffd8a8', mid: '#7a5232' }));
    const steel = mt('hsteel', () => toonT('#8a929c', '#2a2e36', { map: TX.steel, ts: 12, rim: '#ffffff', rimAmt: 0.9, spec: 0.5 }));
    const L = o.len ?? 0.36, h = M(G(capsuleGeo(L, 0.016, 0.013, 10, 3)), wood, 0.004); g.add(h); h.position.set(0, -0.08, 0); h.quaternion.setFromUnitVectors(ZUP, V3(0, 1, 0));
    const hy = -0.08 + L - 0.02, head = M(new THREE.BoxGeometry(0.13, 0.055, 0.055), steel, 0.005); g.add(head); head.position.set(0.02, hy, 0);
    const peen = M(G(capsuleGeo(0.05, 0.026, 0.012, 10, 3)), steel, 0.004); g.add(peen); peen.position.set(-0.04, hy, 0); peen.quaternion.setFromUnitVectors(ZUP, V3(-1, 0, 0));
    const wedge = M(new THREE.BoxGeometry(0.02, 0.008, 0.035), mt('wedge', () => toon('#3a3a40', '#0a0a0c')), 0.002); g.add(wedge); wedge.position.set(0.02, hy + 0.03, 0);
    g.userData.face = () => head.localToWorld(V3(0.067, 0, 0));   // striking face in world space
    return g;
  }
  function tongsProp(o = {}) {
    const g = new THREE.Group(); scene.add(g); const steel = mt('tsteel', () => toonT('#4a4a52', '#141418', { map: TX.steel, ts: 10, rim: '#ffb080', rimAmt: 0.9 }));
    for (const sd of [-1, 1]) { const arm = M(G(tubeGeo([V3(0, -0.12, sd * 0.006), V3(0, 0.12, sd * 0.01), V3(0, 0.32, sd * 0.02), V3(0, 0.43, sd * 0.012)], 0.008, 6)), steel, 0.002); g.add(arm); }
    const BAR = toonT('#3a2a24', '#140a06', { map: TX.steel, ts: 8, emap: TX.cracks, ecol: '#ffe8a0', eAmt: 0, rim: '#ff9a50' });
    const glow = flatM('#ff8a2a', 1.8); glow.transparent = true;
    const bar = M(new THREE.BoxGeometry(0.03, 0.26, 0.03), BAR, 0.004); g.add(bar); bar.position.set(0, 0.55, 0);
    const hot = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.18, 0.032), glow); g.add(hot); hot.position.set(0, 0.6, 0);
    g.userData.heat = (k) => { hot.visible = k > 0.02; glow.color.copy(hex('#ff5a10').lerp(hex('#fff0b0'), clamp(k, 0, 1))).multiplyScalar(0.6 + 1.6 * k); glow.opacity = clamp(k * 1.5, 0, 1); };
    g.userData.tip = () => bar.localToWorld(V3(0, 0.08, 0));
    return g;
  }
  function notebookProp() {
    const g = new THREE.Group(); scene.add(g);
    const cover = texCanvas(256, 360, (c, w, h) => { c.fillStyle = '#2a5a8a'; c.fillRect(0, 0, w, h); c.fillStyle = '#f4ecd8'; c.fillRect(30, 60, w - 60, 90); c.fillStyle = '#1a1a1a'; c.font = 'bold 30px sans-serif'; c.textAlign = 'center'; c.fillText('MATERIALS', w / 2, 98); c.fillText('TRIED', w / 2, 134);
      c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 3; c.strokeRect(10, 10, w - 20, h - 20); c.fillStyle = 'rgba(0,0,0,.2)'; for (let i = 0; i < 40; i++) c.fillRect(Math.random() * w, Math.random() * h, 3, 3); c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(w - 50, h - 50, 18, 0, 7); c.fill(); });
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.15, 0.21), [flatM('#f4ecd8'), toon('#ffffff', '#5a6a7a', { map: cover, rimAmt: 0.3 }), flatM('#f4ecd8'), flatM('#f4ecd8'), toon('#2a5a8a', '#10243a'), toon('#2a5a8a', '#10243a')]);
    b.castShadow = true; g.add(b); b.position.set(0.04, 0.0, 0.0); b.rotation.set(0, 0, Math.PI / 2);
    return g;
  }

  // pencil for writing inserts: yellow hexagonal body, ferrule, pink eraser, sharpened tip with graphite (held in a pinch: grip mode, handle = the pencil)
  function pencilProp(o = {}) {
    const g = new THREE.Group(); scene.add(g); const L = o.len ?? 0.17;
    const body = M(new THREE.CylinderGeometry(0.0055, 0.0055, L, 6), mt('pencilY', () => toon('#ffc21a', '#b86a06', { rim: '#fff4c8', rimAmt: 0.9 })), 0.0015); g.add(body); body.position.set(0, L / 2 - 0.03, 0);
    const fer = M(new THREE.CylinderGeometry(0.0058, 0.0058, 0.012, 12), mt('ferrule', () => toon('#d8dde4', '#6a7078', { rim: '#ffffff', rimAmt: 1 })), 0.001); g.add(fer); fer.position.set(0, L - 0.024, 0);
    const er = M(new THREE.CylinderGeometry(0.0055, 0.0055, 0.012, 12), mt('eraser', () => toon('#ff8a9a', '#b04050', { rim: '#ffe0e4' })), 0.001); g.add(er); er.position.set(0, L - 0.012, 0);
    const tip = M(new THREE.ConeGeometry(0.0055, 0.02, 6), mt('wood', () => toon('#f0c896', '#a07448', { rim: '#fff0d8' })), 0.0012); g.add(tip); tip.position.set(0, -0.04, 0); tip.rotation.z = Math.PI;
    const lead = M(new THREE.ConeGeometry(0.0018, 0.006, 6), mt('graphite', () => toon('#3a3a40', '#101014', { rim: '#c8c8d0' })), 0.0006); g.add(lead); lead.position.set(0, -0.0525, 0); lead.rotation.z = Math.PI;
    g.userData.tip = () => lead.localToWorld(V3(0, 0.003, 0)); g.userData.gz = 0.02; return g;
  }
  // ------------------------------------------------------------------ verbs: pose keys (character-local metres, scaled by the character) and world-target helpers
  // hands to a world point: ch.ht[side] = (t, J) => [V3, weight]; feet: ch.fo[side]
  const hold = (ch, side, f) => { ch.ht = ch.ht || {}; ch.ht[side] = f; };
  const foot = (ch, side, f) => { ch.fo = ch.fo || {}; ch.fo[side] = f; };
  const env = (t, a, b, ramp = 0.15) => ss((t - a) / ramp) * (1 - ss((t - b) / ramp));
  // count: raise a hand by the face and show 1, 2, 3 (times of each number), the other hand free
  function countKeys(base, side, times, o = {}) {
    const sd = side === 'L' ? 1 : -1, up = [0.16, sd * 0.4, 1.38 + (o.dz || 0)], k = side + 'H', c = side + 'Hc', r = side + 'Hr', f = side + 'Hf';
    const keys = [[times[0] - 0.4, base]];
    const pz = (n) => PK(base, { [k]: up, [c]: [CURL.one, CURL.two, CURL.three][n], [r]: 1.5, [f]: -0.15, ['pole' + side]: [-0.3, sd * 1, -0.6], hp: -0.05 });
    keys.push([times[0] - 0.05, PK(pz(0), { [c]: CURL.fist })]); times.forEach((tt, i) => { keys.push([tt, pz(i), 'snap']); if (i < times.length - 1) keys.push([times[i + 1] - 0.06, pz(i)]); });
    if (o.down != null) keys.push([o.down, base]);
    return keys;
  }
  // hammer at an anvil: anvil point A (world), times of the blows; right hand = hammer, left = tongs on the work
  function hammerKeys(base, blows, o = {}) {
    const G = o.hit || [0.42, -0.1, 1.0];
    const up = PK(base, { RH: o.up || [0.12, -0.24, 1.62], RHc: CURL.grip, RHa: 2.3, poleR: [-0.6, -1, 0.1], lean: base.lean + 0.02, twist: base.twist - 0.14, hp: base.hp - 0.06 });
    const hit = PK(base, { RH: G, RHc: CURL.grip, RHa: -0.15, poleR: [-0.4, -1, -0.5], lean: base.lean + 0.16, twist: base.twist + 0.06, hz: base.hz - 0.02, hp: base.hp + 0.12 });
    const keys = [[blows[0] - 0.6, PK(base, { RHc: CURL.grip, RH: [G[0] - 0.05, G[1] - 0.04, G[2] + 0.05], RHa: 0.1 })]];
    blows.forEach((tb, i) => { keys.push([tb - 0.3, up, 'out']); keys.push([tb - 0.08, PK(up, { RH: o.up ? [o.up[0] - 0.04, o.up[1], o.up[2] + 0.06] : [0.08, -0.24, 1.68], RHa: 2.5 }), 'io']); keys.push([tb, hit, 'in']); keys.push([tb + 0.12, PK(hit, { RH: [G[0] - 0.02, G[1], G[2] + 0.06], RHa: 0.05 }), 'out']); if (o.up) keys.push([tb + 0.3, PK(up, { RH: [0.16, o.up[1] - 0.14, 1.12], RHa: 0.35 }), 'io']); });
    keys.push([blows[blows.length - 1] + 0.6, PK(hit, { RH: [G[0] - 0.08, G[1] - 0.04, G[2] + 0.02], RHa: 0.2 })]);
    return keys;
  }
  // ------------------------------------------------------------------ the lava giant: Vey as 30 m of molten rock. Rock lumps on the bones, magma in the cracks and joints,
  // small human eyes near the top of the head. cool(t) 0 = molten .. 1 = black glassy basalt (steams in between). Same rig and pose keys as everyone.
  function lavaGiant(o = {}) {
    const D = Object.assign({}, DEF_D, { torso: 0.6, headR: 0.2, ua: 0.36, fa: 0.34, th: 0.38, sh: 0.36, shW: 0.22, hipW: 0.12, neck: 0.05, wk: 2, bob: 0.003, bobF: 0.35 });
    const ch = { name: 'lava_giant' + (o.id || ''), kind: 'lava_giant', spec: { ol: 0.003, humanEyes: true }, D, s: o.s ?? 16.5, keys: o.keys || [[0, P0({ hz: 0.72, lean: 0.15 })]], home: o.home || [V3(), 0],
      face: o.face || [[[0, 'normal, level, dash']], [2.1, 5.3], []], lonely: !!o.lonely, ph: 0.7, _c: new Map(), all: [], extra: [], skirts: [], dyn: [], held: {}, cool: o.cool || (() => 0), lumps: [] };
    const CR = toonT('#3a2a26', '#0c0606', { map: TX.crust, ts: 3, emap: TX.cracks, ecol: '#ff6a1a', eAmt: 1.3, rim: '#ff9a50', rimAmt: 0.85, mid: '#20140f', spec: 0.0, specCol: '#c8d8ff' });
    const JOINT = new THREE.MeshBasicMaterial({ color: hex('#ff7a20').multiplyScalar(1.6) });
    ch.mats = { CR, JOINT };
    const r = rng(o.seed || 91);
    // bone lumps: [bone, count, size (radius scale), fatness]
    const BONES = { chest: ['hip', 'neck', 6, 0.23, 1.0], pelvis: ['hip', 'hip', 3, 0.17, 1.0], uaL: ['shL', 'elL', 3, 0.11, 1], uaR: ['shR', 'elR', 3, 0.11, 1], faL: ['elL', 'wrL', 3, 0.1, 1], faR: ['elR', 'wrR', 3, 0.1, 1],
      tgL: ['hjL', 'knL', 3, 0.12, 1], tgR: ['hjR', 'knR', 3, 0.12, 1], shnL: ['knL', 'anL', 3, 0.1, 1], shnR: ['knR', 'anR', 3, 0.1, 1] };
    for (const [bn, [a, b, n, rad]] of Object.entries(BONES)) for (let i = 0; i < n; i++) {
      const limb = a !== b && bn !== 'chest', k = rad * (limb ? 0.85 + r() * 0.25 : 0.8 + r() * 0.45);
      const m = M(limb ? lumpGeo(k * (0.9 + r() * 0.2), k * (0.85 + r() * 0.2), k * (1.35 + r() * 0.3), 500 + ch.lumps.length, 0.22, 16, 11) : rockGeo(k * (1.0 + r() * 0.2), k * (1.05 + r() * 0.25), k * (0.8 + r() * 0.45), 500 + ch.lumps.length), CR, 0.003);
      ch.all.push(m); ch.lumps.push({ m, bn, a, b, limb, u: n === 1 ? 0.5 : (i + 0.5) / n, off: limb ? [(r() - 0.5) * rad * 0.3, (r() - 0.5) * rad * 0.3, 0] : [(r() - 0.5) * rad * 0.7, (r() - 0.5) * rad * 0.9, (r() - 0.5) * rad * 0.5], rot: [r() * 6, r() * 6, r() * 6], spin: r() * 6 }); }
    // shoulders, fists, feet, head, brow, crown
    const big = (bn, a, b, u, k, off, sq = [1, 1, 1], round = false) => { const m = M(round ? lumpGeo(k * sq[0], k * sq[1], k * sq[2], 900 + ch.lumps.length, 0.28, 18, 12) : rockGeo(k * sq[0], k * sq[1], k * sq[2], 900 + ch.lumps.length), CR, 0.003); ch.all.push(m); ch.lumps.push({ m, bn, a, b, u, off, rot: [r() * 6, r() * 6, r() * 6] }); return m; };
    for (const s2 of ['L', 'R']) { big('pad' + s2, 'sh' + s2, 'el' + s2, 0.0, 0.22, [0, 0, 0.05], [1.15, 1.1, 0.95]); big('trap' + s2, 'neck', 'sh' + s2, 0.55, 0.16, [0, 0, 0.06], [1.2, 1.0, 0.75]); big('fist' + s2, 'wr' + s2, 'wr' + s2, 0, 0.12, [0.06, 0, 0], [1.2, 1, 1], true);
      for (let f = 0; f < 3; f++) big('fing' + s2 + f, 'wr' + s2, 'wr' + s2, 0, 0.05, [0.14, (f - 1) * 0.06, -0.04], [1.3, 0.8, 0.8], true);
      { const m = M(lumpGeo(0.19, 0.11, 0.07, 950 + ch.lumps.length, 0.18, 18, 12).translate(0, 0, 0), CR, 0.003); { const pa = m.geometry.attributes.position; for (let q = 0; q < pa.count; q++) if (pa.getZ(q) < -0.02) pa.setZ(q, -0.02 - (pa.getZ(q) + 0.02) * 0.15); m.geometry.computeVertexNormals(); }
        ch.all.push(m); ch.lumps.push({ m, bn: 'foot' + s2, a: 'an' + s2, b: 'an' + s2, u: 0, off: [0.07, 0, -0.035], sole: true });
        for (let f = 0; f < 3; f++) big('toe' + s2 + f, 'an' + s2, 'an' + s2, 0, 0.045, [0.22, (f - 1) * 0.06, -0.06], [1.2, 0.9, 0.7], true); } }
    ch.head = big('head', 'hc', 'hc', 0, D.headR * 1.2, [-0.03, 0, 0.01], [0.95, 1.12, 1.0]);
    big('brow', 'hc', 'hc', 0, 0.12, [0.13, 0, 0.115], [0.5, 1.9, 0.38]); big('jaw', 'hc', 'hc', 0, 0.16, [0.05, 0, -0.13], [0.85, 1.6, 0.6]);
    // magma joints glowing between the rocks
    ch.joints = ['shL', 'shR', 'elL', 'elR', 'knL', 'knR', 'hjL', 'hjR', 'neck', 'wrL', 'wrR', 'anL', 'anR'].map(j => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), JOINT); scene.add(m); ch.all.push(m); return [j, m]; });
    // the light the magma throws on the set
    ch.light = new THREE.PointLight(hex('#ff6a20'), 600, 120, 1.6); scene.add(ch.light); ch.light2 = new THREE.PointLight(hex('#ff4a10'), 250, 60, 1.6); scene.add(ch.light2);
    ch.faceM = new THREE.Mesh(new THREE.BufferGeometry(), FM); scene.add(ch.faceM); ch.all.push(ch.faceM);
    return ch;
  }
  function poseGiant(ch, t) {
    const J = rigC(ch, t), s = J.s, c = clamp(ch.cool(t), 0, 1);
    const P2 = n => n === 'hip' ? J.hip : n === 'neck' ? J.neck : n === 'hc' ? J.hc : J[n];
    for (const L of ch.lumps) { const a = P2(L.a), b = P2(L.b), M2 = L.bn === 'head' || L.bn.startsWith('brow') || L.bn.startsWith('jaw') || L.bn.startsWith('crown') ? J.Mh : L.bn === 'chest' ? J.Mc : L.bn === 'pelvis' ? J.Mp : J.Mc;
      const p = a.clone().lerp(b, L.u); let off = ap(M2, L.off[0] * s, L.off[1] * s, L.off[2] * s);
      if (L.bn.startsWith('fist') || L.bn.startsWith('fing') || L.bn.startsWith('foot') || L.bn.startsWith('toe')) { const sd = L.bn.includes('L') ? 'L' : 'R'; const d = (L.bn.startsWith('foot') || L.bn.startsWith('toe')) ? J.fdir.clone() : J['wr' + sd].clone().sub(J['el' + sd]).normalize(); const side = ap(J.Mc, 0, 1, 0); const up = d.clone().cross(side).normalize().negate();
        off = d.clone().multiplyScalar(L.off[0] * s).addScaledVector(side, L.off[1] * s).addScaledVector(up, L.off[2] * s); }
      if (L.bn === 'chest') off.add(ap(J.Mc, 0, 0, 0)); if (L.bn === 'pelvis') off.add(ap(J.Mp, 0, 0, 0.02 * s));
      L.m.position.copy(p).add(off); L.m.scale.setScalar(s);
      if (L.limb) { const bd = b.clone().sub(a).normalize(); L.m.quaternion.setFromUnitVectors(ZUP, bd); L.m.rotateZ(L.spin); }
      else if (L.sole) { const fd = J.fdir.clone(), sdv = V3(0, 0, 1).cross(fd).normalize(); L.m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(fd, sdv, fd.clone().cross(sdv).normalize())); }
      else L.m.rotation.set(...L.rot); }
    for (const [j, m] of ch.joints) { m.position.copy(P2(j)); m.scale.setScalar(s * 0.075 * (1 - c * 0.7) * (j === 'neck' ? 1.3 : 1)); m.visible = c < 0.97; }
    // cooling: magma fades, the crust turns to glassy black basalt with a cool rim and a glint
    const U = ch.mats.CR.userData.U; U.uEAmt.value = 1.35 * (1 - c) ** 1.4 * (0.9 + 0.1 * Math.sin(t * 7)); U.uBase.value.copy(hex('#3a2a26').lerp(hex('#16181e'), c)); U.uShade.value.copy(hex('#0c0606').lerp(hex('#040406'), c)); U.uRim.value.copy(hex('#ff9a50').lerp(hex('#7a90c8'), c)); U.uRimAmt.value = 0.85 - c * 0.25; U.uSpec.value = c * 0.1;
    ch.mats.JOINT.color.copy(hex('#ff7a20').lerp(hex('#ff3a10'), c)).multiplyScalar(1.6 * (1 - c * 0.8));
    ch.light.position.copy(J.neck).add(ap(J.Mc, 0.3 * s, 0, -0.2 * s)); ch.light.intensity = 600 * (1 - c) * (0.92 + 0.08 * Math.sin(t * 11));
    ch.light2.position.copy(J.hip).add(ap(J.Mp, 0.25 * s, 0, 0)); ch.light2.intensity = 250 * (1 - c);
    // eyes: small human eyes in dark hollows, near the top of the head; the mouth a glowing crack
    const F = new Face(), G2 = faceAt(ch.face, t), mc0 = c > 0.6 ? 1 : 15;
    const LON = ch.lonely;   // o.lonely (c01 critic): small eyes in dark hollows under a heavy brow, inner brow ends up, mouth crack turned down (not goggles, not a smile)
    for (const sd of [-1, 1]) { F.fan(ell(sd * 0.074, 0.02, 0.0468, 0.0506, 18), LON ? 1 : mc0, 0.0025); F.fan(ell(sd * 0.074, 0.02, 0.045, 0.049, 18), 1, 0.003); if (LON) F.stroke([[sd * 0.02, 0.098], [sd * 0.07, 0.083], [sd * 0.125, 0.07]], 0.016, 0.01, mc0, 0.0042); eyeHuman(F, sd, Object.assign({}, G2, { open: G2.open * 0.9, lid: G2.lid > 0.9 ? G2.lid : Math.min(G2.lid, 0.5) }), t); }   // a glowing rim round each socket so both eyes read in the wides
    const nEye = F.vs.length, op = G2.mouth === 'o' ? 0.03 : 0.009, mc = c > 0.6 ? 1 : 15, mz = -0.07;
    const top = [[-0.07, mz + 0.002], [-0.047, mz - 0.002], [-0.023, mz + 0.003], [0, mz - 0.001], [0.023, mz + 0.003], [0.047, mz - 0.002], [0.07, mz + 0.002]];   // a level crack (calm), not a grin
    if (LON) for (const q of top) q[1] -= 0.022 * (Math.abs(q[0]) / 0.07) ** 1.5;   // the crack's corners droop: a sad mouth
    F.fan(top.concat(top.slice().reverse().map(([u, v], i) => [u, v - op * Math.sin(Math.PI * (1 - i / 6)) - 0.006])), mc, 0.004);
    // shrink the features and lift them toward the crown, then put them back on the sphere
    setGeo(ch.faceM, F.vs.map((v, i) => { if (i >= nEye) return v; const rr = v.length(), k = LON ? 0.52 : 0.78, y = v.y * k, z = (v.z - 0.06) * k + 0.03; return V3(Math.sqrt(Math.max(rr * rr - y * y - z * z, 0)), y, z); }), F.fs, F.mi);
    ch.faceM.position.copy(J.hc); ch.faceM.quaternion.setFromRotationMatrix(J.Mh); ch.faceM.scale.setScalar(s * ch.D.headR * 1.34 / R_HEAD);
    return J;
  }
  // contact: move a hand until pointFn() (a fist centre, a tool face, a tool tip) sits on target; w blends it in (0..1). Poses the character.
  function fit(ch, sn, t, target, pointFn, w = 1, iters = 3) {
    ch.hoffV = ch._hoffT === t ? (ch.hoffV || {}) : {}; ch._hoffT = t; const acc = V3();
    const PO = ch.kind === 'lava_giant' ? poseGiant : pose;   // the giant too (ch-e request)
    for (let i = 0; i < iters; i++) { ch.hoffV[sn] = acc.clone(); ch._c.clear(); PO(ch, t); acc.add(target.clone().sub(pointFn())); }
    ch.hoffV[sn] = acc.multiplyScalar(w); ch._c.clear(); return PO(ch, t);
  }
  const fistAt = (ch, sn) => () => { const f = ch.hands[sn].frame, k = ch.hands[sn].palm.scale.x; return f.Wr.clone().addScaledVector(f.d, 0.07 * k).addScaledVector(f.n, 0.035 * k); };
  const palmAt = (ch, sn) => () => ch.hands[sn].palm.position.clone();
  const giantFistAt = (ch, sn) => () => ch.lumps.find(L => L.bn === 'fist' + sn).m.position.clone();
  // motion QA (docs/MOTION_RULES.md §2) for cast characters: call once at load, it prints to the render log
  function qa(chars, t0, t1, pre = null, fps = 30) {   // chars: [ch, ...] or [[ch, t0, t1], ...]; pre(t) sets up the shot (e.g. Kirito's home) before each frame
    const out = [];
    for (const it of chars) { const [ch, a, b] = Array.isArray(it) ? it : [it, t0, t1]; let prev = null;
      for (let f = Math.round(a * fps); f < Math.round(b * fps); f++) { const t = f / fps; if (pre) pre(t); ch._c.clear(); const J = rigC(ch, t), s = J.s, D = ch.D;
        for (const sn of ['L', 'R']) { const reach = J['tg' + sn].distanceTo(J['sh' + sn]) / ((D.ua + D.fa) * s); if (reach > 1.1) out.push(`OVERREACH ${ch.name} ${sn} t=${t.toFixed(2)} ${(reach).toFixed(2)}x arm`);
          const hd = J['wr' + sn].distanceTo(J.hc) / (D.headR * s); if (hd < 0.9) out.push(`HAND_IN_HEAD ${ch.name} ${sn} t=${t.toFixed(2)}`);
          const leg = J['ft' + sn].distanceTo(J['hj' + sn]) / ((D.th + D.sh) * s); if (leg > 1.04) out.push(`LEG_STRETCH ${ch.name} ${sn} t=${t.toFixed(2)} ${leg.toFixed(2)}`);
          if (prev && !(ch.fo && ch.fo[sn])) { const mv = P2 => { const st = P2['_step' + sn]; return st && (st[0][0] !== st[1][0] || st[0][1] !== st[1][1]); }, moving = mv(J.p) || mv(prev.p); const d = J['ft' + sn].distanceTo(prev['ft' + sn]); if (!moving && J.p.air < 0.01 && d > 0.006 * s && d < 0.15 * s && prev.p.air < 0.01)   /* a jump > 15 cm is a cut (new home), not a slide */ out.push(`FOOT_SLIDE ${ch.name} ${sn} t=${t.toFixed(2)} ${(d * 100).toFixed(1)}cm`); } }
        { const P = [J.hc.clone().add(ap(J.Mh, 0.25 * s, 0, 0)), J.wrL, J.wrR].map(v => v.clone()); if (!prev || !ch._anc || P.some((v, i) => v.distanceTo(ch._anc[i]) > 0.015 * s)) { ch._anc = P; ch._ancT = t; } else if (t - ch._ancT > 1.5 && !ch._still) { out.push(`STILL ${ch.who || ch.name} t=${ch._ancT.toFixed(2)}..${t.toFixed(2)}`); ch._still = true; } }
        prev = J; }
      ch._anc = null; ch._still = false; ch._c.clear(); }
    const uniq = [], seen = new Map(); for (const l of out) { const k = l.split(' t=')[0]; seen.set(k, (seen.get(k) || 0) + 1); if (seen.get(k) === 1) uniq.push(l); }
    for (let i = 0; i < uniq.length; i++) { const k = uniq[i].split(' t=')[0]; if (seen.get(k) > 1) uniq[i] += ` (+${seen.get(k) - 1} frames)`; }
    console.log(uniq.length ? 'QA:\n' + uniq.join('\n') : 'QA: NO PROBLEMS FOUND'); return uniq;
  }
  return { lipAt, fit, fistAt, giantFistAt, palmAt, qa, lavaGiant, poseGiant, toonT, TX, person, townsfolk, umbrella, pose, rigC, poseHand, makeHand, handVisible, CURL, faceWords, faceAt, mouthX, eyeHuman, tears, skirt, skirtVF, attach, hairCap, CAST, MATS, P0, PK, walkKeys, lumpGeo, frameQ, FM, SKIN, LEATHER, CONC,
    hammerProp, tongsProp, notebookProp, pencilProp, hold, foot, env, countKeys, hammerKeys };
}

