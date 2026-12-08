// c3 asset test: ASSETS.md signatures side by side: tribesman('nalu'), tribesman('toa'), kiritoKid stub, ceo stub. Not a film shot.
import * as K from '/core/kit.js'; import { tribesman, POSES } from '/scenes/lib/tribe.js'; import { POSES as KP } from '/scenes/lib/kirito.js';
import { kiritoKid } from '/scenes/lib/stubs/kirito_kid.js';   // PLACEHOLDER: switch to /scenes/lib/kirito_kid.js
import { ceo } from '/scenes/lib/stubs/ceo.js';                 // PLACEHOLDER: switch to /scenes/lib/ceo.js
const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, SKY, INK, GLOW, RAIN } = E; RAIN.on = false;
  Object.assign(SKY, { top: K.hex('#1d1612'), hor: K.hex('#3a2a20'), cloud: K.hex('#1d1612'), cloudShd: K.hex('#1d1612'), cover: 0, glowA: 0, under: false });
  G.uSunL.value.set(0.5, 0.6, 0.65).normalize(); G.uSunI.value = 1.0; G.uAmb.value = 0.0; G.uFogMax.value = 0.0; G.uNPL.value = 0;
  Object.assign(INK, { col: K.hex('#140c0a'), far: K.hex('#3a2a22'), near: 10, farD: 100, width: 1.4 }); GLOW.amount = 0;
  K.box([0, -0.05, 0], [20, 0.1, 20], K.toon('#5b4a3c', '#2a211b')); K.flush(scene);
  const n = tribesman(scene, 'nalu'); n.root.position.x = -1.2; n.set(POSES.stand); n.ground(0);
  const t = tribesman(scene, 'toa'); t.root.position.x = -0.4; t.set(POSES.stand); t.ground(0);
  const k = kiritoKid(scene); k.root.position.x = 0.4; k.set(KP.stand); k.ground(0);
  const c = ceo(scene); c.root.position.set(1.3, 1.47, 0);
  return { frames: 1, update() { camera.fov = 30; camera.position.set(0, 0.9, 6.5); camera.lookAt(0, 0.8, 0); camera.updateMatrixWorld(); } };
}
