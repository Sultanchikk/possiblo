// Set check for c04: t 0 intake wide (crane start), 1 intake up the ring, 2 balcony low angle, 3 desk + plate, 4.. other sets (added as they are built)
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include characters/protagonist417.js
//#include characters/tartarus417_kit.js
//#include characters/kirito_jumpsuit417.js
//#include characters/warden.js
//#include sets/intake_ring.js
//#include sets/mess_hall.js
//#include sets/industrial_rings.js
//#include sets/tartarus_corridor.js
//#include characters/kael.js
//#include characters/grunt.js
{
const w = 1280, h = 720; gl.setSize(w, h, false); cv.width = w; cv.height = h; gl.shadowMap.enabled = true;
K_BLIND = false; K_BAND = false; CALM = 1; INKC.set('#0E1015'); anime.outline = .0065; anime.edge = .9; anime.grain = .026; anime.bloom = .4; anime.rim = 1;
const IR = intakeRing(), MH = messHall(), IRG = industrialRings(), CB = tartarusCorridor(), grade = compose417(w, h);
const KA = kael417('KA', { home: [V3(-3.02, -2.75, 0), Math.PI / 2] }), GR = grunt417('GR', { home: [V3(4.3, 3.6, 0), -Math.PI / 2] });
const K = kiritoJumpsuit417({ home: [V3(0, -12, 0), Math.PI / 2], wear: 0, build: 'slim' });
window.renderFrame = T => { cache.clear(); const set = T < 4 ? 0 : T < 6 ? 1 : T < 8 ? 2 : 3;
  IR.root.visible = set === 0; MH.root.visible = set === 1; IRG.root.visible = set === 2; CB.root.visible = set === 3; KA.root.visible = set === 3 || set === 2; GR.root.visible = set === 1;
  K.root.visible = set === 0;
  if (set === 1) { MH.light(T); if (T < 5) look(V3(-6, -9, 2.6), V3(3, 1, 1), 24); else look(V3(1.5, -.6, 1.3), V3(4.5, 4.4, 1.6), 30); tkPose(GR, T); grade(T, 0); return; }
  if (set === 2) { IRG.light(T, { file: 3 }); IRG.screen([{ t: '417' }, { t: 'CRIME: SECTOR NINE', s: 34 }, { t: 'BIOLOGICAL EXPORTS', s: 34 }]); IRG.dent(T > 7 ? 1 : 0); KA.root.position.set(-1.2, .9, 0); HOME.KA[1] = -Math.PI / 2;
    if (T < 7) look(V3(0, -7.5, 2.2), V3(0, 2, 1.5), 22); else look(V3(1.6, -1.2, 1.1), V3(2.2, 4, 1.9), 32); tkPose(KA, T); grade(T, 0); return; }
  if (set === 3) { CB.night(T, { arrows: T > 9 }); CB.tallyFresh(7, .6); KA.root.position.set(-3.02, -2.75, 0); HOME.KA[1] = Math.PI / 2;
    if (T < 9) look(V3(-2.6, 4.8, 1.0), V3(-3.0, -3, 1.8), 30); else look(V3(-1.6, -1.2, 1.4), V3(-3.0, 5.6, .9), 30); tkPose(KA, T); grade(T, 0); return; }
  if (T < 1) look(V3(-3, -15.5, 1.4), V3(1, -6, 3.2), 22);
  else if (T < 2) look(V3(0, -13, 1.2), V3(0, 2, 22), 18);
  else if (T < 3) look(V3(0, -9, 1.0), V3(0, 13, 10.5), 34);
  else look(V3(4.4, -7.9, 1.5), V3(4.45, -6.6, 1.05), 40);
  IR.plate(.3); IR.light(T, { bal: 4 }); tkPose(K, T); grade(T, 0); };
window.renderFrame(0); window.DUR = 10; window.READY = true;
}
