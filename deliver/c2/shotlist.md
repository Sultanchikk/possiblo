# Chunk 2: The parents, shot list (draft for approval)

Film time 1:00–3:00. Chunk length **120 s (3600 frames at 30 fps)**, 48 shots, mean shot 2.5 s.
The script estimated 1:45; the real voice tracks (narration 53 s + dialogue 31 s + the 10 s silent scene + breathing room) give 2:00.

Times below are **chunk-local seconds** (0.0 = film 1:00).

## Voice placement (measured with ffmpeg silencedetect)

Narration: all of Chunk 2 is in `n2.mp3` (52.9 s). The script has 13 NARRATOR lines in Chunk 2; silencedetect on `n2.mp3` gives 13 phrases (N-A…N-M; N-C has two inner pauses, N-E, N-G and N-H one each). Dialogue: the pre-cut clips from `film/lines/` (rows of chunk 2 in `film/lines/INDEX.md`); the source range is kept for lip-sync envelopes.

| ID | Clip | Source range (s) | Placed at (s) | Text |
|---|---|---|---|---|
| N-A | n2 | 0.00–4.33 | 0.4 | Your parents are geneticists at Helix, the richest ocean company on Earth. |
| N-B | n2 | 4.88–8.87 | 5.2 | Six months ago, a Helix drone filmed something at eight thousand meters. |
| N-C | n2 | 9.43–12.35 | 9.7 | A man. Swimming. With no tank. |
| N-D | n2 | 12.93–16.37 | 13.3 | There is a whole tribe down there, living in the caves of the trench wall. |
| N-E | n2 | 16.97–25.11 | 17.4 | This part is real. The Bajau people… more time underwater. |
| N-F | n2 | 25.50–30.10 | 26.1 | And their blood samples say something nobody believes. Their cells barely age. |
| N-G | n2 | 30.62–36.30 | 31.3 | The Greenland shark… almost four hundred years. |
| N-H | n2 | 36.74–41.01 | 38.0 | The CEO of Helix owns half the ocean. His doctors give him three years. |
| N-I | n2 | 41.35–44.54 | 42.7 | He doesn't want to sell what the tribe has. He wants it for himself. |
| C1 | lines/ceo_01 | ceo 0.00–5.94 | 46.6 | Three years. That's what they gave me. …Those people down there get three hundred. |
| C2 | lines/ceo_02 | ceo 8.56–11.97 | 53.4 | I want what they have. Bring them up. All of them. |
| N-J | n2 | 45.06–46.10 | 57.6 | Your parents say no. |
| M1 | lines/mom_01 | mom 0.00–4.28 | 59.1 | They're not lab rats. They're people. They have kids. |
| C3 | lines/ceo_03 | ceo 13.59–18.43 | 66.0 | Kids. Yes. You have one too, don't you? Ten years old. |
| C4 | lines/ceo_04 | ceo 19.87–23.34 | 71.6 | Do what you're told. I'd hate for him to grow up without parents. |
| D1 | lines/dad_01 | dad 0.00–1.88 | 81.0 | Hey. Why aren't you asleep? |
| K1 | lines/kirito_kid_01 | kirito_kid 0.00–0.76 | 83.3 | Can't. |
| M2 | lines/mom_02 | mom 6.13–8.30 | 84.6 | Go to bed, sweetie. It's late. |
| K2 | lines/kirito_kid_02 | kirito_kid 2.50–4.12 | 87.3 | Are you guys fighting again? |
| D2 | lines/dad_02 | dad 3.74–6.27 | 89.5 | We're not fighting. It's just work. |
| K3 | lines/kirito_kid_03 | kirito_kid 5.53–7.04 | 92.6 | You always say that. |
| M3 | lines/mom_03 | mom 9.75–13.01 | 96.7 | We'll tell you everything tomorrow. Promise. |
| N-K | n2 | 46.55–48.34 | 100.4 | The upload reaches thirty-four percent. |
| N-L | n2 | 48.80–49.81 | 112.9 | You see their faces. |
| N-M | n2 | 50.26–52.59 | 115.3 | Which is why you don't get to stay a witness for long. |

