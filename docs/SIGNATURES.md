# Channel signatures: the devices in every film (user, 2026-12-11)

Every Possiblo film uses **all** of the channel devices below, so the channel is recognisable from any frame. A film may add **one** special device of its own when the topic asks for it (the sonar in the blindfold fight film, the touch count in the absorb film). The special device is a bonus, never a replacement for the channel set.

## Channel devices (always)
| # | Device | How | Where in the film |
|---|---|---|---|
| 1 | **Cold-open freeze** | The most absurd frame of the climax, frozen for a beat. **No title (user, 2026-12-16: "не упоминай название, чтобы не мешать зрителям"):** no spoken title question and no title text on screen | 0:00–0:45, once |
| 2 | **Time-jump rewind** | VHS rewind (scan lines, frames run backwards, a tape whirr), then a card like "11 YEARS EARLIER" | after the cold open, and at any later jump |
| 3 | **Sticker fact** | Freeze 0.6 s; a pink star-print plaster (Kirito's cheek plaster) slaps onto the frame at an angle with one big number and a caption of at most 6 words; it peels off on exit. Sound: a sticker slap. On screen ≥ 1.5 s. Every number is a verified `FACT:` line. A small source caption may sit bottom-left. | every `FACT:` line |
| 4 | **Number odometer** | Big spoken numbers (weights, temperatures, counts) roll up in Kirito's purple like an odometer next to the thing they measure, with a tick sound | 4–10 times per film, on the "stat line" beats |
| 5 | **Explanations** | Control room in the head for the brain, reflexes and decisions; blueprint, thermal camera and paper flap at most twice each (`docs/INNER_VIEW.md`) | as the script needs |
| 6 | **Action editing set** | Speed insert, reaction insert, 2-frame strike + swoosh, impact frame, hold after impact, plank flight, crowd payoff, static camera (`docs/MOTION_RULES.md` §4) | every action scene |
| 7 | **Premise subscribe gag** | One line tied to the film's premise, once in the middle and once at the end (`skills/possiblo-script-style/references/devices.md` §9) | middle and end |
| 8 | **Closing turn to camera** | On the question to the viewer, Kirito turns and looks into the lens; then the fixed end card (channel name, "WHAT IF…", next film) | the last 10 s |

## A film's special device (sometimes)
- Only when the topic gives a natural one (a sense, a power, a count). Write it in the film's `shots/BIBLE.md` as "Special device", with its growth curve over the film.
- Ask the user before the first build of a new special device.
- Past and current: sonar (the blindfold fight film), touch count (`film/absorb_touch/`).

## Rules
- The shot designer places the channel devices in the shot tables (`fx:` names: `title_stamp`, `rewind`, `sticker_fact`, `odometer`, `control_room`, `blueprint`, `thermal`, `paper_flap`, `end_card`, plus the action set). The lint lists them as NEW until the engine has them; build them once in the studio (`engines/descent/studio/fx/`) and reuse them in every film.
- Never two inner views in a row; always cut back to the real world for the payoff.
