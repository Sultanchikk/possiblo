// c12 "One, two, three" (absorb_touch, ch-F): the cooled giant in the river, the hammer let go, the chain of three hands, Vey human again.
// One scene for the whole chunk: every shot of film/absorb_touch/shots/c12.yml in order at its dur (cuts on the frame). Shot table: SHOTS below.
const CK = (await import('./scenes/lib/cast.js')).castKit({ THREE, scene, toon, flatM, M, geo, setGeo, ellipGeo, capsuleGeo, tubeGeo, V3, clamp, lerp, ss, rng, hex,
  segPlace, place, Rz, Ry, Rx, mul, ap, ik, keyed, EASE, P, BASE, Face, proj, quad, ell, EMO, eye, brow, mouth, R_HEAD, DIM, texCanvas, ZUP, FACE_MATS });
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
const { P0, PK, CURL } = CK;
//#include sets/river.js
//#include sets/square.js
//#include lib/kmat.js
K_BLIND = false; K_BAND = false; CALM = 1;
DUR = 62.44;
const DBG = { t: -1 };
let CLASP_X = 0.07;
const JOINCAM = (p, d, lens) => { const tl = lHipAt(44.5).add(V3(0, 0, 0.35)).sub(p).setZ(0).normalize(), sd = V3(-tl.y, tl.x, 0); return [p.clone().addScaledVector(tl, -d).addScaledVector(sd, 0.12).add(V3(0, 0, 0.12)), p.clone().addScaledVector(tl, 0.1), lens]; };
const LIPS = await (await fetch('/scenes/data/c12_lips.json')).json();
// ================================================================ helpers
const env = (t, a, b, r = 0.15) => ss((t - a) / r) * (1 - ss((t - b) / r));
const tr = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
function setVis(ch, v) { for (const m of ch.all) m.visible = v; if (ch.o && ch.o.face) ch.o.face.visible = v; for (const sk of ch.skirts || []) { sk.mesh.visible = v; if (sk.hemMesh) sk.hemMesh.visible = v; } for (const k in ch.held || {}) if (ch.held[k]) ch.held[k].visible = v; if (ch.gloveH && !v) for (const s of ['L', 'R']) CK.handVisible(ch.gloveH[s], false); }
function kVis(v) { for (const k in KC.o) if (KC.o[k] && KC.o[k].isObject3D) KC.o[k].visible = v; if (v) for (const n of ['band', 'tail1', 'tail2']) if (KC.o[n]) KC.o[n].visible = false; }
// lip flaps from the voice envelope (scenes/data/c12_lips.json): mouth keys inserted into a CK face track while the speaker talks
function withLips(track, who, open = 'o') {
  const [keys, bl = [], da = []] = track, out = keys.slice();
  for (const L of LIPS) if (L.who === who) L.env.forEach((e, i) => { const t = L.t0 + i / 30; let k = 0; while (k + 1 < keys.length && keys[k + 1][0] <= t) k++;
    const w = String(keys[k][1]).split(',').map(x => x.trim()); w[2] = e > 0.62 ? 'shout' : e > 0.28 ? open : 'dash'; out.push([t, w.join(', '), 0.03]); });
  out.sort((a, b) => a[0] - b[0]); return [out, bl, da];
}
// Kirito's core face: talking keys from the envelope
EMO.softO = Object.assign({}, EMO.calm, { lid: 0.3, mouth: 'o', by: 0.108 }); EMO.soft = Object.assign({}, EMO.calm, { lid: 0.3, mouth: 'smirk', by: 0.108 });
EMO.sadK = Object.assign({}, EMO.calm, { lid: 0.4, tilt: -0.5, by: 0.11, bin: 0.018, bout: -0.01, mouth: 'down' });
EMO.closedK = Object.assign({}, EMO.calm, { lid: 1, tilt: 0.4, by: 0.094, bin: -0.02, bout: 0.01, mouth: 'flat' });
EMO.gritK = Object.assign({}, EMO.grit, { mouth: 'flat' });
EMO.holdK = Object.assign({}, EMO.calm, { lid: 0.2, tilt: -0.35, by: 0.112, bin: 0.012, bout: -0.006, mouth: 'flat' });   /* holding on: strained but tender, no angry brows (critic read a punch) */
// ================================================================ places (metres, Z up; river set: river along x, bridge along y at x = 0, deck z = RIVER_DECK)
const KA = V3(-2.75, 8.3, RIVER_DECK), LA = V3(-2.3, 7.55, RIVER_DECK);                              // on the bridge, by the west parapet, over the water
const GPOS = V3(-17.6, 3.2, -10.9), GYAW = 0.14;                                           // the cooled giant: sunk in the river west of the bridge, slumped toward it
// ================================================================ the giant hill (CK.lavaGiant cooled to basalt); his head gives way to Vey's own stone face at the summit
const GB = P0({ idle: 0, hz: 0.78, lean: 0.62, hp: 0.5, twist: 0.1, roll: -0.08, LF: [0.1, 0.16], RF: [-0.05, -0.16],
  RH: [0.6, -0.3, 0.71], LH: [0.25, 0.62, 0.7], RHc: CURL.open, LHc: CURL.relax, poleR: [-0.4, -0.6, -1], poleL: [-0.4, 0.8, -1] });
const GI = CK.lavaGiant({ home: [GPOS, GYAW], keys: [[0, GB]], cool: () => 0.985, face: [[[0, 'closed, sad, dash']], [], []] });
for (const L of GI.lumps) if (/^(head|brow|jaw|crown)/.test(L.bn)) L.m.visible = false;
const GJ = CK.rigC(GI, 0);
// ================================================================ Vey's stone face at the summit: vey_human (x1.15) in a basalt shader that turns back to skin from a contact point
const VS = { uO: { value: V3(0, 0, -99) }, uR: { value: 0 }, uEmb: { value: 0.12 }, uWet: { value: 1 } };
function stoneSkin(m0) {
  const U0 = m0.userData.U, m = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const U = { uBase: { value: U0.uBase.value.clone() }, uShade: { value: U0.uShade.value.clone() }, uMid: { value: U0.uMid.value.clone() }, uHasMid: { value: U0.uHasMid.value },
    uRim: { value: U0.uRim.value.clone() }, uRimAmt: { value: U0.uRimAmt.value }, uStep: { value: 0.3 }, uO: VS.uO, uR: VS.uR, uEmb: VS.uEmb, uWet: VS.uWet };
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = 'varying vec3 vWP;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = `uniform vec3 uBase, uShade, uMid, uRim, uO; uniform float uHasMid, uRimAmt, uStep, uR, uEmb, uWet; varying vec3 vWP;\n${NOISE_GLSL}\n` + sh.fragmentShader.replace('#include <opaque_fragment>', `
      float lum0 = max(dot(diffuseColor.rgb, vec3(0.3333)), 0.04);
      float lf = dot(outgoingLight, vec3(0.3333)) * 3.14159 / lum0;
      vec3 nn = normalize(vNormal), vv = normalize(vViewPosition); float fr = 1.0 - abs(dot(nn, vv));
      vec3 own = lf > uStep ? uBase : ((uHasMid > 0.5 && lf > uStep * 0.4) ? uMid : uShade);
      own = mix(own, uRim, step(0.62, fr) * step(uStep * 0.8, lf) * uRimAmt);
      vec3 vo = vor(vWP * 11.0); float edge = 1.0 - smoothstep(0.0, 0.035, vo.y - vo.x); float gr = vn(vWP * 70.0);
      vec3 st = lf > uStep ? vec3(0.15, 0.15, 0.18) : (lf > uStep * 0.4 ? vec3(0.12, 0.12, 0.14) : vec3(0.09, 0.09, 0.11));   /* close tone steps: a dark shade band across the lower face read as a huge mouth */
      st *= 0.95 + 0.1 * gr;   /* one flat matte stone tone (lead) */ st = mix(st, vec3(0.03, 0.03, 0.04), edge * 0.35);   /* dark cracks between the plates, not pale glassy lines */
      st = mix(st, vec3(0.62, 0.68, 0.85), step(0.6, fr) * step(uStep * 0.8, lf) * 0.16);   /* matte basalt rim (a bright rim read as a glass helmet) */
      vec3 rv = reflect(-vv, nn); st += vec3(0.6, 0.66, 0.85) * step(0.95, dot(rv, normalize(vec3(-0.3, 0.5, 0.8)))) * 0.0 * uWet * step(0.5, vo.z);
      st += vec3(1.0, 0.36, 0.08) * edge * uEmb * (0.6 + 0.4 * vn(vWP * 4.0));
      float d = distance(vWP, uO) + (vn(vWP * 16.0) - 0.5) * 0.06;
      float k = 1.0 - smoothstep(uR - 0.012, uR + 0.012, d);
      vec3 cc = mix(st, own, k);
      float seam = (1.0 - smoothstep(0.0, 0.007, abs(d - uR))) * step(0.01, uR);
      cc = mix(cc, vec3(0.75, 0.8, 0.9), seam * 0.25);   /* a cool neutral edge (a warm one read as a burn) */   /* a faint seam: a bright one read as a crack or a hair across the face */
      outgoingLight = cc;
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'stoneskin'; return m;
}
const VYAW = GYAW + Math.PI / 2, VF = V3(Math.cos(VYAW), Math.sin(VYAW), 0), VL = V3(-VF.y, VF.x, 0);   // the stone face looks north (the giant's left); VL = Vey's left
// the summit is the top of his hunched back: find the rock surface by raycasting the posed lumps from above
CK.poseGiant(GI, 0);
const ROCKS = GI.lumps.filter(L => L.m.visible).map(L => L.m); for (const m of ROCKS) m.updateMatrixWorld();
const RC = new THREE.Raycaster(); const topAt = (x, y) => { RC.set(V3(x, y, 60), V3(0, 0, -1)); const h = RC.intersectObjects(ROCKS, false)[0]; return h ? h.point.z : 0; };
const SUM = V3(GJ.neck.x - 1.0 * Math.cos(GYAW) + 0.0, GJ.neck.y - 3.5, 0); SUM.z = topAt(SUM.x, SUM.y);
const VNECK = SUM.clone().add(V3(0, 0, 0.95));
const VB_S = 1.15, VB0 = P0({ lean: 0.16, hp: -0.02, idle: 0, LH: [0.05, 0.22, 0.78], RH: [0.05, -0.22, 0.78], LHc: CURL.relax, RHc: CURL.relax });
const vbHome = () => { const hipZ = VNECK.z - 0.5 * VB_S; return V3(VNECK.x - VF.x * 0.08, VNECK.y - VF.y * 0.08, hipZ - 0.79 * VB_S); };
const rough = (x, y, z) => { const k = 1 + 0.045 * Math.sin(x * 41 + 1.3) * Math.sin(y * 37) + 0.035 * Math.sin(z * 53 + x * 13) + 0.02 * Math.sin(y * 91 + z * 77); return [x * k, y * k, z * (z > 0 ? 0.97 : 1.03) * k]; };
const VB = CK.person('vey_human', { id: 'B', s: VB_S, home: [vbHome(), VYAW], keys: [[0, VB0]], face: [[[0, 'normal, sad, dash']], [], []], spec: { headSq: rough } });
{ const conv = new Map(); for (const m of VB.all) if (m.isMesh && m.material && m.material.userData && m.material.userData.U) { if (!conv.has(m.material)) conv.set(m.material, stoneSkin(m.material)); m.material = conv.get(m.material); } }
CK.pose(VB, 0);
{ const fm = VB.o.face.material.slice(); VB.FACE_STONE = fm.map((m, i) => i === 0 ? flatM('#4a4a54') : i === 9 ? flatM('#2c2c33') : m); VB.FACE_SKIN = fm; const lid = c => fm.length > 14 ? c.map((m, i) => i === 14 || i === 0 ? flatM('#5a5864') : m) : c; VB.FACE_STONE_CL = lid(VB.FACE_STONE); VB.FACE_SKIN_CL = lid(fm); console.log('vey face mats', fm.length); }   /* closed eyes: a grey lid line, not a glowing white crescent */   /* stone phase: brows, lids and mouth as dark grooves, not white bars (critic: read as stickers / second brows) */
const VHC = VB.o.head.position.clone();                                   // the stone head centre
const cheek = () => { const J = CK.rigC(VB, 0); return J.hc.clone().add(ap(J.Mh, 0.17 * VB_S, 0.1 * VB_S, -0.11 * VB_S)); };   /* the cheek, not the temple */
// Kirito and Lilia on the summit: Kirito faces the stone face, a step from it; Lilia a step behind him
const KC_AT = VHC.clone().addScaledVector(VL, 0.82).addScaledVector(VF, 0.26); KC_AT.z = Math.max(topAt(KC_AT.x, KC_AT.y), cheek().z - 1.42);
const LC_AT = KC_AT.clone().addScaledVector(VL, 0.82).addScaledVector(VF, -0.1); LC_AT.z = Math.max(topAt(LC_AT.x, LC_AT.y) + 0.02, KC_AT.z - 0.22);   // on a ledge level with him, so the held hands meet
console.log('summit', SUM.toArray().map(v => v.toFixed(2)), 'rockK', topAt(KC_AT.x, KC_AT.y).toFixed(2), 'rockL', topAt(LC_AT.x, LC_AT.y).toFixed(2), VHC.toArray().map(v => v.toFixed(2)), 'K', KC_AT.toArray().map(v => v.toFixed(2)), 'L', LC_AT.toArray().map(v => v.toFixed(2)));
// ================================================================ Kirito: world targets for hands, foot heights (scene extension of the core rig; request ch-f #1)
// KX.ht.L / KX.ht.R: t => [world wrist target, weight]; pose fields LFz / RFz lift a foot (m) so he can stand and climb on uneven rock.
const KX = { ht: {} }, rig0 = rig;
rig = function (who, t) {
  const J = rig0(who, t); if (who !== 'K' || J._x) return J; J._x = 1; const p = J.p;
  for (const s of ['L', 'R']) {
    const h = KX.ht[s] && KX.ht[s](t, J);
    if (h && h[1] > 0) { const [el, wr] = ik(J['sh' + s], J['wr' + s].clone().lerp(h[0], h[1]), DIM.ua, DIM.fa, ap(J.Mc, ...p['pole' + s])); J['el' + s] = el; J['wr' + s] = wr; }
    const fz = p[s + 'Fz'] || 0;
    if (fz) { const [kn, an] = ik(J['hj' + s], J['an' + s].clone().add(V3(0, 0, fz)), DIM.th, DIM.sh, ap(J.Mp, 1, (s === 'L' ? 1 : -1) * 0.15, 0.1)); J['kn' + s] = kn; J['an' + s] = an; }
  }
  return J;
};
const KB = { LFz: 0, RFz: 0 };
const KP = kw => P(Object.assign({ idle: 1, hz: 0.8, lean: 0.06, twist: 0, hp: 0.06, LF: [0.05, 0.13], RF: [-0.04, -0.13], LH: [0.04, 0.25, 0.76], RH: [0.05, -0.25, 0.75], cL: 0.35, cR: 0.85,
  poleL: [-0.3, 0.6, -1], poleR: [-0.3, -0.6, -1] }, KB, kw));