`ceo.mp3` 24.8–29.2 s holds later CEO lines (Chunk 8) and is not used here.

## Light per scene
| Scene | Light |
|---|---|
| Garden, morning kitchen | Warm low sun from the left, the first warm colours of the film; cool sky fill |
| Laptop screen, drone footage | Cold blue-green screen glow, film grain, scanlines |
| Trench cross-section | Deep blue-black; tiny warm fish-oil lamps in the caves |
| Bajau fact cutaway | Bright tropical midday, turquoise water, caustics |
| Microscope | Cool white backlight, cyan-stained cells |
| Greenland shark | Cold grey-green, light from the ice above, floating particles |
| Boardroom at night | Cool blue city glow through glass; one warm desk lamp on the CEO |
| Kitchen at night | One warm pendant lamp, cold laptop light on faces, blue rain light on the window |
| Hallway, silent scene | Almost dark; white headlight sweeps; two white-orange flashes from the kitchen |

## Shots

Camera height: **low** = knee height or lower. Lens: **wide** ≈ 24–28 mm, **normal** ≈ 35–50 mm, **long** ≈ 85–135 mm.
"Small motion" is the thing that always moves.

| # | Time (s) | Frames | Size, camera, lens | Action, focus | Camera move | Small motion | Sound |
|---|---|---|---|---|---|---|---|
| s01 | 0.0–2.4 | 72 | Extreme wide, low over the lawn, wide | Guam morning: palms, a small white house, a sprinkler arcing. Focus deep | Slow drift right | Sprinkler jets, palm fronds, birds | Birds, sprinkler tick. **N-A** starts |
| s02 | 2.4–4.6 | 66 | Medium, slight high angle, normal | Kitchen: Mom and Dad with Helix lab badges whisper over a laptop. Kirito out of focus in the foreground | Slow push-in | Steam from a mug, curtain | Muffled murmur, room tone. N-A ends |
| s03 | 4.6–6.2 | 48 | Close on Kirito (10), table height looking slightly up, long | Spoon frozen over the cereal; his eyes slide to the parents and back to the bowl. Background soft | Static, tiny drift | Milk drip off the spoon, blink | Spoon clink |
| s04 | 6.2–7.8 | 48 | Insert, over Dad's shoulder, long | Dad's fingers on the trackpad; the screen beyond, soft | Slow push-in | Finger drag, cursor | Trackpad click. **N-B** |
| s05 | 7.8–9.6 | 54 | Screen insert, normal | Grainy drone footage, depth readout 8,000 M: a shape in the dark | Slow push-in | Grain, silt in the drone light | N-B ends |
| s06 | 9.6–12.8 | 96 | Screen fills the frame | A man swimming. No tank, no suit. He turns and looks into the drone | Tiny push-in | Grain, silt, his hair | **N-C** "A man. Swimming. With no tank." |
| s07 | 12.8–14.8 | 60 | Extreme wide, animated cross-section of the trench wall | Dark wall, rows of caves glowing with lamps | Slow push-in | Lamp flicker, silt | Deep bed. **N-D** |
| s08 | 14.8–16.9 | 63 | Medium on one cave, normal | Tiny figures move inside, lamps flicker | Slow push-in | Figures, bubbles | N-D ends |
| s09 | 16.9–19.2 | 69 | Wide, high angle, long | Fact cutaway: a stilt village on a turquoise sea | Slow drift | Boats bob, water glints | Waves, gulls. **N-E** "This part is real…" |
| s10 | 19.2–21.8 | 78 | Medium, underwater, side track, normal | A free diver glides along a reef on one breath | Tracking with him | Caustics, bubbles, fish | Underwater low-pass, bubbles |
| s11 | 21.8–25.8 | 120 | Medium, underwater, the diver drifts | **Chalk on 3D:** a normal spleen beside one 50% bigger, label "+50%", arrows "MORE O₂ / MORE TIME" | Static, tiny drift | Chalk draws on, caustics | N-E ends |
| s12 | 25.8–27.9 | 63 | Extreme close on the laptop screen | Crash zoom on an old man's face in the footage; grain sharpens. CARD: ESTIMATED AGE 280 | Crash zoom, then hold | Grain | Zoom whir, low hit. **N-F** |
| s13 | 27.9–30.9 | 90 | Insert, microscope view | Cells that hold still; a counter "CELL AGE" that refuses to move | Static | Cell membranes shimmer, counter digits flicker but stay | "Their cells barely age." |
| s14 | 30.9–33.6 | 81 | Wide, under ice, long | A Greenland shark drifts past the lens like a log | Static, it passes | Particles, light from the ice | Deep bed, ice creak. **N-G** |
| s15 | 33.6–37.4 | 114 | Close on the shark's eye and scarred skin, long | **Chalk:** "≈ 400 YEARS" with a tally line | Slow push-in | Particles, gill slits | N-G ends |
| s16 | 37.4–40.0 | 78 | Wide, high angle, normal | Glass boardroom at night over the city; one man in a silver suit at a long table, small | Slow push-in | City lights blink, rain on glass | Air-con hum. **N-H** |
| s17 | 40.0–41.4 | 42 | Close on his hand, long | It trembles turning a page of the report | Static | Paper, tremor | Paper rustle |
| s18 | 41.4–43.6 | 66 | Insert, long | Pill organizer, seven days full; rack focus to a wall photo of his father (died at 60) | Rack focus | Lamp flicker | "…three years." **N-I** starts |
| s19 | 43.6–46.4 | 84 | Medium, slight high angle, normal | The CEO (74) closes the report, sits back | Slow push-in | Lamp, his breath | N-I ends: "He wants it for himself." |
| s20 | 46.4–49.6 | 96 | Close on the CEO, slight high angle, long | He speaks to the empty room | Very slow push-in | Blink, lip-sync | **C1** "Three years. That's what they gave me." |
| s21 | 49.6–52.8 | 96 | Wide from behind the CEO, normal | Reveal: Mom and Dad standing in the doorway | Static | Door light, their breathing | C1 "…get three hundred." |
| s22 | 52.8–57.2 | 132 | Close on the CEO, he turns to them, long | Calm, quiet | Slow push-in | Lip-sync, blink | **C2** "I want what they have. Bring them up. All of them." |
| s23 | 57.2–60.0 | 84 | Two-shot of the parents, normal | Mom steps forward | Static | Badge swings | **N-J** "Your parents say no." |
| s24 | 60.0–63.6 | 108 | Close on Mom, long | Firm, scared | Slow push-in | Lip-sync, blink | **M1** "They're not lab rats…" |
| s25 | 63.6–66.0 | 72 | Wide, slow track, high | The CEO walks round the table without hurry and stops beside Mom | Track with him | Reflections on glass | Footsteps on glass |
| s26 | 66.0–67.6 | 48 | Medium two-shot, CEO higher in frame | He looks down at her badge | Static | Blink | **C3** "Kids. Yes." |
| s27 | 67.6–71.2 | 108 | Extreme close insert, long | He flips her badge: behind it a tiny family photo, Mom, Dad, Kirito | Slow push-in | Clip glint, his thumb | C3 "You have one too, don't you? Ten years old." |
| s28 | 71.2–73.6 | 72 | Close on two hands, long | He puts the badge back in her palm and gently closes her fingers over it | Static | Fingers | **C4** "Do what you're told." |
| s29 | 73.6–75.8 | 66 | Close on Mom, his shoulder in the foreground soft, long | Her eyes, holding it in | Slow push-in | Blink, a breath | C4 "I'd hate for him to grow up without parents." |
| s30 | 75.8–77.6 | 54 | Wide exterior, night, low | The same house in rain; one window lit | Slow push-in | Rain, gutter overflow | Rain |
| s31 | 77.6–79.8 | 66 | Wide kitchen, one lamp, normal | Dad typing, Mom beside him; rain on the window | Slow push-in | Rain runs on glass, lamp sways | Rain, keyboard |
| s32 | 79.8–80.8 | 30 | Insert | Upload bar: 34% | Static | Bar shimmer | Laptop fan |
| s33 | 80.8–83.1 | 69 | Medium from behind the parents, seat height | Kirito appears in the doorway in pajamas | Static | Rain light on the wall | **D1** "Hey. Why aren't you asleep?" |
| s34 | 83.1–84.4 | 39 | Close on Kirito, low, looking up | — | Static | Blink, he holds the door frame | **K1** "Can't." |
| s35 | 84.4–87.0 | 78 | Medium on Mom, normal | She closes the laptop | Static | Screen light dies on her face | **M2** "Go to bed, sweetie. It's late." |
| s36 | 87.0–89.2 | 66 | Close on Kirito, low | — | Slow push-in | Blink, fingers on the frame | **K2** "Are you guys fighting again?" |
| s37 | 89.2–92.4 | 96 | Medium on Dad, normal | A tired smile | Static | Blink | **D2** "We're not fighting. It's just work." |
| s38 | 92.4–94.6 | 66 | Close on Kirito, low | He looks down | Slow push-in | Blink | **K3** "You always say that." |
| s39 | 94.6–96.6 | 60 | Medium, soft light, low | Pause. Mom gets up, crosses, kisses the top of his head | Static | Rain shadows on the wall | Rain only |
| s40 | 96.6–100.2 | 108 | Close, Mom over Kirito, soft light | She holds his head a moment | Slow push-in | Blink, rain shadows | **M3** "We'll tell you everything tomorrow. Promise." |
| s41 | 100.2–102.4 | 66 | Insert, the closed laptop's side light | The bar still at 34% on the reopened screen | Static | Bar shimmer | **N-K** "The upload reaches thirty-four percent." |
| s42 | 102.4–104.4 | 60 | Hallway, low at Kirito's height, wide | **Silent scene starts.** Headlights sweep across the wall; he stops in his socks | Static | Light sweep, rain | Car engine stops |
| s43 | 104.4–106.2 | 54 | Wall, wide | Two long shadows slide across it from the front door | Static | Shadows, rain light | Door, rain louder |
| s44 | 106.2–107.8 | 48 | Close on Kirito, low | Back pressed to the door, both hands over his mouth. **Anticipation:** total stillness | Static | Only his chest moves | Heartbeat |
| s45 | 107.8–110.2 | 72 | Kitchen wall, shadows only, wide | The laptop shadow shuts. A flash. A second flash. A glass falls off the table | Static | Flashes, glass | Two muffled cracks, glass breaks |
| s46 | 110.2–112.4 | 66 | Extreme close, his eye at the gap of the door | Through the gap: two men's faces, lit by the laptop, turn toward the hallway | Static | His eye trembles | Rain only |
| s47 | 112.4–114.8 | 72 | Freeze on the two faces, desaturated | Hold | Freeze | Grain only | **N-L** "You see their faces." |
| s48 | 114.8–120.0 | 156 | Exterior, high and wide, the house in the rain | Car headlights stay on in the drive. Cut to black at 119.0 | Slow crane up | Rain, headlights in rain | Rain. **N-M** "Which is why…" |

## Assets to build (owned by c2)
- `lib/kirito_kid.js`: Kirito at 10 (smaller, kid proportions, level brows), pajamas and socks.
- `lib/c2/`: Mom, Dad (via `human.js`), house exterior and garden, kitchen (day and night), hallway and front door, boardroom, laptop with a canvas screen.
- `lib/ceo.js`: the CEO (74, silver suit), exported for c7 and c8.
- One-off: drone footage, trench cross-section, stilt village and diver, microscope cells, Greenland shark, the two men's faces (they must match the Chunk 3 guard).

## Вопросы к тебе (нужно решение)
1. **Внешность родителей.** Обычные люди в стиле `human.js` (как оператор и командир в хуке)? Какая кожа и волосы у мамы и папы? В сценарии сказано «black hands on the trackpad».
2. **Длина** 2:00 вместо 1:45: столько занимают реальные голоса. Оставляем?
3. **Вспышки выстрелов (s45):** по стандарту у большого момента есть удар с инверсией кадров. Предлагаю мягче: только тени и две белые вспышки на стене, без инверсии. Ок?
4. **Двое убийц:** один из них — охранник из чанка 3. Делаю лица по `human.js` 'guard'; c3 потом возьмёт тот же вид.
