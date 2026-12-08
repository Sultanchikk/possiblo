// c7 s10: extreme close on Nalu's face. His eyes stay on Kirito. D4 nalu_22 at f6: "There's nothing left I can teach you."
import { naluCU } from '/scenes/lib/c7/nalucu.js';
export async function build(E) { const N = 70; return naluCU(E, { N, clip: 'nalu_22', at: 6, dist: 0.5, fov: 22, side: 0.02, push: 0, smile: () => 0.35, sad: 0.1, blink: f => (f > 64) ? 1 : 0.35 }); }