const YAW_A = Math.atan2(VHC.y - KA.y, VHC.x - KA.x), YAW_C = Math.atan2(-VL.y, -VL.x);
// ---- A: on the bridge, iron; Lilia's bare hand brings him back; the hammer goes into the river
const A0 = KP({ hp: 0.16, lean: 0.1, prR: 0.25, cR: 0.88 });
const KEYS_A = [[0, A0], [15.95, A0],
  [16.12, KP({ hp: 0.28, hyw: 0.55, twist: 0.22, LH: [0.22, 0.4, 1.2], cL: 0.45, prL: 0.3, prR: 0.25, cR: 0.88, poleL: [-0.5, 0.8, -0.6] }), 'out'],
  [16.75, KP({ hp: 0.3, hyw: 0.5, twist: 0.24, LH: [0.22, 0.41, 1.2], cL: 0.55, prL: 0.3, prR: 0.25, cR: 0.88, poleL: [-0.5, 0.8, -0.6], lean: 0.04 })],
  [17.25, KP({ hp: 0.05, hyw: 0.15, twist: 0.12, LH: [0.2, 0.4, 1.15], cL: 0.55, prL: 0.3, prR: 0.25, cR: 0.88, poleL: [-0.5, 0.8, -0.6], lean: 0.02 })],
  [17.7, KP({ hp: 0.0, hyw: -0.05, twist: 0.04, LH: [0.06, 0.27, 0.78], cL: 0.4, prR: 0.25, cR: 0.88, lean: 0.03 }), 'io'],
  [18.05, KP({ hp: 0.5, hyw: -0.25, twist: -0.05, LH: [0.06, 0.27, 0.78], cL: 0.4, prR: 0.25, cR: 0.88, lean: 0.1 }), 'io'],
  [18.55, KP({ hp: 0.45, hyw: -0.2, twist: -0.12, prR: 0.25, cR: 1.0, LH: [0.06, 0.27, 0.78], cL: 0.4, lean: 0.12 }), 'io'],
  [19.15, KP({ yaw: -0.5, hp: 0.4, hyw: -0.15, twist: -0.2, hx: 0.12, RF: [0.1, -0.13], RH: [0.72, -0.18, 1.2], prR: 0.9, cR: 1.0, LH: [0.1, 0.26, 0.82], cL: 0.45, lean: 0.28, poleR: [-0.2, -1, -0.3] }), 'io'],
  [19.42, KP({ yaw: -0.5, hp: 0.45, hyw: -0.15, twist: -0.2, hx: 0.12, RF: [0.1, -0.13], RH: [0.72, -0.18, 1.2], prR: 0.9, cR: 0.08, LH: [0.1, 0.26, 0.82], cL: 0.45, lean: 0.28, poleR: [-0.2, -1, -0.3] }), 'out'],
  [20.6, KP({ yaw: -0.5, hp: 0.55, hyw: -0.1, twist: -0.15, hx: 0.12, RF: [0.1, -0.13], RH: [0.66, -0.2, 1.12], prR: 0.9, cR: 0.15, LH: [0.1, 0.26, 0.82], cL: 0.45, lean: 0.3, poleR: [-0.2, -1, -0.3] }), 'io']];
// ---- B/C: the climb, the glove in his teeth, the palm on the stone cheek (home KC_AT, facing the stone face)
const C0 = KP({ lean: 0.1, hp: 0.05, cL: 0.5, cR: 0.3, LH: [-0.28, 0.32, 0.92], RH: [0.45, -0.12, 1.32], prR: -0.9, wfR: -0.7, poleL: [-0.2, 0.9, -0.6], poleR: [-0.4, -0.8, -0.5] });
const KEYS_C = [
  [24.08, KP({ hx: -0.85, hz: 0.42, lean: 0.85, hp: -0.35, LFz: -0.62, RFz: -0.42, LF: [-0.75, 0.14], RF: [-0.5, -0.14], RH: [0.55, -0.2, 0.75], cR: 0.8, LH: [-0.95, 0.35, 0.3], cL: 0.55, poleL: [-0.1, 1, -0.2] })],
  [24.62, KP({ hx: -0.6, hz: 0.52, lean: 0.75, hp: -0.3, LFz: -0.62, RFz: -0.2, LF: [-0.75, 0.14], RF: [-0.25, -0.14], RH: [0.45, -0.2, 0.95], cR: 0.8, LH: [-0.8, 0.35, 0.4], cL: 0.55, poleL: [-0.1, 1, -0.2] }), 'io'],
  [25.05, KP({ hx: -0.2, hz: 0.68, lean: 0.4, hp: -0.15, LFz: 0, RFz: -0.2, LF: [0.02, 0.13], RF: [-0.25, -0.14], RH: [0.3, -0.22, 1.05], cR: 0.6, LH: [-0.6, 0.35, 0.65], cL: 0.55, poleL: [-0.1, 1, -0.4] }), 'io'],
  [25.32, KP({ hx: 0, hz: 0.8, lean: 0.12, hp: 0.05, LFz: 0, RFz: 0, LF: [0.05, 0.13], RF: [-0.04, -0.13], RH: [0.2, -0.15, 1.1], cR: 0.55, LH: [-0.35, 0.33, 0.85], cL: 0.55, poleL: [-0.2, 0.9, -0.6] }), 'io'],
  [25.42, KP({ lean: 0.1, hp: 0.12, hyw: -0.15, RH: [0.22, -0.02, 1.47], cR: 0.7, prR: 1.2, LH: [-0.33, 0.33, 0.88], cL: 0.55, poleL: [-0.2, 0.9, -0.6], poleR: [-0.3, -1, -0.2] }), 'out'],
  [25.72, KP({ lean: 0.08, hp: -0.12, hyw: -0.32, RH: [0.32, -0.3, 1.38], cR: 0.3, prR: 1.0, LH: [-0.33, 0.33, 0.88], cL: 0.55, poleL: [-0.2, 0.9, -0.6], poleR: [-0.3, -1, -0.2] }), 'snap'],
  [25.95, KP({ lean: 0.1, hp: 0.05, hyw: 0, RH: [0.3, -0.18, 1.2], cR: 0.2, prR: 0.2, LH: [-0.3, 0.32, 0.9], cL: 0.55, poleL: [-0.2, 0.9, -0.6] }), 'io'],
  [27.0, add(C0, { cR: 0.3, lean: -0.02 }), 'io'], [28.3, add(C0, { lean: -0.04, cR: 0.3 }), 'io'], [28.6, add(C0, { lean: -0.04, cR: 0.3, hp: 0.08 }), 'out'],
  [36.0, add(C0, { lean: -0.04, cR: 0.3, hp: 0.12, hz: 0.78 })], [41.0, add(C0, { lean: -0.04, cR: 0.3, hp: 0.15, hz: 0.77 })], [50.4, add(C0, { lean: -0.04, cR: 0.3, hp: 0.12, hz: 0.78 })],
  [53.0, add(C0, { lean: -0.04, cR: 0.3, hp: 0.04 }), 'io'], [58, add(C0, { lean: -0.04, cR: 0.3, hp: 0.04 })]];
// right palm on the stone cheek: approach 25.95 -> 28.6 (hesitant: stops, then goes), held after
const CHEEK = cheek(), CN = CHEEK.clone().sub(VHC).normalize();
const PALM_AT = t => { const near = CHEEK.clone().addScaledVector(CN, 0.03), far = CHEEK.clone().addScaledVector(CN, 0.34).add(V3(0, 0, -0.04)), mid = CHEEK.clone().addScaledVector(CN, 0.14);
  if (t < 27.2) return far.clone().lerp(mid, EASE.io(tr(t, 25.95, 27.2))); if (t < 28.0) return mid; return mid.clone().lerp(near, EASE.out(tr(t, 28.0, 28.6))); };
const KEYS_D = [];   // filled below (sitting in the shallows)
const PHASE = t => t < 21.0 ? 'A' : t < 57.34 ? 'C' : 'D';
// ================================================================ the cast
buildRiver(); riverLights();
const KC = makeChar('K'); kmatChar(KC); setBare(KC, 'L', true); setBare(KC, 'R', false);
// his marks (shots/BIBLE.md): two glass fingers + a glass nail on the left hand, brass freckle on the left wrist, a rubber knuckle; right sleeve pushed up:
// the bare right forearm carries the silver-black crack line (knuckle to elbow). Steel shoulder and tungsten stripe stay under the hoodie.
const GLASS = toon('#a8e2ee', '#2c6278', { rim: '#ffffff', rimAmt: 1, mid: '#6cb2c6' });
for (const k of ['f2aL', 'f2bL', 'f3aL', 'f3bL']) KC.o[k].userData.mats.bare = GLASS; setBare(KC, 'L', true);
KC.o.nl0L.material = toon('#d8f4ff', '#5a9ab8', { rim: '#ffffff', rimAmt: 1 });
const MARK = {};
MARK.freckle = M(geo(...ellipGeo(0.012, 0.012, 0.004, 12, 6)), toon('#f0b440', '#8a5a10', { rim: '#fff3c4', rimAmt: 1 }), 0.002);
MARK.knuckle = M(geo(...ellipGeo(0.013, 0.013, 0.008, 12, 6)), toon('#e0503e', '#5e1410', { rim: '#ffd0c4', rimAmt: 0.8 }), 0.002);
KC.o.faR.material = KC.o.head.material; KC.o.cuffR.visible = false;
MARK.roll = M(geo(...capsuleGeo(0.05, 0.066, 0.066)), KC.o.uaR.material, 0.008);                    // the pushed-up sleeve, rolled at the elbow
MARK.crack = M(new THREE.BufferGeometry(), flatM('#c8d4e8', 1.15), 0.004, false);                      // silver core of the crack line
MARK.crackD = M(new THREE.BufferGeometry(), flatM('#14161c'), 0, false);
function marks(t) {
  const J = rig('K', t), o = KC.o;
  const gl = o.glL, X = V3(1, 0, 0).applyQuaternion(gl.quaternion), Z = V3(0, 0, 1).applyQuaternion(gl.quaternion), Y = V3(0, 1, 0).applyQuaternion(gl.quaternion);
  MARK.freckle.position.copy(J.wrL).addScaledVector(Z, 0.032).addScaledVector(X, -0.012); MARK.freckle.quaternion.copy(gl.quaternion);
  MARK.knuckle.position.copy(gl.position).addScaledVector(X, 0.046).addScaledVector(Z, 0.02).addScaledVector(Y, 0.0); MARK.knuckle.quaternion.copy(gl.quaternion);
  segPlace(MARK.roll, J.elR.clone().lerp(J.shR, 0.12), J.elR.clone().lerp(J.wrR, 0.1));
  // crack: from the knuckles over the back of the wrist up the outside of the forearm to the elbow, with a jag
  const glR = o.glR, ZR = V3(0, 0, 1).applyQuaternion(glR.quaternion), d = J.wrR.clone().sub(J.elR).normalize(), side = ZR.clone().addScaledVector(d, -ZR.dot(d)).normalize(), w = d.clone().cross(side);
  const pts = []; for (let i = 0; i <= 14; i++) { const u = i / 14, base = u < 0.2 ? glR.position.clone().lerp(J.wrR, u / 0.2) : J.wrR.clone().lerp(J.elR, (u - 0.2) / 0.8);
    const jag = Math.sin(i * 2.3) * 0.006 + (i % 3 === 1 ? 0.006 : -0.002); pts.push(base.addScaledVector(side, u < 0.2 ? 0.03 : 0.047).addScaledVector(w, jag)); }
  setGeo(MARK.crackD, ...tubeGeo(pts, 0.0075, 6)); setGeo(MARK.crack, ...tubeGeo(pts.map(p => p.clone().addScaledVector(side, 0.003)), 0.0034, 6));
}
// the sky-iron hammer (gripped in the gloved right hand until it drops)
const HAM = CK.hammerProp({ len: 0.34 }); for (const m of HAM.children) if (m.material && m.material.userData && m.material.userData.U && m.material.userData.U.uBase) { }
HAM.children[1].material = CK.toonT('#7a8290', '#1a1c22', { map: CK.TX.steel, ts: 14, rim: '#e8f0ff', rimAmt: 1, spec: 0.6, specCol: '#f4f8ff', mid: '#4a505a' });
HAM.children[2].material = HAM.children[1].material;
const HAM_T0 = 19.38, HAM_G = 8.5;   // release; a cheated faster fall so the splash lands inside s013   // release
function hammer(t) {
  if (t < HAM_T0) { const gl = KC.o.glR, X = V3(1, 0, 0).applyQuaternion(gl.quaternion), Y = V3(0, 1, 0).applyQuaternion(gl.quaternion), Z = X.clone().cross(Y);
    HAM.position.copy(gl.position).addScaledVector(Z, -0.022).addScaledVector(X, 0.012); HAM.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)); HAM.visible = true; HAM.userData.p0 = HAM.position.clone(); HAM.userData.q0 = HAM.quaternion.clone(); return; }
  const k = t - HAM_T0, z = HAM.userData.p0.z - HAM_G * k * k, inW = z < 0.05;
  HAM.position.copy(HAM.userData.p0).add(V3(-0.9 * Math.min(k, 0.9), 0, 0)); HAM.position.z = inW ? Math.max(-0.6, 0.05 - (k - Math.sqrt((HAM.userData.p0.z - 0.05) / HAM_G)) * 0.9) : z;
  HAM.quaternion.copy(HAM.userData.q0).multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), k * 2.2)); HAM.visible = HAM.position.z > -0.5;
}
// the right glove after his teeth pull it off: an empty glove that falls down the rock
const GLOVE = new THREE.Group(); scene.add(GLOVE); { const gm = toon('#f4f1f8', '#a9a2c4', { rim: '#ffe8c8', rimAmt: 0.5 });
  const pm = M(geo(...ellipGeo(0.065, 0.066, 0.022, 24, 12)), gm, 0.009); GLOVE.add(pm);
  [[0.038, 0.09, 0.15], [0.013, 0.1, 0.05], [-0.012, 0.093, -0.06], [-0.036, 0.075, -0.18]].forEach(([y, L, a2]) => { const f = M(geo(...capsuleGeo(L, 0.017, 0.015)), gm, 0.007); GLOVE.add(f);
    f.position.set(0.055, y, 0); f.quaternion.setFromUnitVectors(ZUP, V3(Math.cos(a2 * 0.5), Math.sin(a2 * 0.5), -0.12).normalize()); });
  const th = M(geo(...capsuleGeo(0.06, 0.018, 0.016)), gm, 0.007); GLOVE.add(th); th.position.set(0.0, 0.055, 0); th.quaternion.setFromUnitVectors(ZUP, V3(0.5, 0.86, -0.1).normalize());
  const cf = M(geo(...capsuleGeo(0.035, 0.06, 0.066)), gm, 0.008); GLOVE.add(cf); cf.position.set(-0.05, 0, 0); cf.quaternion.setFromUnitVectors(ZUP, V3(-1, 0, 0.05).normalize()); cf.scale.set(1, 0.55, 1); }
