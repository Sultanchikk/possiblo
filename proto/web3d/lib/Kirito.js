import * as THREE from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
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
function castKit(E) {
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


export function createKirito(){
// web3d core: renderer, cel materials, ink outlines, geometry, characters (makeChar), IK, rig, faces, posing, camera, post canvases.
// Built into every scene page by render3d.mjs (core + scenes/<name>.js). Scenes ASSIGN the defaults below, they never redeclare them.

const W = 840, H = 1400, FPS = 30;
let DUR = 10.0;   // a scene sets its own length: DUR = 42.5;
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (x, a, b) => x < a ? a : x > b ? b : x, lerp = (a, b, u) => a + (b - a) * u;
const ss = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
const hex = h => new THREE.Color(h);

// ---------------------------------------------------------------- renderer + 2D output
const scene=new THREE.Group()
const cam = new THREE.PerspectiveCamera(40, W / H, 0.08, 200); cam.up.set(0, 0, 1);

// ---------------------------------------------------------------- materials: cel (base/mid/shade by light) + lit-side rim, ink hull
function toon(base, shade, o = {}) {
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff, map: o.map || null });
  const U = { uBase: { value: hex(base) }, uShade: { value: hex(shade) }, uMid: { value: hex(o.mid || shade) }, uHasMid: { value: o.mid ? 1 : 0 },
    uRim: { value: hex(o.rim || '#ffd9a8') }, uRimAmt: { value: o.rimAmt ?? 0.8 }, uStep: { value: o.step ?? 0.3 } };
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.fragmentShader = 'uniform vec3 uBase, uShade, uMid, uRim; uniform float uHasMid, uRimAmt, uStep;\n' + sh.fragmentShader.replace('#include <opaque_fragment>', `
      float lum0 = max(dot(diffuseColor.rgb, vec3(0.3333)), 0.04);
      float lf = dot(outgoingLight, vec3(0.3333)) * 3.14159 / lum0;
      float aa = fwidth(lf) * 1.5, kB = smoothstep(uStep - aa, uStep + aa, lf), kM = smoothstep(uStep * 0.4 - aa, uStep * 0.4 + aa, lf);   // 1-2 px anti-aliased cel steps (bx-fx request 5)
      vec3 cc = mix(uHasMid > 0.5 ? mix(uShade, uMid, kM) : uShade, uBase, kB);
      cc *= diffuseColor.rgb;
      #ifdef FLAT_SHADED
      vec3 nrmF = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));   // geometry without normals: three.js compiles it flat-shaded, no vNormal
      #else
      vec3 nrmF = normalize(vNormal);
      #endif
      float fr = 1.0 - abs(dot(nrmF, normalize(vViewPosition)));
      cc = mix(cc, uRim, step(0.62, fr) * step(uStep * 0.8, lf) * uRimAmt);
      outgoingLight = cc;
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'toon';
  m.userData.U = U;   // palette, readable by scenes (e.g. material swaps)
  return m;
}
const flatM = (c, k = 1) => new THREE.MeshBasicMaterial({ color: hex(c).multiplyScalar(k) });
const INKC = hex('#0c0712');
function inkMat(w) {
  return new THREE.ShaderMaterial({
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { w: { value: w }, ink: { value: INKC } }]), fog: true, side: THREE.BackSide,
    vertexShader: `uniform float w;\n#include <fog_pars_vertex>\nvoid main(){ vec4 p = vec4(position + normal * w, 1.0);\n#ifdef USE_INSTANCING\n p = instanceMatrix * p;\n#endif\n vec4 mvPosition = modelViewMatrix * p; gl_Position = projectionMatrix * mvPosition;\n#include <fog_vertex>\n}`,
    fragmentShader: `uniform vec3 ink;\n#include <fog_pars_fragment>\nvoid main(){ gl_FragColor = vec4(ink, 1.0);\n#include <colorspace_fragment>\n#include <fog_fragment>\n}`,
  });
}
// a mesh with an ink hull sharing its geometry
function M(geo, mat, ol = 0.011, shadow = true) {
  const m = new THREE.Mesh(geo, mat); m.castShadow = shadow; m.receiveShadow = true; m.matrixAutoUpdate = true;
  if (ol > 0) { const h = new THREE.Mesh(geo, inkMat(ol)); m.add(h); }
  scene.add(m); return m;
}

// ---------------------------------------------------------------- geometry builders (Z axis = length)
function geo(vs, fs) {
  const g2 = new THREE.BufferGeometry(); const p = new Float32Array(vs.length * 3); vs.forEach((v, i) => { p[i * 3] = v.x; p[i * 3 + 1] = v.y; p[i * 3 + 2] = v.z; });
  const idx = []; for (const f of fs) { idx.push(f[0], f[1], f[2]); if (f.length === 4) idx.push(f[0], f[2], f[3]); }
  g2.setAttribute('position', new THREE.BufferAttribute(p, 3)); g2.setIndex(idx); g2.computeVertexNormals(); return g2;
}
function setGeo(mesh, vs, fs, mi) {
  const G = mesh.geometry; const p = new Float32Array(vs.length * 3); vs.forEach((v, i) => { p[i * 3] = v.x; p[i * 3 + 1] = v.y; p[i * 3 + 2] = v.z; });
  let order = fs.map((f, i) => i); if (mi) order.sort((a, b) => mi[a] - mi[b]);
  const idx = []; G.clearGroups(); let start = 0, cur = null;
  for (const i of order) {
    const f = fs[i], m = mi ? mi[i] : 0;
    if (mi && m !== cur) { if (cur !== null) G.addGroup(start, idx.length - start, cur); cur = m; start = idx.length; }
    idx.push(f[0], f[1], f[2]); if (f.length === 4) idx.push(f[0], f[2], f[3]);
  }
  if (mi && cur !== null) G.addGroup(start, idx.length - start, cur);
  G.setAttribute('position', new THREE.BufferAttribute(p, 3)); G.setIndex(idx); G.computeVertexNormals(); G.computeBoundingSphere();
  mesh.visible = fs.length > 0;
}
function capsuleGeo(L, r0, r1, seg = 18, cap = 6) {
  const vs = [V3(0, 0, -r0)], fs = [], rings = [];
  for (let i = 1; i <= cap; i++) { const a = -Math.PI / 2 + Math.PI / 2 * i / cap; rings.push([r0 * Math.cos(a), r0 * Math.sin(a)]); }
  for (let i = 1; i <= cap; i++) { const a = Math.PI / 2 * i / cap; rings.push([r1 * Math.cos(a), L + r1 * Math.sin(a)]); }
  const nr = rings.length - 1;
  for (let k = 0; k < nr; k++) for (let j = 0; j < seg; j++) { const b = 2 * Math.PI * j / seg; vs.push(V3(rings[k][0] * Math.cos(b), rings[k][0] * Math.sin(b), rings[k][1])); }
  const top = vs.length; vs.push(V3(0, 0, L + r1));
  for (let j = 0; j < seg; j++) fs.push([0, 1 + (j + 1) % seg, 1 + j]);
  for (let k = 0; k < nr - 1; k++) for (let j = 0; j < seg; j++) { const a = 1 + k * seg + j, b = 1 + k * seg + (j + 1) % seg; fs.push([a, b, b + seg, a + seg]); }
  for (let j = 0; j < seg; j++) fs.push([1 + (nr - 1) * seg + j, 1 + (nr - 1) * seg + (j + 1) % seg, top]);
  return [vs, fs];
}
function ellipGeo(a, b, c, seg = 28, rings = 16, squash = null, off = [0, 0, 0]) {
  const vs = [V3(off[0], off[1], off[2] - c)], fs = [];
  for (let i = 1; i < rings; i++) { const th = -Math.PI / 2 + Math.PI * i / rings;
    for (let j = 0; j < seg; j++) { const ph = 2 * Math.PI * j / seg; let x = a * Math.cos(th) * Math.cos(ph), y = b * Math.cos(th) * Math.sin(ph), z = c * Math.sin(th); if (squash) [x, y, z] = squash(x, y, z); vs.push(V3(x + off[0], y + off[1], z + off[2])); } }
  const top = vs.length; vs.push(V3(off[0], off[1], off[2] + c));
  for (let j = 0; j < seg; j++) fs.push([0, 1 + (j + 1) % seg, 1 + j]);
  for (let i = 0; i < rings - 2; i++) for (let j = 0; j < seg; j++) { const p = 1 + i * seg + j, q = 1 + i * seg + (j + 1) % seg; fs.push([p, q, q + seg, p + seg]); }
  for (let j = 0; j < seg; j++) fs.push([1 + (rings - 2) * seg + j, 1 + (rings - 2) * seg + (j + 1) % seg, top]);
  return [vs, fs];
}
function tubeGeo(pts, r, seg = 10, rf = null) {
  const vs = [], fs = [], n = pts.length;
  for (let i = 0; i < n; i++) {
    const d = pts[Math.min(i + 1, n - 1)].clone().sub(pts[Math.max(i - 1, 0)]).normalize();
    const a = Math.abs(d.z) < 0.9 ? V3(0, 0, 1).cross(d).normalize() : V3(1, 0, 0).cross(d).normalize(), b = d.clone().cross(a);
    const rr = r * (rf ? rf(i / (n - 1)) : 1);
    for (let j = 0; j < seg; j++) { const an = 2 * Math.PI * j / seg; vs.push(pts[i].clone().addScaledVector(a, Math.cos(an) * rr).addScaledVector(b, Math.sin(an) * rr)); }
  }
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < seg; j++) { const p0 = i * seg + j, p1 = i * seg + (j + 1) % seg; fs.push([p0, p1, p1 + seg, p0 + seg]); }
  const c0 = vs.length; vs.push(pts[0].clone()); const c1 = vs.length; vs.push(pts[n - 1].clone());
  for (let j = 0; j < seg; j++) { fs.push([c0, (j + 1) % seg, j]); fs.push([(n - 1) * seg + j, (n - 1) * seg + (j + 1) % seg, c1]); }
  return [vs, fs];
}
const ZUP = V3(0, 0, 1);
function segPlace(ob, a, b) { const d = b.clone().sub(a).normalize(); ob.position.copy(a); ob.quaternion.setFromUnitVectors(ZUP, d); }
function place(ob, pos, R) { ob.position.copy(pos); ob.quaternion.setFromRotationMatrix(R); }
// rotation helpers (Matrix4 used as 3x3)
const Rz = a => new THREE.Matrix4().makeRotationZ(a), Ry = a => new THREE.Matrix4().makeRotationY(a), Rx = a => new THREE.Matrix4().makeRotationX(a);
const mul = (...ms) => ms.reduce((A, B) => A.clone().multiply(B));
const ap = (R, x, y, z) => V3(x, y, z).applyMatrix4(R);

