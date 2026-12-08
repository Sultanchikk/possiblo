// c6 s25: insert. His open hand on the wet deck plate, a metre short of the rail; long lens, a slow creep in. The fingers are
// still half-curled toward the rail, then slowly let go and lie open. Single raindrops hit the knuckles and the plate. Then nothing.
import * as K from '/core/kit.js'; import { netScene, NX } from '/scenes/lib/c6/netscene.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { camera, G, addParticles } = E; const NS = netScene(E, { warriors: false }); const DY = NS.DY; camera.fov = 22; const H = new THREE.Vector3();
  const r = K.rnd(251), NH = 34, PER = 7, SP = addParticles(NH * PER, { col: '#dbe6f2' });
  const hits = Array.from({ length: NH }, () => [(r() - 0.5) * 0.5, (r() - 0.5) * 0.4, r() * 2.4, Array.from({ length: PER }, () => [r() * Math.PI * 2, 0.15 + r() * 0.35, 0.4 + r() * 0.5, 0.0035 + r() * 0.004])]);
  let H0 = null;
  return { frames: 72, update(f) {
    const t = f / FPS; G.uTime.value = 124 + t; NS.state(21, f, { fall: 1 }); NS.nalu.root.position.y += 0.085; /* fingertips rest on the plate, not through it */ NS.nalu.root.position.z -= 0.4; NS.nalu.root.updateMatrixWorld(true); NS.nalu.face({ open: 0, blink: 1 });
    const rel = K.ease((f - 6) / 34); NS.nalu.curl && NS.nalu.curl('L', K.lerp(0.24, 0.08, rel));                           /* the last grip lets go */
    NS.nalu.J.wrL.getWorldPosition(H); if (!H0) H0 = H.clone();
    let k = 0; for (const [hx, hz, t0, ps] of hits) for (const [a, sp, up, sz] of ps) { const tt = ((t - t0) % 2.4 + 2.4) % 2.4, on = tt < 0.22;
      SP.pos[k * 3] = H0.x + hx + Math.cos(a) * sp * tt; SP.pos[k * 3 + 1] = H0.y - 0.04 + Math.max(0, up * tt - 4.9 * tt * tt) + (Math.abs(hx) < 0.12 && Math.abs(hz) < 0.08 ? 0.04 : 0); SP.pos[k * 3 + 2] = H0.z + hz + Math.sin(a) * sp * tt;
      SP.size[k] = sz; SP.alpha[k] = on ? 0.8 * (1 - tt / 0.22) : 0; k++; }
    SP.commit();
    const v = K.ease(f / 71);
    camera.position.set(H0.x + 0.55 - 0.08 * v, H0.y + 0.15 - 0.02 * v, H0.z + 0.75 - 0.12 * v); camera.lookAt(H0.x - 0.05, H0.y, H0.z + 0.05); camera.updateMatrixWorld(); NS.S.W.sea.follow(camera);
  } };
}
