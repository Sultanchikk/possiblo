// Hook shot 10b (insert, 0.6 s): extreme close on the forearm and fist. The fist tightens, the veins rise, the silt trembles off the skin.
import * as K from '/core/kit.js'; import { FPS } from '/scenes/lib/hookworld.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, SKY, INK, GLOW, RAIN, addParticles } = E; const r = K.rnd(12);
  Object.assign(SKY, { under: true, top: K.hex('#04101a'), deep: K.hex('#010306'), hor: K.hex('#061521'), glowA: 0, cover: 0 }); RAIN.on = false;
  G.uSunL.value.set(0.4, 0.85, 0.35).normalize(); G.uSunI.value = 0.95; G.uFogCol.value = K.hex('#02070c'); G.uFogStart.value = 1; G.uFogEnd.value = 6; G.uFogMax.value = 1; G.uNPL.value = 0;
  Object.assign(INK, { col: K.hex('#020203'), far: K.hex('#05080c'), near: 2, farD: 10, width: 2.4 }); GLOW.amount = 0;
  const k = kirito(scene); k.set(Object.assign({}, POSES.crouch, { shR: [-0.35, 0, 0.25], elR: [-1.1, 0, 0] })); k.ground(0);
  const el = new THREE.Vector3(), wr = new THREE.Vector3(); k.J.elR.getWorldPosition(el); k.J.wrR.getWorldPosition(wr); const mid = el.clone().lerp(wr, 0.55);
  const NM = 160, Mo = addParticles(NM, { col: '#8fb3c6', soft: 0.6 }), mo = []; for (let i = 0; i < NM; i++) mo.push([mid.x + (r() - 0.5) * 0.6, mid.y + (r() - 0.5) * 0.4, mid.z + (r() - 0.5) * 0.6, 0.0012 + r() * 0.002]);
  camera.fov = 28;
  return { frames: 18, update(f) {
    const t = f / FPS, p = K.ease(f / 10); k.curl('R', 0.75 + 0.3 * p, 0.8 + 0.3 * p); k.vein(p);
    const sh = f > 6 && f < 14 ? 0.0025 : 0;
    camera.position.set(mid.x + 0.2 + Math.sin(f * 9) * sh, mid.y - 0.02, mid.z + 0.45 + Math.cos(f * 7) * sh); camera.lookAt(mid.x, mid.y - 0.03, mid.z);
    for (let i = 0; i < NM; i++) { const q = mo[i]; Mo.pos[i * 3] = q[0]; Mo.pos[i * 3 + 1] = q[1] + Math.sin(t * 3 + i) * 0.002; Mo.pos[i * 3 + 2] = q[2]; Mo.size[i] = q[3]; Mo.alpha[i] = 0.5; }
    Mo.commit();
  } };
}
