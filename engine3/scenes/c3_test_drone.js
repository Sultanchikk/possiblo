// c3 asset test: the Helix drone, claws open (f0) and closed (f1), underwater blue with its yellow headlight. Not a film shot.
import * as K from '/core/kit.js'; import { drone } from '/scenes/lib/drone.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, SKY, INK, GLOW, RAIN, addHalos, addBeams } = E; RAIN.on = false;
  Object.assign(SKY, { under: true, top: K.hex('#0e3550'), deep: K.hex('#021018'), hor: K.hex('#0a2a40'), glowA: 0, cover: 0 });
  G.uSunL.value.set(0.2, 0.9, 0.3).normalize(); G.uSunI.value = 0.7; G.uAmb.value = 0.0; G.uFogCol.value = K.hex('#05202f'); G.uFogStart.value = 2; G.uFogEnd.value = 25; G.uFogMax.value = 0.8; G.uFogH.value = 1e9;
  Object.assign(INK, { col: K.hex('#03070a'), far: K.hex('#0a2230'), near: 5, farD: 40, width: 1.4 }); GLOW.amount = 1.0; GLOW.thresh = 0.6;
  const D = drone(scene); const h = addHalos(D.LAMPS.map(l => [l[0], l[1], l[2] + 0.1]), { size: 0.5, minPx: 8, col: '#ffe27a', intensity: 1.2 });
  return { frames: 2, update(f) { D.claw(f === 0 ? 1 : 0); D.reach(0.6); D.root.rotation.set(0.25, 0.5, 0); D.update(f); D.root.updateMatrixWorld(true); h.position.set(0, 0, 0); h.rotation.copy(D.root.rotation);
    camera.fov = 35; camera.position.set(f === 0 ? 2.2 : 3.2, f === 0 ? -0.6 : -0.9, f === 0 ? 3.0 : 0.6); camera.lookAt(0, -0.2, 0.2); camera.updateMatrixWorld(); } };
}
