// c7 s06: close on Nalu over Kirito's shoulder, long lens, very slow push-in. Nalu opens his eyes and finds him.
// D1 nalu_20 at f8: "You... You're supposed to be at the bottom."
import { naluCU } from '/scenes/lib/c7/nalucu.js'; import * as K from '/core/kit.js';
export async function build(E) { const N = 90; return naluCU(E, { N, clip: 'nalu_20', at: 8, dist: 1.0, fov: 26, blink: f => 1 - K.ease(f / 8) * 0.75 }); }
