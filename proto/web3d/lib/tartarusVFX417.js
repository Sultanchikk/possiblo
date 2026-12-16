// Hand-drawn 2D anime VFX for the Tartarus chunks (user 2026-12-16: "replace geometric/UI overlays with hand-drawn 2D VFX").
// Plan (docs/MODULE_RULES.md):
//  a) vfxSlash: a thick tapered motion-trail ribbon (BufferGeometry, rebuilt per frame) that faces the camera: wide at the head,
//     a sharp point at the tail, flat white with a thin cool edge tone, alpha fading along the tail and out over its life.
//  b) vfxPuffs: a pool of toon smoke balls with ONE silhouette: two flat tones (cel417, no mid, no rim), no per-ball ink hulls, kept off
//     the Sobel normal layer so the composer only inks the outer silhouette of the union. burst(): balls roll out along the floor in a ring
//     (shockwave, dust) with ease-out travel, grow then shrink; pure functions of (t - t0), seekable.
//  c) vfxPaper: a fixed paper fibre texture multiplied over the frame plus a frame-locked film grain jitter (painted-background feel).
//  No linear interpolation on action beats: travel uses 1-(1-u)^3, size uses sin(pi u)^0.6.
function vfxSlash(maxPts = 48) {
  const G = new THREE.BufferGeometry(), P = new Float32Array(maxPts * 2 * 3), C = new Float32Array(maxPts * 2 * 4), I = [];
  for (let i = 0; i < maxPts - 1; i++) { const a = i * 2; I.push(a, a + 1, a + 3, a, a + 3, a + 2); }
  G.setIndex(I); G.setAttribute('position', new THREE.BufferAttribute(P, 3)); G.setAttribute('color', new THREE.BufferAttribute(C, 4));
  const m = new THREE.Mesh(G, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
  m.frustumCulled = false; m.renderOrder = 4; m.layers.enable(2); m.visible = false; scene.add(m);
  // pts: world points tail -> head; width (m) at the head; a: overall alpha; col: [r,g,b]
  m.draw = (pts, width, a = 1, col = [1, 1, 1]) => {
    const n = Math.min(pts.length, maxPts); if (n < 2 || a <= 0) { m.visible = false; return; }
    for (let i = 0; i < maxPts; i++) {
      const j = Math.min(i, n - 1), p = pts[j], q = pts[Math.min(j + 1, n - 1)], o = pts[Math.max(j - 1, 0)];
      const tan = q.clone().sub(o); if (tan.lengthSq() < 1e-10) tan.set(1, 0, 0); tan.normalize();
      const view = cam.position.clone().sub(p).normalize(), side = tan.clone().cross(view).normalize();
      const u = j / (n - 1), wd = width * Math.pow(u, .8) * (u > .88 ? Math.sqrt(Math.max(0, 1 - ((u - .88) / .12) ** 2)) * .7 + .3 : 1);   // sharp tail, full body, rounded head
      const A = p.clone().addScaledVector(side, wd * .5), B = p.clone().addScaledVector(side, -wd * .5);
      P.set([A.x, A.y, A.z, B.x, B.y, B.z], i * 6);
      const al = a * Math.pow(u, .7), edge = .82;
      C.set([col[0], col[1], col[2], al, col[0] * edge, col[1] * edge, col[2] * edge + .1, al * .9], i * 8);
    }
    G.attributes.position.needsUpdate = true; G.attributes.color.needsUpdate = true; G.computeBoundingSphere(); m.visible = true;
  };
  m.hide = () => { m.visible = false; };
  return m;
}
function vfxPuffs(n = 48, lit = '#f4f0ea', shade = '#8e89a3') {
  const mat = cel417(lit, shade, null, 0), geo = new THREE.IcosahedronGeometry(1, 2), balls = [];
  const hullM = inkMat(.075);   // inverted hull per ball: hulls hidden inside the neighbours, so only the union's outer contour is inked
  for (let i = 0; i < n; i++) { const b = new THREE.Mesh(geo, mat); b.add(new THREE.Mesh(geo, hullM)); b.visible = false; b.castShadow = false; b.receiveShadow = false; scene.add(b); balls.push(b); }
  let used = 0;
  const S = { balls, mat };
  S.begin = () => { used = 0; for (const b of balls) b.visible = false; };
  // ring burst along the floor around c (world), t-t0 = age; o: { count, r0, r1, size, life, up, seed, arc:[a0,a1] }
  S.burst = (age, c, o = {}) => {
    const life = o.life ?? .9; if (age < 0 || age > life) return;
    const u = age / life, R = rng(o.seed ?? 1), cnt = o.count ?? 14, a0 = o.arc ? o.arc[0] : 0, a1 = o.arc ? o.arc[1] : Math.PI * 2;
    for (let i = 0; i < cnt && used < n; i++) {
      const a = a0 + (a1 - a0) * (i + R() * .6) / cnt, jit = .75 + R() * .5, b = balls[used++];
      const trav = 1 - (1 - u) ** 3, r = (o.r0 ?? .1) + ((o.r1 ?? 1.5) - (o.r0 ?? .1)) * trav * jit;
      b.position.set(c.x + Math.cos(a) * r, c.y + Math.sin(a) * r * (o.flat ?? 1), c.z + (o.up ?? .15) * trav * (.6 + R() * .8) + (o.size ?? .22) * .4);
      b.scale.setScalar((o.size ?? .22) * jit * Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.15)), .6) * (1 + .5 * trav)); b.visible = b.scale.x > .002;
    }
  };
  // one clump (fist impact, body slam): balls around c growing and drifting upward
  S.clump = (age, c, o = {}) => {
    const life = o.life ?? .7; if (age < 0 || age > life) return;
    const u = age / life, R = rng(o.seed ?? 3), cnt = o.count ?? 9;
    for (let i = 0; i < cnt && used < n; i++) { const b = balls[used++], d = V3(R() - .5, R() - .5, R() * .6).normalize(), trav = 1 - (1 - u) ** 3;
      b.position.copy(c).addScaledVector(d, (o.r ?? .5) * trav * (.5 + R())); b.scale.setScalar((o.size ?? .25) * (.6 + R() * .7) * Math.pow(Math.sin(Math.PI * u), .6)); b.visible = true; }
  };
  return S;
}
function vfxPaper(w, h) {
  const paper = document.createElement('canvas'); paper.width = w; paper.height = h; const c = paper.getContext('2d'), r = rng(417);
  c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < w * h / 90; i++) { const v = 228 + r() * 27 | 0; c.fillStyle = `rgb(${v},${v},${v - 3})`; c.fillRect(r() * w, r() * h, 1 + r() * 2.5, 1); }
  for (let i = 0; i < 260; i++) { c.strokeStyle = `rgba(150,140,130,${.05 + r() * .06})`; c.lineWidth = .6; c.beginPath(); const x = r() * w, y = r() * h; c.moveTo(x, y); c.quadraticCurveTo(x + (r() - .5) * 40, y + (r() - .5) * 40, x + (r() - .5) * 80, y + (r() - .5) * 80); c.stroke(); }
  const grain = document.createElement('canvas'); grain.width = 256; grain.height = 256; const gc = grain.getContext('2d'), im = gc.createImageData(256, 256);
  for (let i = 0; i < im.data.length; i += 4) { const v = 128 + (r() - .5) * 90; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } gc.putImageData(im, 0, 0);
  return (g, T, k = 1) => { g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = .55 * k; g.drawImage(paper, 0, 0);
    g.globalCompositeOperation = 'overlay'; g.globalAlpha = .1 * k; const f = Math.floor(T * 30), ox = (f * 73) % 256, oy = (f * 151) % 256;
    for (let y = -oy; y < h; y += 256) for (let x = -ox; x < w; x += 256) g.drawImage(grain, x, y); g.restore(); };
}

