// c3 asset test: the tribe line-up (frame 0) and face close-ups (frames 1-4). Warm lamp key, cool fill. Not a film shot.
import * as K from '/core/kit.js'; import { person, POSES } from '/scenes/lib/tribe.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, SKY, INK, GLOW, RAIN } = E; RAIN.on = false;
  Object.assign(SKY, { top: K.hex('#1d1612'), hor: K.hex('#3a2a20'), cloud: K.hex('#1d1612'), cloudShd: K.hex('#1d1612'), cover: 0, glowA: 0, under: false });
  G.uSunL.value.set(0.5, 0.6, 0.65).normalize(); G.uSunI.value = 1.0; G.uAmb.value = 0.0; G.uFogStart.value = 50; G.uFogEnd.value = 200; G.uFogMax.value = 0.0; G.uNPL.value = 0;
  Object.assign(INK, { col: K.hex('#140c0a'), far: K.hex('#3a2a22'), near: 10, farD: 100, width: 1.4 }); GLOW.amount = 0;
  const floor = K.toon('#5b4a3c', '#2a211b'); K.box([0, -0.05, 0], [20, 0.1, 20], floor); K.flush(scene);
  const kinds = ['nalu', 'toa', 'mother', 'kai', 'pipi', 'oldwoman', 'crowdM', 'crowdF', 'crowdKid'], P = {};
  kinds.forEach((k, i) => { const p = person(scene, k); p.root.position.x = (i - 4) * 0.62; p.set(POSES.stand); p.ground(0); P[k] = p; });
  P.nalu.curl('L', 0.15); P.toa.face({ smile: 1 }); P.mother.face({ brow: 0.2 }); P.kai.face({ tense: 0.3 }); P.pipi.face({ smile: 0.6, open: 0.3 });
  const head = k => { const v = new THREE.Vector3(); P[k].head.getWorldPosition(v); return v.add(new THREE.Vector3(0, 0.06 * P[k].c.hs, 0)); };
  return { frames: 5, update(f) {
    if (f === 0) { camera.fov = 30; camera.position.set(0, 0.95, 7.2); camera.lookAt(0, 0.8, 0); }
    else { const k = ['nalu', 'toa', 'mother', 'oldwoman'][f - 1], h = head(k); camera.fov = 28; camera.position.set(h.x + 0.12, h.y - 0.04, h.z + 0.62); camera.lookAt(h.x, h.y - 0.01, h.z); }
    camera.updateMatrixWorld(); } };
}
