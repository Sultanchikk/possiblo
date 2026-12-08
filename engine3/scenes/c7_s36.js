// c7 s36: medium, high angle. From a speedboat a guard hooks a wounded warrior's arm with a pole and drags him to the tube. Shouting, engine idle.
import * as K from '/core/kit.js'; import { sea, FPS, POOL } from '/scenes/lib/c7/sea.js'; import { riflemen, hold } from '/scenes/lib/c7/riflemen.js'; const { THREE } = K;
export async function build(E) {
  const { camera, scene } = E, N = 45; const BX = POOL[0] + 1, BZ = POOL[1] + 4;
  const S = sea(E, { men: 0, boats: [[BX, BZ, Math.PI / 2]], amp: 0.6 }), b = S.boats[0];
  const R = riflemen(E, [[0.9, 0.6, Math.PI / 2], [-0.6, -1.8, Math.PI / 2]], 0); R.men.forEach(m => { b.root.add(m.w.root); m.w.root.position.y = 0.35; m.rifle.visible = false; });
  const g = R.men[0].w; g.root.rotation.y = 0; g.root.position.set(1.2, 0.35, 0.3);       // he faces the boat's +x side, toward the man in the water
  const pole = new THREE.Group(); const pm = K.toon('#c9c3b5', '#55514a'); const sh = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 3.6, 6), pm)); sh.position.y = 1.8; pole.add(sh);
  const hk = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.022, 6, 14, Math.PI * 1.3), pm)); hk.position.y = 3.6; hk.rotation.y = Math.PI / 2; pole.add(hk); scene.add(pole);
  const man = (await import('/scenes/lib/tribe.js')).tribesman(scene, 'crowdM'); const mz = 0;
  return { frames: N, update(f) {
    const t = f / FPS; S.update(t, camera);
    b.updateMatrixWorld && b.updateMatrixWorld(); b.root.updateMatrixWorld(true);
    const side = new THREE.Vector3(1, 0, 0).applyQuaternion(b.root.quaternion), pull = K.ease((f - 14) / 22);
    const W = b.root.position.clone().addScaledVector(side, 3.3 - 0.9 * pull); W.y = -0.95 + 0.2 * pull;
    man.root.position.copy(W); man.root.rotation.y = b.root.rotation.y + Math.PI / 2 + Math.PI; man.set({ shR: [-2.6 + 0.2 * pull, 0, -0.3], elR: [-0.2, 0, 0], shL: [-0.9, 0, 0.5], elL: [-0.8, 0, 0], head: [-0.3, 0, 0] });
    man.face && man.face({ open: 0.5, brow: 0.6, sad: 0.6 }); man.root.updateMatrixWorld(true);
    const hand = new THREE.Vector3(); (man.J.wrR || man.J.handR || man.J.elR).getWorldPosition(hand);
    const gp = new THREE.Vector3(); g.root.getWorldPosition(gp); gp.y += 1.25; const lean = 0.35 + 0.15 * Math.sin(f * 0.4) * (1 - pull);
    g.set({ armL: -1.2, armR: -1.0, elbL: -0.4, elbR: -0.4, lean: lean - 0.25 * pull, headX: 0.3 });
    const hookAt = f < 12 ? hand.clone().add(new THREE.Vector3(0.6 - f * 0.05, 0.4 - f * 0.03, 0)) : hand.clone().add(new THREE.Vector3(0, 0.12, 0));
    pole.position.copy(gp); pole.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), hookAt.clone().sub(gp).normalize()); sh.scale.y = Math.min(1.2, gp.distanceTo(hookAt) / 3.6); sh.position.y = 1.8 * sh.scale.y; hk.position.y = 3.6 * sh.scale.y;
    const c = b.root.position, u = K.ease(f / (N - 1)); camera.fov = 40; camera.position.set(c.x - 3.5, c.y * 0.6 + 7.5 - 0.3 * u, c.z - 6.5); camera.lookAt(c.x + 2.0, c.y * 0.6 + 0.2, c.z + 0.2);
    camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
