import * as K from '/core/kit.js'; import { person } from '/scenes/lib/human.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, SKY, INK, GLOW, RAIN } = E; RAIN.on = false; GLOW.amount = 0;
  Object.assign(SKY, { under: true, top: K.hex('#3a3f55'), deep: K.hex('#202433'), hor: K.hex('#3a3f55'), glowA: 0, cover: 0 });
  G.uSunL.value.set(0.5, 0.6, 0.6).normalize(); G.uSunI.value = 1; G.uFogStart.value = 50; G.uFogEnd.value = 100; G.uNPL.value = 0;
  Object.assign(INK, { col: K.hex('#2b1830'), far: K.hex('#2b1830'), near: 3, farD: 20, width: 2.2 });
  const a = person(scene, 'operator', { mug: true }), b = person(scene, 'commander');
  a.root.position.set(-0.3, 1.5, 0); a.root.rotation.y = 0.45; b.root.position.set(0.3, 1.5, 0); b.root.rotation.y = -0.45;
  a.face({ open: 0.4, brow: 0.3, look: [0.3, 0] }); b.face({ brow: -0.4, tense: 0.6 });
  a.arm.sh.rotation.set(-0.6, 0, 0.1); a.arm.el.rotation.set(-1.6, 0, 0);
  camera.fov = 30; camera.position.set(0, 1.62, 1.5); camera.lookAt(0, 1.55, 0);
  return { frames: 2, update(f) { if (f == 1) { camera.position.set(-0.22, 1.66, 0.55); camera.lookAt(-0.3, 1.64, 0); } } };
}
