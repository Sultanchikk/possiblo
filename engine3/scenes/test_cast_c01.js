// CAST TEST (bx-cast): the chunk-1 cast together in the real arena set (lib/set_arena.js, bx-sets) under its light. Not a film shot:
// a lineup to judge readability, scale, accents and how the cast sits in the set. Kirito (eyes shut), the referee, Dex (fight, bouncing),
// Nana ringside at Kirito's corner behind the ropes. Canvas-level sideways track (no orbit, docs/STYLE.md).
// node run.mjs test_cast_c01 out/test_c01 --frames 0:149
import * as K from '/core/kit.js'; import { arenaRing, RING } from '/scenes/lib/set_arena.js'; import { focusOn } from '/scenes/lib/set_kit.js';
import { castCard } from '/scenes/lib/cast_card.js'; import { blinkAt } from '/scenes/lib/anim2d.js';
export async function build(E) {
  const { camera } = E, A = arenaRing(E, { flashRate: 4 }); E.LOOK.dofRange = 1.1; E.LOOK.dofAmt = 4;   // keep the whole lineup sharp, the stands soft
  const at = (x, z) => A.lightAt(x, z);
  const mk = (opts, x, z, y = 0) => { const L = at(x, z), P = castCard(E, opts, { pos: [x, z], rim: L.rim, mul: L.tint[0] }); if (y) { P.card.position.y += y; P.shadow.position.y += y; } return P; };
  const kir = mk({ who: 'kirito', age: 18, pose: 'relaxed', turn: 0.55, face: 'closed, level, grim' }, -0.75, 0.2);
  const ref = mk({ who: 'referee', pose: 'talk2', turn: 0.15, gest: 0.5, face: 'normal, level, grim' }, 0.0, -0.75);
  const dex = mk({ who: 'dex', outfit: 'fight', age: 18, pose: 'fist', turn: -0.55, face: 'normal, level, smirk' }, 0.8, 0.0);
  const nana = mk({ who: 'nana', pose: 'relaxed', turn: 0.6, face: 'normal, level, dash', hearingAids: true }, -RING.AH - 0.45, -1.2, RING.FY);
  const all = [kir, ref, dex, nana];
  return { frames: 150, update(f) {
    const t = f / 30, u = f / 149, e = K.ease(u);
    camera.fov = 44; camera.position.set(K.lerp(-1.4, 0.6, e), 0.8, 2.7); camera.lookAt(K.lerp(-1.4, 0.2, e), 1.05, -0.6); camera.up.set(0, 1, 0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    kir.set({ dy: 0.03 * Math.sin(t * 2.2) });
    dex.set({ turn: -0.55 + 0.05 * Math.sin(t * 2.1), face: t > 3 ? 'rage, frown, teeth' : 'normal, level, smirk' });
    ref.set({ gest: 0.5 + 0.5 * Math.sin(t * 2.5), face: blinkAt(t, 3) ? 'blink, level, grim' : 'normal, level, grim' });
    nana.set({ face: blinkAt(t, 7) ? 'blink, level, dash' : 'normal, level, dash', tilt: 0.04 * Math.sin(t * 0.9) });
    for (const P of all) P.card.rotation.y = Math.atan2(camera.position.x - P.card.position.x, camera.position.z - P.card.position.z);   // cards face the lens (never edge-on)
    A.update(t); focusOn(E, 0.0, 1.1, -0.2);
  } };
}
