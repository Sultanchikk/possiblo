// c6 s08: close tracking beside his face and shoulder, slightly low, long lens, tracks with him. Water peels off his skin in
// streams, eyes narrowed against the flow. Roar, heartbeat under it.
import * as K from '/core/kit.js'; import * as A from '/scenes/lib/c6/abyss.js'; import { riser } from '/scenes/lib/c6/ascent.js'; const { THREE } = K;
const FPS = 30;
export async function build(E) {
  const { scene, camera, G, addParticles } = E; A.setup(E); A.tone(E, 0.8); G.uSunL.value.set(0.2, 1, 0.4).normalize();
  const R = riser(E, { seed: 73, nb: 1200, np: 1200 }); R.k.face({ brow: 0, open: 0.3, lookY: 1, lookX: -0.4 }); const r = K.rnd(81);
  // water peeling off: ribbons that leave the silhouette (crown edge, ear line, shoulder caps), curl outward and break into bubbles.
  // Sources sit on the far half of the body (away from the camera), so nothing streaks across the face: the earlier version read as rain.
  const SRC = [[-1.5, 0.21, 0.04], [1.5, 0.21, 0.04], [-1.45, 0.2, 0.14], [1.45, 0.2, 0.14], [0, 0.18, 0.2], [-1.5, 0.12, -0.28], [1.5, 0.12, -0.28]];   // [angle from the camera axis (silhouette = +-pi/2), radius, dy]; idx 5-6 = shoulders
  const NS = 900, ST = addParticles(NS, { col: '#d8eef8', stretch: 1 }), st = Array.from({ length: NS }, () => [r(), Math.floor(r() * SRC.length), (r() - 0.5) * 0.25, 0.004 + r() * 0.005]);
  const NBB = 500, BB = addParticles(NBB, { col: '#cfe6f2', ring: true }), bbq = Array.from({ length: NBB }, () => [r(), Math.floor(r() * SRC.length), (r() - 0.5) * 0.6, 0.008 + r() * r() * 0.03, r() * 6.283]);
  camera.fov = 30; const p = new THREE.Vector3(), hp = new THREE.Vector3(), sp = new THREE.Vector3();
  return { frames: 36, update(f) {
    const t = f / FPS; G.uTime.value = 40 + t; const y = t * 46; p.set(0, y, 0); R.k.root.rotation.set(0, 0.6, 0); R.update(t, p, 46, 8);
    R.k.J.head.getWorldPosition(hp); R.k.J.shR.getWorldPosition(sp);
    // streams: along the surface for the first 20 % of their life, then peel outward and down (he moves up at 46 m/s)
    const cam = camera.position, away = Math.atan2(hp.z - cam.z, hp.x - cam.x);
    for (let i = 0; i < NS; i++) { const q = st[i], S = SRC[q[1]], a = (t * 2.6 + q[0]) % 1, src = q[1] < 5 ? hp : sp;
      const ang = away + S[0] + q[2] * 0.5, peel = Math.max(0, a - 0.2) * 1.6, rad = S[1] * (1 + peel * 1.8) + peel * peel * 0.5;
      ST.pos[i * 3] = src.x + Math.cos(ang) * rad; ST.pos[i * 3 + 1] = src.y + S[2] + 0.12 - a * 0.9; ST.pos[i * 3 + 2] = src.z + Math.sin(ang) * rad;
      ST.size[i] = q[3] * (1 + peel); ST.alpha[i] = 0.5 * Math.sin(Math.PI * a) * (S[0] === 0 ? 0 : 1); const dr = a > 0.2 ? S[1] * 2.9 + peel * 1.6 : 0; ST.vel[i * 3] = Math.cos(ang) * dr; ST.vel[i * 3 + 1] = -0.9; ST.vel[i * 3 + 2] = Math.sin(ang) * dr; }   // streak along the path, not across it
    for (let i = 0; i < NBB; i++) { const q = bbq[i], S = SRC[q[1]], a = (t * 1.8 + q[0]) % 1, src = q[1] < 5 ? hp : sp, ang = away + S[0] + q[2] * 0.5, rad = S[1] * (1.3 + a * 2.5) + 0.05 * Math.sin(q[4] + t * 9);
      BB.pos[i * 3] = src.x + Math.cos(ang) * rad; BB.pos[i * 3 + 1] = src.y + S[2] - 0.15 - a * 1.6; BB.pos[i * 3 + 2] = src.z + Math.sin(ang) * rad; BB.size[i] = q[3]; BB.alpha[i] = 0.6 * (1 - a); }
    BB.commit();
    ST.commit();
    const j = K.rnd(500 + f); camera.position.set(hp.x + 1.35 + (j() - 0.5) * 0.02, hp.y - 0.4 + (j() - 0.5) * 0.02, hp.z + 0.45); camera.lookAt(hp.x, hp.y - 0.02, hp.z); camera.updateMatrixWorld();
  } };
}
