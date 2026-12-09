// c01_s011 (3.4 s, merged s011-s013) "He breathes in through his nose before his right hand moves. He doesn't know that. You do."
// a 0-1.2 a ring pulses on Dex's nostril, a chalk arrow runs down his arm to the glove, the pan follows the chalk;
// b 1.2-2.4 close, slightly above Dex's eye line; c 2.4-3.4 Kirito's ear from below, knee-height angle, push-in.
import { stage, ease, lerp3, cutAt, chalk, ringPulse } from '/scenes/c01/_c01.js';
export const SFX = [[0.05, "sharp_breath_in_close", -4], [0.35, "chalk_scratch", -6], [0.0, "low_room_tone", -8], [2.4, "heartbeat", -4]];
const CUTS = [0, 1.2, 2.4];
export async function build(E) {
  const S = await stage(E, {}); S.close(true); S.phase(0); S.hair = 1; S.kirC.set({}, true); S.drops.at(0);
  const P = S.pts(), el = P.dHands[-1].e, gl = P.glove;
  return { frames: 102, update(f) { const t = f / 30, c = cutAt(CUTS, t), u = c.u, lt = c.lt; S.chalk.clear(); S.nostril = 0;
    if (c.i === 0) { S.nostril = lt < 0.3 ? lt / 0.3 : 1; S.dexC.set({}, true); const n = S.headPt('dexC', 0.9, 0.12);
      const pts = [[n[0] + 0.01, n[1] - 0.02], [n[0] + 0.07, n[1] - 0.16], [el[0] + 0.12, el[1] - 0.06], [el[0], el[1] - 0.05], [gl[0] + 0.08, gl[1] - 0.05]];
      const p = Math.max(0, Math.min(1, (lt - 0.25) / 0.8)), fol = lerp3(n, [gl[0] + 0.1, gl[1] - 0.05, 0], ease(p));
      S.cam([fol[0] - 0.05, fol[1] + 0.02, 1.05], [fol[0], fol[1], 0], 28); S.focus(fol);
      S.chalk.paint((g, Pp, m) => { ringPulse(g, Pp(n), 0.06 * m, (lt % 0.45) / 0.45, 'rgba(255,255,255,1)', 0.004 * m); ringPulse(g, Pp(n), 0.06 * m, ((lt + 0.22) % 0.45) / 0.45, 'rgba(255,255,255,1)', 0.003 * m);
        const q = pts.map(Pp); chalk(g, q, p, 0.006 * m, 21);
        if (p > 0.97) { const a = q[q.length - 1], b = q[q.length - 2], ang = Math.atan2(a[1] - b[1], a[0] - b[0]); for (const s of [-1, 1]) chalk(g, [a, [a[0] - Math.cos(ang + s * 0.5) * 0.035 * m, a[1] - Math.sin(ang + s * 0.5) * 0.035 * m]], 1, 0.006 * m, 30 + s); } }); }
    else if (c.i === 1) { S.nostril = 0.4; S.dexC.set({}, true); const dh = S.headPt('dexC', 0.25, -0.05);
      S.cam([dh[0] - 0.12, dh[1] + 0.1, 0.85 - 0.04 * u], dh, 30); S.focus(dh); }
    else { S.dexC.set({}, true); const ear = S.headPt('kirC', -0.05, 0.1);
      S.cam([ear[0] + 0.05, ear[1] - 0.38, 0.62 - 0.1 * ease(u)], [ear[0], ear[1], 0], 26 - 6 * ease(u)); S.focus(ear);
      S.chalk.paint((g, Pp, m) => ringPulse(g, Pp(ear), 0.05 * m, (lt % 0.6) / 0.6, 'rgba(200,225,255,1)', 0.003 * m)); }
    S.update(t);
  } };
}
