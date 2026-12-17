// tools/bvh2clip.mjs: a mocap take (CMU BVH in assets3d/mocap_cmu, free for any use; or a GLB animation library such as Quaternius UAL, CC0)
// -> a retarget-ready clip for the 417 rig.
//   node tools/bvh2clip.mjs <file.bvh|file.glb> <name> [--anim glb_animation] [--from s] [--to s] [--loop min_s | --cycle] [--out scenes/data/mocap_<name>.js]
// Output: `MOCAP417.<name> = { fps: 30, frames: [{ J: {joint: [x, y, z]...}, h: {L, R} }...], adv }` in the film's Z-up, +X-forward frame,
// scaled so the performer's leg (hip->knee->ankle) equals Kirito's (DIM.th + DIM.sh = .8), floor at z 0, start at x 0, facing +X.
// h = foot height above the floor (contact cue). --loop finds the most similar pose pair at least min_s apart (pose relative to the
// hips, facing removed) and keeps one cycle; adv is the root advance per cycle, so a scene can repeat it seamlessly.
import fs from 'node:fs';
const [, , file, name, ...rest] = process.argv;
const opt = {}; for (let i = 0; i < rest.length; i++) { const k = rest[i].replace(/^--/, ''); if (k === 'cycle') opt.cycle = true; else opt[k] = rest[++i]; }
// ---- glTF/GLB (Quaternius Universal Animation Library, CC0): sample one animation (--anim name) at 120 Hz, world joint positions
async function readGLB(file, animName) {
  const THREE = await import(new URL('../../../engine3/node_modules/three/build/three.module.js', import.meta.url));
  const b = fs.readFileSync(file), jl = b.readUInt32LE(12), G = JSON.parse(b.slice(20, 20 + jl).toString()), bin = b.slice(20 + jl + 8);
  const acc = k => { const a = G.accessors[k], v = G.bufferViews[a.bufferView], n = { SCALAR: 1, VEC3: 3, VEC4: 4 }[a.type], off = (v.byteOffset || 0) + (a.byteOffset || 0);
    return new Float32Array(bin.buffer.slice(bin.byteOffset + off, bin.byteOffset + off + a.count * n * 4)); };
  const A = G.animations.find(a => a.name === animName); if (!A) throw new Error('no animation ' + animName + '; have: ' + G.animations.map(a => a.name).join(', '));
  const parent = {}; G.nodes.forEach((nd, k) => (nd.children || []).forEach(c => parent[c] = k));
  const tracks = {}; let dur = 0;
  for (const ch of A.channels) { const s = A.samplers[ch.sampler], tin = acc(s.input), tout = acc(s.output); dur = Math.max(dur, tin[tin.length - 1]);
    (tracks[ch.target.node] ||= {})[ch.target.path] = { tin, tout, step: s.interpolation === 'STEP' }; }
  const sampleT = (tr, t, n) => { const { tin, tout } = tr; let k = 0; while (k < tin.length - 2 && tin[k + 1] <= t) k++;
    const u = tr.step ? 0 : Math.max(0, Math.min(1, (t - tin[k]) / ((tin[k + 1] ?? tin[k]) - tin[k] || 1)));
    if (n === 4) return new THREE.Quaternion(...tout.slice(k * 4, k * 4 + 4)).slerp(new THREE.Quaternion(...(tout.length > (k + 1) * 4 ? tout.slice(k * 4 + 4, k * 4 + 8) : tout.slice(k * 4, k * 4 + 4))), u);
    const a = tout.slice(k * 3, k * 3 + 3), c = tout.length > (k + 1) * 3 ? tout.slice(k * 3 + 3, k * 3 + 6) : a; return new THREE.Vector3(...a).lerp(new THREE.Vector3(...c), u); };
  const dtG = 1 / 120, out = [];
  for (let t = 0; t <= dur + 1e-9; t += dtG) {
    const W = {}; const world = k => { if (W[k]) return W[k]; const nd = G.nodes[k], tr = tracks[k] || {};
      const T = tr.translation ? sampleT(tr.translation, t, 3) : new THREE.Vector3(...(nd.translation || [0, 0, 0]));
      const R = tr.rotation ? sampleT(tr.rotation, t, 4) : new THREE.Quaternion(...(nd.rotation || [0, 0, 0, 1]));
      const S = tr.scale ? sampleT(tr.scale, t, 3) : new THREE.Vector3(...(nd.scale || [1, 1, 1]));
      const m = new THREE.Matrix4().compose(T, R, S); if (parent[k] !== undefined) m.premultiply(world(parent[k])); return W[k] = m; };
    const o = {}; G.nodes.forEach((nd, k) => { if (!nd.name) return; const p = new THREE.Vector3().setFromMatrixPosition(world(k)); o[UAL[nd.name] ?? nd.name] = [p.z, p.x, p.y]; });   // glTF (x, y up, z fwd) -> film
    o.Neck1 = o.Neck1 ?? o.Neck; out.push(o);
  }
  return { raw: out, nF: out.length, dt: dtG };
}
// Unreal-style names (UAL) -> the CMU names used below
const UAL = { pelvis: 'Hips', spine_01: 'Spine', spine_03: 'Spine1', neck_01: 'Neck', thigh_l: 'LeftUpLeg', calf_l: 'LeftLeg', foot_l: 'LeftFoot', ball_l: 'LeftToeBase',
  thigh_r: 'RightUpLeg', calf_r: 'RightLeg', foot_r: 'RightFoot', ball_r: 'RightToeBase', upperarm_l: 'LeftArm', lowerarm_l: 'LeftForeArm', hand_l: 'LeftHand',
  upperarm_r: 'RightArm', lowerarm_r: 'RightForeArm', hand_r: 'RightHand' };
