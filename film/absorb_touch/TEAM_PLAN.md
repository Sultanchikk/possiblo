# Team plan: 4 sessions (lead + 3 helpers), 2026-12-11

Read `docs/TEAM.md` (roles, who writes where), `film/absorb_touch/shots/BIBLE.md` (names, the power's rules, looks), `docs/SIGNATURES.md` (channel devices) and `proto/web3d/README.md` + `LESSONS.md` (the engine). Quality bar: `CLAUDE.md`. The NEW build list: `python3 skills/possiblo-script-style/scripts/shot_table.py lint film/absorb_touch/script.md film/absorb_touch/shots`.

Every helper builds its items as standalone test scenes in `proto/web3d/scenes/` (named below), renders stills, fixes, and pushes to its own branch. Core changes (`core/engine.js`) are requests to the lead (`docs/requests/<branch>.md`). The lead merges into `main` and builds the chunks.

| Session | Branch | Builds (most used first) | Test scene files |
|---|---|---|---|
| **lead** (this session) | `main` (via the session branch) | merges, core requests, Kirito's material look (brass, steel, glass, diamond, tungsten, concrete, meteorite iron, rubber, ice, wood; the marks; gloves), then chunk scenes `scenes/c01.js` … | `scenes/k_materials.js`, `scenes/c01.js` |
| **helper 1: sets** | `bx-sets` | `forge` (×86: anvil, forge fire, bellows, water barrel, sky-iron hammer on a nail, chalk tally, cellar trapdoor; night/dawn variants), `forge_exterior`, `forge_cellar`, `mountain_town_night` (×49: road down from the volcano, roofs, rain, lava glow), `river_bridge` (×40), `volcano_crater` | `scenes/set_forge.js`, `scenes/set_town_night.js`, `scenes/set_river.js` |
| **helper 2: cast** | `bx-cast` | `lilia` (ages 3 and 14, ponytail, yellow raincoat, gloves), `bram` (74, bald, apron, rope forearms), `vey` (concrete-and-scrap statue, human eyes, grows), `lava_giant` (30 m, crust over magma, cools to basalt), `townsfolk`, `mother`, `father`, `child`, `priest`, `plumber`; verbs `hold_hands`, `count`, `hammer`, `pump_bellows`, `quench`, `catch_wrist`, `climb`, `stagger`, `step_over` | `scenes/cast_lineup.js`, `scenes/cast_giant.js` |
| **helper 3: devices + small sets** | `bx-fx` | channel devices from `docs/SIGNATURES.md`: `touch_count` (×44, the film's special device), `sticker_fact`, `odometer`, `title_stamp`, `rewind`, `end_card`, `blueprint`, `thermal`, the action set (`impact_frame`, `speed_insert`, `reaction_insert`, `swoosh`, `hold_after_impact`, `plank_flight`); then small sets `apartment_home`, `garage_night`, `town_square`, `school_corridor`, `lake_day` | `scenes/fx_devices.js`, `scenes/set_home.js` |

## Order
1. Lead pushes the script, voices, shot tables and this plan to `main` (needs the user's OK).
2. The user opens 3 cloud sessions with the prompts below.
3. Helpers push test stills as they go; the lead reviews, merges, and starts chunk 1 as soon as `forge`, `mountain_town_night`, `lilia`, `vey`, `lava_giant` and `touch_count` exist.

## Prompts for the user to paste (one per new cloud session)
- «ты bx-sets. Фильм: film/CURRENT.md. Твоя задача: film/absorb_touch/TEAM_PLAN.md, строка helper 1.»
- «ты bx-cast. Фильм: film/CURRENT.md. Твоя задача: film/absorb_touch/TEAM_PLAN.md, строка helper 2.»
- «ты bx-fx. Фильм: film/CURRENT.md. Твоя задача: film/absorb_touch/TEAM_PLAN.md, строка helper 3.»
