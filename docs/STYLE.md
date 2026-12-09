# Look and editing rules (2.5D)

The style is **2.5D, like the reference channel**: every character, prop and background is flat vector art drawn in Canvas 2D, placed as cards in a real 3D scene. 3D gives only depth: parallax from a real camera move, floors and walls in perspective, depth of field, distance haze, glows, light beams and dust. Details: `docs/HANDOFF.md` §1. Motion rules measured from the reference: `docs/ANIMATION_STYLE.md`.

**Quality bar:** the approved tests `look_test/31` (blue-hour street), `33` (crisp rim light) and `34` (push-ups and bike); scenes `engine3/scenes/study_bluehour.js`, `style_acting.js`, `style_bike.js`. Draw every detail as realistically as you can from real-world references found on the internet, not copied from the reference channel. Reference photos never go into the repo.

## Kirito (the hero; the user's own design: ask before changing anything)
Approved 2026-12-08, drawn by `engine3/scenes/lib/kirito2d_hoodie.js` (body) and `kirito2d.js` (head and faces):
- black stickman with a round head and the white lightning bolt; **plain purple hoodie** (no muscles), clean flat style with minimal fold lines; dark joggers; white sneakers;
- **slim** build, not bulky; the neck is thin, short, barely visible, centred in the hood opening;
- face: white brows fused to the eyes; eyes = style D (round eyes cut by the brow); mouth = style B (wide line); rage = variant D (zigzag clenched mouth plus anime vein);
- options and poses: `docs/HANDOFF.md` §3 and `docs/ANIMATION_STYLE.md` §7.
The user rejected: "too simple", muscles, a bulky body, a thick neck, the earlier rage face.

## Other characters
Same stick-figure rig with other clothes and faces (`people.js`, passers-by in `study_bluehour.js`). A film's characters are listed in `film/<slug>/shots/BIBLE.md`. They must read at a glance by silhouette and one colour accent.

## Shot standard (measured on the reference)
- **Pace:** about 180 spoken words per film minute; median shot 2.0–2.2 s, mean 2.8 s; about 7 % of shots over 6 s. `shot_table.py timing` and `merge` enforce this.
- **Plan each shot first:** size, camera height and angle, what moves, what is in focus, what is heard. The shot tables hold this.
- **The camera always drifts;** animate on ones. Every frame moves.
- **Big moment = 3 beats:** anticipation (6–10 frames of stillness, sound drops), impact (white flash, ring), aftermath (slow motion, then snap back).
- **Something small always moves:** dust, steam, a blink, breathing.
- **Light:** state it per set. Characters get a crisp rim light from the main source (`docs/ANIMATION_STYLE.md` §7).
- **Explanations happen inside the shot:** chalk lines, rings, pop text, diegetic counters and signs. Never separate infographic screens.
