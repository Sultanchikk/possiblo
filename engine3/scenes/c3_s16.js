// c3 s16 (2.6 s): the s15 framing at 60 m, darker. Counter 60 m (post). N5 "Sixty meters. It turns black."
import { sinkWide } from '/scenes/c3_s15.js';
export async function build(E) { return sinkWide(E, 60, 78); }
