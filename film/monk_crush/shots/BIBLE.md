# Shot bible: "What If You Became a Monk but Your Crush Followed You?"

Every shot designer uses these names so the whole film fits together. A name not listed here or in `engine3/library.yml` is allowed only when nothing listed fits; write it in snake_case, and the lint will list it as NEW.
Source of truth: `film/monk_crush/script.md` (v3, 12 chunks, 1,833 spoken words, voiced: 11:01 of speech). Shot ids come from `shot_table.py skeleton` (`cNN_sMMM`). Keep the order; you may fold a spoken sentence into the ACTION shot that pictures it (move the text into that shot's `lines`, delete the spoken entry) and split an ACTION into `part:` shots.
Engine: `proto/web3d/` (3D cel, ink outlines). Craft and cast rules: `proto/web3d/STUDIO417.md`: every role on screen, even for one shot, is a full original build at Kirito's finish.

## 0. Pace and tone
- **Action plays under the voice (user, 2026-12-16).** Wordless beats are rare and 2 s or less. Every ACTION in the script is a picture for the neighbouring spoken lines: lay its key poses under the next 1–3 spoken shots. Keep pure wordless only where the gag lands in silence: `c01_s017` (the cold-open freeze), `c04_s018` (her hand in the air), `c09_s033` (bump and birds), `c10_s015` (he crumbles to dust).
- **Genre: anime romantic comedy, PG for teens.** The hero is painfully proper; the comedy is the misunderstanding, never his intent. No nudity, no fan-service angles, no camera on bodies: in the waterfall gag the camera stays at chest height on his face and the rice-ball shorts read in one wide shot; in the floor slip he is a push-up one hand-width above her with the mop bucket between them, no contact; the duck pyjamas are fully covering.
- **Slaps are pure cartoon:** a handprint that blooms and fades, cheeks that puff like buns for one shot; no tears, no pain acting. By the next shot it is gone (like the bump).
- Reference pace: median shot 2.0 s, mean 2.8 s. Film target about 11–11.5 min.

## 1. The film's visual rules

### Anime comedy layer (2D stickers over the 3D frame)
The film's look = the channel's 3D cel world + flat anime reaction stickers drawn in ink and flat colour, popping in on 2 frames and out on 2. One sticker per character at a time, max two on screen. Names for `fx:`:
| fx | look | use |
|---|---|---|
| `sweat_drop` | a big pale-blue teardrop on the back of the head or temple, slides 10 cm | embarrassment, awkward silence |
| `anger_vein` | the red cross-shaped vein mark that throbs twice | Yuna angry; never on Kirito |
| `blush_glow` | **Kirito is black-skinned:** the blush is two glowing red-pink ovals on the cheeks with soft bloom, plus three short diagonal lines; on Yuna, a pink wash over the cheeks and nose | every time he thinks of her; it is the film's colour signal |
| `steam_ears` | two white steam jets from the sides of the head with a kettle whistle | peak embarrassment |
| `soul_out` | a small white translucent ghost with his face floats out of his open mouth to the rafters, wobbling | mortification (`c01_s012`, `c10_s021`, `c10_s047`) |
| `bw_crack` | the frame (or only his face) turns black and white and a glass crack runs across it | shock (`c09_s053`, `c10_s047`) |
| `crumble` | he turns to grey stone and crumbles into dust that blows away | `c10_s015` |
| `twinkle_star` | after a flight, a tiny star glints in the sky with a "ting" | `c09_s032`, `c09_s019` |
| `bump_birds` | a cartoon bump rises like a loaf; three tiny birds circle it | `c09_s033` only; gone next shot |
| `heart_eyes` | pupils become pink hearts for 6 frames | `c04_s013` |
| `pink_sparkles` | pink sparkle-and-petal background melt (shoujo frame), soft vignette | love-at-first-sight beats; it **glitches out** at the temple door (`c07_s004`) |
| `speed_lines` | radial or horizontal ink lines | sprints, flights, slaps |
| `impact_frame` | 2–3 frames inverted black-and-white silhouette with radial lines | slaps, bonks, collisions |
| `dust_ghost` | a dust cloud shaped like him hangs where he stood | after each escape (`c04_s016`, `c10_s027`) |
| `chibi` | (optional) 1–2 s super-deformed versions of the pair | only if a shot needs it; ask the lead first |

### Tags over Kirito's head (game-style labels, part of the world)
- **`pill_tag` "VOW · DAY N"**: a small red rounded pill with white monospace text, floating 20 cm above his head in the temple. It ticks up and **snaps back to 0 with a little bounce at every slap or blush**. It reads "VOW · DAY 0" in the cold open (`c01_s001`) and the final morning (`c12_s001`). In chunks 9–11 it shows small numbers (1, 2, 0, 3, 0…), never more than 9.
- **`nickname_tag`**: a white label with black text, like a game name plate, above the pill: "BROTHER KIRITO" (`c09_s022`) → "BROTHER SUSPICIOUS" (`c09_s035`) → "BROTHER SHAMELESS" (`c09_s050`, flips like a train departure board) → back to "BROTHER KIRITO" (`c12_s019`).
- **`caption_bar`**: a thin top bar, white text on a dark strip (the genre's top caption): "DAY 90 · SLAPS TODAY: 41" (`c10_s043`), "SLAPS THIS WEEK" (`c05_s011`). Max four uses.
- Counters elsewhere are in the world: chalk tally on the beam "4,812" (`c01_s012`), chalk tally on the bus-stop wall "47" (`c03_s020`), the wall calendar "312" (`c05_s016`), numbers carved on the steps (`c06_s016`), the chalk ruler between the noses (`c08_s013`).

### Colour and light by place
- **City (chunks 2–5):** blue-grey rain, wet asphalt reflections, sodium street light; the ramen shop is warm steam yellow.
- **Childhood flat (chunk 2):** warm yellow lamp; cooler after the father leaves.
- **Grandpa's bonsai house (chunks 2, 6, 12):** soft green morning, paper screens, wind chimes.
- **Temple (chunks 1, 7–12):** dawn gold and incense haze in the hall, cool mountain mist outside, warm lanterns at night. Something always moves: incense smoke, mist, leaves, the cat's tail.
- **Sad beats:** `purple_grade` (desaturated purple, the genre's sad grade): the shelter `c10_s060`, the 110 quiet days `c11_s001`, the father on the steps `c11_s009` (fading to gold at `c11_s015`).
- **Flashbacks:** `sepia` + VHS lines (`c11_s018`, the final dissolve `c12_s028`).

## 2. Visual anchors (plant → payoff; keep the same framing and sound)
1. **The slap hand.** Kirito's right hand. Every slap: 2-frame strike, `impact_frame`, handprint bloom, the pill tag snaps to 0. **Payoff:** the hand rises and stops one inch from the cheek (`c01_s017` freeze) → `c12_s006` it rises the same way, the same framing, and **goes back to his lap**. `c12_s034` a faint handprint still glows on his cheek.
2. **Her hand in the air.** `c04_s018` Yuna alone in the rain, hand stretched after him (wide, static, plastic bag tumbleweed) → `c10_s027` again in the courtyard ("Again?"), same pose, same framing → `c12_s017` she holds out the same hand and **he takes it**.
3. **"Where are you going?"** Her phone text (`c04_s001`, the screen reads "where are you going"), her line `c04_s016`, his line `c12_s012`.
4. **The cold-open frame** (`c01_s001`, `c01_s012`, `c01_s017`) is repeated shot for shot in `c12_s001`–`c12_s006`: copy set, size, camera, lens and light; only her packed bag is new.
5. **The abbot's scroll.** A long paper scroll and a brush; he writes after every misunderstanding (`c07_s013`, `c09_s035`, `c09_s040`, `c09_s060`) → `c11_s025` it unrolls across the floor: the list of what Kirito did for her.
6. **The face under grandpa's thumb** on the hand-drawn map (`c06_s011`) = young grandma, who opens the door in the sepia flashback (`c11_s018`) with a picnic basket.
7. **The thousand steps.** Stone stairs, white numbers carved on every tenth step (`c06_s016`); `c07_s001` step 1,000; the cable car passes the stairs (`c07_s022`, `c11_s009` empty); the father climbs (`c11_s009`); the walk down (`c12_s028`) dissolves into the sepia photo of young grandpa and grandma on the same steps (the photo first seen in `c06_s008`, grandpa alone).
8. **The comb.** The father's comb (`c02_s001`) is left behind (`c02_s014`), sits untouched in a drawer (`c02_s021`) and match-cuts into the scrubbing brush (`c02_s024`).
9. **The takeaway bag** with the ramen shop logo and a stapled receipt: drops at her feet (`c04_s016`, `c04_s018`), she returns it at the temple door (`c07_s008`), the receipt leads her (`c07_s018`).
10. **One bowl.** Grandma Mori's single udon bowl (`c08_s010`) → at the end she sets one bowl and two pairs of chopsticks (`c12_s019`). Forty bowls on the shelf behind her, always.
11. **Brother Tofu's letter.** `c10_s007` found → `c10_s013` taken back → `c12_s019` he gives it to Grandma Mori.
12. **Notebooks with cat doodles** (nine): `c04_s009` → her line "Nobody ever picked up all nine notebooks before" (`c10_s060`).

## 3. Channel devices (`docs/SIGNATURES.md`)
| # | device (`fx:`) | shots | note |
|---|---|---|---|
| 1 | cold-open freeze (`freeze`) | `c01_s017` | pink duotone freeze on the hug and the stopped hand. **No title** (user 2026-12-16). |
| 2 | time-jump rewind (`rewind`) | `c01_s019` → `c02_s001` | VHS rewind; the card "FOURTEEN YEARS EARLIER" is in-world: written on the VHS tape label. Also a short VHS-line flashback in `c11_s018` (sepia, "FIFTY YEARS EARLIER" on the tape label). |
| 3 | sticker fact (`sticker_fact`) | Wegner `c05_s007` area ("5 MINUTES · 1 WHITE BEAR"), Dutton & Aron `c10_s048` area ("HALF CALLED · 1 IN 8"), Darwin `c11_s025` area ("1872 · DARWIN") | the pink star-print plaster with one big number, caption ≤ 6 words; small source caption bottom-left. Put it on the shot whose line states the fact. |
| 4 | number odometer (`odometer`, Kirito purple) | 4,812 (`c01_s012`) · 11,000 bowls (`c03` "eleven thousand bowls") · 47 (`c03_s020`) · 312 (`c05_s016`) · 1,000 steps (`c06_s016`) · 30 candles (`c09_s001`) · 6 hours (`c09_s009`) · 41 (`c10_s043`) | 8 uses |
| 5 | explanations | Wegner's lab in white chalk lines on the ramen-shop wall (`c05_s007`); the bridge study as a white `blueprint` overlay on the rope bridge (two bridges, a phone, "½" vs "⅛") | no control room in this film |
| 6 | action editing set (`impact_frame`, `swoosh`, `speed_lines`, `hold_after_impact`, `reaction_insert`, `crowd_payoff`) | every slap, bonk, flight, the collision `c04_s005`, the noodle snap `c08_s019`, the bridge plank `c10_s057` | `reaction_insert` on the monks (`c08_s013`, `c09_s040`, `c10_s043`); `crowd_payoff` = all residents peeking from the gate (`c12_s012`, `c12_s017`) |
| 7 | premise subscribe gag | `c08` "Subscribe. Brother Tofu will tell everyone in four minutes anyway." and the last line `c12` | middle: Brother Tofu already jogging off with a grin; end: Kirito covers the lens with his palm (handprint motif) |
| 8 | closing turn to camera + `end_card` | `c12_s034` | he turns and looks into the lens on the question to the viewer, faint handprint glowing; then the fixed end card |

## 4. Sets (`set:`)
| set | look |
|---|---|
| `temple_hall` | long meditation hall: dark polished wood floor, straw mats in rows, thick round pillars, paper screens, incense burners, a low altar with a small **stone statue of an old sage** (generic, no real religious figure), rafters with a chalk tally on one beam; dawn light in long shafts |
| `temple_gate` | massive wooden gate with dragon carvings, heavy iron rings, at the top of the stairs; step 1,000 carved "1000" |
| `temple_courtyard` | gravel raked in lines, a **great bronze bell** in a wooden frame, a maple dropping red leaves, a stone lantern, laundry line on one side, the dining hall and corridors around |
| `temple_corridor` | long wooden corridor, sliding paper doors (shoji) with numbered rooms, lanterns; Yuna's room behind one door (futon, rubber duck on the shelf) |
| `temple_dining` | long low table, cushions, a shelf with **forty bowls** behind Grandma Mori's serving spot, a rice cooker steaming, lanterns |
| `temple_kitchen_window` | (only if needed for the robe/laundry beat) |
| `waterfall_pool` | a tall waterfall into a round pool, wet black rocks, chalk note "1,000 L / s" on a rock, a river running off downhill |
| `rope_bridge` | rope bridge with missing planks over a gorge two hundred metres deep, white river below, storm, lightning; a small wooden shelter on the far side |
| `thousand_steps` | endless stone staircase up a misty mountain, white numbers every ten steps, pines, crows, a distant waterfall; the **red cable car** on a cable beside it |
| `city_crossing` | crowded crossing in light rain, umbrellas, crossing beeper, wet reflections, shop signs (no real brands) |
| `ramen_shop` | small ramen shop: steam, a sink with a mountain of bowls, the chef (`chef`), back door to an alley |
| `bus_stop`, `classroom_hall`, `street_lamp` | the three escape panels (`c03_s016`); the chalk tally wall at the bus stop |
| `cafe_groupdate` | bright café, a table of six, menus, a wall clock that spins |
| `library`, `bus_interior`, `kirito_room` | the white-bear montage (`c05_s011`, `c05_s016`): his small room with a wall calendar |
| `childhood_flat` | small flat, warm yellow lamp, mirror, cereal table, coat hooks, front door; night hallway |
| `grandpa_house` | tiny old house with a bonsai garden, porch, low table, a drawer with the comb and the photo, paper screens, wind chimes |

## 5. Characters (`who:`)
All characters: original builds at Kirito's finish (STUDIO417), distinct silhouette in greyscale, one colour accent, a signature gesture. Anger = clean zigzag mouth plus `anger_vein`.

| name | look | voice / acting |
|---|---|---|
| `kirito` | the approved design (black skin, round bald head, white lightning mark); **slim**, 19; costumes §5.1 | Smrtymcfly voice: calm, polite, too formal. Painfully upright posture; sprints away in a straight line; the slap hand |
| `little_kirito` | Kirito at five: same head and lightning mark, rounder, tiny purple hoodie | Little Dude II. Spoon in mouth, nods slowly; the two-eyed wink |
| `yuna` | **original design**: black-skinned like the channel's cast, a high ponytail with a **yellow hair tie** (her accent; matches the yellow raincoat at the crossing), big expressive eyes; city: yellow raincoat, notebooks; temple: grey work apron over a simple dark top and trousers, bamboo broom; night: duck pyjamas, green face mask, pink curlers (`c09_s026`); `c10_s031` his robe, sleeves past her hands | Kathie voice: deadpan, teasing, warm underneath. Signature: the perfectly blank receptionist face and bow; anger vein; afraid of thunder |
| `father` | tall, shiny shirt open one button (not a bare chest), three gold chains, a hair wave and a comb, sunglasses; 60 in chunk 11: same clothes, hair wave flattened, chains dull | Yelsin voice: smooth peacock; tired and quiet at sixty. Game-show-host arms |
| `father_girlfriend` | five women in a row with cakes (`c02_s006`), seeded colours | silent |
| `grandpa` | small, bald, eyebrows like white clouds, cardigan, wooden prayer beads (until he gives them away), tiny bonsai scissors | Hansi voice: warm, sly; winks at the bonsai |
| `young_grandpa` | sepia: young, shaved head, grey robe, ears go red | silent |
| `young_grandma` | sepia: young woman with a picnic basket, the face from the map | silent |
| `abbot_sora` | tiny old monk, long white beard to the belt, round glasses, grey robe with a dark sash, the **scroll and brush** always | Barry voice: calm, dry. Writes without looking up |
| `grandma_mori` | round small cook, white headscarf, apron with rice stains, ladle; a matchmaker's sly smile | Kassandra voice. Hums; "We're short of bowls today." |
| `brother_tofu` | round, rosy, quick little feet, always holding a snack; lantern at night | Christian voice: jolly. Jogs off to spread every secret |
| `brother_stone` | huge silent monk, square head, very expressive **eyebrows** (his only acting) | no voice; his first word "finally" is narrated (`c12_s019`: mouth opens) |
| `pip` | nine-year-old novice, shaved head, oversized robe, gap tooth, curious eyes | Teddy Twinkle voice. Stands on his cushion to speak |
| `monk_extra` | the other monks (eleven in all with Tofu, Stone and the abbot): seeded faces, heights and ages, grey robes | crowd reactions: stop chewing, turn heads |
| `haru` | Kirito's friend: spiky hair, phone always up, hoodie in orange (accent) | Valf voice: sarcastic |
| `ben` | Kirito's friend: huge, gentle, beanie | Don Kim voice: calm |
| `chef` | ramen chef: headband, towel on the shoulder, ladle | silent; points to grandpa's address on a napkin (`c07_s018`) |
| `girl_busstop`, `girl_class`, `girl_glove`, `cafe_girl` (×3) | city girls of the escape gags, seeded, everyday clothes | silent |
| `commuter` | crossing and bus extras with umbrellas | crowd |
| `temple_cat` | a fat orange cat with a bent tail; always sits where it is most awkward (between them, on her lap, on the shelter bench) | meows |
| `birds` | sparrow on the windowsill, crows on the steps, pigeon, the three cartoon birds of the bump | — |

### 5.1 Kirito: costume by place (user, 2026-12-16)
| costume (`outfit:`) | shots | what |
|---|---|---|
| `hoodie_small` | `c02_s001`–`c02_s021` (little Kirito) | tiny purple hoodie |
| `hoodie` | chunk 3–6 city and home, `c04`, `c05`, `c06_s001`–`c06_s011` | the approved purple hoodie |
| `ramen_apron` | `c02_s024`, `c03_s001`–`c03_s009`, `c05_s001`–`c05_s004` | white kitchen apron over the hoodie, paper cap |
| `novice_robe` | `c06_s016` to the end (temple) | grey novice robe, rope belt, grandpa's wooden prayer beads on the wrist |
| `sleep_robe` | night in the temple (`c09_s064`, `c10_s023`, `c10_s040`) | plain light sleeping robe |
| `robe_soaked` | waterfall (`c09_s009`) | the robe soaked; then the rice-ball shorts (wide, PG) |
**Body:** slim the whole film. Never bulky.

## 6. Shared verbs (`do:`) and new fx
Use library verbs as they are (`stand`, `walk`, `turn`, `talk`, `point`, `reach`, `kneel`, `sit`, `nod`, `smile`, `laugh`, `stare`, `flinch`, `slip`, `run_away`, `hold_hands`, `phone`, `catch_wrist`, `get_up`, `fall_flat`, `lie_in_bed`).
New for this film:
- `meditate` cross-legged, hands in the lap, eyes shut, tiny breathing; `meditate_twitch` the eyelid twitches
- `self_slap` the 2-frame slap to his own cheek (right hand), head snaps 15°, settles
- `slap_other` Yuna's slap; target `fly_back` (an arc through a wall or across a yard, a twinkle)
- `sprint_away` spin on one heel and sprint, speed lines, dust ghost
- `gather_fast` superhuman-speed pickup and stacking (notebooks)
- `bow`, `bow_receptionist` (Yuna's blank bow), `wave`, `wave_back_wrong` (wave turns into fixing his hair)
- `close_door`, `open_door`, `slide_shoji`
- `sweep_broom`, `mop_floor`, `carry_bucket`, `hang_laundry`
- `chopsticks_eat`, `noodle_pull` (two characters pull one noodle), `bite_through`, `fall_back_cushion` (legs in the air)
- `write_scroll` (the abbot), `unroll_scroll`
- `blow_candles` one long breath; `catch_chopsticks` (pebble caught without looking)
- `sit_waterfall` still under falling water; `stand_up_polite`
- `walk_blind` arms out, blindfold
- `push_up_hover` the floor-slip freeze above her (no contact)
- `kneel_fix_sandal`, `look_binoculars`, `catch_apron_face`
- `tickle_feather`, `sneeze`, `hold_still_trembling`
- `leap_into_arms` / `catch_carry` (the thunder jump)
- `read_letter_glow`, `turn_to_stone`
- `read_aloud_standing` (Pip on his cushion)
- `hug_from_behind`, `hand_rise_stop` (the stopped slap), `hand_to_lap`
- `cross_rope_bridge` (shaking), `catch_wrist_hang` (hold her over the drop)
- `rehearse_pumpkin` (kneeling, talking to a pumpkin)
- `climb_steps_gasping`, `sit_steps`, `turn_chain` (the father's chain in his fingers)
- `wink_smooth` (father), `wink_both_eyes` (little Kirito)
- `ruffle_hair`, `press_palm_glass`
- `point_napkin` (chef), `sip_juicebox` (Yuna in the cable car)
- `spin_top` (spins from the slap), `peek_gate` (residents)
- `look_lens` (the closing turn), `cover_lens_palm` (optional end gag)
New fx (besides §1): `freeze`, `rewind`, `sepia`, `purple_grade`, `chalk_text`, `chalk_ruler`, `pill_tag`, `nickname_tag`, `caption_bar`, `phone_banner` (voice message UI, her phone text), `flash` (lightning, camera flash), `rain`, `petals`, `leaves`, `mist`, `steam`.

## 7. Music (`music:`) and sfx naming
Cues (change only on a story turn):
- `temple_calm` low shakuhachi-like flute + soft bell (cold open, temple daytime)
- `comedy_pizzicato` plucked strings for gags (chunks 3, 8, 9, 10)
- `peacock_sax` the father's cheesy sax (chunk 2, his entrance in chunk 11 as a sad slow version `peacock_sax_slow`)
- `rain_city` light rain piano (chunk 4)
- `love_choir` the "aaah" choir sting (love at first sight; cut by a record scratch at the temple door)
- `white_bear` ticking xylophone (chunk 5)
- `training_drums` taiko-like drums (training, `c09_s001`–`c09_s012`)
- `storm` thunder bed, no melody (the bridge)
- `quiet_days` sparse purple piano (`c11_s001`–`c11_s015`)
- `sepia_memory` old music-box waltz (the flashback)
- `finale_warm` warm strings and flute building to the walk down (`c12_s010` on)
SFX names in snake_case: `slap_cartoon`, `bonk`, `whoosh`, `kettle_whistle`, `record_scratch`, `bell_temple_deep`, `bong_bronze`, `paper_tear`, `shoji_slide`, `tweet_birds`, `sparkle_ting`, `ghost_whoo`, `glass_crack`, `crumble_wind`, `phone_chime`, `send_whoosh`, `thunder`, `rope_creak`, `plank_snap`, `cable_hum`, `odometer_tick`, `sticker_slap`, `vhs_whirr`, `cicada`, `heartbeat`, `crows`, `rain`.

## 8. Notes for the lead and the user
- **Yuna's design is new:** build her first (cast study with Kirito, STUDIO417) and show the user before animating; ask whether her accent colour (yellow) is right.
- **The anime sticker layer is new to the engine** (sweat drop, vein, blush glow, steam, soul, crack, bump and birds, twinkle, hearts, sparkles): build it once as a shared 2D overlay kit in `proto/web3d/` (fx test scene first).
- **Kirito's blush on black skin** must read on a phone at a glance: test `blush_glow` in the first cast study.
- **Religion:** keep the temple generic and respectful: no real deity, no real scripture text on screen (the sutra scroll shows abstract brush strokes), no mockery of the monks' practice; the comedy is Kirito's.
