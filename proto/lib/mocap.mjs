// BVH motion capture -> 2D profile joints for our 2D rig.
//   node proto/lib/mocap.mjs <file.bvh> <out.json> [fps=30]
// Output {src, fps, frames:[{joint:[x,y], rootX}]} in body units: floor y = 0, up is negative (canvas), height = 1,
// x relative to the hips, +x = the boxer's forward. Camera looks along the mean shoulder axis -> a profile view.
import fs from 'fs';
export function parseBVH(txt) {
  const [hier, motion] = txt.split('MOTION'); const tok = hier.match(/[^\s{}]+|[{}]/g); const J = [], st = [];
  for (let i = 0; i < tok.length;) { const t = tok[i];
    if (t === 'ROOT' || t === 'JOINT') { J.push({ name: tok[i + 1], parent: st.length ? st.at(-1) : -1, ch: [] }); i += 2; }
    else if (t === 'End') { J.push({ name: J[st.at(-1)].name + '_end', parent: st.at(-1), ch: [] }); i += 2; }
    else if (t === '{') { st.push(J.length - 1); i++; } else if (t === '}') { st.pop(); i++; }
    else if (t === 'OFFSET') { J[st.at(-1)].off = tok.slice(i + 1, i + 4).map(Number); i += 4; }
    else if (t === 'CHANNELS') { const n = +tok[i + 1]; J[st.at(-1)].ch = tok.slice(i + 2, i + 2 + n); i += 2 + n; } else i++; }
  const L = motion.trim().split('\n'); const ft = parseFloat(L[1].split(':')[1]);
  return { J, ft, rows: L.slice(2).filter(l => l.trim()).map(l => l.trim().split(/\s+/).map(Number)) };
}
const mul = (A, B) => A.map((r, i) => [0, 1, 2].map(j => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
const app = (A, v) => [0, 1, 2].map(i => A[i][0] * v[0] + A[i][1] * v[1] + A[i][2] * v[2]);
function R(ax, deg) { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
  return ax === 'X' ? [[1, 0, 0], [0, c, -s], [0, s, c]] : ax === 'Y' ? [[c, 0, s], [0, 1, 0], [-s, 0, c]] : [[c, -s, 0], [s, c, 0], [0, 0, 1]]; }
export function fk(J, row) { const pos = [], Rm = []; let k = 0;
  J.forEach((j, n) => { const loc = j.off.slice(); let M = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    for (const ch of j.ch) { const v = row[k++]; if (ch.endsWith('position')) loc['XYZ'.indexOf(ch[0])] = v; else M = mul(M, R(ch[0], v)); }
    if (j.parent < 0) { Rm[n] = M; pos[n] = loc; } else { const p = j.parent; Rm[n] = mul(Rm[p], M); const o = app(Rm[p], loc); pos[n] = [pos[p][0] + o[0], pos[p][1] + o[1], pos[p][2] + o[2]]; } });
  return pos; }
export const KEEP = { hip: 'Hips', neck: 'Neck1', head: 'Head', headTop: 'Head_end', shL: 'LeftArm', elL: 'LeftForeArm', wrL: 'LeftHand', shR: 'RightArm', elR: 'RightForeArm', wrR: 'RightHand',
  hipL: 'LeftUpLeg', knL: 'LeftLeg', anL: 'LeftFoot', toL: 'LeftToeBase', hipR: 'RightUpLeg', knR: 'RightLeg', anR: 'RightFoot', toR: 'RightToeBase' };
export function bvhTo2D(txt, fps = 30) {
  const { J, ft, rows } = parseBVH(txt); const idx = Object.fromEntries(J.map((j, i) => [j.name, i])); const step = Math.max(1, Math.round(1 / ft / fps));
  const P3 = []; for (let r = 0; r < rows.length; r += step) { const p = fk(J, rows[r]); P3.push(Object.fromEntries(Object.entries(KEEP).map(([k, v]) => [k, p[idx[v]]]))); }
  let sx = 0, sz = 0; for (const f of P3) { sx += f.shR[0] - f.shL[0]; sz += f.shR[2] - f.shL[2]; } const n = Math.hypot(sx, sz); sx /= n; sz /= n;
  const fwd = [-sz, 0, sx];   // up x shoulder-axis: horizontal, perpendicular to the shoulders
  // forward = the side the wrists usually are on
  let w = 0; for (const f of P3) w += ((f.wrL[0] + f.wrR[0]) / 2 - f.hip[0]) * fwd[0] + ((f.wrL[2] + f.wrR[2]) / 2 - f.hip[2]) * fwd[2]; if (w < 0) { fwd[0] *= -1; fwd[2] *= -1; }
  const dot = v => v[0] * fwd[0] + v[2] * fwd[2];
  const floor = Math.min(...P3.map(f => Math.min(f.toL[1], f.toR[1], f.anL[1], f.anR[1])));
  const hs = P3.map(f => f.headTop[1] - Math.min(f.anL[1], f.anR[1])).sort((a, b) => a - b), height = hs[hs.length >> 1] * 1.04;
  return { fps, height, frames: P3.map(f => { const x0 = dot(f.hip), o = { rootX: +(x0 / height).toFixed(4) };
    for (const [k, v] of Object.entries(f)) o[k] = [+((dot(v) - x0) / height).toFixed(4), +(-(v[1] - floor) / height).toFixed(4)]; return o; }) };
}
if (process.argv[1] && process.argv[1].endsWith('mocap.mjs')) {
  const [fn, out, fps] = process.argv.slice(2); const r = bvhTo2D(fs.readFileSync(fn, 'utf8'), +(fps || 30));
  fs.writeFileSync(out, JSON.stringify({ src: fn.split('/').pop(), fps: r.fps, frames: r.frames }));
  console.log(`${fn.split('/').pop()}: ${r.frames.length} frames at ${r.fps} fps, height ${r.height.toFixed(1)}`);
}
