// Hook shot 29: high angle over two guards at the rail, small in frame. They back away from the crater.
// N: "The last time you stood on this deck, you were ten, and two men were throwing you off it."
import * as K from '/core/kit.js'; import { world, FPS } from '/scenes/lib/hookworld.js'; import { crater, CRATER, FLAMES_BACK } from '/scenes/lib/crater.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; import * as P from '/scenes/lib/people.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, GLOW } = E; const { x: CX, z: CZ, hr } = CRATER; const W = world(E, { hole: [CX, CZ, hr] }); const DY = W.R.deckY, D = W.R.D;
  const C = crater(E, W.M, DY, { flames: FLAMES_BACK }); G.uPL.value[6].set(CX, DY + 1.5, CZ); G.uPLc.value[6].set(K.hex('#ff8a3a')); G.uPLr.value[6] = 9; G.uNPL.value = 7;
  const k = kirito(scene); k.set(Object.assign({}, POSES.stand, { shL: [0, 0, 0.1], shR: [0, 0, -0.1] })); k.curl('L', 1); k.curl('R', 1); k.root.position.set(CX + 0.6, 0, CZ + 2.3); k.ground(DY - 0.55); k.root.rotation.y = 0.5;
  // guards: dark uniforms, black helmets
  const GM = P.crewMats(); GM.slicker = K.toon('#3a4150', '#171b23', { mid: '#272d38', edge: 0.5 }); GM.helmet = K.toon('#2a2d33', '#0e0f12'); GM.reflect = K.toon('#59606e', '#2a2f38');
  const guards = [[CX + 5, CZ + 15.5, 0.15], [CX + 8.5, CZ + 16.5, -0.1]].map(([x, z, ph]) => { const w = P.worker(GM); w.root.position.set(x, DY + 0.5, z); w.root.rotation.y = Math.PI + Math.atan2(x - CX, z - CZ) * 0.0 + 0.6; scene.add(w.root); return { w, x, z, ph }; });
  camera.fov = 38; const P0 = new THREE.Vector3(CX + 10, DY + 15, CZ + 31), P1 = new THREE.Vector3(CX + 9.6, DY + 14.3, CZ + 30.2);
  return { frames: 66, update(f) {
    const t = f / FPS; G.uTime.value = 45 + t;
    for (const g of guards) { const s = K.ease((f - 6 - g.ph * 20) / 50), d = 1.8 * s, dir = new THREE.Vector3(g.x - CX, 0, g.z - CZ).normalize();
      g.w.root.position.set(g.x + dir.x * d, DY + 0.5, g.z + dir.z * d); g.w.root.rotation.y = Math.atan2(-dir.x, -dir.z);       // face the crater, step back
      const st = Math.sin(t * 7 + g.ph * 4) * (s > 0 && s < 1 ? 1 : 0); g.w.set({ lean: -0.12, legL: 0.45 * st, legR: -0.45 * st, armL: -0.5, armR: -0.7, elbL: -1.2, elbR: -1.0, headX: -0.1 }); }
    camera.position.lerpVectors(P0, P1, K.ease(f / 65)); camera.lookAt(CX + 3, DY + 0.5, CZ + 9); camera.updateMatrixWorld(); W.sea.follow(camera); C.update(t + 8, 1, 6, camera);
  } };
}
