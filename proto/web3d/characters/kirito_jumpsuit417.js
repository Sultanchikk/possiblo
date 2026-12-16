// Kirito in jumpsuit_417, year 100 (tartarus c01, c07-c09): the approved 417 head and face (face417), the white lightning mark,
// a lean athletic body (BIBLE §5: athletic from c07), a faded and patched grey prison jumpsuit with the sleeves rolled to the elbow,
// "417" stencilled big on the back and small on the chest pocket, the bracelet-timer locked over the old Earth handcuff ring with three
// broken chain links (anchor 1), and a black earpiece in the right ear.
// Contract: kiritoJumpsuit417(opt) -> tkActor { who:'K', o, root, poseVisual(J, t) }; set a.face = state for face417 and a.display(text) for the bracelet.

const KJ_SKIN = () => cel417('#15171C', '#0b0d15', null, 1);
function kiritoJumpsuit417(opt = {}) {
  const wear = opt.wear ?? 1;   // 0 new and baggy (c04) .. 1 year 100: faded, patched, sleeves rolled
  const slim = opt.build === 'slim';   // BIBLE: slim in Parts 3-4 (narrow shoulders, thin arms; the suit hangs loose), toned from c05_s061, athletic from c07
  const a = tkActor((o, mk) => {
    const skin = KJ_SKIN();
    const suitTex = tkFabric('#8d939b', 417, { stains: 22, fade: 12, seams: [256] });
    const suit = cel417('#a3a9b2', '#4f5560', '#7b818b', .8, suitTex), suitD = cel417('#7c828c', '#3a3f48', '#5b616b', .6, suitTex);
    const steel = cel417('#c8ccd2', '#4c525c', '#8e949d', .9), black = cel417('#202228', '#07080b', '#121318', .7);
    // head, face, lightning mark
    o.head = mk.geom(new THREE.SphereGeometry(R_HEAD, 56, 40), skin);
    o.face = new THREE.Mesh(new THREE.BufferGeometry(), facePalette417); o.head.add(o.face);
    { const F = new Face(), x = -0.104, y = 0.146, s = 0.95;   // the bolt, high on his right temple (lib/Kirito.js bolt(), the 2D design)
      F.fan([[x, y + .05 * s], [x + .03 * s, y + .05 * s], [x + .012 * s, y + .012 * s], [x + .035 * s, y + .012 * s], [x - .012 * s, y - .05 * s], [x + .004 * s, y - .006 * s], [x - .018 * s, y - .006 * s]].reverse(), 0, .0042);
      o.bolt = new THREE.Mesh(new THREE.BufferGeometry(), facePalette417); setGeo(o.bolt, F.vs, F.fs, F.mi); o.head.add(o.bolt); }
    // earpiece (right ear = -Y of the head) with a tiny comm LED
    o.ear = mk.oval(.022, .016, .026, black, .5); o.head.add(o.ear); o.ear.position.set(-.01, -R_HEAD * .985, -.01);
    o.earLed = new THREE.Mesh(new THREE.SphereGeometry(.0045, 8, 6), flatM('#9fe8ff', 2.2)); o.earLed.layers.enable(2); o.ear.add(o.earLed); o.earLed.position.set(.008, -.016, .004);
    o.neck = mk.cap(.13, .047, .044, skin);
    // torso: lean V (wider at the shoulders), chest a little forward; the jumpsuit top
    o.chest = mk.rbox(.25, .335, .6, .085, suit, 1, (x, y, z) => { const u = Math.max(0, (z + .3) / .6); return slim ? [x * .92, y * (.84 + .16 * u ** 1.4), z] : [x * (1 + .1 * Math.max(0, u - .45)), y * (.86 + .26 * u ** 1.4), z]; });
    o.collar = mk.torus(.085, .02, suitD, .6); o.chest.add(o.collar); o.collar.position.z = .3; o.collar.scale.set(1.05, 1.25, 1);
    for (const sd of [-1, 1]) { const lap = mk.rbox(.012, .075, .11, .005, suitD, .5); o.chest.add(lap); lap.position.set(.122, sd * .045, .25); lap.rotation.set(sd * .5, -.25, 0); }
    o.zip = mk.rbox(.006, .012, .42, .003, suitD, 0); o.chest.add(o.zip); o.zip.position.set(.131, 0, .02);
    o.pocket = mk.rbox(.008, .095, .085, .006, suitD, .45); o.chest.add(o.pocket); o.pocket.position.set(.134, .085, .16);
    tkDecal(o.pocket, tkStencil('417', { w: 256, h: 128, seed: 3 }), .085, .042, [.006, 0, -.004]);
    tkDecal(o.chest, tkStencil('417', { w: 512, h: 256, seed: 9, size: 200 }), .27, .135, [-.142, 0, .13], [Math.PI / 2, 0, -Math.PI / 2]);
    if (wear > .5) { const patch = texCanvas(128, 128, (c, w, h) => { c.fillStyle = '#6f7580'; c.fillRect(8, 8, w - 16, h - 16); c.strokeStyle = 'rgba(20,20,24,.8)'; c.lineWidth = 3; c.setLineDash([7, 5]); c.strokeRect(12, 12, w - 24, h - 24); });
      tkDecal(o.chest, patch, .07, .06, [-.131, -.1, -.12], [Math.PI / 2, 0, -Math.PI / 2]); }
    o.waist = mk.torus(.15, .022, suitD, .5); o.chest.add(o.waist); o.waist.position.z = -.16; o.waist.scale.set(.85, 1.02, 1);
    o.pelvis = mk.oval(.13, .155, .12, suit, .8);
    for (const s of ['L', 'R']) {
      o['shp' + s] = mk.oval(.088, .085, .07, suit);
      o['ua' + s] = mk.cap(.29, slim ? .04 : .05, slim ? .035 : .043, skin);   // under the sleeve: biceps
      o['sleeve' + s] = mk.tube(slim ? .088 : .084, slim ? .078 : .07, wear > .5 ? .2 : .44, suit);
      o['roll' + s] = mk.torus(.066, .022, suitD, .55); o['roll' + s].scale.set(1, 1, 1.5);
      o['fa' + s] = mk.cap(.27, slim ? .035 : .043, slim ? .027 : .03, skin);   // lean forearm: thick near the elbow
      buildHand(o, s, skin, skin, (l, a1, b1, m) => mk.cap(l, a1, b1, m), (a1, b1, c1, m, ol, sq, off) => mk.oval(a1, b1, c1, m, .78, sq, off)); o['gcf' + s].visible = false;
      o['tg' + s] = mk.cap(.4, .095, .078, suit); o['sh' + s] = mk.cap(.38, .074, .062, suit);
      o['ank' + s] = mk.torus(.064, .017, suitD, .5);
      o['ft' + s] = mk.oval(.112, .05, .042, cel417('#3a3d45', '#111318', '#24272e', .6), .9, (x, y, z) => [x, y, z < 0 ? z : z * (.85 - .3 * x / .11)], [.045, 0, -.03]);
      o['sole' + s] = mk.oval(.118, .054, .012, cel417('#e9e7e1', '#9b998f', null, .3), .5, null, [.045, 0, -.069]);
    }
    // bracelet-timer over the old Earth handcuff ring (left wrist), three broken chain links
    o.band = mk.tube(.05, .047, .062, black, .6); o.band.material = cel417('#16171b', '#050507', '#0d0e11', 1);
    const dc = document.createElement('canvas'); dc.width = 256; dc.height = 112; const dtx = new THREE.CanvasTexture(dc); dtx.colorSpace = THREE.SRGBColorSpace;
    o.screen = new THREE.Mesh(new THREE.PlaneGeometry(.062, .027), new THREE.MeshBasicMaterial({ map: dtx, toneMapped: false })); o.screen.layers.enable(2); o.band.add(o.screen);
    o.screen.position.set(.051, 0, .031); o.screen.rotation.set(Math.PI / 2, 0, Math.PI / 2, 'ZXY');
    o.ring = mk.torus(.052, .009, steel, .5);
    o.links = [0, 1, 2].map(i => { const l = mk.torus(.017, .005, steel, .4); l.scale.set(1, 1.45, 1); return l; });
    o.glowLight = new THREE.PointLight(hex('#eaf4ff'), 0, .6, 2); scene.add(o.glowLight);
    let shown = null, a_display;
    a_display = (text, glow = 1) => {
      if (text === shown) return; shown = text; const c = dc.getContext('2d');
      c.fillStyle = '#05070a'; c.fillRect(0, 0, 256, 112);
      if (text) { c.font = 'bold 84px "DejaVu Sans Mono", monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.shadowColor = '#bfe6ff'; c.shadowBlur = 18 * glow; c.fillStyle = '#f4fbff'; c.fillText(text, 128, 60); c.shadowBlur = 0;
        c.fillStyle = 'rgba(255,255,255,.06)'; for (let y = 0; y < 112; y += 4) c.fillRect(0, y, 256, 1); }
      dtx.needsUpdate = true;
    };
    a_display(null);
    o.display = (text, glow) => a_display(text, glow);
    // pose: same joint contract as protagonist417 (J from rig), plus cloth and chain lag sampled from the rig's own history
    return (J, t) => {
      place(o.head, J.hc, J.Mh); segPlace(o.neck, J.neck.clone().sub(ap(J.Mc, 0, 0, .04)), J.hc.clone().sub(ap(J.Mh, 0, 0, R_HEAD * .9)));
      place(o.chest, J.hip.clone().add(ap(J.Mc, 0, 0, .21)), J.Mc); place(o.pelvis, J.hip.clone().add(ap(J.Mp, 0, 0, .0)), J.Mp);
      if (a.face) face417(o.face, a.face);
      for (const [s, sd] of [['L', 1], ['R', -1]]) {
        const sh = J['sh' + s], el = J['el' + s], wr = J['wr' + s], d = wr.clone().sub(el).normalize(), du = el.clone().sub(sh).normalize();
        place(o['shp' + s], sh.clone().add(ap(J.Mc, 0, sd * .015, .0)), J.Mc);
        segPlace(o['ua' + s], sh, el); segPlace(o['sleeve' + s], sh.clone().addScaledVector(du, -.02), el);
        const roll = el.clone().addScaledVector(du, -.03); o['roll' + s].position.copy(roll); o['roll' + s].quaternion.setFromUnitVectors(ZUP, du);
        segPlace(o['fa' + s], el, wr); poseHand(o, s, sd, J, d);
        segPlace(o['tg' + s], J['hj' + s], J['kn' + s]); segPlace(o['sh' + s], J['kn' + s], J['an' + s]);
        const dl = J['an' + s].clone().sub(J['kn' + s]).normalize(); o['ank' + s].position.copy(J['an' + s].clone().addScaledVector(dl, -.035)); o['ank' + s].quaternion.setFromUnitVectors(ZUP, dl);
        const air = J.p.air; let fd = J.fdir.clone(); fd.z *= air; fd.normalize();
        let up = V3(0, 0, 1).lerp(ap(J.Mp, 1, 0, 0), air); const side = up.clone().cross(fd).normalize(); up = fd.clone().cross(side).normalize();
        const B = new THREE.Matrix4().makeBasis(fd, side, up); place(o['ft' + s], J['an' + s], B); place(o['sole' + s], J['an' + s], B);
      }
      // bracelet: band 6 cm behind the wrist joint on the forearm, ring just behind it, chain hangs and lags (pendulum on the wrist's velocity)
      const wr = J.wrL, el = J.elL, d = wr.clone().sub(el).normalize();
      const bandC = wr.clone().addScaledVector(d, -.045);
      o.band.position.copy(bandC.clone().addScaledVector(d, -.031)); o.band.quaternion.setFromUnitVectors(ZUP, d);
      { const want = (a.screenFace ? a.screenFace.clone() : ap(J.Mc, 1, 0, .6)); want.addScaledVector(d, -want.dot(d));   // the LED face turns toward a.screenFace (world dir) or forward-up
        const X = want.lengthSq() > 1e-6 ? want.normalize() : ap(J.Mc, 1, 0, 0), Y = d.clone().cross(X); o.band.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, d));
        o.screen.rotation.set(Math.PI / 2, 0, Math.PI / 2, 'ZXY'); if (a.screenFlip) o.screen.rotateZ(Math.PI); }   // a.screenFlip: digits upright when the wrist points down at the camera
      const ringC = bandC.clone().addScaledVector(d, -.075); o.ring.position.copy(ringC); o.ring.quaternion.setFromUnitVectors(ZUP, d);
      const J0 = rig(a.id, Math.max(0, t - 1 / 30)), J1 = rig(a.id, Math.max(0, t - 2 / 30));
      const vel = wr.clone().sub(J0.wrL).multiplyScalar(30), acc = vel.clone().sub(J0.wrL.clone().sub(J1.wrL).multiplyScalar(30)).multiplyScalar(30);
      const g = V3(0, 0, -9.8).sub(acc.clone().multiplyScalar(.6)).add(vel.clone().multiplyScalar(-.4)); g.add(V3(Math.sin(t * 3.1) * .25, Math.cos(t * 2.3) * .2, 0));
      const hang = g.normalize(); if (a.chainAway) hang.lerp(a.chainAway, .75).normalize();   // macro shots: swing the links behind the wrist, off the digits
      let p0 = ringC.clone().addScaledVector(d, -.004).add(hang.clone().multiplyScalar(.05));
      o.links.forEach((l, i) => { const dir = hang.clone().lerp(d.clone().negate(), .12 * (2 - i)).normalize(); const c = p0.clone().addScaledVector(dir, .02 + i * .03);
        l.position.copy(c); const q = new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), dir); l.quaternion.copy(q); if (i % 2) l.rotateY(Math.PI / 2); });
      o.glowLight.position.copy(o.band.position).add(ap(J.Mc, .08, .02, .05));
      o.band.visible = a.bandOn ?? true;   // c04: the band goes on in c04_s005; before that only the old cuff ring and its three links
      return J;
    };
  }, { id: 'K', home: opt.home || [V3(), 0], keys: opt.keys });
  a.display = (text, glow) => { a.o.display(text, glow); a.o.glowLight.intensity = text ? 1.6 * (glow ?? 1) : 0; };
  a.face = 'idle';
  return a;
}
