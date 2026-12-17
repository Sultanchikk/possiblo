// girl_glove: the winter street girl who drops her mitten (monk_crush c03_s016, c03_s019, BIBLE §5 `girl_glove`). Design sheet (STUDIO417):
// role: a sweet girl bundled up for the cold; her mitten slips off, Kirito hands it back with his eyes shut and walks into a lamp post; she
//   says "thank you" to his back with a happy little bow. Silent.
// centre of gravity: compact and bouncy, slightly forward; small quick steps in chunky boots.
// proportions: 0.93 x Kirito's rig; a wide soft round face (.93/.9/.9 of R_HEAD), full cheeks, a small chin; the puffer makes the torso
//   round, so the femininity is carried by the face, the long hair, the slim legs and the hands (the jacket keeps a soft waist).
// silhouette at thumbnail: a KNIT HAT WITH A POM-POM (the pom bounces), LONG WAVY HAIR spilling from under it down the back and over the
//   shoulders, a round quilted puffer, skinny jeans, chunky snow boots with fur cuffs; ice-blue hat + mittens = her one colour accent.
// colour: dark skin; rose-brown hair (its own value) with a pink-cream angel ring; a cream puffer, a dark indigo jean, light grey boots,
//   white fur; the ice-blue knit.
// expression range: big sparkly eyes (teal irises, three highlights), soft thin arched brows, a small rose mouth; eyes normal|wide|half|
//   closed|happy|blank|rage, mouths dash|smile|grin|smirk|o|talk|pout|laugh|zigzag; blush wash.
// garment construction: the hat: a slouchy rib-knit dome, a rolled ribbed brim that dips lower over the ears and the nape, a fluffy pom
//   on a spring; the puffer: horizontal baffles (quilted bulges between stitch lines), a stand-up collar, a centre zip with a pull, puffy
//   baffled sleeves with knit cuffs, a hem band; mittens: knit body + thumb + ribbed cuff; the LEFT mitten is a separate prop.
// material response: matte skin; rib knit with fuzz; satin-ish nylon with a soft sheen in the baffles; denim; fur.
// signature gesture: holding the returned mitten to her chest with both hands + a little bow; walk rhythm: small bouncy steps, the pom
//   and the hair answer every step.
//
// Contract: girlGlove417(id = 'GG', { home, keys, scale }) -> tkActor; a.face = 'eyes, brows, mouth'; a.live = { blink, gaze, browL, browR,
//   open, blush }; girlGloveHead(a) = world head centre.
//   The left mitten: a.glove = null (worn) | 'held' (in her bare left hand, held up) | 'dropped' (on the ground at a.gloveAt, a WORLD point;
//   with a.gloveDrop = { t0, dur } it falls there from her hand: a tumbling arc, pure in t) | 'free' (the scene places it: a.gloveFree =
//   { pos: world V3, quat }); girlGlovePoint(a) = world centre of the mitten (for Kirito's hand / the camera).
//   Poses (home frame): GG_POSE.stand, .drop, .reach, .hold, .bow, .crouch (for the hop: anticipation), .air.
// Include after characters/tartarus417_kit.js, characters/yuna.js, characters/girl417_kit.js.

