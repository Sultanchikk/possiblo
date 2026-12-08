// c6 s25: insert. His open hand on the wet deck plate, a metre short of the rail; long lens. Rain splashes on the knuckles; the hand stays still.
import * as K from '/core/kit.js'; import { netScene, NX } from '/scenes/lib/c6/netscene.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { camera, G, addParticles } = E; const NS = netScene(E, { warriors: false }); const DY = NS.DY; camera.fov = 22; const H = new THREE.Vector3();
  const r = K.rnd(251), NS2 = 120, SP = addParticles(NS2, { col: '#dbe6f2' }), sp = Array.from({ length: NS2 }, () => [(r() - 0.5) * 0.5, (r() - 0.5) * 0.4, r(), 0.004 + r() * 0.006]);
  return { frames: 30, update(f) {
    const t = f / FPS; G.uTime.value = 124 + t; NS.state(21, f); NS.nalu.root.position.y += 0.085; /* fingertips rest on the plate, not through it */ NS.nalu.root.position.z -= 0.4; NS.nalu.root.updateMatrixWorld(true); NS.nalu.face({ open: 0, blink: 1 }); NS.nalu.curl && NS.nalu.curl('L', 0.15);
    NS.nalu.J.wrL.getWorldPosition(H);
    for (let i = 0; i < NS2; i++) { const q = sp[i], a = (t * 3 + q[2]) % 1; SP.pos[i * 3] = H.x + q[0]; SP.pos[i * 3 + 1] = H.y - 0.03 + Math.sin(a * Math.PI) * 0.05; SP.pos[i * 3 + 2] = H.z + q[1]; SP.size[i] = q[3]; SP.alpha[i] = 0.7 * (1 - a); }
    SP.commit();
    camera.position.set(H.x + 0.55, H.y + 0.15, H.z + 0.75); camera.lookAt(H.x - 0.05, H.y, H.z + 0.05); camera.updateMatrixWorld(); NS.S.W.sea.follow(camera);
  } };
}
