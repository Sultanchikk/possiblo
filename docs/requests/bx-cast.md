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


## Light pass and boots (user's new bar, 2026-12-09)
- `lib/rig_detail.js` gained `lit(g, box, draw, L)`: the hero_one_inch light on any figure or prop (warm hard rim toward the key, cool bounce rim on the far side, key falloff), and `contact(g, x, y, rx, ry)` for painted contact shadows.
- `cast2d.drawCast` takes `opts.light` (true | {ang, warm, cool, rim, k}) or once per scene `setCastLight(...)`. **Off by default**, so existing shots are unchanged. `cast_card.js` and `set_kit.person` already do their own rims; use one or the other, not both.
- Rig (`kirito2d_hoodie.js`), additive: `costume.shoe === 'boot'` with `bottom: 'shorts'` draws high-top boxing boots (shaft, laces, collar). This fixes Dex's fight look: before, his bare legs stopped short of the feet, and on a pale canvas you saw a gap at the ankle. Nothing changes without that key.
- Request to bx-sets / lead: `set_kit.person` draws `drawKiritoHoodie` directly, so the real cast can't stand in the arena through `A.person`. Proposal: `po.draw` (default `drawKiritoHoodie`), so the cast can pass `(g, x, y, s, o) => drawCast(g, x, y, s, o)`. Until then, `cast_card.castCard` + `A.lightAt(x, z).rim` gives the same light (see `test_cast_c01.js`).