// ---------------------------------------------------------------- characters
const R_HEAD = 0.215;
const DIM = { torso: 0.5, neck: 0.07, shW: 0.15, hipW: 0.085, ua: 0.29, fa: 0.28, th: 0.4, sh: 0.4, ank: 0.075 };
const FACE_MATS = [flatM('#f6f1ea'), flatM('#07040a'), flatM('#3d0f1d'), flatM('#ff7896'), flatM('#8fd4ff'), flatM('#f39ab8'), flatM('#ffd23f'), flatM('#ff3a4a'), flatM('#6a5a86'), flatM('#cfc6bc')];
// Kirito's hands (absorb_touch, user 2026-12-11): a real hand under his white glove. Palm, 4 fingers of 2 bones, a thumb of 2, nails (bare only), a glove cuff (gloved only).
// Every part lives in ch.o (gl = palm, th/th2 = thumb, f<i>a/f<i>b = fingers, nl<i> = nails, gcf = cuff) so material swaps reach it. setBare(ch, 'L'|'R', bool).
const FING = [[0.037, 0.05, 0.036, 0.0165], [0.0125, 0.055, 0.04, 0.0175], [-0.0125, 0.051, 0.037, 0.0168], [-0.036, 0.04, 0.03, 0.015]];   // [across, bone 1, bone 2, radius]
function buildHand(o, s, GL, SKIN, C, E) {
  const keep = (k, m) => { o[k] = m; m.userData.mats = { glove: m.material, bare: SKIN }; };
  keep('gl' + s, E(0.06, 0.064, 0.03, GL, 0.009, (x, y, z) => [x, y, z * (x < 0 ? 1 : 0.85)], [0, 0, 0]));
  FING.forEach(([, a, b, r], i) => { keep('f' + i + 'a' + s, C(a, r, r * 0.95, GL, 0.007)); keep('f' + i + 'b' + s, C(b, r * 0.95, r * 0.88, GL, 0.007)); });
  keep('th' + s, C(0.036, 0.019, 0.018, GL, 0.007)); keep('th2' + s, C(0.032, 0.018, 0.016, GL, 0.007));
  const NAIL = toon('#6a5a86', '#2a2238', { rim: '#e8dcff', rimAmt: 0.8 });
  FING.forEach(([, , , r], i) => { o['nl' + i + s] = E(r * 0.72, r * 0.62, r * 0.25, NAIL, 0.002, null, [0, 0, 0], 14, 8); o['nl' + i + s].visible = false; });
  o['gcf' + s] = C(0.03, 0.068, 0.062, GL, 0.008);
}
function setBare(ch, s, bare) {
  const o = ch.o; o['gl' + s].userData.bare = bare;
  for (const k in o) { const m = o[k]; if (m && m.userData && m.userData.mats && k.endsWith(s) && /^(gl|th|th2|f\da|f\db)[LR]$/.test(k)) m.material = m.userData.mats[bare ? 'bare' : 'glove']; }
  for (let i = 0; i < 4; i++) if (o['nl' + i + s]) o['nl' + i + s].visible = bare;
  if (o['gcf' + s]) o['gcf' + s].visible = !bare;
}
// Show or hide a whole character without undoing the hand state: bare hands keep nails and no cuff, the smear stays per-frame, K_BAND holds (ch-f request 2)
function kirVisible(ch, v) {
  for (const k in ch.o) { const m = ch.o[k]; if (m && m.isObject3D) m.visible = v; }
  if (!v) return; if (ch.o.smear) ch.o.smear.visible = false;
  for (const s of ['L', 'R']) if (ch.o['gl' + s] && ch.o['gl' + s].userData.bare !== undefined) setBare(ch, s, !!ch.o['gl' + s].userData.bare);
  if (ch.who === 'K' && !K_BAND) for (const n of ['band', 'tail1', 'tail2']) if (ch.o[n]) ch.o[n].visible = false;
}
function poseHand(o, s, sd, J, d) {
  const p = J.p, curl = p['c' + s], ix = p['ix' + s], pr = p['pr' + s] || 0, wr = J['wr' + s];
  // basis: X along the forearm, Z = back of the hand (out from the body), Y = thumb side; pronation turns the palm about X
  const X = d.clone(); let Z = ap(J.Mc, 0, sd, 0); Z.addScaledVector(X, -Z.dot(X)); if (Z.lengthSq() < 1e-4) Z = ap(J.Mc, 0, 0, 1).addScaledVector(X, -ap(J.Mc, 0, 0, 1).dot(X)); Z.normalize();
  Z.applyAxisAngle(X, -pr * sd);
  const pu = p['pu' + s] || 0; if (pu > 0) { const Zd = V3(0, 0, -1).addScaledVector(X, X.z); if (Zd.lengthSq() > 1e-4) Z.lerp(Zd.normalize(), pu).normalize(); }   // palm up (0..1): back of the hand to the floor (ch-c request 2)
  let Y = Z.clone().cross(X).multiplyScalar(-sd).normalize();
  const wf = p['wf' + s] || 0; if (wf) { const X2 = X.clone().multiplyScalar(Math.cos(wf)).addScaledVector(Z, -Math.sin(wf)); Z.copy(Z.clone().multiplyScalar(Math.cos(wf)).addScaledVector(X, Math.sin(wf))); X.copy(X2); }
  const pc = wr.clone().addScaledVector(X, 0.045);
  o['gl' + s].position.copy(pc); o['gl' + s].quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z));
  const bare = !!o['gl' + s].userData.bare, g = bare ? 1 : 1.06;
  FING.forEach(([y0, a, b, r], i) => {
    const c = i === 0 ? curl * (1 - ix) : curl, k1 = c * 1.15, k2 = c * 2.0;
    const p0 = pc.clone().addScaledVector(X, 0.046).addScaledVector(Y, y0 * g * (1 + 0.15 * (1 - curl))).addScaledVector(Z, 0.004);
    const d1 = X.clone().multiplyScalar(Math.cos(k1)).addScaledVector(Z, -Math.sin(k1)).addScaledVector(Y, y0 * (1 - curl) * 1.2).normalize();
    const p1 = p0.clone().addScaledVector(d1, a * g); segPlace(o['f' + i + 'a' + s], p0, p1);
    const d2 = X.clone().multiplyScalar(Math.cos(k1 + k2)).addScaledVector(Z, -Math.sin(k1 + k2)).addScaledVector(Y, y0 * (1 - curl) * 1.2).normalize();
    const p2 = p1.clone().addScaledVector(d2, b * g); segPlace(o['f' + i + 'b' + s], p1, p2);
    const nl = o['nl' + i + s]; if (nl) { const nz = Z.clone().multiplyScalar(Math.cos(k1 + k2)).addScaledVector(X, Math.sin(k1 + k2)).normalize();
      nl.position.copy(p2.clone().addScaledVector(d2, -r * 0.55).addScaledVector(nz, r * 0.78)); nl.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(d2, nz.clone().cross(d2).normalize(), nz)); }
  });
  const tb = pc.clone().addScaledVector(Y, 0.042).addScaledVector(X, -0.012).addScaledVector(Z, -0.012);
  const tk0 = clamp((curl - 0.65) / 0.27, 0, 1), tk = tk0 * tk0 * (3 - 2 * tk0); // a tight fist tucks the thumb across the curled fingers (else a pointing hand reads as a V)
  const t1d = X.clone().multiplyScalar(0.55 + 0.2 * tk).addScaledVector(Y, 0.75 - 0.35 * curl - 0.45 * tk).addScaledVector(Z, -0.2 - 0.55 * curl - 0.35 * tk).normalize(), t1 = tb.clone().addScaledVector(t1d, 0.036);
  segPlace(o['th' + s], tb, t1);
  const t2d = X.clone().multiplyScalar(0.85).addScaledVector(Y, 0.3 - 0.45 * curl - 0.7 * tk).addScaledVector(Z, -0.25 - 0.5 * curl - 0.2 * tk).normalize(); segPlace(o['th2' + s], t1, t1.clone().addScaledVector(t2d, 0.032));
  segPlace(o['gcf' + s], wr.clone().addScaledVector(X, -0.035), wr.clone().addScaledVector(X, -0.005));
}
function makeChar(who) {
  const o = {};
  const HEAD = toon('#1d1628', '#0b0810', { rim: '#d8c8ff', rimAmt: 0.9 }), SKIN = toon('#1d1628', '#0b0810', { rim: '#c9b8ff', rimAmt: 0.9 });
  let TOP, TOPD, PANT, GL, SHOE, CUFF, rA, rL;
  if (who === 'K') {
    TOP = toon('#7b52dc', '#47289a', { rim: '#ffd2a0', rimAmt: 0.9, mid: '#5e3bb6' }); TOPD = toon('#5b36b0', '#331a72', { rim: '#ffd2a0', rimAmt: 0.7 });
    PANT = toon('#3d4766', '#1f2638', { rim: '#ffd2a0', rimAmt: 0.7 }); GL = toon('#f4f1f8', '#a9a2c4', { rim: '#ffe8c8', rimAmt: 0.5 });
    SHOE = toon('#f4f1f8', '#a29bb8', { rimAmt: 0.3 }); CUFF = toon('#5b36b0', '#331a72', { rimAmt: 0.4 }); rA = 0.056; rL = 0.064;
  } else if (who === 'C') {
    TOP = toon('#2f6a58', '#16362e', { rim: '#ffd8a8', rimAmt: 0.8, mid: '#245246' }); TOPD = toon('#25564a', '#102a24', { rim: '#ffd8a8', rimAmt: 0.6 });
    PANT = toon('#4a4a58', '#1e1e28', { rim: '#ffd8a8', rimAmt: 0.6 }); GL = SKIN; SHOE = toon('#e8e2d8', '#8a8478', { rimAmt: 0.3 }); CUFF = toon('#f2ede6', '#a8a094', { rimAmt: 0.3 }); rA = 0.05; rL = 0.06;
  } else if (who === 'R') {
    TOP = toon('#d9deea', '#8a92ac', { rim: '#ffe8d0', rimAmt: 0.6, mid: '#b4bbcf' }); TOPD = toon('#b8c0d4', '#6a7290', { rimAmt: 0.4 });
    PANT = toon('#22242e', '#0c0d12', { rim: '#c8c0ff', rimAmt: 0.7 }); GL = SKIN; SHOE = toon('#141218', '#050406', { rim: '#c8c0ff', rimAmt: 0.6 }); CUFF = TOP; rA = 0.048; rL = 0.058;
  } else {
    TOP = toon('#26202e', '#0d0a12', { rim: '#ff7a6a', rimAmt: 1.0 }); TOPD = toon('#18131d', '#08060a', { rim: '#ff7a6a', rimAmt: 0.8 });
    PANT = toon('#b01c2c', '#5e0a14', { rim: '#ffc0a8', rimAmt: 0.8 }); GL = toon('#d8222e', '#70101a', { rim: '#ffd8c8', rimAmt: 0.8 });
    SHOE = toon('#1a1620', '#0a080d', { rim: '#ff8a7a', rimAmt: 0.8 }); CUFF = toon('#f2ede6', '#b8b0a4', { rimAmt: 0.3 }); rA = 0.05; rL = 0.06;
  }
  const E = (a, b, c, mat, ol, sq, off, seg, rings) => M(geo(...ellipGeo(a, b, c, seg || 28, rings || 16, sq, off)), mat, ol);
  const C = (L, r0, r1, mat, ol = 0.011) => M(geo(...capsuleGeo(L, r0, r1)), mat, ol);
  o.head = E(R_HEAD, R_HEAD, R_HEAD, HEAD, 0.013, null, [0, 0, 0], 40, 24);
  o.neck = C(DIM.neck + 0.06, 0.03, 0.03, SKIN, 0.008);
  o.chest = E(0.125, 0.175, 0.27, TOP, 0.012, (x, y, z) => [x, y * (0.86 + 0.14 * (z + 0.27) / 0.54), z], [0, 0, 0.25]);
  o.pelvis = E(0.115, 0.15, 0.11, who === 'D' ? PANT : TOPD, 0.011);
  o.hood = E(0.09, 0.15, 0.08, TOPD, 0.009);
  for (const s of ['L', 'R']) {
    o['ua' + s] = C(DIM.ua, rA * 1.05, rA, TOP); o['fa' + s] = C(DIM.fa - 0.05, rA * 0.95, rA * 0.88, TOP);
    o['cuff' + s] = C(0.03, rA * 0.98, rA * 0.98, CUFF, 0.006);
    if (who === 'R' || who === 'C') { o['gl' + s] = E(0.045, 0.04, 0.05, GL, 0.008, null, [0, 0, 0.03]); o['th' + s] = E(0.015, 0.015, 0.02, GL, 0.004); }
    else if (who === 'K') buildHand(o, s, GL, SKIN, C, E);
    else { o['gl' + s] = E(0.082, 0.075, 0.09, GL, 0.011, null, [0, 0, 0.075]); o['th' + s] = E(0.03, 0.03, 0.045, GL, 0.007); }
    o['sole' + s] = E(0.135, 0.062, 0.017, who === 'D' ? toon('#e8283a', '#7a0a14', { rimAmt: 0.3 }) : toon('#f6f4fa', '#a9a2bb', { rimAmt: 0.2 }), 0.006, null, [0.05, 0, -0.078]);
    o['tg' + s] = C(DIM.th, rL * 1.08, rL, PANT); o['sh' + s] = C(DIM.sh, rL, rL * 0.85, PANT);
    o['ft' + s] = E(0.13, 0.058, 0.05, SHOE, 0.01, (x, y, z) => [x, y, z < 0 ? z : z * (0.8 - 0.4 * x / 0.13)], [0.05, 0, -0.035]);
  }
  let tailM = null;
  if (who === 'C') {
    const CAP = toon('#c8283a', '#5a0a14', { rim: '#ffd8a8', rimAmt: 0.8 });
    o.cap = E(R_HEAD * 1.05, R_HEAD * 1.05, R_HEAD * 0.8, CAP, 0.01, (x, y, z) => [x, y, Math.max(z, -0.02)]);
    o.brim = E(0.13, 0.15, 0.014, CAP, 0.006);
    o.whistle = C(0.05, 0.016, 0.016, toon('#d8d4dc', '#6a6470', { rim: '#ffffff' }), 0.004);
    for (const s of ['L', 'R']) o['strp' + s] = C(DIM.ua + DIM.fa - 0.05, 0.009, 0.009, flatM('#f2ede6'), 0);
  } else if (who === 'R') {
    o.bow = E(0.03, 0.05, 0.022, toon('#141218', '#050406', { rim: '#c8c0ff' }), 0.004);
    for (const s of ['L', 'R']) o['strp' + s] = C(0.4, 0.01, 0.01, flatM('#2a2c38'), 0);
  } else if (who === 'K') {
    o.hem = E(0.119, 0.156, 0.042, TOPD, 0.008);
    const star = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 0.016 : 0.038; i ? star.lineTo(Math.cos(a) * rr, -Math.sin(a) * rr) : star.moveTo(Math.cos(a) * rr, -Math.sin(a) * rr); }
    o.emblem = new THREE.Mesh(new THREE.ShapeGeometry(star), flatM('#ffd23f')); Object.assign(o.emblem.material, { polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }); scene.add(o.emblem);   // drawn over the hoodie surface (it sank into it when the torso leaned or twisted: ch-B c01/c04)
    const WH = toon('#f4f1f8', '#b8b0c8', { rimAmt: 0.2 });
    for (const s of ['L', 'R']) o['str' + s] = C(0.13, 0.009, 0.009, WH, 0.004);
    o.pocket = E(0.02, 0.1, 0.048, TOPD, 0.005);
    tailM = toon('#2a2533', '#121018', { rim: '#ff9e63', rimAmt: 0.8 });
    o.band = M(geo(...tubeGeo([V3(0, 0, 0), V3(0, 0, 0.085)], R_HEAD * 1.035, 40)), tailM, 0.008);
  } else {
    tailM = toon('#e8283a', '#9c1424', { rim: '#ffb0a0', rimAmt: 0.8 });
    o.band = M(geo(...tubeGeo([V3(0, 0, 0), V3(0, 0, 0.07)], R_HEAD * 1.035, 40)), tailM, 0.008);
    for (const s of ['L', 'R']) { o['stripe' + s] = C(DIM.th * 0.9, 0.012, 0.012, flatM('#f2ede6'), 0); o['sl' + s] = C(DIM.ua * 0.8, 0.01, 0.01, flatM('#e8283a'), 0); }
    o.waist = E(0.118, 0.155, 0.028, toon('#f2ede6', '#b8b0a4', { rimAmt: 0.3 }), 0.006);
  }
  if (tailM) for (const n of ['tail1', 'tail2']) o[n] = M(new THREE.BufferGeometry(), tailM, 0.006);
  o.face = new THREE.Mesh(new THREE.BufferGeometry(), FACE_MATS); scene.add(o.face);
  if (who === 'K') o.smear = M(new THREE.BufferGeometry(), flatM(who === 'K' ? '#f4f1f8' : '#e8283a', 1.1), 0.006, false);
  return { who, o };
}
// ---------------------------------------------------------------- IK
function ik(a, t, l1, l2, pole) {
  const d = t.clone().sub(a); let L = clamp(d.length(), Math.abs(l1 - l2) + 1e-3, l1 + l2 - 1e-4);
  const dn = d.length() > 1e-6 ? d.clone().normalize() : V3(0, 0, -1);
  const c = clamp((l1 * l1 + L * L - l2 * l2) / (2 * l1 * L), -1, 1), h = l1 * Math.sqrt(1 - c * c);
  let pp = pole.clone().addScaledVector(dn, -pole.dot(dn)); pp = pp.length() > 1e-6 ? pp.normalize() : V3(1, 0, 0);
  return [a.clone().addScaledVector(dn, l1 * c).addScaledVector(pp, h), a.clone().addScaledVector(dn, L)];
}

// ---------------------------------------------------------------- scene-overridable defaults
let story = t => t, bagSurface = (t, h) => h.clone();      // time warp (slow-mo, hit-stops) and the punch target
let T_BIG = 99, T_CATCH = 99, T_PUSH = 99;                  // story times some faces react to
let KEYS = {};                                              // per character: [[t, pose, ease], ...]
let K_BLIND = true;                                         // Kirito's blindfold; false = real eyes and brows
let CALM = 0;                                               // default stance: 0 = fighter's knee bounce (old films), 1 = calm (absorb_touch and later: docs/MOTION_RULES.md §2c)
let K_BAND = true;
let SMEAR_MIN = 4.5; // hand speed (m/s) above which the fast-hand smear shows; set ~9 in scenes without real strikes (runs read as knives)                                          // Kirito's head band with tails; false = no band (absorb_touch, user 2026-12-11)
let K_LIPS = null;                                          // optional lip-sync: t => engine mouth name or null (lib/lmkit.js)
let POSE_LIFE = null;                                       // optional life layer: (who, pose, t) => pose (lib/life.js)
let K_FACE = [[[0, 'calm']], [], []];                       // [emotion keys, blink times, eye darts]


const HOME = { K: [V3(-0.62, 0, 0), 0], C: [V3(0.82, 0, 0), Math.PI] };
const BASE = { wL: [0, 0, 0, 0], wR: [0, 0, 0, 0], puL: 0, puR: 0, hx: 0, hy: 0, hz: 0.8, yaw: 0, pitch: 0, lean: 0.12, twist: -0.32, roll: 0, hp: 0.04, hyw: 0, hr: 0, shrug: 0, slump: 0,
  LH: [0.30, 0.085, 1.37], RH: [0.19, -0.075, 1.33], LF: [0.17, 0.12], RF: [-0.21, -0.12],
  air: 0, LFa: [0.06, 0.1, -0.84], RFa: [-0.04, -0.1, -0.84], idle: 1, aL: 0, aR: 0, poleL: [-0.25, 0.4, -1.0], poleR: [-0.25, -0.4, -1.0],
  LFz: 0, RFz: 0, stepH: 0.09, cL: 0.35, cR: 0.35, ixL: 0, ixR: 0, prL: 0, prR: 0, wfL: 0, wfR: 0 };   // Kirito's hands: finger curl 0 open .. 1 fist, index straight 0..1 (point/touch), pronation (rad, palm turns down), wrist flex (rad, toward the palm)
const P = kw => Object.assign({}, BASE, kw), add = (p, kw) => Object.assign({}, p, kw);
const back = u => 1 + 2.70158 * (u - 1) ** 3 + 1.70158 * (u - 1) ** 2;
const EASE = { io: ss, out: u => 1 - (1 - u) ** 3, in: u => u ** 2.4, lin: u => u, back, snap: u => 1 - (1 - u) ** 5 };
function keyed(keys, t) {
  if (t <= keys[0][0]) return Object.assign({}, keys[0][1]);
  for (let i = 1; i < keys.length; i++) {
    const t1 = keys[i][0];
    if (t <= t1) {
      const [t0, p0] = keys[i - 1], p1 = keys[i][1], e = keys[i][2] || 'io', r = clamp((t - t0) / Math.max(t1 - t0, 1e-6), 0, 1), u = EASE[e](r), out = {};
      for (const k in p0) if (k[0] !== '_' && p1[k] !== undefined) out[k] = Array.isArray(p0[k]) ? p0[k].map((x, j) => lerp(x, p1[k][j], u)) : lerp(p0[k], p1[k], u);
      out._stepL = [p0.LF, p1.LF, r]; out._stepR = [p0.RF, p1.RF, r]; return out;
    }
  }
  return Object.assign({}, keys[keys.length - 1][1]);
}


