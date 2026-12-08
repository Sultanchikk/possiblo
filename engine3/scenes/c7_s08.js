// c7 s08: close on Nalu, Kirito's voice continues off screen (D2 second half). Nalu listens; the corner of his mouth lifts. Very slow push-in.
import { naluCU } from '/scenes/lib/c7/nalucu.js'; import * as K from '/core/kit.js';
export async function build(E) { const N = 105; return naluCU(E, { N, dist: 0.85, fov: 24, side: -0.12, smile: f => 0.45 * K.ease((f - 50) / 30), blink: f => (f > 70 && f < 74) ? 1 : 0.3 }); }
