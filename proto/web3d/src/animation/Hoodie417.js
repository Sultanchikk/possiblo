// Hoodie417: Kirito's approved plain purple hoodie as a live garment on the 417 body (and the tiny one of little Kirito). Lead, monk_crush c02.
// Plan (docs/MODULE_RULES.md, new module; reuses robeLag417 / robeGrid417 / robeSet417 / robeFabric417 from src/animation/Robe417.js):
//  a) torso = elliptical rings along the chest frame Mc from a ribbed hem band (hips) to the neck, a soft blousing just above the rib;
//     fitted sleeves = rings shoulder -> elbow -> wrist with stacked folds at the elbow bend and above the ribbed cuff; the hood lies folded
//     behind the neck (a lagged shell), two drawstrings with aglets hang from the collar as spring chains; a kangaroo pocket on the belly;
//     every lag is the damped spring of robeLag417 over the pose history (pure in t: seeks and parallel renders agree).
//  b) only this garment's meshes change; actor417's shirt box, sleeves and cropped trousers are hidden by the caller (kirito_outfits417.js).
//  c) vertices never enter the forearm/upper-arm capsules (pushed out radially); no joint is moved, so no foot slide; springs, not lerps.
function hoodie417(ch, opt = {}) {
  const seed = opt.seed ?? 4171, tex = robeFabric417(seed, '#e4e0ea'); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(2, 2);
  const cloth = cel417(opt.base || '#7448b0', opt.shade || '#2f1b52', opt.mid || '#533486', .55, tex);
  const rib = cel417(opt.rib || '#663e9e', '#28173f', null, .4), inside = cel417('#3a2160', '#170b29', null, .2); inside.side = THREE.BackSide;
  const string = cel417('#f1ecf6', '#9a92a8', null, .3), aglet = cel417('#d9d6de', '#5b5866', null, .6);
  const ol = anime.outline, NA = 44, NT = 16, SA = 24, SR = 20;
  const mk = (g, m, w = 1) => { const x = M(g, m, ol * w); x.frustumCulled = false; for (const c of x.children) c.frustumCulled = false; return x; };
  const torsoG = robeGrid417(NT, NA), torso = mk(torsoG, cloth);
  const hemG = robeGrid417(3, NA), hem = mk(hemG, rib, .7);
  const sleeves = ['L', 'R'].map(s => { const g = robeGrid417(SR, SA), m = mk(g, cloth), cg = robeGrid417(3, SA), cuff = mk(cg, rib, .6); return { s, g, m, cg, cuff }; });
  const hoodG = robeGrid417(14, 16), hood = mk(hoodG, cloth), hoodIn = new THREE.Mesh(hoodG, inside); scene.add(hoodIn); hoodIn.frustumCulled = false;
  const pocketG = robeGrid417(6, 2, false), pocket = mk(pocketG, cloth, .6);
  const strings = [0, 1].map(() => { const g = robeGrid417(8, 6); return { g, m: mk(g, string, .4), a: M(geo(...capsuleGeo(.03, .007, .006)), aglet, ol * .3) }; });
  const creaseM = new THREE.MeshBasicMaterial({ color: opt.creaseInk || 0x24123e, transparent: true, opacity: .75, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide });
  const creases = Array.from({ length: 12 }, () => { const g = robeGrid417(10, 2, false), m = new THREE.Mesh(g, creaseM); m.frustumCulled = false; scene.add(m); return { g, m }; });
  const ss3 = u => u * u * (3 - 2 * u), cl = (x, a, b) => Math.max(a, Math.min(b, x)), bell = x => Math.exp(-x * x), down = V3(0, 0, -1);
  // section (q: 0 hem .. 1 neck): front-back half depth, half width (a loose, boxy hoodie)
  const prof = [[0, .122, .158], [.1, .132, .168], [.35, .138, .174], [.6, .142, .18], [.8, .122, .2], [.92, .088, .15], [1, .062, .07]];
  const profAt = q => { for (let i = 1; i < prof.length; i++) if (q <= prof[i][0]) { const [q0, a0, b0] = prof[i - 1], [q1, a1, b1] = prof[i], u = ss3((q - q0) / (q1 - q0)); return [lerp(a0, a1, u), lerp(b0, b1, u)]; } return [prof[6][1], prof[6][2]]; };
  const all = [torso, hem, hood, hoodIn, pocket, ...sleeves.flatMap(x => [x.m, x.cuff]), ...strings.flatMap(x => [x.m, x.a]), ...creases.map(c => c.m)];
  return {
    parts: all,
    show(v) { for (const m of all) m.visible = v; },
    update(J, t, history) {
      const H = J.hip, X = ap(J.Mc, 1, 0, 0), Y = ap(J.Mc, 0, 1, 0), Z = ap(J.Mc, 0, 0, 1);
      const z0 = .03, zn = .49, lagH = robeLag417(t, f => history(f).hip, 110, 10).multiplyScalar(.35);
      const tPt = (q, a, off = 0) => { const [rx, ry] = profAt(q), bl = .012 * bell((q - .12) / .05), wob = .003 * Math.sin(5 * a + 4 * q + t * .8) * (1 - q);
        const c = H.clone().addScaledVector(Z, z0 + (zn - z0) * q); return c.addScaledVector(X, Math.cos(a) * (rx + bl + wob + off)).addScaledVector(Y, Math.sin(a) * (ry + bl + wob + off)); };
      robeSet417(torsoG, put => { for (let i = 0; i <= NT; i++) { const q = i / NT; for (let k = 0; k < NA; k++) { const p = tPt(q, 2 * Math.PI * k / NA); if (q < .25) p.addScaledVector(lagH, (.25 - q) * 2); put(i * NA + k, p); } } });
      robeSet417(hemG, put => { for (let i = 0; i <= 3; i++) for (let k = 0; k < NA; k++) { const a = 2 * Math.PI * k / NA, p = tPt(0, a, -.006 + .004 * (i === 1 || i === 2)); p.addScaledVector(Z, -.045 + .015 * i).addScaledVector(lagH, .5); put(i * NA + k, p); } });
      // sleeves: fitted, folds at the elbow and above the cuff; a little lag at the wrist
      for (const { s, g, cg } of sleeves) {
        const sd = s === 'L' ? 1 : -1, sh = J['sh' + s].clone().addScaledVector(Y, -sd * .03).addScaledVector(Z, .012), el = J['el' + s], wr = J['wr' + s];
        const ua = el.clone().sub(sh), fa = wr.clone().sub(el), bend = cl(1 - ua.clone().normalize().dot(fa.clone().normalize()), 0, 1.6);
        const lagW = robeLag417(t, f => history(f)['wr' + s], 160, 12).multiplyScalar(.35), cuffP = wr.clone().addScaledVector(fa.clone().normalize(), -.035);
        const path = u => u < .5 ? sh.clone().lerp(el, u / .5) : el.clone().lerp(cuffP, (u - .5) / .5);
        const ring = (q, rad, put, base, phase = 0) => { const c = path(q), T = path(Math.min(1, q + .02)).sub(path(Math.max(0, q - .02))).normalize();
          let u1 = down.clone().sub(T.clone().multiplyScalar(down.dot(T))); if (u1.lengthSq() < 1e-4) u1 = X.clone().sub(T.clone().multiplyScalar(X.dot(T))); u1.normalize(); const u2 = T.clone().cross(u1);
          for (let k = 0; k < SA; k++) { const a = 2 * Math.PI * k / SA, r = rad(a); put(base + k, c.clone().addScaledVector(u1, Math.cos(a) * r).addScaledVector(u2, Math.sin(a) * r).addScaledVector(lagW, q * q)); } };
        robeSet417(g, put => { for (let i = 0; i <= SR; i++) { const q = i / SR;
          const fold = .008 * bell((q - .5) / .06) * (.4 + bend) + .006 * bell((q - .9) / .05) + .003 * bell((q - .42) / .04) * bend;
          ring(q, a => lerp(.074, .058, q) + .006 * Math.sin(3 * a + q * 9) * bell((q - .5) / .12) * bend + fold + (q < .08 ? .006 : 0), put, i * SA); } });
        robeSet417(cg, put => { for (let i = 0; i <= 3; i++) ring(1, a => .05 + .004 * (i === 1 || i === 2), (j, p) => put(j, p.addScaledVector(fa.clone().normalize(), .012 * i)), i * SA); });
      }
      // hood: a folded shell behind the neck (from the left collar round the back to the right collar), heavy, lags behind the head moves
      const lagN = robeLag417(t, f => history(f).neck, 80, 7, 1, .12).multiplyScalar(.6);
      robeSet417(hoodG, put => { for (let i = 0; i <= 14; i++) { const u = i / 14, a = lerp(.95, 2 * Math.PI - .95, u), back = Math.sin(Math.PI * u);
        const base = tPt(.95, a, .012), out = base.clone().sub(H.clone().addScaledVector(Z, zn - .02)); out.addScaledVector(Z, -out.dot(Z)).normalize();
        for (let k = 0; k < 16; k++) { const b = 2 * Math.PI * k / 16, rr = .035 + .045 * back, hh = .03 + .05 * back;
          const p = base.clone().addScaledVector(out, (Math.cos(b) * .5 + .5) * rr).addScaledVector(Z, Math.sin(b) * hh - .045 * back).addScaledVector(lagN, back);
          put(i * 16 + k, p); } } });
      // kangaroo pocket on the belly, raised a few millimetres
      robeSet417(pocketG, put => { for (let i = 0; i <= 6; i++) { const q = lerp(.1, .4, i / 6), w = lerp(.62, .4, i / 6) * (i === 6 ? .95 : 1);
        put(i * 2, tPt(q, -w, .006)); put(i * 2 + 1, tPt(q, w, .006)); } });
      // drawstrings: spring chains from the collar
      const sl = robeLag417(t, f => history(f).neck, 70, 5, 1, .1);
      strings.forEach(({ g, a }, e) => { const sd = e ? -1 : 1, top = tPt(.96, sd * .32, .01); let last = top;
        robeSet417(g, put => { for (let i = 0; i <= 8; i++) { const u = i / 8, c = top.clone().addScaledVector(down, .17 * u).addScaledVector(X, .03 * u).addScaledVector(sl, u * u * 1.4);
          const n = c.clone().sub(H.clone().addScaledVector(Z, zn * .7)); n.addScaledVector(Z, -n.dot(Z)); const d = Math.sqrt(n.dot(n)), rr = profAt(.75)[0] + .012; if (d < rr && d > 1e-5) c.addScaledVector(n, (rr - d) / d);
          for (let k = 0; k < 6; k++) { const b = 2 * Math.PI * k / 6; put(i * 6 + k, c.clone().addScaledVector(X, Math.cos(b) * .004).addScaledVector(Y, Math.sin(b) * .004)); } last = c; } });
        a.position.copy(last); a.quaternion.setFromUnitVectors(V3(0, 0, 1), down.clone().negate()); });
      // ink creases: armpit drag, side folds, the pocket seam shadow
      const ink = (c, pts, wd) => robeSet417(c.g, put => { const n = pts.length - 1; for (let i = 0; i <= 10; i++) { const f = i / 10 * n, k = Math.min(n - 1, Math.floor(f)), p = pts[k].clone().lerp(pts[k + 1], f - k);
        const nx = pts[k + 1].clone().sub(pts[k]).normalize(), out = p.clone().sub(H); out.z *= .3; out.normalize(); const sd2 = nx.clone().cross(out).normalize(), ww = wd * Math.sin(Math.PI * (.08 + .84 * i / 10)) ** .6;
        put(i * 2, p.clone().addScaledVector(sd2, -ww / 2).addScaledVector(out, .003)); put(i * 2 + 1, p.clone().addScaledVector(sd2, ww / 2).addScaledVector(out, .003)); } });
      let ci = 0; const tor = (q, a) => tPt(q, a, .002);
      for (const sd of [1, -1]) { const s = sd > 0 ? 'L' : 'R', k = cl((J['el' + s].z - J['sh' + s].z + .2) * 2.5, 0, 1);
        ink(creases[ci++], [tor(.82, sd * 1.4), tor(.64, sd * (1 + .15 * k)), tor(.48 - .08 * k, sd * .72)], .006 + .003 * k);
        ink(creases[ci++], [tor(.7, sd * 1.6), tor(.45, sd * 1.45), tor(.22, sd * 1.35)], .005);
        ink(creases[ci++], [tor(.2, sd * 2.2), tor(.12, sd * 2.35), tor(.05, sd * 2.45)], .005);
        ink(creases[ci++], [tor(.42, sd * .62), tor(.26, sd * .64), tor(.11, sd * .6)], .004); }
      for (; ci < creases.length; ci++) creases[ci].m.visible = false;
    },
  };
}
