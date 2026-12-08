// Breakfast setup (c2 s02-s04): the day kitchen, Kirito at the end of the table with cereal and a spoon, the parents leaning in over the laptop.
import * as K from '/core/kit.js'; import { kitchen, drawFeed } from '/scenes/lib/c2/sets.js'; import { KID_POSES } from '/scenes/lib/kirito_kid.js'; const { THREE } = K;
export function breakfast(E, opts = {}) {
  const S = kitchen(E, { night: false, screenDraw: opts.screenDraw || ((g, w, h, t) => drawFeed(g, w, h, t)) }); const { tx, ty, tz } = S;
  const kid = S.kid; kid.set(KID_POSES.eat); kid.root.position.set(tx - 1.0, 0, tz); kid.root.rotation.y = Math.PI / 2; kid.root.updateMatrixWorld(true);
  { const v = new THREE.Vector3(); kid.J.hips.getWorldPosition(v); kid.root.position.y += 0.6 - v.y; }
  const bowl = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.05, 0.06, 24), K.toon('#e9e4f0', '#9a90a8'))); bowl.position.set(tx - 0.72, ty + 0.03, tz + 0.02); E.scene.add(bowl);
  const milk = K.tagMesh(new THREE.Mesh(new THREE.CircleGeometry(0.072, 24), K.toon('#fbf6ea', '#c9c0b0'))); milk.rotation.x = -Math.PI / 2; milk.position.set(tx - 0.72, ty + 0.05, tz + 0.02); E.scene.add(milk);
  const flakes = []; const fm = K.toon('#e8b04a', '#9a6420'); const R = K.rnd(4); for (let i = 0; i < 26; i++) { const a = R() * 6.28, r = R() * 0.06;
    const fl = K.tagMesh(new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.003, 7), fm)); fl.position.set(tx - 0.72 + Math.cos(a) * r, ty + 0.052, tz + 0.02 + Math.sin(a) * r); fl.rotation.set(R() * 0.5, R() * 3, R() * 0.5); E.scene.add(fl); flakes.push(fl); }
  kid.setHand('R', { curl: [1.25, 1.3, 1.35, 1.35], thumb: 0.9 }); const spoon = new THREE.Group(); kid.handR.children[0].add(spoon); spoon.position.set(0.0, -0.07, 0.035); spoon.rotation.set(1.2, 0, 0);
  const sm = K.toon('#e3e7ee', '#7a808c', { mid: '#b0b6c0' }); { const h = K.tagMesh(new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.13, 0.004), sm)); h.position.y = -0.03; spoon.add(h);
    const b = K.tagMesh(new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 8), sm)); b.scale.set(1, 1.4, 0.4); b.position.y = -0.1; spoon.add(b); }
  S.dad.set({ spine: [0.25, -0.15, 0], neck: [0.15, -0.2, 0] }); S.mom.set({ spine: [0.25, 0.2, 0.05], neck: [0.1, 0.25, 0], shL: [-0.5, 0, -0.05], shR: [-0.5, 0, 0.05], elL: [-1.2, 0, 0], elR: [-1.2, 0, 0] });
  return Object.assign(S, { bowl, milk, spoon, flakes });
}
