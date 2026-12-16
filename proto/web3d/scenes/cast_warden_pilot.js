// Cast study: the Warden's pilot (c09_s029-s032, c09_s044) next to Kirito (year 100, suit wear 1). 4 neutral (hunched, worried, a light
// tremble), 5 intent (cowers: hands up to the chin, wide eyes, 'o', full tremble), 6 recoil (flinches back, eyes shut, grim, tears).
//#include lib/castStudy417.js
//#include characters/warden_pilot.js
//#include src/animation/CollisionConstraintSolver.js
//#include src/scene/SceneCollision.js
const CS = castStudy417({
  height: 1.3, kirito: { wear: 1 },
  make: home => wardenPilot417('WP', { home }),
  head: a => a.o.head.getWorldPosition(V3()),
  poses: { neutral: tkAt(0, WP_POSES.stand), cadence: .75, stride: .7, walkBase: { hz: .86, lean: .14, hp: .2, shrug: .4, LH: [.12, .12, .9], RH: [.12, -.12, .9], poleL: [-.4, .9, -.5], poleR: [-.4, -.9, -.5] },
    intent: tkAt(0, WP_POSES.cower),
    recoil: tkAt(0, { ...WP_POSES.stand, lean: -.18, hp: -.15, hz: .84, LF: [.14, .12], RF: [-.12, -.13], LH: [.26, .2, 1.18], RH: [.28, -.22, 1.15], cL: .15, cR: .1, poleL: [-.6, .8, -.3], poleR: [-.6, -.8, -.3] }) },
  face: (a, st, t) => {
    a.face = st === 'intent' ? 'wide, raised, o' : st === 'recoil' ? 'closed, sad, grim' : 'normal, sad, dash';
    a.live = { blink: t > 4.55 && t < 4.65 ? 1 : 0, tremble: st === 'intent' ? 1 : st === 'recoil' ? .6 : .3, tears: st === 'recoil' ? .8 : 0, gaze: st === 'intent' ? [-.2, .4] : [0, 0] };
  },
});
{ const b = new THREE.Box3().setFromObject(CS.C.root, true), k = new THREE.Box3().setFromObject(CS.K.root, true); console.log('height WP', b.max.z.toFixed(3), 'K', k.max.z.toFixed(3)); }
