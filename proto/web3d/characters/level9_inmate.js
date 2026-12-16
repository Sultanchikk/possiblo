// level9_inmate: a crazed Level Nine convict with a chain (BIBLE §5 table; c07_s011 the burnt hand, c07_s024 the chain swing). Design sheet:
// role: one dangerous moment, the only human-ish enemy on Level Nine; the place has burnt him down to rage. Menace by twitch, not size.
// centre of gravity: low and forward; knees bent, back hunched, head thrust forward and down; he never stands straight.
// proportions: 1.05 x Kirito, a lumpy oversized hairless skull with a heavy brow ridge and a lower jaw that juts, a short thick neck,
//   long knotted arms (the right one wrapped in chain to the elbow), wide splayed bare feet; ribs show through the torn suit.
// silhouette at thumbnail: a hunched question mark with a club of chain on one arm; reads apart from the rock and four-arm prisoners by the
//   hunch and the chain arm, and from Kirito by the lumpy head.
// colour: scorched brown-red skin with black burn patches and pink scar seams; the suit is burnt black at the hems; the chain is dull iron.
// expression: tiny bright eyes under the brow, one bigger than the other; a wide lipless mouth that shows teeth (snarl), drool streak;
//   the twitch: the head jerks a few degrees on a random beat (a.live.twitch adds it).
// garment: the station's grey suit, the top half torn away and tied round the waist by the sleeves, the trouser legs burnt to rags at the
//   knees; a strip of rag round the left hand; the chain coils round the right forearm and hangs 1.2 m (the scene swings it, o.chainEnd).
// material: matte cracked skin (light map with burn blotches), charred cloth, iron chain.
// signature gesture: the chain swing from low behind into a wide flat arc; walk: a crabbing shuffle, the chain dragging.
// Contract: level9Inmate417(id, { home, keys, scale, seed }) -> tkActor; a.face = 'eyes, brows, mouth' (as tkFace); a.live = { blink, gaze, twitch };
//   a.chain = [V3...] (world points the scene sets for the hanging chain, 8 points; default hangs from the right wrist).