// ---------------------------------------------------------------- pose evaluation
// ---------------------------------------------------------------- pose evaluation
const cache = new Map();
function rig(who, t) {
  const key = who + t.toFixed(5); if (cache.has(key)) return cache.get(key);
  let p = keyed(KEYS[who], t); if (POSE_LIFE) p = POSE_LIFE(who, p, t);
  const [home, yaw0] = HOME[who], yaw = yaw0 + p.yaw, Y = Rz(yaw), idle = p.idle;
  const calm = p.calm ?? CALM;   // 0 = fighter's bounce on the knees, 1 = calm standing: slow breath and a weight shift (user 2026-12-11: no bouncing outside fights)
  const bob = (1 - calm) * (who === 'C' ? 0.008 : 0.022) * Math.sin(t * 2 * Math.PI * (who === 'C' ? 0.8 : 1.7) + (who === 'K' ? 0 : 1.3)) * idle
    + calm * 0.0035 * Math.sin(t * 2 * Math.PI * 0.24) * idle, sway = calm * 0.012 * Math.sin(t * 2 * Math.PI * 0.11 + 0.7) * idle;
  const hip = home.clone().add(ap(Y, p.hx, p.hy + sway, 0)).add(V3(0, 0, p.hz + bob));
  const Mp = mul(Y, Ry(p.pitch + p.lean * 0.25), Rx(p.roll * 0.5));
  const Mc = mul(Y, Ry(p.pitch), Rz(p.twist), Ry(p.lean), Rx(p.roll));
  const breath = 0.006 * Math.sin(t * 2 * Math.PI * 0.6);
  const neck = hip.clone().add(ap(Mc, 0, 0, DIM.torso + breath));
  const J = { hip, neck, Mp, Mc, Y, p };
  const hp = p.hp + 0.02 * Math.sin(t * 1.7) + 0.01 * (1 - calm) * Math.sin(t * 3.1 + 1) * idle;
  const Mh = mul(Mc, Rz(p.hyw - p.twist * 0.6), Ry(hp - p.lean * 0.45), Rx(p.hr));
  J.Mh = Mh; J.hc = neck.clone().add(ap(Mc, 0.015, 0, DIM.neck)).add(ap(Mh, 0, 0, R_HEAD * 0.93));
  for (const [s, sd] of [['L', 1], ['R', -1]]) {
    const sh = neck.clone().add(ap(Mc, (p.slump || 0) * 0.05, sd * DIM.shW * (1 - (p.slump || 0) * 0.15), -0.06 + (p.shrug || 0) * 0.06));   // shrug / slump (acting)
    const hl = p[s + 'H'], ground = V3(hip.x, hip.y, home.z);
    let hand = ground.clone().add(ap(Y, hl[0], hl[1], hl[2] + (p.hz - 0.8) + bob));
    const aim = p['a' + s];
    if (aim > 0) { const tgt = bagSurface(t, hand); hand.lerp(tgt.clone().addScaledVector(tgt.clone().sub(sh).normalize(), who === 'K' ? -0.075 : -0.04), aim); }
    const wt = p['w' + s]; if (wt && wt[3] > 0) hand.lerp(V3(wt[0], wt[1], wt[2]), Math.min(wt[3], 1));   // world hand target [x, y, z, weight] (ch-f request 1)
    const [el, wr] = ik(sh, hand, DIM.ua, DIM.fa, ap(Mc, ...p['pole' + s]));
    J['sh' + s] = sh; J['el' + s] = el; J['wr' + s] = wr;
    const hj = hip.clone().add(ap(Mp, 0, sd * DIM.hipW, -0.05));
    const fw = home.clone().add(ap(Rz(yaw0), p[s + 'F'][0], p[s + 'F'][1], DIM.ank));
    const st = p['_step' + s];
    if (st && (st[0][0] !== st[1][0] || st[0][1] !== st[1][1])) fw.z += Math.sin(Math.PI * st[2]) * (p.stepH ?? 0.09);
    fw.z += p[s + 'Fz'] || 0;   // one foot up: kick, step over, stair (m) (bx-cast request 5)
    const fa = hip.clone().add(ap(Mp, ...p[s + 'Fa']));
    const foot = fw.clone().lerp(fa, p.air);
    const [kn, an] = ik(hj, foot, DIM.th, DIM.sh, ap(Mp, 1, sd * 0.15, 0.1));
    J['hj' + s] = hj; J['kn' + s] = kn; J['an' + s] = an;
  }
  J.fdir = ap(Rz(yaw0), 1, 0, 0).lerp(ap(Mp, 0, 0, -1), p.air);
  cache.set(key, J); return J;
}
// ---------------------------------------------------------------- faces: 2D shapes projected onto the head sphere
function proj(u, v, lift) { const w = Math.sqrt(Math.max(R_HEAD * R_HEAD - u * u - v * v, 0)), k = (R_HEAD + lift) / R_HEAD; return V3(w * k, u * k, v * k); }
class Face {
  constructor() { this.vs = []; this.fs = []; this.mi = []; }
  fan(pts, m, lift) { let cu = 0, cv = 0; for (const p of pts) { cu += p[0]; cv += p[1]; } cu /= pts.length; cv /= pts.length;
    const b = this.vs.length; this.vs.push(proj(cu, cv, lift)); for (const [u, v] of pts) this.vs.push(proj(u, v, lift));
    for (let i = 0; i < pts.length; i++) { this.fs.push([b, b + 1 + i, b + 1 + (i + 1) % pts.length]); this.mi.push(m); } }
  stroke(pts, w0, w1, m, lift) { const n = pts.length, b = this.vs.length;
    pts.forEach(([u, v], i) => { const a = pts[Math.max(i - 1, 0)], c = pts[Math.min(i + 1, n - 1)], du = c[0] - a[0], dv = c[1] - a[1], L = Math.hypot(du, dv) || 1;
      const w = lerp(w0, w1, i / (n - 1)) * 0.5 * Math.max(0, Math.sin(Math.PI * (0.1 + 0.9 * i / (n - 1)))) ** 0.3;
      this.vs.push(proj(u - dv / L * w, v + du / L * w, lift)); this.vs.push(proj(u + dv / L * w, v - du / L * w, lift)); });
    for (let i = 0; i < n - 1; i++) { this.fs.push([b + 2 * i, b + 2 * i + 1, b + 2 * i + 3, b + 2 * i + 2]); this.mi.push(m); } }
}
const quad = (a, c, b, n = 12) => Array.from({ length: n }, (_, i) => { const u = i / (n - 1); return [(1 - u) ** 2 * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]]; });
const ell = (cx, cy, rx, ry, n = 22) => Array.from({ length: n }, (_, i) => [cx + rx * Math.cos(2 * Math.PI * i / n), cy + ry * Math.sin(2 * Math.PI * i / n)]);
const EMO = {
  calm: { lid: 0.25, tilt: 0, lidB: 0, open: 1, pup: 1, lx: 0, ly: 0, by: 0.1, bin: 0, bout: 0, arch: 0.008, mouth: 'line' },
  smug: { lid: 0.42, tilt: -0.1, lidB: 0.18, open: 1, pup: 0.95, lx: 0.5, ly: -0.1, by: 0.105, bin: -0.004, bout: 0, arch: 0.006, mouth: 'smirk' },
  joy: { lid: 0, tilt: 0, lidB: 0, open: 1, pup: 1, lx: 0.2, ly: 0, by: 0.115, bin: 0.006, bout: 0.002, arch: 0.012, mouth: 'grin', happy: 1 },
  irrit: { lid: 0.38, tilt: 0.35, lidB: 0.1, open: 1, pup: 0.9, lx: 0.3, ly: 0, by: 0.098, bin: -0.018, bout: 0.008, arch: 0, mouth: 'line' },
  angry: { lid: 0.42, tilt: 0.8, lidB: 0.05, open: 1, pup: 0.8, lx: 0.2, ly: 0, by: 0.092, bin: -0.034, bout: 0.016, arch: -0.004, mouth: 'zigzag' },
  grit: { lid: 0.5, tilt: 1.0, lidB: 0.12, open: 1, pup: 0.7, lx: 0.5, ly: -0.1, by: 0.088, bin: -0.04, bout: 0.02, arch: -0.006, mouth: 'teeth' },
  shock: { lid: 0, tilt: 0, lidB: 0, open: 1.2, pup: 0.5, lx: 0, ly: 0, by: 0.13, bin: 0.012, bout: 0.004, arch: 0.016, mouth: 'o' },
  pain: { lid: 0.92, tilt: -0.6, lidB: 0.3, open: 1, pup: 0.7, lx: 0, ly: 0, by: 0.1, bin: 0.02, bout: -0.02, arch: 0, mouth: 'ouch' },
  dizzy: { lid: 0, tilt: 0, lidB: 0, open: 1, pup: 1, lx: 0, ly: 0, by: 0.11, bin: 0.01, bout: -0.01, arch: 0.004, mouth: 'wobble', spiral: 1 },
};
function emoTrack([keys, blinks, darts], t) {
  let i = 0; while (i + 1 < keys.length && keys[i + 1][0] <= t) i++;
  const G2 = Object.assign({}, EMO.calm, EMO[keys[i][1]]);
  if (i > 0) { const t0 = keys[i][0], d = keys[i][2] ?? 0.25, u = ss((t - t0) / d);
    if (u < 1) { const A = Object.assign({}, EMO.calm, EMO[keys[i - 1][1]]);
      for (const k in G2) if (typeof G2[k] === 'number' && typeof A[k] === 'number' && !['happy', 'spiral'].includes(k)) G2[k] = lerp(A[k], G2[k], u);
      if (u < 0.5) for (const k of ['mouth', 'happy', 'spiral']) G2[k] = A[k]; } }
  for (const [td, lx, ly] of darts) if (t >= td) { const u = clamp((t - td) / 0.07, 0, 1); G2.lx = lerp(G2.lx, lx, u); G2.ly = lerp(G2.ly, ly, u); }
  for (const tb of blinks) { const k = (t - tb) * 30; if (k >= 0 && k <= 5) { const b = k < 2 ? k / 2 : 1 - (k - 2) / 3; G2.lid = lerp(G2.lid, 1, clamp(b, 0, 1)); } }
  return G2;
}
const EX = 0.074, EY = 0.018, ERX = 0.03, ERY = 0.052;
function eye(F, s, G2, t) {
  const cx = s * EX, cy = EY, rx = ERX, ry = ERY * G2.open;
  if (G2.happy) { F.stroke(quad([cx - rx * 1.1, cy - ry * 0.1], [cx, cy + ry * 1.2], [cx + rx * 1.1, cy - ry * 0.1]), 0.016, 0.016, 0, 0.004); return; }
  if (G2.spiral) { const pts = []; for (let i = 1; i < 36; i++) { const a = i * 0.35 + t * 9 * s; pts.push([cx + Math.cos(a) * a / 12 * rx * 1.1 * 0 + Math.cos(i * 0.35 + t * 9 * s) * (i / 36) * rx * 1.1, cy + Math.sin(i * 0.35 + t * 9 * s) * (i / 36) * ry * 0.75]); } F.stroke(pts, 0.006, 0.009, 0, 0.004); return; }
  const lid = G2.lid;
  if (lid > 0.93) { F.stroke(quad([cx - rx * 1.05, cy], [cx, cy - ry * 0.35 * (G2.tilt >= 0 ? 1 : -1)], [cx + rx * 1.05, cy]), 0.013, 0.013, 0, 0.004); return; }
  const top = u => cy + ry * (1 - 2 * lid) - G2.tilt * ry * 0.7 * (1 - (u - cx) * s / rx) * 0.5, bot = u => cy - ry + 2 * ry * G2.lidB;
  F.fan(ell(cx, cy, rx, ry, 26).map(([u, v]) => [u, clamp(v, bot(u), top(u))]), 0, 0.003);
  const pr = 0.021 * G2.pup, px = cx + G2.lx * rx * 0.5, py = cy + G2.ly * ry * 0.4 - ry * 0.05;
  const inside = ([u, v]) => { const du = (u - cx) / rx, dv = (v - cy) / ry, r = Math.hypot(du, dv); if (r > 0.92) { u = cx + du / r * 0.92 * rx; v = cy + dv / r * 0.92 * ry; } return [u, clamp(v, bot(u) + 0.002, top(u) - 0.002)]; };
  F.fan(ell(px, py, pr * 0.78, pr * 1.2, 16).map(inside), 1, 0.0045);
  const hx = px - pr * 0.2, hy = py + pr * 0.3;
  if (hy < top(hx) - 0.004) F.fan([[hx, hy], [hx + pr * 0.15, hy + pr * 0.9], [hx + pr * 0.75, hy + pr * 0.55]].map(inside), 0, 0.006);
  if (lid > 0.08) F.stroke(quad([cx - rx * 1.15, top(cx - rx * 1.15)], [cx, top(cx) + 0.004], [cx + rx * 1.15, top(cx + rx * 1.15)]), 0.008, 0.011, 0, 0.005);
}
function brow(F, s, G2) { const cx = s * EX, y = G2.by, xi = cx - s * 0.04, xo = cx + s * 0.042; F.stroke(quad([xi, y + G2.bin], [cx, y + G2.arch + 0.008], [xo, y + G2.bout]), 0.017, 0.006, 0, 0.004); }
function mouth(F, G2, t, side = 1) {
  const m = G2.mouth, my = -0.098, W2 = 0.075;
  if (m === 'flat') F.stroke(quad([-W2 * 0.55, my], [0, my + 0.002], [W2 * 0.55, my]), 0.011, 0.009, 0, 0.004);   // neutral: level, ends not raised (no smile read)
  else if (m === 'down') F.stroke(quad([-W2 * 0.55, my - 0.006], [0, my + 0.004], [W2 * 0.55, my - 0.006]), 0.011, 0.009, 0, 0.004);   // slight frown: sad, worried
  else if (m === 'line') F.stroke(quad([-W2 * 0.55, my], [0, my - 0.004], [W2 * 0.55, my + 0.002]), 0.011, 0.009, 0, 0.004);
  else if (m === 'smirk') { F.stroke(quad([-W2 * 0.6 * side, my + 0.004], [0.01 * side, my - 0.012], [W2 * 0.75 * side, my + 0.022]), 0.008, 0.013, 0, 0.004);
    F.fan([[W2 * 0.28 * side, my - 0.006], [W2 * 0.42 * side, my - 0.03], [W2 * 0.52 * side, my]], 0, 0.005); }
  else if (m === 'teeth') {
    F.fan(quad([-W2, my - 0.012], [0, my + 0.028], [W2, my - 0.012], 14).concat(quad([W2 * 0.85, my - 0.03], [0, my - 0.008], [-W2 * 0.85, my - 0.03], 14)), 0, 0.003);
    for (let k = -3; k <= 3; k++) { const u = k * W2 * 0.25; F.stroke([[u, my + 0.02 - Math.abs(k) * 0.004], [u, my - 0.03 + Math.abs(k) * 0.002]], 0.004, 0.004, 1, 0.005); }
    F.stroke(quad([-W2 * 0.95, my - 0.018], [0, my], [W2 * 0.95, my - 0.018]), 0.004, 0.004, 1, 0.005);
  } else if (m === 'grin' || m === 'o' || m === 'ouch') {
    let sh;
    if (m === 'grin') sh = quad([-W2, my + 0.01], [0, my], [W2, my + 0.01], 12).concat(quad([W2 * 0.75, my - 0.03], [0, my - 0.07], [-W2 * 0.75, my - 0.03], 12));
    else if (m === 'o') sh = ell(0, my - 0.012, W2 * 0.42, 0.04, 22);
    else sh = ell(0, my - 0.018, W2 * 0.55, 0.05, 22).map(([u, v], i) => [u + 0.006 * Math.sin(i * 2.1 + t * 30), v]);
    F.fan(sh.map(([u, v]) => [u * 1.12, my + (v - my) * 1.12]), 0, 0.0025); F.fan(sh, 2, 0.004);
    F.fan(ell(0, Math.min(...sh.map(p => p[1])) + 0.016, W2 * 0.35, 0.015, 14), 3, 0.0048);
    if (m === 'grin') F.fan([[-W2 * 0.8, my + 0.006], [W2 * 0.8, my + 0.006], [W2 * 0.7, my - 0.012], [-W2 * 0.7, my - 0.012]], 0, 0.0055);
  } else if (m === 'zigzag') {   // anger (user rule: anger = zigzag mouth, no teeth): a jagged dark slit with a white rim
    const n = 7, zz = Array.from({ length: n }, (_, i) => [-W2 * 0.62 + i * W2 * 1.24 / (n - 1), my - 0.006 + (i % 2 ? 0.011 : -0.011)]);
    F.stroke(zz, 0.015, 0.013, 0, 0.0035); F.stroke(zz, 0.008, 0.007, 2, 0.0045);
  } else if (m === 'wobble') F.stroke(Array.from({ length: 15 }, (_, i) => [-W2 * 0.6 + i * W2 * 1.2 / 14, my + 0.008 * Math.sin(i * 1.4 + t * 6)]), 0.009, 0.009, 0, 0.004);
}
function sweat(F, t, t0, u0 = 0.165, v0 = 0.12) { const k = t - t0; if (k < 0 || k > 1.6) return; const s = Math.min(1, k / 0.1) * (1.15 - 0.15 * Math.min(1, k / 0.2)), dv = -Math.max(0, k - 0.25) * 0.05;
  F.fan([[0, 0.034], [0.016, 0.006], [0.014, -0.008], [0, -0.016], [-0.014, -0.008], [-0.016, 0.006]].map(([x, y]) => [u0 + x * s, v0 + dv + y * s]), 4, 0.004); }
function vein(F, t, t0, t1, u0 = -0.12, v0 = 0.15) { if (t < t0 || t > t1) return; const s = 1 + 0.2 * Math.max(0, Math.sin((t - t0) * 18));
  for (let r = 0; r < 4; r++) { const a = r * Math.PI / 2, c = Math.cos(a), sn = Math.sin(a); F.stroke([[0.006, 0.022], [0.007, 0.008], [0.022, 0.007]].map(([x, y]) => [u0 + (x * c - y * sn) * s, v0 + (x * sn + y * c) * s]), 0.007, 0.007, 7, 0.005); } }
function plaster(F) { const u0 = -0.115, v0 = -0.045, a = 0.5, c = Math.cos(a), s = Math.sin(a), T = ([x, y]) => [u0 + x * c - y * s, v0 + x * s + y * c];
  F.fan([[-0.035, -0.012], [0.035, -0.012], [0.035, 0.012], [-0.035, 0.012]].map(T), 5, 0.004);
  for (const k of [-0.016, 0.016]) F.fan(Array.from({ length: 10 }, (_, i) => { const r = i % 2 === 0 ? 0.009 : 0.004; return [k + r * Math.cos(i * Math.PI / 5 + 0.3), r * Math.sin(i * Math.PI / 5 + 0.3)]; }).map(T), 6, 0.005); }
const C_FACE = [[[0, 'calm'], [0.85, 'grit', 0.1], [1.3, 'calm', 0.3], [3.0, 'smug', 0.3], [T_BIG + 0.03, 'shock', 0.06], [5.6, 'irrit', 0.3], [T_CATCH + 0.06, 'shock', 0.06], [7.85, 'joy', 0.25]], [0.5, 2.6, 4.1, 5.9, 8.4], [[0.3, 0.3, 0], [1.5, -0.5, 0], [2.4, 0.5, 0], [T_BIG, 0.6, 0.3], [6.0, 0.5, -0.1], [7.2, 0.3, -0.6], [7.8, 0.5, 0]]];
function buildFace(who, t) {
  const F = new Face();
  F.stroke(Array.from({ length: 16 }, (_, i) => { const a = 0.15 + i * 0.07; return [0.05 + 0.13 * Math.cos(a), 0.06 + 0.13 * Math.sin(a)]; }), 0.012, 0.004, 8, 0.003);
  F.fan(ell(0.118, 0.14, 0.018, 0.01, 10), 8, 0.003);
  if (who === 'C') { const G2 = emoTrack(C_FACE, t); for (const s of [-1, 1]) { brow(F, s, G2); eye(F, s, G2, t); } mouth(F, G2, t);
    // grey walrus moustache
    for (const s of [-1, 1]) F.fan([[0.004 * s, -0.062], [0.03 * s, -0.056], [0.062 * s, -0.07], [0.078 * s, -0.096], [0.06 * s, -0.088], [0.034 * s, -0.082], [0.004 * s, -0.078]], 9, 0.0058);
    sweat(F, t, T_CATCH + 0.1, 0.16, 0.1); }
  else { const G2 = emoTrack(K_FACE, t); if (K_LIPS) { const lm = K_LIPS(t); if (lm) G2.mouth = lm; } if (!K_BLIND) for (const s of [-1, 1]) { brow(F, s, G2); eye(F, s, G2, t); } mouth(F, G2, t, -1); plaster(F); if (G2.blush > 0.05) for (const sd of [-1, 1]) F.fan(ell(sd * 0.112, -0.066, 0.03 * G2.blush, 0.013 * G2.blush, 14), 5, 0.0035); if (G2.sweat > 0.05) F.fan(ell(0.152, 0.07, 0.011, 0.017, 10), 4, 0.005); sweat(F, t, T_BIG + 0.05, -0.17, 0.02); }
  return F;
}

