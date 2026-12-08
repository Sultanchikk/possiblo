// Hook tail: sunrise, ten years earlier. Calm sea, the Helix platform against a dawn sky (the dissolve target after the card).
import * as K from '/core/kit.js'; import { world, FPS } from '/scenes/lib/hookworld.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G, SKY, RAIN, GLOW, INK } = E;
  const W = world(E, { sea: { lit: '#6a6f95', mid: '#4a5078', shadow: '#2c3155', foam: '#f2c6a0', glint: '#ffd89a', glintPos: [-400, 30, -900], amp: 0.45 } });
  Object.assign(SKY, { top: K.hex('#3c4a7c'), hor: K.hex('#ffb27a'), cloud: K.hex('#d98a7a'), cloudShd: K.hex('#7a5a7a'), cover: 0.25, glowPos: new THREE.Vector3(-400, 30, -900), glowCol: K.hex('#ffd39a'), glowA: 1.0, glowW: 160, under: false });
  RAIN.on = false; G.uFogCol.value = K.hex('#e9a98a'); G.uFogStart.value = 120; G.uFogEnd.value = 1600; G.uFogMax.value = 0.7;
  G.uSunL.value.set(-0.35, 0.18, -0.9).normalize(); G.uSunI.value = 0.85; GLOW.amount = 0.8; GLOW.tint = K.hex('#ffd6a0'); Object.assign(INK, { col: K.hex('#2b1830'), far: K.hex('#7a5070') });
  camera.fov = 40; const P0 = new THREE.Vector3(140, 6, 170), P1 = new THREE.Vector3(132, 7.5, 160);
  return { frames: 90, update(f) { const t = f / FPS; G.uTime.value = 5 + t; camera.position.lerpVectors(P0, P1, K.ease(f / 89)); camera.lookAt(-20, 34, -40); camera.updateMatrixWorld(); W.sea.follow(camera); } };
}