function readBVH(file) {
const src = fs.readFileSync(file, 'utf8');
// ---- parse the hierarchy
const tok = src.split(/\s+/).filter(Boolean); let i = 0; const joints = []; const stack = [];
while (tok[i] !== 'MOTION') {
  const w = tok[i++];
  if (w === 'ROOT' || w === 'JOINT') { const j = { name: tok[i++], parent: stack.at(-1) ?? null, off: [0, 0, 0], ch: [] }; joints.push(j); stack.push(j); }
  else if (w === 'End') { i++; const j = { name: stack.at(-1).name + '_end', parent: stack.at(-1), off: [0, 0, 0], ch: [], end: true }; joints.push(j); stack.push(j); }
  else if (w === 'OFFSET') { stack.at(-1).off = [+tok[i++], +tok[i++], +tok[i++]]; }
  else if (w === 'CHANNELS') { const n = +tok[i++]; for (let k = 0; k < n; k++) stack.at(-1).ch.push(tok[i++]); }
  else if (w === '}') stack.pop();
}
i++; const nF = +tok[i + 1]; i += 2; const dt = +tok[i + 2]; i += 3;
const nCh = joints.reduce((a, j) => a + j.ch.length, 0);
// ---- forward kinematics (3x3 row-major matrices, BVH: world = parent * T(off) * R(channels in listed order))
const mul = (a, b) => { const r = new Array(9).fill(0); for (let r0 = 0; r0 < 3; r0++) for (let c = 0; c < 3; c++) for (let k = 0; k < 3; k++) r[r0 * 3 + c] += a[r0 * 3 + k] * b[k * 3 + c]; return r; };
const rot = (ax, deg) => { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
  return ax === 'X' ? [1, 0, 0, 0, c, -s, 0, s, c] : ax === 'Y' ? [c, 0, s, 0, 1, 0, -s, 0, c] : [c, -s, 0, s, c, 0, 0, 0, 1]; };
const app = (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
// other skeletons' joint names -> the CMU names used below (Bandai Namco Research Motion Dataset: UpperLeg_L, Chest, ...)
const ALIAS = { UpperLeg_L: 'LeftUpLeg', LowerLeg_L: 'LeftLeg', Foot_L: 'LeftFoot', Toes_L: 'LeftToeBase', UpperLeg_R: 'RightUpLeg', LowerLeg_R: 'RightLeg', Foot_R: 'RightFoot', Toes_R: 'RightToeBase',
  UpperArm_L: 'LeftArm', LowerArm_L: 'LeftForeArm', Hand_L: 'LeftHand', UpperArm_R: 'RightArm', LowerArm_R: 'RightForeArm', Hand_R: 'RightHand', Chest: 'Spine1', Neck: 'Neck1' };
const BN = joints.some(j => j.name === 'UpperLeg_L');   // aliases only for that skeleton (CMU has its own Neck and Neck1)
const raw = [];
for (let f = 0; f < nF; f++) {
  const vals = tok.slice(i + f * nCh, i + (f + 1) * nCh).map(Number); let k = 0; const W = {};
  for (const j of joints) {
    let R = [1, 0, 0, 0, 1, 0, 0, 0, 1], P = [...j.off];
    for (const c of j.ch) { const v = vals[k++]; if (c.endsWith('position')) P['XYZ'.indexOf(c[0])] = v; else R = mul(R, rot(c[0], v)); }
    if (j.parent) { const pw = W[j.parent.name]; const o = app(pw.R, P); /* P = OFFSET, or the position channels when the joint has them */ W[j.name] = { R: mul(pw.R, R), P: [pw.P[0] + o[0], pw.P[1] + o[1], pw.P[2] + o[2]] }; }
    else W[j.name] = { R, P };
  }
  const o = {}; for (const n in W) o[(BN ? ALIAS[n] : null) ?? n] = [W[n].P[2], W[n].P[0], W[n].P[1]];   // BVH (x, y up, z fwd) -> film (x fwd, y left, z up)
  raw.push(o);
}
return { raw, nF, dt };
}
const { raw, nF, dt } = file.endsWith('.glb') ? await readGLB(file, opt.anim) : readBVH(file);
// ---- resample to 30 fps, cut
const fps = 30, t0 = +(opt.from ?? 0), t1 = Math.min(+(opt.to ?? 1e9), (nF - 1) * dt);
const lerp3 = (a, b, u) => a.map((x, k) => x + (b[k] - x) * u);
let F = []; for (let t = t0; t <= t1 + 1e-9; t += 1 / fps) { const x = t / dt, a = Math.floor(x), u = x - a, A = raw[a], B = raw[Math.min(a + 1, nF - 1)]; const o = {}; for (const n in A) o[n] = lerp3(A[n], B[n], u); F.push(o); }
// ---- scale to Kirito's leg, floor at 0, start facing +X at x 0
const d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const leg = F.reduce((s, o) => s + (d(o.LeftUpLeg, o.LeftLeg) + d(o.LeftLeg, o.LeftFoot) + d(o.RightUpLeg, o.RightLeg) + d(o.RightLeg, o.RightFoot)) / 2, 0) / F.length;
const S = .8 / leg;
// facing: the travel direction when the take travels (a start pose can be turned), else the hip line of frame 0
const travel = [F.at(-1).Hips[0] - F[0].Hips[0], F.at(-1).Hips[1] - F[0].Hips[1]], moving = Math.hypot(...travel) * S > 1 && !opt.loop && opt.face !== 'hip';   // --face hip: a take that travels backwards (a knockback)
const faceHip = (() => { const o = F[0], l = o.LeftUpLeg, r = o.RightUpLeg, y = [l[0] - r[0], l[1] - r[1]]; return Math.atan2(-y[0], y[1]); })();   // forward = left-axis rotated -90 deg
const face0 = moving ? Math.atan2(travel[1], travel[0]) : faceHip;
const c = Math.cos(-face0), s = Math.sin(-face0), h0 = F[0].Hips;
let floor = Infinity; for (const o of F) floor = Math.min(floor, o.LeftFoot[2], o.RightFoot[2], o.LeftToeBase[2], o.RightToeBase[2]);
if (file.endsWith('.glb')) floor = 0;   // glTF characters stand on y = 0: keep airborne loops (a jump's hang) in the air
const tr = p => { const x = (p[0] - h0[0]) * S, y = (p[1] - h0[1]) * S; return [x * c - y * s, x * s + y * c, (p[2] - floor) * S]; };
F = F.map(o => { const q = {}; for (const n in o) if (!n.endsWith('_end')) q[n] = tr(o[n]).map(v => +v.toFixed(4)); return q; });
// ---- optional seamless loop: the most similar hips-relative pose pair at least `loop` seconds apart
let adv = null;
if (opt.loop) { const minN = Math.round(+opt.loop * fps), keys = ['LeftFoot', 'RightFoot', 'LeftHand', 'RightHand', 'LeftLeg', 'RightLeg', 'Head'];
  const rel = o => keys.flatMap(k => [o[k][0] - o.Hips[0], o[k][1] - o.Hips[1], o[k][2]]);
  let best = [1e9, 0, 0]; for (let a = 0; a < F.length; a++) for (let b = a + minN; b < F.length; b++) { const A = rel(F[a]), B = rel(F[b]); let e = 0; for (let k = 0; k < A.length; k++) e += (A[k] - B[k]) ** 2; if (e < best[0]) best = [e, a, b]; }
  const [, a, b] = best; adv = [F[b].Hips[0] - F[a].Hips[0], F[b].Hips[1] - F[a].Hips[1]];
  const ha = F[a].Hips; F = F.slice(a, b).map(o => { const q = {}; for (const n in o) q[n] = [+(o[n][0] - ha[0]).toFixed(4), +(o[n][1] - ha[1]).toFixed(4), o[n][2]]; return q; });
  console.log(`loop ${name}: frames ${a}..${b} (${((b - a) / fps).toFixed(2)} s), residual ${best[0].toFixed(4)}, advance ${adv.map(v => v.toFixed(3))}`); }
// --cycle: the take is exactly one loop cycle (library *_Loop clips): drop the closing frame and keep its root advance
if (opt.cycle && !opt.loop) { const a = F[0].Hips, b = F.at(-1).Hips; adv = [+(b[0] - a[0]).toFixed(4), +(b[1] - a[1]).toFixed(4)]; F = F.slice(0, -1); }
const frames = F.map(o => ({ J: o, h: { L: Math.min(o.LeftFoot[2], o.LeftToeBase[2]), R: Math.min(o.RightFoot[2], o.RightToeBase[2]) } }));
const out = opt.out ?? `scenes/data/mocap_${name}.js`;
fs.writeFileSync(out, `// generated by tools/bvh2clip.mjs from ${file.split('/').pop()} (CMU Graphics Lab Motion Capture Database, free for any use; BVH by B. Hahne)\n` +
  `globalThis.MOCAP417 = globalThis.MOCAP417 || {};\nMOCAP417[${JSON.stringify(name)}] = ${JSON.stringify({ fps, adv, frames })};\n`);
console.log(`${name}: ${frames.length} frames (${(frames.length / fps).toFixed(2)} s), scale ${S.toFixed(4)}, -> ${out}`);
