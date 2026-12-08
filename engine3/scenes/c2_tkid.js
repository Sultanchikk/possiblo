import * as K from '/core/kit.js'; import { kiritoKid, KID_POSES } from '/scenes/lib/kirito_kid.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, SKY, INK, GLOW, RAIN } = E; RAIN.on = false; GLOW.amount = 0;
  Object.assign(SKY, { under: true, top: K.hex('#4a4f65'), deep: K.hex('#303443'), hor: K.hex('#4a4f65'), glowA: 0, cover: 0 });
  G.uSunL.value.set(0.5, 0.7, 0.6).normalize(); G.uSunI.value = 1; G.uFogStart.value = 50; G.uFogEnd.value = 100; G.uNPL.value = 0;
  Object.assign(INK, { col: K.hex('#1a1020'), far: K.hex('#1a1020'), near: 3, farD: 20, width: 2.0 });
  const k = kiritoKid(scene, {}); k.set(KID_POSES.stand); k.ground(0);
  const k2 = kiritoKid(scene, { outfit: 'day' }); k2.root.position.x = 0.6; k2.root.rotation.y = -0.6; k2.set(KID_POSES.hush); k2.ground(0); k2.face({ wide: 1, lookX: 0.5 });
  K.box([0, -0.05, 0], [4, 0.1, 4], K.toon('#8a7a6a', '#4a3f3a')); K.flush(scene);
  camera.fov = 30;
  return { frames: 3, update(f) {
    if (f == 0) { camera.position.set(0.3, 0.8, 3.6); camera.lookAt(0.3, 0.7, 0); }
    if (f == 1) { camera.position.set(0.15, 1.1, 0.9); camera.lookAt(0, 1.15, 0); k.face({ open: 0.6, sad: 0.5 }); }
    if (f == 2) { camera.position.set(0.55, 0.45, 1.3); camera.lookAt(0.3, 0.9, 0); }
  } };
}
