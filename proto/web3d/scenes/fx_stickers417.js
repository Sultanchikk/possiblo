// FX test for lib/stickers417.js (monk_crush anime sticker kit) over a neutral 3D cel frame: a dark seated head-and-robe stand-in on a wood floor.
// Timeline (2 s slots): 0 blush + sweat + pill tag (digit spin 1.0-1.6) | 2 soul out | 4 thought bubble | 6 pink sparkles | 8 slap: speed lines,
// impact frame (8.30-8.40), handprint | 10 horizontal speed lines | 12 odometer 4,812 | 14 freeze duotone (blush drawn after) | 16 rewind over
// city_fog | 18 rewind over flat_lamp, glint at 18.9 | 20 cassette (clunk at 20 + ST.CLUNK) | 22 chalk writing + sparkles glitch.
//#include postprocessing/composer417.js
//#include shaders/anime.js
//#include lib/stickers417.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
const wS = 1280, hS = 720; gl.setSize(wS, hS, false); cv.width = wS; cv.height = hS;
anime.ink2 = true;
const fin = compose417(wS, hS), ST = stickers417(wS, hS);
scene.background = hex('#2a1e18'); scene.fog = new THREE.FogExp2(hex('#3a2a20'), .05);
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), cel417('#6a4428', '#2a1a12', '#4a3020')); scene.add(fl); fl.layers.enable(1); fl.receiveShadow = true;
  const wall = box(.2, 12, 4, cel417('#b8a688', '#4a3e34', '#7a6a58'), [-3, 0, 2], .01); wall.layers.enable(1);
  for (const y of [-2.5, 0, 2.5]) box(.24, .24, 4, cel417('#5a3420', '#1e0e08'), [-2.85, y, 2], .01).layers.enable(1);
  const kM = cel417('#1c1c22', '#060608', '#101014'), robe = cel417('#9a9ca4', '#3a3c44', '#6a6c74');
  const head = M(new THREE.SphereGeometry(.13, 32, 20), kM, .008); head.position.set(0, 0, .92); head.layers.enable(1);
  const body = M(new THREE.CylinderGeometry(.14, .22, .55, 24).rotateX(Math.PI / 2), robe, .008); body.position.set(0, 0, .5); body.layers.enable(1);
  const legs = M(new THREE.SphereGeometry(1, 24, 12), robe, .008); legs.scale.set(.34, .4, .09); legs.position.set(0, 0, .1); legs.layers.enable(1);
  const sun = new THREE.DirectionalLight(0xffc77a, 2.4); sun.position.set(1, -4, 3); scene.add(sun); sun.castShadow = true;
  scene.add(new THREE.HemisphereLight(0x8a90a0, 0x3a2416, .5)); }
tkInk2(scene);
const S2 = v => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * wS, (1 - p.y) / 2 * hS]; };
window.renderFrame = t => {
  look(V3(1.6, 0, .95), V3(0, 0, .82), 50); fin(t, 0);
  const slot = Math.floor(t / 2), a = t - slot * 2, hd = S2(V3(0, 0, .92)), PX = ST.PX, cheekL = S2(V3(.09, .085, .88)), cheekR = S2(V3(.09, -.085, .88));
  if (slot === 0) { ST.blushGlow(cheekR, cheekL, 16 * PX, 1 + .25 * Math.sin(a * 12)); ST.sweatDrop(hd[0] + 70 * PX, hd[1] - 60 * PX, 1, a - .3, 40 * PX); ST.pillTag(hd[0], hd[1] - 170 * PX, 1.2, 'VOW · DAY 0', clamp((a - 1) / .6, 0, 1), a); }
  if (slot === 1) { const m = S2(V3(.12, 0, .87)); ST.soulOut([m, [m[0] + 10 * PX, m[1] - 80 * PX], [m[0] - 30 * PX, m[1] - 150 * PX], [m[0] + 20 * PX, m[1] - 230 * PX]], 1, a, true, { dur: 1.4, arms: a > 1.4 }); }
  if (slot === 2) ST.thoughtBubble(hd[0] + 290 * PX, hd[1] - 150 * PX, 1, a - .2, { from: [hd[0] + 60 * PX, hd[1] - 40 * PX] });
  if (slot === 3) { ST.pinkSparkles(a, Math.min(1, a * 3)); ST.blushGlow(cheekR, cheekL, 16 * PX, 1.3); }
  if (slot === 4) { if (a > .2 && a < .3) ST.speedLines(hd[0], hd[1], a, 1, 'radial', { col: '#0E1015' }); if (a >= .3 && a < .4) ST.impactFrame(hd[0], hd[1], true, 4); if (a >= .4) ST.handprint(cheekR[0], cheekR[1], .8, a - .4, -.3); }
  if (slot === 5) ST.speedLines(wS / 2, hS / 2, a, 1, 'h', { col: 'rgba(255,255,255,.85)', clear: .18 });
  if (slot === 6) ST.odometer(wS / 2, hS * .3, 4812, clamp(a / 1.4, 0, 1), 1.2);
  if (slot === 7) { ST.freezeDuotone(clamp(a / .2, 0, 1)); ST.blushGlow(cheekR, cheekL, 16 * PX, 1.2); }
  if (slot === 8) { ST.rewindPlate('city_fog', a); ST.rewind(a, 1); }
  if (slot === 9) { ST.rewindPlate('flat_lamp', a, { glintAt: .8 }); ST.rewind(a, clamp(1.6 - a, 0, 1)); }
  if (slot === 10) { ST.rewindPlate('flat_lamp', 2); ST.cassette(a, 1); }
  if (slot === 11) { ST.chalkWrite('1,000 L / S', wS * .3, hS * .25, 60 * PX, clamp(a / 1.2, 0, 1)); ST.pinkSparkles(a, 1, { glitch: clamp(a - 1, 0, 1) }); }
};
window.DUR = 24; ST.ready.then(() => { window.READY = true; });
