# Chunk 8 — Ending (15:45–17:15): shot list

Quiet, warm, light coming back into the film. **42 shots, about 1:32** (2,775 frames at 30 fps).
Times below are chunk-local (0.0 = first frame of c8). Shot length median ≈ 2.0 s; the montage cuts every ~1.5 s.

## Voice track (measured)

### Narration: `film/Trench_TTS/n10_ending.mp3` (54.28 s)
Measured with `silencedetect` (−35 dB, 0.25 s) and checked word by word with an offline recogniser (pocketsphinx).

**Finding:** the first 11.8 s of `n10_ending.mp3` are NOT chunk 8. They are the last four narrator lines of chunk 7 (PROJECT 300 lab, script lines 989–997): "You always wondered how a man with three years to live lasted ten. / Now you know. / Toa and the three others kept him alive. A little of their blood, every month. / None of them lasted long." `n9.mp3` ends at "He didn't sound sorry." Reported to c7 and lead in `docs/requests/c8.md`. Chunk 8 uses only 12.00–54.28.

Phrase count: **12 narrator lines in the script = 12 phrases in 12.00–54.28** ✔.

| N | Script line | Source range (s) | Dur | Placed at (chunk s) | Shot |
|---|---|---|---|---|---|
| N1 | Helix kept your father's laptop. Evidence is easier to keep than to destroy. | 12.00–16.25 | 4.25 | 10.0 | s07–s09 |
| N2 | The ship has a satellite link. | 16.76–18.16 | 1.40 | 14.8 | s10 |
| N3 | Ten years late, the upload finishes. | 18.58–20.60 | 2.02 | 19.6 | s13 |
| N4 | By sunrise, eleven countries are reading it. | 20.91–23.29 | 2.38 | 22.0 | s14–s15 |
| N5 | By noon, Helix shares are worth less than the coffee on its bridge. | 23.63–27.09 | 3.46 | 24.8 | s16–s17 |
| N6 | He wanted three hundred years. Without their blood, he has a few months. He'll spend them in a cell. | 27.51–33.03 | 5.52 | 28.7 | s18–s20 |
| N7 | Ten years. He never once said he was proud of you. He didn't have to. | 33.55–37.85 | 4.30 | 54.4 | s29–s30 |
| N8 | You haven't seen the sun since you were ten. | 38.34–40.25 | 1.91 | 59.2 | s31 |
| N9 | It's brighter than you remembered. You promised to show it to Toa. | 40.71–43.93 | 3.22 | 61.5 | s32–s33 |
| N10 | You could stay. Everyone up here would want a man who can stop a ship with one hand. | 44.39–48.47 | 4.08 | 68.8 | s37–s38 |
| N11 | But there's a six-year-old down there who still can't punch a rock. | 48.86–51.81 | 2.95 | 73.3 | s38–s39 |
| N12 | So, would you have gone back down? | 52.26–54.28 | 2.02 | 87.5 | s43 |

### Dialogue: already-cut clips (`film/lines/INDEX.md`, chunk 8 rows)
| Clip | Who | Source (`Trench_TTS/<who>.mp3`) range (s) | Dur | Text | Placed at | Shot |
|---|---|---|---|---|---|---|
| `ceo_05.mp3` | CEO | 24.78–29.15 | 4.37 | Okay. Okay. Everyone has a price. Just name it. | 3.2 | s03–s04 |
| `kirito_07.mp3` | Kirito | 21.14–21.76 | 0.62 | Thirty-four. | 8.3 | s05 |
| `kai_05.mp3` | Kai | 21.70–24.96 | 3.26 | He told us not to wake you. He said you'd lost enough. | 41.6 | s24 |
| `kirito_08.mp3` | Kirito | 22.75–23.86 | 1.11 | He was wrong about that. | 45.4 | s25 |
| `kai_06.mp3` | Kai | 26.59–28.53 | 1.93 | ...Yeah. First time ever. | 47.2 | s26 |
| `pipi_03.mp3` | Pipi | 13.43–14.80 | 1.37 | Will you teach me the punch? (⚠ in INDEX) | 76.8 | s40 |
| `kirito_09.mp3` | Kirito | 24.87–26.35 | 1.48 | First you learn to stand. | 78.6 | s41 |
| `pipi_04.mp3` | Pipi | 16.03–17.63 | 1.60 | How long does that take? | 80.5 | s42 |
| `kirito_10.mp3` | Kirito | 27.32–29.10 | 1.78 | For me? Four months. | 82.5 | s42 |

