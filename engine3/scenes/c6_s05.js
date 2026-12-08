// c6 s05: BIG MOMENT. Wide, low from the trench side looking up at the ledge, wide lens; shake on impact.
// f0-9 stillness; f10-11 impact (inverted frames + flash + ring in post: post/c6_post.py); the ledge breaks away behind him,
// a shockwave ring runs out through the silt; 10 % slow-mo to f25, then snap to 150 % as he leaves frame upward.
import * as K from '/core/kit.js'; import { kirito, POSES } from '/scenes/lib/kirito.js'; import * as A from '/scenes/lib/c6/abyss.js'; import { BEND } from '/scenes/c6_s01.js'; import { BULLET } from '/scenes/hook_s21.js'; const { THREE } = K;
const FPS = 30; export const IMPACT = 10;
export const tl = f => f < IMPACT ? 0 : f < 25 ? (f - IMPACT) * 0.1 / FPS : 15 * 0.1 / FPS + (f - 25) * 1.5 / FPS;   // action seconds
export async function build(E) {
  const { scene, camera, G, addParticles } = E; A.setup(E); const M = A.mats(); const L = A.ledge(scene, M); L.crack([0.1, 0.7], [0.45, 1], 1.6, 1); L.glow.visible = false;
  // break-away chunks of the ledge (hidden until impact)
  const r = K.rnd(55), CH = [];
  for (let i = 0; i < 7; i++) { const g = A.rock(0.35 + r() * 0.5, 0.25 + r() * 0.35, 0.3 + r() * 0.4, 20 + i, null); const m = K.tagMesh(new THREE.Mesh(g, M.ledge)); m.visible = false; scene.add(m);
    const p0 = new THREE.Vector3((r() - 0.5) * 3.5, -0.3 - r() * 0.6, 0.6 + (r() - 0.3) * 2.2); CH.push({ m, p0, v: new THREE.Vector3((r() - 0.5) * 6, -2 - r() * 5, 2 + r() * 5), w: new THREE.Vector3(r() * 4, r() * 4, r() * 4) }); }
  K.flush(scene);
  const k = kirito(scene); k.root.position.set(0, 0, 0.9); k.vein(0.8);
  const NR = 900, RG = addParticles(NR, { col: '#9fb2bf', soft: 0.6 }), rg = Array.from({ length: NR }, () => [r() * 6.283, r(), 0.02 + r() * 0.06]);
  const NB = 700, BB = addParticles(NB, { col: '#c7e6f2', ring: true }), bb = Array.from({ length: NB }, () => [r(), (r() - 0.5) * 0.8, (r() - 0.5) * 0.8, 0.01 + r() * 0.04]);
  const mo = A.motes(E, 700, 6, 15);
  camera.fov = 50;
  return { frames: 60, update(f) {
    const s = tl(f); G.uTime.value = 8 + s; const hit = f >= IMPACT;
    // Kirito: crouched until impact, then launch pose and up at ~30 m/s
    if (!hit) { k.set(BEND); k.ground(0); k.curl('L', 1); k.curl('R', 1); k.face({ brow: 0.1, open: 0.8, lookY: 1 }); }
    else { k.set(Object.assign({}, BULLET, { head: [-0.25, 0, 0] })); k.curl('L', 1); k.curl('R', 1); k.root.position.set(0, 0, 0.9); k.ground(0); k.root.position.y += 0.3 + s * 30 + s * s * 10; k.face({ brow: 0.2, open: 0.7, lookY: 1 }); }
    L.mesh.visible = !hit;
    for (const c of CH) { c.m.visible = hit; if (!hit) continue; c.m.position.copy(c.p0).addScaledVector(c.v, s).add(new THREE.Vector3(0, -2 * s * s, 0)); c.m.rotation.set(c.w.x * s, c.w.y * s, c.w.z * s); }
    // shockwave ring through the silt
    const R = 0.8 + s * 26;
    for (let i = 0; i < NR; i++) { const q = rg[i]; const rr = R * (0.92 + q[1] * 0.16); RG.pos[i * 3] = Math.cos(q[0]) * rr; RG.pos[i * 3 + 1] = -0.2 + (q[1] - 0.5) * 0.6 * (1 + s * 3); RG.pos[i * 3 + 2] = 0.9 + Math.sin(q[0]) * rr;
      RG.size[i] = q[2] * (1 + s * 2); RG.alpha[i] = hit ? 0.7 * Math.exp(-s * 1.5) : 0; }
    RG.commit();
    const ky = k.root.position.y;
    for (let i = 0; i < NB; i++) { const q = bb[i]; const by = ky - q[0] * Math.min(ky, 12); BB.pos[i * 3] = q[1] * (0.3 + q[0] * 2); BB.pos[i * 3 + 1] = by + 0.5; BB.pos[i * 3 + 2] = 0.9 + q[2] * (0.3 + q[0] * 2);
      BB.size[i] = q[3] * (1 + q[0] * 2); BB.alpha[i] = hit ? 0.8 * (1 - q[0] * 0.6) : 0; }
    BB.commit();
    const sh = f >= IMPACT && f < IMPACT + 14 ? (1 - (f - IMPACT) / 14) * 0.25 : 0, jit = K.rnd(1000 + f);
    camera.position.set(3.4 + (jit() - 0.5) * sh, -2.6 + (jit() - 0.5) * sh, 6.8); camera.lookAt(0.2, 1.4 + Math.min(ky * 0.3, 5), 0.6); camera.updateMatrixWorld();
    mo.update(s * 0.5, [0.5, 1, 3], [0, 0, 0], 1);
  } };
}
