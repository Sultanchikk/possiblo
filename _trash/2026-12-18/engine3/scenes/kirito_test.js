// turntable sheet for approval: 4 views stand + crouch
import * as K from '/core/kit.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, SKY, INK, GLOW, RAIN } = E;
  Object.assign(SKY, { under: false, top: K.hex('#a9a9b3'), hor: K.hex('#c9c9d0'), cover: 0, glowA: 0 }); RAIN.on = false; GLOW.amount = 0.2;
  G.uSunL.value.set(0.5, 0.7, 0.6).normalize(); G.uSunI.value = 1.0; G.uAmb.value = 0.05; G.uFogMax.value = 0; G.uNPL.value = 0;
  Object.assign(INK, { col: K.hex('#060408'), far: K.hex('#060408'), near: 30, farD: 100, width: 2.4 });
  const floor = K.toon('#b9b9c2', '#9a9aa6'); K.box([0, -0.05, 0], [30, 0.1, 30], floor); K.flush(scene);
  const ks = []; for (let i = 0; i < 5; i++) { const k = kirito(scene); k.root.position.x = (i - 2) * 1.25; k.root.rotation.y = [0, -0.8, -Math.PI / 2, Math.PI, 0.6][i]; k.set(i === 4 ? POSES.crouch : POSES.stand); k.curl('L', i === 4 ? 1 : 0.85); k.curl('R', i === 4 ? 0.3 : 0.85); k.ground(0); k.vein(1); ks.push(k); }
  camera.fov = 26; camera.position.set(0, 0.9, 8.2); camera.lookAt(0, 0.95, 0);
  return { frames: 3, update(f) {
    if (f === 0) { camera.fov = 26; camera.position.set(0, 0.9, 8.2); camera.lookAt(0, 0.95, 0); }
    if (f === 1) { camera.fov = 30; camera.position.set(-1.25 + 0.9, 1.35, 2.0); camera.lookAt(-1.25, 1.2, 0); }
    if (f === 2) { camera.fov = 30; camera.position.set(2.5 - 0.6, 0.35, 1.6); camera.lookAt(2.5, 0.55, 0); } } };
}
