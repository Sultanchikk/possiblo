// Channel devices test (bx-fx): every device of docs/SIGNATURES.md + the film's touch count, on small purpose-built 3D inserts.
// The devices live in lib/fx.js (loaded below, no core change); the hero hand with the material-flood shader is built here
// (candidate for the core: docs/requests/bx-fx.md). One test "shot" per time range, see SHOTS at the bottom.
const FX = (await import('/lib/fx.js')).makeFX({ THREE, g, W, H, cam, gl, scene, cv }); await FX.ready;
scene.background = hex('#120c1c'); scene.fog = null;
K_BLIND = false; try { K_BAND = false; } catch (e) { } try { CALM = 1; } catch (e) { }   // CALM: no idle fighter bounce (MOTION_RULES §2c)   // no head band in this film (core flag K_BAND; the try keeps older cores working)
gl.shadowMap.type = THREE.PCFSoftShadowMap;

// ================================================================ grain textures (painted in code)
const grainTex = (w, h, draw) => { const t = texCanvas(w, h, draw); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; return t; };
const GRAIN = {
  brass: grainTex(512, 512, (c, w, h) => { c.fillStyle = '#c8c8c8'; c.fillRect(0, 0, w, h); const r = rng(4);
    for (let i = 0; i < 1400; i++) { const y = r() * h; c.fillStyle = `rgba(${r() > 0.5 ? 255 : 90},${r() > 0.5 ? 255 : 90},${r() > 0.5 ? 255 : 90},${0.05 + r() * 0.12})`; c.fillRect(r() * w - 60, y, 80 + r() * 300, 1 + r() * 1.5); }
    for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(70,60,40,${0.1 + r() * 0.15})`; c.beginPath(); c.ellipse(r() * w, r() * h, 6 + r() * 30, 4 + r() * 16, r() * 3, 0, 7); c.fill(); } }),
  steel: grainTex(512, 512, (c, w, h) => { c.fillStyle = '#c4c4c4'; c.fillRect(0, 0, w, h); const r = rng(6);
    for (let i = 0; i < 2600; i++) { const v = r() > 0.5 ? 255 : 60; c.fillStyle = `rgba(${v},${v},${v},${0.06 + r() * 0.12})`; c.fillRect(r() * w - 100, r() * h, 120 + r() * 400, 1); }
    for (let i = 0; i < 18; i++) { c.strokeStyle = `rgba(40,40,40,${0.2 + r() * 0.2})`; c.lineWidth = 1; c.beginPath(); const x = r() * w, y = r() * h; c.moveTo(x, y); c.lineTo(x + 20 + r() * 60, y + (r() - 0.5) * 20); c.stroke(); } }),
  leather: grainTex(512, 512, (c, w, h) => { c.fillStyle = '#bdbdbd'; c.fillRect(0, 0, w, h); const r = rng(8);
    for (let i = 0; i < 5000; i++) { const v = r() > 0.5 ? 235 : 110; c.fillStyle = `rgba(${v},${v},${v},${0.1 + r() * 0.12})`; c.beginPath(); c.arc(r() * w, r() * h, 0.6 + r() * 2.2, 0, 7); c.fill(); }
    for (let i = 0; i < 30; i++) { c.strokeStyle = 'rgba(60,60,60,0.3)'; c.lineWidth = 1.5; c.beginPath(); const x = r() * w, y = r() * h; c.moveTo(x, y); c.quadraticCurveTo(x + 30, y + (r() - 0.5) * 30, x + 60 + r() * 40, y + (r() - 0.5) * 20); c.stroke(); } }),
  concrete: grainTex(512, 512, (c, w, h) => { c.fillStyle = '#c0c0c0'; c.fillRect(0, 0, w, h); const r = rng(10);
    for (let i = 0; i < 9000; i++) { const v = 90 + r() * 165; c.fillStyle = `rgba(${v},${v},${v},${0.12 + r() * 0.2})`; c.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); }
    for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(30,30,30,${0.35 + r() * 0.3})`; c.beginPath(); c.arc(r() * w, r() * h, 1 + r() * 3.5, 0, 7); c.fill(); }
    c.strokeStyle = 'rgba(25,25,25,0.55)'; c.lineWidth = 2; for (let k = 0; k < 5; k++) { c.beginPath(); let x = r() * w, y = r() * h; c.moveTo(x, y); for (let j = 0; j < 9; j++) { x += (r() - 0.3) * 40; y += (r() - 0.5) * 40; c.lineTo(x, y); } c.stroke(); } }),
  skin: grainTex(256, 256, (c, w, h) => { c.fillStyle = '#c8c8c8'; c.fillRect(0, 0, w, h); const r = rng(12); for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(255,255,255,${r() * 0.06})`; c.fillRect(r() * w, r() * h, 2, 2); } }),
};
// a material for the flood shader and for static props: base / mid / shade, rim, grain, glint strength
const MAT = {
  skin:     { base: '#2a2138', mid: '#1d1628', shade: '#0b0810', rim: '#c9b8ff', grain: 'skin', gs: 20, glint: 0.0 },
  brass:    { base: '#e6b452', mid: '#a7712a', shade: '#4e2c0c', rim: '#fff2c4', grain: 'brass', gs: 14, glint: 1.4, edge: '#fff0b0' },
  steel:    { base: '#d4dbe2', mid: '#8e98a3', shade: '#3e454e', rim: '#ffffff', grain: 'steel', gs: 10, glint: 1.0, edge: '#e8f4ff' },
  leather:  { base: '#7a4a2a', mid: '#57331b', shade: '#26140a', rim: '#e8b68a', grain: 'leather', gs: 16, glint: 0.15 },
  cloth:    { base: '#f4f1f8', mid: '#cfc9de', shade: '#a9a2c4', rim: '#ffe8c8', grain: 'skin', gs: 30, glint: 0.0 },   // Kirito's white glove (user-approved look, 2026-12-11)
  concrete: { base: '#8f8c85', mid: '#66635d', shade: '#2e2d2a', rim: '#d6d8dc', grain: 'concrete', gs: 4, glint: 0.0, edge: '#f0f2f4' },
};
// ================================================================ the flood material: skin with a material spreading from a contact point
// uniforms: uC (contact, world), uR (front radius, m), uInv (1 = skin floods back into the material), uOn (0 = all skin / all material when uR huge)
function floodMat(A, B, o = {}) {
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const c3 = h => ({ value: hex(h) });
  const U = { uAB: c3(A.base), uAM: c3(A.mid), uAS: c3(A.shade), uAR: c3(A.rim), uBB: c3(B.base), uBM: c3(B.mid), uBS: c3(B.shade), uBR: c3(B.rim), uEdge: c3(B.edge || B.rim),
    uGA: { value: GRAIN[A.grain] }, uGB: { value: GRAIN[B.grain] }, uSA: { value: A.gs }, uSB: { value: B.gs }, uGlA: { value: A.glint }, uGlB: { value: B.glint },
    uC: { value: V3(0, 0, -99) }, uR: { value: 0 }, uInv: { value: o.inv ? 1 : 0 }, uStep: { value: 0.3 } };
  m.userData.U = U;
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = 'varying vec3 vW; varying vec3 vWN;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vW = (modelMatrix * vec4(transformed, 1.0)).xyz; vWN = normalize(mat3(modelMatrix) * objectNormal);');
    sh.fragmentShader = `varying vec3 vW; varying vec3 vWN; uniform vec3 uAB, uAM, uAS, uAR, uBB, uBM, uBS, uBR, uEdge, uC; uniform sampler2D uGA, uGB; uniform float uSA, uSB, uGlA, uGlB, uR, uInv, uStep;
      float tri(sampler2D t, vec3 p, vec3 n, float s) { vec3 w = abs(n); w /= (w.x + w.y + w.z + 1e-4); return texture2D(t, p.yz * s).r * w.x + texture2D(t, p.xz * s).r * w.y + texture2D(t, p.xy * s).r * w.z; }
      vec3 cel(vec3 B, vec3 Md, vec3 S, vec3 R, float lf, float fr, float gr, float gl) { vec3 c = lf > uStep ? B : (lf > uStep * 0.4 ? Md : S); c *= 0.55 + 0.9 * gr;
        c = mix(c, R, step(0.6, fr) * step(uStep * 0.8, lf) * 0.85); float band = smoothstep(0.32, 0.36, fr) * (1.0 - smoothstep(0.42, 0.47, fr)) * step(uStep, lf); return c + gl * band * 0.55 * vec3(1.0); }
      ` + sh.fragmentShader.replace('#include <opaque_fragment>', `
      float lf = dot(outgoingLight, vec3(0.3333)) * 3.14159;
      float fr = 1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition)));
      float gA = tri(uGA, vW, vWN, uSA), gB = tri(uGB, vW, vWN, uSB);
      vec3 cA = cel(uAB, uAM, uAS, uAR, lf, fr, gA, uGlA), cB = cel(uBB, uBM, uBS, uBR, lf, fr, gB, uGlB);
      float d = distance(vW, uC) + (sin(vW.x * 260.0 + vW.z * 90.0) * sin(vW.y * 230.0 - vW.x * 70.0) + 0.5 * sin(vW.z * 610.0 + vW.y * 380.0)) * 0.0028;
      float inside = 1.0 - smoothstep(uR - 0.0015, uR + 0.0015, d);
      if (uInv > 0.5) inside = 1.0 - inside;
      vec3 cc = mix(cA, cB, inside);
      float edge = (1.0 - smoothstep(0.0, 0.0045, abs(d - uR))) * step(0.0005, uR) * step(uR, 50.0);
      float halo = (1.0 - smoothstep(0.0, 0.016, d - uR)) * step(0.0, d - uR) * step(0.0005, uR) * step(uR, 50.0) * (1.0 - uInv);
      cc = mix(cc, uEdge * 1.4, edge * 0.9); cc += uEdge * halo * 0.35;
      outgoingLight = cc;
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'flood';
  return m;
}
// a static cel material with grain (props: brass handle, anvil, stone)
const grainMat = (P, o = {}) => { const m = floodMat(P, P); m.userData.U.uR.value = 99; return m; };

