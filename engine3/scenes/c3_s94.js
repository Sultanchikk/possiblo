// c3 s94 (1.4 s): insert, long lens, static. Nalu taps Kirito's chest twice with one finger. Sound: two soft taps.
// Nalu's arm is aimed by a small search (aim) so the fingertip lands on the chest without moving his body.
import * as K from '/core/kit.js'; import { edgeSet, aim } from '/scenes/lib/c3/nalu.js'; import { POSES, seatAt } from '/scenes/lib/c3/cavekit.js'; const { THREE } = K;
export async function build(E) {
  const S = edgeSet(E, 's94'); S.n.root.position.x -= 0.35; S.n.root.rotation.y = -0.5; E.scene.updateMatrixWorld(true);
  const chest = S.k.J.chest.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0.02, 0.04, 0.12));     // on the front of the chest
  const near = aim(S.n, 'L', chest.clone().add(new THREE.Vector3(0.06, -0.1, 0.1)), POSES.sitEdge).pose, away = aim(S.n, 'L', chest.clone().add(new THREE.Vector3(0.1, -0.1, 0.2)), POSES.sitEdge).pose;
  const mix = (a, b, u) => { const o = {}; for (const k in a) o[k] = Array.isArray(a[k]) ? a[k].map((v, i) => v + ((b[k] || a[k])[i] - v) * u) : a[k]; return o; };
  return { frames: 42, update(f) { const t = f / 30;
    const tap = Math.max(0, Math.sin(Math.min(1, Math.max(0, (t - 0.15) / 1.0)) * Math.PI * 4));                // two taps
    S.n.set(mix(away, near, tap)); seatAt(S.n, 0.0); S.n.curl('L', 0.45); S.update(f, { k: { open: 0.5, sad: 0.6, lookY: -0.4 } });
    S.cam([chest.x + 0.55, chest.y + 0.05, chest.z + 0.65], [chest.x + 0.07, chest.y - 0.08, chest.z + 0.06], 24, [chest.x, 0, chest.z]);
  } };
}