const GLOVE_T = 25.72;   // the glove held in his teeth ~0.4 s before he yanks it off
function glove(t) { GLOVE.visible = t >= GLOVE_T && t < 27; if (!GLOVE.visible) return; const k = t - GLOVE_T, p0 = GLOVE.userData.p0;
  GLOVE.position.copy(p0).add(V3(-VF.x * 0.6 * k, -VF.y * 0.6 * k, -4.9 * k * k)); GLOVE.rotation.set(3 * k, 2 * k, 1); }
// ---- Lilia (14, yellow raincoat, gloves; the LEFT glove comes off at 15.9 and stays off)
const LYAW_A = Math.atan2(KA.y - LA.y, KA.x - LA.x) + 0.35, LYAW_C = YAW_C;
const L0 = P0({ hp: -0.05, LH: [0.04, 0.2, 0.72], RH: [0.04, -0.2, 0.72] });
const LIL = CK.person('lilia14_rain', { home: [LA.clone(), LYAW_A], keys: [[0, L0]] });
LIL.gl.L.on = t => t < 16.02 ? 1 : 0; LIL.gl.L.slide = t => tr(t, 15.9, 16.02);
const LKEYS_A = [[0, L0], [15.82, PK(L0, { hp: 0.05, hyw: 0.2 })],
  [15.9, PK(L0, { LH: [0.2, 0.05, 1.0], LHc: CURL.open, RH: [0.22, -0.02, 1.02], RHc: CURL.pinch, hp: 0.3, hyw: 0.1 }), 'out'],
  [16.02, PK(L0, { LH: [0.18, 0.12, 0.98], LHc: CURL.open, RH: [0.25, -0.2, 0.9], RHc: CURL.pinch, hp: 0.3, hyw: 0.1 }), 'snap'],
  [16.2, PK(L0, { LH: [0.36, 0.08, 1.2], LHc: CURL.hold, RH: [0.08, -0.22, 0.78], RHc: CURL.relax, hp: 0.25, hyw: 0.1, lean: 0.08 }), 'out'],
  [17.25, PK(L0, { LH: [0.36, 0.08, 1.18], LHc: CURL.hold, RH: [0.08, -0.22, 0.78], hp: 0.05, hyw: 0.2, lean: 0.04 })],
  [17.7, PK(L0, { LH: [0.06, 0.22, 0.76], LHc: CURL.relax, hp: 0.1, hyw: 0.15 }), 'io']];
// summit: she stands a step behind him, her bare left in his bare left; the gloved right counts 1, 2, 3
const LC0 = P0({ lean: 0.14, hp: 0.12, LHc: CURL.hold, LH: [0.42, 0.15, 1.02], poleL: [-0.3, 1, -0.5], LF: [0.08, 0.11], RF: [-0.12, -0.11] });
const LKEYS_C = [[24.08, PK(LC0, { hx: -0.9, hz: 0.42, lean: 0.75, hp: -0.3, LFz: -0.42, RFz: -0.3, LF: [-0.8, 0.11], RF: [-0.55, -0.11], RH: [0.4, -0.2, 0.75], RHc: CURL.grip })],
  [24.7, PK(LC0, { hx: -0.6, hz: 0.5, lean: 0.6, hp: -0.25, LFz: -0.38, RFz: -0.2, LF: [-0.8, 0.11], RF: [-0.3, -0.11], RH: [0.4, -0.2, 0.9], RHc: CURL.grip }), 'io'],
  [25.25, PK(LC0, { hx: -0.25, hz: 0.7, lean: 0.35, hp: -0.1, LFz: 0, RFz: -0.25, LF: [0.0, 0.11], RF: [-0.3, -0.11], RH: [0.25, -0.2, 0.85], RHc: CURL.grip }), 'io'],
  [25.6, PK(LC0, {}), 'io']].concat(CK.countKeys(LC0, 'R', [34.62, 48.98, 50.2], { down: 51.6 }).filter(k => k[0] > 25.6).map(k => [k[0], k[1].RHr === 1.5 ? PK(k[1], { RH: [0.42, -0.4, 1.4], RHr: 2.8, poleR: [-0.2, -1, -0.5] }) : k[1], k[2]]));
// ---- Vey, human again (s031-s033): thin, shaking, the long dark coat over bare skin, the concrete patch on his collarbone
const COAT = CK.toonT('#3a3640', '#141218', { map: CK.TX.leather, ts: 3, rim: '#c8d0ff', rimAmt: 0.85, mid: '#26232c' }); COAT.side = THREE.DoubleSide;
const VH = CK.person('vey_human', { id: 'H' });
for (const k of ['chest', 'uaL', 'uaR', 'faL', 'faR', 'pelvis', 'tgL', 'tgR']) VH.o[k].material = COAT;
CK.skirt(VH, COAT, { from: 1.5, top: 0.1, rx: 0.15, ry: 0.19, open: 0.25, flare: 0.12, legR: 0.07 });
VH.all.push(CK.attach(VH, 'neck', M(geo(...tubeGeo(Array.from({ length: 19 }, (_, i) => { const a = 0.6 + i / 18 * (2 * Math.PI - 1.2); return V3(0.12 * Math.cos(a), 0.14 * Math.sin(a), 0); }), 0.045, 8, u => 0.7 + 0.3 * Math.sin(Math.PI * u))), COAT, 0.006), [-0.01, 0, 0.02]));
// ---- townsfolk on the bridge, under umbrellas, keeping their distance from the iron boy
const FOLK = [];
for (let i = 0; i < 11; i++) { const y = 9.6 + i * 0.85 + (i % 3) * 0.25, x = -2.6 + (i % 2) * 0.95 + (i % 4 === 3 ? 1.6 : 0), yaw = Math.atan2(3.5 - y, -14 - x) + (i % 3 - 1) * 0.12;
  const U = { RH: [0.22, -0.16, 1.12], RHc: CURL.grip, RHa: 1.35 }, a = P0(Object.assign({ hp: 0.25 + (i % 3) * 0.05 }, U));
  const keys = i === 2 ? [[0, a], [8.9, a], [9.25, P0(Object.assign({ hp: 0.3, hx: -0.28, RF: [-0.32, -0.11], lean: -0.05 }, U)), 'io']] : [[0, a]];   // a man steps back
  const p = CK.townsfolk(40 + i, { umbrella: true, home: [V3(x, y, RIVER_DECK), yaw], keys, face: [[[0, i % 2 ? 'normal, sad, dash' : 'normal, frown, dash']], [2 + i * 0.7, 6 + i * 0.5, 11 + i * 0.3], [[0, 0, 0.1]]] });
  p.held.R.userData.gz = 0.035; p.grip = { R: true }; FOLK.push(p); }
// ================================================================ rock: ledges for the summit, the empty hollow, slabs and seats in the shallows
const BAS = CK.toonT('#2a2c34', '#060608', { map: CK.TX.crust, ts: 2.2, rim: '#7a88b8', rimAmt: 0.6, mid: '#15161c', spec: 0.25, specCol: '#9aaad0' });
function slab(at, a, b, c, seed, rot = 0) { const m = M(CK.lumpGeo(a, b, c, seed, 0.22, 16, 10), BAS, 0.012); m.position.copy(at).add(V3(0, 0, -c * 0.92)); m.rotation.z = rot; return m; }
const LEDGE = [slab(KC_AT, 0.7, 0.55, 0.6, 11, YAW_C), slab(LC_AT.clone().addScaledVector(VL, 0.45).add(V3(0, 0, -0.3)), 1.2, 0.75, 0.6 + Math.max(0, LC_AT.z - topAt(LC_AT.x, LC_AT.y)), 12, YAW_C), slab(LC_AT, 0.65, 0.55, 0.55 + Math.max(0, LC_AT.z - topAt(LC_AT.x, LC_AT.y)), 14, YAW_C),
  slab(KC_AT.clone().addScaledVector(VF, -0.15).addScaledVector(VL, -0.5).add(V3(0, 0, -0.1)), 0.5, 0.45, 0.5, 13)];
// a collar of basalt round Vey's chest: he is still half inside the hill
const COLLAR = []; { const c0 = VNECK.clone().add(V3(0, 0, -0.32 * VB_S)); for (let i = 0; i < 7; i++) { const a = VYAW + i / 7 * 6.283 + 0.3, rr = 0.34 + (i % 2) * 0.06;
  COLLAR.push(slab(c0.clone().add(V3(Math.cos(a) * rr, Math.sin(a) * rr, 0.25 + (i % 3) * 0.06)), 0.32 + (i % 3) * 0.05, 0.28, 0.38, 40 + i, a)); }
  COLLAR.push(slab(c0.clone().add(V3(0, 0, 0.0)), 0.6, 0.55, 0.45, 49)); }
// the hill hugs his head: a basalt hood behind and over it, crags at the temples, so the face reads as set into the rock (not a bust on the hill)
const HOOD = [(() => { const m = M(CK.lumpGeo(0.4, 0.38, 0.42, 51, 0.2, 18, 12), BAS, 0.012); m.position.copy(VHC).addScaledVector(VF, -0.31).add(V3(0, 0, 0.03)); m.rotation.z = VYAW; return m; })()];
for (const [f, l, z, a, b2, c, sd] of [[-0.12, 0.26, 0.12, 0.17, 0.15, 0.2, 52], [-0.12, -0.26, 0.12, 0.17, 0.15, 0.2, 53], [-0.16, 0.0, 0.3, 0.22, 0.2, 0.14, 54], [-0.05, 0.3, -0.18, 0.2, 0.16, 0.22, 55], [-0.05, -0.3, -0.18, 0.2, 0.16, 0.22, 56]]) {
  const m = M(CK.lumpGeo(a, b2, c, sd, 0.25, 12, 8), BAS, 0.01); m.position.copy(VHC).addScaledVector(VF, f).addScaledVector(VL, l).add(V3(0, 0, z)); m.rotation.z = VYAW + sd; HOOD.push(m); }