const L9_FACE = [flatM('#0b0606'), flatM('#1a0a08'), flatM('#5a2a20'), flatM('#f4ecd8')];
function level9Inmate417(id = 'L9I', opt = {}) {
  const seed = opt.seed ?? 1;
  const burnT = texCanvas(512, 512, (c, w, h) => { const r = rng(9300 + seed); c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) { const x = r() * w, y = r() * h, rr = 14 + r() * 70, g2 = c.createRadialGradient(x, y, 0, x, y, rr); g2.addColorStop(0, 'rgba(20,10,8,.85)'); g2.addColorStop(.7, 'rgba(60,20,12,.35)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.fillRect(0, 0, w, h); }
    c.strokeStyle = 'rgba(230,140,140,.8)'; c.lineWidth = 3; for (let i = 0; i < 14; i++) { c.beginPath(); let x = r() * w, y = r() * h; c.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (r() - .5) * 40; y += (r() - .5) * 40; c.lineTo(x, y); } c.stroke(); }
    c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 1.5; for (let i = 0; i < 160; i++) { c.beginPath(); const x = r() * w, y = r() * h; c.moveTo(x, y); c.lineTo(x + (r() - .5) * 18, y + (r() - .5) * 18); c.stroke(); } });
  const a = tkActor((o, mk) => {
    const skin = cel417('#9a5a44', '#3a1a12', '#6a3a2a', .5, burnT), skinD = cel417('#7a4232', '#2a100a', '#523020', .4, burnT);
    const { suit, suitD } = tkSuitMats(930 + seed, '#8d939b');
    const char = cel417('#2a2624', '#080707', '#181614', .2, tkFabric('#2a2624', 931 + seed, { stains: 30 }));
    const iron = cel417('#7a7672', '#22201e', '#4a4744', .7), rag = cel417('#b0a48a', '#4a4232', '#7a705c', .2);
    // head: lumpy skull, heavy brow, jutting jaw (vertex displacement on an oval)
    const rr = rng(9310 + seed);
    const bumps = Array.from({ length: 6 }, () => [rr() * 2 - 1, rr() * 2 - 1, rr(), .012 + rr() * .02]);
    o.head = mk.oval(R_HEAD * .98, R_HEAD * .9, R_HEAD * .92, skin, 1, (x, y, z) => { let k = 1; for (const [bx, by, bz, a1] of bumps) { const d = Math.hypot(x / R_HEAD - bx * .6, y / R_HEAD - by * .6, z / R_HEAD - bz * .8); k += a1 / R_HEAD * Math.max(0, 1 - d * 2.2) * .9; }
      const brow = x > R_HEAD * .55 && z > -.02 && z < .06 ? .018 : 0, jaw = z < -R_HEAD * .35 ? 1 + .25 * clamp((-z - R_HEAD * .35) / (R_HEAD * .5), 0, 1) : 1;
      return [x * k * (z < -R_HEAD * .3 ? 1.12 : 1) + brow, y * k * jaw, z * k]; });
    o.face = new THREE.Mesh(new THREE.BufferGeometry(), L9_FACE); o.head.add(o.face); o.face.scale.set(1.08, 1.0, 1.0);
    o.neck = mk.cap(.1, .085, .08, skin);
    o.chest = mk.rbox(.24, .32, .44, .1, skin, 1, (x, y, z) => { const u = (z + .22) / .44; return [x * (.9 + .15 * u) + .03 * Math.sin(y * 40) * .3, y * (.85 + .22 * u), z]; });   // ribs ripple
    o.ribs = mk.torus(.15, .012, skinD, .3); o.chest.add(o.ribs); o.ribs.position.set(.07, 0, .02); o.ribs.rotation.y = Math.PI / 2; o.ribs.scale.set(.5, 1.1, .5);
    o.waist = mk.torus(.15, .05, suit, .6); o.chest.add(o.waist); o.waist.position.z = -.2; o.waist.scale.set(1, 1.15, .7);
    o.knot = mk.oval(.05, .06, .045, suitD, .5); o.chest.add(o.knot); o.knot.position.set(.13, .05, -.2);
    for (const sd of [-1, 1]) { const sl = mk.cap(.28, .04, .035, suitD); o.chest.add(sl); sl.position.set(.1, sd * .08, -.33); sl.rotation.set(sd * .2, 0, 0); }   // the tied sleeves hang
    o.pelvis = mk.oval(.13, .15, .11, suit, .8);
    for (const s of ['L', 'R']) {
      o['ua' + s] = mk.cap(.3, .07, .06, skin); o['fa' + s] = mk.cap(.3, .055, .045, skin);
      buildHand(o, s, skin, skin, (l, a1, b1, m) => mk.cap(l * 1.1, a1 * 1.15, b1 * 1.15, m), (a1, b1, c1, m, ol, sq, off) => mk.oval(a1 * 1.15, b1 * 1.1, c1 * 1.1, m, .78, sq, off)); o['gcf' + s].visible = false;
      o['tg' + s] = mk.cap(.4, .085, .075, suit); o['sh' + s] = mk.cap(.24, .07, .065, suit);
      o['rag' + s] = mk.cap(.12, .075, .07, char);   // burnt ragged hems at the knees
      o['shin' + s] = mk.cap(.18, .045, .04, skin); o['ft' + s] = mk.oval(.15, .06, .03, skinD, .7, null, [.07, 0, -.03]);
    }
    o.wrap = mk.torus(.05, .012, rag, .3);
    o.coil = []; for (let i = 0; i < 6; i++) { const lk = mk.torus(.06, .016, iron, .4); o.coil.push(lk); }   // chain wound round the right forearm
    o.chainL = []; for (let i = 0; i < 12; i++) { const lk = mk.torus(.05, .014, iron, .4); lk.scale.set(1, 1.5, 1); o.chainL.push(lk); }
    return (J, t) => {
      const L = a.live || {}, tw = (L.twitch ?? 1) * (Math.floor(t * 7.3 + seed) % 5 === 0 ? .12 : 0);
      const Mh = mul(J.Mh, Rz(tw), Ry(.25));
      const hd = J.hc.clone().add(ap(J.Mc, .07, 0, -.04));   // thrust forward and down
      place(o.head, hd, Mh);
      const fw = tkFaceWords(a.face), gz = L.gaze || [0, 0], bl = clamp(L.blink || 0, 0, 1);
      const F = new Face();
      for (const [sd, r2] of [[-1, .032], [1, .024]]) { const cx = sd * .075; F.fan(ell(cx, .03, r2 * 1.25, r2 * 1.05 * (1 - .7 * bl), 12), 1, .004); F.fan(ell(cx + gz[0] * .006, .028 + gz[1] * .005, r2 * .5, r2 * .5 * (1 - .8 * bl), 10), 3, .0046); F.fan(ell(cx + gz[0] * .006, .028 + gz[1] * .005, r2 * .2, r2 * .2, 8), 0, .005);
        F.stroke([[cx + .05 * sd, .085], [cx - .035 * sd, .055]], .02, .01, 0, .0052); }
      const open = fw.mouth === 'snarl' || fw.mouth === 'shout' || fw.mouth === 'teeth' ? 1 : .55;
      F.fan([[-.085, -.035], [-.03, -.03], [.03, -.03], [.085, -.035], [.065, -.06 - .025 * open], [0, -.07 - .03 * open], [-.065, -.06 - .025 * open]], 0, .0045);
      for (let i = -3; i <= 3; i++) { F.fan([[i * .021 - .008, -.032], [i * .021 + .008, -.032], [i * .021, -.047]], 3, .0052); F.fan([[i * .021 - .007, -.064 - .025 * open], [i * .021 + .007, -.064 - .025 * open], [i * .021, -.052 - .025 * open]], 3, .0052); }
      F.stroke([[.07, -.05], [.075, -.1]], .006, .003, 3, .0053);
      setGeo(o.face, F.vs, F.fs, F.mi);
      segPlace(o.neck, J.neck.clone().sub(ap(J.Mc, 0, 0, .02)), hd.clone().sub(ap(J.Mh, 0, 0, R_HEAD * .7)));
      place(o.chest, J.hip.clone().add(ap(J.Mc, 0, 0, .2)), J.Mc); place(o.pelvis, J.hip, J.Mp);
      for (const [s, sd] of [['L', 1], ['R', -1]]) {
        const sh = J['sh' + s], el = J['el' + s], wr = J['wr' + s], d = d0(wr.clone().sub(el));
        segPlace(o['ua' + s], sh, el); segPlace(o['fa' + s], el, wr); poseHand(o, s, sd, J, d);
        segPlace(o['tg' + s], J['hj' + s], J['kn' + s]); const sk = J['kn' + s].clone().lerp(J['an' + s], .5); segPlace(o['sh' + s], J['kn' + s], sk); o['rag' + s].position.copy(sk); o['rag' + s].quaternion.setFromUnitVectors(ZUP, d0(J['an' + s].clone().sub(J['kn' + s])));
        segPlace(o['shin' + s], sk, J['an' + s]); place(o['ft' + s], J['an' + s].clone().add(V3(0, 0, -.03)), tkFeetBasis(J));
      }
      o.wrap.position.copy(J.wrL.clone().lerp(J.elL, .15)); o.wrap.quaternion.setFromUnitVectors(ZUP, d0(J.wrL.clone().sub(J.elL)));
      const dR = d0(J.wrR.clone().sub(J.elR)); o.coil.forEach((lk, i) => { lk.position.copy(J.elR.clone().lerp(J.wrR, .25 + i * .12)); lk.quaternion.setFromUnitVectors(ZUP, dR); lk.rotateX(i % 2 ? .5 : -.5); });
      // the hanging chain: scene-set world points (a.chain) or a default droop from the right wrist; links are in the actor's local space
      const pts = a.chainLocal || [0, 1, 2, 3, 4, 5, 6, 7].map(i => J.wrR.clone().add(V3(-.05 * i, 0, -.15 * i + .006 * i * i)));
      const cv = new THREE.CatmullRomCurve3(pts); o.chainL.forEach((lk, i) => { const u = i / 11, p = cv.getPointAt(u), tg = cv.getTangentAt(u); lk.position.copy(p); lk.quaternion.setFromUnitVectors(V3(0, 1, 0), tg); if (i % 2) lk.rotateY(Math.PI / 2); });
      o.chainEnd = pts[pts.length - 1];
      return J;
    };
  }, { id, home: opt.home, keys: opt.keys, scale: opt.scale ?? 1.05 });
  a.face = 'rage, frown, snarl'; a.live = {};
  return a;
}
