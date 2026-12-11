# Shot bible: "What If You Could Absorb Any Material You Touch?"

Every shot designer uses these names so the whole film fits together. A name not listed here, or in `engine3/library.yml`, is allowed only when nothing listed fits. Write it in snake_case, and the lint will list it as NEW.

## The power, as the camera sees it (the film's rules; never break them)
- **Touch = three seconds of bare contact.** The change starts at the contact point and spreads along the body in about a second, carrying the material's own grain (brass shine, steel brushed lines, diamond facets, tungsten dull grey, concrete pores, meteorite iron's silvery crosshatch). The eyes take the material too. Clothes keep their own colour (the hoodie stays purple, user 2026-12-11): only skin turns.
- **Coming back:** bare human skin held for three seconds. Skin colour flows back out from the hand that is held.
- **The marks (the cost):** every material leaves one small permanent piece. Keep them consistent shot to shot: brass freckle on the left wrist (from age 6); at 17 a glass nail (left index), a rubber knuckle, a bark patch on the left elbow; after chunk 5 three new marks, one per rung: a palm-sized brushed-steel patch on the left shoulder (steel), a diamond chip glinting in the left eyebrow (diamond), a grey tungsten stripe down the ribs (tungsten); in chunk 1 (flash-forward) and from chunk 10 on: the whole left shoulder steel (the patch spread in round one), two glass fingers on the left hand (index and middle: the glass spread from the index nail); from chunk 11 on: a silver-black crack line down the right forearm. **The right palm is always plain skin.**
- **Motion (user 2026-12-11):** logical, physically real, like the reference: no bouncing in calm moments (`CALM = 1`), real jumps, sitting and lying; faces react to every line and action. Full rule: `docs/MOTION_RULES.md` §2c.
- **Gloves (user 2026-12-11):** his white cartoon hands ARE the gloves (white, five fingers, a short cuff); under them a dark hand like his head, with nails. Engine: `setBare(ch, 'L'|'R', bool)`; pose fields `cL/cR` (curl), `ixL/ixR` (index straight), `prL/prR` (palm down), `wfL/wfR` (wrist flex). A touch is always the bare index fingertip. Worn from age 6. In chunk 9 Kirito hangs his **left** glove on Bram's nail; from then on only the right glove. In chunk 12 he takes the right one off. In chunk 13 no gloves.
- **Take vs become (Vey):** if you keep holding on, you take the whole object and grow. Only Vey does this.

## Channel devices (every film, `docs/SIGNATURES.md`)
Place all of them: `title_stamp` on the cold-open freeze (c01), `rewind` before the "ELEVEN YEARS EARLIER" card, `sticker_fact` on every FACT line, `odometer` on the big stat numbers (1,200°, 180 kg, 540 kg, 1,300 kg, 3,422°, 147 materials, 214 evenings), `blueprint`/`thermal` as below, the action editing set in chunks 10–11, `end_card` after Kirito turns to camera on "what would you touch first?".

## Special device of this film (approved by the user 2026-12-11): the touch count
At every transformation: hard cut to an extreme close-up of the contact point; three ticks, each lights one third of a thin ring around the fingertip in Kirito's purple ("1 · 2 · 3", the ring fills like a clock), the world's sound drops to a hum; on "3" the material's grain floods out from the contact point along the skin, then cut back to the wide shot. Early in the film it is slow and clumsy; by chunk 11 it is a single 0.5 s snap. When Lilia brings him back, the same ring fills in **her** colour (warm yellow) around their joined hands. Use fx `touch_count` (NEW) for it.
Explanations of materials (melting points, hardness, density) use the **blueprint** look (white lines on blue grid paper with the number) at most twice, and the **thermal** look once (round one, steel heating up).

## Sets (`set:`)
| name | what | light |
|---|---|---|
| `mountain_town_night` | a small mountain town: one main road down from the volcano, roofs, a river with one stone bridge, the volcano above | red lava glow from above, rain, wet asphalt reflections |
| `volcano_crater` | the crater and the upper slope; magma, smoke | orange from below, black sky |
| `river_bridge` | the river at the bottom of town, the stone bridge, the riverbank; later the black basalt hill in the river | night: lava red and steam; chunk 13: soft sunrise |
| `apartment_home` | the family's small apartment: brass door handle, kettle, TV with cartoons, a drawer, the hall | warm morning sun through the window |
| `garage_night` | the family garage: a bulb, shelves, a workbench, the roof, the driveway outside | one buzzing warm bulb; day variants on the driveway: hot July sun |
| `lake_day` | a lake, a wooden jetty | bright summer day |
| `school_corridor` | lockers, students, doors | cool fluorescent |
| `forge_exterior` | narrow street at dusk, the stone forge, orange door, sparking chimney, sign "BRAM. IRON." | dusk blue + orange door glow |
| `forge` | inside: anvil, forge fire, bellows, water barrel, the sky-iron hammer on a nail above the anvil, chalk tally on the wall, a cellar trapdoor, window | orange fire light, deep shadows; night: embers only; dawn: cold grey through the broken door |
| `forge_cellar` | stone cellar under the forge with pickle jars | a shaft of light from the broken floor above |
| `town_square` | market day, stalls, the stone fountain | grey daylight |
| `blueprint` | blue grid paper explanation card | flat |

