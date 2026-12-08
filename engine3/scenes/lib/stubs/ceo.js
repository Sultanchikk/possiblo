// PLACEHOLDER until lib/ceo.js lands (owner c2). Same signature as docs/ASSETS.md: ceo(scene) -> {root, head, torso, arm, face(E)} like person().
// Rough stand-in: human.js person() recoloured (silver suit, white hair, age 74) + rough capsule legs, a hanging left arm, tie and lapels.
// Root = base of the neck; the feet end about 1.47 m below it.
import * as K from '/core/kit.js'; import { person } from '/scenes/lib/human.js'; const { THREE } = K;
export function ceo(scene, opts = {}) {
  const p = person(scene, 'commander', Object.assign({ skin: '#d3a48a', skinS: '#a07466', skinM: '#b78878', hair: '#d9d6d2', hairS: '#8d8a90', shirt: '#b9bcc2', shirtS: '#5f636e',
    iris: '#5d6a74', hairStyle: 'crop', beard: 0, age: 1, boards: false, headset: false }, opts));
  const suit = K.toon('#b9bcc2', '#5f636e', { mid: '#8d9099' }), shoe = K.toon('#1c1a1c', '#0a090a'), tie = K.toon('#5a1e30', '#2a0c16'), shirtW = K.toon('#f1efe9', '#a3a3a8');
  const m = (geo, mat, pos, rot, par) => { const o = K.tagMesh(new THREE.Mesh(geo, mat)); o.position.set(...pos); if (rot) o.rotation.set(...rot); par.add(o); return o; };
  m(new THREE.BoxGeometry(0.07, 0.17, 0.01), shirtW, [0, -0.11, 0.115], [0.12, 0, 0], p.torso); m(new THREE.BoxGeometry(0.03, 0.2, 0.012), tie, [0, -0.14, 0.123], [0.1, 0, 0], p.torso);
  for (const s of [-1, 1]) m(new THREE.BoxGeometry(0.05, 0.26, 0.012), suit, [s * 0.05, -0.15, 0.125], [0.1, 0, s * 0.28], p.torso);
  m(new THREE.CapsuleGeometry(0.15, 0.22, 6, 16), suit, [0, -0.5, 0], null, p.torso);                                         // waist / hips
  for (const s of [-1, 1]) { m(new THREE.CapsuleGeometry(0.075, 0.72, 6, 12), suit, [s * 0.1, -1.03, 0], null, p.root); m(new THREE.BoxGeometry(0.1, 0.07, 0.26), shoe, [s * 0.1, -1.44, 0.04], null, p.root); }
  const shL = new THREE.Group(); shL.position.set(-0.2, -0.19, 0); p.torso.add(shL); m(new THREE.CapsuleGeometry(0.05, 0.48, 6, 12), suit, [0, -0.27, 0], null, shL);
  m(new THREE.SphereGeometry(0.04, 12, 10), K.toon('#d3a48a', '#a07466'), [0, -0.56, 0.01], null, shL);
  return p;
}
