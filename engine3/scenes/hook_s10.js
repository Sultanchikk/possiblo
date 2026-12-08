// Hook shot 10 (0:18.5-0:19.5): close side profile, crash zoom. Kirito, crouched, opens his eyes and looks up (not at us). Veins rise on the forearm.
import * as K from '/core/kit.js'; import { FPS } from '/scenes/lib/hookworld.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, SKY, INK, GLOW, RAIN, addParticles, addBeams } = E; const r = K.rnd(10);
  Object.assign(SKY, { under: true, top: K.hex('#04101a'), deep: K.hex('#010306'), hor: K.hex('#061521'), glowA: 0, cover: 0 }); RAIN.on = false;
  G.uSunL.value.set(0.45, 0.85, 0.3).normalize(); G.uSunI.value = 0.9; G.uAmb.value = 0.0;                 // top light from the shaft, slightly behind = rim on the profile
  G.uFogCol.value = K.hex('#02070c'); G.uFogStart.value = 2; G.uFogEnd.value = 9; G.uFogMax.value = 1; G.uFogH.value = 1e9; G.uNPL.value = 0;
  Object.assign(INK, { col: K.hex('#020203'), far: K.hex('#05080c'), near: 3, farD: 20, width: 2.2 });
  GLOW.amount = 0.0;                                                   // no glow on the eyes (script: no eye glow)
  const k = kirito(scene); const pose = Object.assign({}, POSES.crouch, { hipL: [-1.6, 0, -0.2], hipR: [-1.6, 0, 0.2], knL: [2.15, 0, 0], knR: [2.15, 0, 0], anL: [-0.55, 0, 0], anR: [-0.55, 0, 0],
    shR: [-0.35, 0, 0.25], elR: [-1.1, 0, 0], shL: [-0.45, 0, -0.2], elL: [-1.0, 0, 0] });
  k.set(pose); k.curl('L', 1); k.curl('R', 1); k.ground(0);
  const silt = K.toon('#5d5b51', '#1f1e1a'); const fl = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), silt); fl.rotation.x = -Math.PI / 2; K.tagMesh(fl); scene.add(fl);
  addBeams([{ from: [0.6, 8, -0.6], to: [0.0, 0, 0.1], r0: 0.4, r1: 1.4 }], { col: '#9fd2ee', intensity: 0.14 });
  const NM = 300, Mo = addParticles(NM, { col: '#8fb3c6', soft: 0.6 }), mo = []; for (let i = 0; i < NM; i++) mo.push([(r() - 0.5) * 2.5, r() * 2, (r() - 0.5) * 2.5, 0.0015 + r() * 0.003, r() * 6]);
  const head = new THREE.Vector3(); k.J.head.getWorldPosition(head);
  const OPEN = 10;                                                                                          // eyes snap open here; crash zoom with it
  return { frames: 30, update(f) {
    const t = f / FPS; G.uTime.value = t;
    const op = K.ease((f - OPEN) / 3), up = K.ease((f - OPEN - 2) / 8);
    k.face({ open: Math.max(0.02, op), brow: 0.42, lookX: -0.6 * up, lookY: 0.9 * up });
    k.set({ head: [-0.25 + 0.22 * up, 0, 0], neck: [-0.35 + 0.05 * up, 0, 0] }); k.vein(K.ease((f - OPEN + 2) / 10));
    // camera: profile from his right, slightly below the eye line (hero filmed from below); crash zoom at the eye opening
    const fov = f < OPEN ? 46 - f * 0.4 : K.lerp(42, 19, K.ease((f - OPEN) / 4));
    camera.fov = fov; camera.updateProjectionMatrix();
    const z = K.ease((f - OPEN) / 4); camera.position.set(head.x + 1.05, head.y - 0.2, head.z + 0.95); camera.lookAt(head.x + 0.02, head.y + K.lerp(-0.2, 0.2, z), head.z + K.lerp(0.25, 0.3, z));
    for (let i = 0; i < NM; i++) { const q = mo[i]; Mo.pos[i * 3] = q[0]; Mo.pos[i * 3 + 1] = q[1] + Math.sin(t + q[4]) * 0.004; Mo.pos[i * 3 + 2] = q[2]; Mo.size[i] = q[3]; Mo.alpha[i] = 0.5; }
    Mo.commit();
  } };
}
