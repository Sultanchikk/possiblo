# Chunk 7 — The battle (12:30–15:45): shot list (draft for approval)

Chunk length **183 s (5488 frames at 30 fps)**, 80 shots, mean shot 2.3 s. The script estimated 3:15; the voice (narration 72 s + dialogue 21 s) plus the silent scenes fit in 3:03.
Built from the script's 44-row list, split to the shot standard. Times in the table are **chunk-local seconds** (0.0 = film 12:30); voice cues are given as a frame inside the shot.

## Voice: line timings (cut ranges, seconds inside the source file)

Measured with ffmpeg `silencedetect` (noise −40 dB, d 0.25 s). There is no speech recognition in the cloud, so phrases are matched by order, pause and word count (206 words in 60.4 s, 3.4 words/s; each run's duration fits its word count).

**Phrase count check: does not match.** The script has 20 NARRATOR paragraphs in Chunk 7. `n9.mp3` holds only the first **16** (it ends on "He didn't sound sorry." at 60.45 s). The last 4 (the lab: "You always wondered…", "Now you know.", "Toa and the three others…", "None of them lasted long.") are at the **start of `n10_ending.mp3`, 0.00–11.50 s**: 6 runs there whose durations fit those 4 paragraphs exactly, and the Chunk 8 text starts at 12.00 s ("Helix kept your father's laptop."). I use that range (N17–N20) and leave the rest of n10 to c8; see `docs/requests/c7.md`.

| ID | File | Cut (s) | Text | Shot / frame |
|---|---|---|---|---|
| N1a | n9 | 0.00–1.89 | Two hundred and eighty years. | s13 f8 |
| N1b | n9 | 2.33–5.38 | He spent the last forty seconds of them on four of his men. | s13 f68 |
| N1c | n9 | 5.73–7.55 | And the last ten on you. | s14 f6 |
| N2 | n9 | 8.14–10.67 | A Helix exosuit punches with two tons. | s17 f6 |
| N3 | n9 | 11.02–16.59 | At the bottom of the trench, the water pressed on you with eight tons. Per square inch. For a year. | s19 f4 → s20 |
| N4 | n9 | 17.12–18.21 | You don't turn around. | s22 f4 |
| N5 | n9 | 18.56–20.42 | Twenty-five rifles open fire. | s28 f8 |
| N6a | n9 | 20.70–23.26 | Bullets fired into water stop within about a meter. | s32 f4 |
| N6b | n9 | 23.53–24.85 | Water is that heavy. | s33 f2 |
| N7 | n9 | 25.11–27.37 | You have lived inside eleven kilometers of it. | s34 f4 |
| N8 | n9 | 27.88–31.07 | Helix lowers its boats to fish the wounded warriors out of the sea. | s35 f6 |
| N9 | n9 | 31.42–34.61 | Sound travels about four times faster in water than in air. | s37 f10 |
| N10a | n9 | 35.08–36.68 | You taught Biscuit two commands. | s44 f8 |
| N10b | n9 | 36.95–38.29 | Fetch, and protect. | s44 f62 |
| N11 | n9 | 38.57–39.94 | Today, it does both. (one inner pause) | s45 f36 |
| N12a | n9 | 40.41–42.72 | The flagship's captain does the only thing left. | s51 f4 |
| N12b | n9 | 42.98–43.78 | Full speed. | s52 f2 |
| N13 | n9 | 44.10–46.77 | The flagship weighs eleven thousand tons. | s55 f6 |
| N14 | n9 | 47.12–51.55 | Every day for three years, you ran through wet concrete with an anchor on your back. | s56 f6 |
| N15a | n9 | 51.90–53.15 | The engines push forward. | s63 f15 |
| N15b | n9 | 53.40–54.79 | The ship goes backwards. | s63 f60 |
| N16a | n9 | 55.23–56.37 | You remember his face. | s67 f6 |
| N16b | n9 | 56.79–57.33 | You were ten. | s67 f46 |
| N16c | n9 | 57.76–58.66 | He said sorry. | s68 f4 |
| N16d | n9 | 59.04–60.45 | He didn't sound sorry. | s68 f42 |
| N17 | n10_ending | 0.00–3.73 | You always wondered how a man with three years to live lasted ten. | s76 f6 |
| N18 | n10_ending | 4.27–4.85 | Now you know. | s77 f6 |
| N19 | n10_ending | 5.30–9.92 | Toa and the three others kept him alive. A little of their blood, every month. | s78 f6 |
| N20 | n10_ending | 10.35–11.50 | None of them lasted long. | s79 f6 |

Dialogue: the pre-cut clips from `film/lines/` (chunk 7 rows of `film/lines/INDEX.md`), not re-cut. The source range is kept for the lip-sync envelopes.

| ID | Clip | Source range (s) | Dur | Text | Shot / frame |
|---|---|---|---|---|---|
| D1 | `lines/nalu_20.mp3` | nalu 65.96–68.50 | 2.55 | You… You're supposed to be at the bottom. | s06 f8 |
| D2 | `lines/kirito_04.mp3` | kirito 8.40–15.39 | 6.99 | I know. Sorry I'm so late. Everything's going to be okay now. | s07 f6 (runs into s08) |
| D3 | `lines/nalu_21.mp3` | nalu 70.00–72.16 | 2.17 | Don't be sorry. You were right to come. | s09 f6 |
| D4 | `lines/nalu_22.mp3` | nalu 73.54–75.25 | 1.71 | There's nothing left I can teach you. | s10 f6 |
| D5 | `lines/kai_04.mp3` | kai 19.52–20.11 | 0.59 | You came. | s49 f12 |
| D6 | `lines/kirito_05.mp3` | kirito 16.31–18.43 | 2.12 | Of course I came. Get the others out. | s50 f4 |
| D7 | `lines/guard_03.mp3` | guard 6.59–10.37 | 3.78 | Kid… come on. I was just following orders. | s70 f6 |
| D8 | `lines/kirito_06.mp3` | kirito 19.37–20.13 | 0.76 | I was ten. | s71 f8 |

## Light per scene
| Scene | Shots | Light |
|---|---|---|
| A. Nalu's death | s01–s16 | Night storm; warm sodium deck lamps from behind (orange rim on wet skin), cool blue rain fill; fire from the crater flickers warm on the left |
| B. Exosuit | s17–s27 | Same deck; sparks and the impact flash are the only white; yellow suits pop against the blue |
| C. Rifles, underwater calm | s28–s34 | Orange muzzle flashes light the rain from above; under water: calm cold blue, light from the surface, searchlight beams |
| D. Boats, Biscuit, squid | s35–s45 | Storm grey-blue sea; white lightning backlight on the breach; deep black below with a faint blue for the eyes |
| E. Chain, cages | s46–s50 | Deck lamps warm, rain cool; red cage-row warning lamps |
| F. Ship pull | s51–s64 | Bridge: green-white console glow on the captain and CEO; under water: dim green-blue, white churn from the propellers above |
| G. The guard | s65–s73 | Deck lamps behind Kirito (he is a silhouette with a warm rim); orange muzzle flashes on his face |
| H. PROJECT 300 lab | s74–s80 | Cold white fluorescent overhead, blue-white, no warm source at all; a slight flicker |

## Shots
Camera height: **low** = knee height or lower. Lens: **wide** ≈ 24–28 mm, **long** ≈ 85–135 mm. Battle direction (script) applies to every row: low angles on Kirito, anticipation holds, impact frames (`post/impact.py`), slow-mo ramps, rain rings, a silence beat after each big moment. No eye glow.
**Brows:** level (kind) in scene A and the lab (H); the angry brows from c6 s28 come back from s19 to s73.

| # | Time (s) | Frames | Size, camera, lens | Action, focus | Camera move | Small motion | Sound |
|---|---|---|---|---|---|---|---|
| s01 | 0.0–2.2 | 66 | Extreme wide, high angle over the deck through rain; wide lens | Smoke rolls off the hook crater. Kirito walks out of it toward the rail where Nalu lies under the dead net. Exosuits and guards small and frozen at the edges | Slow push-in | Rain, smoke, fire flicker | Rain, fire crackle, distant alarm |
| s02 | 2.2–3.4 | 36 | Ground level on the deck plates, long lens | His bare feet stop beside Nalu's reaching hand. Hand sharp, feet soft behind | Static | Rain splashes on the plates and knuckles | Rain on steel, one footstep |
| s03 | 3.4–5.2 | 54 | Low angle (knee height), medium, wide lens | He kneels and lifts the edge of the net with two fingers. Last blue arcs die on the mesh | Slow crane down with him | Sparks dying, rain | Last electric crackle, then quiet |
| s04 | 5.2–6.5 | 40 | Wide from outside the rail, level with the deck | He flicks the net: it sails over the rail and drops into the sea | Static, tiny drift | Net spinning, spray | Net clatter on the rail, splash below |
| s05 | 6.5–8.1 | 48 | Close two-shot, low (deck level), long lens | He turns Nalu over and holds his head off the deck. Nalu's chest moves, barely | Slow push-in | Rain on both faces, a blink | Rain, one shallow breath |
| s06 | 8.1–11.1 | 90 | Close on Nalu over Kirito's shoulder, long lens | Nalu opens his eyes and finds him. Nalu sharp | Very slow push-in | Rain, lips tremble | D1 at f8 |
| s07 | 11.1–15.1 | 120 | Close on Kirito, low (from Nalu's eye line), long lens; level brows | He answers, quiet, rain on his face. Deck lamps bokeh behind | Static | Rain, drip from the chin | D2 at f6 (first half: “I know. Sorry I'm so late.”) |
| s08 | 15.1–18.6 | 105 | Close on Nalu, Kirito's voice continues off screen | Nalu listens; the corner of his mouth lifts | Very slow push-in | A blink, rain | D2 continues (“Everything's going to be okay now.”), ends ~f95 |
| s09 | 18.6–21.3 | 80 | Close on Nalu, a bit tighter | He shakes his head a little | Static | Rain | D3 at f6 |
| s10 | 21.3–23.6 | 70 | Extreme close on Nalu's face | His eyes stay on Kirito | Static | A blink | D4 at f6 |
| s11 | 23.6–25.3 | 50 | Insert: Nalu's finger on Kirito's chest, long lens | Two taps with one finger, like that night in the cave. Finger and wet skin sharp | Static | Rain on the knuckles | Two soft taps |
| s12 | 25.3–27.0 | 50 | Insert, same framing | The hand stays, then slides down out of frame | Slight tilt down with the hand | Rain | One long breath out, then nothing |
| s13 | 27.0–32.6 | 170 | Top-down on Nalu's face, long lens | His eyes stay open on the sky. Rain falls into them | Very slow push-in | Raindrops hitting the face | Rain only. N1a at f8, N1b at f68 |
| s14 | 32.6–35.0 | 70 | Close on Kirito, low, long lens | He does not move. Level brows | Static | Rain, a drip | N1c at f6 |
| s15 | 35.0–37.0 | 60 | Close on Kirito's hand over Nalu's face | He closes Nalu's eyes with his palm | Static | Rain | Rain only |
| s16 | 37.0–39.5 | 75 | Low angle (knee height) behind him, wide lens | He stands up. Out of the smoke behind, three yellow exosuits stomp toward him, small at first | Slow crane up with him | Steam from the suit joints, rain | Hydraulics, heavy steps |
| s17 | 39.5–42.5 | 90 | Wide, slightly high, wide lens | An exosuit rears behind his back and swings a hydraulic fist with everything it has: smear frames on the arm | Static, then shake on the swing | Rain, steam | Whoosh. N2 at f6 |
| s18 | 42.5–43.3 | 24 | Wide, same angle | Impact: 2 inverted frames, white flash, a ring of rain blown out. Kirito does not move | Shake | Rain ring | Clang + 40 Hz thump |
| s19 | 43.3–46.6 | 100 | Close on his face, low, long lens; frowning brows from here (anger) | He does not even blink. Rain bounces off his shoulder | Static | Rain, one drip | N3 at f4 (“…eight tons.”) |
| s20 | 46.6–49.6 | 90 | Medium, low, chalk inside the shot | Chalk draws a one-inch square on his shoulder, an arrow “8 t” pressing down, then “× 365 days” | Slow push-in | Chalk drawing on, rain | N3 continues (“Per square inch. For a year.”) |
| s21 | 49.6–51.1 | 45 | Insert: the suit's elbow, long lens | The elbow folds backwards; sparks; hydraulic fluid sprays. Screws, seams, the HELIX stencil sharp | Static | Sparks, spray | Metal snap, hiss |
| s22 | 51.1–52.6 | 45 | Close on the back of his head and shoulders, low | He stays still with his back to the suit | Static | Rain, steam behind | N4 at f4 |
| s23 | 52.6–53.3 | 20 | Crash zoom on his eyes | Eyes narrow a little | Crash zoom in 6 frames | Rain | Heartbeat |
| s24 | 53.3–54.9 | 50 | Close, low, long lens | He turns around slowly | Slow arc | Rain | Rain, hydraulic whine |
| s25 | 54.9–56.7 | 54 | Close on knuckle and chest plate; anticipation 8 frames still, slow-mo 10% | Knuckle tap on the suit's chest: impact frames, flash, ring | Static, shake on the hit | Rain hangs, then drops in slow-mo | Silence, heartbeat, then the hit |
| s26 | 56.7–58.7 | 60 | Wide, snap to 150% | The pilot pops out of the back hatch like toast and flies in a long arc over the rail | Pan with the arc | Rain, spray | Pop, a distant splash |
| s27 | 58.7–59.7 | 30 | Wide, silence beat | The empty suit topples over slowly | Static | Rain | Rain only (1 s) |
| s28 | 59.7–62.2 | 75 | High angle from the upper walkway, wide lens | 25 rifles rise along the rail; Kirito small on the deck below | Slow push-in | Rain, lamp halos | Rifles cocking. N5 at f8 |
| s29 | 62.2–64.2 | 60 | From above, slow-mo | Muzzle flashes light the rain orange. He steps backwards off the deck edge, arms loose, falling, bullets streaking past | Tilt down with him | Lit raindrops, tracers | Gunfire |
| s30 | 64.2–65.4 | 36 | Side, water level | He hits the water on his back in slow-mo, bullet streaks follow | Static | Splash, rain | Splash, then muffled |
| s31 | 65.4–67.9 | 75 | Underwater, close, blue, total calm | Bullets slow and sink around his face like coins. Chalk: “~1 m” bracket on the bullet trails | Very slow push-in | Bubbles, sinking bullets turning | Muffled pings |
| s32 | 67.9–70.8 | 85 | Extreme close on his fingers | He plucks one bullet out of the water between two fingers. Rifling marks on the bullet sharp | Static | Bubbles | N6a at f4 |
| s33 | 70.8–72.8 | 60 | Close on his face, bullet in the foreground | He looks at it | Slow push-in | Bubbles | N6b at f2 |
| s34 | 72.8–75.4 | 80 | Wide, from below him, looking up | He hangs in the blue; hulls and searchlights on the surface above | Slow drift | Silt, light beams | N7 at f4 |
| s35 | 75.4–78.9 | 105 | Wide on the sea, high angle through rain | Speedboats roar out from the ships toward the warriors in the water, hooks and nets on poles | Slow pan with the boats | Wakes, rain | Engines. N8 at f6 |
| s36 | 78.9–80.4 | 45 | Medium, high angle | A guard hooks a wounded warrior's arm with a pole | Static | Spray, rain | Shouting, engine idle |
| s37 | 80.4–84.1 | 110 | Underwater, close, low | Two fingers in his mouth, he whistles. Chalk: “AIR 343 m/s” short arrow, “WATER 1,480 m/s” long arrow | Slow push-in | Bubbles from the whistle | Whistle, deep ring. N9 at f10 |
| s38 | 84.1–85.6 | 45 | Wide, looking down | A visible ring ripples down into the black | Static | The ring, silt | Deep ring fading |
| s39 | 85.6–87.6 | 60 | Hold on black water | Two huge eyes open far below | Static | Silt | Silence, one heartbeat |
| s40 | 87.6–88.9 | 40 | Underwater, wide, looking up | A huge shape rises at the boat hulls | Static | Bubbles | Rising rumble |
| s41 | 88.9–91.4 | 75 | Wide, slow-mo, lightning behind | Biscuit breaches under the first boat and lifts it 10 m in the air; it flips, silhouetted against lightning. Impact frames on the hit | Tilt up | Spray sheets, rain | Shark wash, engine chokes, thunder |
| s42 | 91.4–92.4 | 30 | Medium, from above | Crew tumbling out in mid-air, small | Static | Rain, spray | Men yelling |
| s43 | 92.4–93.9 | 45 | Wide | The second boat is nudged and rolls | Static | Wake | Hull bang, yells |
| s44 | 93.9–97.8 | 115 | High angle | Biscuit circles the warriors in the water, a slow living wall, fin out | Slow crane down | Fin wake, rain | N10a at f8, N10b at f62 |
| s45 | 97.8–100.6 | 85 | Medium, comic beat | The giant squid wraps a third boat and politely puts it on its roof | Static | Tentacles, drips | Squid “plop” at f22. N11 at f36 |
| s46 | 100.6–102.6 | 60 | Low angle up the anchor chain | Kirito climbs hand over hand | Slow tilt up | Rain, water off the chain | Chain clank |
| s47 | 102.6–103.6 | 30 | Insert: his hand closes on a link | The link bends under his fingers | Static | Drips | Metal creak |
| s48 | 103.6–108.6 | 150 | One continuous tracking shot along the cages, low | He walks without slowing, rips a door off with each step and tosses it over his shoulder; warriors pour out behind him | Track sideways with him | Rain, doors spinning | Metal tearing on each step |
| s49 | 108.6–110.1 | 45 | Close on Kai climbing out, slightly high | Kai looks up at him, blood at the lip | Static | Rain | D5 at f12 |
| s50 | 110.1–112.6 | 75 | Low on Kirito | He answers and nods to the other cages | Static | Rain | D6 at f4 |
| s51 | 112.6–115.3 | 80 | Wide on the flagship bridge from outside, through rain | The captain behind the glass | Slow push-in | Wipers, rain | Wind. N12a at f4 |
| s52 | 115.3–116.5 | 36 | Close on the throttle | The captain slams it forward | Static, shake | Vibration | N12b at f2, engine roar |
| s53 | 116.5–118.1 | 50 | Wide from the stern, high | Water churns white; the ship starts to move | Static | Churn | Propellers |
| s54 | 118.1–119.9 | 54 | Side, slow-mo | Kirito jumps from the bow and dives | Pan | Rain, spray | Wind, splash |
| s55 | 119.9–123.1 | 95 | Underwater, wide, low | He grabs the anchor chain and plants his feet on a reef 40 m down, chain over his shoulder | Slow push-in | Silt, bubbles | N13 at f6 |
| s56 | 123.1–128.1 | 150 | Medium, low, chalk inside the shot | He leans into the chain. Chalk: an anchor drawn on his back and “3 YEARS” | Slow push-in | Chalk drawing on, silt | N14 at f6 |
| s57 | 128.1–129.1 | 30 | Medium on the chain, anticipation 8 frames still | The chain snaps tight: impact frames | Static, then shake | Everything hangs | Silence, heartbeat, then the snap |
| s58 | 129.1–131.1 | 60 | Above water, wide | The ship stops dead; the crew grab the rails | Shake | Rain, spray | Chain groan, engines over-revving |
| s59 | 131.1–132.6 | 45 | Close on the CEO on the bridge | He grips the rail; coffee slides off the console | Static | Coffee spilling | Glass rattle |
| s60 | 132.6–133.9 | 40 | Underwater, looking up at the stern | The propellers churn white | Static | Bubbles | Propellers screaming, muffled |
| s61 | 133.9–135.4 | 45 | Close on his feet | His feet sink into the rock; cracks run out | Static | Silt bursts | Rock crunch |
| s62 | 135.4–137.4 | 60 | Close on his face, calm, low | He pulls | Very slow push-in | Silt | Full theme |
| s63 | 137.4–142.4 | 150 | Above water, wide, the most epic shot | The ship slides backwards, stern first, toward the reef | Slow crane up | Rain, wake reversing | Long metal moan. N15a at f15, N15b at f60 |
| s64 | 142.4–143.4 | 30 | Wide, silence beat | Only rain over the stopped ship | Static | Rain | Rain only (1 s) |
| s65 | 143.4–144.9 | 45 | Low, at the rail | Kirito climbs back aboard | Static | Water pouring off him | Drips, rain |
| s66 | 144.9–146.4 | 45 | High angle on the guard from Chunk 3 | He aims and fires point-blank | Static | Muzzle flash, shell casings | Gunfire |
| s67 | 146.4–148.9 | 75 | Low on Kirito | He keeps walking at the same pace; flashes on his face | Slow push-in (he walks into the lens) | Flashes, rain | Gunfire. N16a at f6, N16b at f46 |
| s68 | 148.9–151.9 | 90 | Close on the guard, high | Sweat, wide eyes; the rifle clicks empty | Static | Smoke from the barrel | N16c at f4, N16d at f42. Clicks |
| s69 | 151.9–153.3 | 40 | Low on Kirito, one step away | He looks down at him | Static | Rain | Rain |
| s70 | 153.3–157.4 | 125 | High on the guard, small | He talks fast | Static | Rain, trembling hands | D7 at f6 |
| s71 | 157.4–158.9 | 45 | Low on Kirito | Two words | Static | Rain | D8 at f8 |
| s72 | 158.9–160.6 | 50 | Slow-mo insert | One flick: the barrel bends into a U | Static | Rain hangs | Metal bend |
| s73 | 160.6–163.1 | 75 | Wide, silence beat | The guard looks at it and sits down on the deck | Static | Rain | Rain only |
| s74 | 163.1–164.8 | 50 | Below deck, close, low | Kirito pushes open a steel door marked PROJECT 300 | Static | Cold mist from the gap | Door hiss |
| s75 | 164.8–167.3 | 75 | Wide, cold white lab | Four empty glass tanks with tubes into a chair with leather straps | Slow push-in | Fluorescent flicker | Fridge hum |
| s76 | 167.3–171.4 | 125 | Insert, slow track | A tray of used syringes, each labelled with a date | Slow track | Tube light flicker | N17 at f6 |
| s77 | 171.4–172.9 | 45 | Close on Kirito, low, cold light; level brows | He understands | Static | A blink | N18 at f6 |
| s78 | 172.9–177.9 | 150 | Slow push-in on the wall | Four photos with numbers instead of names | Slow push-in | Paper corner moves in the vent air | N19 at f6 |
| s79 | 177.9–179.9 | 60 | Insert on the first photo | A ten-year-old boy missing a front tooth. A date. DECEASED | Static | Vent air | N20 at f6 |
| s80 | 179.9–182.9 | 90 | Extreme close | His fingers rest on Toa's photo, then slide off slowly. Fingertips last | Static | Fingers moving | Ship creaking, nothing else |

