// Motion QA for any chapter page (docs/MOTION_RULES.md §2). The page exposes QA_FIGS(t) -> [{who, shot, X, Y, S, mir, pose, hit, snap}]
// for the full figures on screen at time t (inserts may return []). Prints NO PROBLEMS FOUND or the frames to fix.
//   node proto/lib/qa.mjs <page.html>
// HIDDEN_HAND  a hand inside its own head disc while that arm is drawn under the head (not on a hit frame)
// OVERREACH    a hand target > 1.25 x arm length from its shoulder
// FOOT_SLIDE   a planted foot moves > 4 px in one frame inside one shot, outside a snap
// HEAD_CLASH   two heads overlap > 15 % of a radius while nobody is being hit
// SELF_PUNCH   a hand crosses the puncher's own face at head height with the near arm (shoulder behind the neck)
// OFF_BALANCE  centre of mass (hips 50 %, chest 30 %, head 10 %, hands 10 %) outside the feet + 6 % for > 4 frames, both feet planted, not a hit
// LEG_STRETCH  a foot further from the hip than the leg is long (the leg would detach or lock straight)
// FACING       two fighters in one shot stop facing each other (the one facing +x must stand left of the one facing -x)
import { createRequire } from 'module'; import path from 'path';
const require = createRequire(import.meta.url);
const { chromium } = (() => { for (const p of ['playwright', '../../engine3/node_modules/playwright']) { try { return require(p); } catch (e) {} } throw new Error('playwright not found'); })();
const b = await chromium.launch(); const p = await b.newPage();
p.on('pageerror', e => console.log('[pageerror]', e.message));
await p.goto('file://' + path.resolve(process.argv[2])); await p.waitForFunction(() => window.READY === true);
const res = await p.evaluate(() => {
  const out = [], N = Math.round(window.DUR * 30), BAL = {}; let prev = {};
  for (let f = 0; f < N; f++) {
    const t = f / 30, figs = QA_FIGS(t), now = {};
    for (const F of figs) {
      const q = F.pose, w = v => figWorld(F, v), R = 0.135 * F.S, hd = w(rigHead(q));
      for (const [hand, over] of [['handF', q.armFOver], ['handB', q.armBOver]]) {
        const h = w(realHand(q, hand)), d = dist(h, hd), reach = dist(rigShoulder(q, hand), q[hand]) / (UA + FA);
        if (!over && d < R + 0.05 * F.S * 0.2 && !F.hit) out.push([t.toFixed(2), F.shot, F.who, 'HIDDEN_HAND', hand, `glove ${d | 0}px from head centre, r ${R | 0}`]);
        if (reach > 1.25) out.push([t.toFixed(2), F.shot, F.who, 'OVERREACH', hand, reach.toFixed(2) + ' x arm']);
        if (hand === 'handF' && over && !F.hit) { const lh = realHand(q, 'handF'), hc = rigHead(q); if (lh.y > hc.y - 0.1 && lh.y < hc.y + 0.12 && lh.x > hc.x + 0.03 && rigShoulder(q, 'handF').x < hc.x - 0.02 && dist(lh, hc) < 0.2) out.push([t.toFixed(2), F.shot, F.who, 'SELF_PUNCH', hand, 'near arm across own face']); }
      }
      const key = F.shot + ':' + F.who, P0 = prev[key];
      const feet = { fF: [w(q.footF), q.footF.y], fB: [w(q.footB), q.footB.y] };
      if (P0 && !F.snap) for (const k of ['fF', 'fB']) { const mv = dist(feet[k][0], P0[k][0]); if (feet[k][1] === 0 && P0[k][1] === 0 && mv > 4 * Math.max(1, F.S / 400)) out.push([t.toFixed(2), F.shot, F.who, 'FOOT_SLIDE', k, mv.toFixed(1) + ' px/frame']); }
      if (q.footF && q.footB && q.hip && !F.noBalance) {
        const n = P(q.hip.x + q.lean * 0.29, q.hip.y - 0.29), com = q.hip.x * 0.5 + n.x * 0.3 + (n.x + 0.008) * 0.1 + (q.handF.x + q.handB.x) * 0.05;
        const lo = Math.min(q.footF.x, q.footB.x) - 0.06, hi = Math.max(q.footF.x, q.footB.x) + 0.06, planted = q.footF.y === 0 && q.footB.y === 0;
        const bc = (BAL[key] = planted && !F.hit && (com < lo || com > hi) ? (BAL[key] || 0) + 1 : 0);
        if (bc === 5) out.push([t.toFixed(2), F.shot, F.who, 'OFF_BALANCE', '', `centre of mass ${com.toFixed(2)} outside feet ${lo.toFixed(2)}..${hi.toFixed(2)}`]);
        for (const k of ['footF', 'footB']) { const hj = k === 'footF' ? P(q.hip.x - 0.03, q.hip.y) : P(q.hip.x + 0.026, q.hip.y - 0.004), d = dist(hj, P(q[k].x, q[k].y - 0.028));
          if (d > (TH + SH) * 1.02) out.push([t.toFixed(2), F.shot, F.who, 'LEG_STRETCH', k, `${d.toFixed(3)} > leg ${(TH + SH).toFixed(3)}`]); }
      }
      now[key] = feet; F._hd = hd; F._R = R;
    }
    { const fr = figs.filter(F => F.who === 'kirito' || F.who === 'dex'); if (fr.length === 2 && !fr.some(F => F.noFacing)) { const [A, B] = fr, L = A.mir ? B : A, Rr = A.mir ? A : B;
      if (A.mir !== B.mir && L._hd.x > Rr._hd.x + L._R) out.push([t.toFixed(2), A.shot, 'both', 'FACING', '', `${L.who} (facing right) is right of ${Rr.who}`]); } }
    for (let i = 0; i < figs.length; i++) for (let j = i + 1; j < figs.length; j++) { const A = figs[i], B = figs[j]; if (A.hit || B.hit || A.noClash || B.noClash) continue;
      const ov = (A._R + B._R - dist(A._hd, B._hd)) / Math.min(A._R, B._R); if (ov > 0.15) out.push([t.toFixed(2), A.shot, A.who + '+' + B.who, 'HEAD_CLASH', '', `overlap ${(ov * 100) | 0}% of r`]); }
    prev = now;
  }
  return out;
});
await b.close();
const by = {}; for (const r of res) { const k = r.slice(1, 5).join(' '); (by[k] ||= []).push(r); }
if (!res.length) console.log('QA: NO PROBLEMS FOUND');
for (const [k, rows] of Object.entries(by)) console.log(`QA ${k}: ${rows.length} frames, ${rows[0][0]}s..${rows.at(-1)[0]}s  e.g. ${rows[0][5]}`);
process.exit(res.length ? 1 : 0);
