// Hook shot 7 (0:13-0:15): wide, long lens, between the trench walls. A research sub glides over the seabed, lamps on, tiny against the rock.
import * as K from '/core/kit.js'; import { FPS } from '/scenes/lib/hookworld.js'; import * as Deep from '/scenes/lib/deep.js'; const { THREE } = K;
export async function build(E) {
  const { scene, camera, G, SKY, INK, GLOW, addHalos, addBeams, addParticles } = E; const r = K.rnd(70);
  const M = Deep.mats(); Deep.trench(M, { width: 70 }); const YAW = -0.35; const S = Deep.sub(M, { pos: [0, 0, 0], yaw: YAW }); K.flush(scene);
  Object.assign(SKY, { under: true, top: K.hex('#04121d'), deep: K.hex('#010409'), hor: K.hex('#061826'), glowA: 0, cover: 0 });
  G.uSunL.value.set(0.3, 0.9, 0.2).normalize(); G.uSunI.value = 0.38; G.uAmb.value = 0.0;
  G.uFogCol.value = K.hex('#03101a'); G.uFogStart.value = 10; G.uFogEnd.value = 330; G.uFogMax.value = 0.94; G.uFogH.value = 1e9;
  // the sub's lamps light the floor and wall in front of it
  const HD = new THREE.Vector3(Math.sin(YAW), 0, Math.cos(YAW)); const pools = [[0, -8, 16, 26], [-6, -6, 30, 30], [0, 1, 0, 12]];   // offsets in sub space (x side, y, z ahead, radius)
  pools.forEach((p, i) => { G.uPLc.value[i].set(K.hex('#ffe9c2')); G.uPLr.value[i] = p[3]; }); G.uNPL.value = pools.length;
  Object.assign(INK, { col: K.hex('#020407'), far: K.hex('#0c1a24'), near: 30, farD: 500, width: 1.3 });
  GLOW.amount = 1.0; GLOW.thresh = 0.6; GLOW.tint = K.hex('#ffe2b0');
  const halos = addHalos(S.lamps, { size: 1.4, minPx: 5, col: '#fff0cc', intensity: 1.0 });
  const beams = addBeams(S.lamps.map(p => ({ from: p, to: [p[0] + p[0] * 2 + Math.sin(YAW) * 30, p[1] - 8, p[2] + Math.cos(YAW) * 30], r0: 0.2, r1: 7 })), { col: '#ffe8c0', intensity: 0.32 });
  const NS = 1500, P = addParticles(NS, { col: '#8aa8b8', soft: 0.6 }), sp = []; for (let i = 0; i < NS; i++) sp.push([(r() - 0.5) * 80, r() * 60, (r() - 0.5) * 300, 0.04 + r() * 0.1, r() * 6]);
  camera.fov = 18;                                                     // long lens: walls compress, sub tiny
  const subMeshes = scene.children.filter(o => o.isMesh && [M.hullW, M.hullO, M.glass, M.metal, M.dark, M.lampOn].includes(o.material));
  return { frames: 60, update(f) {
    const t = f / FPS; G.uTime.value = t; const SP = HD.clone().multiplyScalar(-8 + t * 4.0).add(new THREE.Vector3(6, 9, 0));   // glides ~2 m/s, 9 m above the silt
    for (const o of [...subMeshes, halos, beams.grp]) o.position.copy(SP);
    pools.forEach((p, i) => G.uPL.value[i].set(SP.x + Math.cos(YAW) * p[0] + HD.x * p[2], SP.y + p[1], SP.z - Math.sin(YAW) * p[0] + HD.z * p[2]));
    camera.position.set(-14, 16 - t * 0.3, 150 - t * 2.0); camera.lookAt(SP.x * 0.5, 10, SP.z);   // in front of the sub, long lens, slow push
    for (let i = 0; i < NS; i++) { const q = sp[i]; P.pos[i * 3] = q[0] + Math.sin(t * 0.4 + q[4]) * 0.4; P.pos[i * 3 + 1] = q[1] + t * 0.1; P.pos[i * 3 + 2] = q[2]; P.size[i] = q[3]; P.alpha[i] = 0.55; }
    P.commit();
  } };
}