## Light per scene
- **Bridge (s01–s13, s17, s19–s20):** cold blue dawn through the bridge windows (key, from screen-left), warm amber from the console screens (fill), a red emergency strip in the corridor behind Kirito. Dust in the air. After 100% the screen light turns white-warm.
- **Montage (s14–s16, s18):** newsroom — cool fluorescent + warm monitor glow; phones — screen light on faces/hands; sea — pale pink dawn.
- **Dawn sea (s21–s36):** the sunrise look of `hook_s31.js` (low warm sun, violet sky, pink fog). Sun low and to the side, rising slightly across the scene. Calm sea, small glints.
- **Underwater (s37–s42):** warm god-rays from above, turquoise-blue falloff, silt drifting.

## Shots
Columns: time (chunk s) / frames · size, height & angle, lens · action · camera move · focus · something small moving · sound.

| # | Time · frames | Size · camera · lens | Action | Move | Focus | Small motion | Sound |
|---|---|---|---|---|---|---|---|
| s01 | 0.0–1.8 · 54 | Wide, inside the bridge, camera on the floor (0.2 m), looking at the steel door, wide 24 mm | 8 frames still; the door bulges with a palm-shaped dent, hinges tear, the door falls flat toward us like a page and slams on the floor. Dust ring rolls out over the deck plates. | static, small shake on the slam | door | dust motes, hanging cable | metal groan → huge clang + 40 Hz thump (`metal/fs726486`), dust hiss |
| s02 | 1.8–3.0 · 36 | Medium-wide, low (0.3 m) looking up into the doorway, 28 mm | Kirito steps over the fallen door; backlit by the red corridor strip; dust settling around his feet. | slow push-in | Kirito | dust, his shorts move | one heavy bare footstep on steel, dust settling |
| s03 | 3.0–5.0 · 60 | Wide, high angle (4 m, looking down 40°) on the CEO, small among consoles, 35 mm | The CEO in his silver suit backs off behind the console, hands half up. | slow crane down | CEO | screens flicker, coffee steam | CEO: "Okay. Okay." |
| s04 | 5.0–7.8 · 84 | Medium-close, slightly high, on the CEO, 50 mm, bridge out of focus | Forced smile, sweat on the temple, he spreads his hands. | slow push-in | CEO face | blink, sweat drop, screen glow | CEO: "Everyone has a price. Just name it." |
| s05 | 7.8–9.6 · 54 | Close, low angle (knee height) on Kirito, 50 mm | He says one number. Level brows, calm. | static, tiny drift | Kirito face | dust in the window light, water drips from his chin | Kirito: "Thirty-four." Room tone. |
| s06 | 9.6–10.8 · 36 | Insert, console top, 85 mm | A scratched laptop with a Helix evidence sticker (invented logo, "EVIDENCE #0417"). His father's. | slow push-in | sticker | dust | hum of the bridge |
| s07 | 10.8–12.6 · 54 | Close, over Kirito's shoulder, 50 mm | A big dark-violet hand lifts the lid; the screen wakes. | static | hand + lid | screen flicker | lid creak, fan spins up; N1 starts |
| s08 | 12.6–14.2 · 48 | Extreme close on the screen, 85 mm | Frozen for ten years: UPLOAD PAUSED — 34%. Dead pixels, a crack in the corner. | slow push-in | the "34%" | blinking cursor | N1 ends: "…than to destroy." |
| s09 | 14.2–14.8 · 18 | Insert, Kirito's eyes reflected in the screen, 85 mm | He reads "34". | static | the reflection | cursor blink | — |
| s10 | 14.8–16.6 · 54 | Wide, outside, low on the flagship mast against the dawn, 35 mm | A satellite dome on the mast. Chalk: a dashed line draws from the dome up into the sky, "SAT LINK". | slow tilt up | the dome | flag, gulls | wind; N2: "The ship has a satellite link." |
| s11 | 16.6–17.4 · 24 | Insert, extreme close, 100 mm | A black hand (his) presses RESUME. | static, 2-frame push on the press | fingertip | screen glow | click (`ui/fs634325`) |
| s12 | 17.4–19.4 · 60 | Extreme close on the screen, 85 mm | The bar crawls, then jumps: 35 → 60 → 99 … hangs … 100. "UPLOAD COMPLETE". | push-in, stops on 100 | the bar | numbers | fan, soft ding at 100 (`ui/fs571513`) |
| s13 | 19.4–21.8 · 72 | Close on the CEO, eye level, 85 mm, console lights out of focus | He closes his eyes. The screen light turns warm-white on his face. | very slow push-in | CEO | screen light flicker | N3: "Ten years late, the upload finishes." |
| s14 | 21.8–23.3 · 45 | Medium, newsroom, eye level, 35 mm | A reporter reads a printout, then stands up. Monitors behind her. | slow push-in | reporter | papers, monitor flicker | news chatter (`news/`), N4 |
| s15 | 23.3–24.8 · 45 | Insert, several hands with phones, 50 mm | Phones light up one after another: HELIX HUNTED A HIDDEN TRIBE. Counter on a wall map: countries 1 → 11 (diegetic). | static, tiny drift | the headline | notifications popping | notification pings, N4 ends |
| s16 | 24.8–26.6 · 54 | Close, stock screen, 50 mm | HLX ticker; the red line falls off a cliff. | slow push-in | the line | ticker scrolls | low tick sound; N5 |
| s17 | 26.6–28.6 · 60 | Insert, the CEO's coffee cup on the bridge console, 85 mm | Steam rises. Chalk draws: price tag "COFFEE $4" > "1 HLX SHARE $3". | static | cup | steam | N5 ends: "…coffee on its bridge." |
| s18 | 28.6–30.4 · 54 | Extreme wide, dawn sea, eye level, long lens 135 mm | Police boats on the horizon, blue lights blinking, coming toward the flagship. | slow push-in | boats | lights blink, sea glints | distant siren (soft), N6 starts |
| s19 | 30.4–32.4 · 60 | Medium on the CEO, high angle, 50 mm | Handcuffs click on his wrists. Chalk over him: "300 YEARS" crossed out → "A FEW MONTHS". | static | wrists | cuffs swing | cuffs click; "…a few months." |
| s20 | 32.4–34.6 · 66 | Wide, high (3 m), 28 mm | The CEO, still in his silver suit, led off the bridge by two police officers, past the fallen door. Small in frame. | slow pull-out | CEO | dust, door debris | steps; N6 ends: "…in a cell." |
| s21 | 34.6–37.6 · 90 | Extreme wide, dawn, calm sea, camera at water level, 35 mm | The warriors float around the ship holding Nalu's body wrapped in a sail. Biscuit's fin circles slowly. | slow drift right | the group | ripples, fin wake, glints | gentle water (`water/`), no voice |
| s22 | 37.6–39.4 · 54 | Close insert, 85 mm, background sea out of focus | Nalu's stone knife in Kirito's hands, thumb on the blade, wet knuckles. | slow push-in | knife | drip from knuckle | water lapping |
| s23 | 39.4–41.4 · 60 | Medium, low (rail height − 0.5 m), 35 mm | Kirito sits on the rail; Kai climbs up and sits down next to him. | static | both | wet hair, sail cloth below | creak of the rail, drips |
| s24 | 41.4–45.0 · 108 | Medium-close two-shot, over Kirito's shoulder on Kai, 50 mm | Kai looks at the water while he speaks. | slow push-in | Kai | blink, water glints | Kai: "He told us not to wake you. He said you'd lost enough." |
| s25 | 45.0–46.8 · 54 | Close, low on Kirito, 50 mm | Kirito, eyes on the knife. | static | Kirito | breeze, drip | Kirito: "He was wrong about that." |
| s26 | 46.8–49.8 · 90 | Close on Kai, 50 mm | A pause, then a small sad smile. | static, tiny drift | Kai | blink | Kai: "...Yeah. First time ever." |
| s27 | 49.8–52.0 · 66 | Top-down over the water, 8 m up, 35 mm | The warriors sink slowly in a ring, taking Nalu down. | slow crane down | ring of heads | ripples close over them | soft choir (synth) |
| s28 | 52.0–54.2 · 66 | Underwater, side, 35 mm | The sail-wrapped body sinks into the dark blue, the warriors around it fade. | static | body | bubbles, silt | choir, low-passed water |
| s29 | 54.2–56.6 · 72 | Close on Kirito, low, 85 mm, sea out of focus | He watches, still. | very slow push-in | eyes | breeze, blink | N7: "Ten years. He never once said he was proud of you." |
| s30 | 56.6–59.0 · 72 | POV, looking down at the water from the rail, 50 mm | The last glimmer of the sail vanishes; only rings on the water. | static | water | ripples smoothing out | N7 ends: "He didn't have to." |
| s31 | 59.0–61.2 · 66 | Wide-medium, camera on deck, very low (0.3 m) looking up, 24 mm | Kirito stands up on the rail against the sky. | slow crane up | Kirito | wind in shorts/belt end | wind; N8: "You haven't seen the sun since you were ten." |
| s32 | 61.2–63.2 · 60 | Close, side, low, 85 mm | The sun touches his face; he squints. Warm rim light. | slow push-in | face | lens glow, breeze | N9: "It's brighter than you remembered." |
| s33 | 63.2–65.0 · 54 | Extreme close on his eyes, 100 mm | The sunrise in his eyes (reflection, no glow). | static, tiny drift | iris | blink | N9 ends: "You promised to show it to Toa." |
| s34 | 65.0–66.4 · 42 | Wide, from the sea (water level), 35 mm, sun behind the ship | He turns his back on the sunrise. | static | silhouette | sea glints | wind |
| s35 | 66.4–67.6 · 36 | Low, under the rail, looking up, 24 mm | He jumps: silhouette arcs out across the sun. | track with him | Kirito | spray off his feet | whoosh |
| s36 | 67.6–68.6 · 30 | Underwater at the surface, 28 mm | Splash entry, a column of bubbles. | static | bubbles | bubbles | splash → muffled |
| s37 | 68.6–71.6 · 90 | Underwater, looking up, 24 mm, sun shimmer above | Pipi waves from Biscuit's back; Kirito dives past them into the blue. | slow tilt down following him | Pipi then Kirito | god rays, silt | low-passed bed; N10: "You could stay…" |
| s38 | 71.6–73.8 · 66 | Medium, underwater, 35 mm | Kirito slows and turns; Biscuit circles; Pipi slides off and swims to him. | static | Pipi | bubbles from her mouth | N10 ends "…with one hand." |
| s39 | 73.8–76.4 · 78 | Close insert, rock shelf, 50 mm | Pipi's small fist punches a rock — nothing happens; she shakes her hand. | static | fist | silt puff | tiny thud (low-passed); N11: "…still can't punch a rock." |
| s40 | 76.4–78.4 · 60 | Two-shot, underwater, warm light from above, 35 mm, Kirito low | Pipi looks up at him. | slow push-in | Pipi | bubbles | Pipi: "Will you teach me the punch?" |
| s41 | 78.4–80.3 · 57 | Close on Kirito, low, 50 mm | Level brows, half a smile. | static | face | bubbles, silt | Kirito: "First you learn to stand." |
| s42 | 80.3–84.6 · 129 | Two-shot, slightly closer, 50 mm | Pipi: question; Kirito: answer with a smile. Chalk under them: "STAND-UP: 4 MONTHS" (callback to the c4 timer). | very slow push-in | both | bubbles, Biscuit passes behind | Pipi: "How long does that take?" Kirito: "For me? Four months." |
| s43 | 84.6–90.0 · 162 | Wide, slow crane up from underwater, through the surface, to the sunrise, 28 mm | They swim down into the blue; the camera rises out of the water to the sun over a calm sea. Short hold, music swells. CARD: possiblo from the surface break (86.1) to the end. | crane up, then hold | the sun | bubbles, glints | music swell; N12 at 87.5: "So, would you have gone back down?" |