// ---------------------------------------------------------------- realistic smoke, sparks and glass (user 2026-12-16: "дым сделай реалистичней и вообщем любые спецэффекты")
// Plan: d) vfxSmoke: soft billboard smoke. Six procedural sprites (fBm value noise, ragged radial mask, baked top light: bright crown, darker base),
//    each particle grows (sqrt law), drifts with a curl-like sine turbulence, spins slowly, fades in over 3 frames and out with (1-u)^1.6;
//    dense core particles are darker and smaller, wisps lighter and larger. Same burst/clump signatures as vfxPuffs (drop-in).
//    e) vfxSparks: line streaks (head = p(t), tail = p(t - streak)) with gravity, one damped floor bounce, white-hot -> orange -> out.
//    f) vfxGlass: instanced tumbling triangles, gravity, a glint when a face turns to the camera (|cos|^12).
function smokeTex(seed) {
  return texCanvas(256, 256, (c, w) => { const r = rng(seed), N = 64, G = []; for (let i = 0; i < N * N; i++) G.push(r());
    const vn = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, s = t => t * t * (3 - 2 * t), at = (a, b) => G[((a % N + N) % N) * N + ((b % N + N) % N)];
      const a = at(xi, yi), b = at(xi + 1, yi), c2 = at(xi, yi + 1), d = at(xi + 1, yi + 1); return a + (b - a) * s(xf) + (c2 - a) * s(yf) + (a - b - c2 + d) * s(xf) * s(yf); };
    const img = c.createImageData(w, w), D = img.data, lobes = Array.from({ length: 5 }, () => [(r() - .5) * .5, (r() - .5) * .5, .25 + r() * .25]);
    for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) {
      const u = x / w - .5, v = y / w - .5; let f = 0, amp = .5, fr = 4; for (let o = 0; o < 5; o++) { f += amp * vn(u * fr + seed, v * fr + seed * 2); amp *= .5; fr *= 2.1; }
      let m = 0; for (const [lx, ly, lr] of lobes) m = Math.max(m, 1 - Math.hypot(u - lx, v - ly) / lr);   // billowy multi-lobe body
      const a = clamp((m * 1.25 + (f - .5) * .9) * 1.4, 0, 1) ** 1.3 * clamp((.5 - Math.hypot(u, v)) * 6, 0, 1);
      const light = clamp(.78 - v * .9 - u * .25 + (f - .5) * .5, .32, 1.05);   // light from above
      const i = (y * w + x) * 4; D[i] = D[i + 1] = D[i + 2] = 255 * Math.min(1, light); D[i + 3] = 255 * a; }
    c.putImageData(img, 0, 0); });
}
function vfxSmoke(n = 360, col = '#d6d0cc') {
  const tex = [11, 23, 37, 41, 53, 67].map(smokeTex), sprites = [];
  for (let i = 0; i < n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex[i % tex.length], color: hex(col), transparent: true, depthWrite: false, opacity: 0 })); s.visible = false; scene.add(s); sprites.push(s); }
  let used = 0; const S = { sprites, col: hex(col) };
  S.begin = () => { used = 0; for (const s of sprites) s.visible = false; };
  const put = (p, size, rot, a, tint) => { if (used >= n || a <= .003) return; const s = sprites[used++]; s.position.copy(p); s.scale.set(size, size, 1); s.material.rotation = rot; s.material.opacity = a; s.material.color.copy(tint); s.visible = true; };
  const life = (age, L) => { const u = age / L; return u < 0 || u > 1 ? -1 : u; };
  // rolling ring along the floor (shockwave dust, footfall dust): o = { count, r0, r1, size, life, up, flat, seed, arc, dark }
  S.burst = (age, c, o = {}) => {
    const L = (o.life ?? .9) * 1.6, u = life(age, L); if (u < 0) return; const R = rng(o.seed ?? 1), cnt = Math.round((o.count ?? 14) * 2.2), a0 = o.arc ? o.arc[0] : 0, a1 = o.arc ? o.arc[1] : Math.PI * 2;
    for (let i = 0; i < cnt; i++) {
      const a = a0 + (a1 - a0) * (i + R()) / cnt, sp = .7 + R() * .6, trav = 1 - Math.pow(1 - Math.min(1, u * 1.6), 3), r = (o.r0 ?? .1) + ((o.r1 ?? 1.5) - (o.r0 ?? .1)) * trav * sp;
      const tz = age * (.15 + R() * .35) + (o.up ?? .15) * trav, sw = Math.sin(age * 2.3 + i) * .08 * age;
      const p = V3(c.x + Math.cos(a) * r + sw, c.y + Math.sin(a) * r * (o.flat ?? 1) + sw, c.z + (o.size ?? .22) * (.6 + R() * .6) + tz);
      const size = (o.size ?? .22) * 3.2 * (.6 + R() * .7) * (.45 + Math.sqrt(u) * 1.1), dense = R() < .35;
      const tint = S.col.clone().multiplyScalar(dense ? .72 - (o.dark ?? 0) : 1.0);
      put(p, size, R() * 6 + (R() - .5) * age * .8, (dense ? .9 : .6) * Math.min(1, age / .1) * Math.pow(1 - u, 1.6), tint);
    }
  };
  // billowing clump (impact, body hits a wall): particles thrown out from c, then rising and spreading
  S.clump = (age, c, o = {}) => {
    const L = (o.life ?? .7) * 1.8, u = life(age, L); if (u < 0) return; const R = rng(o.seed ?? 3), cnt = Math.round((o.count ?? 9) * 2.4);
    for (let i = 0; i < cnt; i++) { const d = V3(R() - .5, R() - .5, R() * .7 - .1).normalize(), trav = 1 - Math.pow(1 - Math.min(1, u * 1.8), 3);
      const p = c.clone().addScaledVector(d, (o.r ?? .5) * trav * (.4 + R())).add(V3(Math.sin(age * 3 + i) * .05 * age, 0, age * (.1 + R() * .3)));
      const size = (o.size ?? .25) * 3 * (.5 + R() * .8) * (.4 + Math.sqrt(u) * 1.2), dense = R() < .4;
      const tint = o.fire ? new THREE.Color(1, .62, .3).multiplyScalar(dense ? 1.5 : 1.1).lerp(new THREE.Color(.22, .19, .19), Math.min(1, u * 1.7 + (dense ? 0 : .2))) : S.col.clone().multiplyScalar(dense ? .7 : 1);
      put(p, size, R() * 6 + (R() - .5) * age, (dense ? .85 : .55) * Math.min(1, age / .08) * Math.pow(1 - u, 1.6), tint);
    }
  };
  // fire + smoke trail behind a moving point (space debris): pts tail -> head (world), age of the emitter
  S.trail = (pts, size, fire = 1) => { const R = rng(pts.length + 5); pts.forEach((p, i) => { const u = 1 - i / (pts.length - 1);
      put(p.clone().add(V3((R() - .5) * size * .3, (R() - .5) * size * .3, (R() - .5) * size * .3)), size * (.6 + u * 1.6), R() * 6, .7 * (1 - u) ** .5 * (1 - u * .6), new THREE.Color(.25, .22, .22).lerp(new THREE.Color(1, .55, .25), fire * Math.max(0, 1 - u * 2.5))); }); };
  return S;
}
function vfxSparks(n = 300) {
  const G = new THREE.BufferGeometry(), P = new Float32Array(n * 6), C = new Float32Array(n * 6);
  G.setAttribute('position', new THREE.BufferAttribute(P, 3)); G.setAttribute('color', new THREE.BufferAttribute(C, 3));
  const L = new THREE.LineSegments(G, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  L.frustumCulled = false; L.layers.enable(2); scene.add(L); let used = 0;
  const pos = (o, v, t, floor, g = 9.8) => { let z = o.z + v.z * t - g / 2 * t * t, x = o.x + v.x * t, y = o.y + v.y * t;
    if (g > 0 && z < floor) { const tb = (v.z + Math.sqrt(v.z * v.z + 19.6 * (o.z - floor))) / 9.8, vb = V3(v.x * .45, v.y * .45, -(v.z - 9.8 * tb) * .32), q = t - tb, pb = V3(o.x + v.x * tb, o.y + v.y * tb, floor);
      x = pb.x + vb.x * q; y = pb.y + vb.y * q; z = Math.max(floor, pb.z + vb.z * q - 4.9 * q * q); } return V3(x, y, z); };
  const S = { line: L };
  S.begin = () => { used = 0; };
  S.end = () => { for (let i = used; i < n; i++) { P.fill(0, i * 6, i * 6 + 6); C.fill(0, i * 6, i * 6 + 6); } G.attributes.position.needsUpdate = true; G.attributes.color.needsUpdate = true; L.visible = used > 0; };
  // emit(age, origin, { count, speed, dir, cone, life, seed, floor, streak })
  S.emit = (age, o, opt = {}) => { const R = rng(opt.seed ?? 1), cnt = opt.count ?? 40, dir = (opt.dir || V3(0, 0, 1)).clone().normalize();
    for (let i = 0; i < cnt && used < n; i++) { const lf = (opt.life ?? .8) * (.5 + R() * .8), t = age - R() * (opt.spread ?? 0); if (t < 0 || t > lf) continue;
      const v = dir.clone().add(V3(R() - .5, R() - .5, R() - .5).multiplyScalar(2 * (opt.cone ?? .8))).normalize().multiplyScalar((opt.speed ?? 4) * (.4 + R() * .9));
      const fl = opt.floor ?? 0, gg = opt.g ?? 9.8, h = pos(o, v, t, fl, gg), tl = pos(o, v, Math.max(0, t - (opt.streak ?? .035)), fl, gg), u = t / lf, heat = 1 - u;
      const cH = new THREE.Color(1, .85 + .15 * heat, .45 + .5 * heat * heat).multiplyScalar(1.6 * heat), cT = cH.clone().multiplyScalar(.15);
      P.set([h.x, h.y, h.z, tl.x, tl.y, tl.z], used * 6); C.set([cH.r, cH.g, cH.b, cT.r, cT.g, cT.b], used * 6); used++; } };
  return S;
}
function vfxGlass(n = 500) {
  const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, .02, 0, -.014, -.012, 0, .016, -.01, .002]), 3)); tri.computeVertexNormals();
  const M2 = new THREE.InstancedMesh(tri, new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, transparent: true, opacity: .95, toneMapped: false }), n);
  M2.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); M2.frustumCulled = false; M2.layers.enable(2); scene.add(M2);
  let used = 0; const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = V3(1, 1, 1), S = { mesh: M2 };
  S.begin = () => { used = 0; };
  S.end = () => { for (let i = used; i < n; i++) { m4.makeScale(0, 0, 0); M2.setMatrixAt(i, m4); } M2.count = n; M2.instanceMatrix.needsUpdate = true; M2.instanceColor.needsUpdate = true; M2.visible = used > 0; };
  // emit(age, origin, { count, speed, seed, floor, scale })
  S.emit = (age, o, opt = {}) => { const R = rng(opt.seed ?? 2), cnt = opt.count ?? 24; if (age < 0) return;
    const camF = V3(0, 0, -1).applyQuaternion(cam.quaternion);
    for (let i = 0; i < cnt && used < n; i++) { const v = V3(R() - .5, R() - .5, -R() * .4).multiplyScalar(opt.speed ?? 3), s0 = (opt.scale ?? 1) * (.6 + R() * 1.2);
      const t = age, z = Math.max(opt.floor ?? 0.01, o.z + v.z * t - 4.9 * t * t); if (o.z + v.z * t - 4.9 * t * t < (opt.floor ?? .01) - 1.5) continue;
      const sp = V3(R() * 14 - 7, R() * 14 - 7, R() * 14 - 7), landed = z <= (opt.floor ?? .01) + 1e-4;
      e.set(sp.x * (landed ? .2 : t), sp.y * (landed ? .2 : t), sp.z * (landed ? .2 : t)); q.setFromEuler(e); sc.setScalar(s0);
      m4.compose(V3(o.x + v.x * Math.min(t, landed ? .6 : t), o.y + v.y * Math.min(t, landed ? .6 : t), z), q, sc); M2.setMatrixAt(used, m4);
      const nrm = V3(0, 0, 1).applyQuaternion(q), gl2 = Math.pow(Math.abs(nrm.dot(camF)), 12), b = .35 + 2.2 * gl2;
      M2.instanceColor.setXYZ(used, b * .85, b * .92, b); used++; } };
  return S;
}

