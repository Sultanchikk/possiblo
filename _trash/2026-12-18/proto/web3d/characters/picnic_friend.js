// characters/picnic_friend.js: the friends laughing on a picnic blanket (tartarus c11 s021, n = 4). Original build on the 417 rig (earthkit417).
// Design sheet (one role, four seeded builds; each seed is a whole person with its own head, hair, garment cut, accent and gesture)
// - Role: an ordinary friendship in the sun; he glances at them a little longer than needed. They never look at him; they look at each other.
// - Centre of gravity: low on the blanket, weight back on the hands or forward over the knees; when they laugh it all goes back and up.
// - Seed 0 (the laugher): 0.95 x Kirito; a round, slightly wide head; a long braid over her LEFT shoulder; a BURGUNDY beret (accent)
//   tipped to her right; an oversized cream cable sweater with a big rolled collar; wide brown corduroy trousers; tan ankle boots.
//   Gesture: throws her head back, a hand flat on her chest (PICNIC_POSES.laugh).
// - Seed 1 (the waver): 1.02 x Kirito; a tall flat-topped head with a short curly crop, round glasses and a short beard; an open
//   green/navy check flannel overshirt over a MUSTARD tee (accent); jeans; grey sneakers; only the LEFT sleeve rolled.
//   Gesture: the big overhead wave (picnicWaveKeys).
// - Seed 2 (the clapper): 0.92 x Kirito; a small narrow head with a blunt bob and straight bangs; an olive quilted vest over a cream/rust
//   striped long sleeve; black leggings, white sneakers; ONE cobalt earring on her right (accent). Gesture: claps twice (PICNIC_POSES.clap).
// - Seed 3 (the big one): 1.07 x Kirito; a wide flat head, shaved sides and a small top knot; a stone denim jacket with a cream fleece
//   collar over a grey hoodie (the hood out at the back); cropped dark trousers with PINK socks (accent). Gesture: slaps his knee.
// - Silhouettes at thumbnail size: beret + braid / tall head + glasses / bob helmet / top knot on a wide head; never two alike.
// - Expression range: the role's own laugh (an open D with a band of upper teeth, eyes squeezed into arcs), a warm smile, a surprised o.
// - Material response: knit (speck, cable ribs), flannel check, quilting rings, denim weave, fleece speck.
// - Walk rhythm (when they stand): relaxed and loose, a swing in the arms.
// Contract: picnicFriend417(who = 'PF', seed = 0) -> EK person { who, o, root, s, poseVisual(J, t) }; ch.faceAt = t => FaceActing417 sample.
//   The shot table's face 'happy, raised, teeth' draws this role's laugh (never the anger mouth); ch.laugh = 0..1 | t => 0..1 forces it.
//   Poses (rig units, hip height hz ~ .27 on the ground): PICNIC_POSES.sit (hugging the knees), .lean (back on the hands), .laugh, .clap,
//   .slap, .wave; picnicWaveKeys(K, t0, n, base) appends n wave swings; picnicBlanket417(w, d) -> THREE.Group (a sage/cream check blanket,
//   one corner folded, top at z = .012).
const PICNIC_POSES = (() => {
  const sit = { hz: .27, lean: -.04, hp: .04, twist: 0, roll: 0, hx: 0, hy: 0, LF: [.5, .13], RF: [.46, -.13], LH: [.33, .16, 1.04], RH: [.31, -.16, 1.04], cL: .35, cR: .35, idle: 1, stepH: 0, poleL: [-.4, .8, -.6], poleR: [-.4, -.8, -.6] };
  return {
    sit,
    lean: Object.assign({}, sit, { lean: -.22, LF: [.56, .14], RF: [.5, -.16], LH: [-.24, .26, .66], RH: [-.24, -.26, .66], cL: .05, cR: .05, poleL: [.6, 1, 0], poleR: [.6, -1, 0] }),
    laugh: Object.assign({}, sit, { lean: -.24, hp: -.16, LH: [-.22, .27, .68], cL: .05, RH: [.16, -.03, 1.12], cR: .15, prR: .4, poleL: [.6, 1, 0] }),
    clap: Object.assign({}, sit, { lean: .06, hp: .06, LH: [.34, .02, 1.17], RH: [.34, -.02, 1.17], cL: .1, cR: .1, prL: -1.4, prR: -1.4 }),
    slap: Object.assign({}, sit, { lean: -.18, hp: -.2, RH: [.34, -.16, .98], cR: .05, LH: [-.24, .26, .66], cL: .05, poleL: [.6, 1, 0] }),
    wave: Object.assign({}, sit, { lean: -.12, hp: -.06, LH: [-.24, .26, .66], cL: .05, RH: [.08, -.3, 1.62], cR: 0, poleL: [.6, 1, 0], poleR: [-.3, -1, -.2] }),
  };
})();
function picnicWaveKeys(K, t0, n, base = {}) {
  for (let i = 0; i < n; i++) { const s = i % 2 ? 1 : -1;
    K.push([t0 + i * .22, P(Object.assign({}, PICNIC_POSES.wave, { RH: [.1, -.3 + s * .1, 1.6 + (s > 0 ? .02 : 0)], hyw: s * .04 }, base)), 'io']); }
  return t0 + n * .22;
}
function picnicBlanket417(w = 1.6, d = 1.3) {
  const g = new THREE.Group(), tex = texCanvas(256, 256, (c, W, H) => { c.fillStyle = '#e8dfc6'; c.fillRect(0, 0, W, H);
    c.globalAlpha = .55; c.fillStyle = '#7d9a72'; for (let i = 0; i < W; i += 64) { c.fillRect(i, 0, 32, H); c.fillRect(0, i, W, 32); } c.globalAlpha = 1;
    c.strokeStyle = 'rgba(60,50,30,.25)'; c.lineWidth = 2; c.strokeRect(6, 6, W - 12, H - 12); });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(w / .8, d / .8);
  const m = cel417('#ffffff', '#9a9a8a', null, 0, tex);
  const sh = new THREE.Shape([[-w / 2, -d / 2], [w / 2 - .28, -d / 2], [w / 2, -d / 2 + .28], [w / 2, d / 2], [-w / 2, d / 2]].map(([a, b]) => new THREE.Vector2(a, b)));
  const top = M(new THREE.ExtrudeGeometry(sh, { depth: .012, bevelEnabled: false }), m, anime.outline * .35); top.receiveShadow = true; g.add(top);
  const fold = M(new THREE.ExtrudeGeometry(new THREE.Shape([[w / 2 - .28, -d / 2], [w / 2, -d / 2 + .28], [w / 2 - .28, -d / 2 + .28]].map(([a, b]) => new THREE.Vector2(a, b))), { depth: .008, bevelEnabled: false }), cel417('#d4c9ac', '#8a8270'), anime.outline * .35);
  fold.position.z = .012; g.add(fold);
  return g;
}
function picnicFriend417(who = 'PF', seed = 0) {
  const C = EK.C, cloth = EK.cloth, v = ((seed % 4) + 4) % 4; let CH = null;
  const hairM = C('#161214', '#050405', '#0e0b0c', .6);
  const looks = [
    { s: .95, sc: [1.04, 1.02, .95], top: C('#ebe2cc', '#968a70', '#c4b89c', .5, cloth('cable', '#ffffff', { weave: 1, rep: [5, 5], speck: 1800, seed: 2101 })),
      pants: C('#6a4a30', '#2a1a0c', '#4e3420', .45, cloth('pcord', '#ffffff', { pin: '#000', rep: [6, 6], seed: 2102 })), pantR: [.1, .1, .098, .094],
      shoe: C('#a8743e', '#4a2c10', '#7a5228', .7), chest: [.27, .4, .52, .12, .12], sleeveR: .102, cuff: C('#d8ccb0', '#887c60') },
    { s: 1.02, sc: [.98, .96, 1.06], top: C('#3e5a46', '#142218', '#2c4232', .5, cloth('flannel', '#ffffff', { check: '#1a2240', rep: [3, 3], weave: 1, seed: 2103 })),
      pants: C('#3e5272', '#16203a', '#2a3a58', .45, cloth('pdenim', '#ffffff', { weave: 1, rep: [4, 4], speck: 1500, seed: 2104 })), pantR: [.092, .08, .072, .064],
      shoe: C('#8a8e96', '#30333a', null, .6), chest: [.25, .4, .55, .08, .26], sleeveR: .09 },
    { s: .92, sc: [.96, .94, 1.0], top: C('#ece2d0', '#9a8e7a', null, .5, (() => { const t = texCanvas(64, 64, (c, w, h) => { c.fillStyle = '#ece2d0'; c.fillRect(0, 0, w, h); c.fillStyle = '#b85a30'; for (let y = 0; y < h; y += 16) c.fillRect(0, y, w, 5); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 5); return t; })()),
      pants: C('#1a1a20', '#060608', '#121216', .8), pantR: [.078, .064, .056, .048], shoe: C('#f0f0f2', '#9a9ca8', null, .5), chest: [.23, .35, .5, .08, .3], sleeveR: .078 },
    { s: 1.07, sc: [1.1, 1.1, .9], top: C('#7c8ea8', '#2c3648', '#56667e', .5, cloth('sdenim', '#ffffff', { weave: 1, rep: [4, 4], speck: 1400, wear: 1, seed: 2105 })),
      pants: C('#2e3036', '#0c0d10', '#202226', .45, cloth('ptwill', '#ffffff', { weave: 1, rep: [4, 4], seed: 2106 })), pantR: [.104, .09, .078, .07],
      shoe: C('#2a2a2e', '#0a0a0c', null, .7), chest: [.31, .47, .56, .12, .1, .1], sleeveR: .108 },
  ][v];
  const D = {
    s: looks.s, skin: ['#1e1a1e', '#09080b'], head: { sc: looks.sc }, neck: [v === 3 ? .07 : .11, v === 3 ? .06 : .043],
    chest: looks.chest, top: looks.top, sleeveR: looks.sleeveR, pants: looks.pants, pantR: looks.pantR, cuffMat: looks.cuff || null,
    shoeMat: looks.shoe, shoe: v === 0 ? [.1, .048, .06] : [.112, .05, .05], soleMat: flatM(v === 2 ? '#d8d8dc' : '#141216'),
    face: {
      mats: EK.faceMats('#f2ede4', '#f2ede4', '#16121a', '#ffffff', ['#c06070', '#a07070', '#5a7ad8', '#e8a0b0'][v]),
      eyeR: [.027, .022, .028, .021][v], eyeH: [.95, .8, 1.0, .72][v], eyeX: [.068, .06, .062, .074][v], eyeY: [.008, .016, .006, .014][v], pupil: .58,
      lidLine: v !== 3 ? 1 : 0, lid: [.05, .15, 0, .2][v], browW: [.036, .042, .03, .05][v], browT: [.012, .015, .011, .019][v], browY: .006,
      mouthY: [-.096, -.1, -.09, -.106][v], mouthW: [1.2, 1.1, .9, 1.4][v], line: .014, cheek: v === 0 || v === 2 ? 1 : 0, stubble: v === 1 ? 1 : 0,
      extra(F, S, LW) {
        const lg = CH && CH.laugh, forced = typeof lg === 'function' ? lg(S._t ?? 0) : lg || 0;
        if (!(S._laugh || forced > .5)) return;
        const my = [-.096, -.1, -.09, -.106][v], w = [.05, .046, .04, .058][v], D2 = (k, dy) => quad([-w * k, my + dy], [0, my + dy + .004], [w * k, my + dy], 12).concat(quad([w * k * .8, my - .03 * k + dy], [0, my - .07 * k + dy], [-w * k * .8, my - .03 * k + dy], 12));
        F.fan(D2(1.12, .004).reverse(), 0, .004); F.fan(D2(1, 0).reverse(), 2, .0046);                                                    // the open laugh: ink rim, dark inside
        F.fan([[-w * .78, my - .016], [w * .78, my - .016], [w * .86, my - .001], [-w * .86, my - .001]], 1, .0052);     // the band of upper teeth
        F.fan(ell(0, my - .05, w * .4, .012, 12), 4, .005);                                                             // tongue
      },
    },
    build(o, k) {
      const ears = sd => { const ear = k.oval(.022, .013, .034, k.skin, .6); ear.position.set(-.012, sd * .205 * looks.sc[1], -.02); o.head.add(ear); return ear; };
      if (v === 0) {
        o.hair = k.shell(R_HEAD * 1.025, hairM, 0, Math.PI * 2, 0, 1.3); o.hair.scale.set(...looks.sc); o.hair.rotation.y = -.5; o.head.add(o.hair);
        const beret = k.oval(.2, .205, .065, C('#7a1e2e', '#2e0610', '#561422', .6, cloth('beret', '#ffffff', { speck: 2000, rep: [3, 3], seed: 2107 })), .7); beret.position.set(-.03, -.035, .165); beret.rotation.set(-.26, -.1, 0); o.head.add(beret);
        const stalk = k.cap(.025, .008, .006, C('#7a1e2e', '#2e0610'), .3); stalk.position.set(-.05, -.08, .235); o.head.add(stalk);
        // the braid over her LEFT shoulder: a chain of plaits on the chest, from behind the ear to the front
        for (let i = 0; i < 7; i++) { const u = i / 6, pl = k.oval(.032 - u * .008, .03 - u * .006, .045, hairM, .5); pl.position.set(-.06 + u * .2, .135 + .015 * Math.sin(u * 3), .44 - u * .4); pl.rotation.set(i % 2 ? .4 : -.4, .3, 0); o.chest.add(pl); }
        const tie = k.M2(new THREE.TorusGeometry(.016, .006, 6, 16), C('#7a1e2e', '#2e0610'), .3); tie.position.set(.14, .135, .03); tie.rotation.y = 1.2; o.chest.add(tie);
        o.roll = k.M2(new THREE.TorusGeometry(.075, .03, 12, 32), looks.top, .6); o.roll.scale.set(1, 1.15, 1); o.roll.position.z = .28; o.chest.add(o.roll);   // the big rolled collar
        for (let i = -1; i <= 1; i++) { const rib = k.M2(new THREE.BoxGeometry(.004, .014, .4), C('#ded2b6', '#a89c80'), .12); rib.position.set(.136, i * .07, -.03); o.chest.add(rib); }   // cable ribs
        o.tail = k.skirt(.22, .25, .14, C('#ebe2cc', '#968a70', '#c4b89c', .5), 0, .6);
        ears(-1);
      } else if (v === 1) {
        o.hair = k.shell(R_HEAD * 1.03, hairM, 0, Math.PI * 2, 0, .82); o.hair.scale.set(...looks.sc); o.head.add(o.hair);
        for (let i = 0; i < 26; i++) { const ring = i < 16 ? 0 : 1, n = ring ? 10 : 16, a = (i - ring * 16) / n * Math.PI * 2 + ring * .3, r = ring ? .07 : .145, cu = k.oval(.042, .042, .03, hairM, .4); cu.position.set(Math.cos(a) * r - .015, Math.sin(a) * r * .96, (ring ? .222 : .19) + .008 * Math.sin(i * 1.7)); cu.rotation.set(Math.sin(a) * .5, -Math.cos(a) * .5, 0); o.head.add(cu); }
        EK.glasses(o, flatM('#1a1410'), .034, .062, .018, 1);
        o.tee = k.plate([[-.065, 0], [.065, 0], [.06, -.46], [-.06, -.46]], .008, C('#e0a82a', '#6a4808', '#b8861c', .5), .3); o.tee.position.set(.122, 0, .26); o.chest.add(o.tee);
        const neckR = k.M2(new THREE.TorusGeometry(.06, .012, 8, 24, Math.PI).rotateZ(-Math.PI / 2), C('#e0a82a', '#6a4808'), .3); neckR.rotation.y = .5; neckR.position.set(.08, 0, .27); o.chest.add(neckR);
        for (const sd of [-1, 1]) { const lap = k.plate([[0, 0], [.05, 0], [.02, -.18]], .01, looks.top, .4); lap.position.set(.125, sd * .1, .28); lap.scale.y = sd; o.chest.add(lap);
          const pk = k.plate([[-.04, 0], [.04, 0], [.04, -.06], [0, -.075], [-.04, -.06]], .006, looks.top, .4); pk.position.set(.128, sd * .13, .14); o.chest.add(pk); }
        o.tail = k.skirt(.2, .24, .16, C('#3e5a46', '#142218', '#2c4232', .5, cloth('flannel', '#ffffff', { check: '#1a2240', rep: [3, 3], weave: 1, seed: 2103 })), .6, .6);
        o.rollL = k.M2(new THREE.TorusGeometry(.085, .026, 8, 26), looks.top, .5);   // only the LEFT sleeve rolled
        ears(-1); ears(1);
      } else if (v === 2) {
        const bobM = C('#3a2620', '#0e0806', '#24160f', .8);   // a warm dark-brown bob, so it reads on the black head
        o.hair = k.shell(R_HEAD * 1.07, bobM, Math.PI * .28, Math.PI * 1.44, 0, 1.92); o.hair.scale.set(1.04, 1.14, 1.02); o.head.add(o.hair);   // the bob: open at the face, flared at the jaw
        o.hair.material.side = THREE.DoubleSide;
        o.crown = k.shell(R_HEAD * 1.06, bobM, 0, Math.PI * 2, 0, .95); o.crown.scale.set(1.02, 1.08, 1.02); o.head.add(o.crown);
        const bangs = k.shell(R_HEAD * 1.07, bobM, -Math.PI * .3, Math.PI * .6, .5, .5); bangs.scale.set(1.02, 1.08, 1.02); o.head.add(bangs);
        const ring = k.M2(new THREE.TorusGeometry(.016, .005, 6, 16), C('#2a5ad8', '#0c2060', null, 1), .3); ring.position.set(-.0, -.215, -.07); ring.rotation.x = Math.PI / 2; o.head.add(ring);   // one cobalt earring, her right
        const vest = k.torso(.25, .38, .4, .1, C('#6a6e3e', '#262a10', '#4a4e2a', .5, cloth('quilt', '#ffffff', { weave: 1, rep: [3, 3], seed: 2108 })), .14); vest.position.z = .03; o.chest.add(vest);
        for (let i = 0; i < 4; i++) { const q = k.M2(new THREE.TorusGeometry(.17, .008, 6, 36), C('#5a5e32', '#1e220a'), .2); q.scale.set(.76, 1.12, 1); q.position.z = .17 - i * .1; o.chest.add(q); }
        const vz = k.M2(new THREE.BoxGeometry(.006, .01, .38), C('#2a2a24', '#0a0a08'), .2); vz.position.set(.127, 0, .03); o.chest.add(vz);
      } else {
        o.hair = k.shell(R_HEAD * 1.012, C('#2a2428', '#0c0a0c', null, .3), 0, Math.PI * 2, 0, .75); o.hair.scale.set(...looks.sc); o.head.add(o.hair);   // shaved sides: a shadow of stubble
        o.top2 = k.shell(R_HEAD * 1.03, hairM, 0, Math.PI * 2, 0, .45); o.top2.scale.set(...looks.sc); o.head.add(o.top2);
        o.knot = k.oval(.05, .05, .045, hairM, .6); o.knot.position.set(-.06, 0, .2); o.head.add(o.knot);
        const kt = k.M2(new THREE.TorusGeometry(.026, .008, 6, 16), C('#e8a0b0', '#7a4050'), .3); kt.position.set(-.06, 0, .17); o.head.add(kt);
        o.fleece = k.M2(new THREE.TorusGeometry(.13, .045, 10, 36), C('#e6dcc6', '#8e846c', null, .3, cloth('fleece', '#ffffff', { speck: 3500, rep: [6, 1], seed: 2109 })), .5); o.fleece.scale.set(.85, 1.05, .8); o.fleece.position.z = .27; o.chest.add(o.fleece);
        o.hood = k.oval(.1, .15, .09, C('#8a8c92', '#34363c'), .6); o.hood.position.set(-.16, 0, .26); o.chest.add(o.hood);
        const hoodie = k.plate([[-.08, 0], [.08, 0], [.07, -.4], [-.07, -.4]], .008, C('#8a8c92', '#34363c', null, .4), .3); hoodie.position.set(.15, 0, .23); o.chest.add(hoodie);
        for (const sd of [-1, 1]) { const st = k.cap(.12, .005, .005, C('#e6e6e8', '#8a8a90'), .3); st.position.set(.162, sd * .035, .2); st.rotation.y = Math.PI; o.chest.add(st);
          const pk = k.plate([[-.05, 0], [.05, 0], [.05, -.07], [-.05, -.07]], .006, looks.top, .4); pk.position.set(.158, sd * .12, .12); o.chest.add(pk); }
        o.hem = k.skirt(.24, .26, .08, C('#7c8ea8', '#2c3648', '#56667e', .5), .25, .5);
        for (const s of ['L', 'R']) o['sock' + s] = k.tube(.06, .056, .08, C('#f0a0b8', '#8a4058', null, .5), .4);
        ears(-1); ears(1);
      }
    },
    pose(o, J, t) {
      if (o.tail) place(o.tail, J.hip.clone().add(ap(J.Mp, 0, 0, .04)), J.Mp);
      if (o.hem) place(o.hem, J.hip.clone().add(ap(J.Mp, 0, 0, .05)), J.Mp);
      if (o.rollL) { const d = J.wrL.clone().sub(J.elL).normalize(); o.rollL.position.copy(J.elL).addScaledVector(d, .09); o.rollL.quaternion.setFromUnitVectors(ZUP, d); }
      for (const s of ['L', 'R']) if (o['sock' + s]) { const d = J['an' + s].clone().sub(J['kn' + s]).normalize(); o['sock' + s].position.copy(J['an' + s]).addScaledVector(d, -.1); o['sock' + s].quaternion.setFromUnitVectors(ZUP, d); }
    },
  };
  if (v === 1) D.sleeveMat = null;
  const ch = EK.person(who, D); CH = ch;
  // the shot table's 'happy, raised, teeth' (happy eyes + the jagged mouth FaceActing417 makes of "teeth") is a laugh on this role
  let raw = null; Object.defineProperty(ch, 'faceAt', { get: () => raw && (t => { const S = raw(t); S._t = t; const L0 = S.look || {};
    S._laugh = L0.mouth === 'wavy' && (L0.lt || 0) < 0; if (S._laugh || (typeof ch.laugh === 'function' ? ch.laugh(t) : ch.laugh) > .5) { S.look = Object.assign({}, L0, { mouth: 'line', mw: .0001, lid: .5, lt: -.3 }); S._happy = 1; } return S; }), set: f => { raw = f; } });
  ch.laugh = 0; ch.seed = v;
  return ch;
}