// ---------------------------------------------------------------- set helpers
const texCanvas = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return tx; };
function box(sx, sy, sz, mat, pos, ol = 0.008) { const m = M(new THREE.BoxGeometry(sx, sy, sz), mat, ol); m.position.set(...pos); return m; }
function cyl(r, h, mat, pos, ol = 0.006, seg = 16) { const g2 = new THREE.CylinderGeometry(r, r, h, seg); g2.rotateX(Math.PI / 2); const m = M(g2, mat, ol); m.position.set(...pos); return m; }
function plane(w, h, mat, c, n, up = V3(0, 0, 1)) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.copy(c); m.up.copy(up); m.lookAt(c.clone().add(n)); m.receiveShadow = true; scene.add(m); return m; }
const tmat = (tex, shade = '#56646a', o = {}) => toon('#ffffff', shade, Object.assign({ map: tex, rimAmt: 0, mid: o.mid || null }, o));

// ---------------------------------------------------------------- per-frame posing
function smear(ch, t) {
  let best = null;
  for (const s of ['L', 'R']) { const pts = Array.from({ length: 7 }, (_, i) => rig(ch.who, story(t) - i / 60)['wr' + s]); const v = pts[0].distanceTo(pts[4]) * 15; if (v > SMEAR_MIN && (!best || v > best[0])) best = [v, pts]; }
  if (!best) { ch.o.smear.visible = false; return; }
  const [v, pts] = best; const [vs, fs] = tubeGeo(pts.slice(1), 0.07, 10, u => (1 - u) ** 0.8 * Math.min(1, (v - SMEAR_MIN) / 4)); setGeo(ch.o.smear, vs, fs);
}
function poseChar(ch, t) {
  const st = story(t), J = rig(ch.who, st), o = ch.o, who = ch.who;
  place(o.pelvis, J.hip, J.Mp); place(o.chest, J.hip.clone().add(ap(J.Mc, 0, 0, 0.02)), J.Mc);
  place(o.hood, J.neck.clone().add(ap(J.Mc, -0.075, 0, -0.03)), mul(J.Mc, Ry(-0.4)));
  const hb = J.hc.clone().sub(ap(J.Mh, 0, 0, R_HEAD * 0.93)); segPlace(o.neck, J.neck.clone().sub(ap(J.Mc, 0, 0, 0.04)), hb);
  place(o.head, J.hc, J.Mh); place(o.face, J.hc, J.Mh);
  const F = buildFace(who, st); setGeo(o.face, F.vs, F.fs, F.mi);
  const bz = who === 'K' ? 0 : 0.105;
  if (o.band) place(o.band, J.hc.clone().add(ap(J.Mh, 0, 0, -0.025 + bz)), mul(J.Mh, Ry(who === 'K' ? -0.12 : -0.2)));
  if (o.hem) place(o.hem, J.hip.clone().add(ap(J.Mc, 0, 0, 0.035)), J.Mc);
  if (o.emblem) { o.emblem.position.copy(J.hip.clone().add(ap(J.Mc, 0.121, 0.07, 0.36))); o.emblem.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(ap(J.Mc, 0, 1, 0), ap(J.Mc, 0, 0, 1), ap(J.Mc, 1, 0, 0))); }   // right-handed basis: with -y the matrix was a mirror and the quaternion turned the star edge-on
  if (o.waist) place(o.waist, J.hip.clone().add(ap(J.Mp, 0, 0, 0.085)), J.Mp);
  if (o.bow) place(o.bow, J.neck.clone().add(ap(J.Mc, 0.07, 0, -0.035)), J.Mc);
  if (o.cap) { place(o.cap, J.hc.clone().add(ap(J.Mh, -0.01, 0, 0.035)), J.Mh); place(o.brim, J.hc.clone().add(ap(J.Mh, R_HEAD * 0.95, 0, 0.07)), mul(J.Mh, Ry(0.18))); }
  if (o.whistle) segPlace(o.whistle, J.neck.clone().add(ap(J.Mc, 0.13, 0.03, -0.17)), J.neck.clone().add(ap(J.Mc, 0.17, 0.03, -0.15)));
  if (who === 'C') for (const [s, sd] of [['L', 1], ['R', -1]]) { const off = ap(J.Mc, 0, sd * 0.048, 0.012); segPlace(o['strp' + s], J['sh' + s].clone().add(off), J['wr' + s].clone().add(off)); }
  if (o.strpL && who === 'R') for (const [s, sd] of [['L', 1], ['R', -1]]) segPlace(o['strp' + s], J.hip.clone().add(ap(J.Mc, 0.124, sd * 0.06, 0.06)), J.hip.clone().add(ap(J.Mc, 0.1, sd * 0.06, 0.44)));
  for (const [s, sd] of [['L', 1], ['R', -1]]) {
    segPlace(o['ua' + s], J['sh' + s], J['el' + s]); segPlace(o['fa' + s], J['el' + s], J['wr' + s]);
    const d = J['wr' + s].clone().sub(J['el' + s]).normalize(); segPlace(o['cuff' + s], J['wr' + s].clone().addScaledVector(d, -0.05), J['wr' + s]);
    if (o['f0a' + s]) poseHand(o, s, sd, J, d);
    else { o['gl' + s].position.copy(J['wr' + s].clone().addScaledVector(d, -0.02)); o['gl' + s].quaternion.setFromUnitVectors(ZUP, d);
    o['th' + s].position.copy(J['wr' + s].clone().addScaledVector(d, 0.06).add(ap(J.Mc, 0, sd * 0.06, 0.02))); o['th' + s].quaternion.setFromUnitVectors(ZUP, d); }
    segPlace(o['tg' + s], J['hj' + s], J['kn' + s]); segPlace(o['sh' + s], J['kn' + s], J['an' + s]);
    const air = J.p.air; let fd = J.fdir.clone(); fd.z *= air; fd.normalize();
    let up = V3(0, 0, 1).lerp(ap(J.Mp, 1, 0, 0), air); const side = up.clone().cross(fd).normalize(); up = fd.clone().cross(side).normalize();
    o['ft' + s].position.copy(J['an' + s]); o['ft' + s].quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(fd, side, up));
    o['sole' + s].position.copy(o['ft' + s].position); o['sole' + s].quaternion.copy(o['ft' + s].quaternion);
    if (who === 'D') { const off = ap(J.Mc, 0, sd * 0.052, 0.01); segPlace(o['sl' + s], J['sh' + s].clone().add(off), J['sh' + s].clone().lerp(J['el' + s], 0.8).add(off)); }
    if (who === 'D') segPlace(o['stripe' + s], J['hj' + s].clone().add(ap(J.Mp, 0, sd * 0.06, 0)), J['kn' + s].clone().add(ap(J.Mp, 0, sd * 0.055, 0)));
  }
  if (who === 'K') {
    for (const [s, sd] of [['L', 1], ['R', -1]]) { const a = J.neck.clone().add(ap(J.Mc, 0.11, sd * 0.045, -0.03)); segPlace(o['str' + s], a.clone().sub(ap(J.Mc, 0, 0, 0.13)).add(ap(J.Mc, 0.012, 0, 0)), a); }
    place(o.pocket, J.hip.clone().add(ap(J.Mc, 0.094, 0, 0.095)), J.Mc);
  }
  if (o.tail1) [['tail1', 0], ['tail2', 1]].forEach(([n, ti]) => {
    const pts = [];
    for (let i = 0; i < 9; i++) { const Jp = rig(who, Math.max(0, st - i * 0.028)); const knot = Jp.hc.clone().add(ap(Jp.Mh, -R_HEAD * 0.98, 0, bz + (ti ? 0.01 : -0.025)));
      let bk = ap(Jp.Mh, -1, 0, 0); bk.z *= (1 - Jp.p.air) * 0; bk.z = 0; if (Jp.p.air > 0.5) bk.multiplyScalar(0.6); bk = bk.length() > 1e-3 ? bk.normalize() : V3(-1, 0, 0);
      const wave = Math.sin(st * 9 - i * 0.9 + ti * 1.7) * 0.025 * i / 8;
      pts.push(knot.addScaledVector(bk, i * 0.055).add(V3(0, 0, -(0.012 + 0.03 * Jp.p.air) * i - 0.01 * i * ti)).add(ap(Jp.Mh, 0, 1, 0).multiplyScalar(wave + (ti - 0.5) * 0.02 * i / 8))); }
    const [vs, fs] = tubeGeo(pts, 0.022, 8, u => 1 - 0.35 * u); setGeo(o[n], vs, fs);
  });
  if (o.smear) smear(ch, t);
  if (who === 'K' && !K_BAND) for (const n of ['band', 'tail1', 'tail2']) if (o[n]) o[n].visible = false;
}
// ---------------------------------------------------------------- camera + post canvases
function look(pos, tgt, lens, roll = 0) { cam.position.copy(pos); cam.up.set(0, 0, 1); cam.lookAt(tgt); cam.rotateZ(roll); cam.fov = 2 * Math.atan(18 / lens / (W / H)) * 180 / Math.PI; cam.updateProjectionMatrix(); }
const bloomC = document.createElement('canvas'); bloomC.width = W / 4; bloomC.height = H / 4; const bg2 = bloomC.getContext('2d');
const grainC = document.createElement('canvas'); grainC.width = 512; grainC.height = 512; { const gc = grainC.getContext('2d'), id = gc.createImageData(512, 512), r = rng(3); for (let i = 0; i < id.data.length; i += 4) { const v = 128 + (r() - 0.5) * 90; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; } gc.putImageData(id, 0, 0); }
const satC = document.createElement('canvas'); satC.width = W; satC.height = H;


const CK = castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
K_BLIND = false; try { K_BAND = false; } catch (e) {} try { CALM = 1; } catch (e) {}

// kref_char: Kirito redrawn in the reference body form (black stickman, oversized purple hoodie, white gloves) and faces F1..F4.
// Shared by scenes/stick_ref.js and scenes/stick_street.js via //#include lib/kref_char.js (needs CK from castKit). A test design: no film uses it yet.
// ---------------------------------------------------------------- the reference body form, Kirito's colours
const G2g = a => Array.isArray(a) ? geo(a[0], a[1]) : a;
const INK = flatM('#15121e');
const POCK = toon('#7046cc', '#4e2ea2', { rimAmt: 0 });
const HOOD = toon('#7c52dc', '#5a38b4', { rim: '#e2d0ff', rimAmt: 0.3 }), HOOD_D = toon('#6a44c4', '#4a2c9a', { rimAmt: 0.2 }), LINING = toon('#c2acf4', '#9a84d0', { rimAmt: 0 }), AGLET = toon('#d8d4e4', '#a09cb4', { rimAmt: 0 });
const JOG = toon('#4a4b52', '#303137', { rimAmt: 0.2 }), SNK = toon('#ffffff', '#c8c4dc', { rimAmt: 0 }), GLV = toon('#ffffff', '#cfcade', { rimAmt: 0 });
const BLACK = toon('#26222e', '#141218', { rimAmt: 0 });
function reshape(m, gg) { m.geometry = gg; for (const c of m.children) if (c.material && c.material.uniforms && c.material.uniforms.ink) c.geometry = gg; }
// a soft box: ellipsoid points pushed toward a rounded rectangle (superellipse) in the horizontal section, tapering a little to the hem
const softBox = (a, b, h, n, zoff) => G2g(ellipGeo(a, b, h, 32, 20, (x, y, z) => { const u = (z + h) / (2 * h), k = 0.92 + 0.08 * u;
  const sx = Math.sign(x) * Math.pow(Math.abs(x / a), n) * a, sy = Math.sign(y) * Math.pow(Math.abs(y / b), n) * b; const zz = u > 0.82 ? z - (u - 0.82) * h * 0.4 : z; return [sx * k, sy * k, zz]; }, [0, 0, zoff]));

// ---------------------------------------------------------------- four new face designs (white on the black head), three expressions each: 0 calm, 1 surprised, 2 annoyed
let EXPR = 0;
const W0 = 0, BK = 1, MR = 2, PU = 8;
function clampV(pts, lo, hi) { return pts.map(([u, v]) => [u, clamp(v, lo, hi)]); }
function bolt(F) {   // Kirito's white lightning bolt, high on the head (his signature)
  const x = -0.112, y = 0.152, s = 0.8; F.fan([[x, y + 0.05 * s], [x + 0.03 * s, y + 0.05 * s], [x + 0.012 * s, y + 0.012 * s], [x + 0.035 * s, y + 0.012 * s], [x - 0.012 * s, y - 0.05 * s], [x + 0.004 * s, y - 0.006 * s], [x - 0.018 * s, y - 0.006 * s]].reverse(), W0, 0.004); }
const FACES = [
  // F1 "ovals": tall white eyes with black pupils, floating thin brows, a small mouth
  (F, e, t) => { const lx = e === 2 ? 0.006 : 0;
    for (const sd of [-1, 1]) { const cx = sd * 0.062, cy = 0.02, rx = 0.03, ry = e === 1 ? 0.058 : 0.05, top = e === 2 ? cy + ry * 0.2 - sd * 0.0 : 1;
      F.fan(clampV(ell(cx, cy, rx, ry, 28), -1, top), W0, 0.003);
      const pr = e === 1 ? 0.009 : 0.013; F.fan(clampV(ell(cx + lx + sd * 0.004, cy - 0.006, pr, pr * 1.35, 16), -1, top - 0.003), BK, 0.0045);
      if (e === 2) F.stroke([[cx - rx * 1.1, top + 0.002 + sd * 0.004], [cx + rx * 1.1, top + 0.002 - sd * 0.004]], 0.01, 0.01, W0, 0.005);
      const by = e === 1 ? 0.12 : e === 2 ? 0.088 : 0.1, tilt = e === 2 ? -sd * 0.016 : e === 1 ? sd * 0.004 : 0;
      F.stroke(quad([cx - 0.03, by + tilt * (sd > 0 ? 1 : -1)], [cx, by + 0.012], [cx + 0.03, by - tilt * (sd > 0 ? 1 : -1)]), 0.011, 0.011, W0, 0.004); }
    if (e === 0) F.stroke(quad([-0.026, -0.09], [0, -0.1], [0.026, -0.088]), 0.009, 0.009, W0, 0.004);
    if (e === 1) { F.fan(ell(0, -0.1, 0.017, 0.024, 18), W0, 0.003); F.fan(ell(0, -0.1, 0.011, 0.017, 18), MR, 0.0045); }
    if (e === 2) F.stroke([[-0.024, -0.096], [0.024, -0.1]], 0.009, 0.009, W0, 0.004);
    bolt(F); },
  // F2 "rings": hollow white ring eyes with white dot pupils, short thick brow blocks, a wide thin mouth
  (F, e, t) => {
    for (const sd of [-1, 1]) { const cx = sd * 0.066, cy = 0.022, r = e === 1 ? 0.04 : 0.034;
      const ring = ell(cx, cy, r, r * (e === 2 ? 0.72 : 1.08), 30); ring.push(ring[0]); ring.push(ring[1]); ring.push(ring[2]); F.stroke(ring, 0.011, 0.011, W0, 0.003);
      const pr = e === 1 ? 0.008 : 0.012; F.fan(ell(cx + sd * 0.003 + (e === 2 ? 0.008 : 0), cy - 0.004, pr, pr, 14), W0, 0.0045);
      /* annoyed: rings flatten, brows tilt down toward the nose */
      const by = e === 1 ? 0.118 : e === 2 ? 0.075 : 0.098, tl = e === 2 ? -0.014 : 0;
      F.fan([[cx - 0.026, by - 0.009], [cx + 0.026, by - 0.009], [cx + 0.024, by + 0.009], [cx - 0.024, by + 0.009]].map(([u, v]) => [u, v + (e === 2 ? (u - cx) * sd * 0.55 : 0)]), W0, 0.004); }
    if (e === 0) F.stroke(quad([-0.05, -0.088], [0, -0.108], [0.05, -0.088]), 0.008, 0.008, W0, 0.004);
    if (e === 1) { const o = ell(0, -0.104, 0.02, 0.022, 20); o.push(o[0]); o.push(o[1]); o.push(o[2]); F.stroke(o, 0.008, 0.008, W0, 0.004); }
    if (e === 2) F.stroke(quad([-0.04, -0.1], [0, -0.096], [0.04, -0.104]), 0.008, 0.008, W0, 0.004);
    bolt(F); },
  // F3 "sly": wide eyes with a heavy flat upper lid (half-lidded calm), a purple iris with a white glint, thin brows
  (F, e, t) => {
    for (const sd of [-1, 1]) { const cx = sd * 0.066, cy = 0.016, rx = 0.038, ry = 0.036, lid = e === 1 ? cy + ry : e === 2 ? cy + ry * 0.05 : cy + ry * 0.35;
      const outer = ([u, v]) => [u, Math.min(v, lid + (u - cx) * sd * (e === 2 ? -0.25 : 0.12))];

      F.fan(ell(cx, cy, rx, ry, 30).map(outer), W0, 0.003);
      const ir = e === 1 ? 0.018 : 0.022; F.fan(ell(cx + sd * 0.004, cy - 0.006, ir, ir * 1.05, 18).map(outer).map(([u, v]) => [u, Math.min(v, lid - 0.002 + (u - cx) * sd * (e === 2 ? -0.25 : 0.12))]), PU, 0.0042);
      F.fan(ell(cx + sd * 0.004, cy - 0.006, ir * 0.5, ir * 0.55, 14).map(outer).map(([u, v]) => [u, Math.min(v, lid - 0.003)]), BK, 0.0048);
      if (e !== 2) F.fan(ell(cx + sd * 0.004 - 0.008, cy + 0.004, 0.005, 0.005, 10), W0, 0.0055);
      F.stroke([[cx - rx * 1.15, lid + 0.004 + (-rx * 1.15) * sd * (e === 2 ? -0.25 : 0.12)], [cx + rx * 1.2, lid + 0.004 + (rx * 1.2) * sd * (e === 2 ? -0.25 : 0.12)]], 0.009, 0.006, W0, 0.005);   // lid line
      const by = e === 1 ? 0.118 : e === 2 ? 0.078 : 0.094; F.stroke(quad([cx - sd * 0.032, by + (e === 2 ? -0.012 : 0)], [cx, by + 0.008], [cx + sd * 0.036, by + (e === 2 ? 0.012 : -0.004)]), 0.008, 0.004, W0, 0.004); }
    if (e === 0) F.stroke(quad([-0.03, -0.094], [0.01, -0.1], [0.036, -0.086]), 0.008, 0.008, W0, 0.004);
    if (e === 1) { F.fan(quad([-0.026, -0.09], [0, -0.084], [0.026, -0.09], 10).concat(quad([0.022, -0.1], [0, -0.13], [-0.022, -0.1], 10)), W0, 0.003); F.fan(quad([-0.02, -0.093], [0, -0.089], [0.02, -0.093], 10).concat(quad([0.017, -0.1], [0, -0.123], [-0.017, -0.1], 10)), MR, 0.0045); }
    if (e === 2) F.stroke([[-0.03, -0.1], [0.028, -0.094]], 0.008, 0.008, W0, 0.004);
    bolt(F); },
  // F4 "minimal": two white capsule dashes for eyes, one stroke per brow, a tiny mouth; the expression lives in the dash length and the brow angle
  (F, e, t) => {
    for (const sd of [-1, 1]) { const cx = sd * 0.056, cy = 0.02, hh = e === 1 ? 0.026 : e === 2 ? 0.008 : 0.024, ww = e === 1 ? 0.016 : 0.012;
      F.fan(ell(cx, cy, ww, hh + ww * 0.6, 20), W0, 0.003);
      const by = e === 1 ? 0.11 : e === 2 ? 0.07 : 0.088, dy = e === 2 ? -sd * 0.02 * -1 : e === 1 ? 0.006 : 0.0;
      F.stroke([[cx - 0.026, by + (e === 2 ? (sd > 0 ? 0.014 : -0.014) * -1 * -1 : 0) * (sd > 0 ? -1 : 1) - (e === 1 ? 0.004 : 0)], [cx + 0.026, by + (e === 2 ? (sd > 0 ? 0.014 : -0.014) : 0) * (sd > 0 ? -1 : 1) * -1 + dy * 0]], 0.012, 0.012, W0, 0.004); }
    if (e === 0) F.stroke(quad([-0.02, -0.084], [0, -0.094], [0.02, -0.084]), 0.008, 0.008, W0, 0.004);
    if (e === 1) F.fan(ell(0, -0.094, 0.012, 0.016, 16), W0, 0.004);
    if (e === 2) F.stroke([[-0.018, -0.09], [0.018, -0.09]], 0.008, 0.008, W0, 0.004);
    bolt(F); },
];

