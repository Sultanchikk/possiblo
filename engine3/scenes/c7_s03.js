// c7 s03: low angle (knee height), medium, wide lens, slow crane down with him. He kneels beside Nalu and lifts the edge of the net
// with two fingers. The last blue arcs die on the mesh. Sound: last electric crackle, then quiet.
import * as K from '/core/kit.js'; import { deck, kKneel, NZ, FPS } from '/scenes/lib/c7/deck.js'; import { kirito } from '/scenes/lib/kirito.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera } = E;
  const D = deck(E, { nalu: 'face', net: 'on' }); const DY = D.DY, net = D.net;
  const k = kirito(scene); const KX = NZ[0] - 1.95, KZ = NZ[1] - 0.6; k.root.position.set(KX, 0, KZ); k.root.rotation.y = Math.PI / 2;
  const fp = new THREE.Vector3();
  const N = 54; camera.fov = 40;
  return { frames: N, update(f) {
    const t = f / FPS, u = K.ease(Math.min(1, f / 24)), reach = K.ease((f - 22) / 14), lift = K.ease((f - 36) / 18);
    k.set(kKneel(u, reach)); k.curl('L', 0.5); k.curl('R', 0.55 - 0.25 * reach, 0.6); k.ground(DY); k.face({ brow: 0.03, open: 0.85, lookY: -0.6 }); k.vein(0.2);
    k.root.updateMatrixWorld(true); k.J.wrR.getWorldPosition(fp);
    // the near edge (local x < 0) peels up toward the pinch point under his fingers
    net.setShape((uu, v, x, z) => { const b = net.base(uu, v, x, z); if (lift <= 0) return b; const w = Math.exp(-((z - (fp.z - NZ[1] + 1.9)) ** 2) / 0.6) * Math.max(0, Math.min(1, (-x + 0.2) / 1.6));
      const tx = fp.x, ty = fp.y - 0.12; return [b[0] + (tx - b[0]) * w * lift * 0.9, b[1] + (ty - b[1]) * w * lift * (0.4 + 0.6 * (-x / 1.6)), b[2]]; });
    net.arcs(t, Math.max(0, 0.6 - f / 30), 4);
    const cy = K.lerp(DY + 0.75, DY + 0.42, K.ease(f / (N - 1)));
    camera.position.set(KX + 3.6, cy, KZ + 0.9); const hp = new THREE.Vector3(); k.J.chest.getWorldPosition(hp); camera.lookAt(KX + 0.4, K.lerp(hp.y, DY + 0.5, 0.45), KZ - 0.1);
    D.update(t, camera);
  } };
}
