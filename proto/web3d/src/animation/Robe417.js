// Robe417: a live monk robe on any body with the 417 joint contract (Kirito's novice robe, the temple monks). Lead, monk_crush c01.
// Plan (docs/MODULE_RULES.md, new module, nothing else changes):
//  a) Torso = elliptical rings along the chest frame Mc (belt -> neck), blousing over the belt. Skirt = a sheet hung from the belt ring:
//     per angle a its hem lies just outside the support function of the leg colliders (thigh / shin / seat spheres), its height is
//     max(gravity drop toward the hem, top of the leg spheres) so it drapes over a cross-legged lap and falls to the floor, or hangs as a
//     tube to the ankles when standing. Wide bell sleeves = rings along shoulder -> elbow -> cuff; the cuff slides toward the elbow when
//     the forearm points up; the sleeve bag hangs along world -Z. Every lag (hem, sleeve bags, belt ends, beads) is a damped spring
//     reconstructed from the pose history (robeLag417, same scheme as SpringController): no state between frames, any seek order.
//  b) Only the robe's own meshes change; actor parts it covers (shirt box, sleeves, cropped trousers) are hidden by the caller.
//  c) No foot sliding (the robe never moves joints); no clipping: vertices are pushed out of the leg spheres and kept above the floor;
//     no linear mush: lags are springs with overshoot, folds move with the body.
const robe417Cfg = { stiff: 120, damp: 11, gain: .9, limit: .16, hemLag: .55, sleeveLag: .85, bag: .13, cuffR: .145, flare: .05 };
function robeLag417(t, at, k = robe417Cfg.stiff, damp = robe417Cfg.damp, gain = robe417Cfg.gain, limit = robe417Cfg.limit) {
  const dt = 1 / 30, n = Math.min(24, Math.floor(t * 30 + 1e-6));
  let prev = at(t - n * dt).clone(); const d = V3(), v = V3(), steps = 4, h = dt / steps;
  for (let i = n - 1; i >= 0; i--) { const now = at(t - i * dt); d.addScaledVector(prev.sub(now), gain);
    for (let j = 0; j < steps; j++) { v.addScaledVector(d, -k * h).multiplyScalar(Math.exp(-damp * h)); d.addScaledVector(v, h); } prev.copy(now); }
  return d.clampLength(0, limit);
}
function robeGrid417(rows, cols, closed = true) {   // (rows+1) x cols vertices; columns wrap when closed
  const g = new THREE.BufferGeometry(), idx = [], C = closed ? cols : cols - 1;
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((rows + 1) * cols * 3), 3).setUsage(THREE.DynamicDrawUsage));
  for (let i = 0; i < rows; i++) for (let k = 0; k < C; k++) { const a = i * cols + k, b = i * cols + (k + 1) % cols; idx.push(a, b, a + cols, b, b + cols, a + cols); }
  g.setIndex(idx); return g;
}
function robeSet417(g, fn) { const p = g.attributes.position; fn((i, x) => p.setXYZ(i, x.x, x.y, x.z)); p.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere(); }
function robeFabric417(seed, base = '#dcdde0') {   // light map: woven grey cotton, darker worn seams, faint stains; the material carries the hue
  return texCanvas(512, 512, (c, w, h) => { const r = rng(seed); c.fillStyle = base; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 2) { c.fillStyle = `rgba(0,0,0,${.025 + r() * .03})`; c.fillRect(0, y, w, 1); }
    for (let x = 0; x < w; x += 3) { c.fillStyle = `rgba(255,255,255,${.02 + r() * .02})`; c.fillRect(x, 0, 1, h); }
    for (let i = 0; i < 16; i++) { const x = r() * w, y = r() * h, rr = 10 + r() * 50, g2 = c.createRadialGradient(x, y, 0, x, y, rr);
      g2.addColorStop(0, `rgba(40,34,28,${.06 + r() * .08})`); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); }
    c.strokeStyle = 'rgba(0,0,0,.28)'; c.setLineDash([5, 4]); c.lineWidth = 2; for (const x of [128, 384]) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 3, h); c.stroke(); } c.setLineDash([]); });
}
// opt: { base, shade, mid, trim, inner, rope, beads: 'R'|'L'|null, length, seed, cuffR }
function robe417(ch, opt = {}) {
  const o = ch.o, seed = opt.seed ?? 417, R = rng(seed);
  const tex = robeFabric417(seed); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(2, 2);
  const cloth = cel417(opt.base || '#8e9299', opt.shade || '#454a55', opt.mid || '#6b707a', .5, tex);
  const clothIn = cel417(opt.inside || '#5d626c', '#2c3038', null, .2, tex); clothIn.side = THREE.BackSide;
  const trim = cel417(opt.trim || '#3a3d45', '#17191e', null, .4), inner = cel417(opt.inner || '#d9d6cc', '#8d8a82', null, .3);
  const rope = cel417(opt.rope || '#b79a62', '#5d4a2a', '#8a7246', .4), wood = cel417('#7a4a2a', '#2e180b', '#55321b', .6);
  const ol = anime.outline, NA = 48, NT = 14, NS = 18, SA = 28, SR = 18;
  const mk = (g, m, w = 1) => { const x = M(g, m, ol * w); x.frustumCulled = false; for (const c of x.children) c.frustumCulled = false; return x; };
  const torsoG = robeGrid417(NT, NA), skirtG = robeGrid417(NS, NA);
  const torso = mk(torsoG, cloth), skirt = mk(skirtG, cloth), skirtIn = new THREE.Mesh(skirtG, clothIn); scene.add(skirtIn); skirtIn.frustumCulled = false;
  const sleeves = ['L', 'R'].map(s => { const g = robeGrid417(SR, SA); const m = mk(g, cloth); const mi = new THREE.Mesh(g, clothIn); scene.add(mi); mi.frustumCulled = false; return { s, g, m, mi }; });
  const bandG = robeGrid417(40, 2, false), band = mk(bandG, trim, .6);
  const innerG = robeGrid417(16, 2, false), innerBand = mk(innerG, inner, .5);
  const backG = robeGrid417(22, 2, false), backBand = mk(backG, trim, .6);
  const beltG = robeGrid417(40, 10), belt = mk(beltG, rope, .7);
  const ends = [0, 1].map(() => { const g = robeGrid417(10, 8); return { g, m: mk(g, rope, .6) }; });
  const knot = M(geo(...ellipGeo(.028, .03, .024, 16, 10)), rope, ol * .6);
  // ink creases (like the 417 shirt's fold lines): thin dark ribbons drawn on the fabric, tapered at both ends
  const creaseM = new THREE.MeshBasicMaterial({ color: opt.creaseInk || 0x2a2e38, transparent: true, opacity: .8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide });
  const creases = Array.from({ length: 16 }, () => { const g = robeGrid417(12, 2, false), m = new THREE.Mesh(g, creaseM); m.frustumCulled = false; scene.add(m); return { g, m }; });
  const nb = opt.beads === null ? 0 : 15, beads = [];
  for (let i = 0; i < nb; i++) beads.push(M(geo(...ellipGeo(i === 0 ? .014 : .0105, i === 0 ? .014 : .0105, i === 0 ? .014 : .0105, 12, 8)), wood, ol * .45));
  const tassel = nb ? M(geo(...capsuleGeo(.035, .006, .002)), rope, ol * .4) : null;
  const bell = x => Math.exp(-x * x), ss3 = u => u * u * (3 - 2 * u), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const floorZ = opt.floorZ ?? 0, L = opt.length ?? .95, cuffR = opt.cuffR ?? robe417Cfg.cuffR;
  // torso cross-section (q: 0 belt .. 1 neck): front-back half depth rx, half width ry
  const prof = [[0, .118, .158], [.25, .13, .168], [.55, .14, .178], [.78, .118, .2], [.9, .085, .15], [1, .058, .066]];
  const profAt = q => { for (let i = 1; i < prof.length; i++) if (q <= prof[i][0]) { const [q0, a0, b0] = prof[i - 1], [q1, a1, b1] = prof[i], u = ss3((q - q0) / (q1 - q0)); return [lerp(a0, a1, u), lerp(b0, b1, u)]; } return [prof[prof.length - 1][1], prof[prof.length - 1][2]]; };
  return {
    parts: { torso, skirt, sleeves, band, belt, beads },
    update(J, t, history) {
      const Mc = J.Mc, Mp = J.Mp, H = J.hip, down = V3(0, 0, -1);
      const X = ap(Mc, 1, 0, 0), Y = ap(Mc, 0, 1, 0), Z = ap(Mc, 0, 0, 1);
      const zb = .15, zn = .49;   // belt and neck heights along the torso axis
      const tPt = (q, a, off = 0) => { const [rx, ry] = profAt(q), blouse = .016 * bell((q - .07) / .06), wob = .004 * Math.sin(5 * a + 3 * q + t * .7) * (1 - q);
        const c = H.clone().addScaledVector(Z, zb + (zn - zb) * q); return c.addScaledVector(X, Math.cos(a) * (rx + blouse + wob + off)).addScaledVector(Y, Math.sin(a) * (ry + blouse + wob + off)); };
      // ---- leg colliders (world): seat, thighs, shins
      const col = [{ p: H.clone().add(ap(Mp, -.05, 0, -.07)), r: .15 }];
      for (const s of ['L', 'R']) { const hj = J['hj' + s], kn = J['kn' + s], an = J['an' + s];
        for (let i = 0; i <= 4; i++) col.push({ p: hj.clone().lerp(kn, i / 4), r: lerp(.105, .085, i / 4) });
        for (let i = 1; i <= 4; i++) col.push({ p: kn.clone().lerp(an, i / 4), r: lerp(.08, .062, i / 4) }); }
      const pushOut = (p, pad = .012) => { for (const c of col) { const d = p.clone().sub(c.p), L2 = d.length(), r = c.r + pad; if (L2 < r && L2 > 1e-5) p.addScaledVector(d, (r - L2) / L2); } if (p.z < floorZ + .006) p.z = floorZ + .006; return p; };
      // ---- lags from the pose history
      const hemLag = robeLag417(t, f => history(f).hip).multiplyScalar(robe417Cfg.hemLag);
      const kneeLag = robeLag417(t, f => history(f).knL.clone().add(history(f).knR).multiplyScalar(.5), 90, 9).multiplyScalar(.35);
      // ---- torso
      robeSet417(torsoG, put => { for (let i = 0; i <= NT; i++) for (let k = 0; k < NA; k++) put(i * NA + k, tPt(i / NT, 2 * Math.PI * k / NA)); });
      // ---- skirt sheet
      const fx = ap(Mp, 1, 0, 0); fx.z = 0; fx.normalize(); const fy = V3(0, 0, 1).cross(fx);
      const waistZ = H.z + zb * Z.z, hemZ = Math.max(floorZ + .012, waistZ - L), seatK = cl((.75 - H.z) / .4, 0, 1);   // 1 = seated on the floor
      robeSet417(skirtG, put => {
        for (let k = 0; k < NA; k++) {
          const a = 2 * Math.PI * k / NA, w0 = tPt(0, a), d = fx.clone().multiplyScalar(Math.cos(a)).addScaledVector(fy, Math.sin(a));
          let sup = 0; for (const c of col) { const v = c.p.clone().sub(H); v.z = 0; sup = Math.max(sup, v.dot(d) + c.r); }
          const w0h = w0.clone().sub(H); w0h.z = 0; const r0 = w0h.dot(d), hemR = Math.max(r0 + .025, sup + .028) + robe417Cfg.flare * (.4 + .6 * seatK) * (1 - Math.abs(Math.cos(a)) * .5);
          for (let j = 0; j <= NS; j++) {
            const u = j / NS, ue = seatK > .5 ? 1 - (1 - u) ** 1.6 : u, rr = lerp(r0, hemR, ue) + .012 * Math.sin(7 * a + 1.3 + .6 * Math.sin(t * .9)) * u * u;
            const p = V3(H.x, H.y, 0).addScaledVector(d, rr); p.add(w0.clone().sub(H).setZ(0).multiplyScalar(0)).addScaledVector(V3(w0.x - H.x, w0.y - H.y, 0), 1 - ue).addScaledVector(d, -(r0) * (1 - ue));
            let z = lerp(waistZ, hemZ, seatK > .5 ? 1 - (1 - u) ** 2.6 : u ** 1.2);   // seated: the cloth falls onto the legs at once and sags between them
            for (const c of col) { const dx = p.x - c.p.x, dy = p.y - c.p.y, q2 = (c.r + .018) ** 2 - dx * dx - dy * dy; if (q2 > 0) z = Math.max(z, c.p.z + Math.sqrt(q2)); }
            p.z = Math.max(z, floorZ + .006) + (j === NS ? -.004 : 0);
            p.addScaledVector(hemLag, u * u).addScaledVector(kneeLag, u * u * .6);
            put(j * NA + k, j === 0 ? w0 : pushOut(p, .01));
          }
        }
      });
      // ---- sleeves
      for (const { s, g } of sleeves) {
        const sd = s === 'L' ? 1 : -1, sh = J['sh' + s], el = J['el' + s], wr = J['wr' + s];
        const fa = wr.clone().sub(el).normalize(), up = cl(fa.z, 0, 1);
        const lagW = robeLag417(t, f => history(f)['wr' + s]).multiplyScalar(robe417Cfg.sleeveLag), lagE = robeLag417(t, f => history(f)['el' + s], 140, 12).multiplyScalar(.5);
        const slide = cl(.82 - .42 * up + .25 * Math.max(0, -lagW.dot(fa)) * 4, .38, .86);   // the cuff slides toward the elbow when the hand rises
        const sh0 = sh.clone().addScaledVector(Y, -sd * .035).addScaledVector(Z, .01), cuff = el.clone().addScaledVector(fa, DIM.fa * slide);
        const path = u => u < .5 ? (() => { const v = u / .5; return sh0.clone().lerp(el, v).lerp(el.clone().lerp(el.clone().lerp(cuff, .25), v), v * v * .5); })() : el.clone().lerp(cuff, (u - .5) / .5);
        robeSet417(g, put => {
          for (let i = 0; i <= SR; i++) {
            const q = i / SR, c = path(q), T = path(Math.min(1, q + .02)).sub(path(Math.max(0, q - .02))).normalize();
            let u1 = down.clone().addScaledVector(T, -T.z * -1 * -1); u1 = down.clone().sub(T.clone().multiplyScalar(down.dot(T)));
            if (u1.lengthSq() < 1e-4) u1 = X.clone().sub(T.clone().multiplyScalar(X.dot(T))); u1.normalize(); const u2 = T.clone().cross(u1);
            const r = lerp(.082, .098, ss3(cl(q / .5, 0, 1))) + (cuffR - .098) * ss3(cl((q - .5) / .5, 0, 1)) + (i === SR ? -.004 : 0);
            const vert = 1 - Math.abs(T.dot(down)), bag = robe417Cfg.bag * ss3(cl((q - .35) / .65, 0, 1)) * vert;
            for (let k = 0; k < SA; k++) {
              const a = 2 * Math.PI * k / SA, ca = Math.cos(a), fold = .006 * Math.sin(4 * a + q * 5 + t * 1.1) * q;
              const p = c.clone().addScaledVector(u1, ca * (r + fold)).addScaledVector(u2, Math.sin(a) * (r + fold));
              p.addScaledVector(down, bag * Math.max(0, ca) ** 1.3).addScaledVector(lagW, q * q * (.4 + .6 * Math.max(0, ca))).addScaledVector(lagE, q);
              put(i * SA + k, q > .3 ? pushOut(p, .008) : p);
            }
          }
        });
      }
      // ---- collar: the outer panel's edge (wearer's left neck -> right belt), the back of the neck, the inner layer's light edge
      const ribbon = (G, n, pt, wdt, lift) => robeSet417(G, put => { for (let i = 0; i <= n; i++) { const u = i / n, a = pt(u), b = pt(Math.min(1, u + .01)), tg = b.sub(a).normalize();
        const nrm = a.clone().sub(H.clone().addScaledVector(Z, zb + (zn - zb) * .5)); nrm.addScaledVector(Z, -nrm.dot(Z)).normalize(); const side = tg.clone().cross(nrm).normalize();
        put(i * 2, a.clone().addScaledVector(side, -wdt / 2).addScaledVector(nrm, lift)); put(i * 2 + 1, a.clone().addScaledVector(side, wdt / 2).addScaledVector(nrm, lift)); } });
      const strand = (u, a0, a1, q0, q1) => tPt(lerp(q0, q1, u), lerp(a0, a1, ss3(u)), .006);
      ribbon(bandG, 40, u => strand(u, 1.25, -.62, .985, .03), .042, .006);
      ribbon(innerG, 16, u => strand(u, -1.18, -.05, .985, .5), .02, .004);
      ribbon(backG, 22, u => tPt(.985, lerp(1.25, 2 * Math.PI - 1.18, u), .008), .042, .006);
      // ---- rope belt: a twisted torus on the belt ring, a knot front-left, two ends that swing with lag
      robeSet417(beltG, put => { for (let i = 0; i <= 40; i++) { const a = 2 * Math.PI * i / 40, c = tPt(.02, a, .012), out = c.clone().sub(H.clone().addScaledVector(Z, zb)).normalize();
        for (let k = 0; k < 10; k++) { const b = 2 * Math.PI * k / 10, tw = .0035 * Math.sin(2 * b + 10 * a); put(i * 10 + k, c.clone().addScaledVector(out, Math.cos(b) * (.012 + tw)).addScaledVector(Z, Math.sin(b) * (.012 + tw))); } } });
      const kp = tPt(.02, .55, .03); knot.position.copy(kp); knot.quaternion.setFromRotationMatrix(Mc);
      const endLag = robeLag417(t, f => { const Jh = history(f); return Jh.hip.clone().add(ap(Jh.Mc, .13, .08, .15)); }, 60, 5, 1, .2);
      ends.forEach(({ g }, e) => robeSet417(g, put => { let p = kp.clone().addScaledVector(Y, (e ? -.01 : .012)); for (let i = 0; i <= 10; i++) { const u = i / 10;
        const c = p.clone().addScaledVector(down, (e ? .24 : .3) * u).addScaledVector(endLag, u * u * 1.2).addScaledVector(X, .02 * u + .01 * Math.sin(t * 2 + e)); pushOut(c, .006);
        for (let k = 0; k < 8; k++) { const b = 2 * Math.PI * k / 8, r = i === 10 ? .016 : .009; put(i * 8 + k, c.clone().addScaledVector(X, Math.cos(b) * r).addScaledVector(Y, Math.sin(b) * r)); } } }));
      // ---- creases: torso (armpit diagonals, belt gathers, chest drag when the arm rises) and skirt (radial folds off the knees)
      const tp = torsoG.attributes.position, sp = skirtG.attributes.position, gv = (P, i) => V3(P.getX(i), P.getY(i), P.getZ(i));
      const ink = (c, pts, wd) => robeSet417(c.g, put => { const n = pts.length - 1; for (let i = 0; i <= 12; i++) { const f = i / 12 * n, k = Math.min(n - 1, Math.floor(f)), p = pts[k].clone().lerp(pts[k + 1], f - k);
        const nx = pts[Math.min(n, k + 1)].clone().sub(pts[k]).normalize(), out = p.clone().sub(H); out.z *= .3; out.normalize(); const sd = nx.clone().cross(out).normalize(), ww = wd * Math.sin(Math.PI * (.08 + .84 * i / 12)) ** .6;
        put(i * 2, p.clone().addScaledVector(sd, -ww / 2).addScaledVector(out, .003)); put(i * 2 + 1, p.clone().addScaledVector(sd, ww / 2).addScaledVector(out, .003)); } });
      const tor = (q, a) => tPt(q, a, .002);
      const lift = s => cl((J['el' + s].z - J['sh' + s].z + .2) * 2.5, 0, 1);
      let ci = 0;
      for (const sd of [1, -1]) { const s = sd > 0 ? 'L' : 'R', k = lift(s);
        ink(creases[ci++], [tor(.8, sd * 1.4), tor(.62, sd * (1.0 + .15 * k)), tor(.45 - .1 * k, sd * .7)], .006 + .004 * k);       // armpit drag
        ink(creases[ci++], [tor(.74, sd * 1.55), tor(.55, sd * 1.35), tor(.38, sd * 1.2)], .005);                                     // side seam fold
        ink(creases[ci++], [tor(.2, sd * .35), tor(.1, sd * .3), tor(.02, sd * .28)], .005);                                          // belt gathers
        ink(creases[ci++], [tor(.22, sd * 2.4), tor(.1, sd * 2.5), tor(.02, sd * 2.55)], .005); }
      for (let m = 0; m < 8; m++) { const k = Math.round((m + .5) / 8 * NA + (m % 2 ? 2 : -1)) % NA, j0 = Math.round(NS * (.22 + .08 * (m % 3))), j1 = Math.round(NS * (.82 - .05 * (m % 2)));
        const pts = []; for (let j = j0; j <= j1; j += 2) pts.push(gv(sp, j * NA + (k + Math.round((j - j0) * .15 * (m % 2 ? 1 : -1)) + NA) % NA)); ink(creases[ci++], pts, .006); }
      // ---- prayer beads on one wrist: a loose loop that hangs and swings
      if (nb) { const s = opt.beads || 'R', wr = J['wr' + s], el = J['el' + s], fa = wr.clone().sub(el).normalize();
        const c = wr.clone().addScaledVector(fa, -.035), bl = robeLag417(t, f => history(f)['wr' + s], 200, 10, 1, .05).multiplyScalar(.6);
        let e1 = down.clone().sub(fa.clone().multiplyScalar(down.dot(fa))); if (e1.lengthSq() < 1e-4) e1 = X.clone(); e1.normalize(); const e2 = fa.clone().cross(e1);
        beads.forEach((b, i) => { const a = 2 * Math.PI * i / nb, sag = .012 * Math.max(0, Math.cos(a)), r = .047;
          b.position.copy(c).addScaledVector(e1, Math.cos(a) * r + sag).addScaledVector(e2, Math.sin(a) * r).addScaledVector(bl, Math.max(0, Math.cos(a)));
          b.position.addScaledVector(down, sag * .6); });
        tassel.position.copy(beads[0].position); tassel.quaternion.setFromUnitVectors(V3(0, 0, 1), down.clone().addScaledVector(bl, 4).normalize().negate()); }
    },
    show(v) { for (const c of creases) c.m.visible = v; for (const m of [torso, skirt, skirtIn, band, innerBand, backBand, belt, knot, ...beads, ...ends.map(e => e.m), ...sleeves.flatMap(x => [x.m, x.mi])]) m.visible = v; if (tassel) tassel.visible = v; },
  };
}
