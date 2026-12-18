// sets/tartarus/summit.js: summit_hall (BIBLE §4; c10_s026-s061, c11 reuse). Built on sets/tartarus/kit.js.
// Clutter list: a huge dark hall; the stage (raised 1.0 m, black gloss with a lit edge strip) with the glass podium and its mic; the giant
// screen behind (16 x 7 m, the Helix logo or a feed: S.screen(mode, t, o)); two side screens with the world map; rows of red seats rising
// in tiers with the audience; the central aisle (carpet runner); the camera crane over the aisle; a row of broadcast cameras on tripods
// with red LIVE lights at the stage foot; the sound desk on a riser mid-hall; the glass control booth high at the back; truss with par
// lamps over the stage; exit signs, a fire bucket by the stage stairs; cables taped across the floor. Live: LIVE lights blink, the screen,
// the crane arm sways, dust in the stage key.
// Plan in metres (Z up): the stage x -9..9, y 8..14, top z 1.0, front edge y 8; the podium at (0, 9.6); the screen plane at y 14.5, z 1.5..8.5;
// the aisle along Y at x 0 (y -14..7.5), seat rows y -12..6 every 1.1 m (blocks x -12..-1.2 and 1.2..12, each row 0.12 m higher toward -Y);
// cameras at the stage foot y 6.6, x -5, -2.2, 2.2, 5 (lenses face +Y); the crane base at (-3, 2); the control booth at (0, -14.5, 5).
// API: const SU = summitSet(); SU.light(t, o) (o.house 0..1 lights, o.exposed 0..1 screen light flood, o.dark 0..1); SU.screen(mode, t, o)
//   modes 'logo' | 'black' | 'feed' (o.draw(c, w, h) paints) | 'split'; SU.camLens(i) world lens point; SU.seat(row, col) world seat point;
//   SU.podium (group), SU.crane (group, arm rotates), SU.STAGE_Z (1.0).
function summitSet() {
  return SK.build('summit_hall', root => {
    const { T, mat, col, B, sign, rep, glowM } = SK, r = rng(1101);
    const S = root.userData; S.STAGE_Z = 1.0;
    // ---------------------------------------------------------------- shell: floor, walls, ceiling (dark house)
    B(30, 32, .05, mat(rep(T.carpet('#2a2230', 1102), 8, 8), '#0a080c'), [0, 0, -.025]);
    const wallM = col('#1c1c24', '#08080c', '#121218', .2);
    B(.2, 32, 12, wallM, [-15, 0, 6]); B(.2, 32, 12, wallM, [15, 0, 6]); B(30, .2, 12, wallM, [0, -16, 6]); B(30, .2, 12, wallM, [0, 16, 6]);
    B(30, 32, .1, col('#0e0e14', '#040406'), [0, 0, 12]);
    for (let i = -14; i <= 14; i += 3.5) B(.35, .35, 12, col('#24242e', '#08080c', null, .3), [i < 0 ? -14.8 : 14.8, i, 6]);   // wall ribs
    // ---------------------------------------------------------------- the stage, its lit edge, stairs, the glass podium
    const stM = col('#111216', '#030304', '#0a0a0c', .9);
    B(18, 6, 1.0, stM, [0, 11, .5]);
    const edge = new THREE.Mesh(new THREE.BoxGeometry(18, .04, .05), glowM('#8ad8ff', 1.4)); edge.position.set(0, 7.99, .97); edge.layers.enable(2); scene.add(edge);
    for (const sd of [-1, 1]) for (let k = 0; k < 4; k++) B(1.6, .35, .25 * (k + 1), stM, [sd * 7.8, 7.6 - k * .35 + .35 * 3 - 1.05, .125 * (k + 1)]);
    S.podium = new THREE.Group(); S.podium.position.set(0, 9.6, 1.0); scene.add(S.podium);
    const pgl = new THREE.Mesh(new THREE.BoxGeometry(.9, .55, 1.15), new THREE.MeshBasicMaterial({ color: 0xa8d8e8, transparent: true, opacity: .28, depthWrite: false })); pgl.position.z = .575; S.podium.add(pgl);
    const pe = new THREE.LineSegments(new THREE.EdgesGeometry(pgl.geometry), new THREE.LineBasicMaterial({ color: 0xd8f4ff })); pgl.add(pe);
    const plogo = new THREE.Mesh(new THREE.PlaneGeometry(.5, .5), new THREE.MeshBasicMaterial({ map: texCanvas(256, 256, c => { c.clearRect(0, 0, 256, 256); helixLogo417(c, 128, 128, 80, '#dfe6f2'); }), transparent: true, depthWrite: false }));
    plogo.position.set(0, -.28, .7); plogo.rotation.x = Math.PI / 2; S.podium.add(plogo);
    const mic = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0, -.1, 1.15), V3(0, -.18, 1.35), V3(0, -.3, 1.42)]), 10, .008, 5), col('#1a1a1e', '#000')); S.podium.add(mic);
    // ---------------------------------------------------------------- the giant screen (canvas) and two side screens with the world map
    S.scv = document.createElement('canvas'); S.scv.width = 1600; S.scv.height = 700; S.stex = new THREE.CanvasTexture(S.scv); S.stex.colorSpace = THREE.SRGBColorSpace;
    S.scr = new THREE.Mesh(new THREE.PlaneGeometry(16, 7), new THREE.MeshBasicMaterial({ map: S.stex, toneMapped: false, color: 0x8c8c8c })); S.scr.position.set(0, 14.5, 5); S.scr.rotation.set(Math.PI / 2, 0, 0); S.scr.layers.enable(2); scene.add(S.scr);
    B(16.4, .3, 7.4, col('#08080a', '#000'), [0, 14.7, 5]);
    const mapT = texCanvas(800, 450, (c, w, h) => { c.fillStyle = '#06101e'; c.fillRect(0, 0, w, h); c.fillStyle = '#1e4a7a'; const rr = rng(1103); for (let k = 0; k < 7; k++) { c.beginPath(); const cx = rr() * w, cy = h * (.25 + rr() * .5); for (let i = 0; i <= 14; i++) { const a = i / 14 * 7, rad = 40 + rr() * 70; c.lineTo(cx + Math.cos(a) * rad * 1.4, cy + Math.sin(a) * rad); } c.fill(); }
      c.strokeStyle = 'rgba(120,200,255,.5)'; c.lineWidth = 2; for (let k = 0; k < 14; k++) { c.beginPath(); c.moveTo(rr() * w, rr() * h); c.quadraticCurveTo(w / 2, 0, rr() * w, rr() * h); c.stroke(); } c.fillStyle = '#dfe6f2'; c.font = 'bold 30px sans-serif'; c.fillText('GLOBAL ECONOMIC SUMMIT', 30, 50); });
    for (const sd of [-1, 1]) { const m = sign(6, 3.4, mapT, V3(sd * 12, 13.5, 5.5), V3(-sd * .45, -1, 0).normalize(), true); }
    // ---------------------------------------------------------------- seats in tiers with the central aisle and a carpet runner
    const seatM = col('#8a1e26', '#2a0608', '#5a1418', .4), frameM = col('#2a2a30', '#08080a');
    S.seatPos = []; const tierZ = row => Math.max(0, (6 - (6 - row * 1.1)) * 0) + row * .12;
    for (let row = 0; row < 17; row++) { const y = 6 - row * 1.1, z = row * .12; B(26, 1.1, z + .01, col('#1a1820', '#060508'), [0, y, z / 2]); S.seatPos.push([]);
      for (const [x0, x1] of [[-12, -1.2], [1.2, 12]]) for (let x = x0 + .3; x < x1; x += .62) { const s2 = new THREE.Group(); s2.position.set(x, y, z); scene.add(s2);
        const sb = new THREE.Mesh(new THREE.BoxGeometry(.5, .5, .1), seatM); sb.position.z = .45; s2.add(sb); const bk = new THREE.Mesh(new THREE.BoxGeometry(.5, .08, .55), seatM); bk.position.set(0, -.25, .75); bk.rotation.x = .1; s2.add(bk); const lg = new THREE.Mesh(new THREE.BoxGeometry(.06, .4, .4), frameM); lg.position.set(-.27, 0, .2); s2.add(lg);
        S.seatPos[row].push(V3(x, y, z)); } }
    B(1.6, 26, .02, mat(rep(T.carpet('#5a1a20', 1104), 1, 10), '#1a0406'), [0, -6.5, .012]);
    S.seat = (row, i) => S.seatPos[row][i].clone();
    // ---------------------------------------------------------------- broadcast cameras with LIVE lights, the crane, the sound desk, the booth
    S.cams = []; S.live = [];
    for (const x of [-5, -2.2, 2.2, 5]) { const cg = new THREE.Group(); cg.position.set(x, 6.6, 0); scene.add(cg);
      for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2; const leg = new THREE.Mesh(new THREE.CylinderGeometry(.02, .02, 1.5, 6), frameM); leg.position.set(Math.cos(a) * .3, Math.sin(a) * .3, .7); leg.rotation.set(-Math.sin(a) * .2, Math.cos(a) * .2, 0); cg.add(leg); }
      const body = new THREE.Mesh(new RoundedBoxGeometry(.32, .55, .3, 3, .04), col('#2a2c32', '#0a0a0c', null, .6)); body.position.z = 1.55; cg.add(body); body.add(new THREE.Mesh(body.geometry, inkMat(.004)));
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(.09, .1, .3, 16), col('#111', '#000', null, 1)); lens.position.set(0, .4, 1.55); cg.add(lens);
      const lv = new THREE.Mesh(new THREE.SphereGeometry(.035, 10, 8), glowM('#ff2020', 2)); lv.position.set(0, .05, 1.74); lv.layers.enable(2); cg.add(lv); S.live.push(lv);
      S.cams.push(cg); }
    S.camLens = i => S.cams[i].localToWorld(V3(0, .55, 1.55));
    S.crane = new THREE.Group(); S.crane.position.set(-3, 2, 0); scene.add(S.crane);
    const cb = new THREE.Mesh(new THREE.CylinderGeometry(.35, .45, 1.6, 16).rotateX(Math.PI / 2), frameM); cb.position.z = .8; S.crane.add(cb);
    S.arm = new THREE.Group(); S.arm.position.z = 1.7; S.crane.add(S.arm); const arm = new THREE.Mesh(new THREE.BoxGeometry(6, .18, .18), col('#3a3c44', '#0a0a0c', null, .6)); arm.position.x = 1.5; S.arm.add(arm);
    const head = new THREE.Mesh(new RoundedBoxGeometry(.3, .4, .3, 3, .04), col('#2a2c32', '#0a0a0c', null, .6)); head.position.set(4.4, 0, -.25); S.arm.add(head);
    B(3, 1.2, 1.0, col('#2a2a30', '#08080a', null, .4), [7, -6, 1.3 + .5]); B(3.4, 1.6, 1.3, col('#1a1a20', '#060608'), [7, -6, .65]);
    const deskT = texCanvas(512, 128, c => { c.fillStyle = '#101014'; c.fillRect(0, 0, 512, 128); const rr = rng(1105); for (let i = 0; i < 90; i++) { c.fillStyle = rr() < .2 ? '#40ff70' : rr() < .3 ? '#ffb030' : '#5a5e68'; c.fillRect(rr() * 500, rr() * 120, 8, 14); } });
    sign(2.9, 1.0, deskT, V3(7, -6, 2.32), V3(0, 0, 1), true, V3(0, 1, 0));
    const booth = new THREE.Mesh(new THREE.BoxGeometry(8, .1, 2.6), new THREE.MeshBasicMaterial({ color: 0x8ac0ff, transparent: true, opacity: .25, depthWrite: false })); booth.position.set(0, -15.3, 6); scene.add(booth);
    S.boothL = new THREE.PointLight(0x8ac0ff, 0, 8, 1.6); S.boothL.position.set(0, -15.6, 6); scene.add(S.boothL);
    B(8.2, 1.4, .2, col('#1c1c24', '#08080c'), [0, -15.3, 4.6]);
    // ---------------------------------------------------------------- truss with par lamps, exit signs, fire bucket, cables
    B(20, .35, .35, frameM, [0, 7.4, 9.5]); B(20, .35, .35, frameM, [0, 12, 10.5]);
    S.pars = []; for (let i = -4; i <= 4; i++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.14, .18, .3, 12), col('#1a1a1e', '#000', null, .7)); p.position.set(i * 2.1, 7.4, 9.2); p.rotation.x = -.7; scene.add(p);
      const gl2 = new THREE.Mesh(new THREE.CircleGeometry(.13, 16), glowM('#fff4d8', 2)); gl2.position.set(i * 2.1, 7.29, 9.06); gl2.rotation.x = Math.PI / 2 + .7; gl2.layers.enable(2); scene.add(gl2); S.pars.push(gl2); }
    const exT = texCanvas(256, 96, c => { c.fillStyle = '#0a6a2a'; c.fillRect(0, 0, 256, 96); c.fillStyle = '#e8fff0'; c.font = 'bold 56px sans-serif'; c.fillText('EXIT', 60, 68); });
    for (const x of [-12, 12]) sign(1.0, .38, exT, V3(x, -15.85, 3.2), V3(0, 1, 0), true);
    const bucket = new THREE.Mesh(new THREE.CylinderGeometry(.18, .14, .35, 14).rotateX(Math.PI / 2), col('#c8201a', '#4a0806', null, .6)); bucket.position.set(-6.2, 7.2, .175); scene.add(bucket);
    for (let i = 0; i < 6; i++) { const pts = [V3(-5 + i * 2, 6.5, .02), V3(-4 + i * 1.7 + r() * .5, 3 - r() * 2, .02), V3(-2 + i, -2 - r() * 3, .02)]; const cbl = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, .015, 5), col('#111', '#000')); scene.add(cbl); }
    // dust in the stage key
    const dG = new THREE.BufferGeometry(), dN = 400, dP = new Float32Array(dN * 3); for (let i = 0; i < dN; i++) { dP[i * 3] = (r() - .5) * 16; dP[i * 3 + 1] = 2 + r() * 10; dP[i * 3 + 2] = r() * 9; } dG.setAttribute('position', new THREE.BufferAttribute(dP, 3));
    S.dust = new THREE.Points(dG, new THREE.PointsMaterial({ color: 0xfff4e0, size: .03, transparent: true, opacity: .45, depthWrite: false })); scene.add(S.dust);
    // ---------------------------------------------------------------- lights: a blinding hard stage key, a cool house fill, red LIVE, the screen flood
    S.key = new THREE.SpotLight(0xfff6e8, 0, 30, .35, .35, 1.0); S.key.position.set(0, -2, 11); S.key.target.position.set(0, 9.6, 1.8); S.key.castShadow = true; S.key.shadow.mapSize.set(2048, 2048); scene.add(S.key, S.key.target);
    S.side = [-1, 1].map(sd => { const l = new THREE.SpotLight(0xc8d8ff, 0, 24, .5, .5, 1.1); l.position.set(sd * 8, 7.4, 9); l.target.position.set(0, 9.6, 1.5); scene.add(l, l.target); return l; });
    S.house = new THREE.HemisphereLight(0x3a4a7a, 0x120a10, 0); scene.add(S.house);
    S.flood = new THREE.PointLight(0xdfe8ff, 0, 40, 1.0); S.flood.position.set(0, 12, 6); scene.add(S.flood);
    S.aisle = new THREE.SpotLight(0xffe8c8, 0, 18, .4, .6, 1.2); S.aisle.position.set(0, -8, 9); S.aisle.target.position.set(0, -2, 0); scene.add(S.aisle, S.aisle.target);
    S.screen = (mode, t, o = {}) => { const c = S.scv.getContext('2d'), w = S.scv.width, h = S.scv.height;
      if (mode === 'black') { c.fillStyle = '#020204'; c.fillRect(0, 0, w, h); }
      else if (mode === 'logo') { const g2 = c.createLinearGradient(0, 0, w, h); g2.addColorStop(0, '#0b1730'); g2.addColorStop(1, '#1b2c58'); c.fillStyle = g2; c.fillRect(0, 0, w, h); helixLogo417(c, w * .3, h * .5, 170, '#dfe6f2'); c.fillStyle = '#dfe6f2'; c.font = 'bold 84px sans-serif'; c.fillText('HELIX', w * .45, h * .46); c.font = '44px sans-serif'; c.fillText('Building tomorrow, together', w * .45, h * .58); }
      else if (o.draw) o.draw(c, w, h, t);
      S.stex.needsUpdate = true; };
    S.screen('logo', 0);
    S.light = (t, o = {}) => { const house = o.house ?? .25, dark = o.dark ?? 0, ex = o.exposed ?? 0;
      S.key.intensity = (o.key ?? 220) * (1 - dark); S.side.forEach(l => l.intensity = 60 * (1 - dark)); S.house.intensity = .5 * house + .25 * ex; S.flood.intensity = 35 * ex; S.aisle.intensity = (o.aisle ?? 0) * 60;
      S.live.forEach((m, i) => m.visible = (o.live ?? 1) > 0 && Math.sin(t * 3 + i) > -.6);
      S.boothL.intensity = 4; S.arm.rotation.z = .25 * Math.sin(t * .3) + (o.crane ?? 0); S.dust.rotation.z = t * .01; S.pars.forEach(p => p.material.color.set(dark > .5 ? '#3a3020' : '#fff4d8').multiplyScalar(dark > .5 ? 1 : 2)); };
  });
}
