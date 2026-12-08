// c4 s135 — WS vertical, 24 mm, crane up. He carries Pipi up in one long push, a streak toward the cave lamps.
import * as K from '/core/kit.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; import { adultKirito, UP } from '/scenes/lib/c4/hero4.js'; import { tribe4 } from '/scenes/lib/c4/cast4.js'; const { THREE } = K;
const FOV = mm => 2 * Math.atan(12 / mm) * 180 / Math.PI;
export async function build(E) { const { camera, scene, G } = E; D4.look(E, 3); G.uFogEnd.value = 40; const k = adultKirito(scene); const p = tribe4(scene, 'pipi'); p.root.scale.setScalar(0.86); const EL = new THREE.Vector3();
  E.addHalos([[-1.2, 46, -3], [0.6, 47, -2.5], [2.0, 45.5, -3.4], [-0.3, 48, -4]], { size: 1.2, minPx: 6, col: '#ffb060', intensity: 0.8 });
  const N = 900, P = E.addParticles(N, { col: '#9fb8d8', soft: 0.6, stretch: 0.6 }), r = K.rnd(33), q = []; for (let i = 0; i < N; i++) { const a = r() * 6.28, rr = 0.5 + r() * 5; q.push([Math.cos(a) * rr, r() * 60, Math.sin(a) * rr, 0.004 + r() * 0.012]); }
  const yOf = f => 40 * Math.pow(f / 95, 1.4);
  return { frames: 96, update(f) { const t = 85 + f / 30, y = yOf(f), vy = yOf(f + 1) - y; G.uTime.value = t;
    k.set(Object.assign({}, UP.stand, { shL: [-2.95, 0, -0.2], elL: [-0.1, 0, 0], shR: [-0.6, 0, 0.5], elR: [-1.6, 0, 0], hipL: [0.15, 0, -0.05], hipR: [-0.1, 0, 0.05], anL: [0.8, 0, 0], anR: [0.8, 0, 0], neck: [0.35, 0, 0], head: [0.25, 0, 0] }));
    k.root.position.set(0, y, 0); k.root.rotation.set(0, 0.4, 0); k.face({ open: 1, lookY: 0.7 }); k.curl('L', 0.2); k.root.updateMatrixWorld(true); k.J.elR.getWorldPosition(EL);
    p.set({ hipL: [-1.3, 0, -0.1], hipR: [-1.3, 0, 0.1], knL: [1.2, 0, 0], knR: [1.2, 0, 0], shL: [-2.6, 0, -0.4], shR: [-0.6, 0, 0.6], elR: [-1.4, 0, 0] }); p.root.position.set(EL.x + 0.08, EL.y - 0.1, EL.z + 0.1); p.root.rotation.set(0, 0.4 - Math.PI / 2, 0); p.face({ open: 0.6, smile: 1, look: [0, 0.6] });
    for (let i = 0; i < N; i++) { const a = q[i]; P.pos[i * 3] = a[0]; P.pos[i * 3 + 1] = a[1]; P.pos[i * 3 + 2] = a[2]; P.vel[i * 3 + 1] = -vy; P.size[i] = a[3]; P.alpha[i] = 0.4; } P.commit();
    const lk = Math.min(1, f / 60); camera.fov = FOV(24); camera.position.set(2.2, y - 2.6, 2.6); camera.lookAt(0, y + 0.8 + 5 * lk, 0); camera.updateMatrixWorld(); } }; }
