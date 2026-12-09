# Cast status (branch bx-cast)

All characters are drawn by `engine3/scenes/lib/cast2d.js` on the approved stick-figure rig (`kirito2d_hoodie.js`, costume hooks: `docs/requests/bx-cast.md`).
Call: `drawCast(g, x, y, s, { who, age, outfit, face: 'eyes, brows, mouth[, wrap|bandaged|tears]', ...rig opts })` — same x, y, s as `drawKiritoHoodie`; feet stay on the adult ground line (`groundY(y, s)`) at any age.
Design sheet per character: `node run.mjs sheet_cast_<who> out/sheet_<who> --frames 0:0`.

## Chunk readiness (characters and props this chunk needs)
| Chunk | Needs | State |
|---|---|---|
| c01 | dex, nana, referee, crowd, doctor | dex, nana done |

## Characters
| who | silhouette + accent | outfits | ages | state |
|---|---|---|---|---|
| kirito | approved design (unchanged) | hoodie | 13, 15–17, 18 via `age` | ages + face specials `wrap`, `bandaged`, `tears` done |
| dex | spiky swept-back quiff, broad build; RED | fight, street, gym | 13, 18 | done |
| nana | tiny (0.76 of an adult), slight stoop, grey perm with a bun, round gold glasses on a cord; TEAL cardigan | cardigan; `hearingAids: true` (ch. 1, 9+), `wristWrap: true` (ch. 10+) | 76–81 (one look) | done |

## Notes for chunk sessions
- Poses come from the rig (`pose`), so the boxing verbs from bx-moves apply to every character once merged.
- Gloves: characters with a `gloves` outfit draw boxing gloves in place of hands automatically.
