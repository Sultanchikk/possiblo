// cast_monk_c02: the paired cast study (STUDIO417) of the c02 roles next to Kirito (hoodie) and little Kirito, one ground plane, one light,
// equal camera distance: 0/1/2/3 s front, three-quarter, profile, back (everyone turns); 4-9 close-ups (father: smile, wink; grandpa:
// smile, brows up; chef: frown, shrug; girlfriends 0-4); 10-11 father's game-show arms with the comb; girlfriends turn their heads (hair swing).
//#include lib/castStudyMonk417.js
//#include src/animation/Robe417.js
//#include src/animation/Hoodie417.js
//#include characters/kirito_outfits417.js
//#include characters/earthkit417.js
//#include characters/father.js
//#include characters/grandpa.js
//#include characters/chef.js
//#include characters/father_girlfriend.js
{
const w = globalThis.testFilm ? 640 : 1280, h = w * 9 / 16;
gl.setSize(w, h, false); cv.width = w; cv.height = h;
const grade = monkStage417(w, h);
const st = (e = {}) => P({ hz: .915, lean: 0, twist: 0, hp: 0, LH: [.06, .23, .704], RH: [.06, -.23, .704], LF: [.085, .114], RF: [-.085, -.114], idle: 1, stepH: .1, calm: 1, ...e });
const X = { KH: -3.3, LK: -2.6, FA: -1.8, GP: -.9, CF: 0, G0: .9, G1: 1.6, G2: 2.3, G3: 3.0, G4: 3.7 };
const KH = kiritoOutfit417('KH', t => ({ state: 'serious', open: 1, ...kiritoSaccade417(t) }), { outfit: 'hoodie', home: [V3(X.KH, 0, 0), -Math.PI / 2] });
const LK = kiritoOutfit417('LK', t => ({ state: 'surprised', open: 1, ...kiritoSaccade417(t, 2) }), { outfit: 'hoodie', kid: true, home: [V3(X.LK, 0, 0), -Math.PI / 2] });
const FA = father417('FA'), GP = grandpa417('GP'), CF = chef417('CF'), GF = [0, 1, 2, 3, 4].map(i => girlfriend417('G' + i, i));
const people = [['FA', FA], ['GP', GP], ['CF', CF], ...GF.map((g, i) => ['G' + i, g])];
for (const [id, p] of people) { EK.home(p, V3(X[id], 0, 0), -Math.PI / 2); KEYS[id] = [[0, st()], [9.9, st()], [10.3, st(id === 'FA' ? { RH: [.15, -.55, 1.05], LH: [.15, .55, 1.05], cR: .1, cL: .1, puL: 1, puR: 1, lean: -.08 } : id[0] === 'G' && id !== 'GP' ? { hyw: .6 } : {}), 'back'],
  [10.9, st(id === 'FA' ? { RH: [.25, -.12, 1.5], cR: .7 } : id[0] === 'G' && id !== 'GP' ? { hyw: -.5, hp: .05 } : {}), 'back'], [11.5, st(id[0] === 'G' && id !== 'GP' ? { hyw: .2 } : {}), 'back'], [12, st()]]; }
for (const id of ['KH', 'LK']) KEYS[id] = [[0, st()], [12, st()]];
const look2 = (mouth, extra = {}) => ({ open: 1, look: { mouth, mw: .03, mc: -.014, brow: [.078, 0, .006], ...extra } });
FA.faceAt = t => t >= 4.5 && t < 5 ? { ...look2('smirk', { brow: [.078, -.02, .006] }) } : look2('smirk');
GP.faceAt = t => look2('curve', { mc: .018, mw: .028 }); CF.faceAt = t => t >= 6.5 && t < 7 ? look2('smirk', { brow: [.078, -.02, .006] }) : look2('curve', { mc: -.008, brow: [.078, .03, 0] });
GF.forEach((g, i) => g.faceAt = t => look2('curve', { mc: .02, mw: .026, brow: [.078, -.008, .008] }));
const yawAt = t => t < 1 ? -Math.PI / 2 : t < 2 ? -Math.PI / 2 + .8 : t < 3 ? 0 : t < 4 ? Math.PI / 2 : -Math.PI / 2;
window.renderFrame = t => {
  cache.clear(); const y = yawAt(t);
  for (const [id, p] of people) { HOME[id][1] = y; p.wink = id === 'FA' && t >= 4.5 && t < 5 ? 1 : 0; p.comb = id === 'FA' && t >= 10.6; p.cake = id[0] === 'G' && id !== 'GP' && t < 4; p.scissors = id === 'GP'; p.browUp = id === 'GP' && t >= 5.5 && t < 6 ? 1 : 0;
    p.poseVisual(rig(id, t), t); }
  for (const K of [KH, LK]) { HOME[K.id][1] = y; K.draw(t); }
  const head = id => { const p = people.find(q => q[0] === id)[1]; return p.o.head.getWorldPosition(V3()); };
  if (t < 4 || t >= 10) look(V3(0.2, -9.5, 1.4), V3(0.2, 0, .9), 30);
  else { const order = ['FA', 'FA', 'GP', 'GP', 'CF', 'CF', 'G0', 'G1', 'G2', 'G3', 'G4', 'G4'], id = order[Math.min(11, Math.floor((t - 4) * 2))], hc = head(id);
    look(hc.clone().add(V3(0, -1.25, .02)), hc.clone().add(V3(0, 0, -.05)), 40); }
  grade(t, 0);
};
window.renderFrame(0); window.DUR = 12; window.READY = true;
}