// basalt up to the jaw: the neck never shows
for (const [f, l, z, a, b2, c, sd] of [[0.08, 0.0, -0.36, 0.3, 0.26, 0.2, 57], [0.02, 0.2, -0.3, 0.2, 0.18, 0.2, 58], [0.02, -0.2, -0.3, 0.2, 0.18, 0.2, 59]]) {
  const m = M(CK.lumpGeo(a, b2, c, sd, 0.25, 12, 8), BAS, 0.01); m.position.copy(VHC).addScaledVector(VF, f).addScaledVector(VL, l).add(V3(0, 0, z)); m.rotation.z = VYAW + sd; HOOD.push(m); }
// the shallows (s031-): Vey kneels on a basalt toe just under the water; Kirito and Lilia sit on two rocks beside him
const CAM_D = V3(-4.4, 14.1, 0.38), DV = V3(-10.7, 9.85, -0.1), YAW_D = Math.atan2(CAM_D.y - DV.y, CAM_D.x - DV.x), DLFT = V3(-Math.sin(YAW_D), Math.cos(YAW_D), 0), DFWD = V3(Math.cos(YAW_D), Math.sin(YAW_D), 0);
const DK = DV.clone().addScaledVector(DLFT, 0.82).addScaledVector(DFWD, -0.12), DL = DK.clone().addScaledVector(DLFT, 0.72).addScaledVector(DFWD, -0.08);
const SHALLOW = [slab(DV.clone().addScaledVector(DLFT, 0.6), 2.0, 1.3, 0.6, 21, YAW_D + Math.PI / 2), slab(DK.clone().add(V3(0, 0, 0.45)).addScaledVector(DFWD, -0.12), 0.45, 0.4, 0.42, 22), slab(DL.clone().add(V3(0, 0, 0.43)).addScaledVector(DFWD, -0.12), 0.42, 0.38, 0.42, 23)];
const HOLLOW = M(geo(...ellipGeo(0.42, 0.36, 0.55, 18, 10)), toon('#050407', '#020203', { rimAmt: 0 }), 0.01); HOLLOW.position.copy(VHC).add(V3(0, 0, -0.35)); HOLLOW.visible = false;
// ---- sitting in the shallows (s031-s033): Kirito on a rock beside Vey, his left hand in Lilia's right
const KD0 = KP({ hz: 0.57, lean: 0.22, hp: 0.12, LF: [0.42, 0.15], RF: [0.4, -0.14], LH: [0.12, 0.42, 0.62], RH: [0.3, -0.12, 0.62], cL: 0.55, cR: 0.4, poleL: [-0.3, 0.8, -0.6], poleR: [0.2, -0.6, -1] });
KEYS_D.push([57.3, KD0], [59.5, add(KD0, { hp: 0.05, hyw: 0.35 })], [60.2, add(KD0, { hp: 0.02, hyw: 0.45, lean: 0.18 }), 'io'], [63, add(KD0, { hp: 0.0, hyw: 0.42, lean: 0.18 })]);
const LD0 = P0({ hz: 0.56, lean: 0.2, hp: 0.1, LF: [0.4, 0.12], RF: [0.4, -0.12], LH: [0.25, 0.16, 0.6], RH: [0.12, -0.32, 0.62], RHc: CURL.hold, poleR: [-0.3, -0.8, -0.6], hyw: -0.25 });
const VD0 = P0({ hz: 0.27, lean: 0.3, hp: 0.25, LF: [-0.4, 0.12], RF: [-0.38, -0.12], LH: [0.2, -0.1, 0.98], RH: [0.2, 0.1, 0.95], LHc: CURL.grip, RHc: CURL.grip, poleL: [0.3, 1, -1], poleR: [0.3, -1, -1], Ltoe: -0.9, Rtoe: -0.9 });
VH.home = [DV, YAW_D]; VH.keys = t => { const sh = 0.006 * Math.sin(t * 41) + 0.004 * Math.sin(t * 27 + 1); return PK(VD0, { hz: VD0.hz + sh * 0.5, hp: VD0.hp + sh * 2 - (t > 59.4 ? 0.2 * ss((t - 59.4) / 0.3) : 0), hyw: t > 59.4 ? 0.25 * ss((t - 59.4) / 0.4) : 0 }); };
VH.face = withLips([[[0, 'normal, sad, tears'], [59.3, 'normal, sad, tears', 0.2]], [58.2, 60.5], [[57.4, 0.2, -0.4], [59.35, 0.6, 0.1]]], 'vey');
// ================================================================ faces
VB.face = withLips([[[0, 'normal, sad, frown'], [7.1, 'normal, sad, frown'], [7.5, 'closed, sad, frown', 0.9], [14.3, 'normal, frown, frown', 0.25], [15.6, 'normal, sad, frown', 0.3],
  [20.6, 'normal, sad, tears', 0.2], [22.0, 'normal, sad, frown', 0.3], [26.15, 'wide, raised, o', 0.08], [27.4, 'normal, raised, frown', 0.25], [28.7, 'closed, sad, frown', 0.35],
  [39.3, 'closed, level, frown', 0.4], [40.55, 'closed, level, dash', 0.25], [41.3, 'closed, level, frown', 0.3], [54.0, 'normal, sad, tears', 0.4]],
  [1.2, 4.6, 6.2, 10.0, 12.5, 16.9, 19.0, 21.4, 23.5, 25.5, 27.9, 28.2, 28.45], [[0, 0, 0.3], [9.0, 0.3, -0.3], [14.35, -0.7, -0.2], [17.0, -0.6, -0.4], [21.0, 0, -0.1], [26.2, -0.2, 0.1], [54.4, 0.0, 0.0]]], 'vey');
LIL.face = withLips([[[0, 'normal, sad, dash'], [15.8, 'normal, frown, grim', 0.12], [16.2, 'normal, level, dash', 0.2], [17.3, 'normal, sad, dash', 0.3], [24.0, 'normal, frown, grim', 0.2],
  [28.6, 'normal, sad, dash', 0.3], [34.45, 'normal, level, dash', 0.15], [35.6, 'normal, level, grim', 0.3], [48.8, 'normal, level, dash', 0.2], [50.45, 'normal, raised, smile', 0.25], [57.3, 'normal, sad, smile', 0.3]],
  [2.4, 6.1, 9.8, 13.0, 17.6, 21.5, 27.2, 31.0, 38.3, 44.0, 52.1, 55.8, 59.0], [[0, -0.4, -0.2], [15.8, 0.3, -0.6], [16.4, 0.4, -0.5], [17.4, -0.5, -0.2], [24.1, 0.2, 0.3], [34.5, 0.5, -0.1], [36.2, 0.4, 0.0], [48.9, 0.5, -0.1], [57.4, 0.6, 0.2]]], 'lilia');
K_FACE = [[[0, 'sadK'], [15.98, 'shock', 0.1], [16.4, 'sadK', 0.3], [17.7, 'calm', 0.2], [18.25, 'irrit', 0.25], [19.1, 'sadK', 0.2], [24.0, 'gritK', 0.2], [25.95, 'calm', 0.3],
  [28.62, 'sadK', 0.25], [30.1, 'gritK', 0.25], [38.12, 'closedK', 0.15], [39.35, 'holdK', 0.15], [50.3, 'calm', 0.3], [51.4, 'sadK', 0.5], [60.9, 'soft', 0.2]],
  [1.5, 5.6, 9.4, 13.2, 17.0, 20.3, 23.1, 27.1, 33.5, 44.9, 53.2, 56.3, 58.7, 60.4], [[0, -0.3, 0.1], [15.96, 0.6, -0.3], [17.3, -0.3, 0.1], [17.9, 0.2, -0.7], [19.4, 0.2, -0.8], [24.1, 0.1, 0.5], [26.0, 0, 0], [57.4, -0.5, -0.1], [60.95, 0.1, 0]]];
for (const L of LIPS) if (L.who === 'kirito') L.env.forEach((e, i) => K_FACE[0].push([L.t0 + i / 30, e > 0.28 ? 'softO' : 'soft', 0.03])); K_FACE[0].sort((a, b) => a[0] - b[0]);
// ================================================================ Kirito's material: meteorite iron -> skin (Lilia, s010) -> the stone fight on the right hand (s020-s027) -> skin
const T_LGRAB = 16.2, T_REV = T_LGRAB + 0.42, T_CONTACT = 28.6, COUNT = [34.62, 48.98, 50.2];   /* ticks on Lilia's spoken "Two" and "Three" (s027 carries the rings) */
// how far the grey has climbed from his right palm (m): creeps, climbs, is pushed back each time Lilia's count goes on
const GREY_KEYS = [[29.9, 0], [32.4, 0.07], [34.4, 0.12], [34.7, 0.05], [36.0, 0.18], [37.1, 0.42], [37.5, 0.16], [38.1, 0.12], [41.4, 0.16], [42.6, 0.24], [43.5, 0.3], [45.3, 0.08], [46.4, 0.38], [47.2, 0.1], [48.2, 0.42], [48.95, 0.12], [50.2, 0.05], [50.6, 0]];
function greyAt(t) { if (t < GREY_KEYS[0][0] || t > 50.6) return 0; let i = 0; while (i + 1 < GREY_KEYS.length && GREY_KEYS[i + 1][0] <= t) i++; const [a, x] = GREY_KEYS[i], [b, y] = GREY_KEYS[Math.min(i + 1, GREY_KEYS.length - 1)];
  let r = (b > a ? lerp(x, y, EASE.io((t - a) / (b - a))) : x) * 0.72;   /* the grey stays on the hand and forearm, never reaches his head */ if (t > 38.12 && t < 39.32) r = 0.08 + 0.55 * (0.5 + 0.5 * Math.sin((t - 38.12) * Math.PI * 2 * 1.6)) ; return r; }
function kMaterial(t, J) {
  const head = J.hc;
  if (t < T_REV) { setMat('meteor'); SPREAD.uOrigin.value.copy(J.hip); SPREAD.uRadius.value = 9; SPREAD.uSeam.value = 0; faceMaterial(KC, 1, 'meteor'); return; }
  if (t < T_REV + 0.9) { setMat('skin', 'meteor'); const o = KC.o.glL.position; SPREAD.uOrigin.value.copy(o); const r = 2.1 * EASE.out(tr(t, T_REV, T_REV + 0.6)); SPREAD.uRadius.value = r; SPREAD.uSeam.value = 1;
    faceMaterial(KC, 1 - clamp((r - head.distanceTo(o) + 0.1) / 0.25, 0, 1), 'meteor'); return; }
  const gr = greyAt(t); faceMaterial(KC, 0, null);
  if (gr > 0.001) { setMat('tungsten'); SPREAD.uOrigin.value.copy(KC.o.glR.position); SPREAD.uRadius.value = gr; SPREAD.uSeam.value = 0; return; }
  setMat('skin'); SPREAD.uRadius.value = 0; SPREAD.uSeam.value = 0;
}
// Vey's stone face turns back to skin from Kirito's palm (s023d on), then down his neck and arm (s030: his human hand rises)
function veyStone(t) { VS.uO.value.copy(CHEEK); VS.uR.value = t < 39.32 ? 0.0 : t < 41.42 ? lerp(0.02, 0.27, EASE.io(tr(t, 39.32, 40.9))) : t < 54.0 ? 0.27 + 0.03 * tr(t, 41.4, 54) : lerp(0.3, 1.35, EASE.io(tr(t, 54.0, 55.2)));   // cheek, jaw, lips first; the rest of him only at s030
  VS.uEmb.value = lerp(0.14, 0.03, tr(t, 0, 14)); VS.uWet.value = 1; }
