# Cast status (branch bx-cast)

All characters are drawn by `engine3/scenes/lib/cast2d.js` on the approved stick-figure rig (`kirito2d_hoodie.js`, costume hooks: `docs/requests/bx-cast.md`).
Call: `drawCast(g, x, y, s, { who, age, outfit, face: 'eyes, brows, mouth[, wrap|bandaged|tears]', ...rig opts })` — same x, y, s as `drawKiritoHoodie`; feet stay on the adult ground line (`groundY(y, s)`) at any age.
Design sheet per character: `node run.mjs sheet_cast_<who> out/sheet_<who> --frames 0:0`.

## Chunk readiness (characters and props this chunk needs)
| Chunk | Needs | State |
|---|---|---|
| c01 | dex, nana, referee, crowd, doctor; coin, mouthguard, Kirito's gloves | **ready** (+ top views for the overhead shots) |
| c02–c09 | + old_boxer ×4, cornerman, dex_father, dex_friend ×2, sparring_partner + broom, wrap, radio, envelope, penlight, clipboard, rope, pads, bandage, earbud, powder | **ready** |
| c10–c13 | nobody new; clearance form, rosin, belt | **ready** |

## Interface for moves2d verbs
Every character is drawn by ONE function with the rig's interface: `drawCast(g, x, y, s, opts)` from `lib/cast2d.js`, where opts = `{ who, ...moves2d act(...).at(t) }` (pose, pose2, mix, lean, dy, tilt, crouch, turn, gest, bodyRot, stance, lookX, faceOver, glove, over all pass through to `drawKiritoHoodie`).
Defaults per `who` (set by cast2d, override with opts):
| who | default outfit | gloves | other defaults |
|---|---|---|---|
| kirito | hoodie (as approved) | none; `gloves: true` → `glove: '#7748cc'` (the rig's drawGlove2d) | `bottom: 'pants'` |
| dex | `fight` | red `#c0141f` (fight, gym), drawn by cast2d in place of the hand | `build: 'regular'`, height 1.03 |
| sparring_partner | `spar` | royal blue `#2a55d0` | `outfit: 'street'` = no gloves |
| nana | cardigan | none | height 0.76, `lean: 0.1`; `hearingAids`, `wristWrap` |
| referee, doctor, cornerman, dex_father, dex_friend (n), old_boxer (n), fan (seed) | their one outfit | none | `dex_father`: phone in hand (`phoneHand: false` to drop it) |
Moving hand props: `opts.over = props2d.broom() / rope() / cane() / envelope()` (lead's `props2d.js`). Still props, close-ups: `cast_props.js` `drawProp` or `opts.hold`.

## Characters
| who | silhouette + accent | outfits | ages | state |
|---|---|---|---|---|
| kirito | approved design (unchanged) | hoodie | 13, 15–17, 18 via `age` | ages + face specials `wrap`, `bandaged`, `tears` done |
| dex | spiky swept-back quiff, broad build; RED | fight, street, gym | 13, 18 | done |
| nana | tiny (0.76 of an adult), slight stoop, grey perm with a bun, round gold glasses on a cord; TEAL cardigan | cardigan; `hearingAids: true` (ch. 1, 9+), `wristWrap: true` (ch. 10+) | 76–81 (one look) | done |
| referee | bald dome with a grey horseshoe, big grey moustache, black bow tie; PALE BLUE shirt | shirt; `fingers` for the count | ~50 | done |
| doctor | long white coat to the knee, stethoscope, glasses; WHITE | coat, surgery (green scrubs, cap, mask) | ~50 | done |
| old_boxer n1–4 | one hat/hair each (navy cap, bald + white beard, white headband, tweed flat cap); faded mustard / white / maroon / olive | gym | ~76 | done |
| cornerman | backward black cap, red towel on the shoulder; BLACK with a red stripe | corner | ~40 | done |
| dex_father | long camel overcoat, red tie, slicked hair, phone in hand; CAMEL | coat | ~48 | done |
| dex_friend n1–2 | 1 cap + LIME windbreaker; 2 curly hair + MUSTARD tee | street | 13, older | done |
| sparring_partner | padded headgear; ROYAL BLUE headgear and gloves | spar, street | 20 | done |
| crowd | a dark mass of stick fans, phones up, flashes; palette avoids the hero accents | `lib/crowd2d.js` modes cheer, frozen, shock, stand, seated; `fan` = one fan as a full figure | — | done |

## Props (`lib/cast_props.js`, sheet `sheet_cast_props.js`)
`drawProp(g, name, x, y, s, o)`: coin (face / tilt / edge), wrap (strip / roll / knot), rope_handle + `skipRope(g, handA, handB, phase, s)` with `skipRopeFront(phase)` for layering, belt, radio, cane, broom, envelope (`open`), penlight (`on`), clipboard (`form`: 20/40 CLEARED), rosin_box (`dust`), powder_packet (`pour`), mouthguard, bandage_roll, earbud, pad.
In a hand: `drawCast(..., { hold: { R: 'coin', L: ['envelope', { open: true, at: [0, 0.48], scale: 1 }] } })` — drawn upright on screen, under the fingers. Focus pads: `pads: true` (or 'L' / 'R'). Kirito's boxing gloves: `{ who: 'kirito', gloves: true }` (purple #7748cc, his accent — approved by the user); `wristWrap` for a black band.
Set pieces (heavy bag, stool, bell, eye chart, line cart, sign) belong to bx-sets.

Props are built to the hero-glove bar (`hero_one_inch.js`): real construction (`cast_refs.md`), warm key, cool bounce, rim pass (`rig_detail.lit`, `o.light:false` turns it off), glints, wear. On a cut-out card leave out painted cones and clouds (`penlight beam:false`, `rosin_box dust:0`) and put them on an overlay card.

## Notes for chunk sessions
- **Light like the reference**: `drawCast(..., { light: true })` or `setCastLight(true)` once per scene: warm hard rim toward the key (upper left by default, `ang`), cool bounce, falloff. Off by default. Do not stack it with `castCard`/`set_kit.person` rims. Contact shadows: `rig_detail.contact`. Sheets are now on a dark lit stage (`cast_sheet.stageBg`).
- Dex (fight) and anyone with `costume.shoe: 'boot'` wear high-top boxing boots.
- **Maximum detail** (docs/STYLE.md): every costume has real-garment details (references: `cast_refs.md`); the rig's detail layer `lib/rig_detail.js` is on by default (`detail: false` turns it off, e.g. for tiny far figures if they shimmer).
- **Anger = a clean zigzag mouth on every character** (user's rule, docs/STYLE.md): `parseFace` turns `rage` eyes and any `teeth` / `snarl` into `zigzag` (kirito2d draws teeth/snarl as the zigzag too). New characters keep their angry face on `zigzag`. Sheet: `sheet_cast_angry.js`.
- **Overhead shots** (c01_s020, c11_s014, c11_s015, c12_s023, c12_s026f–g, c12_s029–031): never tilt the camera over standing cards past 45° (docs/STYLE.md). For a true top-down view draw the characters with `lib/cast_top.js` `drawCastTop` on the floor art (lying: `lie_back`, `lie_front`; standing tiny in `arena_wide`: `stand`, `guard`, `punch`, `walk`).
- `lib/cast_card.js` `castCard(E, opts, {sM, ppm, pos, rim})`: a cast member as a lit card (rim presets `RIM.top` for the arena) with a contact shadow; `P.set(opts)` redraws.
- Crowd: far rows are painted soft (depth blur) and veiled by haze, with a warm rim from the ring lights and phone light on faces (`soft:false`, `haze:false`, `spill:false`). `drawCrowd` draws the whole stand on one canvas (rows far to near); for parallax put 2–3 `crowdCard`s at different depths with different seeds. `mode: 'frozen'` for the c01 freeze, `'shock'` for c12_s026g, `'stand'` for c12_s030. Phone flashes are seeded by time, so a re-render is identical.
- Poses come from the rig (`pose`), so the boxing verbs from bx-moves apply to every character once merged.
- Gloves: characters with a `gloves` outfit draw boxing gloves in place of hands automatically.
