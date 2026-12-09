// Chunk 3 platform at 3 a.m., ten years before the hook: the same Helix rig, calm black sea, no rain, half its floodlights on.
// Cold light: sodium-white lamps, moonless sky with low cloud. Used by c3_s01..s11.
import * as K from '/core/kit.js'; import { ocean } from '/scenes/lib/ocean.js'; import * as Rig from '/scenes/lib/rig.js'; const { THREE } = K;
export const DROP = [-19, 32.5, 32.8];       // the rail point where he goes over (deck y 32.5, rail z D/2 + 0.8), below the quarters' windows
export function night(E, opts = {}) {
  const { scene, SKY, G, INK, RAIN, GLOW, addHalos } = E;
  const M = Rig.mats(); M.lamp.uniforms.uEmitCol.value = K.hex('#fff1d0'); const R = Rig.rig(M, opts); if (opts.extra) opts.extra(M, R); K.flush(scene);
  const sea = ocean(scene, { lit: '#15223a', mid: '#0f192b', shadow: '#070c17', foam: '#3a4a63', glint: '#ffe2a8', glintPos: [-20, 36, 30], amp: opts.amp ?? 0.32, under: '#2c5f78', lod: true, ...(opts.sea || {}) });
  Object.assign(SKY, { top: K.hex('#05070d'), hor: K.hex('#161c2b'), cloud: K.hex('#121827'), cloudShd: K.hex('#06080e'), cover: 0.45, soft: 0.2, scale: 0.3, speed: 0.01, horSharp: 0.25,
    glowPos: new THREE.Vector3(0, 40, 0), glowCol: K.hex('#5f6f96'), glowA: 0.18, glowW: 60, under: false });
  G.uSunL.value.set(-0.3, 0.55, -0.75).normalize(); G.uSunI.value = 0.55; G.uAmb.value = 0.0;
  R.lights.forEach((p, i) => { G.uPL.value[i].set(...p); G.uPLc.value[i].set(K.hex('#fff0cc')); G.uPLr.value[i] = 55; }); G.uNPL.value = R.lights.length;
  G.uFogCol.value = K.hex('#0e1320'); G.uFogStart.value = 60; G.uFogEnd.value = 1600; G.uFogMax.value = 0.8; G.uFogH.value = 160;
  Object.assign(INK, { col: K.hex('#05070c'), far: K.hex('#1d2333'), near: 30, farD: 1500, width: 1.4 });
  RAIN.on = false; Object.assign(GLOW, { thresh: 0.5, amount: 1.0, radius: 1.2, tint: K.hex('#ffe6b8') });
  const on = R.lamps.filter((p, i) => (i * 7) % 10 < 5);                            // "half its lights on"
  const halos = addHalos(on, { size: 3.2, minPx: 6, col: '#ffe9c4', intensity: 0.75 });
  return { M, R, sea, halos, on };
}
/** a light swell, the camera rides it a little */
export const bob = t => Math.sin(t * 0.9) * 0.12 + Math.sin(t * 1.7 + 1) * 0.05;
