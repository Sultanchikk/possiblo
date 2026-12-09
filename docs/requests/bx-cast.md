# Requests from bx-cast (for lead)

## 1. Costume hooks in `engine3/scenes/lib/kirito2d_hoodie.js` (already made on bx-cast; please keep when merging)
The film's other characters (`scenes/lib/cast2d.js`) are drawn by the SAME rig, so every pose and verb the rig learns (bx-moves) works for them too.
To dress them, the rig got additive options. **With none of them set, the output is pixel-identical** (checked: `sheet_kirito_hoodie`, `sheet_kirito_motion`, `sheet_passers`, max pixel difference 0).
- `opts.costume = { sleeve: 'long'|'short'|'none', armW, sleeveLen, hood: false, pocket: false, hem: false, neckW,
   body(g, ctx), collar(g, ctx), hand(g, hs, side, kind, far, A) -> true to replace the hand, headBack(g, H), head(g, H) }`
- `opts.bodyK` (body length factor, default 0.95 / kid 0.66), `opts.headK` (head size, default 1 / kid 1.1): for ages.
If bx-moves edits the same lines, keep both: the hooks only wrap existing drawing calls.


## Anger = zigzag mouth for everyone (user, 2026-12-09)
The user asked: when anyone is angry the mouth is the zigzag (down-up-down-up). cast2d's `parseFace` now maps angry face strings to `zigzag` (see STATUS_cast.md). Faces that bypass cast2d (moves2d `faceOver`, direct `drawKiritoHoodie` calls with `mouth: 'teeth'`/'snarl'` on rage) are not changed by this: lead, please apply the same rule there.
