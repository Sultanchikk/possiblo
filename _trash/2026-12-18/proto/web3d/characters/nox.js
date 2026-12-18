// nox: alien mechanic and hacker, Kirito's friend in the rings (BIBLE §5). Design sheet:
// role: the team's brain; deadpan nerd whose jokes turn sad. Builds the drones, the gravity upgrade and the ship; gives his life at c07_s038.
// centre of gravity: low and forward, in a round belly; he plants both feet wide and rocks on them; small quick moves, never a big swing.
// proportions: 0.8 of Kirito's height (root scale .8 on Kirito's rig), a big round head (1.1 x Kirito's head radius in rig units), almost no neck,
//   a barrel belly, chunky short-looking limbs, four-fingered hands (three fingers and a thumb), round-toed boots.
// silhouette at thumbnail: a ball on a ball with two big leaf ears sticking up and out like a "Y" and brass goggles on the forehead;
//   reads apart from Kirito (black stick) and Kael (tall thin "Y") by roundness, ears and size.
// colour: muted ochre-olive skin, dusty-rose inner ears; one brass accent (goggles, buckle); amber lenses; the cyan data cube is the glow accent.
// expression: big round eyes under heavy half lids (deadpan default), small pupils, short thin brows, a small mouth, freckles on the snout.
//   The ears carry the mood: up and out (normal), higher (raised, wide), drooped down the sides (sad; a.live.ears = 1). Goggles pull down for work.
// garment: grey prison jumpsuit worn tight over the belly, oil-stained, rolled collar, patched knees (darker grey squares with white stitching),
//   stencil number on the back; a leather tool belt with a brass buckle, a pouch, the data cube in a clip (front left) and a wrench on the right hip.
// material response: matte skin, soft woven suit with heavy oil stains, polished brass goggles and buckle, gunmetal cube with a scratched doodle.
// signature gesture: two taps with the wrench on whatever he checks (a.wrenchAt = 'R'); never looks up when talking; two-finger salute (late).
// walk rhythm: short quick steps (cadence .8, stride .8), a waddle roll in the hips, arms held a little out from the belly.
// Contract: nox417(id = 'NX', { home, keys, scale }) -> tkActor; per frame a.face = 'eyes, brows, mouth' (normal|rage|wide|closed|happy,
//   level|frown|raised|sad, dash|o|shout|grim|zigzag|smile|smirk), a.live = { open, blink, brow, gaze, ears (0 up .. 1 drooped, default from the
//   brows: sad = .85), goggles (0 on the forehead .. 1 over the eyes) }; a.cubeGlow 0..1 (cyan seams, bloom, a small light);
//   a.cubeAt = 'belt' | 'L' | 'R' | 'free' (free: the scene owns o.cube, e.g. scene.attach(o.cube) and moves it); a.wrenchAt = 'belt' | 'L' | 'R'.
//   Pose tip: his arms hang outside the belly, so keep hands at about [.05, +-.36, .7] (Kirito units) and the poles out ([-.3, +-.9, -.4]).

