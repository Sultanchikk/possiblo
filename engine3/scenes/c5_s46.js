// c5 s46 (1.0 s): insert, 85 mm, static. The black stone in his fist, water running off his knuckles. N10.
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; import { caveShot, KW, PIPI_W, OLDL, OLDMAN, GOFF, WATERY, yawTo, reach, KSTAND } from '/scenes/lib/c5/stage.js'; import { stone, inHand } from '/scenes/lib/c5/stone.js'; const { THREE } = K;
const KWP = t => ({ shL: [-0.9, 0, -0.4], shR: [-0.9, 0, 0.4], elL: [-0.9, 0, 0], elR: [-0.9, 0, 0], hipL: [0.15 * Math.sin(t * 2), 0, -0.05], hipR: [-0.15 * Math.sin(t * 2), 0, 0.05], knL: [0.3, 0, 0], knR: [0.3, 0, 0], anL: [0.8, 0, 0], anR: [0.8, 0, 0] });
let S, put, DR;
export const build = caveShot(30, { crowd: 'half', skip: [3], dim: 1, lampsOff: GOFF, halo: 0.4, focus: [1.5, 0.5, 2.5],
  cast: { kirito: { kind: 'kirito', float: true, yaw: Math.PI, at: KW, face: () => ({ brow: 0 }), pose: t => Object.assign(KWP(t), { shR: [-2.1, 0, 0.3], elR: [-0.6, 0, 0], wrR: [0.3, 0, 0] }) } },
  setup(E, A) { S = stone(E.scene); put = inHand(A.kirito, S); A.kirito.curl('R', 0.85); DR = E.addParticles(80, { col: '#cfe6ee', stretch: 3, soft: 0.4 }); },
  post(t, A) { put(); const h = new THREE.Vector3(); A.kirito.J.handR.getWorldPosition(h);
    for (let i = 0; i < 80; i++) { const a = (t * 1.3 + i / 80) % 1, x = ((i * 37) % 11 - 5) * 0.008, z = ((i * 13) % 7 - 3) * 0.008; DR.pos[i * 3] = h.x + x; DR.pos[i * 3 + 1] = h.y - 0.1 - a * 0.6; DR.pos[i * 3 + 2] = h.z + z; DR.size[i] = 0.004; DR.alpha[i] = 0.7 * (1 - a); DR.vel[i * 3 + 1] = -1; }
    DR.commit(); },
  cam(c, t, A) { const h = new THREE.Vector3(); A.kirito.J.handR.getWorldPosition(h); c.fov = 16; c.position.set(h.x - 1.3, h.y + 0.05, h.z + 0.55); c.lookAt(h.x, h.y - 0.06, h.z); } });