// ---------------------------------------------------------------- F5 "live": one parametric face whose emotions blend into each other, with blinks,
// eye darts, brow micro-moves and talk. Serious / angry / nonchalant join the brow to the eye (the brow becomes the upper lid line).
// A scene sets LIVE.tl = [[t, 'emotion'], ...] (and LIVE.talk = [[t0, t1], ...]) and uses ch.fstyle = 4.
const EMOS = {   // eo eye open, ew eye size, lt lid tilt (+ inner down), lb lower lid push, pd pupil size, lx/ly look, bY brow lift, bT brow tilt (+ inner up), bA arch,
                 // bS one brow up, join brow on the lid, he happy closed eyes, mw mouth half-width, ms smile, mo open, mk smirk, blush, sweat, tear, head hp/hyw/hr
  neutral:    { eo: 1, lb: 0.1, bA: 0.008, mw: 0.024, ms: 0.25 },
  happy:      { he: 1, bY: 0.01, bT: 0.006, bA: 0.012, mw: 0.076, gr: 1, gs: 5, ms: 1, blush: 1, hr: 0.14, hp: 0.07, hyw: 0.05 },   // user's ref: closed arc eyes, a wide toothy grin, soft blush, head tilted down
  laugh:      { he: 1, bY: 0.014, bT: 0.006, bA: 0.012, mw: 0.046, ms: 1, mo: 0.9, blush: 1, hp: -0.12, hr: -0.05 },
  surprised:  { eo: 1.32, ew: 1.06, pd: 0.62, bY: 0.032, bA: 0.016, mw: 0.022, ms: 0, mo: 0.62, hp: -0.08 },
  serious:    { eo: 0.78, join: 1, lt: 0.18, lb: 0.12, pd: 0.95, bA: 0.002, mw: 0.022, ms: -0.12, hp: 0.06 },
  angry:      { eo: 0.74, join: 1, lt: 0.55, lb: 0.18, pd: 0.82, bA: 0, mw: 0.03, ms: -0.85, mo: 0.32, hp: 0.12, hr: 0.03 },
  nonchalant: { eo: 0.5, join: 1, lt: -0.08, lb: 0.06, lx: 0.55, ly: -0.1, bA: 0.002, mw: 0.022, ms: 0.18, mk: 0.6, hr: -0.09, hyw: 0.12, hp: 0.02 },
  sad:        { eo: 0.86, lt: -0.3, lb: 0.05, ly: -0.35, bY: 0.004, bT: 0.022, bA: 0.004, mw: 0.024, ms: -0.75, tear: 1, hp: 0.16 },
  scared:     { eo: 1.26, ew: 1.04, pd: 0.48, bY: 0.026, bT: 0.016, bA: 0.006, mw: 0.032, ms: -0.45, mo: 0.36, sweat: 1, shake: 1, hp: 0.04 },
  // the "cool lazy" set: a heavy upper lid (a black lid stroke over the eye white), a wink, a wide white grin with tooth lines
  cocky:      { eo: 0.86, wink: 1, hl: 0.45, lb: 0.3, bA: 0.012, bS: 0.016, mw: 0.05, gr: 1, gs: 8, ms: 0.85, mk: 0.25, hr: 0.13, hyw: 0.06, hp: -0.04 },
  lazy:       { eo: 0.5, hl: 1, lt: -0.06, lb: 0.08, lx: 0.45, ly: -0.05, bY: -0.004, bA: 0.004, mw: 0.042, gr: 1, gs: 8, ms: 0.45, mk: 0.85, hr: -0.08, hyw: 0.1, hp: 0.03 },
  chill:      { eo: 0.62, hl: 0.85, lb: 0.18, bA: 0.006, mw: 0.058, gr: 1, gs: 5, ms: 0.6, mk: 0.1, hr: 0.05, hp: 0.0 },
  smug:       { eo: 0.6, hl: 0.75, lb: 0.22, lx: 0.35, bS: 0.018, bA: 0.006, mw: 0.05, gr: 1, gs: 8, ms: 0.6, hr: 0.1, hyw: 0.08, hp: -0.03 },
  bored:      { eo: 0.44, ew: 1.12, ex: 1.5, ecx: 1.05, ly: -0.6, pd: 0.8, nb: 1, mw: 0.036, ms: 0, mth: 1.6 },   // the flat-look ref: wide half-lidded white eyes, pupils low, no brows, a flat bar mouth
  thinking:   { eo: 0.92, lx: -0.55, ly: 0.6, bS: 0.022, bA: 0.01, mw: 0.018, ms: 0, mk: 0.7, hr: 0.08, hyw: -0.1 },
};
const EMO0 = { eo: 1, ew: 1, lt: 0, lb: 0, pd: 1, lx: 0, ly: 0, bY: 0, bT: 0, bA: 0, bS: 0, join: 0, he: 0, mw: 0.024, ms: 0, mo: 0, mk: 0, blush: 0, sweat: 0, tear: 0, shake: 0, wink: 0, hl: 0, gr: 0, gs: 0, ex: 1, nb: 0, mth: 1, ecx: 1, hp: 0, hyw: 0, hr: 0 };
const LIVE = { tl: [[0, 'neutral']], talk: [] };
const GRIN = { style: null };   // null: each emotion's own gs; a number forces one style (variant sheets)
const hsh = (k) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const backOut = (u) => { const c = 1.6; u = clamp(u, 0, 1); return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); };
function emoAt(t) {   // blended parameters at time t: each change eases in over 0.3 s with a small overshoot
  const tl = LIVE.tl; let cur = Object.assign({}, EMO0, EMOS[tl[0][1]]);
  for (let i = 1; i < tl.length && tl[i][0] <= t; i++) { const nx = Object.assign({}, EMO0, EMOS[tl[i][1]]), u = backOut((t - tl[i][0]) / 0.3);
    const o = {}; for (const k in EMO0) o[k] = cur[k] + (nx[k] - cur[k]) * (k === 'gs' ? (u < 0.5 ? 0 : 1) : (k === 'join' || k === 'he' || k === 'wink' || k === 'gr') ? clamp(u, 0, 1) : u); cur = o; }
  return cur; }
function lastChange(t) { let c = -9; for (const [t0] of LIVE.tl) if (t0 <= t) c = t0; return c; }
function blinkAt(t) {   // 1 open .. 0 shut: blinks every 2-4.5 s (sometimes double), and one blink as each new emotion starts
  let b = 1; const bump = (tb) => { const d = t - tb; if (d < -0.06 || d > 0.11) return 1; return d < 0 ? 1 + d / 0.06 : d / 0.11; };
  for(const tb of [15.5,17.02,21.17,23.67,25.41,27.4,31.72,34.1]) b=Math.min(b,bump(tb));
  const lc = lastChange(t); if (lc > 0) b = Math.min(b, bump(lc + 0.04));
  return clamp(b, 0, 1); }
function dartAt(t) {   // eye darts: small jumps to a new target every 0.7-1.8 s, each jump takes ~0.05 s
  let tt = 0, k = 0, prev = [0, 0], nxt = [0, 0];
  while (true) { const dur = 0.7 + 1.1 * hsh(k * 3.1 + 7); if (tt + dur > t) break; tt += dur; k++; }
  prev = [(hsh(k * 5.3) - 0.5) * 0.5, (hsh(k * 7.9) - 0.5) * 0.35]; const pv = [(hsh((k - 1) * 5.3) - 0.5) * 0.5, (hsh((k - 1) * 7.9) - 0.5) * 0.35];
  const u = clamp((t - tt) / 0.05, 0, 1); return [pv[0] + (prev[0] - pv[0]) * u, pv[1] + (prev[1] - pv[1]) * u]; }
function talkAt(t) { for (const [a, b] of LIVE.talk) if (t >= a && t <= b) { const n = Math.abs(Math.sin(t * 13.5)) * (0.6 + 0.4 * Math.sin(t * 5.1 + 1)); return clamp(n, 0, 1); } return 0; }
const ccw = (pts) => { let a = 0; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; a += p[0] * q[1] - q[0] * p[1]; } return a < 0 ? pts.slice().reverse() : pts; };
const scaleAbout = (pts, k) => { let cu = 0, cv = 0; for (const p of pts) { cu += p[0]; cv += p[1]; } cu /= pts.length; cv /= pts.length; return pts.map(([u, v]) => [cu + (u - cu) * k, cv + (v - cv) * k]); };
function liveHead(t) { const e = emoAt(t); return { hp: e.hp, hyw: e.hyw, hr: e.hr }; }
function liveFace(F, e0, t) {
  const e = emoAt(t), bl = blinkAt(t), dt = dartAt(t), tk = talkAt(t), shake = e.shake * 0.0022 * Math.sin(t * 61);
  const micro = 0.0018 * Math.sin(t * 2.3) + 0.0012 * Math.sin(t * 5.7 + 1) + tk * 0.004;
  for (const sd of [-1, 1]) {
    const cx = sd * 0.062 * e.ecx, cy = 0.02, rx = 0.03 * e.ew * e.ex, ry = 0.042 * e.ew * Math.max(1, e.eo), op = Math.min(e.eo, 1) * bl;
    const bot = (u) => cy - ry + e.lb * ry * 1.05 * (1 - 0.6 * Math.pow((u - cx) / rx, 2));
    const lidV = (u) => Math.min(cy + ry, cy + ry * (2 * op - 1) + (u - cx) * sd * e.lt * 0.55);
    // brow: free position, pulled onto the lid line by join
    const wk = sd < 0 ? e.wink : 0, ui = cx - sd * 0.034, uo = cx + sd * 0.036, raise = e.bS * (sd > 0 ? 1 : 0) + micro - wk * 0.014;
    const fi = 0.1 + e.bY + e.bT + raise, fo = 0.1 + e.bY - e.bT * 0.5 + raise, li = lidV(ui) + 0.004, lo = lidV(uo) + 0.004;
    const vi = fi + (li - fi) * e.join, vo = fo + (lo - fo) * e.join, vm = (vi + vo) / 2 + e.bA * (1 - e.join * 0.8);
    if (e.he > 0.5 || wk > 0.5) {   // happy closed eyes / the wink: upward arcs
      { const a = quad([cx - rx * 1.1, cy - 0.008], [cx, cy + 0.028], [cx + rx * 1.1, cy - 0.008]); F.stroke(sd > 0 ? a : a.slice().reverse(), 0.012, 0.006, W0, 0.004); }
    } else {
      const midGap = Math.min(lidV(cx), cy + ry) - bot(cx);
      if (midGap < 0.006) {   // shut: a lid line
        F.stroke(quad([cx - rx * 1.05, lidV(cx - rx) - 0.002], [cx, Math.max(bot(cx), lidV(cx)) - 0.006], [cx + rx * 1.05, lidV(cx + rx) - 0.002]), 0.01, 0.01, W0, 0.004);
      } else {
        const clip = (pts, m) => pts.map(([u, v]) => [u, clamp(v, bot(u) + m, lidV(u) - m)]);
        F.fan(clip(ell(cx + shake, cy, rx, ry, 30), 0), W0, 0.003);
        const pr = 0.0135 * e.pd * e.ew, px = cx + shake + clamp(e.lx + dt[0], -1, 1) * rx * 0.45, py = cy - 0.004 + clamp(e.ly + dt[1], -1, 1) * ry * 0.4;
        F.fan(clip(ell(px, py, pr, pr * 1.25, 18), 0.0015).map(([u, v]) => [clamp(u, cx - rx * 0.9, cx + rx * 0.9), v]), BK, 0.0045);
        if (midGap > 0.02) F.fan(clip(ell(px - pr * 0.35, py + pr * 0.45, pr * 0.34, pr * 0.34, 10), 0.002), W0, 0.0056);
        if (e.hl > 0.05) { const lw = 0.004 + 0.009 * e.hl, us = Array.from({ length: 9 }, (_, i) => cx - rx * 1.02 + i / 8 * rx * 2.04);   // heavy upper lid: a black band along the lid line
          F.stroke(us.map(u => [u, Math.min(lidV(u), cy + ry * Math.sqrt(Math.max(0, 1 - Math.pow((u - cx) / (rx * 1.02), 2)))) - lw * 0.35]), lw, lw * 0.7, BK, 0.006); }
      }
    }
    if (e.nb < 0.5) F.stroke(quad([ui, vi], [cx, vm], [uo, vo]), 0.014, 0.0085, W0, 0.0042);
    if (e.join > 0.5 && e.he < 0.5) F.stroke([[ui, li - 0.002], [uo, lo - 0.002]], 0.011, 0.008, W0, 0.0041);   // fill the seam: brow and eye read as one shape
    if (e.blush > 0.05) F.fan(ell(sd * 0.092, -0.044, 0.03 * e.blush, 0.012 * e.blush, 18), 5, 0.0035);
    if (e.tear > 0.3 && sd > 0) { const k = (t * 0.7) % 1; F.fan(ell(cx + 0.012, cy - ry - 0.012 - k * 0.04, 0.006, 0.009, 12), 4, 0.005); }
  }
  if (e.sweat > 0.3) { const sx = 0.118, sy = 0.1 - ((t * 0.25) % 1) * 0.03; F.fan([[sx, sy + 0.02], ...ell(sx, sy, 0.011, 0.013, 14).filter(([u, v]) => v < sy + 0.004)], 4, 0.005); }
  // mouth
  const my = -0.098, w = e.mw, ms = e.ms, mo = clamp(e.mo + tk * 0.42, 0, 1.2);
  const L = [-w, my + ms * 0.016 + e.mk * 0.014], R = [w, my + ms * 0.016 - e.mk * 0.004];
  if (e.gr > 0.5) {   // the big grin; GRIN.style picks the look (0 open + teeth band + tongue, 1 clean white crescent, 2 crescent + one line,
                     // 3 fat closed smile, 4 open smirk, 5 cat smile, 6 open laugh without teeth, 7 upper teeth showing). Tooth lines read creepy (user 2026-12-12).
    const st = GRIN.style ?? Math.round(e.gs), mk = st === 4 ? 0.9 : e.mk, gw = w * (st === 4 ? 1.0 : st === 5 ? 0.75 : 1.28);
    const yL = my + 0.022 + mk * 0.016, yR = my + 0.022 - mk * 0.004, cU = my + 0.008 - ms * 0.008, cD = my - (0.078 + mo * 0.02) * (0.55 + 0.45 * ms) * (st === 4 ? 0.75 : 1);
    const bez = (y0, c, y1, u) => { const q = (1 - u / gw) / 2; return (1 - q) * (1 - q) * y1 + 2 * q * (1 - q) * c + q * q * y0; };   // y at x = u on a curve from (-gw, y0) to (gw, y1)
    const upY = (u) => bez(yL, cU, yR, u), loY = (u) => bez(yL, cD, yR, u);
    const N = 16, xs = Array.from({ length: N }, (_, i) => -gw + i / (N - 1) * 2 * gw), up = xs.map(u => [u, upY(u)]), lo = xs.map(u => [u, loY(u)]).reverse(), shape = ccw(up.concat(lo));
    const band = (h0, h1) => { const tb = xs.map(u => [u * 0.8, upY(u * 0.8) - 0.003]); F.fan(ccw(tb.concat(tb.map(([u, v]) => [u, v - (h0 + h1 * (1 - Math.pow(u / (gw * 0.8), 2)))]).reverse())), W0, 0.0052); };
    const tongue = () => F.fan(ell(mk * 0.01, loY(0) + 0.016, gw * 0.42, 0.012, 18).map(([u, v]) => [u, Math.max(v, loY(u) + 0.006)]), 3, 0.0054);
    if (st === 1 || st === 2) { F.fan(shape, W0, 0.0035); if (st === 2) F.stroke(xs.slice(1, -1).map(u => [u * 0.92, upY(u * 0.92) + (loY(u * 0.92) - upY(u * 0.92)) * 0.42]), 0.0055, 0.0055, BK, 0.0048); }
    else if (st === 3) { const c = quad([-gw, yL + 0.004], [0, my - 0.05 * ms], [gw, yR + 0.004], 18); F.stroke(c, 0.012, 0.012, W0, 0.004);
      for (const [x0, y0, sd] of [[-gw, yL + 0.004, -1], [gw, yR + 0.004, 1]]) F.stroke(quad([x0 - sd * 0.006, y0 + 0.012], [x0 + sd * 0.004, y0 + 0.004], [x0 - sd * 0.002, y0 - 0.008], 6), 0.006, 0.004, W0, 0.0041); }
    else if (st === 5) { for (const sd of [-1, 1]) F.stroke(quad([0, my + 0.004], [sd * gw * 0.5, my - 0.03], [sd * gw, my + 0.006], 10), 0.009, 0.009, W0, 0.004); }
    else if (st === 8) {   // smug: a lopsided closed smirk, one corner pulled up with a dimple hook
      const c = quad([-gw * 0.75, my - 0.004], [gw * 0.15, my - 0.024], [gw, my + 0.022], 16); F.stroke(c, 0.008, 0.012, W0, 0.004);
      F.stroke(quad([gw - 0.004, my + 0.032], [gw + 0.01, my + 0.024], [gw + 0.006, my + 0.01], 6), 0.004, 0.007, W0, 0.0041); }
    else if (st === 9) {   // smug cat: a lopsided ":3", the raised side bigger
      F.stroke(quad([-gw * 0.7, my - 0.002], [-gw * 0.35, my - 0.022], [0, my - 0.002], 10), 0.008, 0.008, W0, 0.004);
      F.stroke(quad([0, my - 0.002], [gw * 0.5, my - 0.03], [gw * 1.05, my + 0.02], 12), 0.008, 0.01, W0, 0.004); }
    else if (st === 10) {  // smug, a little open on the raised side only (dark inside, no teeth)
      const a = [-gw * 0.7, my - 0.002], b = [gw, my + 0.024], top = quad(a, [gw * 0.2, my - 0.008], b, 14), bot = quad(b, [gw * 0.45, my - 0.04], [gw * 0.05, my - 0.012], 10);
      const sh2 = ccw(top.concat(bot)); F.fan(scaleAbout(sh2, 1.15), W0, 0.0035); F.fan(sh2, MR, 0.0045); F.stroke(quad(a, [-gw * 0.3, my - 0.008], [gw * 0.05, my - 0.01], 8), 0.008, 0.008, W0, 0.0046); }
    else if (st === 11) {  // "heh": short flat line, a sharp raised corner, a tiny cheek line above it
      F.stroke([[-gw * 0.55, my - 0.006], [gw * 0.45, my - 0.008], [gw * 0.85, my + 0.012]], 0.009, 0.009, W0, 0.004);
      F.stroke(quad([gw * 0.95, my + 0.03], [gw * 1.08, my + 0.02], [gw * 1.02, my + 0.006], 6), 0.004, 0.006, W0, 0.0041); }
    else { F.fan(shape, W0, 0.0035); F.fan(scaleAbout(shape, 0.84), MR, 0.0045);
      if (st === 0 || st === 4) band(0.012, 0.006); if (st === 7) band(0.02, 0.012); if (st !== 7) tongue(); }

  } else if (mo < 0.08) F.stroke(quad(L, [0, my - ms * 0.02 + e.mk * 0.004], R), 0.0095 * e.mth, 0.0095 * e.mth, W0, 0.004);
  else {
    const up = quad(L, [0, my + 0.004 + mo * 0.016 * (1 - Math.min(1, Math.abs(ms))) - Math.max(ms, 0) * 0.008 + Math.max(-ms, 0) * 0.014], R, 12), lo = quad(R, [0, my - mo * 0.052 - Math.max(ms, 0) * 0.014], L, 12);
    const sh = ccw(up.concat(lo));
    F.fan(scaleAbout(sh, 1.2), W0, 0.003); F.fan(sh, MR, 0.0045);
    if (mo > 0.4 && ms > 0.3) { const ty = my - mo * 0.04 - Math.max(ms, 0) * 0.01; F.fan(ell(0, ty, w * 0.45, 0.009, 14).map(([u, v]) => [u, Math.max(v, my - mo * 0.052)]), 3, 0.0052); }
  }
  bolt(F);
}
FACES.push(liveFace);

