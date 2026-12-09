# Requests from bx-cast (for lead)

## 1. Costume hooks in `engine3/scenes/lib/kirito2d_hoodie.js` (already made on bx-cast; please keep when merging)
The film's other characters (`scenes/lib/cast2d.js`) are drawn by the SAME rig, so every pose and verb the rig learns (bx-moves) works for them too.
To dress them, the rig got additive options. **With none of them set, the output is pixel-identical** (checked: `sheet_kirito_hoodie`, `sheet_kirito_motion`, `sheet_passers`, max pixel difference 0).
- `opts.costume = { sleeve: 'long'|'short'|'none', armW, sleeveLen, hood: false, pocket: false, hem: false, neckW,
   body(g, ctx), collar(g, ctx), hand(g, hs, side, kind, far, A) -> true to replace the hand, headBack(g, H), head(g, H) }`
- `opts.bodyK` (body length factor, default 0.95 / kid 0.66), `opts.headK` (head size, default 1 / kid 1.1): for ages.
If bx-moves edits the same lines, keep both: the hooks only wrap existing drawing calls.


## Anger = zigzag mouth for everyone
Done in main by lead (8d28d97); bx-cast took main's parseFace rule.


## Detail layer in the rig (user's rule "Maximum detail, everywhere", 2026-12-09)
`kirito2d_hoodie.js` now imports `lib/rig_detail.js` and, unless `opts.detail === false`, adds: fabric texture anchored to the figure (no swimming),
raglan seams, rib cuffs/hem, pocket topstitch, metal grommets, aglet glints, jogger rib cuffs, sneaker tread / sole edge / upper stitching / side heel tab.
Kirito's design is unchanged (the user asked to raise his finish). Costume keys for the cast: `fabric`, `pantsFabric`, `shortsFabric` ('satin' = sheen + side splits), `piping`,
`pantsCuff:false` (slacks), `cuffRib:false`, `crease:true`, `pantsStripe:'#hex'`, `shoe:'dress'`. Sheet: `sheet_detail_kirito.js`. Lead: please keep these lines when you edit the rig.
