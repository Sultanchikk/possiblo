# Shot bible: "What If You Boxed Blindfolded for 5 Years?"

Every shot designer uses these names so the whole film fits together. A name not listed here, or in `engine3/library.yml`, is allowed only when nothing listed fits. Write it in snake_case, and the lint will list it as NEW.

## Sets (`set:`)
| name | what | light |
|---|---|---|
| `arena_ring` | the title-fight ring: ropes, canvas, steel ring steps; 8,000 seats in the dark | hard white top light on the ring, a dark crowd, phone flashes |
| `arena_wide` | the whole arena from above or from the back rows | the ring as a white island in the dark |
| `arena_corner` | Kirito's corner: stool, bucket, steel step; Nana behind the ropes | top light, Nana half in shadow |
| `gym_exterior` | narrow brick building; a laundromat glows below; the "NANA'S BOXING" sign | warm laundromat light, cool evening sky, steam from a vent |
| `gym_nana` | small old gym: ring, heavy bag on a chain, a radio on the windowsill, old posters, a dusty framed photo | evening: warm bulbs; night: one bulb plus street light through the window; day: cool window light |
| `school_field` | school sports field at dusk, a line-marking cart, white lines | low orange sun, long shadows |
| `hospital_room` | a bed, a plastic chair, a calendar on the wall, a window | flat cool daylight |
| `home_bedroom` | a dark room, a strip of light under the door | almost black, one warm strip |
| `classroom` | desks, a door, an empty desk by the door | cool fluorescent |
| `street_rain` | a night street and an alley, rain, a wet wall | sodium orange street lamps, wet reflections |
| `gym_city` | a big, bright modern gym across town | cold, even white |
| `operating_room` | an operating theatre, then recovery | green-white, sterile |
| `doctor_office` | an eye chart, a penlight, a plant, a red fire extinguisher, a doorway | soft daylight |

## Characters (`who:`)
| name | look |
|---|---|
| `kirito` | the approved hoodie design. **Ages:** set `age` to the age the script gives, shot by shot. Three looks are built: 13 (smaller, rounder; Chunks 2–5), 15–17 (the 18 rig, slightly smaller; Chunks 5–9) and 18 (the fight). **Eyes:** bandages in Chunks 3–4 (in Chunk 4 the wrap goes on over them) and again in Chunk 10. Black wrap only, with no bandages, from Chunk 5 until Chunk 10. Mark it in `face`, e.g. `face: wrap, grim`. |
| `nana` | tiny grandmother: cardigan, glasses on a cord, a hearing aid in each ear (from Chunk 9 on, and in Chunk 1); a black wrap on her wrist from Chunk 10 on |
| `dex` | the rival: red gloves at every age, sharp haircut; `age: 13` in Chunk 2 |
| `dex_father` | landlord: good coat, phone always in hand |
| `dex_friend` | two friends; use `dex_friend` with `n: 2` |
| `doctor`, `referee`, `sparring_partner`, `cornerman` | one look each |
| `old_boxer` | the four old members; use `n:` |
| `crowd` | arena crowd as a mass, not individuals |
| `promoter`, `police_officer`, `courier` | minor; `passer` in costume is fine |
| `passer` | background people (engine library) |

## Shared new verbs (`do:`): use these names when they fit
- **Boxing:** `guard`, `jab`, `hook`, `right_hand`, `slip`, `duck`, `roll_under`, `counter`, `knockdown`, `get_up`, `fall_flat`, `spar`, `hold_pads`, `hit_bag`, `skip_rope`, `bounce`
- **Senses:** `listen`, `click_tongue`, `tilt_head`, `flinch`, `squint`, `open_eyes`, `shut_eyes`
- **Coin:** `drop_coin`, `point_at_sound`, `stop_coin_foot`, `pocket_coin`, `tap_palm`
- **Wrap:** `tie_wrap`, `untie_wrap`, `wind_wrap_hand`
- **Everyday:** `sweep`, `lie_in_bed`, `pull_blanket`, `sit_stool`, `walk_cane`, `run_away`, `laugh`, `film_phone`, `hold_envelope`, `read_chart`, `wipe_glass`, `throw_powder`
- **Medical:** `unwind_bandage`, `shine_penlight`
- **Plain:** `cry`, `smile`, `stare`, `breathe_in`, `still` (for a person who holds still on purpose: it is still an action)

## Faces (`face:`)
**Anger is a clean zigzag mouth on every character (user rule, docs/STYLE.md): write `rage, frown, zigzag`; never `teeth` or `snarl`.** Use library names: `normal`, `happy`, `blink`, `rage`, `closed` for eyes; `level`, `frown`, `raised`, `sad` for brows; and the mouths. Add the film's specials only when needed: `wrap` (eyes covered), `bandaged`, `tears`.

## Look rules for this film
- **Kirito from below:** camera at knee height or lower in the fight and on his big beats. Dex and the landlord are shot level or from above.
- **Flashbacks** (Chunks 2–9) are warmer and softer; the fight is hard white against black.
- **Nana's face is never shown sharp and close until Chunk 13.** Before that, frame her from behind, out of focus, in profile, or as her hands. This includes the young Nana in the wall photo: keep it small, dusty and unreadable until Chunk 13.
- **Sound beats get an extreme close-up of the source:** the coin, a nostril, a glove crease, a shoe.
- **Every silent scene is split into its shots** (`part:` ids such as `c05_s007a`, `c05_s007b`).
- **Use the reference pace:** a new shot every 1.5–3 s; slower only in Chunks 3, 10 and 13.