// ---------------------------------------------------------------- F6 "dot face" (user 2026-12-13 ref sheet): solid cream eye dots without pupils, thin cream brows and mouth
// One preset per emotion; eye: dot / arc (closed happy) / ring (shocked) / squint ("> <"); lid = flat cut from the top (0 none .. 1 shut), lt = lid tilt (+ inner side lower)
const DOTC = 14;   // cream (FM 14 #e8e2d8)
const DOTS = {
  serious:    { eye: 'dot', lid: 0.5, lt: 0.12, lidLine: 1, mouth: 'line', mw: 0.034, solid: 1 },
  smile:      { eye: 'dot', mouth: 'curve', mw: 0.045, mc: 0.02 },
  laugh:      { eye: 'arc', mouth: 'open', mw: 0.046, mo: 0.04, hp: 0.06 },
  surprised:  { eye: 'dot', er: 0.9, brow: [0.098, -0.006, 0.01], mouth: 'o', mw: 0.013, mh: 0.018 },
  shocked:    { eye: 'ring', brow: [0.112, -0.008, 0.012], mouth: 'o', mw: 0.017, mh: 0.028, sweat: 1, hp: 0.04 },
  angry:      { eye: 'dot', lid: 0.36, lt: 0.5, brow: [0.062, 0.03, -0.004], mouth: 'line', mw: 0.03, ma: -0.004, hp: -0.04 },
  sad:        { eye: 'dot', er: 0.92, brow: [0.068, -0.022, 0.004], mouth: 'curve', mw: 0.03, mc: -0.016, hp: -0.08 },
  worried:    { eye: 'dot', brow: [0.074, -0.024, 0.006], mouth: 'wavy', mw: 0.032, hr: -0.05 },
  determined: { eye: 'dot', lid: 0.24, lt: 0.4, brow: [0.06, 0.036, -0.006], mouth: 'smirk', mw: 0.036, hp: -0.04 },
  smug:       { eye: 'dot', lid: 0.52, lt: -0.1, lidLine: 1, mouth: 'smirk', mw: 0.038, hr: 0.08, hyw: 0.06 },
  kind:       { eye: 'dot', brow: [0.084, -0.008, 0.012], mouth: 'curve', mw: 0.05, mc: 0.022, blush: 1, hr: 0.05 },
  cry:        { eye: 'cry', brow: [0.07, -0.022, 0.004], mouth: 'curve', mw: 0.03, mc: -0.018, tear: 1, hp: -0.06 },
};
const DOT = { emo: 'serious' };   // user 2026-12-13: Kirito uses ONLY these 12 emotions from now on (the approved sheet, stick_dots.js)
function dotHead(ch) { const p = DOTS[(ch && ch.dotEmo) || DOT.emo] || DOTS.serious; return { hp: p.hp || 0, hyw: p.hyw || 0, hr: p.hr || 0 }; }
function ringPts(cx, cy, rx, ry, n) { const o = ell(cx, cy, rx, ry, n); o.push(o[0], o[1], o[2]); return o; }
function dotFace(F, e0, t, ch) {
  const p = DOTS[(ch && ch.dotEmo) || DOT.emo] || DOTS.serious, C = DOTC, LW = 0.017;   // sizes measured on the user's sheet: eye dot r 0.13 head-R, eyes at +-0.31 R, brows 0.33 R long, lines 0.07 R thick
  const bl = blinkAt(t + ((ch && ch.blinkOff) || 0)), R = 0.031 * (p.er || 1), cy = 0.01;
  for (const sd of [-1, 1]) { const cx = sd * 0.07;
    let kind = p.eye; if (kind === 'cry') kind = sd < 0 ? 'squint' : 'dot';
    if (kind === 'arc') F.stroke(quad([cx - R * 1.15, cy - 0.006], [cx, cy + 0.026], [cx + R * 1.15, cy - 0.006], 12), LW, LW, C, 0.004);
    else if (kind === 'squint') { const A = [cx + sd * R * 1.2, cy + 0.024], B = [cx - sd * R * 1.1, cy], Cc = [cx + sd * R * 1.2, cy - 0.024], seg = (a, b) => Array.from({ length: 7 }, (_, i) => [a[0] + (b[0] - a[0]) * i / 6, a[1] + (b[1] - a[1]) * i / 6]);   // "> <": two even strokes, round ends (user: the end was thin)
      F.stroke(seg(A, B), LW, LW, C, 0.004); F.stroke(seg(B, Cc), LW, LW, C, 0.004); for (const q of [A, B, Cc]) F.fan(ell(q[0], q[1], LW * 0.5, LW * 0.5, 12), C, 0.0041); }
    else if (kind === 'ring') { F.stroke(ringPts(cx, cy, R * 1.25, R * 1.32, 30), 0.012, 0.012, C, 0.004); F.fan(ell(cx, cy, R * 0.52, R * 0.56, 18), C, 0.0045); }
    else {   // the dot, cut by the lid; blinks squash it to a line
      const ry = R * 1.08, lid = p.lid || 0, open = Math.max(0.0, bl);
      const lidAt = (u) => cy + ry - 2 * ry * lid + (u - cx) * sd * -(p.lt || 0) * 0.6;
      if (open < 0.25) F.stroke([[cx - R, cy - ry * 0.3], [cx + R, cy - ry * 0.3]], LW, LW, C, 0.004);
      else { const pts = ell(cx, cy, R, ry, 30).map(([u, v]) => [u, cy - ry + (v - cy + ry) * open]).map(([u, v]) => [u, Math.min(v, lidAt(u))]);
        F.fan(ccw(pts), C, 0.004);
        if (p.lidLine) F.stroke([[cx - R * 1.45, lidAt(cx - R * 1.45) + 0.003], [cx + R * 1.45, lidAt(cx + R * 1.45) + 0.003]], LW, LW, C, 0.0042); } }
    if (p.brow) { const [by, tilt, arch] = p.brow, ui = cx - sd * 0.036, uo = cx + sd * 0.039;   // tilt + : inner end lower (angry); - : inner end higher (sad)
      F.stroke(quad([ui, by + 0.008 - tilt], [cx, by + 0.008 + arch - tilt * 0.1], [uo, by + 0.008 + tilt * 0.4]), LW * 1.05, LW * 0.9, C, 0.0042); }
    if (p.blush) F.fan(ell(sd * 0.104, -0.042, 0.022, 0.009, 16), 5, 0.0035);
    if (p.tear && sd < 0) { const k = (t * 0.6) % 1; F.fan(ccw([[cx + 0.004, cy - 0.036 - k * 0.03 + 0.024], ...ell(cx + 0.004, cy - 0.036 - k * 0.03, 0.012, 0.015, 14).filter(([u, v]) => v < cy - 0.036 - k * 0.03 + 0.004)]), 4, 0.005); }
  }
  if (p.sweat) F.fan(ccw([[0.14, 0.11], ...ell(0.14, 0.082, 0.014, 0.017, 14).filter(([u, v]) => v < 0.086)]), 4, 0.005);
  const my = -0.098, w = p.mw * 1.35, tk = talkAt(t);
  const m = tk > 0.15 && (p.mouth === 'line' || p.mouth === 'curve' || p.mouth === 'smirk') ? 'talk' : p.mouth;
  if (m === 'line' && p.solid) { F.stroke(Array.from({ length: 9 }, (_, i) => [-w + i / 8 * 2 * w, my]), LW, LW, C, 0.0044); for (const u of [-w, w]) F.fan(ell(u, my, LW * 0.5, LW * 0.5, 12), C, 0.0045); }   // serious: a whole even bar (it rendered broken)
  else if (m === 'line') F.stroke([[-w, my + (p.ma || 0)], [w, my - (p.ma || 0) * 0.3]], LW, LW, C, 0.004);
  else if (m === 'curve') { const c = p.mc; F.stroke(quad([-w, my + c * 0.55], [0, my - c * 0.75], [w, my + c * 0.55], 14), LW, LW, C, 0.004); }
  else if (m === 'smirk') F.stroke(quad([-w * 0.75, my - 0.002], [w * 0.15, my - 0.018], [w, my + 0.016], 14), LW * 0.9, LW * 1.1, C, 0.004);
  else if (m === 'wavy') F.stroke(Array.from({ length: 17 }, (_, i) => { const u = -w + i / 16 * 2 * w; return [u, my + 0.006 * Math.sin(i / 16 * Math.PI * 4)]; }), LW * 0.85, LW * 0.85, C, 0.004);
  else if (m === 'o') { F.fan(ell(0, my, p.mw * 1.15 + 0.006, p.mh * 1.15 + 0.006, 24), C, 0.004); F.fan(ell(0, my, p.mw * 1.15 - 0.005, p.mh * 1.15 - 0.005, 24), BK, 0.0046); }
  else if (m === 'open' || m === 'talk') { const d = m === 'open' ? p.mo : 0.012 + tk * 0.02, ww = m === 'open' ? w : w * 0.75;
    const top = [[-ww, my + 0.012], [ww, my + 0.012]], bot = quad([ww, my + 0.012], [0, my - d * 1.4], [-ww, my + 0.012], 16);
    F.fan(ccw(top.concat(bot.slice(1, -1))), C, 0.004); }
  bolt(F);   // Kirito's signature bolt stays
}
FACES.push(dotFace);   // FACES[5]

CK.CAST.kref = { s: 1, skin: () => BLACK, top: () => HOOD, pant: () => JOG, shoe: () => SNK, handMat: () => GLV, cuff: () => HOOD_D, cuffAt: 0.06, forearm: () => HOOD, handK: 1.45, face0: 'normal, level, smile',
  D: { headR: 0.275, torso: 0.47, neck: 0.12, ua: 0.27, fa: 0.26, th: 0.38, sh: 0.38, rA: 0.034, rL: 0.04, wk: 0.92, shW: 0.205, hipW: 0.045, ank: 0.075 },   // reference proportions: head ~28 % of the height on a long thin neck, legs a little thicker than the bare forearms
  drawFace(F, G2, t, ch) { FACES[ch.fstyle](F, EXPR, t); },
  build(ch, k) { const T = k.D.torso;
    // a real hoodie on a slim boy: loose body that falls straight over the hips (no seat drawn), oversized and solid like a tee: no hem band, falls straight to below the hips, soft shoulders
    const BOT = -0.21, hh = (T - BOT) / 2;
    // oversized but the boy inside is thin: flat front-to-back, straight sides that widen a little from the shoulders down to the hem (a soft trapezoid, no barrel)
    reshape(ch.o.chest, G2g(ellipGeo(0.148, 0.28, hh, 32, 24, (x, y, z) => { const u = (z + hh) / (2 * hh), n = 0.55;
      const zn = Math.min(1, Math.abs(z / hh)), cyl = u < 0.8 ? 0.8 / Math.max(Math.sqrt(1 - zn * zn), 1e-3) : 1;   /* straight sides and a flat hem below the shoulders */
      const xc = Math.min(1, Math.abs(x * cyl / 0.148)), yc = Math.min(1, Math.abs(y * cyl / 0.28));
      const sx = Math.sign(x) * Math.pow(xc, n) * 0.148, sy = Math.sign(y) * Math.pow(yc, n) * 0.28;
      const top = u > 0.86 ? lerp(1, 0.9, (u - 0.86) / 0.14) : 1, kx = lerp(1.0, 0.86, u) * top * (u < 0.8 ? 0.8 : 1), ky = lerp(1.0, 0.8, u) * top * (u < 0.8 ? 0.8 : 1);
      const zz = u > 0.84 ? z - (u - 0.84) * hh * 0.5 : z; return [sx * kx, sy * ky, zz]; }, [0, 0, BOT + hh])));
    reshape(ch.o.pelvis, G2g(ellipGeo(0.085, 0.11, 0.08)));   // hidden under the hoodie; only the leg tops show below the hem
    // hoodie as in the user's reference: full baggy sleeves to the wrist with a ribbed cuff, the hood lying as a thick collar round the neck with a light lining,
    // long drawstrings with tips, a big kangaroo pocket with slanted side openings
    for (const sn of ['L', 'R']) { const D = k.D, w = k.wk;   /* the cast resets every mesh scale each frame: change the geometry, not the scale */
      reshape(ch.o['ua' + sn], G2g(capsuleGeo(D.ua, D.rA * 1.5 * w, D.rA * 1.45 * w)));             // upper sleeve
      reshape(ch.o['fa' + sn], G2g(capsuleGeo(D.fa - 0.085, D.rA * 1.45 * w, D.rA * 1.35 * w)));     // lower sleeve, loose
      reshape(ch.o['cf' + sn], G2g(capsuleGeo(0.045, D.rA * 1.22 * w, D.rA * 1.18 * w)));             // ribbed cuff at the wrist
      const sd = sn === 'L' ? 1 : -1; CK.attach(ch, 'chest', k.E3(0.06, 0.06, 0.056, HOOD, k.ol), [-0.004, sd * (k.D.shW - 0.008), T - 0.078]); }   // soft dropped shoulder
    { const sh = new THREE.Shape(); sh.moveTo(-0.112, 0); sh.lineTo(0.112, 0); sh.lineTo(0.112, 0.07); sh.lineTo(0.075, 0.165); sh.lineTo(-0.075, 0.165); sh.lineTo(-0.112, 0.07); sh.closePath();
      const pg = new THREE.ExtrudeGeometry(sh, { depth: 0.014, bevelEnabled: false }); pg.applyMatrix4(new THREE.Matrix4().set(0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1)); pg.computeVertexNormals();
      CK.attach(ch, 'chest', M(pg, POCK, 0.004), [0.124, 0, BOT + 0.07], Ry(-0.03)); 
      const ln = (pts) => CK.attach(ch, 'chest', M(G2g(tubeGeo(pts.map(q => V3(0.0158, q[0], q[1])), 0.0032, 5)), INK, 0), [0.124, 0, BOT + 0.07], Ry(-0.03));
      ln([[-0.112, 0], [0.112, 0], [0.112, 0.07], [0.075, 0.165], [-0.075, 0.165], [-0.112, 0.07], [-0.112, 0], [0.11, 0]]);   // pocket outline
      for (const sd of [-1, 1]) ln([[sd * 0.098, 0.064], [sd * 0.063, 0.152]]); }   // slanted hand openings                                                                                          // kangaroo pocket
    CK.attach(ch, 'neck', k.E3(0.08, 0.15, 0.07, HOOD, k.ol * 0.8), [-0.085, 0, -0.03], Ry(-0.45));                                                               // hood bulk on the back
    { const ring = (R, rz, lift) => Array.from({ length: 33 }, (_, i) => { const a = i / 32 * 6.283, c = Math.cos(a); return V3(0.012 + R * c, R * 1.18 * Math.sin(a), lift + (c > 0 ? -0.05 * c : -0.03 * c) * rz); });
      CK.attach(ch, 'neck', M(G2g(tubeGeo(ring(0.1, 1, -0.008), 0.038, 12)), HOOD, 0.005), [0, 0, 0]);                                                            // the hood bunched round the neck
      CK.attach(ch, 'neck', M(G2g(tubeGeo(ring(0.07, 1, 0.004), 0.016, 8)), LINING, 0.002), [0, 0, 0]); }                                                       // lining showing inside
    for (const sd of [-1, 1]) { CK.attach(ch, 'chest', k.E3(0.005, 0.006, 0.085, GLV, 0.002), [0.112, sd * 0.034, T * 0.66]);                                     // drawstrings
      CK.attach(ch, 'chest', k.E3(0.007, 0.008, 0.016, AGLET, 0.002), [0.112, sd * 0.034, T * 0.66 - 0.095]); }                                                   // tips
  } };