// ================================================================ timeline: every shot of c12.yml (sub-shots split at the merged notes)
const MIDC = () => KC_AT.clone().lerp(LC_AT, 0.3).lerp(VHC, 0.2).add(V3(0, 0, 0.9)), MID = KC_AT.clone().lerp(LC_AT, 0.35).lerp(VHC, 0.25), CAMSIDE = VF.clone();
const lerpV = (a, b, u) => a.clone().lerp(b, u);
const SHOTS = [
  { id: 's001', a: 0, b: 2.1, v: 'cooling', cam: u => [lerpV(V3(1.5, 12, 24), VHC.clone().addScaledVector(VF, 10).addScaledVector(VL, -4).add(V3(0, 0, 5)), EASE.io(u)), lerpV(V3(-13, 2, 2), VHC.clone().add(V3(0, 0, -4.5)), EASE.io(u)), 26] },
  { id: 's002', a: 2.1, b: 3.05, v: 'cooling', dof: 1, cam: u => [VHC.clone().addScaledVector(VF, 1.55).add(V3(0, 0, 0.02)), VHC.clone().add(V3(0, 0, 0.03)), 42] },
  { id: 's003', a: 3.05, b: 3.9, v: 'cooling', cam: u => [CRACK_CAM[0], CRACK_CAM[1], 30] },
  { id: 's004', a: 3.9, b: 4.9, v: 'cooling', cam: u => [HAND_CAM[0], HAND_CAM[1], 28] },
  { id: 's005', a: 4.9, b: 7.1, v: 'cooling', cam: u => [V3(-7.5 + u * 0.6, -21, 3.2), V3(-15.5, 4, 4.5), 24] },
  { id: 's006', a: 7.1, b: 8.4, v: 'cooling', dof: 1, cam: u => [VHC.clone().addScaledVector(VF, 1.5 - 0.35 * EASE.io(u)).add(V3(0, 0, 0.02)), VHC.clone().add(V3(0, 0, 0.03)), 42] },
  { id: 's007', a: 8.4, b: 12.77, v: 'cooling', cam: u => { const k = EASE.io(tr(u, 0.12, 0.92));
    /* the pan ends close on the open stone hand lying in the water by the bridge (from far it read as a drainpipe) */
    return [lerpV(V3(-15.5, 17.5, 10.5), V3(-10.5, -7.5, 5.5), k).add(V3(0, 0, 7 * Math.sin(Math.PI * k))), lerpV(V3(-2.4, 11.5, 6.8), V3(-3.3, 0.1, -0.1), k), 22 + 6 * k]; } },
  { id: 's008', a: 12.77, b: 14.39, v: 'cooling', mem: 'reach' },
  { id: 's009', a: 14.39, b: 15.89, v: 'cooling', dof: 1, cam: u => [VHC.clone().addScaledVector(VF, 1.25).addScaledVector(VL, -0.35).add(V3(0, 0, -0.05)), VHC.clone().add(V3(0, 0, -0.03)), 40] },
  { id: 's010', a: 15.89, b: 17.29, v: 'cooling', dof: 1, cam: u => [MEET_A.clone().add(V3(-1.75, 0.45, 0.42)), MEET_A.clone().add(V3(0.35, 0.05, 0.22)), 30] },
  { id: 's011', a: 17.29, b: 18.2, v: 'cooling', cam: u => { const f = V3(Math.cos(YAW_A), Math.sin(YAW_A), 0), r = V3(f.y, -f.x, 0); return [KA.clone().add(V3(-0.25, -1.7, 1.55)), KA.clone().add(V3(0, 0.1, 1.05)), 30]; } },
  { id: 's012', a: 18.2, b: 19.18, v: 'cooling', dof: 1, cam: u => { const J = rig('K', 18.7), f = V3(Math.cos(YAW_A), Math.sin(YAW_A), 0), r = V3(f.y, -f.x, 0); const m = KC.o.glR.position.clone(); return [m.clone().addScaledVector(r, 0.32).addScaledVector(f, 0.42).add(V3(0, 0, 0.02)), m.clone().add(V3(0, 0, -0.04)), 32 + 6 * EASE.io(u)]; } },   /* on the grip itself: the elbow mix pushed into his belly */
  { id: 's013', a: 19.18, b: 20.58, v: 'cooling', cam: u => { const p0 = HAM.userData.p0 || HAM.position.clone(), w = V3(p0.x - 0.8, p0.y, 0.05), k = 0;   /* fixed over the parapet: tilt from the hand down to the water; the hammer falls away from us */
    if (u > 0.3) return [w.clone().add(V3(0.9, -2.2, 1.1)), w.clone().add(V3(0, 0, 0.25)), 32];   /* cut down to the water: the hammer drops in, splash, rings */
    return [p0.clone().add(V3(-0.85, -1.3, 0.35)), p0.clone().add(V3(-0.2, 0, -0.35)), 30]; }, noClear: true },   /* hold on the opening hand: the hammer drops out of it, then cut down to the water */
  { id: 's014', a: 20.58, b: 22.08, v: 'cooling', dof: 1, cam: u => [VHC.clone().addScaledVector(VF, 0.95).add(V3(0, 0, -0.04)), VHC.clone().add(V3(0, 0, 0.0)), 42] },
  { id: 's015', a: 22.08, b: 24.08, v: 'cooling', mem: 'hands' },
  { id: 's016', a: 24.08, b: 25.3, v: 'cooling', cam: u => { const k = EASE.io(u); return [(c => { c.z = Math.max(c.z, topAt(c.x, c.y) + 0.5); return c; })(KC_AT.clone().addScaledVector(VF, lerp(3.6, 2.6, k)).addScaledVector(VL, lerp(0.9, -1.1, k)).add(V3(0, 0, lerp(1.5, 1.1, k)))), KC_AT.clone().addScaledVector(VL, lerp(0.7, 0.2, k)).add(V3(0, 0, lerp(0.1, 1.0, k))), 30]; } },   /* high enough to see over the ridge: both climbers from the first frame */
  { id: 's016b', a: 25.3, b: 26.18, v: 'cooling', dof: 1, cam: u => { const J = rig('K', 25.6); return [J.hc.clone().addScaledVector(VF, 0.7).addScaledVector(VL, -0.6).add(V3(0, 0, -0.05)), J.hc.clone().add(V3(0, 0, -0.1)), 34]; }, noClear: true },   /* close: he bites the glove cuff and yanks it off; it drops past camera */
  { id: 's017', a: 26.18, b: 27.68, v: 'cooling', dof: 1, cam: u => [VHC.clone().addScaledVector(VF, 1.1).addScaledVector(VL, 0.35).add(V3(0, 0, -0.04)), VHC.clone().addScaledVector(VL, 0.12), 36] },
  { id: 's018', a: 27.68, b: 28.6, v: 'cooling', dof: 1, cam: u => [VHC.clone().addScaledVector(VF, 0.62).addScaledVector(VL, 0.08).add(V3(0, 0, 0.04)), VHC.clone().add(V3(0, 0, 0.04)), 44] },
  { id: 's019', a: 28.6, b: 30.0, v: 'cooling', dof: 1, cam: u => [CHEEK.clone().addScaledVector(VF, 0.62).addScaledVector(VL, -0.3).add(V3(0, 0, -0.08)), CHEEK.clone().addScaledVector(VL, 0.04), 34] },
  { id: 's020', a: 30.0, b: 32.6, v: 'cooling', dof: 1, ring: ['P'], cam: u => [CHEEK.clone().addScaledVector(VF, 0.52).addScaledVector(VL, -0.22).add(V3(0, 0, -0.06 + 0.02 * u)), CHEEK.clone().addScaledVector(VL, 0.03), 38] },
  { id: 's021', a: 32.6, b: 34.52, v: 'cooling', cam: u => [MIDC().addScaledVector(VF, 3.8).add(V3(0, 0, 0.3)), MIDC().add(V3(0, 0, -0.2)), 28] },   /* strict profile, three in a line */
  { id: 's022', a: 34.52, b: 36.02, v: 'cooling', dof: 1, ring: ['Y'], cam: u => { const h = LC_AT.clone().add(V3(0, 0, 1.38)), m = h.clone().lerp(JOIN(), 0.5); return [m.clone().addScaledVector(VF, 1.15).addScaledVector(VL, -1.2).add(V3(0, 0, 0.05)), m, 32]; } },   /* her face and the clasp: the ring's 'One' on screen */
  { id: 's023a', a: 36.02, b: 37.22, v: 'cooling', dof: 1, cam: u => { const J = rig('K', 36.5), p = J.wrR.clone().lerp(J.elR, EASE.io(u)); return [p.clone().addScaledVector(VF, 0.78).add(V3(0, 0, 0.12)), p, 34]; } },
  { id: 's023b', a: 37.22, b: 38.12, v: 'cooling', ring: ['Y'], cam: u => [MIDC().addScaledVector(VF, 1.6 - 0.1 * u).addScaledVector(VL, 0.35).add(V3(0, 0, -0.1)), MIDC().addScaledVector(VL, 0.3).add(V3(0, 0, -0.35)), 30]   /* two black hands read only as a silhouette on her yellow coat */ },
  { id: 's023c', a: 38.12, b: 39.32, v: 'cooling', cam: u => [MIDC().addScaledVector(VF, 2.9).add(V3(0, 0, 0.3)), MIDC(), 32] },
  { id: 's023d', a: 39.32, b: 40.52, v: 'cooling', dof: 1, cam: u => [VHC.clone().addScaledVector(VF, 0.95 - 0.2 * EASE.io(u)).addScaledVector(VL, -0.28).add(V3(0, 0, -0.04)), VHC.clone().addScaledVector(VL, 0.1).add(V3(0, 0, -0.05)), 36] },
  { id: 's023e', a: 40.52, b: 41.42, v: 'cooling', dof: 1, cam: u => { const m = mouthAt(); for (const h of HOOD) h.visible = false; return [m.clone().addScaledVector(VF, 0.62).addScaledVector(VL, -0.05).add(V3(0, 0, -0.16)), m.clone().add(V3(0, 0, 0.03)), 36]; } },   /* from just below and in front: the mouth sits inside the face; the jaw collar rocks hidden for this insert */
  { id: 's024', a: 41.42, b: 43.4, v: 'cooling', dof: 1, ring: ['P'], cam: u => [CHEEK.clone().addScaledVector(VF, 0.55).addScaledVector(VL, -0.45).add(V3(0, 0, 0.02)), CHEEK.clone().addScaledVector(VL, 0.08), 30] },
  { id: 's025', a: 43.4, b: 45.64, v: 'cooling', ring: ['Y', 'P'], cam: u => [MIDC().addScaledVector(VF, 1.75 - 0.15 * EASE.io(u)).addScaledVector(VL, -0.15).add(V3(0, 0, 0.15)), MIDC().addScaledVector(VL, 0.05).add(V3(0, 0, -0.25)), 30] },   /* the clasp and the greying right arm in one frame: the warm pulse runs from her hand to his palm and the grey clears (critic: the static insert never showed the push-back) */
  { id: 's026', a: 45.64, b: 48.9, v: 'cooling', ring: ['Y', 'P'], cam: u => [MIDC().addScaledVector(VF, 2.3 - 0.3 * EASE.io(u)).addScaledVector(VL, -1.3).add(V3(0, 0, 0.45)), MIDC().add(V3(0, 0, -0.15)), 30]   /* from the side of his reaching right arm: all three links in the clear */ },   // medium on the chain: grey climbs his right arm, her grip pushes it back
  { id: 's027', a: 48.9, b: 51.13, v: 'cooling', dof: 1, ring: ['Y'], cam: u => { const h = LC_AT.clone().add(V3(0, 0, 1.38)), m = h.clone().lerp(JOIN(), 0.5); return [m.clone().addScaledVector(VF, 1.15).addScaledVector(VL, -1.2).add(V3(0, 0, 0.05)), m, 32]; } },   /* her face AND the clasp, so the ring ticks 2 and 3 on screen with her words */
  { id: 's028', a: 51.13, b: 53.0, v: 'dawn', cam: u => [MIDC().addScaledVector(VF, 2.1).addScaledVector(VL, 0.9).add(V3(0, 0, 4.4 + 0.8 * EASE.io(u))), MIDC().addScaledVector(VL, 0.1).add(V3(0, 0, -0.5)), 34] },   /* tilted toward Vey's face: his head no longer covers the palm on the cheek */
  { id: 's029', a: 53.0, b: 54.0, v: 'dawn', ring: ['Y', 'P'], cam: u => [MIDC().addScaledVector(VF, 0.6).add(V3(0, 0, 2.4)), MIDC().add(V3(0, 0, -0.3)), 32] },
  { id: 's030', a: 54.0, b: 57.34, v: 'dawn', dof: 1, cam: u => { const t = 54.0 + 3.34 * u;
    /* script: Vey's human face, tears; his own hand, just turned human, rises and covers Kirito's (push-in two-shot from 54.0) */
    for (const m of HOOD) m.visible = true; return [VHC.clone().addScaledVector(VF, 2.2 - 0.6 * EASE.io(u)).addScaledVector(VL, 0.1).add(V3(0, 0, -0.05)), VHC.clone().addScaledVector(VL, 0.22).add(V3(0, 0, -0.18)), 30]; } },
  { id: 's031', a: 57.34, b: 59.44, v: 'dawn', cam: u => [DK.clone().addScaledVector(DFWD, 3.0).addScaledVector(DLFT, 3.0).add(V3(0, 0, 0.55 - 0.05 * u)), DK.clone().addScaledVector(DLFT, -0.35).add(V3(0, 0, 0.75)), 26] },
  { id: 's032', a: 59.44, b: 60.94, v: 'dawn', dof: 1, cam: u => { const h = CK.rigC(VH, 59.6).hc; return [h.clone().addScaledVector(DFWD, 1.05).addScaledVector(DLFT, 0.3).add(V3(0, 0, -0.05)), h.clone().add(V3(0, 0, -0.06)), 38]; } },
  { id: 's033', a: 60.94, b: 62.44, v: 'dawn', dof: 1, cam: u => { HOME.K = [DK, YAW_D]; KEYS.K = KEYS_D; cache.clear(); const h = rig('K', 61.2).hc; return [h.clone().addScaledVector(DFWD, 1.0).addScaledVector(DLFT, -0.35).add(V3(0, 0, -0.04)), h.clone().add(V3(0, 0, -0.06)), 38]; } },
];
const shotAt = t => SHOTS.find(s => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
let VS_HAND = () => V3(), JOIN = () => V3(), mouthAt = () => VHC.clone();
let CRACK_CAM, HAND_CAM;
// ================================================================ per-frame staging
const lHipAt = t => { const p = keyed(LIL.keys, t), [h, y] = LIL.home; return h.clone().add(ap(Rz(y + p.yaw), p.hx * LIL.s, 0, p.hz * LIL.s)); };
const MEET_A = KA.clone().lerp(LA, 0.52).add(V3(0, 0, 1.2));
function setPhase(t) {
  const ph = PHASE(t); KX.ht = {}; LIL.ht = {}; VB.ht = {};
  if (ph === 'A') { HOME.K = [KA, YAW_A]; KEYS.K = KEYS_A; LIL.home = [LA, LYAW_A]; LIL.keys = LKEYS_A;
    KX.ht.L = (tt) => [MEET_A.clone().add(V3(0.06, 0.08, -0.02)), env(tt, 16.0, 17.45, 0.16)]; }
  else if (ph === 'C') { HOME.K = [KC_AT, YAW_C]; KEYS.K = KEYS_C; LIL.home = [LC_AT, LYAW_C]; LIL.keys = LKEYS_C;
    KX.ht.L = (tt, J) => [J.hip.clone().lerp(lHipAt(tt), 0.5).addScaledVector(CAMSIDE, 0.22).add(V3(0, 0, 0.1)), 1];   /* joined hands in front of his hip, toward camera (critic: hidden behind the hip) */
    KX.ht.R = (tt, J) => { const pt = PALM_AT(tt); return [pt.clone().add(V3(0, 0, -0.065)), tr(tt, 25.88, 26.35)]; }; }   /* wall-push wrist: the wrist sits just under the palm centre, so the palm lies on the cheek (no gap) */
  else { HOME.K = [DK, YAW_D]; KEYS.K = KEYS_D; LIL.home = [DL, YAW_D]; LIL.keys = [[0, LD0]];
    KX.ht.L = (tt, J) => [J.hip.clone().lerp(lHipAt(tt), 0.5).add(V3(0, 0, 0.12)).addScaledVector(DFWD, 0.2), 1]; }
}
function poseAll(t) {
  setPhase(t); cache.clear(); LIL._c.clear(); VB._c.clear(); VH._c.clear();
  setBare(KC, 'R', PHASE(t) !== 'A' && t >= GLOVE_T); poseChar(KC, t); kVis(!(t >= 20.58 && t < 24.08)); KC.o.smear.visible = false; KC.o.cuffR.visible = false; setBare(KC, 'L', true); setBare(KC, 'R', PHASE(t) !== 'A' && t >= GLOVE_T);
  const J = rig('K', t); kMaterial(t, J); marks(t); hammer(t);
  const ph = PHASE(t), pL = KC.o.glL.position.clone(), XL = V3(1, 0, 0).applyQuaternion(KC.o.glL.quaternion);
  setVis(LIL, true); CK.pose(LIL, t); if (t >= 20.58 && t < 24.08) setVis(LIL, false);
  if (ph === 'A') { const w = env(t, 16.08, 17.4, 0.12); if (w > 0) CK.fit(LIL, 'L', t, pL.clone().add(V3(0, 0, 0.05)).addScaledVector(XL, 0.01), CK.palmAt(LIL, 'L'), w); }
  else if (ph === 'C') CK.fit(LIL, 'L', t, pL.clone().add(V3(0, 0, -0.035)).addScaledVector(VF, -CLASP_X), CK.palmAt(LIL, 'L'));   /* palm to palm beside his hand: inside it her black hand vanished */
  else CK.fit(LIL, 'R', t, pL.clone().add(V3(0, 0, 0.045)), CK.palmAt(LIL, 'R'));
  // Vey's stone face; at s030 his own (human) hand rises out of the rock and covers Kirito's
  if (ph !== 'D') { const w = ss((t - 54.7) / 0.9); if (w > 0) CK.hold(VB, 'L', () => { const Jk = rig('K', t); return [Jk.wrR.clone().lerp(KC.o.glR.position, 0.7).addScaledVector(CN, 0.05).addScaledVector(VF, 0.05), w]; });   /* onto the back of Kirito's actual hand, toward camera */   /* his palm on the back of Kirito's hand, on the cheek */ CK.pose(VB, t); veyStone(t); { const cl = (t >= 7.5 && t < 14.3) || (t >= 28.7 && t < 54.0); VB.o.face.material = VS.uR.value < 0.25 ? (cl ? VB.FACE_STONE_CL : VB.FACE_STONE) : (cl ? VB.FACE_SKIN_CL : VB.FACE_SKIN); }
    const armOut = t > 55.0; for (const k of ['uaL', 'faL']) VB.o[k].visible = armOut; CK.handVisible(VB.hands.L, armOut); { const H = VB.hands.L; for (const m of [H.palm, ...H.f.flat(), ...H.th]) if (m) { m.userData.m0 = m.userData.m0 || m.material; m.material = armOut ? (VEYARM_ON ? VEYARM : VEYSKIN) : m.userData.m0; } }   /* his stone hand reads grey over Kirito's black one */
    for (const k of ['uaR', 'faR', 'tgL', 'tgR', 'shL', 'shR', 'ftL', 'ftR', 'soL', 'soR', 'pelvis']) if (VB.o[k]) VB.o[k].visible = false; CK.handVisible(VB.hands.R, false); }
  else { CK.pose(VH, t); }
  GLOVE.userData.p0 = GLOVE.userData.p0 || V3(); glove(t);
}
// giant details: ember seams, a crack going dark (s003), a finger that tries to move (s004)
/* lead: summit rocks so s016 reads as the top of a climb: boulders round and below their feet on the hill's flank */
const SUMROCKS = [[0.6, 1.2, -0.55, 0.55], [1.3, 0.5, -0.8, 0.7], [-0.3, 1.5, -0.35, 0.45], [1.6, 1.4, -1.1, 0.8]].map(([l, f, dz, r], i) => { const m = M(CK.lumpGeo(r, r * 0.85, r * 0.7, 901 + i, 0.22, 14, 10), BAS, 0.01);
  const p = LC_AT.clone().addScaledVector(VL, l * 0.6).addScaledVector(VF, f); p.z = LC_AT.z + dz; m.position.copy(p); m.rotation.z = i * 1.3; m.visible = false; return m; });
let CRACKG = null;
const VEYARM_ON = false, VEYSKIN = toon('#1a1620', '#060408', { rim: '#c8d0ff', rimAmt: 0.9 });   /* script: the hand has just turned human (lead call); stone arm kept for reference */
const VEYARM = CK.toonT('#9a968e', '#4a4640', { map: CK.TX.concrete, ts: 3, rim: '#ffffff', rimAmt: 0.8, mid: '#706c66' });
const INS_L = new THREE.PointLight(hex('#ffc890'), 0, 12, 1.4); scene.add(INS_L);
// his open right hand lying palm-up in the water: real stone fingers (the cast giant's hand is a fist of lumps)
const SHAND = (() => { const fwd = V3(Math.cos(GYAW), Math.sin(GYAW), 0), side = V3(-fwd.y, fwd.x, 0), P = GJ.wrR.clone().addScaledVector(fwd, 1.8).setZ(-0.35), M2 = GI.mats.CR, out = { fingers: [] };
  for (const L of GI.lumps) if (/^(fistR|fingR)/.test(L.bn)) L.m.visible = false;
  out.palm = M(CK.lumpGeo(1.9, 1.6, 0.7, 801, 0.12, 18, 10), M2, 0.003); out.palm.position.copy(P); out.palm.rotation.z = GYAW;
  [[-1.1, 2.6, 0.15], [-0.38, 3.0, 0.0], [0.36, 2.85, -0.08], [1.05, 2.3, -0.2]].forEach(([o, len, a], i) => { const base = P.clone().addScaledVector(fwd, 1.55).addScaledVector(side, o), dir = fwd.clone().applyAxisAngle(V3(0, 0, 1), a);
    const segs = [0, 1].map(k => M(geo(...capsuleGeo(len * 0.5, 0.36 - k * 0.04, 0.32 - k * 0.04, 12, 4)), M2, 0.003));
    out.fingers.push({ base, dir, len, segs }); });
  const th = M(geo(...capsuleGeo(1.6, 0.42, 0.36, 12, 4)), M2, 0.003); segPlace(th, P.clone().addScaledVector(side, -1.6).addScaledVector(fwd, 0.2), P.clone().addScaledVector(side, -2.6).addScaledVector(fwd, 1.3).add(V3(0, 0, 0.3)));
  out.set = (lift) => out.fingers.forEach((f, i) => { const up = (i === 1 ? lift : lift * 0.3) * 0.5, curl = 0.25; const d1 = f.dir.clone().add(V3(0, 0, 0.12 + up)).normalize(), m = f.base.clone().addScaledVector(d1, f.len * 0.5);
    const d2 = f.dir.clone().add(V3(0, 0, curl + up * 1.4)).normalize(); segPlace(f.segs[0], f.base, m); segPlace(f.segs[1], m, m.clone().addScaledVector(d2, f.len * 0.5)); f.tip = m.clone().addScaledVector(d2, f.len * 0.5); });
  out.set(0); return out; })();
const RIP = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(0.85, 1, 40), new THREE.MeshBasicMaterial({ color: hex('#dfe6ff'), transparent: true, depthWrite: false })); m.visible = false; scene.add(m); return m; });
const FINGERS = GI.lumps.filter(L => /^fingR/.test(L.bn));
function giantLive(t, S = {}) {
  const wide = /^s00[1457]$/.test(S.id), U = GI.mats.CR.userData.U; U.uRim.value.set(wide ? '#a8b6e8' : '#6a78a8'); U.uRimAmt.value = wide ? 1 : 0.55; U.uSpec.value = 0.18; U.uSpecCol.value.set('#9aaad0');
  U.uEAmt.value = t >= 3.05 && t < 3.9 ? lerp(0.9, 0.03, EASE.in(tr(t, 3.2, 3.55))) : (wide ? 0.22 : 1) * lerp(0.05, 0.015, tr(t, 0, 50)) * (wide ? 4.5 : 1); U.uBase.value.set(wide ? '#3c404e' : '#30323c');
  SHAND.set(env(t, 4.22, 4.42, 0.05) + env(t, 4.6, 4.76, 0.04) * 0.6);
  RIP.forEach((m, i) => { const k = t - (i ? 4.62 : 4.25); m.visible = k > 0 && k < 0.9; if (m.visible) { m.position.copy(SHAND.fingers[1].tip).setZ(0.03); m.scale.setScalar(0.6 + k * 4); m.material.opacity = 0.6 * (1 - k / 0.9); } });
}
// moss: a ghost timelapse (s005) crawls from the water up over the hill
const MOSS = [], MOSSM = new THREE.MeshBasicMaterial({ color: hex('#2f4a26'), transparent: true, opacity: 0.0, depthWrite: false, side: THREE.DoubleSide });
function buildMoss() { const r = rng(77), pos = new THREE.Vector3(), n = new THREE.Vector3();
  for (const L of GI.lumps) { if (!L.m.visible) continue; L.m.updateMatrixWorld(); const P2 = L.m.geometry.attributes.position, N2 = L.m.geometry.attributes.normal, nm = new THREE.Matrix3().getNormalMatrix(L.m.matrixWorld);
    for (let k = 0; k < 26; k++) { const i = Math.floor(r() * P2.count); pos.fromBufferAttribute(P2, i).applyMatrix4(L.m.matrixWorld); n.fromBufferAttribute(N2, i).applyMatrix3(nm).normalize(); if (n.z < 0.15 || pos.z < -0.2) continue;
      const R0 = 0.3 + r() * 0.8, sh = new THREE.Shape(); for (let j = 0; j <= 22; j++) { const an = j / 22 * 6.283, rr = R0 * (0.55 + 0.45 * Math.sin(an * 3 + r() * 6) * 0.6 + 0.35 * r()) * (1 + 0.6 * Math.cos(an)); j ? sh.lineTo(rr * Math.cos(an), rr * 0.7 * Math.sin(an)) : sh.moveTo(rr, 0); }
      const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), MOSSM);   /* ragged patches, not hexagon decals */ m.position.copy(pos).addScaledVector(n, 0.04); m.lookAt(pos.clone().add(n)); scene.add(m); m.visible = false; MOSS.push([m, pos.z]); } } }
