// sets/early_solar_system.js: set `early_solar_system` (film absorb_touch, c04_s025; helper bx-sets). A cel space cutaway, 4 billion years ago:
// a young white sun, a glowing dust disc, two small planets collide; the crust of one peels away and its shining iron core breaks into chunks
// that tumble at the lens; the hero chunk's broken face shows the silvery crosshatch of Bram's hammer.
// Include:  //#include sets/early_solar_system.js   then once:  solarBuild();
// Every frame:  solarLive(t, hit)  after look() (hit = 0..1: 0 = before contact, 0.1 = contact, 1 = the pieces far apart; drive it in slow motion);
//   render;  solarGrade(seed). Flash on contact: the chunk's FX flash device, or SOLAR_LIVE.flash (a sprite, opacity set from hit here).
// Plan (scene units ~ km x 100, Z up): planet A (the one that breaks) at SOLAR_A (0, 0, 0), radius 1; planet B comes from (-6, 3, 0.5) and hits A
//   on its -x side; the core chunks fly toward +y (the camera side). Wide camera: from (2, 9, 1.5) looking at (0, 0, 0), lens 24, pull out to (3, 16, 2.5).
//   Close track on the hero chunk: SOLAR_LIVE.hero (a group); its position for any hit: solarHeroPos(hit); camera 0.6 units off it.
const SOLAR_ROOT = new THREE.Group();   // added to the scene on the first build (so chunk-side grabs of "what the build added" catch the root)   // everything the set builds (lights included); solarShow(bool) toggles it
let SOLAR_BG = hex('#04030a'); const SOLAR_FOG = null;   // this set's own background and fog; solarShow(true) puts them on the scene
function solarAdopt(n0) { for (const o of scene.children.slice(n0)) if (o !== SOLAR_ROOT) SOLAR_ROOT.add(o); if (!SOLAR_ROOT.parent) scene.add(SOLAR_ROOT); }
// solarShow(v): show or hide the whole set (meshes, lights, live parts) together; showing also sets scene.background/fog and cam.far to this set's.
//   Use it when a chunk includes several sets (they are built in the same space): hide the others per shot. Without any solarShow call the set behaves as before.
function solarShow(v) { SOLAR_ROOT.visible = v; if (v) { scene.background = SOLAR_BG; scene.fog = SOLAR_FOG; cam.far = 3000; cam.updateProjectionMatrix(); } }
const SOLAR_A = V3(0, 0, 0);
const SOLAR_LIVE = { crust: [], chunks: [], mantle: [] };
function solarHeroPos(hit) { const u = clamp((hit - 0.1) / 0.9, 0, 1); return V3(0.3 + u * 1.2, 0.4 + u * 5.5, 0.2 + u * 0.6); }
function solarBuild() { const n0__ = scene.children.length; try {
  const r = rng(404);
  scene.background = SOLAR_BG; scene.fog = SOLAR_FOG; cam.far = 3000;
  // sky: stars + the protoplanetary disc band (dust lit by the young sun), painted on a big sphere
  { const skyT = texCanvas(2048, 1024, (c, w, h) => { const rr = rng(7); c.fillStyle = '#05040c'; c.fillRect(0, 0, w, h);
      const band = c.createLinearGradient(0, h * 0.36, 0, h * 0.64); band.addColorStop(0, 'rgba(60,40,90,0)'); band.addColorStop(0.45, 'rgba(160,110,90,.45)'); band.addColorStop(0.5, 'rgba(230,190,140,.6)'); band.addColorStop(0.55, 'rgba(160,110,90,.45)'); band.addColorStop(1, 'rgba(60,40,90,0)'); c.fillStyle = band; c.fillRect(0, h * 0.36, w, h * 0.28);
      for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(${rr() < 0.5 ? '255,200,150' : '120,90,160'},${rr() * 0.07})`; c.beginPath(); c.ellipse(rr() * w, h * 0.5 + (rr() - 0.5) * h * 0.18, 4 + rr() * 30, 1 + rr() * 5, 0, 0, 7); c.fill(); }
      for (let i = 0; i < 4000; i++) { const b = rr(); c.fillStyle = `rgba(255,255,255,${0.2 + b * 0.8})`; c.fillRect(rr() * w, rr() * h, b > 0.97 ? 3 : 1.5, b > 0.97 ? 3 : 1.5); } });
    const sk = new THREE.Mesh(new THREE.SphereGeometry(1500, 48, 24), new THREE.MeshBasicMaterial({ map: skyT, side: THREE.BackSide, fog: false })); sk.rotation.x = Math.PI / 2 + 0.12; scene.add(sk); }
  // the young sun: a hard white disc with a corona glow, far to -x; it is the key light
  const sunP = V3(-45, -40, 7);   // ahead-left of the wide camera: in frame, the planets lit as crescents
  { const glT = texCanvas(128, 128, (c) => { const g2 = c.createRadialGradient(64, 64, 0, 64, 64, 64); g2.addColorStop(0, 'rgba(255,255,255,1)'); g2.addColorStop(0.18, 'rgba(255,250,230,1)'); g2.addColorStop(0.35, 'rgba(255,220,160,.4)'); g2.addColorStop(1, 'rgba(255,170,90,0)'); c.fillStyle = g2; c.fillRect(0, 0, 128, 128); });
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glT, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); sp.position.copy(sunP); sp.scale.set(40, 40, 1); scene.add(sp); SOLAR_LIVE.sun = sp;
    const key = new THREE.DirectionalLight(hex('#fff6e8'), 3.2); key.position.copy(sunP); key.target.position.copy(SOLAR_A); scene.add(key); scene.add(key.target); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 20, far: 120 }); key.shadow.bias = -0.0005;
    const bounce = new THREE.DirectionalLight(hex('#6a4a9a'), 0.35); bounce.position.set(30, -20, -10); scene.add(bounce); }
  // textures: rocky crust (cratered), hot mantle, the iron core's crosshatch
  const crT = texCanvas(512, 256, (c, w, h) => { const rr = rng(2); c.fillStyle = '#8a7462'; c.fillRect(0, 0, w, h); for (let i = 0; i < 4000; i++) { c.fillStyle = `rgba(${rr() < 0.5 ? '40,30,24' : '200,180,150'},${rr() * 0.2})`; c.fillRect(rr() * w, rr() * h, 2 + rr() * 5, 2 + rr() * 4); }
    for (let i = 0; i < 70; i++) { const x = rr() * w, y = rr() * h, rd = 3 + rr() * 18; c.strokeStyle = 'rgba(40,30,24,.5)'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, rd, 0, 7); c.stroke(); c.fillStyle = 'rgba(30,22,18,.3)'; c.beginPath(); c.arc(x + rd * 0.15, y + rd * 0.15, rd * 0.85, 0, 7); c.fill(); } });
  const crust = toon('#ffffff', '#20140e', { map: crT, rim: '#ffe8c8', rimAmt: 0.8, mid: '#5a4434', step: 0.32 }); crust.side = THREE.DoubleSide;
  const coreT = texCanvas(256, 256, (c, w, h) => { const rr = rng(66); c.fillStyle = '#9a9ca6'; c.fillRect(0, 0, w, h); for (const a of [0.52, -0.52, 1.57]) for (let i = 0; i < 260; i++) { c.save(); c.translate(rr() * w, rr() * h); c.rotate(a + (rr() - 0.5) * 0.04); c.fillStyle = rr() < 0.55 ? 'rgba(240,242,250,.55)' : 'rgba(30,32,40,.45)'; c.fillRect(-20, -0.6, 10 + rr() * 34, 1 + rr() * 1.4); c.restore(); } });
  coreT.wrapS = coreT.wrapT = THREE.RepeatWrapping;
  const core = toon('#ffffff', '#30323c', { map: coreT, rim: '#ffffff', rimAmt: 1, mid: '#7a7c88', step: 0.32 });
  const hot = new THREE.MeshBasicMaterial({ color: hex('#ff8a2a') }); hot.color.multiplyScalar(1.3);
  // planet A: the core (whole until the hit, then chunks), a glowing mantle shell (thin), the crust as plates that peel off
  { const ico = new THREE.IcosahedronGeometry(1, 2).toNonIndexed(), p = ico.attributes.position;
    for (let f = 0; f < p.count; f += 3) { const a = V3(p.getX(f), p.getY(f), p.getZ(f)), b = V3(p.getX(f + 1), p.getY(f + 1), p.getZ(f + 1)), c2 = V3(p.getX(f + 2), p.getY(f + 2), p.getZ(f + 2)), cen = a.clone().add(b).add(c2).multiplyScalar(1 / 3);
      const th = 0.12 + r() * 0.05, out = cen.clone().normalize(); const vs = [a, b, c2].map(v => v.clone().sub(cen)), inner = vs.map(v => v.clone().multiplyScalar(0.92).addScaledVector(out, -th));
      const g2 = geo([...vs, ...inner], [[0, 1, 2], [5, 4, 3], [0, 3, 4, 1], [1, 4, 5, 2], [2, 5, 3, 0]]);
      const uvs = new Float32Array(6 * 2); [a, b, c2, a, b, c2].forEach((v, i) => { uvs[i * 2] = 0.5 + Math.atan2(v.y, v.x) / 6.283; uvs[i * 2 + 1] = 0.5 + v.z * 0.5; }); g2.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
      const m = M(g2, crust, 0.006); m.position.copy(cen); SOLAR_LIVE.crust.push([m, cen.clone(), out, r(), r(), r()]); }
    const mant = new THREE.Mesh(new THREE.SphereGeometry(0.86, 32, 16), hot); scene.add(mant); SOLAR_LIVE.mantleMesh = mant;
    // core chunks: a sphere broken into 14 lumps (dodecahedra squashed), each with its outward direction; one is the hero
    for (let k = 0; k < 14; k++) { const dir = V3(r() - 0.5, r() - 0.5 + 0.35, r() - 0.5).normalize(), s = 0.22 + r() * 0.12, g3 = new THREE.DodecahedronGeometry(s, 0);
      const cuv = new Float32Array(g3.attributes.position.count * 2); for (let i = 0; i < g3.attributes.position.count; i++) { cuv[i * 2] = g3.attributes.position.getX(i) * 2 + 0.5; cuv[i * 2 + 1] = g3.attributes.position.getY(i) * 2 + g3.attributes.position.getZ(i); } g3.setAttribute('uv', new THREE.BufferAttribute(cuv, 2));
      const m = M(g3, core, 0.006); m.scale.set(1, 0.8 + r() * 0.4, 0.7 + r() * 0.5); SOLAR_LIVE.chunks.push([m, dir.multiplyScalar(0.35), r(), r(), V3(r() - 0.5, r() - 0.5, r() - 0.5).normalize()]); }
    // the hero chunk: bigger, a flat broken face showing the crosshatch clearly (a textured cap)
    { const hg = new THREE.Group(); scene.add(hg); SOLAR_LIVE.hero = hg; const body = M(new THREE.DodecahedronGeometry(0.42, 1), core, 0.008); scene.remove(body); body.scale.set(1, 0.85, 0.75); hg.add(body);
      const face = new THREE.Mesh(new THREE.CircleGeometry(0.34, 7), toon('#ffffff', '#30323c', { map: coreT, rim: '#ffffff', rimAmt: 0.6, mid: '#8a8c98' })); face.position.set(0, -0.3, 0); face.rotation.x = Math.PI / 2; hg.add(face); face.add(new THREE.Mesh(face.geometry, inkMat(0.004))); }
    // planet B: a smaller rocky body with a red-hot leading edge
    { const bg = new THREE.Group(); scene.add(bg); SOLAR_LIVE.B = bg; const b = M(new THREE.IcosahedronGeometry(0.75, 3), crust, 0.008); scene.remove(b); bg.add(b);
      const glow = new THREE.Mesh(new THREE.SphereGeometry(0.78, 24, 12, 0, Math.PI), new THREE.MeshBasicMaterial({ color: hex('#ff6a1a'), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); glow.rotation.z = -Math.PI / 2; bg.add(glow); SOLAR_LIVE.Bglow = glow; } }
  // dust and small rocks drifting in the disc plane; the impact flash; molten spray drops
  { const spr = texCanvas(32, 32, (c) => { const g2 = c.createRadialGradient(16, 16, 0, 16, 16, 16); g2.addColorStop(0, 'rgba(255,255,255,1)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g2; c.fillRect(0, 0, 32, 32); });
    const n = 2500, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = r() * 6.28, d = 3 + Math.pow(r(), 0.7) * 40; p.set([Math.cos(a) * d, Math.sin(a) * d, (r() - 0.5) * (0.6 + d * 0.06)], i * 3); }
    const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(p, 3)); SOLAR_LIVE.dust = new THREE.Points(dg, new THREE.PointsMaterial({ map: spr, size: 0.12, color: hex('#ffd8b0'), transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false })); scene.add(SOLAR_LIVE.dust);
    const rockM = toon('#6a5a4c', '#120c0a', { rim: '#ffe8c8', rimAmt: 0.8 }); SOLAR_LIVE.rocks = []; for (let k = 0; k < 60; k++) { const a = r() * 6.28, d = 4 + r() * 18, m = M(new THREE.DodecahedronGeometry(0.03 + r() * r() * 0.25, 0), rockM, 0.003); m.position.set(Math.cos(a) * d, Math.sin(a) * d, (r() - 0.5) * 1.5); SOLAR_LIVE.rocks.push([m, a, d, r()]); }
    const flT = texCanvas(64, 64, (c) => { const g2 = c.createRadialGradient(32, 32, 0, 32, 32, 32); g2.addColorStop(0, 'rgba(255,255,255,1)'); g2.addColorStop(0.3, 'rgba(255,220,150,.8)'); g2.addColorStop(1, 'rgba(255,120,40,0)'); c.fillStyle = g2; c.fillRect(0, 0, 64, 64); });
    SOLAR_LIVE.flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: flT, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 })); SOLAR_LIVE.flash.position.set(-1, 0.1, 0); scene.add(SOLAR_LIVE.flash);
    const m2 = 300, q = new Float32Array(m2 * 6), sgm = new THREE.BufferGeometry(); sgm.setAttribute('position', new THREE.BufferAttribute(q, 3)); SOLAR_LIVE.spray = new THREE.LineSegments(sgm, new THREE.LineBasicMaterial({ color: hex('#ffa040'), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); SOLAR_LIVE.spray.frustumCulled = false; scene.add(SOLAR_LIVE.spray); SOLAR_LIVE.spraySeeds = Array.from({ length: m2 }, () => [r(), r(), r()]); }

} finally { solarAdopt(n0__); }
}
function solarLive(t, hit) {
  const h = clamp(hit, 0, 1), u = clamp((h - 0.1) / 0.9, 0, 1), e = 1 - (1 - u) ** 2;
  // planet B approaches until contact (h = 0.1), then keeps going, deformed, through the debris
  const bStart = V3(-6, 3, 0.5), bHit = V3(-1.55, 0.25, 0.05); SOLAR_LIVE.B.position.copy(h < 0.1 ? bStart.clone().lerp(bHit, h / 0.1) : bHit.clone().add(V3(0.8 * e, -0.6 * e, 0)));
  SOLAR_LIVE.B.scale.set(1 - 0.25 * e, 1 + 0.12 * e, 1 + 0.12 * e); SOLAR_LIVE.B.rotation.z = t * 0.2; SOLAR_LIVE.Bglow.material.opacity = h < 0.085 ? 0 : 0.4 * (1 - u * 0.7);   // only the leading edge, hot at the moment of contact
  // crust plates peel away from the impact side first, tumbling
  for (const [m, cen, out, a, b, c2] of SOLAR_LIVE.crust) { const near = clamp(1 - (cen.x + 1) / 2, 0, 1), start = (1 - near) * 0.5, k = clamp((u - start) / 0.5, 0, 1), d = k * k * (1.5 + a * 2.5);
    m.position.copy(cen).addScaledVector(out, d).add(V3(0, d * 0.6 * b, 0)); m.rotation.set(k * (a - 0.5) * 6, k * (b - 0.5) * 6, k * (c2 - 0.5) * 6); m.visible = true; }
  // the mantle shows hot once the crust lifts, then bursts; the core breaks into chunks that tumble outward (toward the camera, +y)
  SOLAR_LIVE.mantleMesh.visible = u < 0.55; SOLAR_LIVE.mantleMesh.scale.setScalar(1 + u * 0.3);
  SOLAR_LIVE.chunks.forEach(([m, dir, a, b, ax], i) => { const k = clamp((u - 0.25) / 0.75, 0, 1); m.position.copy(SOLAR_A).add(dir.clone().multiplyScalar(1 + k * (5 + a * 6))); m.position.y += k * k * 3; m.setRotationFromAxisAngle(ax, k * (2 + b * 4) + a * 6); m.visible = u > 0.2 || i < 6; });
  SOLAR_LIVE.hero.position.copy(solarHeroPos(h)); SOLAR_LIVE.hero.rotation.set(0.4 + u * 1.6, 0.2 + u * 0.9, u * 0.7);
  SOLAR_LIVE.flash.material.opacity = h < 0.1 ? 0 : Math.max(0, 1 - (h - 0.1) / 0.08); SOLAR_LIVE.flash.scale.setScalar(2 + (h - 0.1) * 30);
  { const P2 = SOLAR_LIVE.spray.geometry.attributes.position; SOLAR_LIVE.spraySeeds.forEach(([a, b, c2], i) => { if (h < 0.1) { P2.setXYZ(2 * i, 0, 0, -999); P2.setXYZ(2 * i + 1, 0, 0, -999); return; } const dir = V3(-0.6 + (a - 0.5) * 1.6, (b - 0.3) * 2, (c2 - 0.5) * 1.4).normalize(), d = 1 + u * (2 + a * 5), L = 0.2 + u * 0.4;
    const p0 = V3(-1, 0.1, 0).addScaledVector(dir, d), p1 = p0.clone().addScaledVector(dir, -L); P2.setXYZ(2 * i, p0.x, p0.y, p0.z); P2.setXYZ(2 * i + 1, p1.x, p1.y, p1.z); }); P2.needsUpdate = true; SOLAR_LIVE.spray.material.opacity = Math.max(0, 1 - u * 0.8); }
  for (const [m, a0, d, s] of SOLAR_LIVE.rocks) { const a = a0 + t * 0.01 / Math.sqrt(d); m.position.x = Math.cos(a) * d; m.position.y = Math.sin(a) * d; m.rotation.set(t * s, t * s * 0.7, 0); }
  SOLAR_LIVE.dust.rotation.z = t * 0.004;
}
function solarGrade(seed) {
  bg2.filter = 'brightness(0.7) contrast(2.4) blur(8px)'; bg2.clearRect(0, 0, W / 4, H / 4); bg2.drawImage(cv, 0, 0, W / 4, H / 4); bg2.filter = 'none';
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.9; g.drawImage(bloomC, 0, 0, W, H); g.restore();
  g.save(); g.globalCompositeOperation = 'soft-light'; let gr = g.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, 'rgba(255,230,190,.25)'); gr.addColorStop(1, 'rgba(90,70,170,.25)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  g.save(); gr = g.createRadialGradient(W / 2, H / 2, H * 0.5, W / 2, H / 2, H * 1.1); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(2,2,10,.55)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  const r = rng(seed); g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.07; g.drawImage(grainC, -r() * 300, -r() * 300, W + 600, W + 600); g.restore();
}