// ---------------------------------------------------------------- "kflat": the proportions of the user's 2026-12-13 reference (a tall thin stickman in a long boxy hoodie):
// a big round head on a short thin neck, a straight narrow hoodie to the crotch (a little narrower than the head), long thin sleeves with the hands at the hem,
// small black mitten hands, thin dark-grey legs, small black shoes. Purple hoodie, Kirito's bolt. Face: the live face (fstyle 4), 'bored' by default.
// kflat hands: 'mitten' = the sleeve end painted black (default, every normal shot); 'real' = real black wrist + fingers (close-ups of holding, lifting, using fingers)
function kflatHands(ch, mode) { const real = mode === 'real';
  for (const sn of ['L', 'R']) { const H = ch.hands[sn]; if (!H._g0) continue;
    reshape(ch.o['fa' + sn], real ? H._slvLong : H._slvShort); H._tip.visible = !real; H._tip.traverse(c => c.visible = !real);
    reshape(H.palm, H._g0.palm); H.f.flat().forEach((m, i) => reshape(m, H._g0.f[i])); H.th.forEach((m, i) => reshape(m, H._g0.th[i]));
    for (const m of [H.palm, ...H.f.flat(), ...H.th]) { m.visible = real; m.traverse(c => c.visible = real); } }
  ch.handMode = mode; }

CK.CAST.kflat = { s: 1, skin: () => BLACK, top: () => HOOD, pant: () => JOG, shoe: () => BLACK, handMat: () => BLACK, forearm: () => HOOD, handK: 1.0, face0: 'normal, level, smile',
  // measured on the ref in head diameters (Hd = 0.42 m): height ~5 Hd, hoodie 2.3 Hd (hem to shoulder), legs below the hem 1.8 Hd, hoodie 0.8-0.87 Hd wide,
  // the head sits almost on the shoulders (the neck shows only inside the hood opening), sleeves hug the body, hands end at the hem, legs 0.18 Hd thick, nearly touching
  D: { headR: 0.21, torso: 0.8, neck: 0.1, ua: 0.42, fa: 0.4, th: 0.375, sh: 0.37, rA: 0.026, rL: 0.036, wk: 1, shW: 0.138, hipW: 0.046, ank: 0.07 },
  drawFace(F, G2, t, ch) { FACES[ch.fstyle ?? 5](F, EXPR, t, ch); },   // default: the approved dot face F6
  build(ch, k) { const T = k.D.torso, BOT = -0.1, hh = (T - BOT) / 2, AX = 0.122, AY = 0.178, FX = AX * Math.pow(0.6, 0.38);   // FX/FY: the real half depth / width of the box
    reshape(ch.o.chest, G2g(ellipGeo(AX, AY, hh, 32, 24, (x, y, z) => { const u = (z + hh) / (2 * hh), n = 0.38;   // a straight box, a touch wider at the hem, rounded shoulders
      const zn = Math.min(1, Math.abs(z / hh)), cyl = u < 0.9 ? 0.6 / Math.max(Math.sqrt(1 - zn * zn), 1e-3) : 1;
      const xc = Math.min(1, Math.abs(x * cyl / AX)), yc = Math.min(1, Math.abs(y * cyl / AY)), sx = Math.sign(x) * Math.pow(xc, n) * AX, sy = Math.sign(y) * Math.pow(yc, n) * AY;
      const fl = 1.04 - 0.08 * u, shd = u > 0.9 ? 0.72 + 0.28 * Math.sqrt(Math.max(0, 1 - Math.pow((u - 0.9) / 0.1, 2))) : 1;
      return [sx * shd, sy * fl * shd, z]; }, [0, 0, BOT + hh])));
    reshape(ch.o.pelvis, G2g(ellipGeo(0.07, 0.09, 0.07)));
    reshape(ch.o.neck, G2g(capsuleGeo(k.D.neck + 0.06, 0.021, 0.021)));   // a thin black neck stick, clearly visible between the hood and the head (ref)
    CK.attach(ch, 'chest', k.E3(0.03, 0.07, 0.06, BLACK, 0), [0.03, 0, T - 0.03]);   // the dark hood opening behind the neck
    for (const sn of ['L', 'R']) { const D = k.D;
      reshape(ch.o['ua' + sn], G2g(capsuleGeo(D.ua, 0.05, 0.048)));
      // hands (user 2026-12-13): by default no hand, the sleeve's end is just "painted black" (a black tip of the same thickness, continuing the arm);
      // in close-ups where he holds or uses something, kflatHands(ch, 'real') shows the real black wrist and fingers
      const H = ch.hands[sn]; H._g0 = { palm: H.palm.geometry, f: H.f.flat().map(m => m.geometry), th: H.th.map(m => m.geometry) };
      H._slvShort = G2g(capsuleGeo(D.fa - 0.115, 0.048, 0.046)); H._slvLong = G2g(capsuleGeo(D.fa - 0.03, 0.048, 0.045));
      reshape(ch.o['fa' + sn], H._slvShort);
      const tip = M(G2g(capsuleGeo(0.085, 0.0445, 0.042)), BLACK, k.ol); ch.o['fa' + sn].add(tip); tip.position.set(0, 0, D.fa - 0.118); H._tip = tip;
      const sd = sn === 'L' ? 1 : -1; CK.attach(ch, 'chest', k.E3(0.054, 0.054, 0.056, HOOD, k.ol), [0.034, sd * D.shW, T - 0.06]);   // shoulder caps sit over the body edge
    }
    kflatHands(ch, 'mitten');
    // pocket: 0.47 Hd wide, 0.34 Hd tall, a darker patch with slanted openings, ink-lined
    { const sh = new THREE.Shape(); sh.moveTo(-0.088, 0); sh.lineTo(0.088, 0); sh.lineTo(0.088, 0.085); sh.lineTo(0.058, 0.138); sh.lineTo(-0.058, 0.138); sh.lineTo(-0.088, 0.085); sh.closePath();
      const pg = new THREE.ExtrudeGeometry(sh, { depth: 0.008, bevelEnabled: false }); pg.applyMatrix4(new THREE.Matrix4().set(0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1)); pg.computeVertexNormals();
      const at = [FX * 1.03 + 0.002, 0, BOT + 0.07]; CK.attach(ch, 'chest', M(pg, POCK, 0.003), at);
      const ln = (pts) => CK.attach(ch, 'chest', M(G2g(tubeGeo(pts.map(q => V3(0.0095, q[0], q[1])), 0.0026, 5)), INK, 0), at);
      ln([[-0.088, 0], [0.088, 0], [0.088, 0.085], [0.058, 0.138], [-0.058, 0.138], [-0.088, 0.085], [-0.088, 0], [0.086, 0]]); }
    // hood: a big hood behind the lower half of the head (its edges frame the neck from the front), lying on the upper back with a V seam
    CK.attach(ch, 'chest', k.E3(0.07, 0.13, 0.17, HOOD, k.ol), [-FX + 0.02, 0, T - 0.04]);
    for (const sd of [-1, 1]) CK.attach(ch, 'chest', M(G2g(tubeGeo([V3(-FX - 0.05, sd * 0.08, T + 0.04), V3(-FX - 0.045, 0, T - 0.14)], 0.003, 5)), INK, 0));
    { const ring = Array.from({ length: 33 }, (_, i) => { const a = i / 32 * 6.283, c = Math.cos(a); return V3(0.012 + 0.07 * c, 0.088 * Math.sin(a), c > 0 ? -0.075 * c : 0.07 * -c); });
      CK.attach(ch, 'chest', M(G2g(tubeGeo(ring, 0.028, 10)), HOOD, 0.004), [0, 0, T - 0.005]); }   // the hood edge: dips low in front (the neck shows), rises at the back
    for (const sd of [-1, 1]) { CK.attach(ch, 'chest', M(G2g(tubeGeo([V3(FX + 0.008, sd * 0.026, T - 0.07), V3(FX + 0.012, sd * 0.03, T - 0.24)], 0.0045, 5)), GLV, 0.0015));
      CK.attach(ch, 'chest', k.E3(0.008, 0.008, 0.016, GLV, 0.0015), [FX + 0.012, sd * 0.03, T - 0.25]); }
  } };

// kflatEgg (test, user 2026-12-13 "форма лица как тут"): the same Kirito with a longer, inverted-egg head: a fuller cranium, a narrower jaw.
// The face is drawn on the sphere and bent by the same function, so the features stay on the surface.
const eggSq = (R) => (x, y, z) => { const zn = z / R, k = 0.955 + 0.075 * zn - 0.05 * Math.max(0, -zn) * Math.max(0, -zn); return [x * k, y * k, z * 1.16]; };
CK.CAST.kflatEgg = Object.assign({}, CK.CAST.kflat, { headSq: eggSq(CK.CAST.kflat.D.headR),
  drawFace(F, G2, t, ch) { FACES[ch.fstyle ?? 5](F, EXPR, t, ch); const f = eggSq(R_HEAD); for (const v of F.vs) { const [x, y, z] = f(v.x, v.y, v.z); v.set(x, y, z); } } });

const D0 = CK.CAST.kref.D, arm = D0.ua + D0.fa, hz = (D0.th + D0.sh) * 0.985 + 0.125, shZ = hz + D0.torso - 0.06, hl = (z, h) => z - h + 0.8;
const RELAX = [0.25, 0.12, 0.14, 0.17, 0.2];   /* relaxed, nearly straight fingers (a tight curl reads as a claw from the front) */
const IDLE = CK.P0({ hz, LHr: 0.9, RHr: 0.9, LF: [0.01, 0.052], RF: [-0.01, -0.052], LHc: RELAX, RHc: RELAX, LH: [0.03, D0.shW + 0.085, hl(shZ - arm * 0.93, hz)], RH: [0.03, -D0.shW - 0.085, hl(shZ - arm * 0.93, hz)] });


Object.assign(CK.CAST.kflat.D,{headR:.2195,torso:.72,ua:.357,fa:.336,hipW:.092,th:.45,sh:.444,rL:.0414,shW:.176,ank:.099})
const FD = CK.CAST.kflat.D, fz = (FD.th + FD.sh) * 0.985 + 0.125, fsh = fz + FD.torso - 0.06, farm = FD.ua + FD.fa;
const FIDLE = CK.P0({ hz: fz, LF: [0.01, 0.05], RF: [-0.01, -0.05], LHr: 0.9, RHr: 0.9, LH: [0.1, FD.shW - 0.005, hl(fsh - farm * 0.88, fz)], RH: [0.1, -FD.shW + 0.005, hl(fsh - farm * 0.88, fz)] });
LIVE.tl = [[0, 'serious']];   // (F5 timeline unused: the head angles come from the F6 preset)
const pi=Math.PI, sinT=Math.sin, cosT=Math.cos,random=rng(219),smooth=(t,a,b)=>ss((t-a)/(b-a)),pulse=(t,a,b,c,d)=>smooth(t,a,b)*(1-smooth(t,c,d))
const cubeZ=new THREE.BoxGeometry(),ballZ=new THREE.SphereGeometry(1,16,12),matsZ={},batchZ={}
function matZ(col){return matsZ[col]??=(col[0]=='!'?new THREE.MeshBasicMaterial({color:col.slice(1)}):new THREE.MeshLambertMaterial({color:col}))}
function objZ(parent,col,x,y,z,l,w,h,geo=cubeZ){
 let m=new THREE.Mesh(geo,typeof col=='string'?matZ(col):col);m.position.set(x,y,z);m.scale.set(l,w,h);parent.add(m);return m}
