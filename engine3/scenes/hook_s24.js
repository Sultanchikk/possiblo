// Hook shot 24: wide from below. Kirito, hanging from the skid, heaves; the helicopter flips over his hand, rotor still turning. Rotor scream.
import * as K from '/core/kit.js'; import { world, FPS } from '/scenes/lib/hookworld.js'; import { kirito } from '/scenes/lib/kirito.js'; import { heli } from '/scenes/lib/heli.js'; import { HANG, hangFrom } from '/scenes/lib/grip.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, GLOW } = E; const W = world(E); const [hx, hy, hz] = W.R.helipad; GLOW.amount = 0.6;
  const PV = new THREE.Vector3(hx + 6, hy + 18, hz + 3);                     // grip point in the sky
  const pivot = new THREE.Group(); pivot.position.copy(PV); scene.add(pivot);
  const H = heli(scene); scene.remove(H.root); pivot.add(H.root); H.root.position.set(-1.35, 0, -1.0); H.bend(1, 1.0, -0.9);   // skid (s=+1, z=1.0) sits on the pivot axis
  const k = kirito(scene); k.set(HANG); k.curl('L', 1); k.curl('R', 1); k.vein(1); k.face({ brow: 0.55, open: 1, lookY: 0.8 });
  camera.fov = 56; const CAM = new THREE.Vector3(PV.x + 4.5, PV.y - 6.5, PV.z + 6);
  return { frames: 45, update(f) {
    const t = f / FPS; G.uTime.value = 36 + t; H.spin(t, 0.8);
    const u = K.ease((f - 6) / 30), heave = Math.sin(Math.min(1, (f - 4) / 10) * Math.PI) * (f > 4 ? 1 : 0);
    pivot.rotation.set(0, 0, -Math.PI * u + 0.1 * heave);                       // rolls over the skid line (z axis)
    pivot.position.copy(PV).add(new THREE.Vector3(0, -2.5 * u * u, 0)); pivot.updateMatrixWorld(true);
    k.set({ elL: [-0.15 - 1.1 * heave, 0, 0], elR: [-0.15 - 1.1 * heave, 0, 0], knL: [0.5 + 0.9 * heave, 0, 0], hipL: [0.25 - 0.9 * heave, 0, 0.05] });
    hangFrom(k, pivot.position.clone().add(new THREE.Vector3(0, -0.1, 0)), Math.PI / 2);
    camera.position.copy(CAM); camera.position.y -= 2 * u; camera.lookAt(PV.x, PV.y - 1 - 1.5 * u, PV.z); camera.updateMatrixWorld(); W.sea.follow(camera);
  } };
}