// ================================================================ hero hand (XCU only): palm, 4 fingers of 3 bones, thumb, a sleeve cuff
// pose: { at: V3 wrist, M: Matrix4 basis (x = along the fingers, y = across the palm toward the thumb, z = back of the hand), curl: [i,m,r,p] radians, spread, thumb }
function makeHand(mat, cuffMat, o = {}) {
  const s = o.scale || 1, H0 = new THREE.Group(); scene.add(H0);
  const parts = [], add = (geo, m2, ol = 0.0016) => { const me = new THREE.Mesh(geo, m2); me.castShadow = true; me.receiveShadow = true; const hull = new THREE.Mesh(geo, inkMat(ol * s)); me.add(hull); H0.add(me); parts.push(me); return me; };
  const capsule = (L, r0, r1) => geo(...capsuleGeo(L * s, r0 * s, r1 * s, 18, 6));
  const palm = add(geo(...ellipGeo(0.046 * s, 0.043 * s, 0.015 * s, 28, 16, (x, y, z) => [x, y, z + (z > 0 ? 0.004 * s * (1 - (y / 0.043 / s) ** 2) : 0)])), mat, 0.0018);
  const FING = [ // [y offset at the knuckle, lengths of 3 bones, radius]
    [0.03, [0.042, 0.026, 0.021], 0.0094], [0.011, [0.046, 0.029, 0.022], 0.0098], [-0.008, [0.043, 0.027, 0.021], 0.0094], [-0.026, [0.034, 0.021, 0.018], 0.0084]];
  const fingers = FING.map(([y, Ls, r]) => Ls.map((L, j) => add(capsule(L, r * (1 - j * 0.06), r * (0.94 - j * 0.06)), mat)));
  const nails = FING.map(([, , r]) => add(geo(...ellipGeo(r * 0.75 * s, r * 0.62 * s, r * 0.18 * s, 16, 8)), mat, 0.0008));
  const thumb = [add(capsule(0.036, 0.012, 0.011), mat), add(capsule(0.03, 0.0105, 0.0095), mat)];
  const cuff = cuffMat ? add(geo(...capsuleGeo(0.07 * s, 0.033 * s, 0.031 * s, 24, 4)), cuffMat, 0.002) : null;
  const rib = cuffMat ? Array.from({ length: 7 }, () => add(capsule(0.003, 0.0336, 0.0336), cuffMat, 0.0006)) : [];
  function pose(P) {
    const M = P.M, at = P.at, X = ap(M, 1, 0, 0), Y = ap(M, 0, 1, 0), Z = ap(M, 0, 0, 1);
    const pc = at.clone().addScaledVector(X, 0.045 * s); palm.position.copy(pc); palm.quaternion.setFromRotationMatrix(M);
    const tips = []; FING.forEach(([y0, Ls], i) => { let p = pc.clone().addScaledVector(X, 0.038 * s).addScaledVector(Y, y0 * s).addScaledVector(Z, 0.004 * s); let dir = X.clone().applyAxisAngle(Z, (P.spread || 0) * (1.5 - i) * 0.12);
      const curl = (P.curl || [0, 0, 0, 0])[i]; Ls.forEach((L, j) => { dir = dir.clone().applyAxisAngle(Y, curl * (j === 0 ? 0.6 : 1)); const q = p.clone().addScaledVector(dir, L * s); segPlace(fingers[i][j], p, q); p = q; });
      const tip = fingers[i][2]; const nd = dir.clone(); nails[i].position.copy(p.clone().addScaledVector(nd, -0.008 * s).addScaledVector(Z.clone().applyAxisAngle(Y, curl * 2.6), 0.006 * s));
      nails[i].quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(nd, Y, nd.clone().cross(Y).negate())); nails[i].visible = P.nails !== false; void tip; tips[i] = p.clone(); });
    const tb = pc.clone().addScaledVector(X, -0.012 * s).addScaledVector(Y, 0.036 * s).addScaledVector(Z, -0.004 * s);
    let td = X.clone().multiplyScalar(0.55).addScaledVector(Y, 0.8).addScaledVector(Z, -0.25).normalize().applyAxisAngle(Z, -(P.thumb || 0)); const t1 = tb.clone().addScaledVector(td, 0.036 * s); segPlace(thumb[0], tb, t1);
    td = td.clone().applyAxisAngle(Z, -0.5 - (P.thumb || 0) * 0.5); segPlace(thumb[1], t1, t1.clone().addScaledVector(td, 0.03 * s));
    if (cuff) { const c0 = at.clone().addScaledVector(X, -0.075 * s); segPlace(cuff, c0, at.clone().addScaledVector(X, 0.004 * s)); rib.forEach((r, i) => { segPlace(r, c0.clone().addScaledVector(X, (0.012 + i * 0.009) * s), c0.clone().addScaledVector(X, (0.015 + i * 0.009) * s)); }); }
    return tips;
  }
  // pose so that fingertip i (0 index .. 3 pinky) sits exactly on the contact point (pad touching: pushed in by r * 0.6 along the normal)
  function poseAt(P, i, contact, n = V3(0, 0, 1)) { const tips = pose(P); const want = contact.clone().addScaledVector(n, FING[i][2] * s * 0.55); const d = want.sub(tips[i]); return pose(Object.assign({}, P, { at: P.at.clone().add(d) })); }
  const tipOf = (i) => { const f = fingers[i][2]; return f.position.clone().add(V3(0, 0, 1).applyQuaternion(f.quaternion).multiplyScalar(f.geometry.boundingBox ? 0 : 0)); };
  return { group: H0, parts, pose, poseAt, tipOf, fingers, palm, setVis: v => H0.visible = v };
}
// basis from "fingers along d, back of hand facing b"
const basis = (d, b) => { const X = d.clone().normalize(), Y = b.clone().cross(X).normalize(), Z = X.clone().cross(Y).normalize(); return new THREE.Matrix4().makeBasis(X, Y, Z); };