// ---------------------------------------------------------------- toon smoke (user 2026-12-16, 4 steps: dense geometry, screen-space
// silhouette ink only (screen-space mask + dilation), opaque 2-step cel #EAE4DF / #9FA3B5 at step(.45, N.L), shrink-to-zero dissolve, big core / small edge puffs).
// Plan: h) lumpy IcosahedronGeometry(1, 4) puffs, no per-ball hulls, one opaque ShaderMaterial (composer417 turns it into a black alpha-0
//    occluder in its Sobel pass, so neither overlap seams nor edges behind the smoke are inked); i) ink(): renders a mask (scene black + puffs white, depth-tested so
//    actors occlude) into a WebGLRenderTarget, a full-screen overlay quad dilates the mask by 2 px and draws #12141A only where mask == 0
//    borders mask == 1; j) emitters: per-ball life jitter, ease-out grow, smoothstep shrink to scale 0, size falls off from core to edge;
//    k) the soft particle haze is gone from dust; sprites stay only for fire (o.fire) and space debris trails. Same S.* signatures as before.
function vfxCombo(nPuff = 120, nSmoke = 300, col = '#d6d0cc') {
  const Sm = vfxSmoke(nSmoke, col);
  const lumpy = [3, 7, 11, 19].map(seed => { const G = new THREE.IcosahedronGeometry(1, 4), A = G.attributes.position, r = rng(seed), lobes = Array.from({ length: 6 }, () => [V3(r() - .5, r() - .5, r() - .5).normalize(), .16 + r() * .2]);
    for (let i = 0; i < A.count; i++) { const v = V3(A.getX(i), A.getY(i), A.getZ(i)).normalize(); let k = .84; for (const [d, a] of lobes) k += a * Math.max(0, v.dot(d)) ** 3; v.multiplyScalar(k); A.setXYZ(i, v.x, v.y, v.z); }
    const key = new Map(), pos = [], idx = [];   // weld the non-indexed icosphere so computeVertexNormals() gives smooth normals
    for (let i = 0; i < A.count; i++) { const k = `${A.getX(i).toFixed(4)},${A.getY(i).toFixed(4)},${A.getZ(i).toFixed(4)}`; let j = key.get(k); if (j === undefined) { j = pos.length / 3; key.set(k, j); pos.push(A.getX(i), A.getY(i), A.getZ(i)); } idx.push(j); }
    const M2 = new THREE.BufferGeometry(); M2.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); M2.setIndex(idx); M2.computeVertexNormals(); return M2; });
  const mat = new THREE.ShaderMaterial({ transparent: false, depthWrite: true, depthTest: true,   // opaque: composer417 renders it as a black alpha-0 occluder, so no Sobel line from behind shows through
    uniforms: { lit: { value: hex('#EAE4DF') }, shd: { value: hex('#9FA3B5') }, tint: { value: new THREE.Color(1, 1, 1) }, L: { value: V3(-.5, .72, .48).normalize() } },
    vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: 'uniform vec3 lit, shd, tint, L; varying vec3 vN; void main(){ float k = step(.45, dot(normalize(vN), L)); gl_FragColor = vec4(mix(shd, lit, k) * tint, 1.); }' });
  const balls = [];
  for (let i = 0; i < nPuff; i++) { const b = new THREE.Mesh(lumpy[i % 4], mat); b.rotation.set(i * 1.3, i * .7, i * 2.1); b.visible = false; b.castShadow = b.receiveShadow = false; b.renderOrder = 2; b.userData.puff = 1; scene.add(b); balls.push(b); }
  let used = 0;
  const S = { balls, mat, smoke: Sm };
  S.begin = () => { used = 0; for (const b of balls) b.visible = false; Sm.begin(); };
  // scale envelope: fast ease-out grow over the first 18 %, hold, smoothstep shrink to 0 at the end of the ball's own life
  const env = (age, life) => { const u = age / life; if (u <= 0 || u >= 1) return 0; const g = 1 - (1 - Math.min(1, u / .18)) ** 3, s = Math.min(1, (1 - u) / .45); return g * s * s * (3 - 2 * s); };
  const put = (p, sc) => { if (used >= nPuff || sc < .004) return; const b = balls[used++]; b.position.copy(p); b.scale.set(sc * 1.08, sc * .96, sc); b.visible = true; };
  // ring burst along the floor around c: o = { count, r0, r1, size, life, up, flat, seed, arc }
  S.burst = (age, c, o = {}) => {
    const life = o.life ?? .9, R = rng(o.seed ?? 1), cnt = Math.round((o.count ?? 14) * 1.4), a0 = o.arc ? o.arc[0] : 0, a1 = o.arc ? o.arc[1] : Math.PI * 2, sz = (o.size ?? .22) * .9;
    if (age < 0 || age > life * 1.05) return;
    for (let i = 0; i < cnt; i++) {
      const a = a0 + (a1 - a0) * (i + R() * .7) / cnt, edge = R(), lf = life * (1.05 - .45 * edge), sp = .7 + R() * .5;   // edge puffs: smaller, die first
      const trav = 1 - (1 - Math.min(1, age / lf)) ** 3, r = (o.r0 ?? .1) + ((o.r1 ?? 1.5) - (o.r0 ?? .1)) * trav * (.55 + .45 * edge) * sp;
      const sc = sz * (1.3 - .75 * edge) * (.8 + R() * .4) * (1 + .35 * trav) * env(age, lf);
      put(V3(c.x + Math.cos(a) * r, c.y + Math.sin(a) * r * (o.flat ?? 1), c.z + sc * .55 + (o.up ?? .15) * trav * (.5 + R() * .8)), sc);
    }
  };
  // clump (impact, body hits a wall): big puffs at the centre, small ones thrown further out; o.fire -> particle fireball instead
  S.clump = (age, c, o = {}) => {
    if (o.fire) return Sm.clump(age, c, o);
    const life = o.life ?? .7, R = rng(o.seed ?? 3), cnt = Math.round((o.count ?? 9) * 1.5), sz = (o.size ?? .25) * .85;
    if (age < 0 || age > life * 1.1) return;
    for (let i = 0; i < cnt; i++) { const d = V3(R() - .5, R() - .5, R() * .7 - .15).normalize(), far = R(), lf = life * (1.1 - .5 * far);
      const trav = 1 - (1 - Math.min(1, age / lf)) ** 3, p = c.clone().addScaledVector(d, (o.r ?? .5) * trav * (.25 + .9 * far)).add(V3(0, 0, age * .25));
      put(p, sz * (1.35 - .8 * far) * (.8 + R() * .4) * env(age, lf)); }
  };
  S.trail = (pts, size, fire) => Sm.trail(pts, size, fire);
  // screen-space silhouette ink: call once per frame after the shot has placed everything, before grade()
  const DS = gl.getDrawingBufferSize(new THREE.Vector2()), rt = new THREE.WebGLRenderTarget(DS.x, DS.y, { depthBuffer: true });
  const black = new THREE.MeshBasicMaterial({ color: 0x000000 }), white = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const ov = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false,
    uniforms: { mask: { value: rt.texture }, px: { value: new THREE.Vector2(1 / DS.x, 1 / DS.y) }, rad: { value: 3.2 * DS.y / 1080 }, ink: { value: hex('#12141A') } },
    vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: `uniform sampler2D mask; uniform vec2 px; uniform float rad; uniform vec3 ink; varying vec2 vU;
      void main(){ float m = texture2D(mask, vU).r, n = 0.;
        for (int i = 0; i < 16; i++) { float a = float(i) * .3927; vec2 d = vec2(cos(a), sin(a)) * px;
          n = max(n, texture2D(mask, vU + d * rad).r); n = max(n, texture2D(mask, vU + d * rad * .5).r); }
        float e = clamp(n - m, 0., 1.); if (e < .01) discard; gl_FragColor = vec4(ink * .25, e); }` }));
  // ink * .25: OutputPass encodes linear -> sRGB, the extra factor lands the line near #12141A on screen
  ov.frustumCulled = false; ov.renderOrder = 9999; ov.visible = false; ov.layers.set(3); scene.add(ov);   // layer 3: the main camera only, never the floor Reflector's virtual camera
  S.ink = () => {
    ov.visible = false; cam.layers.enable(3); if (!balls.some(b => b.visible)) return;
    const bg = scene.background, fog = scene.fog, hid = [], sw = [];
    scene.background = null; scene.fog = null;
    scene.traverseVisible(m => { if (!m.isMesh && !m.isPoints && !m.isSprite && !m.isLine) return;
      if (m.userData.puff) { sw.push([m, m.material]); m.material = white; return; }
      if (m.isSprite || m.isPoints || m.isLine || m.userData.mirror || m.material.transparent || m.material.side === THREE.BackSide) { m.visible = false; hid.push(m); return; }
      sw.push([m, m.material]); m.material = black; });
    gl.setClearColor(0, 1); gl.setRenderTarget(rt); gl.clear(); gl.render(scene, cam); gl.setRenderTarget(null);
    for (const [m, mt] of sw) m.material = mt; for (const m of hid) m.visible = true;
    scene.background = bg; scene.fog = fog; ov.visible = true;
  };
  return S;
}
// ---------------------------------------------------------------- ink2 module 5 (frame finish, lead 2026-12-16): painted flats + print registration
// Plan: luma Y = .299R + .587G + .114B is quantised to `bands` steps with a soft knee (width .25 of a step), the pixel colour is scaled by Y'/Y
// (hue and saturation kept), blended with the original at `k`: smooth 3D gradients (fog, light falloff, vignette) become stepped flats like painted
// backgrounds; lines and cel edges stay. Then the red channel is offset by 1 px at `mis` (print misregistration). Pure per frame; ~60 ms at 1080p.
function vfxFinish(w, h) {
  return (g, T, k = .55, bands = 12, mis = .25) => {
    if (k <= 0) return; const img = g.getImageData(0, 0, w, h), D = img.data, N = D.length, knee = .25;
    for (let i = 0; i < N; i += 4) {
      const r = D[i], gg = D[i + 1], b = D[i + 2], Y = (.299 * r + .587 * gg + .114 * b) / 255; if (Y < .02) continue;
      const s = Y * bands, f = Math.floor(s), fr = s - f, q = (f + (fr > 1 - knee ? (fr - (1 - knee)) / knee : 0)) / bands + .5 / bands, m = 1 + k * (Math.max(q, .01) / Y - 1);
      D[i] = Math.min(255, r * m); D[i + 1] = Math.min(255, gg * m); D[i + 2] = Math.min(255, b * m); }
    if (mis > 0) for (let y = 0; y < h; y++) { const row = y * w * 4; for (let x = w - 1; x > 0; x--) { const j = row + x * 4; D[j] = D[j] * (1 - mis) + D[j - 4] * mis; } }
    g.putImageData(img, 0, 0); };
}
