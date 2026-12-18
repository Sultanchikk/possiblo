// Hook shot 13: medium over the operator's shoulder. The mug stops halfway to his mouth; steam keeps rising. Pings speed up.
import * as K from '/core/kit.js'; import { controlRoom } from '/scenes/lib/control.js'; import { FPS } from '/scenes/lib/hookworld.js'; const { THREE } = K;
export async function build(E) {
  const { camera, G, addParticles } = E; const C = controlRoom(E); camera.fov = 38; const r = K.rnd(13);
  const NS = 90, St = addParticles(NS, { col: '#c9d6d2', soft: 0.9 }), st = []; for (let i = 0; i < NS; i++) st.push([r(), (r() - 0.5) * 0.02, (r() - 0.5) * 0.02, r() * 6]);
  const STOP = 11, mp = new THREE.Vector3();
  return { frames: 36, update(f) { const t = f / FPS; G.uTime.value = t;
    C.sonar.update({ t: t + 1.8, dot: 1, dotY: 0.02 + f * 0.001, depth: 10934 - f * 4 }); C.win.update(t, 0);
    const u = K.ease(Math.min(f, STOP) / STOP);
    C.op.arm.sh.rotation.set(-0.35 - 0.45 * u, 0, 0.3); C.op.arm.el.rotation.set(-1.3 - 0.75 * u, 0, 0); C.op.head.rotation.set(0.05, -0.15, 0);
    C.op.face({ look: [0, -0.2], brow: f > STOP ? 0.5 : 0 });
    C.op.mug.updateWorldMatrix(true, false); mp.setFromMatrixPosition(C.op.mug.matrixWorld);
    for (let i = 0; i < NS; i++) { const q = st[i], a = (t * 0.35 + q[0]) % 1; St.pos[i * 3] = mp.x + q[1] + Math.sin(a * 9 + q[3]) * 0.02 * a; St.pos[i * 3 + 1] = mp.y + 0.06 + a * 0.28; St.pos[i * 3 + 2] = mp.z + q[2];
      St.size[i] = 0.012 + a * 0.03; St.alpha[i] = 0.35 * Math.sin(a * Math.PI); }
    St.commit();
    camera.position.set(-0.5, 1.6 - 0.01 * f / 36, 0.7); camera.lookAt(0.05, 1.28, -0.9); } };
}