// ================================================================ set A: the door with the brass lever handle (apartment_home, morning sun)
const GROUPS = {}; const grp = n => (GROUPS[n] = GROUPS[n] || []);
function inGroup(n, f) { const before = new Set(scene.children); f(); for (const c of scene.children) if (!before.has(c)) grp(n).push(c); }
inGroup('door', () => {
  const doorTex = texCanvas(1024, 1024, (c, w, h) => { // painted panel door: off-white enamel over wood, chips, grime near the handle
    c.fillStyle = '#e9e1d2'; c.fillRect(0, 0, w, h); const r = rng(21);
    for (let i = 0; i < 260; i++) { c.strokeStyle = `rgba(150,120,80,${0.04 + r() * 0.06})`; c.lineWidth = 1 + r() * 2; c.beginPath(); const x = r() * w; c.moveTo(x, 0); c.bezierCurveTo(x + 10, h * 0.3, x - 10, h * 0.6, x + (r() - 0.5) * 20, h); c.stroke(); }
    c.strokeStyle = 'rgba(120,100,70,0.45)'; c.lineWidth = 6; c.strokeRect(80, 60, w - 160, 380); c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 3; c.strokeRect(86, 66, w - 172, 368);
    c.strokeStyle = 'rgba(120,100,70,0.45)'; c.lineWidth = 6; c.strokeRect(80, 600, w - 160, 400);
    const gr = c.createRadialGradient(w * 0.5, h * 0.52, 10, w * 0.5, h * 0.52, 190); gr.addColorStop(0, 'rgba(90,70,50,0.22)'); gr.addColorStop(1, 'rgba(90,70,50,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 22; i++) { c.fillStyle = `rgba(140,110,70,${0.3 + r() * 0.3})`; c.beginPath(); c.ellipse(r() * w, r() * h, 2 + r() * 8, 1 + r() * 4, r() * 3, 0, 7); c.fill(); }
    for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(80,60,50,0.12)'; c.beginPath(); c.ellipse(w * (0.42 + r() * 0.2), h * (0.48 + r() * 0.1), 10, 14, r() * 3, 0, 7); c.fill(); }
  });
  const door = plane(1.2, 1.2, tmat(doorTex, '#8e7f6e', { mid: '#bfb2a0' }), V3(0, 0.01, 0), V3(0, -1, 0)); door.castShadow = false;
  // frame edge and the wall beyond (out of focus in the XCU)
  box(0.06, 0.05, 1.2, toon('#efe7d8', '#8e8272', { rimAmt: 0.2 }), [0.47, -0.012, 0], 0.003);
  const wall = plane(1.4, 1.4, toon('#c9b48e', '#6e5c42', { rimAmt: 0 }), V3(0.9, 0.06, 0), V3(0, -1, 0)); void wall;
  // brass lever handle on a back plate with a keyhole
  const BR = grainMat(MAT.brass);
  const plate = M(new RoundedBoxGeometry(0.05, 0.008, 0.2, 4, 0.006), BR, 0.0018); plate.position.set(0, -0.004, -0.02);
  const key = new THREE.Mesh(new THREE.CircleGeometry(0.0065, 20), flatM('#120a06')); key.position.set(0, -0.0085, -0.085); key.up.set(0, 0, 1); key.lookAt(V3(0, -1, -0.085)); scene.add(key);
  const slot = new THREE.Mesh(new THREE.PlaneGeometry(0.004, 0.014), flatM('#120a06')); slot.position.set(0, -0.0085, -0.095); slot.up.set(0, 0, 1); slot.lookAt(V3(0, -1, -0.095)); scene.add(slot);
  const rose = cyl(0.016, 0.03, BR, [0, -0.02, 0.03], 0.0016, 28); rose.rotation.x = 0;
  rose.geometry = new THREE.CylinderGeometry(0.016, 0.018, 0.03, 28); rose.children[0].geometry = rose.geometry; rose.position.set(0, -0.02, 0.03);
  const lever = M(new RoundedBoxGeometry(0.15, 0.022, 0.03, 5, 0.01), BR, 0.0018); lever.position.set(-0.07, -0.04, 0.03); lever.rotation.y = 0.04;
  const tipK = M(geo(...ellipGeo(0.02, 0.016, 0.019, 24, 12)), BR, 0.0018); tipK.position.set(-0.145, -0.04, 0.027);
  for (const z of [0.06, -0.1]) { const sc2 = cyl(0.004, 0.002, BR, [0, -0.0085, z], 0.0006, 12); sc2.rotation.x = Math.PI / 2; }
  // morning sun: hard warm key from the window (left, high), cool bounce from the room
  const sun = new THREE.DirectionalLight(hex('#ffd9a0'), 3.6); sun.position.set(-1.2, -1.6, 1.4); sun.target.position.set(-0.05, 0, 0.03); scene.add(sun.target); scene.add(sun);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.camera.left = sun.shadow.camera.bottom = -0.3; sun.shadow.camera.right = sun.shadow.camera.top = 0.3; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.002;
  const bounce = new THREE.PointLight(hex('#8fb0ff'), 0.25, 2, 1); bounce.position.set(0.3, -0.5, -0.2); scene.add(bounce);
});
const HAND_A = makeHand(floodMat(MAT.skin, MAT.brass), toon('#7b52dc', '#47289a', { rim: '#ffd2a0', rimAmt: 0.9, mid: '#5e3bb6' }), { scale: 0.62 }); // age 6: small hand
const GLOVE_A = makeHand(floodMat(MAT.cloth, MAT.cloth), toon('#7b52dc', '#47289a', { rim: '#ffd2a0', rimAmt: 0.9, mid: '#5e3bb6' }), { scale: 0.64 });
grp('door').push(HAND_A.group); grp('glove').push(GLOVE_A.group);

// ================================================================ set B: the anvil face (forge, fire light): late-film snap
inGroup('anvil', () => {
  const ST = grainMat({ base: '#5a6068', mid: '#3a3f46', shade: '#15181c', rim: '#ffb070', grain: 'steel', gs: 6, glint: 0.7 });
  const top = M(new RoundedBoxGeometry(0.7, 0.3, 0.12, 4, 0.012), ST, 0.003); top.position.set(0.05, 0.4, -0.06);
  const horn = M(geo(...capsuleGeo(0.35, 0.09, 0.01, 18, 6)), ST, 0.003); horn.position.set(-0.3, 0.4, -0.04); horn.quaternion.setFromUnitVectors(V3(0, 0, 1), V3(-1, 0, 0.12).normalize());
  const hole = box(0.03, 0.03, 0.002, flatM('#050404'), [0.28, 0.4, 0.0], 0); void hole;
  const fire = new THREE.PointLight(hex('#ff7a2a'), 6, 3, 1.4); fire.position.set(0.7, 0.1, 0.25); scene.add(fire);
  const fire2 = new THREE.SpotLight(hex('#ff9a40'), 30, 4, 0.5, 0.6, 1); fire2.position.set(0.9, 0.0, 0.6); fire2.target.position.set(0, 0.4, 0); scene.add(fire2); scene.add(fire2.target);
  fire2.castShadow = true; fire2.shadow.mapSize.set(2048, 2048); fire2.shadow.bias = -0.0004;
  const back = plane(4, 3, toon('#2a1a12', '#0c0705', { rimAmt: 0 }), V3(0, 1.6, 0), V3(0, -1, 0)); void back;
});
const HAND_B = makeHand(floodMat(MAT.skin, MAT.steel), toon('#7b52dc', '#47289a', { rim: '#ffd2a0', rimAmt: 0.9, mid: '#5e3bb6' }), { scale: 1 });
grp('anvil').push(HAND_B.group);

// ================================================================ set C: joined hands in the rain (Lilia's yellow ring brings him back)
inGroup('rain', () => {
  const bok = texCanvas(1024, 576, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#120a1e'); gr.addColorStop(1, '#2a0e0a'); c.fillStyle = gr; c.fillRect(0, 0, w, h); const r = rng(31);
    for (let i = 0; i < 60; i++) { const x = r() * w, y = r() * h * 0.9, rad = 10 + r() * 40, col = r() > 0.4 ? [255, 110 + r() * 60, 40] : [120, 150, 255]; const g3 = c.createRadialGradient(x, y, 0, x, y, rad); g3.addColorStop(0, `rgba(${col},0.35)`); g3.addColorStop(0.8, `rgba(${col},0.22)`); g3.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g3; c.beginPath(); c.arc(x, y, rad, 0, 7); c.fill(); } });
  const bg = plane(3.2, 1.8, new THREE.MeshBasicMaterial({ map: bok }), V3(0, 1.2, 0.0), V3(0, -1, 0)); void bg;
  const key = new THREE.SpotLight(hex('#ff8a50'), 14, 3, 0.6, 0.6, 1); key.position.set(0.5, -0.3, 0.9); key.target.position.set(0, 0, 0); scene.add(key); scene.add(key.target);
  const rim = new THREE.SpotLight(hex('#9ab8ff'), 10, 3, 0.6, 0.6, 1); rim.position.set(-0.6, 0.6, 0.4); rim.target.position.set(0, 0, 0); scene.add(rim); scene.add(rim.target);
});
const HAND_K = makeHand(floodMat(MAT.skin, MAT.brass, { inv: true }), toon('#7b52dc', '#47289a', { rim: '#ffd2a0', rimAmt: 0.9, mid: '#5e3bb6' }), { scale: 1 });
const HAND_L = makeHand(floodMat(MAT.skin, MAT.skin), toon('#ffcf3a', '#b07a10', { rim: '#fff0c0', rimAmt: 0.9, mid: '#e0a820' }), { scale: 0.86 });
grp('rain').push(HAND_K.group, HAND_L.group);