function canvasMap(w,h,draw){
 const sheet=document.createElement('canvas');sheet.width=w;sheet.height=h;draw(sheet.getContext('2d'),w,h)
 const tx=new THREE.CanvasTexture(sheet);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=4;return tx
}
const shadeTex=canvasMap(128,128,c=>{let a=c.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,"white");a.addColorStop(.48,"#ffffffb0");a.addColorStop(1,"#ffffff00");c.fillStyle=a;c.fillRect(0,0,128,128)})
function floorZ(){return objZ(scene,new THREE.MeshBasicMaterial({color:0x080f28,map:shadeTex,transparent:true,opacity:.82,depthWrite:false}),0,0,.026,.69,.33,1,new THREE.CircleGeometry(1,24))}
const shadowZ=floorZ()
const castShadow=floorZ()
castShadow.renderOrder=2;shadowZ.renderOrder=2
let poseZ=FIDLE,xxZ=0,yawZ=0
const heroZ=CK.person('kflat',{id:'lead',home:()=>[V3(xxZ,0,0),yawZ],keys:()=>poseZ});heroZ.fstyle=5
let outfit
function wardrobe(J,index,t,jog){
 if(outfit){outfit.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()});scene.remove(outfit)}
 outfit=new THREE.Group();scene.add(outfit)
 const mode=index%3,wide=[.195,.212,.233][mode],bold=[.003,.0014,.004][mode],hood=['#c6c7d2','#857abf','#754ed3'][mode],low=['#737392','#4a466c','#322854'][mode]
 function paint(a,b){
 return new THREE.ShaderMaterial({uniforms:{lit:{value:hex(a)},shade:{value:hex(b)},beat:{value:clockT},kind:{value:mode},detail:{value:0}},vertexShader:`
 varying vec3 worldPt;varying vec3 N;varying vec3 V;varying vec3 p;
 void main(){worldPt=(modelMatrix*vec4(position,1.)).xyz;N=normalMatrix*normal;vec4 mv=modelViewMatrix*vec4(position,1.);V=-mv.xyz;p=position;gl_Position=projectionMatrix*mv;}`,
 fragmentShader:`
 uniform vec3 lit,shade;uniform float beat,kind,detail;varying vec3 N,V,p,worldPt;
 void main(){vec3 n=normalize(N);vec3 nw=n*mat3(viewMatrix);
 // Shop bays are centred at -4 + 8*i along the left pavement.
 float bay=(worldPt.y+4.)/8.;
 float i=floor(bay+.5);
 float dy=sin(6.283185*(i-bay))*1.45;
 float falloff=1.-smoothstep(1.2,4.,8.*abs(i-bay));
 float warm=smoothstep(.16,.84,abs(mod(bay+1.,4.)-2.));
 vec3 lightDir=normalize(vec3(-5.9-worldPt.x,dy,3.0-worldPt.z));
 float key=dot(nw,normalize(vec3(-.32,.76,.81)));
 float cel=smoothstep(-.18,.02,key);
 vec3 rgb=mix(shade,lit,cel)*vec3(.76,.84,.97);
 float facing=max(0.,dot(nw,lightDir));
 vec3 hue=mix(vec3(.38,.62,1.),vec3(1.,.17,.13),warm);
 float exposure=.23+.77*falloff;
 rgb+=exposure*facing*facing*hue*(.078+.39*lit);
 float edge=1.-clamp(abs(dot(n,normalize(V))),0.,1.);
 rgb+=.065*hue*smoothstep(.28,.92,edge)*pow(facing,3.)*exposure;
 // Cool indirect light on downward-facing surfaces, with softer shop bounce.
 float ground=pow(max(0.,-nw.z),1.6)/(1.+.64*worldPt.z);
 rgb+=ground*(vec3(.028,.055,.134)+hue*.038*exposure);
 if(detail>0.5){
   float z=p.z,x=abs(p.y);
   float hem=abs(z+.086-.008*sin(21.*p.y));
   rgb*=1.-.35*(1.-smoothstep(.001,.005,hem));
   float crease=abs(z-.035-.52*x-.016*sin(17.*p.y));
   rgb*=1.-.24*(1.-smoothstep(.001,.006,crease))*smoothstep(.088,.184,x);
   rgb*=1.-.22*smoothstep(.64,.75,z);
 }
 rgb+=vec3(.37,.038,.016)*pow(max(0.,nw.y),2.)*(.42+.32*sin(beat*7.));
 rgb+=vec3(.08,.17,.28)*smoothstep(.44,.94,edge)*max(0.,nw.z);
 gl_FragColor=vec4(rgb,1.);
 #include <colorspace_fragment>
 }`})}
 function put(parent,geom,a=hood,b=low,ink=bold){
 let m=new THREE.Mesh(geom,paint(a,b));parent.add(m)
 if(ink){let rim=new THREE.Mesh(geom,inkMat(ink));m.add(rim)}
 return m}
 function cord(parent,arr,r,a,b,ink=.0008){
 return put(parent,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(arr),32,r,10,false),a,b,ink)}
 function egg(parent,pos,scale,a,b){
 let geo=new THREE.SphereGeometry(1,48,32);geo.scale(...scale);let m=put(parent,geo,a,b,bold*.6);m.position.copy(pos);return m}
 const o=heroZ.o
 for(let e of heroZ.extra)e.mesh.visible=false
 for(let n of ['chest','uaL','uaR','faL','faR'])o[n].visible=false
 if(!o.head.userData.changed){o.head.userData.changed=true;o.head.material=paint(['#302b40','#373447','#252139'][mode],['#1c1928','#191827','#100e20'][mode])
  for(const hand of Object.values(heroZ.hands)){
   hand.wrist=new THREE.Mesh(new THREE.SphereGeometry(1,20,12),o.head.material)
   hand.wrist.scale.set(.033,.033,.052)
   scene.add(hand.wrist)
   for(const piece of [hand.palm,...hand.f.flat(),...hand.th]){
    piece.material=o.head.material
    for(const child of piece.children)if(child.material?.uniforms?.w)child.material.uniforms.w.value=.00135
   }
  }
 }
 for(let child of o.head.children)if(child.material?.uniforms?.w)child.material.uniforms.w.value=bold
 const coat=new THREE.Group();outfit.add(coat);coat.position.copy(o.chest.position);coat.quaternion.copy(o.chest.quaternion)
 coat.scale.set(1,1.02,.94)
 function cloth(fn,parent,a,b,w=bold){
 const vs=[],ix=[],N=32,M=44
 for(let i=0;i<=M;i++)for(let j=0;j<N;j++){
 const v=fn(i/M,j*2*Math.PI/N);vs.push(v.x,v.y,v.z)
 let l=i*N+j,r=i*N+(j+1)%N;if(i<M)ix.push(l,r,l+N,r,r+N,l+N)}
 let geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(vs,3));geo.setIndex(ix);geo.computeVertexNormals();return put(parent,geo,a,b,w)}
 const wind=.55+.24*sinT(4*t)+.17*sinT(9*t)
 const kick=Math.max(0,t-4.22),snap=sinT(14*kick)*Math.exp(-3*kick)
 const flap=.004*wind+.012*jog+.012*snap
 coat.scale.x+=.034*sinT(3*t)
 for(const side of ['L','R']){
 o['tg'+side].visible=o['sh'+side].visible=false
 const a=J['an'+side],k=J['kn'+side],h=J['hj'+side]
 cord(outfit,[a.clone().lerp(k,.4),a,a.clone().add(V3(.018,0,-.051))],.041,'#302b40','#1c1928')
 const leg=new THREE.CatmullRomCurve3([a,a.clone().lerp(k,.55),k.clone().lerp(a,.18),k,k.clone().lerp(h,.18),h.clone().lerp(k,.55),h])
 cloth((u,b)=>{
 u=.12+.88*u
 let d=leg.getTangent(u),x=V3(1,0,0).cross(d).normalize(),y=d.clone().cross(x)
 // Taper from upper thigh through the knee, calf and ankle
 const bulge=(c,w)=>Math.exp(-(((u-c)/w)**2))
 let r=(.039+.037*smooth(u,.12,.138))+.005*smooth(u,.04,.4)+.016*smooth(u,.51,.82)+.014*bulge(.29,.119)+.005*bulge(.49,.06)
 let fold=.034*sinT(74*u+sinT(2*b))*(bulge(.43,.09)+bulge(.08,.05))
 return leg.getPoint(u).addScaledVector(x,r*(.987+fold)*cosT(b)).addScaledVector(y,(r+.009*bulge(.75,.16))*(1+fold)*sinT(b))
 },outfit,'#777b97','#393a56',.003)
 }
 o.neck.visible=false
 const baseNeck=J.neck.clone().add(ap(J.Mc,0,0,-.062))
 const nape=J.hc.clone().add(ap(J.Mh,0,0,-.145))
 cloth((u,a)=>{
 let r=.052+.021*(1-u)**3+.009*u*u
 return baseNeck.clone().lerp(nape,u).add(ap(J.Mc,r*.94*cosT(a),r*sinT(a),0))
 },outfit,'#302b40','#1c1928',.001)
 const depth=wide*.704
 cloth((u,a)=>{
 let z=-.128+.911*u,fl=1.18-.20*smooth(u,.0,.55)+.067*sinT(4*u)-.752*smooth(u,.806,1)
 let ripple=.022*sinT(6*a+u*2+.45*sinT(t*5))+.017*sinT(11*a+u*7)*(1-u)
 return V3(depth*Math.cos(a)*(fl+ripple),wide*Math.sin(a)*(fl+ripple),z+.01*Math.cos(a*3)*(1-u)+flap*(1-u)**4*(.6-.6*Math.cos(a)+.48*sinT(3*a+10*t)))
 },coat,hood,low).material.uniforms.detail.value=1
 function smoothstep2(t,a,b){return ss((t-a)/(b-a))}
 for(let s of [-1,1]){
 let sn=s>0?'L':'R',sh=J['sh'+sn].clone(),el=J['el'+sn].clone(),wr=J['wr'+sn].clone()
 sh.add(ap(J.Mc,.01,s*.009,-.012));el.add(ap(J.Mc,0,s*.013,0))

 const axis=new THREE.CatmullRomCurve3([wr,wr.clone().lerp(el,.62),el.clone().lerp(wr,.21),el,el.clone().lerp(sh,.21),sh],false,'catmullrom',.45)
 const skin='#302b40',dim='#1c1928'
 cloth((u,a)=>{
 let p=axis.getPoint(u),d=axis.getTangent(u),x=V3(0,1,0).cross(d).normalize(),y=d.clone().cross(x)
 let r=.033+.015*Math.sin(Math.min(1,u/.55)*pi)**2+.012*u
 return p.addScaledVector(x,r*cosT(a)).addScaledVector(y,r*sinT(a))
 },outfit,skin,dim,.0016)
 let d=sh.clone().sub(el).normalize(),x=V3(0,1,0).cross(d).normalize(),y=d.clone().cross(x)
 cloth((u,a)=>{
 let p=sh.clone().addScaledVector(d,-.247+.317*u+.008*sinT(a*3+6*t)*(1-u)**3)
 p.add(ap(J.Mc,0,-s*.052*u**4,.016*u*u))
 let r=(.088-.01*u+.003*cosT(5*a+u*3)+.003*sinT(8*t+a)*(1-u))*(1-.995*smooth(u,.76,1))*(.66+.34*smooth(u,0,.033))
 return p.addScaledVector(x,r*cosT(a)).addScaledVector(y,r*sinT(a))
 },outfit,hood,low,.0027)
 const joint=heroZ.hands[sn].wrist
 joint.position.copy(wr)
 joint.quaternion.setFromUnitVectors(ZUP,el.clone().sub(wr).normalize())
 J['palm'+sn]=heroZ.hands[sn].palm.position.clone()
 }
 egg(coat,V3(0,0,.726),[.098,.112,.028],"#838398","#50516c")
 outfit.traverse(m=>m.userData.__kir=true)
}

function runner(side){
 const g=new THREE.Group();scene.add(g)
 const skin=new THREE.MeshToonMaterial({color:'#332c42'})
 function flesh(x,y,z,l,w,h,r=0){
 const m=new THREE.Mesh(ballZ,skin);g.add(m);m.position.set(x,y,z);m.scale.set(l,w,h);m.rotation.y=r;return m}
 flesh(-.009,0,-.039,.067,.049,.059)
 flesh(.049,0,-.044,.103,.048,.045,.28)
 flesh(.119,0,-.068,.056,.062,.03)
 for(let i=0;i<5;i++)flesh(.171-.008*i,(side==='L'?1:-1)*(-.044+.023*i),-.079,.029-.002*i,.015-.001*i,.018-.001*i)
 const shadow=floorZ();shadow.scale.set(.186,.088,1)
 return (j,pitch)=>{
 heroZ.o['ft'+side].visible=heroZ.o['so'+side].visible=false
 for(const m of g.children)m.material=heroZ.o.head.material
 g.position.copy(j['an'+side]);g.rotation.set(0,pitch,yawZ+(side==='L'?1:-1)*.09,'ZYX')
 shadow.position.copy(g.position);shadow.position.x+=.05;shadow.position.z=.012;shadow.material.opacity=.83*(1-smooth(g.position.z,.105,.33))
 }}
const leftZ=runner('L'),rightZ=runner('R')

heroZ.spec.handK=1.13
kflatHands(heroZ,'real')
const serial=canvasMap(256,128,c=>{c.fillStyle='#171a2b';c.fillRect(0,0,256,128);c.fillStyle='#efebd9';c.font='bold 116px sans-serif';c.textAlign='center';c.fillText('417',128,105)})
const badge=new THREE.Mesh(new THREE.PlaneGeometry(.262,.132),new THREE.MeshBasicMaterial({map:serial}));scene.add(badge)
const earT=objZ(scene,'!#8be8ff',0,0,0,.026,.019,.034,ballZ)
let clockT=0
const pull=()=>0
function sample(t,options){
 clockT=t;cache.clear();heroZ._c.clear();EXPR=0
 const S=(a,b)=>smooth(t,a,b),P=(a,b,c,d)=>pulse(t,a,b,c,d),mix=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k))
 const duck=P(16.57,16.97,17.11,17.53),grab=P(17.41,17.8,18.84,19.32)
 const spin=S(17.97,18.87)**1.48,wind=P(19.39,19.91,19.945,20.116)
 const palm=P(19.94,20.133,20.34,21.32),push=P(20.20,20.37,20.53,21.1)
 const phone=P(23.72,24.36,27.14,27.86),run=P(35.28,35.64,36.61,36.92),clash=S(36.777,37.0),dash=S(35.43,37.01)
 const prep=P(35,35.34,35.38,35.74),breath=sinT(3.7*t),stride=sinT((t-35.36)*14)
 const shock=S(37.08,38.63),lift=S(32.95,34.25),load=P(36.24,36.66,36.77,36.97),recoil=P(37.09,37.37,37.38,37.83)
 xxZ=options.rootMotion?0+2.63*dash-.122*wind+.101*push-.132*recoil:0;yawZ=.96*grab*(2*spin-1)

 function arm(s){
 let v=[.118+.026*sinT(2.75*t+s)+.043*s*breath,s*(.248+.009*sinT(3*t)),.718+.016*s*sinT(t*2.16)]
 v=mix(v,[.38,s*.28,1.06],duck)
 v=mix(v,s<0?[.65,-.14,1.34]:[.31,.29,1.21],grab)
 v=mix(v,s<0?[-.13,-.345,1.14]:[.39,.23,1.2],wind)
 v=mix(v,s<0?[.842,-.122,1.31]:[-.19,.33,1.04],palm)
 if(s<0)v=mix(v,[.001,-.227,1.75],phone)
 v=mix(v,[.24-.36*s*stride,.262*s,1.19-.28*s*stride],run)
 v=mix(v,s<0?[-.26,-.34,1.29]:[.63,.26,1.44],load)
 if(s<0)v=mix(v,[.865,-.15,1.46],clash)
 else v=mix(v,[.09,.32,1.15],clash)
 return v}
 let fist=[.85,.93,.95,.97,.94],open=[.21,.09,.15,.22,.29]
 heroZ.dotEmo=t<16.5?'serious':t<21?'angry':t<34.23?'serious':t<35.28?'smug':'angry'
 poseZ={...FIDLE,idle:0,hz:1.01-.441*duck-.124*grab-.094*palm-.162*prep-.108*run-.14*clash-.108*wind-.1*recoil+.005*breath,
 lean:.045+.109*push+.11*recoil+.71*duck+.23*grab+.26*palm+.37*prep+.29*run+.26*clash,twist:-.48*wind-.4*load+.31*palm+.18*run*stride+.26*clash+.11*phone,hipYaw:-.11*stride*run,roll:.03*breath,
 hp:.069+.044*P(25,25.41,25.54,25.93)-.35*duck-.2*palm-.15*grab-.16*phone-.51*lift+.27*run+.12*clash+.013*breath,hyw:-.17*phone-.24*P(14.95,15.89,16.23,16.57),hr:-.13*phone,
 LF:[.084+.28*duck+.2*grab-.38*run*stride+.25*clash,.115],RF:[-.082-.22*duck-.14*grab+.38*run*stride-.23*clash,-.116],
 LFz:run*.33*Math.max(0,stride),RFz:run*.33*Math.max(0,-stride),LH:arm(1),RH:arm(-1),
 LHc:mix(open,fist,.23+.65*grab+.72*clash),RHc:mix(mix(open,fist,grab+load+clash*(1-load)),[.53,.08,.17,.81,.94],phone),LHr:.78,RHr:.76+.88*phone+1.21*palm,RHf:.44*phone+.37*palm,LHf:0,poleL:[-.72,.64,-.6],poleR:[-.63,-.82,-.79]}
 // Gaze anticipates the chest. Delayed settling is evaluated in shot time.
 const lazy=1-Math.max(duck,grab,wind,palm,run,clash,prep)
 const scan=q=>-.36*pulse(q,13.75,14.25,14.57,15.18)+.23*pulse(q,15.12,15.5,15.86,16.35)-.28*pulse(q,16.32,16.59,16.98,17.42)+.43*pulse(q,17.77,18.46,18.68,19.27)-.24*pulse(q,19.23,19.57,19.72,20.08)+.17*pulse(q,21.31,22.56,23.11,23.81)-.17*pulse(q,24.75,25.26,25.73,26.8)+.14*pulse(q,27.18,27.74,27.89,28.43)
 poseZ.hyw+=scan(t)+lazy*(.057*sinT(2.63*t)+.031*sinT(4.6*t))-.25*run*stride
 poseZ.twist+=.38*scan(t-.19)+.052*lazy*sinT(2.5*t-.42)
 poseZ.hp+=.118*P(14,15,15.65,16.41)+.17*P(22.32,23.37,23.63,24.33)+.105*P(25.87,26.22,26.35,26.85)+.16*P(27.36,27.89,28.14,28.57)-.23*P(29.7,32.14,32.84,33.88)+.092*P(33.8,34.42,34.61,35.3)-.29*run-.13*duck+.036*sinT(4.21*t)*lazy
 poseZ.hr+=.082*sinT(2.79*t)*lazy+.109*grab-.13*wind+.13*P(33.26,34.31,34.54,35.2)
 poseZ.lean+=lazy*(.055+.033*sinT(3*t-.24))+.12*wind
 poseZ.hy=.046*sinT(1.93*t)*lazy+.05*grab-.043*wind
 poseZ.roll+=-.054*sinT(1.93*t-.32)*lazy-.082*grab+.056*stride*run
 poseZ.shrug=-.43*lazy+.36*duck+.18*breath
 poseZ.slump=.82*lazy
 poseZ.hz+=lazy*(.009*sinT(3*t)-.017)+run*.044*cosT((t-35.36)*28)
 poseZ.LH[2]-=.035*lazy
 poseZ.RH[2]-=.035*lazy*(1-phone)
 poseZ.LH[1]+=.04*lazy
 poseZ.RH[1]-=.04*lazy*(1-phone)
 const foot=(sn,off)=>{
 let u=((t-35.38)*2.23+off+100)%1,k=clamp((u-.36)/.64,0,1),arc=sinT(pi*k)**2
 let x=u<.36?.194-.405*u/.36:lerp(-.211,.194,ss(k))-.257*sinT(2*pi*k)*arc
 let pitch=arc*(.83+.7*cosT(pi*k))
 poseZ[sn+'F'][0]=lerp(poseZ[sn+'F'][0],x,run)
 poseZ[sn+'Fz']=run*(arc*(.24+.106*cosT(pi*k))+.147*sinT(pitch))
 return run*pitch}
 const pl=foot('L',0),pr=foot('R',.5)
 Object.assign(poseZ,options.pose||{});if(options.emotion)heroZ.dotEmo=options.emotion
 const J=CK.pose(heroZ,t);wardrobe(J,0,t,run);leftZ(J,pl);rightZ(J,pr)
 shadowZ.position.set(xxZ,0,.017);castShadow.visible=false
 badge.position.copy(J.hip).add(ap(J.Mc,-.158,0,.484));badge.quaternion.copy(heroZ.o.chest.quaternion);badge.rotateZ(-pi/2);badge.rotateX(pi/2)
 earT.position.copy(J.hc).add(ap(J.Mh,.013,-.196,-.022))
 return J
}
const poses={idle:14.8,duck:17,reach:20.24,listen:24.8,sprint:35.87,impact:37}
scene.name='Kirito 417'
function update(seconds=0, options={}){
 const t=options.time??(options.preset?poses[options.preset]:14.8+.57*Math.sin(seconds*.91))
 if(!Number.isFinite(t))throw Error('Unknown pose or invalid time')
 return sample(t,options)
}
function dispose(){
 scene.removeFromParent()
 scene.traverse(o=>{o.geometry?.dispose();for(const mat of [o.material].flat()){mat?.map?.dispose();mat?.dispose()}})
 scene.clear()
}
update()
return {root:scene,update,poses,dispose}
}
