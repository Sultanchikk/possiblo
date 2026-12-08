// c5 s15 (1.2 s): MS, a woman, eye level, 50 mm, static. She freezes with a fish basket; behind her, heads turn toward the pool.
import * as K from '/core/kit.js'; import * as C5 from '/scenes/lib/c5/cavekit.js'; const { THREE } = K; const FPS = 30;
export async function build(E) {
  const { scene, camera, G } = E; const C = C5.cave(E);
  const crowd = C5.people(scene);
  const W = C5.tribesman(scene, 'crowdF'); W.root.position.set(-2.6, 0, -1.6); W.root.rotation.y = 2.2;
  W.set({ shL: [-0.7, 0, 0.25], shR: [-0.7, 0, -0.25], elL: [-1.2, 0, 0], elR: [-1.2, 0, 0] }); W.ground(0);
  const bm = K.toon('#8a6a3e', '#2e2010', { mid: '#5a4326' }), basket = new THREE.Group(); scene.add(basket);
  const b = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.2, 18, 1, true), bm)); b.material.side = THREE.DoubleSide; basket.add(b);
  const fm = K.toon('#9aa7ad', '#3b4448'); for (let i = 0; i < 4; i++) { const fi = K.tagMesh(new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 0.22, 4, 8), fm)); fi.position.set(-0.1 + i * 0.065, 0.08, 0); fi.rotation.set(Math.PI / 2, 0.3 * i, 0); basket.add(fi); }
  const kaiPos = [C5.POOL[0], 0.6, C5.POOL[2] - 1.1];
  camera.fov = 27;
  return { frames: 36, update(f) {
    const t = f / FPS; G.uTime.value = t; C.update(t);
    W.root.updateMatrixWorld(true); const a = new THREE.Vector3(), c = new THREE.Vector3(); W.J.wrL.getWorldPosition(a); W.J.wrR.getWorldPosition(c); basket.position.copy(a).add(c).multiplyScalar(0.5); basket.position.y += 0.02; basket.rotation.y = W.root.rotation.y;
    const fr = K.ease(Math.min(1, t / 0.25)); C5.lookAt(W, kaiPos, 0.2 + 0.8 * fr); W.face({ open: 0.25 * fr, look: [0.6 * fr, 0] });
    crowd.forEach((P, i) => { const d = Math.min(1, Math.max(0, (t - 0.15 - i * 0.03) / 0.35)); C5.lookAt(P, kaiPos, K.ease(d)); });
    camera.position.set(-0.75, 1.42, 0.25); camera.lookAt(-2.75, 1.18, -1.9); camera.updateMatrixWorld();
  } };
}
