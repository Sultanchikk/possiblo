> **2026-12-10: the current engine is `proto/web3d/` (see its `README.md`). This file documents the older `engine3`.**

# engine3: API and hard-won gotchas

## Running
- `node run.mjs <scene> <outdir> --frames a:b [--w 1920 --h 1080] [--ss 2] [--gpu]`.
- The default is software GL (SwiftShader). It is the same on the Mac and in the cloud, and takes about 0.6 s per 1080p frame.
- Output is `outdir/f_00000.png`…
- **Without `--frames` only frame 0 is rendered.**
- The film is 30 fps (`FPS` in `hookworld.js`), 1920×1080.

## Scene module
```js
export async function build(E) {   // E = {scene, camera, W, H, SS, INK, SKY, G, RAIN, GLOW, addHalos, addParticles, addBeams, addFluid, FLUID}
  ...build the set once...
  return { frames: N, update(f) { ...animate frame f... } };
}
```

## Materials (`core/kit.js`, imported as `K`)
- `K.toon(lit, shadow, {mid, edge, emit, emitCol, fog, ink, side, uniforms, decl, displace, surface, post})`: cel material. Shader hooks:
  - `displace` (vertex: `wp`, `wn`);
  - `surface` (fragment: change `lit`/`mid`/`shd` before lighting);
  - `post` (fragment: final `col`; available are `N`, `vWPos`, `vUv`, `uSunL`).
  - Varyings you add need BOTH `vertexShader.replace('out vec2 vUv;', ...)` and `fragmentShader.replace('in vec2 vUv;', ...)`. Declaring them in `decl` gives a "redefinition" error.
- `K.flat(col)`: unlit.
- `K.box`, `cyl`, `cone`, `sphere`, `extrude`, `bar` are **batched** into one mesh per material. Call `K.flush(scene)` after building. Moving parts must be real meshes: `K.tagMesh(new THREE.Mesh(...))`.
- `G` holds the global uniforms: `uSunL`, `uSunI`, `uAmb`, fog (`uFogCol`, `Start`, `End`, `Max`, `H`), point lights (`uPL`, `uPLc`, `uPLr`, `uNPL`), `uTime`.
- Ink lines are drawn where object id, depth or normal change. To hide a seam between two meshes, give them the **same ink id**: in `onBeforeRender` set `m.uniforms.uId.value = other.userData.id` (see `crater.js`).

## Effects (`core/engine.js`)
- `addParticles(n, {col, col2, soft, ring, stretch, additive})` returns `{pos, size, alpha, vel, commit()}`. `stretch` uses `vel` for motion streaks.
- `addFluid(n)` with `FLUID` settings is a screen-space liquid (metaball union).
  - **Water spray must be JETS:** streams of particles sharing a path, with small launch delays. Random clouds read as beads.
  - Example: `scenes/hook_s02.js`.
- `addBeams([{from, to, r0, r1}])` returns `{grp, mat}`. Intensity is `mat.uniforms.uI`.
- `addHalos(points, {size, minPx, col, intensity})`: lamp glows.
- `RAIN {on, angle, density, len, speed, col, alpha}`, `SKY {...}`, `INK {col, far, near, farD, width}`, `GLOW {thresh, amount, radius, tint}`.

## Implicit modelling (`scenes/lib/sdf.js`, imported as `S`)
- Primitives:
  - `S.ellipsoid(c, r, bone, k, rot)`;
  - `S.cone(a, b, r0, r1, bone, k)`.
- `S.build(prims, bones, {cell, pad, offset, clip})` returns a skinned geometry. `clip(x,y,z) > 0` removes material (it is a max). `offset` builds a shell (clothes, hair).
- `S.field(prims)` and `S.project(F, p)` place points on the surface (anatomy lines).
- Blend radius `k`: too small gives lumps between parts (faces looked lumpy at k = 0.02–0.03; use 0.04–0.05 for cheeks and jaw).

## GOTCHAS (each cost a re-render)
1. **Camera first, then everything that depends on the camera.** In `update(f)`, place the camera, call `camera.updateMatrixWorld()`, THEN `W.sea.follow(camera)`, billboards and `crater.update(..., camera)`. Otherwise single-frame renders differ from sequences.
2. Always render a frame range with `--frames`.
3. Things hidden behind walls: check the planes' z against walls (the control-room window was inside the wall).
4. Fire as spheres or capsules looks like balls or "french fries". Use the noise-cut teardrop billboards in yellow, orange and red bands (`crater.js`).
5. A thin white streak is invisible in a bright frame. Add a solid white core cylinder.
6. When a hero rises fast, keep the figure big: a camera tracking alongside him beats a fixed camera (see s21).
7. Under water: hard horizon lines and tiny silhouettes read badly. Bring the subject close.
8. Hands on props: use `grip.js` `hangFrom(k, P, yaw, 'R')` and the tube radius 0.055; then check a close crop.
9. Faces: render a crop from the real shot camera. Low cameras exaggerate the jaw and chin.
10. Eyes must not glow before an impact (`GLOW`).

## Gotcha: cards are cut-outs, never semi-transparent
A normal `card()` discards pixels with alpha < 0.5 and draws the rest fully opaque (un-premultiplied). A soft veil, haze or shadow painted with low alpha on a normal card either vanishes or turns into a solid pale shape with stair-stepped edges. Use instead:
- light veils, haze, glows: `card(E.overlay, ..., { overlay: true, depth: true, opacity })` (additive, hidden behind nearer cards);
- soft shadows and dirt: paint them into the card that receives them;
- a soft far background: blur it inside the painting (`ctx.filter = 'blur(2px)'`), because screen DOF steps at the edges of transparent card areas.
Also make far cards big enough to cover the frame for the whole camera move: the clear colour behind them is pale.
