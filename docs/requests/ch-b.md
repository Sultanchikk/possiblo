# Requests and open weak spots from ch-b (c03, c04)

## For the lead (core / shared)
1. **Kirito's marks** (brass freckle, glass nail, rubber knuckle, bark patch, sleeves pushed up) are built locally in c03/c04 (`MARK`, `kMarks()`). Every chunk from c05 needs them (plus the later steel/diamond/tungsten marks): candidate for `lib/kmat.js`.
2. **Glass see-through**: transparent kmat materials render black (shader output breaks with `transparent = true`). c03 uses a 2-pass composite instead (`glassPass()`/`glassComposite()`: world without Kirito + his depth-tested mask). Candidate for the core if other chunks need glass.
3. **Core K mouths** have no zigzag: c04 uses `mouth: 'wobble'` (EMO.angryZ/gritZ) as the zigzag stand-in. A real zigzag mouth for Kirito in core `mouth()` would be better.
4. A one-time shader warning `'vNormal' : undeclared identifier` appears in c04 page logs (frames render fine); not traced yet.

## Honest weak spots left (first full pass, 2026-12-11 night)
- c03: s003d writing insert (Lilia's glove too big, pencil barely visible); s013b refraction is a 2D magnifier, calendar sits where the camera line hits the wall; walking extras' faces small; no ghost-frame silhouettes (dotted arc trails instead).
- c04: s010 iron flood covers part of the chest/head when the arm bends (sphere front from the fingertip); s016a top-down coals hard to read; s015c quench insert dark; s029 the reaching hand reads weakly; truck story shot is simple geometry; Bram's lip-sync only on his 4 lines (narrator lines have no mouths, correct).
- Sound: not mixed (lead).