// ================================================================ set D: the fountain rim (Vey: grey ring, empty / spinning)
inGroup('fountain', () => {
  const STN = grainMat({ base: '#b8b2a6', mid: '#8a847a', shade: '#47433d', rim: '#f4efe4', grain: 'concrete', gs: 5, glint: 0 });
  const rim = M(new THREE.TorusGeometry(1.2, 0.12, 16, 64), STN, 0.003); rim.position.set(0, 1.25, -0.12);
  const water = new THREE.Mesh(new THREE.CircleGeometry(1.15, 48), toon('#5a7d88', '#24363c', { rim: '#d8f0ff', rimAmt: 0.6 })); water.position.set(0, 1.25, -0.16); scene.add(water);
  const sky = new THREE.DirectionalLight(hex('#e8eef4'), 2.4); sky.position.set(-1, -2, 3); sky.castShadow = true; sky.shadow.mapSize.set(2048, 2048); sky.shadow.camera.left = sky.shadow.camera.bottom = -1; sky.shadow.camera.right = sky.shadow.camera.top = 1; scene.add(sky); scene.add(sky.target);
  const ground = plane(8, 8, toon('#8c877d', '#4a463f', { rimAmt: 0 }), V3(0, 0, -0.3), V3(0, 0, 1), V3(0, 1, 0)); void ground;
});
const HAND_V = makeHand(floodMat(MAT.concrete, MAT.concrete), toon('#2c2a30', '#0e0d10', { rim: '#9aa3ad', rimAmt: 0.8 }), { scale: 1.9 });
grp('fountain').push(HAND_V.group);