const NOX_FACE = [flatM('#f4eedc'), flatM('#120c08'), flatM('#3a1a14'), flatM('#6b5a2c')];   // sclera, ink, mouth, freckle
function nox417(id = 'NX', opt = {}) {
  const a = tkActor((o, mk) => {
    const skin = cel417('#a08c55', '#3e3520', '#6e6139', .7), skinD = cel417('#86744a', '#2f2817', '#5a4e2f', .5);
    const inner = cel417('#b97c66', '#4e2a22', '#83503f', 0);
    const T = tkFabric('#8d939b', 911, { stains: 46, stain: '14,12,8', fade: 12, seams: [256] });
    const suit = cel417('#9ea4ad', '#4b515b', '#757b85', .8, T), suitD = cel417('#7a808a', '#363b44', '#575d67', .6, T);
    const patch = cel417('#6f757e', '#2c3038', '#4d535c', .4), brass = cel417('#d4a548', '#5c3c12', '#9a6e28', 1);
    const leather = cel417('#6a4a30', '#24160c', '#47301e', .5), steel = cel417('#c3c9d1', '#4a505a', '#8a909a', .9), boot = cel417('#3b342c', '#121010', '#26221d', .5);
    // ---- head: a big round ball, slightly wide; a small snout nose; freckles drawn in the face
    const HX = R_HEAD * 1.24, HY = R_HEAD * 1.27, HZ = R_HEAD * 1.15, HK = HX / (R_HEAD * 1.08);   // HK scales the ears and goggles built for a 1.08 head
    o.head = mk.oval(HX, HY, HZ, skin, 1, (x, y, z) => [x, y, z < 0 ? z * .96 : z]);
    o.face = new THREE.Mesh(new THREE.BufferGeometry(), NOX_FACE); o.head.add(o.face); o.face.scale.set(HX / R_HEAD * 1.02, HY / R_HEAD * 1.02, HZ / R_HEAD * 1.02);
    o.nose = mk.oval(.036, .045, .03, skinD, .55); o.head.add(o.nose); o.nose.position.set(HX * .975, 0, -.036);
    // ---- ears: big leaf ears on pivots at the upper sides; the front face shows a dusty-rose inner ear; a brass ring in the left ear
    o.ears = [-1, 1].map(sd => {
      const pv = new THREE.Group(); o.head.add(pv); pv.position.set(-.035 * HK, sd * HY * .8, .1 * HK); pv.scale.setScalar(HK);
      const leaf = (x, y, z) => { const u = (z + .15) / .3; return [x - .035 * u * u, y * (1.08 - .62 * Math.max(0, u - .35) / .65), z]; };
      const ear = mk.oval(.022, .078, .15, skin, .75, leaf, [0, 0, .14]); pv.add(ear);
      const inn = mk.oval(.008, .052, .105, inner, 0, (x, y, z) => { const u = (z + .105) / .21; return [x - .03 * u * u, y * (1.05 - .6 * Math.max(0, u - .35) / .65), z]; }, [.016, 0, .15]); pv.add(inn);
      if (sd > 0) { const ring = mk.torus(.016, .0045, brass, .3); pv.add(ring); ring.position.set(.0, .05, .085); ring.rotation.set(0, Math.PI / 2, 0); o.earRing = ring; }
      return pv; });
    // ---- goggles: a pivot at the head centre that swings the lenses from the forehead (0) down over the eyes (1)
    o.gog = new THREE.Group(); o.head.add(o.gog); o.gog.scale.setScalar(HK);
    o.strap = mk.torus(.252, .013, leather, .4, Math.PI * 2 - 1.0); o.gog.add(o.strap); o.strap.rotation.z = .5; o.strap.scale.set(1, 1, 1.4);   // round the back only: it ends at the lens cups
    o.lens = [-1, 1].map(sd => {
      const cup = mk.tube(.046, .05, .055, brass, .7); o.gog.add(cup); cup.rotation.y = Math.PI / 2; cup.position.set(.2, sd * .07, 0);
      const rim = mk.torus(.046, .008, brass, .4); o.gog.add(rim); rim.rotation.y = Math.PI / 2; rim.position.set(.255, sd * .07, 0);
      const L = new THREE.Mesh(new THREE.CircleGeometry(.04, 28).rotateY(Math.PI / 2), new THREE.MeshBasicMaterial({ color: hex('#e0962a') })); o.gog.add(L); L.position.set(.257, sd * .07, 0);
      const gl = new THREE.Mesh(new THREE.CircleGeometry(.011, 12).rotateY(Math.PI / 2), new THREE.MeshBasicMaterial({ color: hex('#fff1cf') })); o.gog.add(gl); gl.position.set(.2585, sd * .07 + .014, .016);
      return L; });
    o.bridge = mk.rbox(.02, .05, .018, .006, brass, .5); o.gog.add(o.bridge); o.bridge.position.set(.235, 0, 0);
    o.neck = mk.cap(.1, .065, .06, skin);
    // ---- torso: a round barrel belly (rounded box, bent wide low), rolled collar, zip, back stencil, a chest pocket with a pencil
    { const G = new THREE.SphereGeometry(1, 44, 30).rotateX(Math.PI / 2), P = G.attributes.position;   // the barrel belly: an egg widest low (a sphere keeps UVs for the stains)
      for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), u = (z + 1) / 2, w = .86 + .2 * Math.sin(Math.PI * Math.min(1, u * 1.25));
        P.setXYZ(i, x * .23 * w + (x > 0 ? .035 * (1 - z * z) : 0), y * .26 * w, z * .37); }
      G.computeVertexNormals(); o.chest = mk.geom(G, suit, 1); }
    o.collar = mk.torus(.088, .024, suitD, .5); o.chest.add(o.collar); o.collar.position.set(.0, 0, .315); o.collar.scale.set(1.25, 1.45, 1);
    o.zip = mk.rbox(.006, .012, .4, .003, suitD, 0); o.chest.add(o.zip); o.zip.position.set(.255, 0, -.02); o.zip.rotation.y = -.04; o.zip.scale.z = .85;
    o.pocket = mk.rbox(.012, .075, .07, .006, suitD, .4); o.chest.add(o.pocket); o.pocket.position.set(.21, .1, .17); o.pocket.rotation.set(0, -.55, .35);
    o.pencil = mk.tube(.006, .006, .08, cel417('#d9b23c', '#5a4410', null, .3), .3); o.chest.add(o.pencil); o.pencil.position.set(.205, .115, .16); o.pencil.rotation.set(.15, 0, 0);
    tkDecal(o.chest, tkStencil('R-882', { w: 256, h: 128, seed: 88 }), .16, .08, [-.235, 0, .1], [Math.PI / 2, 0, -Math.PI / 2]);
    o.pelvis = mk.oval(.18, .21, .14, suit, .8);
    // ---- tool belt: a group placed on the pelvis frame each frame
    o.belt = new THREE.Group(); scene.add(o.belt);
    { const b = mk.torus(.215, .022, leather, .45); o.belt.add(b); b.scale.set(1.08, 1.02, 1.25);
      const bk = mk.rbox(.016, .06, .05, .008, brass, .5); o.belt.add(bk); bk.position.set(.235, 0, 0);
      const pouch = mk.rbox(.06, .075, .085, .018, leather, .6); o.belt.add(pouch); pouch.position.set(.1, -.2, -.035); pouch.rotation.z = -.5;
      const flap = mk.rbox(.064, .078, .02, .008, cel417('#5a3c26', '#1c1008', null, .3), .4); pouch.add(flap); flap.position.set(.0, 0, .04);
      for (const [y, x, c] of [[.15, -.05, '#c33c2c'], [.12, -.1, '#3a6fb0']]) { const sdv = mk.tube(.008, .008, .09, cel417(c, '#2a1a1a', null, .3), .35); o.belt.add(sdv); sdv.position.set(x * 1.3, y * 1.4, -.04); sdv.rotation.set(.25, 0, 0); }
      o.clip = mk.rbox(.03, .07, .016, .005, brass, .4); o.belt.add(o.clip); o.clip.position.set(.2, .135, -.045); o.clip.rotation.z = .6; }
    // ---- the data cube: gunmetal with scratches and a smiling robot doodle; cyan seams glow on a.cubeGlow; its own materials
    o.cubeTex = texCanvas(128, 128, (c, w, h) => { const r = rng(57); c.fillStyle = '#9aa0a8'; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 70; i++) { c.strokeStyle = `rgba(${r() < .5 ? '255,255,255' : '20,20,24'},${.2 + r() * .3})`; c.lineWidth = .6 + r(); c.beginPath(); const x = r() * w, y = r() * h; c.moveTo(x, y); c.lineTo(x + (r() - .5) * 40, y + (r() - .5) * 14); c.stroke(); }
      c.strokeStyle = '#2a2d33'; c.lineWidth = 6; c.strokeRect(4, 4, w - 8, h - 8);
      c.strokeStyle = 'rgba(250,250,245,.9)'; c.lineWidth = 3.2; c.lineCap = 'round';   // the robot doodle: square head, antenna, two dot eyes, a smile
      c.strokeRect(40, 46, 48, 40); c.beginPath(); c.moveTo(64, 46); c.lineTo(64, 32); c.stroke(); c.beginPath(); c.arc(64, 29, 3.5, 0, 7); c.stroke();
      c.beginPath(); c.arc(54, 62, 3, 0, 7); c.arc(74, 62, 3, 0, 7); c.fill(); c.beginPath(); c.arc(64, 70, 9, .3, Math.PI - .3); c.stroke(); });
    o.cubeMat = new THREE.MeshBasicMaterial({ map: o.cubeTex, color: hex('#c9ced6') });
    o.cube = mk.geom(new THREE.BoxGeometry(.06, .06, .06), o.cubeMat, .5);
    o.seamMat = new THREE.MeshBasicMaterial({ map: texCanvas(128, 128, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = '#7ff3ff'; c.lineWidth = 5; c.strokeRect(6, 6, w - 12, h - 12);
      c.lineWidth = 3; c.beginPath(); c.moveTo(20, 104); c.lineTo(20, 60); c.lineTo(36, 44); c.moveTo(108, 24); c.lineTo(108, 70); c.lineTo(92, 86); c.stroke(); }),
      color: hex('#ffffff'), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
    o.cubeSeams = new THREE.Mesh(new THREE.BoxGeometry(.0615, .0615, .0615), o.seamMat); o.cube.add(o.cubeSeams); o.cubeSeams.layers.enable(2);
    o.cubeLight = new THREE.PointLight(hex('#6fefff'), 0, .9, 1.8); o.cube.add(o.cubeLight);
    // ---- the wrench: a flat handle, an open-end jaw, a ring at the tail
    o.wrench = new THREE.Group(); scene.add(o.wrench);
    { const hdl = mk.rbox(.012, .028, .2, .006, steel, .5); o.wrench.add(hdl);
      const jaw = mk.geom(new THREE.TorusGeometry(.028, .01, 8, 20, 4.6).rotateZ(-.7).rotateY(Math.PI / 2), steel, .5); o.wrench.add(jaw); jaw.position.z = .125;
      const ring = mk.geom(new THREE.TorusGeometry(.016, .007, 8, 20).rotateY(Math.PI / 2), steel, .4); o.wrench.add(ring); ring.position.z = -.112;
      const grip = mk.rbox(.016, .032, .07, .008, cel417('#b0442c', '#3a120a', null, .3), .4); o.wrench.add(grip); grip.position.z = -.04; }
    for (const s of ['L', 'R']) {
      o['shp' + s] = mk.oval(.1, .09, .085, suit, .8);
      o['ua' + s] = mk.cap(.29, .062, .055, suit); o['fa' + s] = mk.cap(.27, .056, .046, suit);
      o['elb' + s] = mk.oval(.055, .055, .05, suit, .5); o['cuff' + s] = mk.torus(.048, .016, suitD, .4);
      buildHand(o, s, skin, skin, (l, a1, b1, m) => mk.cap(l * 1.02, a1 * 1.28, b1 * 1.28, m), (a1, b1, c1, m, ol, sq, off) => mk.oval(a1 * 1.12, b1 * 1.06, c1 * 1.18, m, .78, sq, off));
      o['gcf' + s].visible = false; o['f3a' + s].visible = false; o['f3b' + s].visible = false;   // four-fingered: three fingers and a thumb
      o['tg' + s] = mk.cap(.4, .11, .088, suit); o['sh' + s] = mk.cap(.38, .082, .07, suit);
      o['kp' + s] = mk.rbox(.026, .12, .12, .012, patch, .5, (x, y, z) => [x - 2.2 * y * y, y, z]);   // knee patch, curved round the knee
      tkDecal(o['kp' + s], texCanvas(128, 128, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(235,232,222,.9)'; c.lineWidth = 3; c.setLineDash([7, 6]); c.strokeRect(10, 10, w - 20, h - 20);
        c.setLineDash([]); c.fillStyle = 'rgba(15,12,8,.35)'; c.beginPath(); c.ellipse(w * .6, h * .4, 22, 14, .5, 0, 7); c.fill(); }), .115, .115, [.0135, 0, 0], [Math.PI / 2, 0, Math.PI / 2]);
      o['ank' + s] = mk.torus(.064, .018, suitD, .45);
      o['ft' + s] = mk.oval(.135, .07, .058, boot, .85, (x, y, z) => [x, y * (1 + .12 * Math.max(0, x / .135)), z < 0 ? z * .7 : z * (1 - .35 * Math.max(0, x / .135))], [.05, 0, -.026]);
    }
    const handB = (J, s, sd, d) => { const X = d.clone(); let Z = ap(J.Mc, 0, sd, 0); Z.addScaledVector(X, -Z.dot(X)); if (Z.lengthSq() < 1e-4) Z = ap(J.Mc, 0, 0, 1); Z.normalize();
      const Y = Z.clone().cross(X).multiplyScalar(-sd).normalize(); return { X, Y, Z }; };
    return (J, t) => {
      const lv = a.live || {}, w = tkFaceWords(a.face);
      place(o.head, J.hc.clone().add(ap(J.Mh, -.01, 0, .02)), J.Mh);
      const sad = w.b === 'sad';   // tkFace's 'sad' tilts the lids up at the outer corners (reads angry on his heavy lids): draw his own sad brows, level lids
      tkFace(o.face, { eyeR: .036, eyeH: 1.0, eyeX: .074, eyeY: .03, pupil: .42, iris: 1, sclera: 0, brow: sad ? 0 : .026, browY: .085, browC: 1, browW: .9, mouthY: -.088, mouthW: .03, mouthC: 2, lids: sad ? .44 : .36, lw: .016,
        extra: (F) => { for (const sd of [-1, 1]) for (const [u, v] of [[.045, -.045], [.062, -.052], [.052, -.062]]) F.fan(ell(sd * u, v, .0045, .0045, 8), 3, .005);
          if (sad) for (const sd of [-1, 1]) F.stroke(quad([sd * .045, .1], [sd * .075, .096], [sd * .102, .078]), .016, .011, 1, .0047); } }, sad ? `${w.e}, level, ${w.m}` : a.face || 'normal, level, dash', lv);
      // ears: rest up and out; raised/wide lift them; sad (or live.ears) droops them down the sides; a lagging flick every few seconds
      const droop = clamp(lv.ears ?? (w.b === 'sad' ? .85 : w.e === 'closed' ? .3 : 0), 0, 1), lift = w.b === 'raised' || w.e === 'wide' ? .22 : 0;
      o.ears.forEach((pv, i) => { const sd = i ? 1 : -1, ph = (t * .27 + i * .41) % 1, flick = ph < .05 ? Math.sin(ph / .05 * Math.PI) * .22 : 0;
        const ang = .78 - lift + droop * 1.3 + flick + .02 * Math.sin(t * 2.1 + i);
        pv.rotation.set(-sd * ang, .25 * droop, -sd * .25 * (1 - droop), 'XYZ'); });
      o.gog.rotation.set(0, -(.72 - .6 * clamp(lv.goggles || 0, 0, 1)), 0);
      segPlace(o.neck, J.neck.clone().sub(ap(J.Mc, 0, 0, .06)), J.hc.clone().sub(ap(J.Mh, 0, 0, HZ * .6)));
      place(o.chest, J.hip.clone().add(ap(J.Mc, 0, 0, .19)), J.Mc); place(o.pelvis, J.hip, J.Mp);
      place(o.belt, J.hip.clone().add(ap(J.Mp, .015, 0, .0)), J.Mp);
      for (const [s, sd] of [['L', 1], ['R', -1]]) {
        const sh = J['sh' + s], el = J['el' + s], wr = J['wr' + s], d = d0(wr.clone().sub(el));
        place(o['shp' + s], sh.clone().add(ap(J.Mc, 0, sd * .015, .01)), J.Mc);
        segPlace(o['ua' + s], sh, el); segPlace(o['fa' + s], el, wr); o['elb' + s].position.copy(el);
        o['cuff' + s].position.copy(wr.clone().addScaledVector(d, -.025)); o['cuff' + s].quaternion.setFromUnitVectors(ZUP, d);
        poseHand(o, s, sd, J, d);
        segPlace(o['tg' + s], J['hj' + s], J['kn' + s]); segPlace(o['sh' + s], J['kn' + s], J['an' + s]);
        { const up = d0(J['kn' + s].clone().sub(J['an' + s])), thd = d0(J['kn' + s].clone().sub(J['hj' + s])), f = thd.clone().sub(up).normalize();   // knee front: the bisector of thigh and shin
          if (f.lengthSq() < .5) f.copy(J.fdir); f.addScaledVector(up, -f.dot(up)); d0(f); const sdv = up.clone().cross(f).normalize();
          place(o['kp' + s], J['kn' + s].clone().addScaledVector(f, .086).addScaledVector(up, -.015), new THREE.Matrix4().makeBasis(f, sdv, up)); }
        o['ank' + s].position.copy(J['an' + s].clone().add(V3(0, 0, .03))); o['ank' + s].quaternion.setFromUnitVectors(ZUP, d0(J['kn' + s].clone().sub(J['an' + s])));
        place(o['ft' + s], J['an' + s].clone().add(V3(0, 0, -.022)), tkFeetBasis(J));
      }
      // cube: in its belt clip, in a palm, or free (the scene owns it)
      const g = clamp(a.cubeGlow || 0, 0, 1); o.seamMat.opacity = g; o.cubeLight.intensity = 1.4 * g; o.cubeMat.color.set(hex('#c9ced6')).lerp(hex('#e8fbff'), g * .5);
      if (a.cubeAt === 'L' || a.cubeAt === 'R') { const s = a.cubeAt, sd = s === 'L' ? 1 : -1, wr = J['wr' + s], B = handB(J, s, sd, d0(wr.clone().sub(J['el' + s])));
        if (o.cube.parent !== a.root) a.root.add(o.cube);
        place(o.cube, wr.clone().addScaledVector(B.X, .075).addScaledVector(B.Z, -.045), new THREE.Matrix4().makeBasis(B.X, B.Y, B.Z)); }
      else if (a.cubeAt !== 'free') { if (o.cube.parent !== o.belt) o.belt.add(o.cube); o.cube.position.set(.215, .15, -.02); o.cube.rotation.set(0, 0, .6); }
      if (a.wrenchAt === 'L' || a.wrenchAt === 'R') { const s = a.wrenchAt, sd = s === 'L' ? 1 : -1, wr = J['wr' + s], B = handB(J, s, sd, d0(wr.clone().sub(J['el' + s])));
        if (o.wrench.parent !== a.root) a.root.add(o.wrench);
        place(o.wrench, wr.clone().addScaledVector(B.X, .07).addScaledVector(B.Z, -.01).addScaledVector(B.Y, .05), new THREE.Matrix4().makeBasis(B.X, B.Y.clone().cross(B.X).normalize(), B.Y)); }
      else { if (o.wrench.parent !== o.belt) o.belt.add(o.wrench); o.wrench.position.set(-.03, -.235, -.07); o.wrench.rotation.set(-.12, .2, 0); }
      return J;
    };
  }, { id, home: opt.home, keys: opt.keys, scale: opt.scale ?? .8 });
  a.face = 'normal, level, dash'; a.live = {}; a.cubeGlow = 0; a.cubeAt = 'belt'; a.wrenchAt = 'belt';
  if (!opt.keys) KEYS[id] = [[0, tkAt(0, { LH: [.05, .36, .7], RH: [.05, -.36, .7], poleL: [-.3, .9, -.4], poleR: [-.3, -.9, -.4], LF: [.09, .13], RF: [-.08, -.13], cL: .35, cR: .35 })]];
  return a;
}
