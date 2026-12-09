// c01_s002 (7.12 s, merged s002-s006) "One inch. That is how far Dex's glove is from your nose. Dex. Twenty-one fights. Nobody has ever seen his right hand coming."
// a 0-1.0 profile insert of the gap, chalk ruler ticks + "1 INCH"; b 1.0-2.15 pull-out at canvas height to the frozen two-shot;
// c 2.15-2.95 snap zoom, level on Dex; d 2.95-4.4 insert: 21 tally marks on his wrist tape; e 4.4-7.12 track along his frozen arm, phones in the dark.
import { stage, ease, lerp3, cutAt, chalk, popText, drawRedGlove, screenText, K } from '/scenes/c01/_c01.js';
import { rgrad } from '/scenes/lib/flat2d.js';
export const SFX = [[0.0, "heartbeat", -4], [0.0, "low_room_tone", -8], [0.35, "tick", -6], [0.55, "tick", -6], [0.75, "tick", -6], [1.0, "whoosh_short", -6], [2.15, "whoosh_short", -4], [2.3, "heartbeat", -4], [3.2, "tick", -8], [4.4, "whoosh_short", -8], [5.6, "heartbeat", -6]];
const CUTS = [0, 1.0, 2.15, 2.95, 4.4];
export async function build(E) {
  const S = await stage(E, {}); S.phase(0); S.hair = 1; S.kir.set({}, true); S.kirC.set({}, true);
  const P = S.pts(), gap = [(P.kNose[0] + P.glove[0]) / 2, P.kNose[1], 0], gl = P.glove, sh = P.dHands[-1] ? P.dHands[-1].e : [DXs(), 1.2, 0];
  function DXs() { return 0.6; }
  const TX = screenText(E); S.drops.at(0);
  return { frames: 214, update(f) { const t = f / 30, c = cutAt(CUTS, t), u = c.u, lt = c.lt; let txt = null;
    S.chalk.clear(); S.insert.show(false); TX.paint(() => {});
    if (c.i === 0) { S.close(true); S.cam([gap[0], gap[1] - 0.01, 0.78 - 0.06 * ease(u)], gap, 20); S.focus(gap);
      const nz = S.headPt('kirC', 1.0, 0.05), y = nz[1] - 0.01;
      const xL = nz[0] + 0.002, xR = Math.max(xL + 0.015, gl[0] - 0.062);
      S.chalk.paint((g, Pp, m) => { const a = Pp([xL, y]), b = Pp([xR, y]), p = Math.min(1, lt / 0.5);
        chalk(g, [a, b], p, 0.004 * m, 3); for (let k = 0; k <= 4; k++) { const q = (k / 4); if (q > p + 0.01) break; const x = a[0] + (b[0] - a[0]) * q, hh = (k % 2 ? 0.006 : 0.011) * m; chalk(g, [[x, a[1] - hh], [x, a[1] + hh]], 1, 0.0028 * m, 9 + k); }
        popText(g, 0, 0, '1 INCH', (a[0] + b[0]) / 2, a[1] + 0.03 * m, 0.016 * m, (lt - 0.45) / 0.18); }); }
    else if (c.i === 1) { const e = ease(u), wide = e > 0.3; S.close(!wide);
      S.cam(lerp3([gap[0], gap[1] - 0.01, 0.72], [0.18, 0.42, 2.55], e), lerp3(gap, [0.18, 0.98, 0], e), 20 + 22 * e); S.focus(lerp3(gap, [0.0, 1.0, 0], e)); }
    else if (c.i === 2) { S.close(true); const z = Math.min(1, lt / 0.12), dh = S.headPt('dexC', 0.2, 0.05);
      S.cam([dh[0] - 0.05, dh[1] + 0.02, 1.05], [dh[0] - 0.05, dh[1], 0], 44 - 20 * ease(z)); S.focus(dh); }
    else if (c.i === 3) { S.insert.show(true); S.cam([0, 1.2, 3], [0, 1.2, 0], 40);
      S.insert.paint((g, W, H) => { g.fillStyle = '#07060c'; g.fillRect(0, 0, W, H); const r = K.rnd(4);
        for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(${150 + r() * 100},${170 + r() * 80},255,${0.05 + r() * 0.12})`; g.beginPath(); g.arc(r() * W, r() * H * 0.7, 20 + r() * 60, 0, 7); g.fill(); }
        g.fillStyle = rgrad(g, W * 0.5, -H * 0.2, H * 1.2, 'rgba(255,250,240,0.25)', 'rgba(255,250,240,0)'); g.fillRect(0, 0, W, H);
        const k = 1 + 0.08 * ease(u); drawRedGlove(g, W * (0.28 - 0.04 * u), H * 0.52, H * 0.42 * k, { tally: 21 });
        g.save(); g.globalAlpha = Math.min(1, Math.max(0, (lt - 0.5) / 0.2)); g.font = `900 ${H * 0.1}px "Liberation Sans", sans-serif`; g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText('21', W * 0.82, H * 0.24); g.restore(); }); }
    else { const e = ease(u); S.close(true); const a = lerp3([sh[0] + 0.08, sh[1] + 0.06, 0], [gl[0] + 0.02, gl[1] + 0.02, 0], e);
      S.cam([a[0] + 0.25, a[1] + 0.12, 0.85], a, 30); S.focus(a); S.A.setCrowd({ phones: 1, stand: 0.6 }); }
    S.update(t); TX.follow(E.camera);
  } };
}
