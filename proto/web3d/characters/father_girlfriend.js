// characters/father_girlfriend.js: the father's five girlfriends (monk_crush c02_s006 a row of five with cakes, c02_s025 waving).
// Original builds on earthkit417 (EK.person); each seed is a different woman (STUDIO417: geometry changes per seed, never a palette swap).
// User rule (2026-12-17): girls maximally feminine, beautiful hairstyles, ALIVE hair.
// Design sheet (shared)
// - Role: glamorous, cheerful, a little absurd: they arrive in a row with identical cakes and identical smiles.
// - Centre of gravity: high and light, weight on one hip, one knee soft; small graceful steps.
// - Proportions: .93-1.0 x Kirito; narrow shoulders, defined waist, rounded hips, slim long legs, a slender neck, a small oval face.
// - Silhouette: each one a different hair shape (bob, long waves, twin buns, high ponytail, side braid) + a fitted dress with a flared
//   skirt, so the row reads as five different women at thumbnail size.
// - Expression range: a bright closed-eye smile (default), a wink, a surprised o; big eyes with lashes, soft brows, rose lips.
// - Garment construction: fitted bodice, belt or sash at the waist, a live flared skirt (EK skirt), short puffed or cap sleeves; heels.
// - Material response: satin / cotton with a soft sheen; hair glossy with a highlight band; jewellery glints.
// - Signature gesture: the cake held up with both hands at chest height; a little finger wave.
// - Walk rhythm: 0.45 s steps, hips swaying.
// Alive hair: every lock is a dynamic tube (HairLock) whose curve bends with the spring lag of her head (EK.lagOf, pure in t).
// Contract: girlfriend417(who, seed 0..5; 5 = young_grandma, monk_crush c11) -> EK person; ch.faceAt(t); ch.cake (true: a cake in both hands).
const GF_STYLE = [
  { name: 'bob', s: .97, hair: '#6a3a24', dress: '#e85a7a', skirt: [.17, .3, .42], locks: [[0, .17, .16, .05], [0, -.17, .16, .05], [-.1, .12, .15, .05], [-.1, -.12, .15, .05]], top: 'bob' },
  { name: 'waves', s: .99, hair: '#2a1a40', dress: '#3a8ad8', skirt: [.17, .32, .5], locks: [[-.05, .16, .45, .06], [-.05, -.16, .45, .06], [-.15, .07, .5, .07], [-.15, -.07, .5, .07], [-.18, 0, .5, .07]], top: 'long' },
  { name: 'buns', s: .93, hair: '#e0a040', dress: '#f0c030', skirt: [.17, .28, .4], locks: [[.02, .16, .12, .03], [.02, -.16, .12, .03]], buns: true, top: 'cap' },
  { name: 'ponytail', s: 1.0, hair: '#8a1a2a', dress: '#2aa878', skirt: [.17, .3, .46], locks: [[-.17, 0, .42, .07, 1]], high: true, top: 'cap' },
  { name: 'braid', s: .96, hair: '#d8d0e8', dress: '#8a4ad0', skirt: [.17, .3, .48], locks: [[.0, .17, .4, .055, 2]], top: 'side' },
  { name: 'young_grandma', s: .94, hair: '#1e1418', dress: '#7a9ab8', skirt: [.17, .3, .55], locks: [[-.17, 0, .36, .065, 1], [.02, .165, .2, .035], [.02, -.165, .2, .035]], top: 'cap' },   // monk_crush c11: the girl from the map (fifty years earlier): a low ponytail, two cheek locks, a long cotton dress
];
function girlfriend417(who, seed = 0) {
  const C = EK.C, S0 = GF_STYLE[seed % GF_STYLE.length];
  const sheen = texCanvas(128, 128, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { const g2 = c.createLinearGradient(i * 16, 0, i * 16 + 16, 0); g2.addColorStop(0, 'rgba(255,255,255,0)'); g2.addColorStop(.5, 'rgba(255,255,255,.35)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g2; c.fillRect(i * 16, 0, 16, h); } });
  sheen.wrapS = sheen.wrapT = THREE.RepeatWrapping; sheen.repeat.set(2, 2);
  const dark = hex(S0.dress).multiplyScalar(.35).getStyle(), mid = hex(S0.dress).multiplyScalar(.7).getStyle();
  const dress = C(S0.dress, dark, mid, .9, sheen), hairM = C(S0.hair, hex(S0.hair).multiplyScalar(.3).getStyle(), hex(S0.hair).multiplyScalar(.65).getStyle(), 1.5);
  const gold = C('#f2c858', '#7a5a10', null, 1.4), skinD = ['#2a2228', '#0e0a10'], cream = C('#fff3e0', '#c0a080', null, .4), pink = C('#ff9ac0', '#a04a70', null, .6), red = C('#e02a3a', '#6a0a14', null, .9);
  const D = {
    s: S0.s, skin: skinD, head: { sc: [.94, .9, 1.04] }, neck: [.15, .034],
    chest: [.22, .3, .52, .1, .42, 0], top: dress, sleeve: 'short', sleeveR: .07, pants: C('#2a2228', '#0e0a10'), pantR: [.07, .058, .05, .042],
    shoeMat: red, shoe: [.11, .036, .05],
    face: {
      mats: EK.faceMats('#fbf6f2', '#fbf6f2', '#1a1020', '#ffffff', '#e06a8a'),
      eyeR: .026, eyeH: 1.15, eyeX: .064, eyeY: .014, pupil: .7, eyeRing: 1, browW: .032, browY: .012, browT: .009, mouthY: -.098, mouthW: .9, line: .011, cheek: 1,
      extra(F, S, LW) { for (const sd of [-1, 1]) { const cx = sd * .064, cy = .014 + .026 * 1.15; for (let i = 0; i < 3; i++) F.stroke([[cx + sd * (.016 + .007 * i), cy - .004 * i], [cx + sd * (.024 + .01 * i), cy + .008 - .004 * i]], LW * .55, LW * .3, 0, .0047); }   // lashes
        F.fan(ell(0, -.105, .018, .007, 14), 4, .0042); },   // the rose lower lip
    },
    build(o, k) {
      // hair volume: a glossy cap over the skull, fringe, a highlight band, plus the style's own pieces
      o.hair = k.shell(R_HEAD * 1.06, hairM, 0, Math.PI * 2, 0, S0.top === 'bob' ? 1.6 : 1.25); o.hair.rotation.y = -.25; o.head.add(o.hair);
      // fringe: layered pointed locks falling over the forehead (flattened, angled), parted to one side
      for (let i = 0; i < 4; i++) { const f = k.oval(.012, .045, .07, hairM, .4, (x, y, z) => [x, y * (1 - Math.max(0, -z) * 6), z]); const part = S0.top === 'side' ? .05 : 0;
        f.position.set(.178, (i - 1.5) * .05 + part, .11 - Math.abs(i - 1.5) * .012); f.rotation.set((i - 1.5) * -.25, -.55, 0); o.head.add(f); }
      const shine = k.M2(new THREE.TorusGeometry(R_HEAD * 1.07, .005, 6, 30, Math.PI * .55), C('#ffffff', '#dddddd', null, 0), 0); shine.material.color.copy(hex(S0.hair).lerp(hex('#ffffff'), .65));
      shine.position.set(-.02, 0, .02); shine.rotation.set(Math.PI / 2, 0, .9); o.head.add(shine);   // the glossy highlight arc across the crown
      if (S0.buns) for (const sd of [-1, 1]) { const b = k.oval(.06, .06, .06, hairM, .5); b.position.set(-.04, sd * .15, .17); o.head.add(b); const tie = k.M2(new THREE.TorusGeometry(.045, .01, 6, 20), pink, .3); tie.position.set(-.04, sd * .13, .14); tie.rotation.x = sd * .9; o.head.add(tie); }
      if (S0.high) { const tie = k.M2(new THREE.TorusGeometry(.03, .012, 6, 18), gold, .3); tie.position.set(-.17, 0, .14); tie.rotation.y = 1.1; o.head.add(tie); }
      // live locks: tubes rebuilt each frame from a curve that bends with the head's lag
      o.locks = S0.locks.map(([x, y, len, r, kind], i) => { const g = new THREE.BufferGeometry(); const m = k.M2(g, hairM, .5); m.frustumCulled = false; o.head.add(m); return { m, g, x, y, len, r, kind: kind || 0, seed: i }; });
      for (const sd of [-1, 1]) { const er = k.oval(.012, .012, .012, gold, .3); er.position.set(-.0, sd * .2, -.06); o.head.add(er); }
      // a fitted belt at the waist, a necklace, the skirt (live)
      const belt = k.M2(new THREE.TorusGeometry(.13, .014, 8, 32), gold, .4); belt.scale.set(.85, 1.1, 1); belt.position.set(.0, 0, -.2); o.chest.add(belt);
      const neck = k.M2(new THREE.TorusGeometry(.06, .004, 6, 28), gold, .3); neck.position.set(.04, 0, .27); neck.rotation.y = -.35; o.chest.add(neck);
      const bust = k.oval(.05, .13, .06, dress, .5); bust.position.set(.1, 0, .12); o.chest.add(bust);   // modest bust line under the bodice
      o.skirt = k.skirt(...S0.skirt, C(S0.dress, dark, mid, .9, sheen), .2, .8);
      // the cake: a round frosted cake with cream piping and strawberries
      o.cake = new THREE.Group(); scene.add(o.cake);
      const plate2 = k.M2(new THREE.CylinderGeometry(.16, .15, .012, 28).rotateX(Math.PI / 2), C('#f4f4f6', '#9a9aa4'), .3); o.cake.add(plate2);
      const body = k.M2(new THREE.CylinderGeometry(.12, .12, .1, 28).rotateX(Math.PI / 2), cream, .5); body.position.z = .056; o.cake.add(body);
      for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, d = k.oval(.016, .016, .014, C('#ffffff', '#c8c0b8'), .2); d.position.set(.1 * Math.cos(a), .1 * Math.sin(a), .11); o.cake.add(d);
        if (i % 2) { const s = k.oval(.013, .013, .016, red, .2); s.position.set(.06 * Math.cos(a), .06 * Math.sin(a), .12); o.cake.add(s); } }
    },
    pose(o, J, t, k, ch) {
      place(o.skirt, J.hip.clone().add(ap(J.Mp, 0, 0, .1)), J.Mp);
      // live locks in head space: the head's lag (world) is turned into head space; each lock bends more toward the tip
      const lag = EK.lagOf(who, t, 'hc').multiplyScalar(-6), inv = o.head.quaternion.clone().invert(), L = lag.applyQuaternion(inv);
      const down = V3(0, 0, -1).applyQuaternion(inv);
      for (const lk of o.locks) {
        const base = V3(lk.x, lk.y, lk.kind === 1 ? .16 : .05), pts = [];
        for (let i = 0; i <= 10; i++) { const u = i / 10, sway = .02 * Math.sin(t * 2.1 + lk.seed + u * 3) * u;
          const p = base.clone().addScaledVector(down, lk.len * u).addScaledVector(L, u * u * .9).add(V3(lk.kind === 1 ? -.06 * u : -.03 * u, Math.sign(lk.y || 1) * .02 * u + sway, 0));
          if (lk.kind === 1 && u < .3) p.add(V3(-.08 * u, 0, .1 * u)); pts.push(p); }
        const curve = new THREE.CatmullRomCurve3(pts), tube = new THREE.TubeGeometry(curve, 20, lk.r, 10, false), P2 = tube.attributes.position;
        for (let i = 0; i < P2.count; i++) { const seg = Math.floor(i / 11) / 20, c0 = curve.getPoint(seg), v = V3(P2.getX(i), P2.getY(i), P2.getZ(i)).sub(c0).multiplyScalar(lk.kind === 2 ? .9 : (1 - .75 * seg ** 1.5)); P2.setXYZ(i, c0.x + v.x, c0.y + v.y, c0.z + v.z); }   // tapered tips (the braid stays thick)
        tube.computeVertexNormals(); lk.m.geometry.dispose(); lk.m.geometry = tube; for (const c of lk.m.children) c.geometry = tube;
      }
      o.cake.visible = !!ch.cake; if (ch.cake) { const mid2 = J.wrL.clone().lerp(J.wrR, .5).add(ap(J.Mc, .06, 0, .03)); o.cake.position.copy(mid2); o.cake.quaternion.setFromRotationMatrix(J.Y); }
    },
  };
  const ch = EK.person(who, D); ch.cake = false; ch.style = S0.name; return ch;
}