## Characters (`who:`)
| name | look |
|---|---|
| `kirito` | the approved hoodie design, purple hoodie, **no head band, real eyes** (engine: `K_BAND = false; K_BLIND = false;`, user 2026-12-11). **Ages:** set `age`: 6 (chunk 2), 17 (all else). White gloves (see the glove rule). Material state in `face` or `note`: e.g. `state: brass`. Always list his visible marks for his age (see above) in `note` for close shots. |
| `lilia` | his sister, three years younger: age 3 in chunk 2 (pajamas), 14 after. Ponytail, yellow raincoat in chunks 10–12. White gloves like his (her own: yellow cuff), worn in public; she pulls one off every time she brings him back (chunks 2, 3, 5, 10, 12) and puts it back on after. In chunk 13 no gloves. Carries the notebook "MATERIALS TRIED". |
| `bram` | the blacksmith: small, old (74), bald, leather apron, forearms like ropes, a burn-scarred left hand. Never smiles fully. |
| `vey` | 19; a walking statue of cracked grey concrete patched with scrap steel and glass, long dark coat; only his eyes are human (brown, wet). Grows when he "takes" things (3 m after the fountain, 4 m at the forge). From chunk 9: `lava_giant`. Chunk 12 end: human, thin, a concrete patch left on his collarbone. |
| `lava_giant` | Vey as 30 m of molten rock: black crust cracking over orange magma, his human eyes small near the top of the head. Cools to black glassy basalt in the river. |
| `mother`, `father` | Kirito's parents, one look each (chunk 2) |
| `doctor`, `priest` | chunk 2 only, one look each |
| `townsfolk` | background people in the town (use `n:`) |
| `child` | a small child (chunks 6 and 13) |
| `passer` | background people (engine library) |

## Shared new verbs (`do:`): use these names when they fit
- **Power:** `touch` (bare fingertips to an object, held), `transform` (the change spreads), `revert` (back to skin), `take` (Vey grows by holding on), `pull_glove_off`, `pull_glove_on`, `hold_hands`, `count` (Lilia counting, fingers up)
- **Forge:** `hammer`, `pump_bellows`, `quench` (dip hot metal in the barrel), `heat_in_forge`, `write_chalk`
- **Material comedy:** `bounce`, `stretch`, `float`, `sink_into_floor`, `crash_through_floor`, `steam`
- **Fight:** `charge`, `shoulder_ram`, `punch_ground`, `stagger`, `step_over`, `swing_fist`, `roll_clear`, `climb`, `catch_wrist`
- **Everyday:** `walk`, `run_away`, `kneel`, `sit`, `lie_in_bed`, `write_notebook`, `open_door`, `slam_door`, `pick_up`, `drop`, `look_up`, `stare`, `cry`, `smile`, `laugh`, `nod`, `still`
- Use library verbs as they are: `stand`, `walk`, `turn`, `talk`, `point`, `reach`, `fist`, `flinch`, `breathe_in`, `kneel`, `get_up`, `fall_flat`, `stare`.

## Faces (`face:`)
**Anger is a clean zigzag mouth on every character (user rule, docs/STYLE.md): write `rage, frown, zigzag`; never `teeth` or `snarl`.** Library names: `normal`, `happy`, `blink`, `rage`, `closed` for eyes; `level`, `frown`, `raised`, `sad` for brows. Specials for this film: `metal_eyes` (eyes taken by a material), `tears`.

## Look rules for this film
- **Palette:** Kirito purple; Lilia warm yellow; Bram forge orange; Vey cold grey and later lava orange-red. Flashbacks to age 6 are warm and soft.
- **Lava is the brightest thing in every night shot.** Rain always falls in chunks 1, 10–12; every hot surface steams in it.
- **Scale:** the giant is 30 m; show it with a person or a roof in frame, camera low.
- **Hands:** this film is about hands; every touch gets an insert. The joined hands (Lilia + Kirito, later + Vey) are the payoff image of chunk 12: frame the chain of three hands clearly.
- **Bram's face** is shot level and close; he never looks impressed. His death is off screen (the window light goes out).
- **Every silent scene is split into its shots** (`part:` ids such as `c02_s004a`).
- **Use the reference pace:** a new shot every 1.5–3 s; slower only in chunks 8, 12 and 13.
- **User note (2026-12-11): sets and staging must be cool and gripping ("залипательно").** Bold angles (low, over-the-shoulder, top-down), live detail in every set (steam, sparks, rain, birds, flicker), physical comedy, strong reveals, impact inserts, reaction close-ups.