function moss(t) { const on = t >= 4.9 && t < 7.1, front = on ? lerp(-0.5, 15, EASE.io(tr(t, 5.0, 6.9))) : -9; MOSSM.opacity = on ? 0.5 * ss((t - 5.0) / 1.0) : 0;   /* ghost timelapse: the moss fades in as it crawls up */
  for (const [m, z] of MOSS) { m.visible = on && z < front; if (m.visible) m.scale.setScalar(clamp((front - z) / 2.5, 0.15, 1)); } }   /* each patch grows as the front passes it */
// breath fog at the human lips (s023e) and basalt flakes sliding off the softening face (s023d)
const PUFF = texCanvas(128, 128, (c, w, h) => { const gg = c.createRadialGradient(64, 64, 0, 64, 64, 64); gg.addColorStop(0, 'rgba(255,255,255,.85)'); gg.addColorStop(0.5, 'rgba(255,255,255,.3)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.fillRect(0, 0, w, h); });
const FOG = Array.from({ length: 10 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: PUFF, color: hex('#e8eef8'), transparent: true, depthWrite: false })); s.visible = false; scene.add(s); return s; });
const FLAKEM = toon('#9a98a0', '#55535c', { rim: '#ffffff', rimAmt: 0.6 });   /* light basalt chips, not dark ovals (critic: beetles) */
const FLAKES = Array.from({ length: 26 }, (_, i) => { const m = M(CK.lumpGeo(0.03, 0.025, 0.008, 300 + i, 0.3, 8, 6), FLAKEM, 0.002); m.visible = false; return m; });
function puffs(t) {
  const fo = t >= 40.6 && t < 41.42; FOG.forEach((s, i) => { const k = t - 40.75 - i * 0.05; s.visible = fo && k > 0; if (!s.visible) return; s.position.copy(mouthAt()).addScaledVector(VF, 0.05 + k * 0.2).addScaledVector(VL, -(0.04 + k * 0.35)).add(V3((i % 3 - 1) * 0.01, 0, k * 0.06)); s.scale.setScalar(0.06 + k * 0.3); s.material.opacity = 0.4 * (1 - k / 0.8);   /* the breath drifts out sideways past the face edge (critic: a puff in front of the face read as a nose glow) */ });
  const fl = t >= 39.32 && t < 41.42, r = rng(5); FLAKES.forEach((m, i) => { const t0 = 39.4 + r() * 1.6, k = t - t0, a = r() * 6.28, rad = 0.1 + r() * 0.22; m.visible = false && fl && k > 0.12 && k < 1.2;   /* chips dropped: they read as stickers on the face (critic) */   /* chips show only once they have slid off the face */ if (!m.visible) return;
    m.position.copy(CHEEK).addScaledVector(VL, Math.cos(a) * rad * 0.6).add(V3(0, 0, Math.sin(a) * rad * 0.5 - 4.9 * k * k * 0.7)).addScaledVector(VF, 0.05 + k * 0.4); m.rotation.set(k * 4, k * 3, i); });
}
// ================================================================ the count rings (FX.touchCount): Lilia's yellow round the joined left hands, Kirito's purple round his palm on the stone
const RING = {
  Y: { t0: 34.3, ticks: [COUNT[0] - 34.3, COUNT[1] - 34.3, COUNT[2] - 34.3], color: 'yellow', fadeAt: COUNT[2] - 34.3 + 0.85, at: () => KC.o.glL.position.clone() },
  P: { t0: 29.9, ticks: [COUNT[0] - 29.9, COUNT[1] - 29.9, COUNT[2] - 29.9], color: 'purple', fadeAt: COUNT[2] - 29.9 + 0.85, at: () => CHEEK.clone().addScaledVector(CN, 0.02), labels: false },
};
function rings(t, S) {
  let shake = [0, 0];
  if (S.id === 's013' && HAM.userData.p0) { const p0 = HAM.userData.p0, th = HAM_T0 + Math.sqrt(Math.max(0, p0.z - 0.05) / HAM_G), k = t - th;   /* splash, rings and bubbles where the hammer meets the river */
    if (k > 0) { const [x, y] = FX.project(V3(p0.x - 0.81, p0.y, 0.05)), r = rng(9); g.save();
      for (let i = 0; i < 3; i++) { const kk = k - i * 0.18; if (kk <= 0) continue; const e = Math.min(1, kk / 0.9); g.strokeStyle = `rgba(220,235,255,${0.75 * (1 - e)})`; g.lineWidth = 4; g.beginPath(); g.ellipse(x, y, 30 + 220 * e, (30 + 220 * e) * 0.45, 0, 0, 7); g.stroke(); }
      if (k < 0.45) { const e = k / 0.45; g.fillStyle = `rgba(225,240,255,${0.9 * (1 - e)})`; for (let i = 0; i < 40; i++) { const a = -Math.PI * r(), v = 200 + 380 * r(); g.beginPath(); g.ellipse(x + Math.cos(a) * v * e, y + Math.sin(a) * v * e * 1.3 + 500 * e * e, 4 + 5 * r(), 6 + 6 * r(), 0, 0, 7); g.fill(); } }
      for (let i = 0; i < 6; i++) { const b0 = 0.15 + 0.12 * i; if (k < b0) continue; const e = Math.min(1, (k - b0) / 0.5), bx = x + (r() - 0.5) * 60; g.strokeStyle = `rgba(200,220,240,${0.7 * (1 - e)})`; g.lineWidth = 2; g.beginPath(); g.arc(bx, y - 10 * e, 4 + 3 * r(), 0, 7); g.stroke(); }
      g.restore(); } }
  if (S.id === 's010') { const r = FX.touchCount(t, { t0: T_LGRAB, pace: 'snap', color: 'yellow', at: KC.o.glL.position.clone(), r: 120, tint: '#ffe9b0' }); shake = r.shake; }
  for (const k of S.ring || []) { const R = RING[k], tt = S.id === 's029' ? R.t0 + R.ticks[2] + 0.55 : t, pr = FX.project(R.at());
    const rad = { s020: 150, s022: 110, s023b: 160, s024: 140, s025: 160, s026: 70, s027: 120, s029: 120 }[S.id] || 120;
    const r = S.id === 's020' ? FX.touchCount(t, { t0: 30.0, mode: 'stall', color: 'purple', fadeAt: 2.4, at: [pr[0], pr[1]], r: rad, tint: '#e6d8ff' })   /* the cost starts: purple creeps a third of the way, held */
      : FX.touchCount(tt, { t0: R.t0, ticks: R.ticks, color: R.color, fadeAt: S.id === 's029' ? 99 : R.fadeAt, at: [pr[0], pr[1]], r: rad, labels: R.labels, tint: k === 'Y' ? '#fff2b8' : '#e6d8ff' }); shake = r.shake; }
  // the push-back: a warm pulse runs from Lilia's clasp up his left arm, across the shoulders and down the right arm to the palm; it lands as the grey clears
  for (const c of [37.5, 45.3, 47.2, COUNT[1], COUNT[2]]) { const k = (t - (c - 0.5)) / 0.55; if (k < 0 || k > 1.15) continue; const J = rig('K', t);
    const path = [KC.o.glL.position, J.elL, J.shL, J.shR, J.elR, KC.o.glR.position].map(v => FX.project(v.clone())); const L = []; let tot = 0; for (let i = 1; i < path.length; i++) { const d = Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]); L.push(d); tot += d; }
    let d = Math.min(k, 1) * tot, i = 0; while (i < L.length - 1 && d > L[i]) { d -= L[i]; i++; } const u = L[i] ? Math.min(1, d / L[i]) : 0, x = path[i][0] + (path[i + 1][0] - path[i][0]) * u, y = path[i][1] + (path[i + 1][1] - path[i][1]) * u, a = k > 1 ? 1 - (k - 1) / 0.15 : 1;
    g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(x, y, 4, x, y, 90); gr.addColorStop(0, `rgba(255,230,140,${0.9 * a})`); gr.addColorStop(1, 'rgba(255,200,80,0)'); g.fillStyle = gr; g.fillRect(x - 90, y - 90, 180, 180); g.restore(); }
  // each time the skin wins the grey back between the spoken counts, the yellow ring pulses ("the count goes on")
  if ((S.ring || []).includes('Y')) for (const c of [37.5, 45.3, 47.2]) { const k = t - c; if (k < 0 || k > 0.45) continue; const p = FX.project(RING.Y.at()), e = k / 0.45;
    g.save(); g.strokeStyle = `rgba(255,226,120,${0.9 * (1 - e)})`; g.lineWidth = 10 * (1 - e) + 2; g.beginPath(); g.arc(p[0], p[1], 90 + 160 * e, 0, 7); g.stroke();
    g.restore(); }
  // "three": a soft warm-yellow flare over the whole frame
  const fl = Math.exp(-Math.max(0, t - COUNT[2]) * 3.2) * (t >= COUNT[2] && t < 51.13 ? 1 : 0);
  if (fl > 0.01) { g.save(); g.globalCompositeOperation = 'screen'; const p = FX.project(RING.Y.at()), gr = g.createRadialGradient(p[0], p[1], 10, p[0], p[1], W * 0.8); gr.addColorStop(0, `rgba(255,230,150,${0.75 * fl})`); gr.addColorStop(1, 'rgba(255,200,90,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); }
  return shake;
}
// ================================================================ render
const FG = () => [...Object.values(KC.o).filter(o => o && o.isObject3D), ...Object.values(MARK), ...LIL.all, ...LIL.skirts.map(s => s.mesh), ...LIL.skirts.filter(s => s.hemMesh).map(s => s.hemMesh), LIL.o.face,
  ...VB.all, VB.o.face, ...VH.all, VH.o.face, ...VH.skirts.map(s => s.mesh), HAM, GLOVE, ...FOG, ...FLAKES, ...HOOD].filter(Boolean);
let curV = null;
const DBGV = [[44.7, null, null, 30], [30, V3(-11.6, 30, 16), V3(-11.6, 4, 5), 30], [30, V3(10, 4, 14), V3(-11, 4, 6), 30], [30, V3(-11.6 + 6, 6, 11), V3(-11.6, 6, 9.6), 30], [16.5, V3(-2.6, 2, 9), V3(-2.6, 8, 6.5), 30], [4.4, V3(4, -10, 8), V3(-9, 0, 1), 30], [58, V3(-11, 22, 4), V3(-11, 10, 0.5), 30]];
function renderFrame(t) {
  if (t >= 100) { let [st, cp, ct, ln] = DBGV[Math.round(t - 100)]; renderFrame(st); if (!cp) { ct = KC.o.glL.position.clone(); cp = ct.clone().add(V3(0.5, -0.2, 0.3)); } look(cp, ct, ln); cam.updateMatrixWorld(); gl.render(scene, cam); g.drawImage(gl.domElement, 0, 0); return; }
  const S = shotAt(t), u = clamp((t - S.a) / (S.b - S.a), 0, 1);
  if (curV !== S.v) { riverSetVariant(S.v); curV = S.v; for (const m of RIVER_LIVE.hill) m.visible = false; RIVER_LIVE.lights.hillGlow.visible = false; RIVER_LIVE.seamM.visible = false; if (S.v === 'dawn') { RIVER_LIVE.lights.key.intensity = 2.4; RIVER_LIVE.lights.key.color.set('#ffe2c4'); RIVER_LIVE.lights.fill.intensity = 0.8; } }
  if (S.mem) { renderMemory(t, S, u); return; }
  memMode(false); if (curV !== S.v) { riverSetVariant(S.v); curV = S.v; for (const m of RIVER_LIVE.hill) m.visible = false; RIVER_LIVE.lights.hillGlow.visible = false; RIVER_LIVE.seamM.visible = false; if (S.v === 'dawn') { RIVER_LIVE.lights.key.intensity = 2.4; RIVER_LIVE.lights.key.color.set('#ffe2c4'); RIVER_LIVE.lights.fill.intensity = 0.8; } }
  for (const c of FOLK) { c._c.clear(); CK.pose(c, t); }
  poseAll(t);
  const ph = PHASE(t); setVis(VB, ph !== 'D'); if (ph !== 'D') poseAll.vb = 1; setVis(VH, ph === 'D'); HOLLOW.visible = ph === 'D';
  if (ph !== 'D') { CK.pose(VB, t); for (const k of ['uaR', 'faR', 'tgL', 'tgR', 'ftL', 'ftR', 'soL', 'soR', 'pelvis']) if (VB.o[k]) VB.o[k].visible = false; CK.handVisible(VB.hands.R, false); const armOut = t > 55.0; for (const k of ['uaL', 'faL']) { VB.o[k].visible = armOut; { const o = VB.o[k]; o.userData.s0 = o.userData.s0 || o.scale.clone(); o.userData.m0 = o.userData.m0 || o.material; o.scale.copy(o.userData.s0); o.material = o.userData.m0; if (armOut && VEYARM_ON) { o.scale.x *= 1.45; o.scale.y *= 1.45; } if (armOut) { o.material = VEYARM_ON ? VEYARM : VEYSKIN; } } } CK.handVisible(VB.hands.L, armOut); { const H = VB.hands.L; for (const m of [H.palm, ...H.f.flat(), ...H.th]) if (m) { m.userData.m0 = m.userData.m0 || m.material; m.material = armOut ? (VEYARM_ON ? VEYARM : VEYSKIN) : m.userData.m0; } }   /* his stone hand reads grey over Kirito's black one */ for (const sk of VB.skirts) sk.mesh.visible = false; }   /* lead: his stone arm thicker and lighter (it read as a pipe) */
  giantLive(t, S); moss(t); puffs(t);
  const cm = S.cam(u); look(cm[0], cm[1], cm[2], cm[3] || 0); cam.updateMatrixWorld();
  const INS = { s001: 260, s003: 40, s004: 40, s012: 6, s019: 5, s020: 5, s023a: 5, s023b: 5, s024: 5, s025: 5, s029: 4, s022: 22, s027: 22, s030: 28, s007: 90 * EASE.io(tr(u, 0.6, 1)) }; INS_L.intensity = INS[S.id] || 0; INS_L.distance = S.id === 's001' ? 45 : S.id < 's005' ? 12 : 3; if (S.id === 's001') INS_L.color.set('#9fb4ff'); else INS_L.color.set('#ffc890'); INS_L.position.copy(cm[0]).add(V3(0, 0, S.id < 's005' ? 2.5 : 0.6));
  for (const m of SUMROCKS) m.visible = PHASE(t) === 'C'; if (S.id !== 's023e' && !(S.id === 's030' && t < 56.6)) for (const h of HOOD) h.visible = true;
  if (CRACKG) { CRACKG.visible = S.id === 's003'; if (CRACKG.visible) { const k = clamp((t - 3.25) / 0.45, 0, 1); CRACKG.material.color.set('#ffb050').lerp(new THREE.Color('#140806'), k); } }
  riverLive(t);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none';
  if (S.dof) FX.split(FG(), () => FX.bokehBG(t, { blur: 10, dark: 0.85, thr: 170 }));
  else { gl.render(scene, cam); g.drawImage(gl.domElement, 0, 0); }
  riverRain2d(Math.floor(t * 30) % 211 + 3);
  const shake = rings(t, S);
  riverGrade(Math.floor(t * 30) % 97 + 1);
  if (shake[0] || shake[1]) { const c = document.createElement('canvas'); }
}
// memory flashes (s008, s015): the square on market day, concrete Vey reaching out; grey, faded (set: town_square, waiting for sets/square.js)
let MAIN = null, SQ = [], MEMC = [], memOn = false, memState = null;
function memMode(on) {
  if (on === memOn) return; memOn = on;
  if (on) { memState = MAIN.map(o => o.visible); for (const o of MAIN) o.visible = false; for (const o of SQ) o.visible = true; SQUARE_SET.env(); }
  else { MAIN.forEach((o, i) => o.visible = memState[i]); for (const o of SQ) o.visible = false; for (const c of MEMC) setVis(c, false); curV = null; }
}
// memory flashes (s008, s015): the square on market day (sets/square.js), concrete Vey holding a hand out; everyone steps around it
function renderMemory(t, S, u) {
  memMode(true); for (const c of MEMC) { c._c.clear(); setVis(c, true); CK.pose(c, t); }
  for (const c of MEMC) if (c.gloveH) for (const sd of ['L', 'R']) { CK.handVisible(c.gloveH[sd], false); }
  squareLive(t);
  let cm; if (S.id === 's008') { const h = VS_HAND(), fw = V3(Math.cos(-0.95), Math.sin(-0.95), 0), lf = V3(-fw.y, fw.x, 0); cm = [h.clone().addScaledVector(lf, 5.5 + 0.3 * u).addScaledVector(fw, 1.4).add(V3(0, 0, 0.5)), h.clone().addScaledVector(fw, 0.3).add(V3(0, 0, -0.2)), 30]; }   /* his reaching hand in profile, the crowd swerving round it */
  else { const h = VS_HAND(); cm = [h.clone().add(V3(1.25, 0.65, 1.0)), h.clone().add(V3(0.15, -0.25, -0.15)), 30]; }   /* from above: the open concrete palm reads (side-on it read as one pointing finger) */
  look(...cm); cam.updateMatrixWorld();
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none';
  if (S.id === 's015') FX.split(MEMC.flatMap(c => [...c.all, c.o.face, ...c.skirts.map(k => k.mesh)]).filter(Boolean), () => FX.bokehBG(t, { blur: 14, dark: 0.9, thr: 200 }));
  else { gl.render(scene, cam); g.drawImage(gl.domElement, 0, 0); }
  squareOverlay(t); squareGrade(Math.floor(t * 30) % 97 + 1);
  // memory tint: faded, cool grey, soft white edges; a white flash on the cut in and out
  g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(128,128,128,0.55)'; g.fillRect(0, 0, W, H); g.restore();
  g.save(); const vg = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 1.0); vg.addColorStop(0, 'rgba(235,235,240,0)'); vg.addColorStop(1, 'rgba(235,235,240,0.55)'); g.fillStyle = vg; g.fillRect(0, 0, W, H); g.restore();
  const fl = Math.max(1 - (t - S.a) / 0.12, 1 - (S.b - t) / 0.08, 0); if (fl > 0) { g.save(); g.fillStyle = `rgba(255,255,255,${0.85 * fl})`; g.fillRect(0, 0, W, H); g.restore(); }
}
// ================================================================ init
CK.poseGiant(GI, 0); GI.faceM.visible = false; for (const [j, m] of GI.joints) m.visible = false; GI.light.intensity = 0; GI.light2.intensity = 0; GI.light.visible = GI.light2.visible = false;
for (const L of GI.lumps) { L.p0 = L.m.position.clone(); if (/^pad/.test(L.bn)) L.m.scale.multiplyScalar(0.7); }
CK.poseGiant = () => {};   // static from here on (giantLive moves only the finger)
buildMoss();
{ setPhase(GLOVE_T); cache.clear(); const J = rig('K', GLOVE_T); GLOVE.userData.p0 = J.hc.clone().add(ap(J.Mh, 0.24, 0, -0.12)); }
mouthAt = () => { const J = CK.rigC(VB, 41); return J.hc.clone().add(ap(J.Mh, 0.205 * VB_S, 0, -0.1 * VB_S)); };
JOIN = () => KC.o.glL.position.clone();
{ const rc = new THREE.Raycaster(), pad = GI.lumps.find(L => L.bn === 'padR').m.position, dir = V3(0.85, -0.3, 0.42).normalize(), from = pad.clone().addScaledVector(dir, 12);
  rc.set(from, dir.clone().negate()); const hit = rc.intersectObjects(GI.lumps.map(L => L.m), false)[0]; const Hp = hit ? hit.point : pad; CRACK_CAM = [SUM.clone().addScaledVector(VF, 2.4).addScaledVector(VL, -1.2).add(V3(0, 0, 0.3)), SUM.clone().addScaledVector(VF, 0.9).addScaledVector(VL, -0.8).add(V3(0, 0, -0.9))];
  /* s003: an explicit glowing seam on the crust (the shader seam read as faint lines on a grey polygon); it fades to black across the shot */
  { const rc2 = new THREE.Raycaster(), d0 = CRACK_CAM[1].clone().sub(CRACK_CAM[0]).normalize(); rc2.set(CRACK_CAM[0], d0); const h2 = rc2.intersectObjects(GI.lumps.map(L => L.m), false)[0];
    if (h2) { const n = h2.face.normal.clone().transformDirection(h2.object.matrixWorld).normalize(), t1 = n.clone().cross(V3(0, 0, 1)).normalize(), t2 = n.clone().cross(t1).normalize(), r = rng(303), pts = [];
      for (let i = 0; i <= 16; i++) { const u2 = i / 16 - 0.5; pts.push(h2.point.clone().addScaledVector(t1, u2 * 1.5).addScaledVector(t2, Math.sin(u2 * 9) * 0.12 + (r() - 0.5) * 0.1).addScaledVector(n, 0.03)); }
      const [vs, fs] = tubeGeo(pts, 0.035, 6); CRACKG = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: hex('#ffb050') })); setGeo(CRACKG, vs, fs); CRACKG.visible = false; scene.add(CRACKG);
      CRACK_CAM = [h2.point.clone().addScaledVector(n, 1.7).add(V3(0, 0, 0.35)), h2.point.clone()]; } }
  const wr = GJ.wrR, fwd = V3(Math.cos(GYAW), Math.sin(GYAW), 0); HAND_CAM = [wr.clone().add(V3(-2.0, -6.4, 4.6)), wr.clone().addScaledVector(fwd, 3.0).add(V3(0, 0, 0.1))]; }
{ const o = KC.o; console.log('bareL', o.bareL, 'glL mat', o.glL.material === o.glL.userData.mats.bare, o.glL.userData.mats.bare === o.head.material, 'scale', o.glL.scale.x, 'children', o.glL.children.length); }
{ MAIN = scene.children.filter(o => o !== SQUARE_SET.root); const before = new Set(scene.children); squareBuild(); SQ = [...new Set([SQUARE_SET.root, ...scene.children.filter(o => !before.has(o))])]; for (const o of SQ) o.visible = false;
  const b2 = new Set(scene.children);
  // concrete Vey (3 m statue) by the fountain, his right hand held out; people step round it, a woman flinches away
  const vR = P0({ hp: 0.1, RH: [0.5, -0.12, 1.02], RHc: CURL.open, RHr: -1.2, poleR: [-0.3, -1, -0.4], lean: 0.06 });
  const VSM = CK.person('vey', { id: 'M', home: [V3(1.0, -2.6, 0), -0.95], keys: [[0, vR]], face: [[[0, 'normal, sad, sad']], [13.4, 22.9], [[12.8, 0.4, -0.1], [13.6, -0.3, -0.1], [22.2, 0.2, -0.3]]] });
  VS_HAND = () => VSM.hands.R.palm.position.clone();
  MEMC.push(VSM);
  const walker = (seed, x0, y0, yaw, t0, n, flinch) => { const base = P0({ hp: 0.05 }); let keys = CK.walkKeys(t0, 0, n, { L: 0.55, T: 0.42, base });
    if (flinch) { const k = keys.findIndex(q => q[0] > flinch); keys = keys.slice(0, k); const last = keys[keys.length - 1][1]; keys.push([flinch + 0.12, PK(last, { lean: -0.12, hp: -0.15, hyw: 0.5, LH: [-0.05, 0.3, 1.05], LHc: CURL.open, hx: last.hx - 0.08 }), 'snap'], [flinch + 0.6, PK(last, { lean: 0.0, hyw: -0.3, hx: last.hx - 0.05, LH: [0.02, 0.24, 0.8] }), 'out']); }
    return CK.townsfolk(seed, { umbrella: false, home: [V3(x0, y0, 0), yaw], keys, face: [[[0, 'normal, frown, dash'], [flinch || 99, 'wide, raised, o', 0.06]], [13.3], [[12.8, -0.5, 0]]] }); };
  MEMC.push(walker(61, 3.4, -5.6, 2.75, 12.25, 6, 13.3), walker(62, -2.6, -7.2, 0.3, 12.0, 7), walker(63, 4.6, 1.2, -2.3, 12.1, 6), walker(64, -3.2, -1.2, -0.5, 12.3, 6));
  // three gloved hands that pull away from his (s015): townsfolk around the held-out hand
  const GLV = ['#f2eee8', '#e8e2d8', '#f4f0f6'].map(c => toon(c, '#8a8478', { rim: '#ffffff', rimAmt: 0.5 }));
  CK.pose(VSM, 22.2); const hp0 = VS_HAND(); hp0.z = 0; const vf2 = V3(Math.cos(-0.95), Math.sin(-0.95), 0), vs2 = V3(-vf2.y, vf2.x, 0);
  [[0.62, 0.32, 0.0], [0.7, -0.28, 0.25], [0.45, -0.62, -0.25]].forEach(([dx, dy, d], i) => { const home = hp0.clone().addScaledVector(vf2, dx).addScaledVector(vs2, dy), yaw = Math.atan2(hp0.y - home.y, hp0.x - home.x);
    const reach = P0({ RH: [0.38, -0.05, 1.2], RHc: CURL.relax, poleR: [-0.3, -1, -0.5], lean: 0.1 }), away = P0({ RH: [0.05, -0.25, 1.1], RHc: CURL.fist, lean: -0.08, hp: -0.1, hx: -0.06, poleR: [-0.3, -1, -0.5] });
    const ta = 22.35 + i * 0.32 + d * 0.1;
    const p = CK.townsfolk(70 + i, { umbrella: false, home: [home, yaw], keys: [[0, reach], [ta, reach], [ta + 0.16, away, 'snap'], [ta + 0.7, PK(away, { RH: [0.0, -0.22, 0.95] }), 'out']], face: [[[0, 'normal, frown, dash']], [], []] });
    for (const sd of ['L', 'R']) { const H2 = p.hands[sd]; for (const m of [H2.palm, ...H2.f.flat(), ...H2.th]) m.material = GLV[i]; }
    MEMC.push(p); });
  for (const c of MEMC) setVis(c, false); for (const o of scene.children) if (!b2.has(o) && !MEMC.some(c => c.all.includes(o))) SQ.push(o); }
