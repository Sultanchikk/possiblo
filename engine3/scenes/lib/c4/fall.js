// Chunk 4 vertical fall (s04, s30, s52, s78, s119): the hero sinks feet-first, the camera falls with him slightly below.
// Light dies on the way down: key and sky fade from the level above to the level below. Marine snow streaks upward.
import * as K from '/core/kit.js'; import * as D4 from '/scenes/lib/c4/deep4.js'; import { kidKirito, UP, blendPose } from '/scenes/lib/c4/hero4.js'; const { THREE } = K;
const mix = (a, b, u) => K.hex(a).lerp(K.hex(b), u);
/** opts: from/to level indices, frames, hero, stone (rope stone at the waist), depthDrop metres travelled, extra(E, f, y) */
export function fall(E, { from = -1, to = 0, frames = 60, hero, stone = false, drop = 14 } = {}) {
  const { scene, camera, G, SKY, addParticles, addHalos } = E; const A = from < 0 ? { fog: '#2a6f86', top: '#7fc3d6', deep: '#1d5a6c', sunI: 1.1, glow: '#7fe0d0' } : D4.LOOK[from], B = D4.LOOK[to];
  D4.look(E, to); G.uFogStart.value = 0.5; G.uFogEnd.value = 30;
  const k = (hero || kidKirito)(scene); const pose = blendPose(UP.stand, { shL: [-0.3, 0, -0.5], shR: [-0.3, 0, 0.5], elL: [-0.4, 0, 0], elR: [-0.4, 0, 0], hipL: [-0.1, 0, -0.05], hipR: [0.05, 0, 0.05], knL: [0.3, 0, 0], knR: [0.15, 0, 0], anL: [0.4, 0, 0], anR: [0.4, 0, 0] }, 1);
  k.set(Object.assign({}, UP.stand, pose)); k.curl('L', 0.5); k.curl('R', 0.5); k.face({ open: 0.8 });
  let st = null; if (stone) { const rm = K.toon('#5d6a70', '#1d2629', { mid: '#3a464c' }), rope = K.toon('#b49a6a', '#6d5a3a');
    st = new THREE.Group(); scene.add(st); const rk = K.tagMesh(new THREE.Mesh(new THREE.IcosahedronGeometry(0.085, 1), rm)); rk.scale.set(1, 0.8, 0.9); rk.position.y = -0.42; st.add(rk);
    const rp = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.36, 5), rope)); rp.position.y = -0.2; st.add(rp); }
  // world-fixed snow column so it streaks past (parallax)
  const N = 900, P = addParticles(N, { col: B.snow, soft: 0.6, stretch: 0.25 }), r = K.rnd(31), q = [];
  for (let i = 0; i < N; i++) { const a = r() * 6.283, rr = 0.4 + Math.pow(r(), 0.7) * 5; q.push([Math.cos(a) * rr, 2 - r() * (drop + 6), Math.sin(a) * rr, 0.004 + r() * r() * 0.012]); }
  const yOf = f => -drop * Math.pow(f / (frames - 1), 1.15);
  const v = new THREE.Vector3();
  return { k, frames, yOf, update(f) {
    const t = f / 30, u = f / (frames - 1); G.uTime.value = t; const y = yOf(f), vy = (yOf(f + 1) - y);
    k.root.position.set(0, y, 0); k.root.rotation.set(0.05 * Math.sin(t * 2), 0.3 * Math.sin(t * 0.7), 0.04 * Math.sin(t * 1.7));
    if (st) { k.root.updateMatrix(); v.copy(k.J.hips.position).applyMatrix4(k.root.matrix); st.position.copy(v); st.position.y -= 0.02; st.rotation.z = 0.05 * Math.sin(t * 3); }
    // light dies
    G.uFogCol.value.copy(mix(A.fog, B.fog, u)); SKY.top = mix(A.top, B.top, u); SKY.deep = mix(A.deep, B.deep, u); SKY.hor = G.uFogCol.value.clone(); G.uSunI.value = K.lerp(A.sunI, B.sunI, u);
    for (let i = 0; i < N; i++) { const a = q[i]; P.pos[i * 3] = a[0]; P.pos[i * 3 + 1] = a[1]; P.pos[i * 3 + 2] = a[2]; P.vel[i * 3 + 1] = -vy; P.size[i] = a[3]; P.alpha[i] = 0.45; }
    P.commit();
    camera.fov = 52; camera.position.set(0.9 + 0.1 * Math.sin(t), y - 0.55, 1.6); camera.lookAt(0, y + 0.45, 0); camera.updateMatrixWorld();
  } };
}
