// c7 s50: low on Kirito by the cages. He answers and nods to the other cages. D6 kirito_05 at f4 ("Of course I came. Get the others out.").
import * as K from '/core/kit.js'; import { deck, FPS, lensRain } from '/scenes/lib/c7/deck.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; import { LIPS7 } from '/scenes/lib/c7/lips.js';
 import { ZERO } from '/scenes/lib/c7/under.js'; import { ROWZ } from '/scenes/c7_s48.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene } = E, N = 75, env = LIPS7.kirito_05; const D = deck(E, { nalu: false, net: false, crater: false }), DY = D.DY, rain = lensRain(E, 30, 50);
  D.cages.forEach(c => { if (Math.abs(c.root.position.z + 10.2) < 0.1) c.root.visible = false; });
  const k = kirito(scene), say = ((E, mo = 0) => k.face(Object.assign({}, E, { mouth: mo }))); const X = 9.6, Z = ROWZ + 2.3; E.GLOW.thresh = 0.97;
  return { frames: N, update(f) {
    const t = f / FPS, nod = K.ease((f - 48) / 8) * (1 - K.ease((f - 60) / 10));
    k.set(Object.assign({}, ZERO, POSES.stand, { shL: [0, 0, 0.1], shR: [0, 0, -0.1], elL: [-0.15, 0, 0], elR: [-0.15, 0, 0], head: [0.25 * nod, -0.5 * nod, 0], neck: [0.1 * nod, -0.2 * nod, 0] }));
    k.root.position.set(X, DY, Z); k.root.rotation.y = -0.55; k.ground(DY); k.curl('L', 0.6); k.curl('R', 0.6);
    say({ brow: 0.38, open: 0.85, lookX: -0.15 - 0.5 * nod, lookY: -0.35 }, Math.min(1, (env[f - 4] || 0) * 1.1)); k.vein(0.4);
    k.root.updateMatrixWorld(true); const hp = k.J.head.getWorldPosition(new THREE.Vector3()); const fw = new THREE.Vector3(Math.sin(-0.55), 0, Math.cos(-0.55));
    camera.fov = 30; camera.position.copy(hp).addScaledVector(fw, 1.6).add(new THREE.Vector3(-0.6, -0.6, 0.2)); camera.lookAt(hp.x, hp.y + 0.15, hp.z); camera.updateProjectionMatrix();
    D.update(t, camera); rain(t, camera);
  } };
}