// ================================================================ set E: a small stage for Kirito (devices over a full-body frame)
inGroup('stage', () => {
  const cyc = texCanvas(1024, 512, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a1840'); gr.addColorStop(1, '#5a3a6a'); c.fillStyle = gr; c.fillRect(0, 0, w, h); const r = rng(51); for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(255,255,255,${r() * 0.03})`; c.fillRect(r() * w, r() * h, 2, 2); } });
  plane(14, 7, new THREE.MeshBasicMaterial({ map: cyc }), V3(0, 4, 2.5), V3(0, -1, 0));
  const fl = texCanvas(1024, 1024, (c, w, h) => { c.fillStyle = '#6a5a62'; c.fillRect(0, 0, w, h); const r = rng(52); for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(30,20,30,${0.1 + r() * 0.1})`; c.fillRect(0, i * 26, w, 2); } for (let i = 0; i < 200; i++) { c.fillStyle = `rgba(20,10,20,${r() * 0.2})`; c.beginPath(); c.ellipse(r() * w, r() * h, 4 + r() * 20, 2 + r() * 8, r() * 3, 0, 7); c.fill(); } });
  fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.repeat.set(3, 3); plane(14, 14, tmat(fl, '#2a2030'), V3(0, 0, 0), V3(0, 0, 1), V3(0, 1, 0));
  const key = new THREE.SpotLight(hex('#ffe0c0'), 60, 14, 0.5, 0.5, 1); key.position.set(-2.5, -3, 5); key.target.position.set(0, 0, 1); scene.add(key); scene.add(key.target);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0003;
  const rimL = new THREE.SpotLight(hex('#b48cff'), 40, 12, 0.5, 0.6, 1); rimL.position.set(2.5, 3, 3); rimL.target.position.set(0, 0, 1); scene.add(rimL); scene.add(rimL.target);
  // the "hot" bar for the blueprint/thermal tests: an iron bar on a block
  const bar = box(0.9, 0.06, 0.06, grainMat({ base: '#ff8a30', mid: '#d0501a', shade: '#6a1a08', rim: '#ffe0a0', grain: 'steel', gs: 6, glint: 0.2 }), [1.4, 0.4, 0.8], 0.004); bar.name = 'hotbar';
  box(0.4, 0.4, 0.77, toon('#4a4048', '#1a141a'), [1.4, 0.4, 0.385], 0.005);
});
const BAGP = V3(0, 0, 0), BAG = new THREE.Group(); scene.add(BAG); grp('bag').push(BAG);
{ const leather = toon('#8a2a24', '#3a0e0a', { rim: '#ffd0b0', rimAmt: 0.8, mid: '#6a1c16' }), body = M(geo(...capsuleGeo(1.0, 0.19, 0.19, 24, 8)), leather, 0.006); BAG.add(body); body.position.set(0, 0, -1.35);
  for (const z of [-1.1, -0.6]) { const band = M(new THREE.TorusGeometry(0.192, 0.012, 6, 32), toon('#2a2226', '#0a0808'), 0.002); BAG.add(band); band.position.set(0, 0, z); }
  const chain = M(geo(...capsuleGeo(0.75, 0.008, 0.008)), toon('#c8ccd2', '#4a4e54', { rim: '#ffffff', rimAmt: 1 }), 0.002); BAG.add(chain); chain.position.set(0, 0, -0.75); }
// a crowd on a bridge (crowd_payoff test): simple townsfolk silhouettes with arms that rise
const CROWD = []; { const r = rng(91), body = toon('#2a2632', '#0c0a10', { rim: '#ffb080', rimAmt: 0.9 }), cols = ['#5a6a8a', '#8a5a4a', '#4a7a5a', '#7a6a3a', '#6a4a7a'];
  const deck = box(14, 2.2, 0.3, toon('#6a6258', '#2a2620', { rim: '#ffb080', rimAmt: 0.4 }), [0, 2, 1.35], 0.004); grp('crowd').push(deck);
  for (let x = -6.6; x <= 6.6; x += 0.33) grp("crowd").push(box(0.05, 0.05, 1.1, toon("#4a4440", "#1a1814"), [x, 1.0, 2.05], 0.002));   // railing balusters
  const rail = box(14, 0.08, 0.08, toon('#4a4440', '#1a1814', { rim: '#ffb080', rimAmt: 0.6 }), [0, 1.0, 2.55], 0.002); grp('crowd').push(rail);
  for (let i = 0; i < 46; i++) { const x = -6.3 + r() * 12.6, y = 1.4 + r() * 1.4, h = 1.55 + r() * 0.3, G0 = new THREE.Group(); G0.position.set(x, y, 1.5); scene.add(G0); grp('crowd').push(G0);
    const torso = M(geo(...capsuleGeo(h * 0.42, 0.17, 0.15, 10, 4)), toon(cols[i % 5], '#141018', { rim: '#ffb080', rimAmt: 0.8 }), 0.004); torso.position.set(0, 0, h * 0.48); G0.add(torso);
    const legs = M(geo(...capsuleGeo(h * 0.48, 0.13, 0.11, 8, 3)), body, 0.004); G0.add(legs);
    const head = M(new THREE.SphereGeometry(0.13, 14, 10), body, 0.004); head.position.set(0, 0, h * 0.96); G0.add(head);
    const arms = [-1, 1].map(sd => { const a = M(geo(...capsuleGeo(0.55, 0.05, 0.045, 8, 3)), toon(cols[i % 5], '#141018', { rim: '#ffb080', rimAmt: 0.8 }), 0.003); G0.add(a); a.position.set(0, sd * 0.19, h * 0.86); return [a, sd]; });
    CROWD.push({ G0, arms, head: V3(x, y, 1.5 + h * 0.96), ph: r() * 6 }); } }
const CH = [makeChar('K')]; for (const k in CH[0].o) if (CH[0].o[k] && CH[0].o[k].isObject3D) grp('stage').push(CH[0].o[k]);
HOME.K = [V3(0, 0, 0), -Math.PI / 2 + 0.5];
BAGP.copy(V3(Math.cos(HOME.K[1]), Math.sin(HOME.K[1]), 0).multiplyScalar(0.98).add(V3(0, 0, 2.75)));
const GUARD = P({}), PUNCH = P({ RH: [0.66, -0.02, 1.42], twist: 0.35, lean: 0.24, hx: 0.06, idle: 0 }), STAND = P({ LH: [0.02, 0.22, 0.85], RH: [0.02, -0.22, 0.85], twist: 0, lean: 0.03, idle: 1, poleL: [-0.2, 1, -0.4], poleR: [-0.2, -1, -0.4] });
const PLANK = P({ LH: [0.02, 0.24, 0.86], RH: [0.02, -0.24, 0.86], LF: [0.0, 0.1], RF: [0.0, -0.1], hz: 0.95, hp: 0.15, twist: 0, lean: 0, idle: 0, poleL: [-0.2, 1, -0.4], poleR: [-0.2, -1, -0.4] });
K_FACE = [[[0, 'calm'], [0.2, 'grit', 0.06], [1.0, 'shock', 0.06]], [0.6, 2.2], []];

// ================================================================ test shots
const ALLG = Object.keys(GROUPS);
function show(name) { for (const n of ALLG) for (const o of GROUPS[n]) o.visible = n === name; }
let SHAKE = [0, 0];
function grade(seed, k = {}) {
  bg2.filter = 'brightness(0.7) contrast(2.6) blur(8px)'; bg2.clearRect(0, 0, W / 4, H / 4); bg2.drawImage(cv, 0, 0, W / 4, H / 4); bg2.filter = 'none';
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = k.bloom ?? 0.45; g.drawImage(bloomC, 0, 0, W, H); g.restore();
  g.save(); const gr = g.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 1.05); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(4,2,8,.55)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  const r = rng(seed); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.05; g.drawImage(grainC, -r() * 300, -r() * 300, W + 600, W + 600); g.restore();
}
function out3d() { gl.render(scene, cam); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.filter = 'none'; g.drawImage(gl.domElement, 0, 0); }
function dust(t, n, col, seed) { const r = rng(seed); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const x = (r() * W + Math.sin(t * 0.7 + i) * 30 + t * 12 * (r() - 0.3)) % W, y = (r() * H + t * 8 * (r() - 0.5) * 3 + H) % H, s = 1 + r() * 3; g.globalAlpha = 0.15 + 0.35 * r(); g.fillStyle = col; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); } g.restore(); }
function embers(t, n, seed) { const r = rng(seed); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const sp = 60 + r() * 140, x = (r() * W + Math.sin(t * 2 + i) * 40) % W, y = ((r() * H - t * sp) % H + H) % H; g.globalAlpha = 0.4 + 0.5 * r(); g.fillStyle = r() > 0.5 ? '#ffb050' : '#ff6a20'; g.fillRect(x, y, 3, 3); } g.restore(); }
function rain(t, n, seed, a = 0.35) { const r = rng(seed); g.save(); g.strokeStyle = '#c8d8ff'; g.lineWidth = 2; for (let i = 0; i < n; i++) { const sp = 2400 + r() * 1200, x = r() * W + t * 120, y = ((r() * H + t * sp) % (H + 200)) - 100; g.globalAlpha = a * (0.4 + r() * 0.6); g.beginPath(); g.moveTo(x % W, y); g.lineTo(x % W - 8, y - 60); g.stroke(); } g.restore(); }

const DOOR_AT = V3(-0.112, -0.046, 0.045), DOOR_POSE = { at: V3(-0.02, -0.1, 0.12), M: basis(V3(-0.75, 0.25, -0.62), V3(0.1, -0.85, 0.5)), curl: [0.22, 0.5, 0.62, 0.75], spread: 0.25, thumb: 0.25 };
// shot A: first touch, slow: small bare fingertips on the brass lever; 1 . 2 . 3, brass floods out of the fingertips
function shotA(k) {
  show('door'); const at = DOOR_AT.clone();
  const fl = HAND_A.parts[0].material.userData.U;
  HAND_A.poseAt(Object.assign({}, DOOR_POSE, { at: DOOR_POSE.at.clone().add(V3(0.0006 * Math.sin(k * 9), 0, 0)) }), 0, at);
  const st = FX.touchCount(k, { t0: 0.3, at: at.clone(), r: 150, pace: 'slow', tint: '#ffd77a', color: 'purple' });
  // flood runs ~1 s from the fingertips up the hand
  fl.uC.value.copy(at); fl.uR.value = st.flood * 0.16;
  look(V3(-0.04 + 0.006 * k, -0.42, 0.16), V3(-0.09, -0.05, 0.05), 62, 0.03);
  cam.position.x += st.shake[0] * 0.0002; out3d(); dust(k, 60, '#ffe2b0', 3);
  FX.touchCount(k, { t0: 0.3, at, r: 150, pace: 'slow', tint: '#ffd77a' });
  grade(1);
}
function shotB(k) { // late film snap on the anvil: steel
  show('anvil'); const fl = HAND_B.parts[0].material.userData.U; const at = V3(0.02, 0.4, 0.004);
  HAND_B.poseAt({ at: V3(0.22, 0.35, 0.08), M: basis(V3(-0.9, 0.2, -0.45), V3(0.2, -0.3, 0.93)), curl: [0.2, 0.25, 0.32, 0.4], spread: 0.15, thumb: 0.3 }, 1, at);
  look(V3(0.12, 0.02, 0.2), V3(0.06, 0.4, 0.01), 40, -0.04);
  const TC = { t0: 0.2, at, r: 130, pace: 'snap', tint: '#e8f4ff' }; let st = FX.touchCount(k, TC); fl.uC.value.copy(at); fl.uR.value = st.flood * 0.45;
  out3d(); embers(k, 50, 5); FX.touchCount(k, TC);
  grade(2, { bloom: 0.55 });
}
function shotC(k) { // stall: white-gloved fingertip, the ring hits the glove and stops
  show('door'); for (const o of GROUPS.glove) o.visible = true; HAND_A.setVis(false);
  GLOVE_A.poseAt(Object.assign({}, DOOR_POSE, { nails: false }), 0, DOOR_AT);
  look(V3(-0.04, -0.42, 0.16), V3(-0.09, -0.05, 0.05), 62, 0.03); out3d(); dust(k, 60, '#ffe2b0', 3);
  FX.touchCount(k, { t0: 0.2, at: DOOR_AT, r: 150, mode: 'stall' }); grade(3);
}
function shotD(k) { // Lilia brings him back: yellow ring around the joined hands, skin floods back out of the brass from her grip
  show('rain'); const fl = HAND_K.parts[0].material.userData.U; const at = V3(-0.02, 0.006, 0.0);   // her palm, where she grips
  HAND_K.pose({ at: V3(0.075, -0.016, 0.004), M: basis(V3(-1, 0, 0.12), V3(0, -1, 0.15)), curl: [0.75, 0.8, 0.85, 0.9], spread: 0.0, thumb: 0.9 });
  HAND_L.pose({ at: V3(-0.07, 0.014, -0.004), M: basis(V3(1, 0, -0.1), V3(0, 1, 0.1)), curl: [0.8, 0.85, 0.9, 0.95], spread: 0.0, thumb: 0.9 });
  look(V3(0.03, -0.42, 0.16), V3(0.0, 0.0, 0.0), 55, 0.0);
  const TC = { t0: 0.2, at, r: 210, color: 'yellow', pace: 'slow', tint: '#fff2b8' }; const st = FX.touchCount(k, TC); fl.uC.value.copy(at); fl.uR.value = st.flood * 0.3;
  out3d(); rain(k, 120, 7); FX.touchCount(k, TC);
  grade(4);
}
function shotE(k, spin) { // Vey: the grey ring on the stone palm; empty (one tick, waits, fades) or spin (never stops)
  show('fountain');
  HAND_V.pose({ at: spin ? V3(0.083, 0.03, 0.03) : V3(0.083, 0.0, 0.16), M: basis(V3(-1, 0.25, 0.0), spin ? V3(0, 0, 1) : V3(0, 0, -1)), curl: spin ? [0.08, 0.08, 0.1, 0.12] : [0.3, 0.32, 0.36, 0.42], spread: 0.3, thumb: 0.1 });
  const at = HAND_V.palm.position.clone();   // the ring sits on the palm centre (flat on the rim when taking, held open when waiting)
  look(V3(0.15, -0.55, 0.45), V3(0.0, 0.08, 0.0), 45, 0.0); out3d();
  FX.touchCount(k, { t0: 0.2, at, r: 190, color: 'grey', mode: spin ? 'spin' : 'empty', pace: spin ? 'snap' : 'slow', fadeAt: spin ? 1.9 : 1.4 }); grade(5);
}
// Kirito on the stage
function kiritoFrame(t, keys, camP, camT, lens) { show('stage'); KEYS = { K: keys }; cache.clear(); poseChar(CH[0], t); for (const n of ['band', 'tail1', 'tail2']) if (CH[0].o[n]) CH[0].o[n].visible = false; look(camP, camT, lens); }
function shotF(k) { // odometer + sticker fact over a frame (story frozen during the sticker)
  const fr = k < 1.4 ? k : 1.4 + Math.max(0, k - 1.4) * 0.0; kiritoFrame(fr, [[0, STAND], [9, STAND]], V3(2.2, -4.6, 1.6), V3(0.6, 0, 1.0), 30); out3d();
  FX.odometer(k, { t0: 0.1, value: 1200, suffix: '°C', at: V3(1.0, 0.4, 1.4), anchor: V3(1.4, 0.4, 0.84), size: 100, dur: 1.1, hold: 3 });
  FX.sticker(k, { t0: 1.4, t1: 3.2, big: '1,200 °C', cap: 'lava, at the vent', src: 'USGS', at: [W * 0.3, H * 0.2], ang: -0.12, w: 640 });
  grade(6);
}
function shotG(k) { // cold-open freeze + title stamp
  kiritoFrame(0.25, [[0, GUARD], [0.2, PUNCH, 'snap'], [9, PUNCH]], V3(1.4, -2.6, 0.9), V3(0.1, 0, 1.2), 26); out3d(); grade(7);
  const s = FX.titleStamp(k, { t0: 0.3, text: 'WHAT IF…', sub: 'you could absorb any material you touch?' }); void s;
}
function shotH(k) { // VHS rewind over frames running backwards, then the time card over the next shot
  if (k < 1.1) { kiritoFrame(Math.max(0, 1.2 - k * 1.8), [[0, GUARD], [0.4, PUNCH, 'snap'], [0.9, GUARD], [9, GUARD]], V3(1.4, -2.6, 0.9), V3(0.1, 0, 1.2), 26); out3d(); grade(8); FX.rewind(k, { t0: 0, dur: 1.1 }); }
  else { shotA(0.05); FX.timeCard(k, { t0: 1.1, text: 'ELEVEN YEARS EARLIER', dur: 1.6 }); }
}
function shotI(k) { // blueprint: steel bar quenched too fast; the shell goes dark and squeezes, the core stays hot, cracks open from inside
  const bp = FX.blueprint(k, { t0: 0, title: 'STEEL · QUENCH', sub: 'SECTION A-A' });
  const cx = 640, cy = 560, R = 290, u = k / 3.4;
  bp.label('BAR, SECTION A-A', cx, 150, ss(u * 6), { size: 40 });
  bp.circle(cx, cy, R, ss(u * 4), { w: 6 }); bp.circle(cx, cy, R * 0.62, ss(u * 4 - 0.4), { dash: [16, 12], w: 3 });
  const cool = ss((u - 0.25) * 4);
  // shell: dark, thick, squeezing arrows inward
  bp.circle(cx, cy, R - 18, cool, { w: 30, color: 'rgba(10,25,70,0.85)' });
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + 0.2, x0 = cx + Math.cos(a) * (R + 90), y0 = cy + Math.sin(a) * (R + 90), x1 = cx + Math.cos(a) * (R + 20), y1 = cy + Math.sin(a) * (R + 20); bp.arrow(x0, y0, x1, y1, ss((u - 0.3) * 5 - i * 0.05), { w: 4 }); }
  // core: still hot (warm glow line)
  const hot = '#ffb060'; bp.circle(cx, cy, R * 0.55, ss((u - 0.2) * 4), { color: hot, glow: '#ff7a20', w: 7 });
  bp.label('CORE: STILL HOT', cx, cy, ss((u - 0.35) * 5), { color: hot, glow: '#ff7a20', size: 32 });
  bp.label('SHELL: COLD, SHRINKS', cx, cy + R + 130, ss((u - 0.4) * 5), { size: 32 });
  // cracks from the inside out
  const cr = ss((u - 0.6) * 3.5); const r = rng(77);
  for (let j = 0; j < 4; j++) { const a0 = j * 1.6 + 0.5; const pts = [[cx + Math.cos(a0) * R * 0.5, cy + Math.sin(a0) * R * 0.5]]; let a = a0; for (let s = 1; s <= 7; s++) { a += (r() - 0.5) * 0.4; const rr = R * (0.5 + s * 0.075); pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } bp.line(pts, cr, { w: 5, color: '#ffffff' }); }
  // side view: bar dunked in the barrel
  const bx = 1420, by = 430; bp.rect(bx - 170, by + 60, 340, 320, ss(u * 4)); bp.line([[bx - 170, by + 150], [bx + 170, by + 150]], ss(u * 4 - 0.5), { dash: [10, 10], w: 3 });
  bp.rect(bx - 22, by - 120 + 140 * ss((u - 0.15) * 4), 44, 300, ss(u * 4 - 0.3), { w: 5 });
  for (let i = 0; i < 9; i++) { const yy = by + 160 + ((k * 120 + i * 40) % 200); bp.circle(bx + Math.sin(i * 2.1) * 60, yy, 6 + (i % 3) * 3, ss((u - 0.3) * 5), { w: 2 }); }
  bp.dim(bx - 170, by + 420, bx + 170, by + 420, 'WATER 20 °C', ss((u - 0.2) * 4));
  FX.sticker(k, { t0: 2.2, t1: 4.0, big: 'TOO FAST = CRACK', cap: 'surface hardens before the core', at: [1420, 190], ang: 0.07, w: 700 });
}
function shotJ(k) { // thermal: the arm heats up; odometer rolls to 600 °C beside it
  kiritoFrame(0.5, [[0, STAND], [9, STAND]], V3(1.8, -3.6, 1.3), V3(0.5, 0, 1.0), 30);
  const heat = m => { const u = ss(k / 1.2); if (m === CH[0].o.glL || m === CH[0].o.thL) return 0.2 + 0.3 * u; if (m === CH[0].o.faL || m === CH[0].o.cuffL) return 0.2 + 0.28 * u; if (m === CH[0].o.uaL) return 0.2 + 0.16 * u;
    if (m.name === 'hotbar') return 0.95; for (const n in CH[0].o) if (CH[0].o[n] === m) return 0.22; return 0.1; };
  FX.thermal(heat, { spot: V3(0.15, 0.25, 0.9), max: 1200, seed: Math.floor(k * 30) });
  FX.odometer(k, { t0: 0.1, value: 600, suffix: '°C', at: V3(-0.3, 0.7, 1.2), anchor: V3(0.1, 0.25, 0.95), size: 90, dur: 1.2, hold: 3 });
  FX.sticker(k, { t0: 1.5, t1: 3.3, big: '≈50 %', cap: 'steel strength at 600 °C', src: 'Eurocode 3, fire design', srcAt: [120, H - 100], at: [W * 0.6, H * 0.76], ang: 0.08, w: 640 });
}
const FWD = V3(Math.cos(HOME.K[1]), Math.sin(HOME.K[1]), 0), SIDE = V3(-FWD.y, FWD.x, 0);
function shotK(k) { // 2-frame strike + swoosh into the heavy bag, impact frame on the fist, hold after impact (bag swings on)
  const tHit = 0.5, st = FX.holdWarp(k, tHit, { hold: 1.0, slow: 0.02 });
  const keys = [[0, GUARD], [0.42, GUARD], [0.5, PUNCH, 'snap'], [2.0, PUNCH], [2.6, GUARD]];
  const mid = V3(0, 0, 1.3).addScaledVector(FWD, 0.45);
  kiritoFrame(st, keys, mid.clone().addScaledVector(SIDE, -2.7).add(V3(0, 0, 0.1)), mid, 28);
  cache.clear(); const fist = rig('K', 0.5).wrR.clone().addScaledVector(FWD, 0.07); cache.clear(); poseChar(CH[0], st); for (const n of ['band', 'tail1', 'tail2']) CH[0].o[n].visible = false;   // setGeo() in poseChar turns them back on
  for (const o of GROUPS.bag) o.visible = true; const sw = k > tHit ? 0.18 * Math.sin((k - tHit) * 4.2) * Math.exp(-(k - tHit) * 0.6) * (k < tHit + 1 ? 0.15 : 1) : 0;
  BAG.rotation.set(0, 0, 0); BAG.position.copy(BAGP); BAG.rotateOnWorldAxis(SIDE, sw);
  const imp = FX.impactFrame(k, { t0: tHit, at: fist, sparkColor: '#ffe0a0' }); cam.position.addScaledVector(SIDE, imp.shake[0] * 0.002); cam.position.z += imp.shake[1] * 0.002; out3d();
  FX.swoosh(k, { t0: 0.42, t1: 0.5, path: s => { cache.clear(); return rig('K', lerp(0.42, 0.5, s)).wrR.clone(); }, w: 70 }); cache.clear();
  FX.impactFrame(k, { t0: tHit, at: fist, sparkColor: '#ffe0a0' }); grade(9);
}
function shotL(k) { // speed insert (0.5 s) then reaction insert over bokeh
  if (k < 0.6) { kiritoFrame(0.2 + k, [[0, GUARD], [9, GUARD]], V3(1.5, -1.7, 1.4), V3(0.1, 0, 1.2), 38); FX.split([...GROUPS.stage.filter(o => Object.values(CH[0].o).includes(o))], () => FX.speedBG(k, { dir: 0 }));
    FX.windLines(k, [W * 0.25, H * 0.2, W * 0.4, H * 0.6]); grade(10); }
  else { K_FACE = [[[0, 'shock']], [], []]; kiritoFrame(k, [[0, STAND], [9, STAND]], V3(1.0 - (k - 0.6) * 0.1, -1.3, 1.6), V3(0, 0, 1.5), 55); FX.split([...GROUPS.stage.filter(o => Object.values(CH[0].o).includes(o))], () => FX.bokehBG(k, { thr: 120 })); grade(11);
    K_FACE = [[[0, 'calm'], [0.2, 'grit', 0.06], [1.0, 'shock', 0.06]], [0.6, 2.2], []]; }
}
function shotM(k) { // plank flight: rigid body, nearly horizontal, camera follows, speed streaks behind
  const pl = FX.plank(k, { t0: 0, from: V3(0, 0, 0.3), vel: FWD.clone().multiplyScalar(-3.2).add(V3(0, 0, 2.2)), spin: 0.25 });
  kiritoFrame(0, [[0, PLANK], [9, PLANK]], V3(0, 0, 0), V3(0, 0, 0), 30);
  const objs = Object.values(CH[0].o).filter(o => o && o.isObject3D);
  const q = new THREE.Quaternion().setFromAxisAngle(V3(1, 0, 0).applyAxisAngle(V3(0, 0, 1), HOME.K[1]).normalize(), 0).multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0).applyAxisAngle(V3(0, 0, 1), HOME.K[1]), -1.45 - pl.spin));
  FX.rigid(objs, V3(0, 0, 0.9), pl.pos.clone().sub(V3(0, 0, 0)), q);
  const c = pl.pos.clone().add(V3(0, 0, 0.9)); look(c.clone().addScaledVector(SIDE, -3.6).add(V3(0, 0, 0.2)), c, 30);
  FX.split(objs, () => FX.speedBG(k, { dir: -0.5, blur: 10, dark: 0.6 }));
  { const gp = FX.project(V3(c.x, c.y, 0.01)), sc = 1 / (1 + c.z * 0.4); g.save(); g.fillStyle = `rgba(0,0,0,${0.45 * sc})`; g.filter = 'blur(10px)'; g.beginPath(); g.ellipse(gp[0], gp[1], 230 * sc, 26 * sc, 0, 0, 7); g.fill(); g.restore(); }   // ground shadow under the flying body
  grade(12);
}
function shotO(k) { // crowd payoff: on the finishing blow the crowd on the bridge throws its arms up, phones flash, caps fly, slow push
  show('crowd'); for (const n of ['stage']) for (const o of GROUPS[n]) o.visible = GROUPS.stage.indexOf(o) < 4;   // keep the stage floor + backdrop, no Kirito
  const cp = FX.crowdPayoff(k, { t0: 0.3, heads: CROWD.map(c => c.head), thrown: 7, seed: 3 });
  for (const c of CROWD) { const up = clamp(cp.arms * (0.7 + 0.3 * Math.sin(k * 7 + c.ph)), 0, 1); for (const [a, sd] of c.arms) a.quaternion.setFromUnitVectors(V3(0, 0, 1), V3(0, sd * (0.35 - 0.2 * up), -1 + 2.0 * up).normalize()); }
  look(V3(0.5, -9.5 + cp.push * 1.2, 2.6), V3(0, 2, 2.3), 30 + cp.push * 6); out3d();
  FX.crowdPayoff(k, { t0: 0.3, heads: CROWD.map(c => c.head), thrown: 7, seed: 3 }); grade(13);
}
function shotN(k) { // end card
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  FX.endCard(k, { t0: 0, next: 'What If You Were the Strongest but Pretended to Be the Weakest?', other: 'What If You Boxed Blindfolded for 5 Years?' });
}
const SHOTS = [
  ['A touch slow (brass)', 3.0, shotA], ['B touch snap (steel)', 1.6, shotB], ['C touch stall (glove)', 2.0, shotC], ['D touch yellow (Lilia)', 3.0, shotD],
  ['E touch empty (Vey)', 2.2, k => shotE(k, false)], ['E2 touch spin (Vey)', 2.4, k => shotE(k, true)],
  ['F odometer + sticker', 3.8, shotF], ['G title stamp', 2.4, shotG], ['H rewind + time card', 3.0, shotH], ['I blueprint', 4.2, shotI], ['J thermal', 3.8, shotJ],
  ['K strike + impact + hold', 2.8, shotK], ['L speed + reaction insert', 1.6, shotL], ['M plank flight', 1.0, shotM], ['O crowd payoff', 2.6, shotO], ['N end card', 2.4, shotN],
];
let T0 = 0; const STARTS = SHOTS.map(s => { const a = T0; T0 += s[1]; return a; }); window.SHOT_STARTS = SHOTS.map((s, i) => [s[0], +STARTS[i].toFixed(2)]);
function renderFrame(t) {
  cache.clear(); let i = SHOTS.length - 1; while (i > 0 && t < STARTS[i]) i--;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.filter = 'none'; g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.restore();
  SHOTS[i][2](t - STARTS[i]);
}
renderFrame(0);
window.renderFrame = renderFrame; window.DUR = T0; window.READY = true;
console.log('shots', JSON.stringify(window.SHOT_STARTS));
