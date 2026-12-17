// yuna_city: Yuna's city look for monk_crush c04 (BIBLE §5: yellow raincoat, notebooks; s021 yellow boots). An outfit layer over the approved
// yuna417 build (characters/yuna.js): her head, face, hair, ponytail and body stay exactly as they are; only the clothes change.
// Include after characters/yuna.js. yunaCity417(a, opt) -> a (dressed). Per-frame extras ride a wrapper around a.poseVisual (after her own):
//   a.city = { phone: bool (in her right hand, screen toward her face), phoneScreen(t) -> canvas painter key, watchMin: minutes past 8:00 (0..60),
//              notes: bool (nine notebooks under her LEFT arm), hood: 'down' }.
//   yunaPhone(a) -> world {pos, normal} of the phone screen (for the insert camera); yunaWatch(a) -> world {pos, normal} of the watch face.
// Garment construction: a hip-length yellow vinyl raincoat (shiny: long gloss streaks, stitched yoke and side seams, a front placket with four
//   toggle buttons and cord loops, two flap pockets, the hood bunched at the back of the neck with a drawstring, full sleeves with a turned-back
//   cuff), its skirt is her live drape (yuna417's skirt solver: it flares and lags when she walks) with a darker lining; slim dark-indigo jeans;
//   yellow rubber rain boots to mid-calf (a darker toe cap, a grip sole, a pull tab); a small round wristwatch on her right wrist (it shows beside the phone); her phone.
// Plan (docs/MODULE_RULES.md): a) materials swapped on her existing meshes, new meshes parented to her parts or placed each frame from her joints
//   (boot shaft = shin segment from the ankle up .2 m, cuff at the wrist, watch at wrR toward the elbow .035 m, phone from the right hand frame);
//   b) only her clothes: no rig, face or hair change; c) every extra follows her joints of the same frame: no sliding, no lag artifacts.
function yunaCity417(a, opt = {}) {
  const o = a.o, M2 = (g2, m, w = .6) => { const x = M(g2, m, anime.outline * w); a.root.add(x); return x; };
  const coatT = texCanvas(512, 512, (c, w, h) => { const r = rng(9041); c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
    for (let k = 0; k < 9; k++) { const x = r() * w, gg = c.createLinearGradient(x - 20, 0, x + 20, 0); gg.addColorStop(0, 'rgba(255,255,255,0)'); gg.addColorStop(.5, 'rgba(255,255,240,.55)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.fillRect(x - 20, 0, 40, h); }   // vinyl gloss
    c.strokeStyle = 'rgba(120,80,10,.45)'; c.lineWidth = 2; c.setLineDash([6, 5]); for (const y of [h * .18, h * .92]) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } for (const x of [w * .25, w * .75]) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    c.setLineDash([]); for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.ellipse(r() * w, r() * h, 2 + r() * 3, 3 + r() * 5, 0, 0, 7); c.fill(); }   // rain beads
    SK0noise(c, w, h, r); });
  function SK0noise(c, w, h, r) { for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(${r() < .5 ? '0,0,0' : '255,255,255'},${r() * .05})`; c.fillRect(r() * w, r() * h, 2, 2); } }
  const coat = cel417('#f5c42c', '#b47812', '#dca020', .9, coatT), coatD = cel417('#d9a21a', '#8a5a0a', '#b8860e', .6), lining = cel417('#3a6a5a', '#16302a', '#26483e', .3);
  lining.side = THREE.BackSide;
  const jeansT = tkFabric('#2a3352', 9042, { stains: 4, fade: 16, seams: [256] });
  const jeans = cel417('#2e3a5e', '#111628', '#1f2840', .5, jeansT), boot = cel417('#f2c02a', '#a87010', '#d49c1c', 1), bootD = cel417('#6a4a12', '#2a1c06', '#4a3410', .3), rubber = cel417('#2a2a30', '#0c0c10', null, .2);
  const toggleM = cel417('#5a3a1e', '#1e1208', '#3a2612', .5), cordM = cel417('#2a2420', '#0c0a08');
  // ---- coat body: her fitted top becomes the coat (a touch fuller), the apron and its straps go
  o.chest.material = coat; o.chest.scale.set(1.08, 1.07, 1.0);
  for (const c of o.chest.children) if (c !== o.collar) c.visible = false;
  o.collar.material = coatD; o.collar.scale.set(1.35, 1.4, 1.3);
  const add = (m, x, y, z) => { o.chest.add(m); m.position.set(x, y, z); return m; };
  const plk = M(new RoundedBoxGeometry(.012, .034, .46, 2, .005), coatD, anime.outline * .4); add(plk, .102, 0, -.02);
  for (let k = 0; k < 4; k++) { const tg = M(geo(...capsuleGeo(.03, .007, .007)), toggleM, anime.outline * .3); tg.rotation.x = Math.PI / 2; add(tg, .112, 0, .17 - k * .11);
    const lp = M(new THREE.TorusGeometry(.012, .0025, 6, 14), cordM, 0); lp.rotation.y = Math.PI / 2; add(lp, .111, .015, .17 - k * .11); }
  for (const sd of [-1, 1]) { const fl = M(new RoundedBoxGeometry(.012, .085, .035, 2, .005), coatD, anime.outline * .4); add(fl, .095, sd * .072, -.17); fl.rotation.z = sd * .25; }
  { const hood = M(geo(...ellipGeo(.1, .13, .07, 24, 12, (x, y, z) => [x, y, z + .02 * Math.cos(y * 20)])), coat, anime.outline * .7); add(hood, -.1, 0, .25); hood.rotation.y = .5;
    const rim = M(new THREE.TorusGeometry(.085, .013, 8, 28, Math.PI * 1.4), coatD, anime.outline * .4); add(rim, -.07, 0, .29); rim.rotation.set(0, -1.1, Math.PI * .8);
    for (const sd of [-1, 1]) { const dc = M(geo(...capsuleGeo(.09, .004, .004)), cordM, 0); add(dc, .1, sd * .03, .2); dc.rotation.x = sd * .1; const tip = M(new THREE.SphereGeometry(.007, 8, 6), toggleM, 0); add(tip, .102, sd * .032, .155); } }
  // ---- sleeves: full length, turned-back cuff; the roll and her bare forearm skin become coat
  for (const s of ['L', 'R']) { o['shp' + s].material = coat; o['ua' + s].material = coat; o['roll' + s].visible = false; o['roll2' + s].visible = false; o['ub' + s].material = coat; o['fa' + s].material = coat; o['fa' + s].scale.set(1.25, 1.25, 1);
    o['cuffC' + s] = M2(new THREE.TorusGeometry(.036, .011, 8, 24), coatD, .45); }
  // ---- skirt drape: coat outside, green-grey lining inside, a darker bound hem; apron tails go
  o.skirt.material = coat; o.skirtIn.material = lining; o.hem.material = coatD; for (const c of o.hem.children || []) if (c.material && !c.material.isShaderMaterial) c.material = coatD;
  o.tieL.visible = o.tieR.visible = false;
  // the back of the coat skirt (the drape covers the front half-circle): a flared open cone from the waist, tilted by the hip lag each frame
  o.coatBack = M2(new THREE.CylinderGeometry(.118, .19, .5, 28, 4, true, Math.PI + .08, Math.PI - .16).rotateX(Math.PI / 2).translate(0, 0, -.25), coat, .8);
  o.coatBack.material = coat.clone(); o.coatBack.material.onBeforeCompile = coat.onBeforeCompile; o.coatBack.material.customProgramCacheKey = coat.customProgramCacheKey; o.coatBack.material.side = THREE.DoubleSide;
  o.coatVent = M2(new RoundedBoxGeometry(.008, .01, .2, 2, .003), coatD, .3);
  // ---- jeans and boots
  o.pelvis.material = jeans; for (const s of ['L', 'R']) { o['tg' + s].material = jeans; o['sh' + s].material = jeans; o['cuf' + s].visible = false;
    o['ft' + s].material = boot; o['bt' + s].visible = false; o['toe' + s].visible = false; o['sole' + s].material = rubber; o['sole' + s].scale.set(1.08, 1.15, 1.6);
    const cap0 = M(geo(...ellipGeo(.05, .046, .03, 20, 10)), bootD, anime.outline * .3); o['ft' + s].add(cap0); cap0.position.set(.115, 0, -.03);
    o['boot' + s] = M2(new THREE.CylinderGeometry(.056, .05, .22, 20, 1, true).rotateX(Math.PI / 2).translate(0, 0, .11), boot, .7); o['boot' + s].material = boot.clone(); o['boot' + s].material.onBeforeCompile = boot.onBeforeCompile; o['boot' + s].material.customProgramCacheKey = boot.customProgramCacheKey; o['boot' + s].material.side = THREE.DoubleSide;
    o['bootRim' + s] = M2(new THREE.TorusGeometry(.055, .008, 6, 24), bootD, .4); o['tab' + s] = M2(new RoundedBoxGeometry(.006, .025, .03, 2, .003), bootD, .3); }
  // ---- watch (left wrist) and phone (right hand)
  const watchC = document.createElement('canvas'); watchC.width = watchC.height = 128; const watchG = watchC.getContext('2d'), watchTex = new THREE.CanvasTexture(watchC); watchTex.colorSpace = THREE.SRGBColorSpace;
  let watchKey = null; const paintWatch = mins => { const k = Math.round(mins * 4); if (k === watchKey) return; watchKey = k; const c = watchG; c.fillStyle = '#f6f2e6'; c.fillRect(0, 0, 128, 128);
    c.strokeStyle = '#2a2a30'; c.lineWidth = 3; for (let i = 0; i < 12; i++) { const an = i / 12 * 2 * Math.PI, r0 = i % 3 ? 52 : 46; c.beginPath(); c.moveTo(64 + Math.sin(an) * r0, 64 - Math.cos(an) * r0); c.lineTo(64 + Math.sin(an) * 58, 64 - Math.cos(an) * 58); c.stroke(); }
    const hA = ((8 + mins / 60) % 12) / 12 * 2 * Math.PI, mA = (mins % 60) / 60 * 2 * Math.PI; c.lineCap = 'round'; c.lineWidth = 7; c.beginPath(); c.moveTo(64, 64); c.lineTo(64 + Math.sin(hA) * 30, 64 - Math.cos(hA) * 30); c.stroke();
    c.lineWidth = 4; c.beginPath(); c.moveTo(64, 64); c.lineTo(64 + Math.sin(mA) * 50, 64 - Math.cos(mA) * 50); c.stroke(); c.fillStyle = '#d23a2a'; c.beginPath(); c.arc(64, 64, 5, 0, 7); c.fill(); watchTex.needsUpdate = true; };
  paintWatch(59);
  o.watchBand = M2(new THREE.TorusGeometry(.04, .007, 8, 24), cel417('#7a4a2a', '#2a160a'), .3);
  o.watchCase = M2(new THREE.CylinderGeometry(.021, .021, .008, 24).rotateX(Math.PI / 2), cel417('#d8dce4', '#6a6e78', '#a8acb4', 1), .3);
  o.watchFace = new THREE.Mesh(new THREE.CircleGeometry(.018, 24), new THREE.MeshBasicMaterial({ map: watchTex })); a.root.add(o.watchFace);
  const phC = document.createElement('canvas'); phC.width = 256; phC.height = 512; const phG = phC.getContext('2d'), phTex = new THREE.CanvasTexture(phC); phTex.colorSpace = THREE.SRGBColorSpace;
  let phKey = null; const paintPhone = (typed, bubble) => { const k = typed + '|' + bubble; if (k === phKey) return; phKey = k; const c = phG, w = 256, h = 512;
    c.fillStyle = '#f2f4f8'; c.fillRect(0, 0, w, h); c.fillStyle = '#dfe4ee'; c.fillRect(0, 0, w, 64); c.fillStyle = '#2a2e3a'; c.font = '700 22px "DejaVu Sans", Arial'; c.textAlign = 'center'; c.fillText('MINA', w / 2, 42);
    c.fillStyle = '#9aa2b4'; c.beginPath(); c.arc(30, 32, 16, 0, 7); c.fill();
    if (bubble) { c.fillStyle = '#e2e5ec'; c.beginPath(); c.roundRect ? c.roundRect(10, 150, 236, 110, 22) : c.rect(10, 150, 236, 110); c.fill(); c.fillStyle = '#1e2230'; c.font = '700 30px "DejaVu Sans", Arial'; c.textAlign = 'left'; c.fillText('where are', 26, 196); c.fillText('you going', 26, 236); }
    c.fillStyle = '#ffffff'; c.fillRect(0, h - 80, w, 80); c.strokeStyle = '#c8ccd6'; c.lineWidth = 2; c.strokeRect(12, h - 66, w - 70, 44); c.fillStyle = '#1e2230'; c.font = '500 20px "DejaVu Sans", Arial'; c.textAlign = 'left'; c.fillText(typed + (typed.length ? '|' : ''), 22, h - 37);
    c.fillStyle = '#3a7aff'; c.beginPath(); c.arc(w - 30, h - 44, 18, 0, 7); c.fill(); phTex.needsUpdate = true; };
  paintPhone('', true);
  o.phone = M2(new RoundedBoxGeometry(.074, .15, .009, 3, .008), cel417('#2a2e3a', '#0c0e14', '#1a1d26', .8), .35);
  o.phoneScr = new THREE.Mesh(new THREE.PlaneGeometry(.066, .14), new THREE.MeshBasicMaterial({ map: phTex, toneMapped: false })); o.phone.add(o.phoneScr); o.phoneScr.position.z = .0047;
  // ---- nine notebooks under her left arm (coloured spines, each cover with a small cat doodle: see notebookCover417)
  o.notes = new THREE.Group(); a.root.add(o.notes);
  for (let k = 0; k < 9; k++) { const nb = M(new RoundedBoxGeometry(.21, .15, .011, 2, .003), cel417(NOTE_COLS417[k], '#3a3a44', null, .3), anime.outline * .3); nb.position.set(0, 0, (k - 4) * .0125); nb.rotation.z = (k % 3 - 1) * .03; o.notes.add(nb); }
  a.city = Object.assign({ phone: false, notes: false, watchMin: 59, typed: '', bubble: true }, opt);
  const pv = a.poseVisual;
  a.poseVisual = (J, t) => { const R = pv(J, t), c = a.city;
    for (const [s] of [['L'], ['R']]) { const el = J['el' + s], wr = J['wr' + s], d = d0(wr.clone().sub(el)), cf = wr.clone().addScaledVector(d, -.045);
      o['cuffC' + s].position.copy(cf); o['cuffC' + s].quaternion.setFromUnitVectors(ZUP, d);
      const an = J['an' + s], kn = J['kn' + s], sh = d0(kn.clone().sub(an)); o['boot' + s].position.copy(an.clone().add(V3(0, 0, -.03))); o['boot' + s].quaternion.setFromUnitVectors(ZUP, sh);
      o['bootRim' + s].position.copy(an.clone().add(V3(0, 0, -.03)).addScaledVector(sh, .22)); o['bootRim' + s].quaternion.setFromUnitVectors(ZUP, sh);
      o['tab' + s].position.copy(an.clone().add(V3(0, 0, -.03)).addScaledVector(sh, .225).add(ap(J.Mp, -.055, 0, 0))); o['tab' + s].quaternion.setFromUnitVectors(ZUP, sh); }
    { const top = J.hip.clone().add(ap(J.Mc, -.005, 0, .085)), prev = yunaJoints(a, t - .08), lagv = prev ? prev.hip.clone().sub(J.hip) : V3(), M4 = J.Mp.clone();
      o.coatBack.position.copy(top); o.coatBack.quaternion.setFromRotationMatrix(M4); o.coatBack.rotateY(clamp(-lagv.x * 3, -.25, .25) - .06); o.coatBack.rotateX(clamp(lagv.y * 3, -.2, .2));
      o.coatVent.position.copy(top.clone().add(ap(J.Mp, -.17, 0, -.38))); o.coatVent.quaternion.setFromRotationMatrix(M4); }
    { const el = J.elR, wr = J.wrR, d = d0(wr.clone().sub(el)), p = wr.clone().addScaledVector(d, -.095), up = d0(ap(J.Mc, 0, 0, 1).clone().addScaledVector(d, -ap(J.Mc, 0, 0, 1).dot(d))), out = d0(d.clone().cross(up));
      const toEye = d0(J.hc.clone().sub(p)), back = d0(toEye.addScaledVector(d, -toEye.dot(d)).lerp(d0(up.clone().multiplyScalar(.3).addScaledVector(out, -.95)), .35));   // on the back of the right wrist, turned toward her eyes (she reads it)
      o.watchBand.position.copy(p); o.watchBand.quaternion.setFromUnitVectors(ZUP, d); o.watchCase.position.copy(p.clone().addScaledVector(back, .04)); o.watchCase.quaternion.setFromUnitVectors(ZUP, back);
      o.watchFace.position.copy(p.clone().addScaledVector(back, .0445)); o.watchFace.quaternion.setFromUnitVectors(ZUP, back); paintWatch(c.watchMin); }
    o.phone.visible = !!c.phone; if (c.phone) { const el = J.elR, wr = J.wrR, d = d0(wr.clone().sub(el)), hc = J.hc, toFace = d0(hc.clone().sub(wr)), side = d0(d.clone().cross(toFace)), n = d0(toFace.clone().addScaledVector(d, -toFace.dot(d) * .6));
      const up = d0(d.clone().addScaledVector(n, -d.dot(n))), xx = d0(up.clone().cross(n)); o.phone.position.copy(wr.clone().addScaledVector(d, .1).addScaledVector(n, .02)); o.phone.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xx, up, n)); void side;
      paintPhone(c.typed || '', c.bubble !== false); }
    o.notes.visible = !!c.notes; if (c.notes) { const p = J.shL.clone().lerp(J.hip, .62).add(ap(J.Mc, .02, .1, 0)); o.notes.position.copy(p); const M3 = J.Mc.clone(); o.notes.quaternion.setFromRotationMatrix(M3); o.notes.rotateX(Math.PI / 2); o.notes.rotateY(-.15); }
    return R; };
  return a;
}
const NOTE_COLS417 = ['#e85a5a', '#f0b43a', '#5aa8d8', '#7ac46a', '#b87ad8', '#f08ab0', '#3a8a8a', '#e8e0c8', '#d88a3a'];
// a notebook cover with a small cat doodle (c04_s011: sleeping, stretching, washing, loaf, yawning, pouncing, curled, sitting, bent tail)
function notebookCover417(k) {
  return texCanvas(256, 184, (c, w, h) => { c.fillStyle = NOTE_COLS417[k]; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(0, 0, 18, h); c.fillStyle = '#fbf7ec'; c.fillRect(60, 22, 160, 30);
    c.strokeStyle = '#1e1a24'; c.lineWidth = 3.5; c.lineCap = 'round'; c.lineJoin = 'round'; const cx = 140, cy = 120;
    const ears = (x, y, s = 1) => { c.beginPath(); c.moveTo(x - 14 * s, y - 6 * s); c.lineTo(x - 10 * s, y - 22 * s); c.lineTo(x - 2 * s, y - 12 * s); c.moveTo(x + 2 * s, y - 12 * s); c.lineTo(x + 10 * s, y - 22 * s); c.lineTo(x + 14 * s, y - 6 * s); c.stroke(); };
    const head = (x, y, eyes = 'dot') => { c.beginPath(); c.arc(x, y, 15, 0, 7); c.stroke(); ears(x, y); if (eyes === 'dot') { c.fillStyle = '#1e1a24'; c.beginPath(); c.arc(x - 6, y, 2.2, 0, 7); c.arc(x + 6, y, 2.2, 0, 7); c.fill(); } else { c.beginPath(); c.arc(x - 6, y + 1, 3, Math.PI, 0, true); c.moveTo(x + 9, y + 1); c.arc(x + 6, y + 1, 3, 0, Math.PI, false); c.stroke(); } };
    const body = (x, y, rx, ry) => { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.stroke(); };
    switch (k) {
      case 0: body(cx, cy + 10, 40, 18); head(cx - 34, cy + 4, 'shut'); c.beginPath(); c.moveTo(cx + 38, cy + 14); c.quadraticCurveTo(cx + 60, cy + 30, cx + 20, cy + 30); c.stroke(); c.font = '700 16px sans-serif'; c.fillStyle = '#1e1a24'; c.fillText('z', cx - 16, cy - 20); break;
      case 1: c.beginPath(); c.moveTo(cx - 50, cy + 26); c.quadraticCurveTo(cx - 20, cy - 10, cx + 30, cy + 10); c.lineTo(cx + 40, cy + 30); c.stroke(); head(cx - 46, cy + 10); c.beginPath(); c.moveTo(cx + 34, cy + 10); c.quadraticCurveTo(cx + 54, cy - 30, cx + 44, cy - 40); c.stroke(); break;
      case 2: body(cx, cy + 8, 24, 26); head(cx, cy - 26, 'shut'); c.beginPath(); c.ellipse(cx + 18, cy - 20, 6, 10, .5, 0, 7); c.stroke(); break;
      case 3: c.beginPath(); c.roundRect ? c.roundRect(cx - 40, cy - 6, 80, 40, 18) : c.rect(cx - 40, cy - 6, 80, 40); c.stroke(); head(cx - 26, cy - 8); break;
      case 4: body(cx, cy + 12, 30, 22); head(cx, cy - 18, 'shut'); c.beginPath(); c.ellipse(cx, cy - 12, 5, 6, 0, 0, 7); c.fillStyle = '#1e1a24'; c.fill(); break;
      case 5: c.beginPath(); c.moveTo(cx - 40, cy + 20); c.lineTo(cx + 10, cy - 10); c.lineTo(cx + 44, cy + 10); c.stroke(); head(cx + 20, cy - 20); for (const dx of [-30, 30]) { c.beginPath(); c.moveTo(cx + dx, cy + 8); c.lineTo(cx + dx + 8, cy + 30); c.stroke(); } break;
      case 6: c.beginPath(); c.arc(cx, cy + 6, 28, 0, 7); c.stroke(); head(cx + 8, cy + 2, 'shut'); c.beginPath(); c.arc(cx, cy + 6, 22, 1, 4); c.stroke(); break;
      case 7: body(cx, cy + 14, 20, 26); head(cx, cy - 20); c.beginPath(); c.moveTo(cx + 18, cy + 34); c.quadraticCurveTo(cx + 40, cy + 30, cx + 34, cy + 6); c.stroke(); break;
      default: body(cx, cy + 14, 22, 24); head(cx, cy - 20); c.beginPath(); c.moveTo(cx + 20, cy + 30); c.lineTo(cx + 40, cy + 26); c.lineTo(cx + 36, cy + 6); c.lineTo(cx + 48, cy + 2); c.stroke();   // the bent tail (the temple cat, foreshadowing)
    } });
}
