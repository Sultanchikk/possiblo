// c7 s52: close on the throttle, the captain beside it. His right hand comes up in one arc to the lever knob, grips it and slams it all
// the way forward. Static, shake on the slam. N12b at f2, engine roar.
// The c2 adult's own right arm is collapsed (its skinning tears when raised this high); a sleeve + hand rig built here does the move, with 2-bone IK.
import * as K from '/core/kit.js'; import { sea, FPS } from '/scenes/lib/c7/sea.js'; import { bridgeSet, WIN } from '/scenes/lib/c7/shipF.js'; import { adult, ADULT_POSES } from '/scenes/lib/c2/people.js';
const { THREE } = K;
export const SLAM = 14;
export async function build(E) {
  const { camera, scene } = E, N = 36; const S = sea(E, { amp: 0.8 }); S.ship.bridge.visible = false; const B = bridgeSet(E); E.RAIN.on = false; B.root.traverse(o => { if (o.isMesh && Math.abs(o.position.x + 1.1) < 0.01 && o.position.z > 1) o.visible = false; });
  const cap = adult(scene, 'man1'); cap.root.position.copy(B.captainSpot).add(new THREE.Vector3(0.36, 0, 0.12)); cap.root.rotation.y = Math.PI / 2; cap.ground(B.captainSpot.y); cap.J.shR.scale.setScalar(0.001);
  cap.face && cap.face({ brow: 0.6, open: 0.15, look: [0.2, -0.3] });
  // arm rig: upper sleeve, forearm sleeve, white cuff, hand (palm + 4 fingers + thumb)
  const sl = K.toon('#2b3038', '#0b0d10', { mid: '#1b1f25' }), skin = K.toon('#c08a6c', '#7a5452', { mid: '#9c6c58' }), cuffM = K.toon('#d9d6cf', '#6f6c66');
  const cap2 = (r, L, m) => { const g = new THREE.CapsuleGeometry(r, L, 4, 12); g.translate(0, -L / 2, 0); return K.tagMesh(new THREE.Mesh(g, m)); };
  const LU = 0.32, LF = 0.3; const up = new THREE.Group(), fo = new THREE.Group(), hand = new THREE.Group(); scene.add(up); up.add(cap2(0.058, LU, sl)); fo.position.y = -LU; up.add(fo); fo.add(cap2(0.05, LF, sl));
  const cuff = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.047, 0.047, 0.035, 14), cuffM)); cuff.position.y = -LF + 0.01; fo.add(cuff); hand.position.y = -LF - 0.03; fo.add(hand);
  const palm = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.09, 0.035), skin)); palm.position.y = -0.045; hand.add(palm);
  const fingers = []; for (let i = 0; i < 4; i++) { const f1 = new THREE.Group(); f1.position.set(-0.03 + i * 0.02, -0.09, 0); hand.add(f1); f1.add(cap2(0.0095, 0.035, skin)); const f2 = new THREE.Group(); f2.position.y = -0.045; f1.add(f2); f2.add(cap2(0.0085, 0.025, skin)); fingers.push([f1, f2]); }
  const th = new THREE.Group(); th.position.set(0.045, -0.03, 0.01); th.rotation.z = 0.6; hand.add(th); th.add(cap2(0.011, 0.04, skin));
  const knob = new THREE.Vector3(), sh = new THREE.Vector3(), A = new THREE.Vector3(), Bv = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
  const aim = (g, from, to) => { g.position.copy(from); const d = to.clone().sub(from).normalize(); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), d); g.updateMatrixWorld(true); };
  return { frames: N, update(f) {
    const t = f / FPS; S.update(t, camera); const sw = K.ease((f - SLAM) / 3); B.throttle.rotation.z = K.lerp(0.7, -0.25, sw); B.root.updateMatrixWorld(true);
    cap.set(Object.assign({}, ADULT_POSES.stand, { shL: [-0.25, 0, -0.1], elL: [-0.5, 0, 0], spine: [0.12 + 0.3 * sw, 0, 0], chest: [0.1 * sw, 0, 0], head: [0.15, -0.25, 0] })); cap.root.updateMatrixWorld(true);
    cap.J.shR.getWorldPosition(sh); B.throttle.children[1].getWorldPosition(knob);
    // hand path: from beside the hip, one arc up and over onto the knob (f2-f11), then it rides the knob forward
    const fwd = new THREE.Vector3(1, 0, 0), side = new THREE.Vector3(0, 0, 1), rest = sh.clone().add(new THREE.Vector3(0.05, -0.52, 0.12)), grip0 = knob.clone().add(new THREE.Vector3(-0.02, -0.04, 0)), grip = grip0.clone().addScaledVector(grip0.clone().sub(sh).normalize(), -0.11);
    const u = K.ease((f - 2) / 9), ctrl = rest.clone().lerp(grip, 0.5).add(new THREE.Vector3(-0.05, 0.1, 0.18));
    const tgt = f >= 11 ? grip : rest.clone().multiplyScalar((1 - u) * (1 - u)).addScaledVector(ctrl, 2 * u * (1 - u)).addScaledVector(grip, u * u);
    // 2-bone IK: wrist at tgt, elbow bends down and out (pole)
    const d = Math.min(tgt.distanceTo(sh), LU + LF - 0.005), dir = tgt.clone().sub(sh).normalize(), a = (LU * LU + d * d - LF * LF) / (2 * d), hgt = Math.sqrt(Math.max(0, LU * LU - a * a));
    const pole = new THREE.Vector3(-0.2, -1, 0.6).normalize(), pn = pole.clone().addScaledVector(dir, -pole.dot(dir)).normalize();
    const elbow = sh.clone().addScaledVector(dir, a).addScaledVector(pn, hgt), wrist = sh.clone().addScaledVector(dir, d);
    aim(up, sh, elbow); fo.position.set(0, -LU, 0); fo.quaternion.copy(up.quaternion.clone().invert().multiply(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), wrist.clone().sub(elbow).normalize())));
    const curl = f >= 10 ? 1 : 0.15 + 0.2 * u; fingers.forEach(([f1, f2]) => { f1.rotation.x = 1.1 * curl; f2.rotation.x = 1.3 * curl; }); th.rotation.x = 0.8 * curl; hand.rotation.x = 0.7 * curl;
    const shk = f >= SLAM + 2 && f < SLAM + 16 ? (K.rnd(f)() - 0.5) * 0.02 * (1 - (f - SLAM - 2) / 14) : 0; const base = B.throttle.getWorldPosition(new THREE.Vector3());
    camera.fov = 40; camera.position.set(base.x + 0.55 + shk, base.y + 0.45 + shk, base.z + 1.35); camera.lookAt(base.x - 0.55, base.y + 0.35, base.z - 0.05); camera.updateProjectionMatrix();
    camera.updateMatrixWorld(); S.W.sea.follow(camera);
  } };
}
