# Requests from bx-sets (for lead)

## 1. `engine3/scenes/lib/mat2d.js`: interior painters added (append-only, nothing existing changed)
New exports at the end of the file, used by the reworked sets (doctor_office, gym_nana, then the rest):
- `plaster(g, x, y, w, h, m, o)`: emulsion on plaster: roller laps, stipple, filler patches, ghost frames with nail holes, hairline cracks, scuffs at chair and heel height, AO at ceiling/floor/corners, optional light falloff.
- `vinyl(g, x, y, w, h, m, o)`: speckled vinyl tiles: chips, seams with dirt, traffic path, wax sheen, grime along the walls.
- `ceilingTiles(g, x, y, w, h, m, o)`: fissured mineral tiles in a T-bar grid, a water stain.
- `lightPatch(g, polys, m, o)`: a soft-edged patch of sun (screen blend) with cut-outs for shadows: sun through a window, blind stripes.
- `brick(g, x, y, w, h, m, o)`: brickwork, bare or painted over: irregular bricks, joints with depth, chipped arrises, pitting, paint peeling in clusters, brush laps, runs, damp.
- `paving(g, x, y, w, h, m, o)`: concrete paving slabs: cracks, chipped corners, gum, stains, moss in the joints.
- `asphalt(g, x, y, w, h, m, o)`: asphalt: aggregate, tar-sealed cracks, patch repairs, oil drips, tyre tracks.
- `runs(g, spots, m, o)`: soot and rain streaks below sills, ledges and fixtures.
Please keep them when you edit mat2d.

## 2. `engine3/scenes/lib/set_kit.js`: `registry().mk` saturation is applied once per card (changed)
Before, `g.filter = saturate(k)` was set for every draw call of a card. With the detailed painters (tens of thousands of calls) a grey frame took minutes or hung.
Now the card is drawn normally and then copied once through the filter. Same picture, about 50x faster. Nothing else changed.


---
# absorb_touch (2026-12-11): web3d sets

## 3. `render3d.mjs`: let a scene include set files (needed before chunk scenes can reuse the sets)
A page is `core/engine.js` + one `scenes/<name>.js`, so a chunk scene (`c04.js`) cannot reuse `set_forge.js` today.
Each bx-sets test scene keeps its set code in self-contained blocks (`FORGE`/`buildForge()`/`forgeLights()`/`forgeLive(t)`/`setVariant()`;
`TOWN`/`buildTown()`/`buildVolcano()`/`townLights()`/`townLive(t)`), and only the bottom block (`TESTS`, `renderFrame`) is test-only.
Proposal (3 lines in `buildPage`): expand `//#include sets/<file>.js` lines in the scene source before building the page:
```js
const expand = (src) => src.replace(/^\/\/#include (\S+)$/gm, (_, f) => expand(fs.readFileSync(path.join(here, f), 'utf8')));
const sc = expand(fs.readFileSync(path.join(here, 'scenes', name + '.js'), 'utf8'));
```
and in `render_par.sh` nothing changes (it reads `DUR` from the expanded page only via the scene file; chunk scenes set `DUR` themselves).
Once merged, bx-sets moves the set blocks to `proto/web3d/sets/forge.js`, `sets/town.js`, `sets/river.js` and the test scenes become `//#include` + TESTS.
Name clashes: each set prefixes its globals (`FORGE`, `TOWN`, `RIVER`); the shared names `LIVE`, `VARIANTS`, `VAR`, `setVariant`, `GRADES`, `grade`, `noise`
will be renamed per set (`FORGE_LIVE`, …) in the same move, so a chunk can include two sets (forge + forge_exterior).

## 4. Cloud: Playwright browser version
`engine3/node_modules/playwright` asks for `chromium_headless_shell-1255`, the cloud image has `-1243`. `render3d.mjs` fails to launch.
Worked around in this container with a symlink (`/opt/pw-browsers/chromium_headless_shell-1255 -> -1243`), not in the repo.
Fix for everyone: in `render3d.mjs` fall back to `executablePath: '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell'`
(as `engine3/run.mjs` already does with its `SYS_CHROME`), or add the symlink to `setup.sh`.

## 5. Candidate for the core: `cam.far`
Outdoor sets need a far plane beyond 200 m (the volcano is 420 m away). `set_town_night.js` sets `cam.far = 1400` itself; `look()` already calls `updateProjectionMatrix()`. Nothing needed unless you prefer a `CAM_FAR` default.

## 6. Cel gotcha for LESSONS.md
A weak point or spot light does not fade in the cel shader: where it crosses the step it paints a hard bright disc or cone edge (seen as a lit circle on the forge wall from a dimmed fire spot and a red window light).
Rule: switch weak lights off instead of dimming them below the step; put a weak glow into an emissive material (the window view throbs red) instead of a light.