function girlGloveHead(a) { return a.o.head.getWorldPosition(V3()); }
function girlGlovePoint(a) { a.root.updateMatrixWorld(true); return a.o.mitL.getWorldPosition(V3()); }
const GG0 = { hz: .9, hy: .015, roll: -.03, hr: .06, hyw: 0, LF: [.08, .1], RF: [-.02, -.095], LH: [.17, .07, .93], RH: [.17, -.07, .94], cL: .5, cR: .5, poleL: [-.4, .8, -.6], poleR: [-.4, -.8, -.6], prL: .5, prR: .5, idle: 1, calm: 1 };
const GG_POSE = {
  stand: P(GG0),
  drop: P({ ...GG0, LH: [.12, .2, .78], cL: .2, prL: .2, poleL: [-.4, .9, -.3], hp: .1 }),
  reach: P({ ...GG0, hz: .82, lean: .42, hp: .25, LF: [.16, .11], RF: [-.06, -.1], LH: [.5, .14, .5], cL: .3, prL: -.6, poleL: [-.3, .8, -.6], RH: [.1, -.16, .8], cR: .4 }),
  hold: P({ ...GG0, hr: .12, hp: .04, LH: [.2, .05, 1.13], RH: [.2, -.06, 1.1], cL: .55, cR: .45, prL: -.2, prR: .9, poleL: [-.5, .7, -.7], poleR: [-.5, -.7, -.7] }),
  bow: P({ ...GG0, lean: .32, hp: .22, hr: .05, LH: [.22, .05, 1.0], RH: [.22, -.06, .98], cL: .55, cR: .45, prL: -.2, prR: .9, poleL: [-.5, .7, -.7], poleR: [-.5, -.7, -.7] }),
  crouch: P({ ...GG0, hz: .8, lean: .2, hp: .1, LH: [.05, .2, .8], RH: [.05, -.2, .8], cL: .7, cR: .7 }),
  air: P({ ...GG0, hz: 1.12, lean: -.05, hp: -.08, LFz: .34, RFz: .3, LH: [.08, .3, 1.4], RH: [.08, -.3, 1.42], cL: .3, cR: .3, poleL: [-.3, .9, .2], poleR: [-.3, -.9, .2], stepH: 0 }),
};
function girlGlove417(id = 'GG', opt = {}) {
  const D = { HX: R_HEAD * .93, HY: R_HEAD * .9, HZ: R_HEAD * .9 };
  const a = tkActor((o, mk) => {
    const skin = cel417('#17161d', '#0b0c14', null, 1);
    const hair = cel417('#93606a', '#3a1e24', '#68404a', 1.1), hairIn = cel417('#3a1e24', '#24121a', null, 0), ringM = flatM('#ffdbe4'); hairIn.side = THREE.BackSide;
    const KT = ggKnit(), ice = cel417('#62b6ff', '#1d5a9c', '#3e8fdc', .5, KT), iceD = cel417('#4f9be6', '#164a82', null, .4, KT);
    const fur = cel417('#f8f6f1', '#a9a59e', '#d8d4cc', .3);
    const PF = ggPuff(), puff = cel417('#efe9de', '#8f887b', '#c9c1b3', .9, PF), puffD = cel417('#ddd5c6', '#7a7366', null, .5, PF);
    // ---- head and face
    o.head = gkHead(mk, D, skin, { chin: .2, chinP: 2.2, cheek: .03, crown: 0, chinFwd: .008, chinDrop: 0 });
    gkFaceMesh(o, D, gkFaceMats({ iris: ['#164a5c', '#52bcd4'], lip: '#c4567a', lipHi: '#f4aac0', brow: '#f2e3da' }));
    o.FS = { R: .033, H: 1.3, ex: .066, tilt: -.02, iris: .8, hl: 3, lashW: [.006, .012], wing: [.12, .3], flicks: 3, lower: 2,
      brow: { y: .082, len: .95, thick: .0078, arch: .011, tin: .002 }, nose: 'button', mouthW: .82, lipK: 1.05, my: -.088 };
    o.neck = mk.cap(.15, .032, .03, skin);
    // ---- knit hat: slouchy dome, rolled brim (lower over the ears and nape), pom on a spring
    const brimE = f => lerp(-.18, .54, (1 + Math.cos(f)) / 2) + .06 * Math.cos(2 * f);   // brim elevation by azimuth (front high, ears and nape low)
    const HH = [D.HX * 1.17, D.HY * 1.19, D.HZ * 1.2];
    o.hat = gkCap(mk, ice, HH, (nx, ny, nz) => Math.sin(brimE(Math.atan2(ny, nx))) - nz + .02,
      (x, y, z, nx, ny, nz) => { const rib = 1 + .012 * Math.cos(Math.atan2(ny, nx) * 28); return [x * rib * (1 + .14 * Math.max(0, -nx) * Math.max(0, nz)), y * rib, z * (1 + .1 * Math.max(0, nz) ** 2)]; }, [72, 46], .1);
    o.head.add(o.hat); o.hat.position.set(-.008, 0, .008);
    { const pts = []; for (let i = 0; i <= 64; i++) { const f = i / 64 * 2 * Math.PI, e = brimE(f) + .03, s = 1.2; pts.push(V3(D.HX * s * Math.cos(e) * Math.cos(f) - .006, D.HY * s * Math.cos(e) * Math.sin(f), D.HZ * s * Math.sin(e) + .006)); }
      const brim = yuTube(mk, iceD, 130, 10, (u, an) => { const r = .024 * (1 + .1 * Math.cos(u * 130 * Math.PI)); return [r, r * 1.25]; }, .6); o.head.add(brim.mesh); brim.update(pts); o.brim = brim; }
    o.pom = mk.oval(.05, .05, .048, fur, .6, (x, y, z) => { const k = 1 + .09 * Math.sin(x * 140) * Math.sin(y * 130) * Math.sin(z * 150); return [x * k, y * k, z * k]; }, [0, 0, 0], 28, 18);
    o.pomS = mk.cap(.02, .012, .012, iceD, .3);
    // ---- hair: wispy bangs under the brim, a long wavy curtain from under the hat, two wavy front locks over the shoulders
    for (const [f0, f1, e1, w] of [[.08, -.08, .3, .06], [.32, .42, .27, .056], [-.26, -.4, .27, .056], [.55, .7, .2, .05], [-.5, -.68, .2, .05]]) o.head.add(gkLock(mk, hair, D, f0, .66, f1, e1, w, .006, 0, 1.07, .45, .1));
    o.ring = gkRing(o.head, [D.HX * 1.1, D.HY * 1.1, D.HZ * 1.1], ringM, [[1.35, 1.9], [-1.9, -1.35]], -.05, .01, 1.0);
    const CC = 21, CR = 14;
    o.curtain = gkSheet(mk, hair, hairIn, CC, CR, .75);
    o.curtainHem = yuTube(mk, hair, CC * 2, 8, u => { const r = .012 * Math.min(1, Math.sin(Math.PI * u) * 3); return [Math.max(.002, r), Math.max(.002, r)]; }, .55);
    o.front = [0, 1].map(() => yuTube(mk, hair, 48, 10, u => { const r = Math.max(.003, (.03 + .008 * Math.sin(u * 9)) * (1 - u) ** .55); return [r, r * .7]; }, .55));
    // ---- puffer: baffled body, collar, zip, hem; puffy sleeves; knit cuffs
    o.chest = gkTorso(mk, puff, { waist: .55, bust: .8, scale: [1.3, 1.24, 1.0] });
    for (const z of [-.15, -.05, .05, .15]) { const sz = gkTorsoShape({ waist: .55, bust: .8 })(.09, .1175, z), q = mk.torus(1, .0055, puffD, .25); o.chest.add(q); q.position.z = z; q.scale.set(sz[0] * 1.3 * 1.04, sz[1] * 1.24 * 1.04, 1); }   // baffle stitch lines
    o.collar = mk.tube(.075, .08, .085, puffD, .7, 32); o.chest.add(o.collar); o.collar.position.set(.005, 0, .205); o.collar.scale.set(1.15, 1.25, 1);
    o.zip = mk.rbox(.008, .012, .48, .003, cel417('#56565e', '#1e1e22', null, .6), .3); o.chest.add(o.zip); o.zip.position.set(gkTorsoFront({ waist: .55, bust: .8, scale: [1.3] }, 0) * 1.05 + .004, 0, .03);
    o.pull = mk.rbox(.006, .012, .03, .003, cel417('#c9ccd2', '#5f636b', null, 1), .3); o.chest.add(o.pull); o.pull.position.set(gkTorsoFront({ waist: .55, bust: .8, scale: [1.3] }, .16) * 1.05 + .012, 0, .16);
    o.phem = mk.torus(.115, .02, puffD, .45); o.chest.add(o.phem); o.phem.position.z = -.235; o.phem.scale.set(1.0, 1.15, 1);
    o.pelvis = mk.oval(.112, .146, .11, cel417('#2c3a5e', '#0d1224', '#1c2742', .5), .8, (x, y, z) => [x * (1 + .06 * Math.max(0, -x / .112)), y * (1 - .1 * Math.max(0, z / .11)), z]);
    const DN = tkFabric('#2c3a5e', 9911, { stains: 4, fade: 10, seams: [256] }), jean = cel417('#33426a', '#0f1528', '#222d4c', .5, DN);
    const boot = cel417('#c9cbd0', '#5f6168', '#9a9ca3', .6), sole = cel417('#3a3a40', '#121214', null, .3);
    for (const s of ['L', 'R']) {
      o['shp' + s] = mk.oval(.075, .075, .066, puff, .7);
      o['ua' + s] = mk.cap(.28, .068, .062, puff); o['fa' + s] = mk.cap(.24, .062, .054, puff);
      for (const [k, z] of [['ua', .1], ['ua', .19], ['fa', .08], ['fa', .16]]) { const b = mk.torus(k === 'ua' ? .064 : .058, .006, puffD, .3); o[k + s].add(b); b.position.z = z; }
      o['cuf' + s] = mk.torus(.035, .012, ice, .4);
      gkHands(o, mk, s, skin);
      // mitten worn on the hand (knit body + thumb + cuff); the left one also exists as a free prop (o.mitL)
      o['mit' + s] = ggMitten(mk, ice, iceD); o['mit' + s].visible = true;
      o['tg' + s] = mk.cap(.4, .064, .048, jean); o['sh' + s] = mk.cap(.28, .046, .04, jean);
      o['bt' + s] = mk.cap(.15, .056, .058, boot); o['fur' + s] = mk.torus(.06, .022, fur, .45);
      o['ft' + s] = mk.oval(.122, .056, .05, boot, .85, (x, y, z) => [x, y * (1 - .15 * Math.max(0, x / .122)), z < 0 ? z * .6 : z * (1 - .4 * Math.max(0, x / .122))], [.05, 0, -.02]);
      const so = mk.rbox(.26, .12, .03, .012, sole, .5); o['ft' + s].add(so); so.position.set(.05, 0, -.052);
      for (let k = 0; k < 3; k++) { const la = mk.rbox(.008, .05, .007, .003, cel417('#7d7f86', '#33353a', null, 0), .2); o['ft' + s].add(la); la.position.set(.07 + k * .022, 0, .02 - k * .007); la.rotation.y = .45; }
    }
    o.mitL.userData.prop = true;
    // ---------------------------------------------------------------- per frame
    const handBits = s => ['gl', 'th', 'th2', 'f0a', 'f0b', 'f1a', 'f1b', 'f2a', 'f2b', 'f3a', 'f3b'].map(k => o[k + s]);
    return (J, t) => {
      gkFeminine(J, .016);
      a._t = t;
      const lv = a.live || {}, H = gkHistory(a, J, t);
      place(o.head, J.hc, J.Mh);
      gkFace(o.face, o.FS, a.face || 'normal, level, smile', lv);
      segPlace(o.neck, J.neck.clone().sub(ap(J.Mc, 0, 0, .04)), J.hc.clone().add(ap(J.Mh, 0, 0, -D.HZ * .55)));
      place(o.chest, J.hip.clone().add(ap(J.Mc, 0, 0, .245)), J.Mc);
      place(o.pelvis, J.hip, J.Mp);
      // pom on a spring
      const pomX = gkSim(H, { anchor: Jh => gkHpt(Jh, -.03, 0, HH[2] * 1.06), frame: Jh => Jh.Mh, rest: [V3(-.25, 0, 1).normalize()], seg: .045, k0: 220, k1: 220, c: 7, g: [0], lim: .9, cols: Jh => [{ k: 's', c: Jh.hc, r: HH[2] * 1.05 }] })[1];
      o.pom.position.copy(pomX); o.pom.quaternion.setFromRotationMatrix(J.Mh); segPlace(o.pomS, gkHpt(J, -.03, 0, HH[2] * 1.03), pomX);
      // long wavy curtain under the brim
      const cols = Jh => [{ k: 's', c: Jh.hc, r: D.HY * 1.12 }, { k: 'c', a: Jh.hip.clone().add(ap(Jh.Mc, -.02, 0, .15)), b: Jh.neck.clone().add(ap(Jh.Mc, -.03, 0, -.1)), r: .165 }, { k: 's', c: Jh.shL.clone().add(ap(Jh.Mc, 0, 0, -.02)), r: .085 }, { k: 's', c: Jh.shR.clone().add(ap(Jh.Mc, 0, 0, -.02)), r: .085 }, { k: 'c', a: Jh.neck.clone().add(ap(Jh.Mc, 0, 0, -.06)), b: Jh.hc.clone().add(ap(Jh.Mh, 0, 0, -.15)), r: .06 }];
      const grid = gkCurtain(H, { an0: 1.32, an1: 2 * Math.PI - 1.32, cols: CC, rows: CR,
        anchor: (Jh, an) => { const e = brimE(an) - .02, s = 1.12; return gkHpt(Jh, D.HX * s * Math.cos(e) * Math.cos(an) - .006, D.HY * s * Math.cos(e) * Math.sin(an), D.HZ * s * Math.sin(e)); },
        rest: an => { const rr = V3(Math.cos(an), Math.sin(an), 0), back = Math.max(0, -Math.cos(an)); return [.3, -.3 * back, .1, .15, .05, 0].map(k => rr.clone().multiplyScalar(k).add(V3(0, 0, -1)).normalize()); },
        segOf: (an, c) => .074 * (1 + .1 * Math.sin(c * 1.9) + .08 * Math.max(0, -Math.cos(an))), k0: 260, k1: 90, c: 12, g: [.05, .2, .35, .45, .55, .6], lim: .55, colliders: cols });
      grid.forEach((col, c) => col.forEach((p, r) => { if (r < 2) return; const an = lerp(1.32, 2 * Math.PI - 1.32, c / (CC - 1)), rr = ap(J.Mh, Math.cos(an), Math.sin(an), 0); rr.z = 0; d0(rr);
        p.addScaledVector(rr, .014 * Math.sin(r * 1.35 + c * .5) * Math.min(1, (r - 1) / 3)); }));   // the waves
      o.curtain.update(grid); o.curtainHem.update(grid.map(c => c[CR - 1]));
      o.front.forEach((fr, k) => { const sd = k ? -1 : 1, an = sd * 1.2, e = brimE(an) - .05;
        const x = gkSim(H, { anchor: Jh => gkHpt(Jh, D.HX * 1.12 * Math.cos(e) * Math.cos(an), D.HY * 1.12 * Math.cos(e) * Math.sin(an), D.HZ * 1.12 * Math.sin(e)), frame: Jh => Jh.Mh,
          rest: [V3(.1, sd * .45, -1), V3(.35, sd * .2, -1), V3(.45, sd * .05, -1), V3(.25, 0, -1), V3(.1, 0, -1), V3(0, 0, -1)].map(q => q.normalize()), seg: .066, k0: 260, k1: 100, c: 12, g: [0, .2, .35, .45, .55, .6], lim: .6, cols });
        fr.update(gkCork(x, 48, 2.3, .016, k * 2)); });
      // limbs
      for (const [s, sd] of [['L', 1], ['R', -1]]) {
        const sh = J['sh' + s], el = J['el' + s], wr = J['wr' + s], d = d0(wr.clone().sub(el));
        place(o['shp' + s], sh.clone().add(ap(J.Mc, -.005, -sd * .008, -.01)), J.Mc);
        segPlace(o['ua' + s], sh, el); segPlace(o['fa' + s], el, wr.clone().addScaledVector(d, -.02));
        o['cuf' + s].position.copy(wr.clone().addScaledVector(d, -.02)); o['cuf' + s].quaternion.setFromUnitVectors(ZUP, d);
        poseHand(o, s, sd, J, d);
        const worn = !(s === 'L' && a.glove);
        for (const m of handBits(s)) m.visible = !worn;
        if (worn) { const P0 = gkPalm(o, s); place(o['mit' + s], P0.p.clone().addScaledVector(P0.X, .012), new THREE.Matrix4().makeBasis(P0.X, P0.Y, P0.Z)); }
        segPlace(o['tg' + s], J['hj' + s], J['kn' + s]);
        const shin = d0(J['an' + s].clone().sub(J['kn' + s]));
        segPlace(o['sh' + s], J['kn' + s], J['an' + s].clone().addScaledVector(shin, -.012));
        segPlace(o['bt' + s], J['an' + s].clone().addScaledVector(shin, -.15), J['an' + s]); o['fur' + s].position.copy(J['an' + s].clone().addScaledVector(shin, -.15)); o['fur' + s].quaternion.setFromUnitVectors(ZUP, shin);
        place(o['ft' + s], J['an' + s].clone().add(V3(0, 0, -.022)), tkFeetBasis(J));
      }
      // the left mitten as a prop
      if (a.glove === 'held') { const P0 = gkPalm(o, 'L'), pos = P0.p.clone().addScaledVector(P0.X, .045).addScaledVector(P0.Z, -.03);
        place(o.mitL, pos, new THREE.Matrix4().makeBasis(P0.Y.clone().negate(), P0.X, P0.Z)); o.mitL.scale.set(1, 1, 1); }
      else if (a.glove === 'dropped' || a.glove === 'free') {
        const toL = w => a.root.worldToLocal(w.clone());
        let pos, M4;
        if (a.glove === 'free' && a.gloveFree) { pos = toL(a.gloveFree.pos); M4 = new THREE.Matrix4().makeRotationFromQuaternion(a.gloveFree.quat || new THREE.Quaternion()); }
        else { const rest = toL(a.gloveAt || a.root.localToWorld(V3(.35, .15, 0))); rest.z = .016; const flat = mul(Rz(.7), Ry(Math.PI / 2), Rz(.3));
          const dr = a.gloveDrop; let u = 1, start = rest;
          if (dr) { u = clamp((t - dr.t0) / (dr.dur || .45), 0, 1); const Jd = rig(a.id, dr.t0); start = Jd.wrL.clone().add(ap(Jd.Mc, 0, 0, -.06)); }
          if (u < 1) { const e = u * u; pos = start.clone().lerp(rest, e); pos.z = lerp(start.z, rest.z, e) + .05 * Math.sin(Math.PI * u); pos.x += .02 * Math.sin(u * 9);   // gravity (ease-in), a flutter
            M4 = mul(Rz(.7 * u + 1.2 * u * u), Ry(Math.PI / 2 * e), Rx(Math.sin(u * 7) * .4)); }
          else { const sq = 1 + .12 * Math.exp(-(t - (dr ? dr.t0 + (dr.dur || .45) : 0)) * 14) * (dr ? 1 : 0); pos = rest; M4 = flat; o.mitL.scale.set(1, 1, 1 / sq); } }
        place(o.mitL, pos, M4);
      }
      return J;
    };
  }, { id, home: opt.home, keys: opt.keys, scale: opt.scale ?? .93 });
  a.face = 'normal, level, smile'; a.live = {}; a.glove = null; a.gloveAt = null; a.gloveDrop = null; a.gloveFree = null;
  if (!opt.keys) KEYS[id] = [[0, GG_POSE.stand]];
  return a;
}
// a knit mitten: body (fingers together), thumb, ribbed cuff; local X along the fingers, Z = back of the hand
function ggMitten(mk, mat, matD) {
  const g = new THREE.Group(); scene.add(g);
  const body = mk.oval(.06, .043, .028, mat, .6, (x, y, z) => [x, y * (1 - .25 * Math.max(0, x / .06) ** 2), z * (1 - .2 * Math.max(0, -z / .028))], [.035, 0, 0]); g.add(body);
  const th = mk.cap(.05, .016, .013, mat, .5); g.add(th); th.position.set(.0, .036, -.008); th.quaternion.setFromUnitVectors(ZUP, V3(.75, .55, -.2).normalize());
  const cuff = mk.cap(.04, .036, .034, matD, .5); g.add(cuff); cuff.position.set(-.045, 0, 0); cuff.quaternion.setFromUnitVectors(ZUP, V3(1, 0, 0));
  const flake = mk.oval(.012, .012, .002, cel417('#ffffff', '#c9d6e6', null, 0), .2, (x, y, z) => { const an = Math.atan2(y, x), k = .55 + .45 * Math.cos(3 * an) ** 2; return [x * k, y * k, z]; }); g.add(flake); flake.position.set(.03, 0, .027);   // a little white snowflake knit on the back
  return g;
}
let GG_KNIT = null, GG_PUFF = null;
function ggKnit() { return GG_KNIT || (GG_KNIT = texCanvas(256, 256, (c, w, h) => { c.fillStyle = '#efefef'; c.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 10) for (let y = 0; y < h; y += 8) { c.strokeStyle = 'rgba(0,0,0,.2)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 1, y); c.lineTo(x + 5, y + 7); c.lineTo(x + 9, y); c.stroke(); }
  for (let i = 0; i < 200; i++) { c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect((i * 37) % w, (i * 53) % h, 2, 1); } })); }
function ggPuff() { return GG_PUFF || (GG_PUFF = texCanvas(512, 512, (c, w, h) => { c.fillStyle = '#f0f0f0'; c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 2) { c.fillStyle = 'rgba(0,0,0,.02)'; c.fillRect(0, y, w, 1); }
  for (let k = 0; k < 40; k++) { const x = (k * 97) % w, y = (k * 61) % h, g2 = c.createRadialGradient(x, y, 0, x, y, 40); g2.addColorStop(0, 'rgba(255,255,255,.18)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); } })); }   // nylon sheen; the baffle seams are the stitch rings
