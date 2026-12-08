// c3 test: candidate kid poses side by side (front view). Not a film shot.
import * as K from '/core/kit.js'; import { kiritoKid, KP } from '/scenes/lib/c3/props.js'; const { THREE } = K;
const C = [
  { shL: [-0.4, 0, -1.4], shR: [-0.4, 0, 1.4], elL: [-2.0, 0, 0], elR: [-2.0, 0, 0] },
  { shL: [0, 0, -1.6], shR: [0, 0, 1.6], elL: [0, 0, 2.0], elR: [0, 0, -2.0] },
  { shL: [0, 0, -1.6], shR: [0, 0, 1.6], elL: [0, 0, -2.0], elR: [0, 0, 2.0] },
  { shL: [0, 0, -2.4], shR: [0, 0, 2.4], elL: [0, 0, 0], elR: [0, 0, 0] },
];
export async function build(E) {
  const { scene, camera, G, SKY, GLOW, RAIN } = E; RAIN.on = false; Object.assign(SKY, { top: K.hex('#3a4a5a'), hor: K.hex('#5a6a7a'), cover: 0, glowA: 0, under: false });
  G.uSunL.value.set(0.5, 0.6, 0.65).normalize(); G.uSunI.value = 1.0; G.uFogMax.value = 0; G.uNPL.value = 0; GLOW.amount = 0;
  C.forEach((p, i) => { const k = kiritoKid(scene); k.set(p); k.root.position.x = (i - 1.5) * 0.8; });
  return { frames: 1, update() { camera.fov = 22; camera.position.set(0, 1.1, 6); camera.lookAt(0, 1.0, 0); camera.updateMatrixWorld(); } };
}
