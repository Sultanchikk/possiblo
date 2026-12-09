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
