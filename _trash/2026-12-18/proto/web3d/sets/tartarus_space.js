// space_tartarus (tartarus, BIBLE §4): the prison station hanging in front of a dying red star, wrapped around a black singularity.
// Clutter list: starfield (2 depths), the swollen red star with corona and flicker, the pure black sphere with a bright lensing rim and slow light rings,
// the cage: 12 meridian ribs + 3 latitude hoops + the inhabited equatorial band (hull plates, 14,000 tiny lit cell windows in rows, red blinkers),
// the "TARTARUS · LEVEL 9" stencil on the nearest rib, the hangar mouth with its door, a hull turret, antenna masts, an escape pod, pod debris
// (burning chunks, sparks), a broken hull panel and one big round lit cell window for the whip-pan match.
// Plan (metres, Z up): station at the origin, sphere R 10, cage R 12.6, band R 12.4 (z -2..2); star centre (95, 260, 20) R 85, behind-right of a camera
// on the -Y side; hangar mouth on the band at azimuth -12 deg (the right limb seen from -Y); round window 4 m to the left of the hangar.
// API: const TS = tartarusSpace(); TS.update(t, o) with o = { ghost: 0..1, door: 0..1, fire: [{p, k}] } and the objects below for shot code.

function tartarusSpace() {
  const R = rng(9417), root = new THREE.Group(); scene.add(root); const S = { root };
  const mk = (g, m, ol = .05) => { const o = M(g, m, ol); root.add(o); return o; };
  // ---------------------------------------------------------------- sky: stars in two depths, the red star, corona
  const starPts = (n, r, size, seed) => { const r2 = rng(seed), P = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const u = r2() * 2 - 1, a = r2() * 7, s = Math.sqrt(1 - u * u); P.set([Math.cos(a) * s * r, Math.sin(a) * s * r, u * r], i * 3); }
    const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.BufferAttribute(P, 3));
    const p = new THREE.Points(g2, new THREE.PointsMaterial({ color: 0xdfe6ff, size, sizeAttenuation: false, transparent: true, opacity: .9, depthWrite: false })); p.layers.enable(2); root.add(p); return p; };
  S.stars = [starPts(2600, 600, 1.2, 1), starPts(400, 590, 2.2, 2)];
  S.starC = V3(150, 330, 10);
  S.star = new THREE.Mesh(new THREE.SphereGeometry(140, 64, 32), new THREE.ShaderMaterial({ uniforms: { t: { value: 0 } }, toneMapped: false,
    vertexShader: 'varying vec3 vN; varying vec3 vP; void main(){ vN = normalize(normalMatrix * normal); vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: `uniform float t; varying vec3 vN; varying vec3 vP;
      float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,45.164))) * 43758.5453); }
      float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); float a = mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); return a; }
      void main(){ float mu = abs(vN.z); vec3 q = vP * .045 + vec3(t * .15, 0., t * .07);
        float g = n3(q) * .55 + n3(q * 2.3) * .3 + n3(q * 5.1) * .15;
        float limb = pow(mu, .45);
        vec3 c = mix(vec3(.38,.03,.02), vec3(.95,.24,.08), limb) * (.7 + .55 * g);
        c += vec3(1.,.5,.2) * smoothstep(.62,.9,g) * limb * .45;
        gl_FragColor = vec4(c * (.8 + .1 * sin(t * 9.) + .07 * sin(t * 23.)), 1.); }` }));
  S.star.position.copy(S.starC); S.star.layers.enable(2); root.add(S.star);
  const glowTex = (inner, outer, a0 = 1) => texCanvas(256, 256, (c, w) => { const g2 = c.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g2.addColorStop(0, inner); g2.addColorStop(.5, outer); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, w); });
  S.glowTex = glowTex;
  const corona = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(220,60,30,.75)', 'rgba(120,10,5,.3)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); corona.scale.set(520, 520, 1); corona.position.copy(S.starC).add(V3(0, 30, 0)); corona.layers.enable(2); root.add(corona); S.corona = corona;
  // ---------------------------------------------------------------- the singularity: pure black sphere, lensing rim, slow light rings
  S.sphere = new THREE.Mesh(new THREE.SphereGeometry(10, 64, 32), new THREE.MeshBasicMaterial({ color: 0x000000 })); root.add(S.sphere);
  const ringTex = texCanvas(1024, 1024, (c, w) => { c.translate(w / 2, w / 2); for (const [r, a, lw] of [[.5, .95, 9], [.53, .5, 4], [.58, .28, 3], [.66, .16, 2.5], [.78, .09, 2]]) { c.strokeStyle = `rgba(255,170,120,${a})`; c.lineWidth = lw; c.beginPath(); c.arc(0, 0, r * w / 2 / .82 * .82, 0, 7); c.stroke(); }
    const g2 = c.createRadialGradient(0, 0, w * .25, 0, 0, w * .5); g2.addColorStop(0, 'rgba(255,140,90,0)'); g2.addColorStop(.02, 'rgba(255,180,130,.55)'); g2.addColorStop(.2, 'rgba(255,90,50,.12)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(-w / 2, -w / 2, w, w); });
  S.lens = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshBasicMaterial({ map: ringTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); S.lens.layers.enable(2); root.add(S.lens);
  S.rings = [0, 1, 2].map(i => { const m = new THREE.Mesh(new THREE.RingGeometry(1, 1.02, 128), new THREE.MeshBasicMaterial({ color: 0xff9a70, transparent: true, opacity: .3, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); m.layers.enable(2); root.add(m); return m; });
  // ghost blueprint: thin white outline rings with tick marks (fx ghost_outline:rings)
  const ghostTex = texCanvas(1024, 1024, (c, w) => { c.translate(w / 2, w / 2); c.strokeStyle = '#ffffff'; c.lineWidth = 3; for (const r of [.5, .6, .72, .86]) { c.setLineDash(r > .55 ? [18, 10] : []); c.beginPath(); c.arc(0, 0, r * w / 2, 0, 7); c.stroke(); }
    c.setLineDash([]); for (let k = 0; k < 24; k++) { const a = k / 24 * Math.PI * 2; c.beginPath(); c.moveTo(Math.cos(a) * w * .43, Math.sin(a) * w * .43); c.lineTo(Math.cos(a) * w * .47, Math.sin(a) * w * .47); c.stroke(); }
    c.beginPath(); c.moveTo(-w * .48, 0); c.lineTo(w * .48, 0); c.moveTo(0, -w * .48); c.lineTo(0, w * .48); c.setLineDash([6, 8]); c.stroke(); });
  S.ghost = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshBasicMaterial({ map: ghostTex, transparent: true, opacity: 0, depthWrite: false, depthTest: false, toneMapped: false })); S.ghost.renderOrder = 5; root.add(S.ghost);
  // ---------------------------------------------------------------- the cage
  const hullT = tkPlate('#3c4048', 91, { chips: 220, rivets: [[.05, .1], [.95, .1], [.05, .9], [.95, .9]] }); hullT.wrapS = hullT.wrapT = THREE.RepeatWrapping; hullT.repeat.set(24, 2);
  const hull = cel417('#6c7079', '#0b0c10', '#24272d', 1, hullT), ribM = cel417('#5e626b', '#08090c', '#1c1e23', 1);
  for (let i = 0; i < 12; i++) { const rib = mk(new THREE.TorusGeometry(12.6, .32, 8, 96, Math.PI * .86).rotateZ(-Math.PI * .43), ribM); rib.rotation.order = 'ZXY'; rib.rotation.set(Math.PI / 2, 0, i / 12 * Math.PI * 2); }   // meridians: arc in XY, stood up, turned to azimuth
  for (const z of [-8.5, 8.5]) { const r = Math.sqrt(12.6 * 12.6 - z * z); const hoop = mk(new THREE.TorusGeometry(r, .28, 8, 96), ribM); hoop.position.z = z; }
  S.band = mk(new THREE.CylinderGeometry(12.4, 12.4, 4, 128, 1, true).rotateX(Math.PI / 2), hull, .06);
  for (const z of [-2, 2]) { const lip = mk(new THREE.TorusGeometry(12.45, .18, 8, 128), ribM); lip.position.z = z; }
  // the 14,000 lit cell windows: a dot texture wrapped on a band just outside the hull (additive, bloom layer)
  const winT = texCanvas(4096, 256, (c, w, h) => { const r = rng(14000); c.fillStyle = '#000'; c.fillRect(0, 0, w, h); for (let row = 0; row < 14; row++) for (let col = 0; col < 1000; col++) { if (r() < .12) continue; const x = col * 4.096 + 1, y = 20 + row * 16;
      c.fillStyle = r() < .08 ? '#ff5a3a' : `rgba(255,${200 + r() * 40 | 0},${140 + r() * 60 | 0},${.55 + r() * .45})`; c.fillRect(x, y, 2.2, 5); } });
  S.windows = new THREE.Mesh(new THREE.CylinderGeometry(12.43, 12.43, 4, 128, 1, true).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ map: winT, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  S.windows.layers.enable(2); root.add(S.windows);
  // red blinkers on rib tops and the band
  S.blinkers = []; for (let i = 0; i < 40; i++) { const a = R() * Math.PI * 2, z = (R() * 2 - 1) * 11, r = Math.sqrt(Math.max(.1, 12.95 * 12.95 - z * z));
    const b = new THREE.Mesh(new THREE.SphereGeometry(.16, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff2010, toneMapped: false })); b.position.set(Math.cos(a) * r, Math.sin(a) * r, z); b.layers.enable(2); root.add(b); S.blinkers.push({ b, ph: R() }); }
  // the stencil on the nearest rib face (a curved strip facing -Y)
  const sten = texCanvas(2048, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.font = '900 170px "DejaVu Sans", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(245,246,248,.96)'; c.fillText('TARTARUS · LEVEL 9', w / 2, h / 2 + 8);
    const r = rng(3); c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(0,0,0,${r() * .7})`; c.fillRect(r() * w, r() * h, 2 + r() * 10, 1 + r() * 3); } for (let x = 0; x < w; x += 128) c.fillRect(x, 0, 6, h); });
  S.stencil = new THREE.Mesh(new THREE.CylinderGeometry(12.47, 12.47, 1.5, 96, 1, true, 0, 1).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ map: sten, transparent: true, depthWrite: false, toneMapped: false }));
  S.stencil.rotation.z = -.5; S.stencil.position.z = .95; root.add(S.stencil);   // centred on azimuth -90 deg (the face toward a camera on -Y)
  // antenna masts at the poles
  for (const sd of [-1, 1]) { const mast = mk(new THREE.CylinderGeometry(.12, .3, 7, 8).rotateX(Math.PI / 2), ribM); mast.position.z = sd * 15.5; const tip = new THREE.Mesh(new THREE.SphereGeometry(.25, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff2010, toneMapped: false })); tip.position.z = sd * 19.1; tip.layers.enable(2); root.add(tip); S.blinkers.push({ b: tip, ph: sd > 0 ? 0 : .5 }); }
  // ---------------------------------------------------------------- hangar mouth, door, turret, round window, broken panel (all on the band, local frame at azimuth aH)
  const onBand = (a, z, out = 0) => V3(Math.cos(a) * (12.4 + out), Math.sin(a) * (12.4 + out), z);
  const frameAt = (a) => { const n = V3(Math.cos(a), Math.sin(a), 0), tg = V3(-Math.sin(a), Math.cos(a), 0); return new THREE.Matrix4().makeBasis(tg, V3(0, 0, 1), n); };   // x tangent, y up, z out
  const plate = (a, z, w2, h2, d, m, out = 0) => { const o = mk(new THREE.BoxGeometry(w2, h2, d), m, .03); o.position.copy(onBand(a, z, out + d / 2)); o.quaternion.setFromRotationMatrix(frameAt(a)); return o; };
  S.aH = -.21; S.onBand = onBand; S.frameAt = frameAt;
  const glowM = (c, k = 1) => { const m = new THREE.MeshBasicMaterial({ color: hex(c).multiplyScalar(k), toneMapped: false }); return m; };
  const mouth = plate(S.aH, -.2, 3.2, 2.2, .05, glowM('#2a1410', 1));   // dark hangar interior with strip lights
  for (const dz of [-.7, 0, .7]) { const st = plate(S.aH, -.2 + dz, 2.6, .06, .07, glowM('#ffd2a0', 1.6)); st.layers.enable(2); }
  for (const [dx, dz, w2, h2] of [[0, 1.2, 3.8, .3], [0, -1.6, 3.8, .3], [-1.75, -.2, .3, 2.9], [1.75, -.2, .3, 2.9]]) { const f = plate(S.aH + dx / 12.4, -.2 + (dz - 0), w2, h2, .35, ribM); f.position.z = -.2 + dz; }
  const hazardT = texCanvas(512, 64, (c, w, h) => { c.fillStyle = '#d9a31c'; c.fillRect(0, 0, w, h); c.fillStyle = '#16171a'; for (let x = -h; x < w; x += 44) { c.beginPath(); c.moveTo(x, h); c.lineTo(x + 22, h); c.lineTo(x + 22 + h, 0); c.lineTo(x + h, 0); c.fill(); } });
  S.door = plate(S.aH, .6, 3.3, 2.2, .14, cel417('#8a8f98', '#16181c', '#3a3e45', 1, hazardT)); S.doorBase = S.door.position.clone();
  S.turret = new THREE.Group(); root.add(S.turret); S.turret.position.copy(onBand(S.aH + .2, 2.3, 0)); S.turret.quaternion.setFromRotationMatrix(frameAt(S.aH + .2));
  { const base = M(new THREE.CylinderGeometry(.6, .8, .6, 12), ribM, .03); base.rotation.x = Math.PI / 2; base.position.z = .3; S.turret.add(base);
    S.turretHead = new THREE.Group(); S.turretHead.position.z = .8; S.turret.add(S.turretHead);
    const hd = M(new THREE.SphereGeometry(.55, 14, 10), hull, .03); S.turretHead.add(hd);
    for (const sd of [-1, 1]) { const brl = M(new THREE.CylinderGeometry(.08, .1, 2.2, 8), ribM, .02); brl.position.set(sd * .2, 1.1, .05); S.turretHead.add(brl); }
    S.muzzle = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,240,200,1)', 'rgba(255,120,40,.6)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); S.muzzle.position.set(0, 2.3, .05); S.muzzle.scale.set(0, 0, 1); S.muzzle.layers.enable(2); S.turretHead.add(S.muzzle); }
  S.beam = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 1, 6), glowM('#ffe0b0', 2)); S.beam.layers.enable(2); S.beam.visible = false; root.add(S.beam);
  S.porthole = new THREE.Group(); root.add(S.porthole); S.porthole.position.copy(onBand(S.aH + .33, -.3, .02)); S.porthole.quaternion.setFromRotationMatrix(frameAt(S.aH + .33));
  { const ring = M(new THREE.TorusGeometry(.55, .1, 10, 40), ribM, .02); ring.position.z = .05; S.porthole.add(ring);
    const glass = new THREE.Mesh(new THREE.CircleGeometry(.52, 40), glowM('#ff4a2a', 1.4)); glass.layers.enable(2); S.porthole.add(glass);
    for (const dx of [-.25, 0, .25]) { const bar = M(new THREE.BoxGeometry(.04, 1.0, .03), ribM, .005); bar.position.set(dx, 0, .04); S.porthole.add(bar); } }
  S.panel = plate(S.aH - .1, -1.1, 1.4, 1, .12, hull); S.panel.rotateX(.35); S.panel.rotateY(-.2);
  // ---------------------------------------------------------------- the escape pod and its debris
  S.pod = new THREE.Group(); root.add(S.pod);
  { const body = M(new THREE.CapsuleGeometry(.35, .9, 6, 14), cel417('#e9ecef', '#4a4f58', '#9aa0aa', 1), .02); body.rotation.z = Math.PI / 2; S.pod.add(body);
    const eng = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(200,230,255,1)', 'rgba(80,140,255,.5)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); eng.position.set(-.9, 0, 0); eng.scale.set(1.6, 1.6, 1); eng.layers.enable(2); S.pod.add(eng); }
  S.pod.visible = false;
  S.flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,255,240,1)', 'rgba(255,150,60,.7)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); S.flash.layers.enable(2); S.flash.visible = false; root.add(S.flash);
  const chunkM = cel417('#5a4a44', '#0a0808', '#2a2220', 1);   // scorched pod hull
  S.debris = []; for (let i = 0; i < 16; i++) { const s = .12 + R() * .4 * (i === 0 ? 2.2 : 1); const c = mk(tkRockGeo(s * 1.3, s, s * .7, 50 + i, 1, .45), chunkM, .02); c.visible = false;
    const fire = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,230,160,1)', 'rgba(255,90,20,.6)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); fire.scale.set(s * 3, s * 3, 1); fire.layers.enable(2); c.add(fire);
    S.debris.push({ m: c, fire, s, v: V3(R() - .5, R() - .5, R() - .5).normalize(), spin: V3(R() * 6 - 3, R() * 6 - 3, R() * 6 - 3), ph: R() }); }
  // sparks: one points cloud reused for the pod blast and the panel fountain
  const NSP = 260; S.spGeo = new THREE.BufferGeometry(); S.spGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NSP * 3), 3));
  S.sparks = new THREE.Points(S.spGeo, new THREE.PointsMaterial({ color: 0xffd9a0, size: 3, sizeAttenuation: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); S.sparks.layers.enable(2); S.sparks.frustumCulled = false; root.add(S.sparks); S.NSP = NSP;
  S.sparkSeed = Array.from({ length: NSP }, () => [R(), R(), R(), R()]);
  // ---------------------------------------------------------------- light: the star is the key from behind-right; a faint cold fill so the near hull keeps form
  S.key = new THREE.DirectionalLight(0xffffff, 2.2); S.key.position.copy(S.starC).normalize().multiplyScalar(60); S.key.target.position.set(0, 0, 0); root.add(S.key, S.key.target);
  S.fill = new THREE.DirectionalLight(0xffffff, .35); S.fill.position.set(-40, -30, 20); root.add(S.fill);
  S.hemi = new THREE.HemisphereLight(0x223355, 0x0a0505, .25); root.add(S.hemi);
  S.fireL = new THREE.PointLight(hex('#ff8a40'), 0, 14, 1.6); root.add(S.fireL);
  root.traverse(m => { if (m.isMesh && !m.material.transparent && !(m.material.isMeshBasicMaterial)) m.layers.enable(1); });
  // ---------------------------------------------------------------- per frame
  S.update = (t, o = {}) => {
    scene.background = hex('#030206'); scene.fog = null; if (cam.far < 3000) { cam.far = 3000; cam.updateProjectionMatrix(); }
    S.star.material.uniforms.t.value = t;
    const fl = 1 + .06 * Math.sin(t * 7.3) + .04 * Math.sin(t * 17.1); S.corona.material.opacity = .85 * fl;
    // lens + rings billboard toward the camera, rings swell slowly outwards
    for (const m of [S.lens, S.ghost, ...S.rings]) m.quaternion.copy(cam.quaternion);
    S.rings.forEach((m, i) => { const u = ((t * .18 + i / 3) % 1); const r = 10.6 + u * 9; m.scale.set(r, r, 1); m.material.opacity = .32 * (1 - u) * Math.min(1, u * 6); });
    S.ghost.material.opacity = o.ghost || 0;
    for (const B of S.blinkers) { const on = ((t * 1.4 + B.ph) % 1) < .35; B.b.material.color.set(on ? '#ff2a14' : '#3a0805'); }
    S.door.position.copy(S.doorBase).addScaledVector(V3(0, 0, 1), (o.door || 0) * 1.2);
    tkLook('#ffb8a0', [.16, .08, .09], .15, '#ff8a5a');
  };
  return S;
}
