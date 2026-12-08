import * as K from '/core/kit.js'; import { adult, ADULT_POSES } from '/scenes/lib/c2/people.js'; import { kiritoKid, KID_POSES } from '/scenes/lib/kirito_kid.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, SKY, INK, GLOW, RAIN } = E; RAIN.on = false; GLOW.amount = 0;
  Object.assign(SKY, { under: true, top: K.hex('#4a4f65'), deep: K.hex('#303443'), hor: K.hex('#4a4f65'), glowA: 0, cover: 0 });
  G.uSunL.value.set(0.5, 0.7, 0.6).normalize(); G.uSunI.value = 1; G.uFogStart.value = 50; G.uFogEnd.value = 100; G.uNPL.value = 0;
  Object.assign(INK, { col: K.hex('#1a1020'), far: K.hex('#1a1020'), near: 3, farD: 20, width: 2.0 });
  const A = ['dad', 'mom', 'ceo', 'man1'].map((k, i) => { const a = adult(scene, k); a.root.position.x = -1.2 + i * 0.8; a.set(ADULT_POSES.stand); a.ground(0); a.face({ open: 0.2, look: [0, 0] }); return a; });
  const kid = kiritoKid(scene, {}); kid.root.position.set(2.0, 0, 0); kid.set(KID_POSES.stand); kid.ground(0);
  K.box([0, -0.05, 0], [8, 0.1, 4], K.toon('#8a7a6a', '#4a3f3a')); K.flush(scene);
  camera.fov = 30;
  return { frames: 3, update(f) {
    if (f == 0) { camera.position.set(0.4, 1.1, 7.0); camera.lookAt(0.4, 0.9, 0); }
    if (f == 1) { camera.position.set(-0.8, 1.68, 1.2); camera.lookAt(-0.8, 1.62, 0); }
    if (f == 2) { camera.position.set(0.8, 1.6, 1.4); camera.lookAt(0.8, 1.3, 0); }
  } };
}