## Assets
- **I own nothing shared.** Chunk-only sets go in `lib/c7/`: the anchor chain and bow, the reef 40 m down, the bridge interior with the throttle, the PROJECT 300 lab (tanks, chair, syringe tray, photo wall), the bent rifle, bullets in water.
- **From other chunks:**
  - `lib/fleet.js` (c6, on branch c6, not merged yet): exosuit, cages, guards with rifles, the net, speedboats, deck dressing.
  - `lib/tribe.js` (c3, on branch c3, not merged yet): Nalu, Kai, warriors; Toa's face for the photo.
  - `lib/creatures.js` (c4): Biscuit and the giant squid. **Not built yet.**
  - `lib/ceo.js` (c2): the CEO on the bridge (s59). **Not built yet.**
  - Kirito adult: `lib/kirito.js` (exists).
- Until an asset lands on `main`, the shot uses a clearly marked `// PLACEHOLDER until lib/<asset>.js lands`, listed in `STATUS.md`. I start with shots that need no missing asset: the lab (H), the underwater shots (C), the chain and reef (F).
- **Music:** there is no music in `sfx_library/`. Drums and a synth drone from `drum/` for the build and the ship-pull theme.

## Questions for the user
1. **The flagship.** c6 proposes "flagship = the hook platform". But in c7 the flagship sails: captain, throttle, propellers, it is dragged backwards. A platform on legs cannot do that. My proposal: the flagship is a **separate big ship moored alongside the platform**; the Nalu scene stays on the platform deck as in c6, the cages, the captain and the pull are on the ship. Kirito crosses over in s46 (he climbs its anchor chain).
2. **Narration for the lab** is in `n10_ending.mp3` 0–11.5 s, not in n9. OK to take it from there (c8 starts n10 at 12.0 s)?
3. Length **3:03** instead of 3:15. OK?
