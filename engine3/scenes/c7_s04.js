// c7 s04: wide from outside the rail, level with the deck, static with a tiny drift. He flicks the net: it sails over the rail
// and drops toward the sea. Sound: net clatter on the rail, splash below.
import * as K from '/core/kit.js'; import { deck, kKneel, NZ, FPS } from '/scenes/lib/c7/deck.js'; import { kirito } from '/scenes/lib/kirito.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera } = E;
  const D = deck(E, { nalu: 'face', net: 'on' }); const DY = D.DY, net = D.net;
  const k = kirito(scene); const KX = NZ[0] - 1.95, KZ = NZ[1] - 0.6; k.root.position.set(KX, 0, KZ); k.root.rotation.y = Math.PI / 2;
  const C0 = new THREE.Vector3(NZ[0] - 1.2, DY + 0.5, NZ[1] - 0.4), C1 = new THREE.Vector3(NZ[0] - 3.2, DY - 5.5, D.rail + 3.0);
  const N = 40; camera.fov = 50; const q = new THREE.Quaternion(), ax = new THREE.Vector3(0.3, 0.2, 1).normalize();
  return { frames: N, update(f) {
    const t = f / FPS, sw = K.ease(f / 9), fl = Math.max(0, (f - 5) / 30);
    const P = kKneel(1, 1 - sw); P.shR = [-0.75 - 1.6 * sw, 0, 0.15 + 0.5 * sw]; P.elR = [-0.2 + 0.15 * sw, 0, 0]; P.spine = [0.3 - 0.2 * sw, 0.3 * sw, 0];
    k.set(P); k.curl('L', 0.5); k.curl('R', 0.35, 0.6); k.ground(DY); k.face({ brow: 0.03, open: 0.85, lookY: -0.2 }); k.vein(0.2);
    if (fl <= 0) net.setShape(net.base); else {
      const c = new THREE.Vector3().lerpVectors(C0, C1, fl); c.y += Math.sin(Math.min(1, fl * 1.25) * Math.PI) * 2.6 * (1 - fl * 0.3);
      q.setFromAxisAngle(ax, fl * 2.4); const sc = 1 - 0.45 * Math.min(1, fl * 2);
      net.setShape((u, v, x, z) => { const p = new THREE.Vector3(x * sc, Math.sin(x * 2.2 + t * 9) * 0.25 * fl + Math.cos(z * 1.7 + t * 7) * 0.2 * fl - (x * x + z * z) * 0.12 * fl, (z - 0.2) * sc).applyQuaternion(q); return [c.x + p.x, c.y + p.y, c.z + p.z]; }); }
    net.arcs(t, fl > 0 && fl < 0.8 ? 0.35 : 0, 5);
    camera.position.set(NZ[0] - 1.2 + 0.05 * t, DY + 0.35, D.rail - 1.0); camera.lookAt(NZ[0] - 2.4, DY + 1.6, NZ[1] - 0.6);
    D.update(t, camera);
  } };
}
