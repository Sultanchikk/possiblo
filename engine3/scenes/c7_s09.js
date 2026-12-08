// c7 s09: close on Nalu, a bit tighter. He shakes his head a little. D3 nalu_21 at f6: "Don't be sorry. You were right to come."
import { naluCU } from '/scenes/lib/c7/nalucu.js';
export async function build(E) { const N = 80; return naluCU(E, { N, clip: 'nalu_21', at: 6, dist: 0.72, fov: 24, side: 0.05, smile: () => 0.25, blink: f => (f > 60 && f < 64) ? 1 : 0.3 }); }