window.CUES = [[T_LGRAB, 'hum_drop'], [T_REV, 'chime_skin'], [HAM_T0, 'hammer_release'], [HAM_T0 + 1.18, 'splash_heavy'], [GLOVE_T, 'glove_tear'], [T_CONTACT, 'stone_touch'], ...COUNT.map((c, i) => [c, i === 2 ? 'tick_final' : 'tick']), [COUNT[2], 'warm_flare']];
{ const rc = new THREE.Raycaster(), ms = GI.lumps.filter(L => L.m.visible).map(L => L.m); const f = v => v.toArray().map(x => x.toFixed(1)).join(',');
  console.log('neck', f(GJ.neck), 'shL', f(GJ.shL), 'shR', f(GJ.shR), 'wrR', f(GJ.wrR), 'wrL', f(GJ.wrL), 'hip', f(GJ.hip));
  const row = []; for (let dx = -6; dx <= 6; dx += 2) { const line = []; for (let dy = -6; dy <= 6; dy += 2) { rc.set(V3(GJ.neck.x + dx, GJ.neck.y + dy, 60), V3(0, 0, -1)); const h = rc.intersectObjects(ms, false)[0]; line.push(h ? h.point.z.toFixed(1) : '--'); } row.push(line.join(' ')); }
  console.log('tops around neck (rows dx -6..6, cols dy -6..6):\n' + row.join('\n')); }
// motion QA on every cast character (lead: c12 had none)
{ const pre = t => setPhase(t);
  CK.qa([[LIL, 0, 21.0], [LIL, 24.08, 57.3], [LIL, 57.34, DUR]], 0, 0, pre);
  CK.qa(FOLK.map(c => [c, 0, 21.0]));
  CK.qa([[VB, 0, 57.3], [VH, 57.34, DUR]], 0, 0, pre);
  CK.qa(MEMC.map(c => [c, 12.77, 14.39]).concat(MEMC.map(c => [c, 22.08, 24.08]))); }
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = DUR; window.READY = true;
