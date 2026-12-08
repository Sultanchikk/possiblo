import * as K from '/core/kit.js'; import { kiritoKid, KID_POSES } from '/scenes/lib/kirito_kid.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, SKY, INK, GLOW, RAIN } = E; RAIN.on = false; GLOW.amount = 0;
  Object.assign(SKY, { under: true, top: K.hex('#4a4f65'), deep: K.hex('#303443'), hor: K.hex('#4a4f65'), glowA: 0, cover: 0 });
  const k = kiritoKid(scene, {}); k.set(KID_POSES.stand); k.ground(0); k.face({ lookX: -1 });
  const k2 = kiritoKid(scene, {}); k2.root.position.x = 0.5; k2.root.rotation.y = 0; k2.ground(0); k2.face({ lookX: 1 }); k2.J.shR.rotation.z = 1.2;
  camera.fov = 30; camera.position.set(0.25, 1.15, 2.2); camera.lookAt(0.25, 1.1, 0);
  return { frames: 1, update(f) {} };
}