Script shots → this list: 1→s01–s02, 2→s03–s04, 3→s05, 4→s06–s07, 5→s08–s09 (+s10 for the satellite line), 6→s11, 7→s12, 8→s13, 9→s14–s18, 10→s19–s20, 11→s21, 12→s22–s26, 13→s27–s28, 14→s29–s30, 15→s31–s32, 16→s33, 17→s34–s36, 18→s37–s39, 19→s40–s42, 20→s43.

## Big moments (three beats)
- **s01 the door:** anticipation 8 frames still (sound drops to a heartbeat); impact = the slam: no inverted frames (quiet chunk, not a fight) but a dust shockwave ring + 6-frame shake + 40 Hz thump; aftermath: dust hangs at 10% for 0.4 s, then normal. *Option for the user: full invert flash like the hook.*
- **s12 100%:** a held beat at 99 (12 frames), then the ding. No flash.

## Assets
| Asset | Owner | Status |
|---|---|---|
| Adult Kirito `lib/kirito.js` | lead | exists |
| CEO `lib/ceo.js` (silver suit) | c2 | not merged → `// PLACEHOLDER` from `human.js` 'commander' in a silver suit |
| Flagship exterior / mast `lib/fleet.js` | c6 | not merged → placeholder hull + mast |
| Kai, Pipi, Nalu (sail-wrapped), warriors `lib/tribe.js` | c3 | not merged → placeholders |
| Biscuit `lib/creatures.js` | c4 | not merged → placeholder |
| Bridge interior, steel door, laptop, satellite dome, newsroom, phones, stock screen, police boats, coffee cup | c8 (`lib/c8/`) | to build |
| Sunrise look | `hook_s31.js` | reuse |

Order of building: shots that need only Kirito + c8 sets first (s01, s02, s05–s12, s14–s18, s22, s31–s36, s43), the rest with placeholders.

## Music
There is no music in the repo yet (choir and swell are "synthesised" per `sfx_library/MANIFEST.md`). Plan: a soft synth pad/choir from s27, swell into s43.
