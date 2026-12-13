# Style lab: Kirito look tests (2026-12-12 .. 13)

Art-style and character tests on the 3D cel engine. No film uses them yet; the current film and the old Kirito are unchanged.
Start here when continuing the style work in a new session.

## How to render
- Setup once: `bash setup.sh` (repo root), then `bash tools/smoke.sh`.
- Stills: `cd proto/web3d && STYLE=E node render3d.mjs <scene> --stills <outdir> <t...>`
- Video: `STYLE=E bash render_par.sh <scene> out.mp4` (30 fps). Never `--gpu` in the cloud.
- `STYLE=E` = "flat line" look (`lib/style.js`: lifted shading, ink edge lines from normals + depth, bright grade). `render3d.mjs` appends it when `STYLE` is set.
  `window.STYLE_EDGE_EVERY = true` in a scene: the ink lines come from the last `gl.render` (use it when a soft background is rendered first).

## Files
| File | What |
|---|---|
| `lib/kref_char.js` | shared character code (`//#include lib/kref_char.js`): materials, faces F1-F6, live emotion system, casts `kref` and `kflat` |
| `scenes/stick_flat.js` | **current body**: `kflat` in the user's reference proportions (tall, long boxy purple hoodie, visible thin neck, arms over the body, mitten hands, dark-grey jeans) on the rainy street. t 0..3 = medium, full front, back 3/4, profile |
| `scenes/stick_dots.js` | **current face sheet**: face F6 "dot face", 12 emotions, 2 rows. t < 1 renders the top row, t >= 1 the bottom row; glue: top half of frame 0.3 + rows y >= 540 of frame 1.3 (the edge pass outlines only the last render, so one row per frame) |
| `scenes/stick_street.js`, `stick_emo.js`, `stick_vibe.js`, `stick_smiles.js` | earlier `kref` tests: street + violet aura, 10 live emotions, "cool lazy" vibe, smile variants |
| `scenes/stick_ref.js`, `forms_test.js` | first body and form tests |

## Approved by the user
- Body: `kflat` (stick_flat), proportions measured from the user's reference: ~5 head diameters tall, hoodie ~2.3 Hd, legs 1.8 Hd, thin black neck visible between hood and head, sleeves slightly over the body. No hem band (user asked earlier).
- Face: F6 dot face (`dotFace`, presets `DOTS`): solid cream eye dots without pupils, thin cream brows and mouths, sizes measured from the user's sheet. User: "имба", "остальное вообще не меняй"; some unfinished-looking strokes are a deliberate feature.
- Earlier (live face F5): smile = cat ":3" (grin style 5), smug = smirk "A" (style 8). The tooth-line grin was rejected as creepy.

## Rule: emotions (user 2026-12-13)
Kirito uses ONLY the 12 emotions of the approved sheet (`DOTS` in `lib/kref_char.js`, shown by `stick_dots.js`):
serious, smile, laugh, surprised, shocked, angry, sad, worried, determined, smug, kind, cry. Set one with `ch.fstyle = 5; ch.dotEmo = '<name>'`.
Do not use the older faces F1-F5 or their presets (bored, lazy, cocky, ...) for him any more.

## Body update (2026-12-13)
Narrower hoodie (`AY 0.178`, `shW 0.138`), shoulder caps over the body edge. Hands: `kflatHands(ch, 'mitten')` (default) = the sleeve end painted black,
same thickness as the arm; `kflatHands(ch, 'real')` = real black wrist and fingers, only for close-ups of holding, lifting or using fingers (stick_flat t = 4).

## Rejected
- Egg head (`kflatEgg`, `stick_dots_egg.js`, 2026-12-13): user prefers the round head. Keep the round head; the egg cast stays only as an archived test.

## Open weak spots
- Serious mouth: a tiny dark tick from the outline in the middle.
- Cry: the tear has a dark outline, reads weaker than the reference.
- `kflat`: a small dark mark at the collar above the strings; the hand pokes out of the sleeve a little in profile.
- F6 faces are tested as stills only; talking and blinking in video not reviewed yet.
