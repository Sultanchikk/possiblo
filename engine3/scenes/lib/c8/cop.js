// c8 prop people: marine police officer = human.js person() in navy with a cap + rough legs (lib/c8/anim.js legs()).
import * as K from '/core/kit.js'; import { person } from '/scenes/lib/human.js'; import { legs } from '/scenes/lib/c8/anim.js'; const { THREE } = K;
export function cop(scene, opts = {}) {
  const p = person(scene, 'guard', Object.assign({ shirt: '#26355a', shirtS: '#111a30', hairStyle: 'crop' }, opts)); const lg = legs(p, ['#1d2640', '#0c1124'], ['#111', '#050505']);
  const cap = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.105, 0.07, 20), K.toon('#1d2640', '#0c1124'))); cap.position.set(0, 0.165, -0.005); p.head.add(cap);
  const visor = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.012, 0.07), K.toon('#111', '#050505'))); visor.position.set(0, 0.135, 0.09); visor.rotation.x = 0.25; p.head.add(visor);
  const badge = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.04, 0.01), K.toon('#e0c060', '#7a6020'))); badge.position.set(0.07, -0.12, 0.12); p.torso.add(badge);
  return Object.assign(p, { lg, walk(ph, amp = 1) { lg.L[0].rotation.x = 0.45 * Math.sin(ph) * amp; lg.L[1].rotation.x = -0.45 * Math.sin(ph) * amp; } });
}
/** a handcuff ring (open 0..1) */
export function cuff(parent) {
  const g = new THREE.Group(); parent.add(g); const steel = K.toon('#d8dce6', '#5a6070', { mid: '#a0a6b4', edge: 0.6 });
  const fixed = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.007, 8, 24, Math.PI), steel)); g.add(fixed);
  const swing = new THREE.Group(); g.add(swing); const arc = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.006, 8, 24, Math.PI), steel)); arc.rotation.z = Math.PI; swing.add(arc); swing.position.x = 0.045;
  arc.position.x = -0.045; const chain = K.tagMesh(new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.003, 6, 12), steel)); chain.position.set(-0.06, 0, 0); g.add(chain);
  return { g, set(o) { swing.rotation.z = o * 2.2; } };
}
