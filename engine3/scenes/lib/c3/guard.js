// Chunk 3 guard close-ups at the rail (s06, s08): human.js head and torso in a black shirt, at the drop point, night set behind.
// Two extra point lights: a cold key from the quarters' floodlight above and a warm rim from the deck lamps behind.
import * as K from '/core/kit.js'; import { person } from '/scenes/lib/human.js'; import { night, DROP } from '/scenes/lib/c3/night.js'; const { THREE } = K;
export function guardSet(E, opts = {}) {
  const { scene, G } = E; const W = night(E, opts);
  const g = person(scene, 'guard', { shirt: '#1d2027', shirtS: '#0b0c10', hair: '#141011', skin: '#a8765c', skinS: '#8c6450', skinM: '#9a6e54', softCheeks: true, ...(opts.guard || {}) });
  g.root.position.set(DROP[0], DROP[1] + 1.52, DROP[2] - 1.0);                 // a step back from the rail, shoulders at 1.5 m
  g.root.rotation.y = 0.0;                                                      // faces the sea (+z)
  g.arm.sh.rotation.set(0.15, 0, 0.35); g.arm.el.rotation.set(-0.3, 0, 0);       // arm down and out: the boy is under it, out of frame
  G.uPL.value[6].set(DROP[0] + 1.5, DROP[1] + 6, DROP[2] + 1.5); G.uPLc.value[6].set(K.hex('#dfe8ff')); G.uPLr.value[6] = 9;
  G.uPL.value[7].set(DROP[0] - 2.5, DROP[1] + 2.5, DROP[2] - 5); G.uPLc.value[7].set(K.hex('#ffd9a0')); G.uPLr.value[7] = 7; G.uNPL.value = 8;
  return { W, g };
}
