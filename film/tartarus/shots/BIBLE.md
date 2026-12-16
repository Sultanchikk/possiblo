# Shot bible: "What If You Escaped the Most Dangerous Prison in the Galaxy?"

Every shot designer uses these names so the whole film fits together. A name not listed here or in `engine3/library.yml` is allowed only when nothing listed fits; write it in snake_case, and the lint will list it as NEW.
Source of truth: `film/tartarus/source/breakdown.md` (441 beats). Shot id = beat: `cNN_sMMM` is beat `N.M` (e.g. `c09_s014` = beat 9.14).
Engine: `proto/web3d/` (3D cel). Craft and cast rules: `proto/web3d/STUDIO417.md`; every role on screen, even for one shot, is a full original character build (`characters/<id>.js` + `scenes/cast_<id>.js`).

## 0. Pace rule (user, 2026-12-16): action plays under the voice
- The breakdown has 58 wordless beats (`kind: action`, 203 s). **Wordless beats are rare and 2 s or less.** Fold each one under the neighbouring narration or dialogue shot (the action runs while the voice talks), or cut it to ≤ 2 s. Keep at most about one pure wordless beat per chunk.
- Keep wordless only where silence is the point: candidates `c01_s012` (fist meets fist, the silence after), `c04_s011` (Grunt's flick), `c05_s064` (freeze mid-bite), `c07_s038` (white flash), `c09_s014` (tally wall shatters), `c10_s058` (the cuffs click, the bracelet on the podium). Everything else rides under a line.
- Folding: split the breakdown's action into its key poses and lay them over the next 1–3 spoken shots (`part:` ids like `c09_s016a` are fine). Never cut a story beat that pays off later (see §2).
- Target film length about 18–19 min. Reference pace: median shot 2.0 s, mean 2.8 s.

## 1. The film's visual rules (never break them)

### Time: 1 year on Earth = 20 years inside
- **The image of the rule:** two clocks. An Earth clock ticks **once**; the station clock's hand spins to a blur with a white trail (`c03_s025`–`c03_s027`). Same pair returns in `c08_s002` (Earth news date barely moves, station calendar tears off) and `c08_s028`–`c08_s030` (split screen: Elena's clock moves one minute, ours spins an hour).
- **Body:** the prison keeps him at 22. His face, head and lightning mark **never age**. The scanner gag `c03_s028` ("AGE: 22 · 22 · 22") is the rule. Proof shots: `c08_s004` (mirror vs intake photo, outlines match), `c10_s029` (the Director: "You haven't aged a day").
- **Counting years:** only by the tally wall (§2) and chalk "YEAR N" labels: 26 (`c06_s004`), 40 (`c07_s001`), 41…57 (`c07_s025`), 99 (`c08_s001`), 100 (`c09_s001`). Earth time is 5 years in all.
- **Payoff:** the bracelet reads `INSIDE: 100 Y · OUTSIDE: 5 Y` (`c09_s036`). Use exactly this text, monospace LED digits.
- **Earth after Tartarus is paper:** door handles snap, cups crush, seams pop; he holds everything with two fingers, elbows locked (`c10_s008`, `c10_s009`, `c10_s023`, `c11_s001`, `c11_s004`, `c11_s020`, `c11_s022`).

### Gravity levels (how each reads on screen)
| level | where | what the camera shows |
|---|---|---|
| 1 G (Earth) | Parts 2–3, 10–11 | normal; after Part 9 the world is fragile around him |
| 2 G | station standard (`c04_s006`) | arms drop under a tray, soles press into plates, the `ghost_outline` passenger rides his back (`c04_s007`); chalk "2G" |
| 3 G | first training (`c05_s012`) | he drops flat at once, dust jumps in a ring (`shockwave_ring` of dust) |
| 5 G | year 7 (`c05_s028`) | plates crack in a star under the face; pushing up bends the plate |
| 6–7 G | montage (`c05_s053`) | the dial is the number |
| 10 G | year 20 (`c05_s058`–`c05_s061`) | air shimmers (`heat_haze`), dust pinned flat, plates sag under each foot; a human skeleton ghost crumples like paper |
| 20 G | Level Nine (`c07_s010`, `c07_s020`) and the corridor dial (`c09_s018`–`c09_s025`) | steam pressed flat and never rising, a dropped bolt punches through the plate, dust falls straight down like heavy rain (`dust_rain`), the air ripples, plates spiderweb |
| 27 G surge | `c07_s021` | a gauge needle jumps, every tool slaps flat, downward speed lines |
- **Gauge look:** one shared round analogue dial with a red needle and stencilled "G" (panels in `gravity_chamber`, `cargo_elevator`, `level_nine`, the corridor panel in `c09_s018`). Numbers written on the floor are always white chalk.
- **The ten seconds:** when the containment opens, a ring of bent light (`gravity_ripple`) sweeps out; patrol ships it touches freeze "like flies in honey" and slowly fold; Nox's ship shudders and keeps going, engines blue (`c08_s020`, `c09_s039`, `c09_s040`).

### The singularity
- A **perfect black sphere** with no surface detail: pure black, no glow on it. The light behind it **bends around it in slow concentric rings** (lensing of the dying red star), a thin bright rim where the light grazes it.
- At Level Nine it is wrapped in machinery: three heavy **containment rings** (steel, blue-white emitters) around it, **lightning crawling** along the walls, steam everywhere. A crack in a ring is red (`c07_s026`); the blue containment ripple pushes the red back (`c07_s034`).
- On holograms (cyan-white) it bends the hologram around a fingertip (`c08_s017`). It always pulses before trouble (`c07_s026`, `c07_s032`).

### The station: Tartarus
- **Exterior:** a black **cage-shaped station**: curved steel ribs wrapped around the sphere like a birdcage, hull lit by blinking **red emergency lights**, white stencil letters "TARTARUS · LEVEL 9", hull turrets, a hangar mouth, rows of tiny lit cell windows. A swollen, flickering **dying red star** fills half the sky behind it. Forty patrol ships ("MAX 2 G" stencilled on the hull) circle it.
- **Inside:** gunmetal steel floor plates with bolts (plates dent, bend and crack in stars: physics shows strength), grey paint, stencils, pipes, cage lamps. Helix logos stamped in steel in corners. Palette: black, gunmetal, **alarm red**, sodium amber in the industrial rings, cold cyan holograms, blue medical light. The deeper, the redder.
- **Text lives in the world:** stencils, chalk, screens, labels, stamps. No title cards or captions (breakdown rule), except the channel devices in §3.

## 2. Visual anchors, callbacks and prop continuity

### Anchor 1: the bracelet-timer with the broken handcuff chain (left wrist)
- **Build:** a black prison band with a small LED display, locked over the old steel ring of the Earth handcuff; three links of broken chain hang from the ring. Display normally dark or "417"; as a timer, white digits with a soft glow on his cheek.
- **Origin:** `c02_s040` Earth cuffs click (left wrist first, a 1-frame `ghost_outline` of the bracelet). `c03_s001`–`c03_s029` still cuffed. **Gap in the breakdown:** we never see the chain break or the band go on. Fix: in `c03_s032` he jerks free and the chain snaps (3 links stay); in `c04_s005` (name burned off, "417") a guard clamps the band over the cuff ring (insert, under the line).
- **Timeline:** `c01_s006` seen from behind; `c01_s009` lights "02:00", counts down; `c01_s010` chain rattles; `c01_s013`→`c01_s014` 01:54, digits morph into the alarm clock. `c09_s007` "02:00" again; `c09_s009` 01:51; `c09_s010` chain rattles; `c09_s032` 00:43; `c09_s034` 00:03…00:02; `c09_s035` Kael's fingers close over it, 00:00; `c09_s036` "INSIDE: 100 Y · OUTSIDE: 5 Y". Part 10: dead display, under the coat cuff (`c10_s023`, glows once through the sleeve), visible when the jacket comes off (`c10_s048`).
- **Payoff:** `c10_s058` the Director's cuffs click (same click sfx as `c02_s040`), he unclips the bracelet and sets it on the cracked podium. **From `c10_s059` on: bare left wrist** with a faint pale ring (`c10_s059`, `c11_s022`, `c11_s026` shadow has no chain). Never draw the bracelet after `c10_s058`.
- **Earpiece** (small black in-ear comm, right ear): only in Parts 1 and 9.

### Anchor 2: the tally marks, "100 YEARS"
- Scratched into the grey paint of **cell 417's back wall** in bundles of five (four strokes + a slash), white scratches on grey. Growth curve (keep it): `c04_s016` the first 7 (with a bent spoon, glowing faintly); `c04_s023` 25; `c05_s018` half a year; `c05_s024` two years, a third of the wall; `c05_s026` half the wall; `c05_s027` over the corner onto the next wall; `c05_s054` two walls, start of the ceiling; `c05_s056` across the ceiling; `c06_s002` a small circle for Earth with a ring of "?" (one per year); `c06_s027` walls and ceiling, "26 YEARS"; `c07_s001` "YEAR 40"; `c07_s025` "YEAR 41…57"; `c07_s041` one bundle crossed through (Nox); `c08_s001` almost full, "YEAR 99"; `c09_s001` last mark, chalk "100 YEARS".
- Part 1: `c01_s013` sparks light the wall, chalk "100 YEARS" writes itself (same lettering as `c09_s001`).
- **Payoff:** `c09_s014` the Warden drives him through this wall; marks and the chalk shatter in mid-air; `c09_s015` he brushes a marked chunk off his shoulder; `c09_s032` his palm over the last surviving marks; `c09_s043` one last chunk falls and bounces.
- **Echoes (same white tick):** `c02_s014` one chalk tick on the pharmacy glass (the first tally); `c04_s012` Grunt's tray tally "1"; `c05_s009` bruise count; `c06_s026` the second hand's shadow becomes a tally; `c11_s024` hopscotch numbers scuff away, uncounted.
- Practical: 36,500 marks are a painted texture with density by year; only the front bundles are geometry. The wall must be the same wall in `c01_s013`, `c09_s001` and `c09_s014` (the cell backs onto the fight corridor).

### Anchor 3: the Helix logo
- **Design:** a double helix wrapped around a small planet (ring-like), silver on dark, always the same proportions. Wordmark "HELIX DYNAMICS". The Director's **silver planet-shaped tie pin** is the logo's planet: they rhyme.
- **Placement:** `c01_s010` blast door (stamped); `c02_s003` badge + tower; `c02_s008` billboard "WE ALL SACRIFICE"; `c02_s009` limo door; `c02_s012` pill boxes; `c02_s015` screensaver; `c02_s039` silver sleeve patch on the officer; `c03_s001` badge in the file; `c03_s018` transport hull; `c04_s004` Warden's balcony railing; `c04_s024` file corner; `c05_s021` pod monitor; `c06_s006`, `c06_s009`, `c06_s020`, `c06_s030` archive; `c07_s008` transfer stamp; `c09_s010` blast door; `c10_s001` billboard "CARING FOR TOMORROW"; `c10_s003`; `c10_s026` summit screen; `c10_s036` documents; `c10_s047` soldiers' chests; `c10_s065` the billboard comes down, the logo last, swinging on cables; `c11_s028` empty steel frame on the skyline, birds on its edge.
- Rule: real police in `c10_s058` have **no** patch on the sleeve; frame the sleeve.

### Other callbacks (same framing, same sound)
- **Grunt:** `c04_s010`–`c04_s012` takes the tray, flicks him, tally "1" → `c07_s002` hides his tray, stares at the floor → `c10_s051` Kirito flicks a soldier with two fingers the same way (same arc, same `impact_frame`).
- **Nox's data cube:** small metal cube, scratched, hand-drawn doodles including a tiny **smiling robot**; glows cyan when working. On Nox's belt `c05_s036`; plugged into the terminal `c06_s004`; "COPYING 34%" `c06_s035`; in Kirito's fist `c06_s036`; thrown, Lyra catches `c07_s033`; projects the unfinished ship "EXIT" `c07_s040`; station hologram `c08_s006`; countdown "10" `c09_s038`; on Elena's desk `c10_s013`; Lyra plugs it into a cockpit console `c10_s022`; 1-frame flicker on the summit screen `c10_s035`; the robot doodle as the source tag `c10_s036`; Lyra pulls it out `c10_s039`. The **robot doodle** also on the ship hull (`c08_s009`, `c09_s003`), the dashboard (`c09_s041`), Lyra's dashboard (`c11_s008`).
- **Phone reminder:** one UI style: a dark banner sliding down over the phone screen, white text, the same buzz. `c02_s029` "Tomorrow: wake up early. Seriously." → `c11_s029` "Tomorrow: coffee with Elena. Don't be late." (the screen glow is the last light in frame).
- **Part 1 replayed in Part 9 (same framing, then wider):** `c01_s003`↔`c09_s002` (counter board "CELLS OPEN"), `c01_s007`↔`c09_s005`, `c01_s008`↔`c09_s006` (now we see the guard alive), `c01_s009`↔`c09_s007`, `c01_s010`↔`c09_s010`, `c01_s011`↔`c09_s011`, `c01_s012`↔`c09_s012` (this time the cracks keep running). Designers: copy set, size, camera, lens and light from the c01 shot into the c09 shot, then change only what the breakdown changes. Dialogue `c01_s007`–`c01_s011` repeats verbatim in c09.
- **Kael lifts by the collar:** `c04_s028` → `c05_s068` (outline memory) → `c07_s019` (throws him into the elevator; he lands on his feet) → `c09_s008` (Kirito holds a guard the same way).
- **Two-finger salute** (index + middle finger off the brow): Nox `c07_s037` "the same one Kael uses" → Kael `c10_s022`. **The breakdown never shows Kael using it first:** plant it under a line in `c05_s069` or `c06_s038` (Kael to the team).
- **One finger on a face:** Kael touches the brother's photo `c06_s031` → the memorial name `c11_s007`.
- **Half a bread:** Kael's bread through the bars `c04_s016`, half his bread `c05_s025` → Elena breaks a pretzel in half `c11_s020` (with the ghost of a prison tray).
- **The one second:** pharmacy wall clock ticks once `c02_s013` → `c06_s026`.
- **The old woman in the knitted scarf** (scarf pattern must match): `c02_s011` → photo `c06_s022`, "PROCESSED" `c06_s024` → summit screen `c10_s037`. The old woman handed a full pack in `c10_s063` is **a different woman** (`old_woman_2`): the first one is dead.
- **Prices:** "6.49" `c02_s005` → flips down to "0.99" `c10_s063`.
- **Intake photo:** `c08_s004` (scared eyes) → `c10_s006` stamped "DECEASED (PROJECTED)" → `c10_s029` ghost over his face.
- **Guards in the hall:** `c02_s031` he runs from the Director's guards → `c10_s032` flash cut (grainy outline) → `c10_s033` he drags four guards like a train.
- **Flashlights at 6 AM:** `c02_s037` → `c11_s023` ghost sweep, washed out by the sun. **Siren light** `c11_s019`. **Tray** `c04_s006` → `c11_s020`.
- **"Two minutes":** `c01_s009`, `c09_s007`, `c11_s005` ("10:02", two minutes late).
- **"×2" height chalk:** `c01_s010` = `c09_s010`. **"20" chalked on the hopscotch** `c11_s001`.
- **Nox in the wallet:** `c11_s011` a faded photo of the four in jumpsuits, Nox doing bunny ears behind Kael. **Not planted in the breakdown:** plant the photo being taken (the drone flashes) under a line in `c05_s069`.

## 3. Channel devices (`docs/SIGNATURES.md`) mapped to shots
| # | device (`fx:`) | shots | note |
|---|---|---|---|
| 1 | cold-open freeze + title (`freeze`, `title_stamp`) | freeze on `c01_s012` (fists meet, inverted impact frame) | **User decision:** the breakdown says "no title cards" and nobody speaks the title question. Proposal: freeze 0.6 s, the "WHAT IF…" title slams in as white hull-stencil letters with the stamp sound, then the lights burst. |
| 2 | time-jump rewind (`rewind`) | `c01_s014` → `c02_s001` | VHS rewind over the bracelet-digit morph (01:54 rolls back to "6:00"); the card is in-world: the alarm clock face + mirror fog "22" (`c02_s002`). No rewind for forward jumps (`c07_s041` "days later", `c10_s001` five years, `c11_s001` months later): those are hard cuts with chalk/ticker text. Memory flashes (`c03_s031`, `c10_s032`, `c10_s020`) use `ghost_outline` or desaturated grain, not the rewind. |
| 3 | sticker fact (`sticker_fact`) | `c03_s027` "1 YEAR = 20 YEARS", `c04_s006` "2 × EARTH GRAVITY", `c07_s010` "20 × EARTH GRAVITY" | **User decision:** the film is fiction and has no `FACT:` lines. Proposal: use the sticker for the three in-world rules (caption "Tartarus rule"), never for real-world claims. |
| 4 | number odometer (`odometer`, Kirito purple) | `c01_s003` 14,000 · `c02_s018` 10,000,000 doses · `c02_s021` +400% · `c05_s059` 10 G · `c07_s027` 40 T · `c08_s014` 40 ships · `c10_s017` 40,000,000 viewers · `c10_s050` $1,000,000,000 | 8 uses. Where the breakdown has a diegetic counter (`c01_s003` board, `c10_s017` stream) the board digits roll in purple. |
| 5 | explanations | `blueprint` ×2: `c03_s022` (gravity well funnel), `c06_s016` (pod core = living cells, "≠ MINERALS"); `thermal` ×1: `c07_s023` (frost to burning, −80 to +90); `paper_flap` ×1 optional: `c05_s020` (the muscle stitched by light) | Everything else is explained by in-world holograms and the film's special device `ghost_outline`. `control_room` is not needed in this film. |
| 6 | action editing set (`speed_insert`, `reaction_insert`, `swoosh`, `impact_frame`, `hold_after_impact`, `plank_flight`, `crowd_payoff`) | c01 `s005`–`s012`; c02 `s031`–`s033`, `s039`; c04 `s011`, `s013`, `s014`, `s028`; c05 `s046`, `s050`–`s052`, `s055`, `s057`, `s062`–`s064`; c07 `s021`–`s027`, `s033`, `s037`, `s038`; c09 `s004`–`s042`; c10 `s032`, `s033`, `s047`–`s053` | impact frames exactly where the breakdown asks (2–3 frames, inverted, radial lines). `reaction_insert`: `c05_s064` Lyra and Nox mid-bite; `c07_s027` prisoners look up; `c10_s052` reporter keeps filming. `crowd_payoff`: `c07_s003`, `c10_s044`. `plank_flight`: `c01_s008` door down the corridor, `c10_s051` soldier over three rows. |
| 7 | premise subscribe gag | middle and end | **Missing:** the verbatim text has no subscribe line. Needs the user: a premise line (e.g. about "two minutes" or the time ratio) once after `c05_s069` and once before the end card. |
| 8 | closing turn to camera + `end_card` | `c11_s029` | after he pockets the phone and takes Elena's hand, he glances into the lens (calm smile), then the fixed end card. **Note:** the text has no question to the viewer; the turn plays silent under the last music note. (`c10_s057` is a separate in-story look into the summit camera.) |

### The film's special device: the white outline ghost (`ghost_outline`)
The breakdown uses it in almost every shot: a **thin white line drawing** (no fill, slight glow, 1–2 px ink, drawn on stroke by stroke and fading in about 1 s) of what is not there: a comparison (a normal human beside the Warden, Grunt or the Broker), a path (throws, falls, closing doors), a memory (Kael's past, Part 2 shots, the Part 4 moment), a weight (the passenger at 2 G, 20 copies at 20 G), a friend who is gone (Nox on the bench `c11_s012`; Kael, Lyra, Nox in the picnic `c11_s021`). It is approved by being in the user's breakdown. **Growth curve:** Parts 1–4 it shows what crushes him (scale, weight); Parts 5–9 what he outgrows (the skinny Part 4 silhouette, the human skeleton, his old photo); Part 11 only memories and friends, and the last ghosts dissolve in sunlight. Max one ghost per shot; never on Kirito's face.

## 4. Sets (`set:`)
Each set lists its light presets as `set_name:light`. Build each set once in `proto/web3d/sets/<name>.js` with all its areas.

### Tartarus (Parts 1, 3–9)
| name | what | light |
|---|---|---|
| `space_tartarus` | the cage station around the black sphere, dying red star, hull stencils, turrets, hangar mouth, cell windows, patrol ships, Nox's ship leaving; areas: `hull_close` (`c01_s002`, `c03_s024`) | red star key, red hull blinkers; `escape` (alarm, explosions) Parts 1/9; `arrival` (calm, red) Part 3 |
| `space_transit` | deep space between Earth and Tartarus: the black Helix transport passing the Moon and Mars, solar-system orbit ghosts (`c03_s018`) | hard white sun, black sky |
| `transport_cell` | narrow cell on the transport: round porthole, bench, bars, wall clock hook, door plate with "417" and "SENTENCE: ∞", medical scanner window; pilot's star chart insert | cold blue porthole light, red star rises in the window (`c03_s021`) |
| `docking_bay` | jaw-like bay doors with steel teeth, the ramp, floor stencil "INTAKE · LEVEL 1" | blinding red from the bay, sparks |
| `intake_ring` | the twenty-floor ring of stacked cells around an open hall; railings packed with prisoners; the guard desk with screen; the Warden's balcony (Helix logo on the railing); laser name-plate machine; floor counter "INTAKE TODAY: 1" | high cold top light, red accents, haze far up |
| `cell_block_corridor` | the endless corridor of cell doors (the Part 1/9 fight): counter board "CELLS OPEN", wanted posters ("BURNED 3 CITIES", "OWNED 2 PLANETS"), steel doors, a security barrier, the blast door with the Helix logo, cage lamps (they burst in a chain), cracked panel with the 20 G dial, the wall into cell 417; area `storage_room` (crates, `c09_s015`) | `alarm` red strobe (Parts 1, 9); `night` blue night-cycle (`c09_s001`–`c09_s002`); `dark_sparks` (`c01_s013`); `aftermath` dust in red beams (`c09_s043`) |
| `cell_417` | Kirito's cell: the tally wall (§2), bunk, bars to the corridor, cracked mirror (`c08_s004`), smuggled junk screen by the bars (`c08_s002`), guard calendar; looks straight across to `cell_kael` | dim corridor stripe light; night blue; spark-lit (`c01_s013`) |
| `cell_kael` | Kael's cell directly opposite, across a 3 m corridor: bars he leans on, his bunk; chalk arrows link the two doors (`c04_s018`) | one flickering corridor lamp above Kael |
| `mess_hall` | cafeteria: long steel tables and benches, food hatch with trays of grey paste, rock and armoured prisoners' table, chalk "HOME WORLD 4G · 6G · 9G"; line along the wall (`c07_s002`) | flat sickly fluorescent, amber spill from the hatch |
| `industrial_rings` | vast factory rings around a glowing core far below: chains, cargo, crates, cranes and gantries, railings, each ring redder; areas: `work_line` (file table with screen, cargo chains, `c04_s024`–`c04_s032`), `dark_corridor` (pitch dark, `c05_s034`); carry route `c07_s001`–`c07_s005`, `c07_s013` | sodium amber + red core glow from below, sparks, heat haze; `night_vision` green feed (`c07_s004`) |
| `cargo_elevator` | open cage elevator through the rings: gate, groaning cable, gauge, stencil "INDUSTRIAL RINGS · ALL INMATES"; the Level Nine call button; area `core_shaft` (the drop down the station's core, "LEVEL 7… 8… 9", `c07_s009`) | red light rising from below |
| `gravity_chamber` | Kael's round abandoned training room: scorched plates (they crack over the years), dusty dial panel with a lever "1G…20G", Kael's crate and the bread-wrapper pile, chalk on the floor; later Nox's upgrade (gravity flips, `c05_s057`) | one flashlight beam in dust at first; later work lamps; `red_10g` panel red (`c05_s058`) |
| `med_pod_bay` | rows of blue repair pods with lids, thin robotic arms, green monitor with the Helix logo | blue rippling pod light |
| `junk_corner` | Nox's workshop in a corner of the rings: junk piles, workbench with tools, his drones and robots (vacuum with fists, forklift "MEAN"), crates to sit on, the ancient terminal, the planning table where holograms play (archive, station map, ship), a scratched porthole onto the singularity (`c08_s022`), tally tape on the table edge | warm work lamp + cold cyan hologram key; after Nox: status lights go dark one by one (`c07_s039`), dust |
| `warden_control` | dark control room with a dozen monitors of Kirito, console edge (crumples), the stamp desk and pneumatic tube (`c07_s008`) | green monitor glow outlining the armour, red visor |
| `level_nine` | hell around the sphere: landing with the intake board of crossed-out names, machinery bolted around the sphere, containment rings, crawling lightning, turbines, cranes, workbenches, wall gauge and thermometer; area `containment_chamber` with the manual lever, falling ceiling, the support beam, and the glass blast barrier that drops between Nox and the others | red heat + white-blue lightning flicker, steam pressed flat; `white_flash` (`c07_s038`) |
| `hangar` | forgotten maintenance bay turned hangar: Nox's ship under a tarp, open hatch, blast doors to space | blue engine glow, red alarm (Part 9) |
| `cockpit` | Nox's ship cockpit: two seats (pilot, weapons), canopy HUD with target brackets, the robot doodle on the dashboard; also Lyra's cockpit in `c10_s022`, `c10_s039`, `c11_s008` | instrument glow; `warp` white streaks (`c09_s042`); `sunny` Part 11 |
| `outline_void` | black void for pure `ghost_outline` scenes: Kael's past (`c04_s020`, `c04_s021`), Nox's warship (`c05_s038`), Lyra's gravity storm (`c05_s042`, `c05_s043`, chalk "GRAVITY STORM"), memories (`c03_s031`) | none (white lines on black) |
| `hologram_space` | the hologram world shown full frame: Earth tied by lines to planets (`c02_s024`, `c06_s003`), the delivery map (`c06_s009`), the Broker's ship loading tanks (`c06_s018`), station map flight (`c08_s007`) | self-lit cyan-white, glitch lines |

### Earth, Part 2–3
| name | what | light |
|---|---|---|
| `kirito_apartment` | small one-room flat: bed, nightstand with the plastic alarm clock, bathroom mirror (fog "22"), fridge with three payslips, door, carpet; later a stranger lives there (`c10_s002`), new name on the mailbox | `dawn` grey-blue 6:00; `night_dark` headlights sweeping the ceiling; `raid` flashlight beams make a white cage, red laser dots |
| `city_street` | Helix city street: bus stop, sidewalks, puddles, the queue, glass Helix tower on the skyline, billboard, streetlamps, shop windows with TVs; areas `queue` (`c02_s008`–`c02_s010`), `exit_alley` (`c02_s033` emergency exit) | `winter_morning` cold grey, breath steam; `night_rain` neon, umbrellas, wet reflections (Part 10); `morning_sun` (`c10_s062`–`c10_s064`) |
| `corner_shop` | small grocery: mechanical price tags, cereal and coffee shelves, empty bread shelf, TV on a bracket ("SHORTAGE DAY 312") | flat fluorescent |
| `pharmacy` | counter behind glass, register with "COMPANY POLICY" sticker, shelves of white Helix boxes to the ceiling, wall clock above the door, door to the street, the line outside | cold white, one tick; `day_free` warm (`c10_s063`) |
| `helix_office` | open-plan floor at night: rows of dark desks, his lit desk with a lamp, monitors with the logo screensaver, wall clock 7:04 PM; elevator with the floor counter | dark, one desk lamp + monitor glow |
| `helix_top_floor` | 77th floor: marble floor, glass walls, the long hall, the Director's door ajar (blade of light), reception desk, side door, sliding glass security door, guard room with monitors ("IDENTIFIED") | cold white marble, the warm blade of light from the door; alarm red after `c02_s032` |
| `director_office` | glass desk, holograms (crates, revenue chart, Earth with lines), the Director's chair, the Broker's seat; seen mostly through the door crack | hologram cyan, warm desk light |
| `interrogation_room` | black room: metal table with a steel ring, bolted chair, scan drone, dark glass pane with the room behind it (light switch), the hologram file and the hologram judge | one top light; red scan; judge glitch light |
| `bar` | dull bar with a TV ("TARTARUS? — NO RESULTS", "HELIX EMPLOYEE KILLED RESISTING ARREST") | warm dim, TV flicker |

### Earth, Parts 8, 10–11
| name | what | light |
|---|---|---|
| `elena_apartment` | cramped flat: wall of missing people's photos tied with red string, maps, calendar with five years crossed off, laptop desk, notepad, camera bag, a **swinging lamp** (its light ticks between faces), door frame with the "8 FT" mark | `night_rain` lamp swing + laptop glow, rain on the window |
| `coffee_shop` | the café: door with the handle that snaps off, counter, barista, window with a TV (`c11_s006`), the name-on-cup window (`c11_s025`) | night: warm inside, neon outside; day: morning sun |
| `summit_hall` | huge hall: stage with the glass podium, giant screen with the logo, side screens with the world map, rows of seats, central aisle, camera crane, rows of cameras with LIVE lights, sound desk, control booth, fire bucket | blinding hard stage key, red LIVE lights, dark house; `exposed` screen light floods the stage |
| `kael_homeworld` | grand alien hall with officials (`c10_s043`, record crystal) and the tall stone memorial carved with names (`c11_s006`, `c11_s007`) | warm amber alien sun through high windows |
| `penthouse` | rich-man cutaways: golden clinic bed (`c06_s016`), penthouse glass (`c06_s019`) | gold, warm |
| `city_skyline` | the skyline with the Helix billboard (`c10_s001`, `c10_s005` lightning), its removal by cranes (`c10_s065`), the empty frame (`c11_s028`); montage areas: free clinic, glass towers (`c10_s063`, `c10_s064`), newsrooms (`c10_s038`) | night storm; day; sunset backlight (`c11_s028`) |
| `park_autumn` | city park in autumn: bench, golden trees, path with chalk hopscotch (a "20" on the last square), pigeons, open park gate (bar shadows), picnic lawn, pharmacy across the street (no line), crosswalk with a slow police car | low golden sun, long shadows, leaves and dust motes |

## 5. Characters (`who:`)
All characters: original builds at Kirito's finish, distinct silhouette in greyscale, one colour accent, a signature gesture. Anger = clean zigzag mouth for everyone (`rage, frown, zigzag`).

| name | look | voice / acting |
|---|---|---|
| `kirito` | the approved design (`docs/STYLE.md`, `characters/protagonist417.js`): black skin with a light outline, bald, white lightning mark, real eyes with pupils; slim. **Two working faces: calm and angry** (smile only `c08_s033`, `c11_s015` on, `c11_s029`). Never ages. Costume per place in the table below. | calm, relaxed, dry; he never shouts except "NOX!" (`c07_s036`). Strength is shown by the world (plates bending), never by posing |
| `kael` | 8 ft (`c10_s014`), very long limbs, narrow chest, long jaw; slate blue-grey skin; **scar across the left eye**; a **brass rank badge cracked in half, held by one pin** on his chest (polished in `c11_s006`); grey jumpsuit with sleeves torn off; Part 10–11: long dark military coat. Memory uniform: intact badge (`c04_s020`) | Daniel voice: gruff, dry, caring underneath. Acts with stillness: chin-points, one raised eyebrow = applause, crosses arms. Signature: two-finger salute (plant it, §2) |
| `kael_brother` | young, Kael's eyes, no scar, slimmer (ghost `c04_s029`, photo `c06_s029`, name on the memorial) | no voice |
| `nox` | short and round, round head, big expressive ears that droop when sad (`c06_s013`, `c07_s029`), **brass goggles with amber lenses** on the forehead, four-fingered hands, tool belt with the data cube, a wrench; grey jumpsuit with patched knees and oil stains | Felix voice: deadpan, fast, nerdy; jokes that turn sad. Taps things twice with the wrench (checks his math); juggles tools; never looks up when talking |
| `lyra` | **she**: slim, long-necked, **swept-back head fins**, a battered teal pilot's jacket over the jumpsuit, cup always in hand | Kira voice: terse, teasing. Catches and throws without looking; a bolt spinning between her fingers; barrel-roll swing in the chair. Faster than anyone on screen |
| `grunt` | massive rock-skinned prisoner: cracked stone plates for skin, tiny head, slab hands; Kirito's head reaches his belt (see contradictions) | Azgar voice, one word ("Was."). Slow, bored; scratches tallies on the table |
| `warden` | mechanical armour twice Kirito's height: pistons, hydraulic fists, chest plate, one **red visor slit**; Helix logo stamped on the shoulder. **Inside** (`c09_s029`): a small, grey, scared alien in a harness | Grav voice + helmet filter: slow, cold. Steam from the joints when tired; armour breaks in stages (`c09_s016`–`c09_s028`) |
| `director` | 50s, tall, perfect posture, slicked silver hair, charcoal three-piece suit, manicured hands, **silver planet-shaped tie pin** (the accent); tie crooked by `c10_s042` | Silas voice: low, unhurried, amused, never shouts until `c10_s034`. Taps the tie pin twice; smiles at charts like at a child's drawing |
| `broker` | thin grey alien, fingers twice human length (spider-drumming), **glowing collar** that pulses with each syllable (waveform); long robe. Must not read like the Warden's pilot: taller, smoother, collar always lit | Victor Hale voice + alien clicks; the collar "laughs" |
| `elena` | Elena Ruiz, 30s journalist: short jacket, hair tied up, camera bag, coffee mug always; Part 11: a **red scarf** that flies | Irene voice: serious, honest, a dry laugh. Pins photos hard enough to crack plaster; talks with her hands |
| `judge` | a hologram judge three times Kirito's size: blocky robed figure, glitching face, mouth a beat behind the voice | Gunnar Qualen; collapses into a line, then a dot |
| `system` | not a character: station PA; on screen as panels and speaker grilles | Octavia, radio filter |
| `supervisor` | middle manager: short-sleeve shirt, tie, ID badge, coffee stain, receding hair | Darren voice, brisk |
| `scientist` | **off screen** (voice from inside the office); at most a white-coat sleeve through the crack | Brandon voice |
| `pharmacist` | behind the glass: white coat, name tag, eyes on the register, never on her | Nina voice (see contradictions: the breakdown says "him") |
| `old_woman` | elderly, small, **knitted scarf** with a clear pattern (callback), worn coat, shaking fingers counting coins | Grandma Omy voice, quiet, polite |
| `old_woman_2` | a different elderly woman at the pharmacy in `c10_s063` | silent |
| `officer` | arrest-squad officer: black tactical gear, helmet, rifle with a laser, **silver Helix patch on the sleeve**; `swat` for the other five (seeded) | Chris voice: brash |
| `police_real` | investigators and police in `c10_s058`: plain uniforms and suits, **no patch** | silent |
| `helix_security` | two corporate guards in the top-floor chase (`c02_s031`): dark blazers, earpieces | silent |
| `summit_security` | the four guards in the aisle (`c10_s032`, `c10_s033`) | silent |
| `helix_soldier` | corporate soldiers in glowing alien-tech armour, cyan power core in the chest, Helix logo glowing on the chest, rifles (`c10_s047`–`c10_s053`) | silent; servo crackle |
| `tartarus_guard` | the station's armoured guards: heavy grey plate, helmet with a visor (white target brackets), baton; seeded squads | `guard` voice (Andy) for "Enjoy the view, Earthling" (`c03_s020`) and intake |
| `intake_guard` | the bored guard at the intake desk, helmet off, typing (`c04_s001`–`c04_s003`) | `guard` voice: "Species? … Give him a week." |
| `guard_1`, `guard_2` | the pair behind the pillar (`c07_s005`, `c07_s006`): guard_1 young and twitchy, guard_2 old, scarred visor, eyes on the floor | Andy whispering; Connery grumpy |
| `prisoner_rock` | rock-skinned prisoners (Grunt's kind but smaller and varied): stone plates, stamping feet | crowd |
| `prisoner_fourarm` | four-armed prisoners: broad, juggle crates, catch fists | crowd |
| `prisoner_insect` | insect prisoners: chitin, mandibles, buzzing wings | crowd |
| `prisoner_darkeye` | thin prisoners with huge black eyes (see in darkness, `c05_s034`) | crowd |
| `level9_inmate` | crazed Level Nine inmate with a chain (`c07_s024`), burnt and ragged | crowd |
| `prisoner_crowd` | seeded mix of the five types above for stampedes and railings; every type is first built at hero finish, the crowd reuses them | — |
| `father_kid` | a father with his kid on his shoulders in the queue (`c02_s008`, `c02_s010`) | silent |
| `commuter` | Earth background people (seeded coats, umbrellas); `bar_patron`, `reporter`, `audience`, `barista`, `jogger`, `kid`, `picnic_friend`, `tenant` (the stranger in his old flat), `aide`, `billionaire` (`c06_s016`, `c06_s019`), `anchor` (TV), `kael_official` | silent |
| `nox_drone` | Nox's little guard drone: round, one lens, fin, tiny laser; beeps; waits for Nox (`c07_s042`), later Lyra's message relay (`c08_s024`) | beeps |
| `nox_robot` | Nox's sparring junk: `vacuum_fists`, `forklift_mean`, `fist_bot` (three robots `c05_s055`); `scan_drone` (interrogation) | servo whines |

### Kirito: costume by place (user, 2026-12-16: clothes follow the place)
| costume (`outfit:`) | shots | what |
|---|---|---|
| `hoodie` | `c02_s001` (in bed) | the approved purple hoodie, slept in |
| `office` | `c02_s002`–`c02_s036` | white office shirt, narrow dark tie, grey trousers, black shoes, lanyard with the Helix badge; soaked by rain from `c02_s033` |
| `office_slept` | `c02_s037`–`c02_s040` | same shirt, untucked, tie gone (`c03_s001` says "still in the office shirt") |
| `office_torn` | `c03_s001`–`c03_s032` | shirt torn at the shoulder, lanyard ripped off, cuffs on |
| `jumpsuit_417` | `c04_s001`–`c09_s044` | grey prison jumpsuit, "417" stencilled big on the back, small on the chest. Wear by year: new and baggy (c04), worn (c05–c06), sleeves rolled, faded and patched (c07–c09). Bracelet with chain from `c04_s005`; earpiece in c01/c09 |
| `coat_old` | `c10_s007`–`c10_s022` | a worn long charcoal coat over a plain dark t-shirt, dark trousers, boots; bracelet under the cuff |
| `summit` | `c10_s023`–`c10_s062` | a dark jacket (seam pops at the shoulder `c10_s023`), plain dark t-shirt; jacket off and folded at `c10_s048` |
| `sweater` | `c11_s001`–`c11_s029` | plain **purple** knit sweater (his colour = home; proposal), jeans, sneakers; bare wrist; phone, wallet |
| — | `c01_s001`–`c01_s014` | `jumpsuit_417` year 100 (same as c09) |

**Build over a century:** the breakdown says his outline and arms grow thicker (`c05_s061`, `c07_s001`, `c07_s025`, `c08_s003`), but `docs/STYLE.md` says the build never changes (muscles were rejected). Proposal until the user decides: show it with a heavier ink outline, a lower, wider stance and planted feet; limbs at most +10 % from c07 on.

## 6. Shared new verbs (`do:`) and fx (`fx:`)
Use library verbs as they are (`stand`, `walk`, `turn`, `talk`, `point`, `reach`, `fist`, `shrug`, `phone`, `push_up`, `plank`, `kneel`, `get_up`, `fall_flat`, `stagger`, `catch_wrist`, `step_over`, `hold_hands`, `duck`, `slip`, `cover`, `flinch`, `stare`, `nod`, `smile`, `laugh`, `sit`, `lie_in_bed`, `run_away`).

**Prison life and gravity**
- `carry_tray` tray in both hands; with `g:` the arms sag and recover
- `heavy_walk` each step sinks into the plates; `g:` sets how much
- `stand_heavy_g` the struggle up from flat to one knee to standing under `g:`; fails or succeeds by `ok:`
- `drop_flat_g` instant collapse when the gravity kicks in, dust ring
- `scratch_tally` scratch marks into the wall with a spoon or fingernail
- `haul_chain` drag or hug a cargo chain
- `carry_shoulder` carry a huge load on one shoulder (reactor part, `c07_s001`)
- `hold_beam` catch and hold a falling beam on the shoulders, knees punching into the floor
- `drag_body` slide a prisoner across the floor by the arms
- `sit_crate`, `eat_bread`, `throw_crumb`, `tear_bread_half`
- `lift_by_collar` one-arm lift against a wall (Kael, later Kirito); partner verb `dangle`
- `flick_finger` the Grunt flick: tiny wind-up, a 2-frame snap
- `two_finger_salute` index and middle finger off the brow
- `chin_point` point with the chin
- `roll_neck` one slow neck roll (his tell at Level Nine and `c09_s025`)
- `offer_hand` / `pull_up_by_hand` the hand-up after the fight (`c05_s066`, `c05_s067`)

**Fight**
- `fist_clash` two fists meet at frame centre (Part 1/9)
- `palm_strike` open palm to the chest, target flies
- `redirect_throw` take an attacker's arm and spin him into another
- `shoulder_throw` over the shoulder or hip, smooth arc
- `block_combo` block three strikes in flowing arcs
- `sweep_aside` one loose arc of both arms that brushes off several fists (`c10_s049`)
- `skid_back` sliding on the back across plates, sparks
- `rise_from_wreck` stand up out of debris and brush off
- `crush_grip` squeeze a gauntlet or rifle until it crumples
- `catch_punch` catch a fist in one palm
- `tear_core` pull a power core out of armour like a plug
- `peel_off` gently remove a clinging guard and set him down
- `wall_run` land on floor, wall, ceiling when gravity flips (`c05_s057`)

**Lyra and Nox**
- `catch_blind` catch without looking (cup, drone, cube)
- `toss_bolt` flick a bolt at someone; `dodge_bolt` head tilt, torso twist away from a thrown bolt
- `barrel_roll_sit` swing the chair through a full circle with pipes as flight sticks
- `tinker` three tools at once on a device; `wrench_tap` two taps with the wrench
- `pull_lever` both hands, feet sliding
- `pound_glass` both fists on a barrier

**Holograms and screens**
- `scroll_hologram` swipe through floating documents, speeding up, then a dead stop
- `touch_hologram` one finger on a hologram, it glows where touched
- `spin_hologram` spin or dive the map with a finger
- `pull_rings_apart` both hands open the hologram containment rings
- `type_fast`, `type_one_finger` (careful, so the keys survive)
- `strip_rifle` blind field-strip and reassembly
- `record_phone` raise a phone to film through a crack

**Earth**
- `slap_snooze`, `brush_and_button`, `run_for_bus`, `thumbs_up`, `knock_freeze` (fist a centimetre from the door)
- `vault_desk`, `slide_under`, `shoulder_bash_door`, `sprint`
- `hands_up`, `pinned_floor` (cheek on the carpet, knee on the back), `strain_cuffs` (lunge against the cuffs), `headbutt_glass`, `press_window`
- `count_coins` (the old woman's shaking finger), `pin_photo`, `sip_coffee`, `straighten_collar`, `fold_jacket`, `unclip_bracelet`, `rub_wrist`
- `hold_cups_careful` two paper cups, elbows locked; `hold_hand_gentle` closing the fingers barely; `tap_ball`, `hop_scotch`, `check_phone`, `wave_through_glass`

**Shared fx (`fx:`)**, besides the library ones (`impact_frame`, `slowmo`, `freeze`, `flash`, `swoosh`, `speed_insert`, `reaction_insert`, `hold_after_impact`, `plank_flight`, `crowd_payoff`, `ring`, `glow`, `odometer`, `sticker_fact`, `title_stamp`, `rewind`, `blueprint`, `thermal`, `paper_flap`, `end_card`)
- `ghost_outline` the film's special device (§3); param `what:` (human, path, memory, weight, friend)
- `chalk_text` white chalk writing itself on a surface ("100 YEARS", "2G", "×2", "YEAR 40")
- `chalk_tally` tally marks scratching themselves on in time-lapse; param `from:`/`to:`
- `target_brackets` white corner brackets from visors and HUDs, converging and snapping shut
- `timer_display` the bracelet's LED digits; param `text:` ("02:00", "INSIDE: 100 Y · OUTSIDE: 5 Y")
- `counter_roll` a diegetic counter board or screen rolling digits ("CELLS OPEN", "EXPECTED VIEWERS")
- `stamp_text` a stamp slamming onto a document or screen ("IDENTIFIED", "PROCESSED", "DELIVERED ✓")
- `hologram` cyan-white self-lit hologram layer; `hologram_glitch` scan lines, dropped frames
- `pov_vignette` vignette narrowing and pulsing at the edges (breath, heartbeat, rage)
- `strike_arc` white arcs along strike paths and free-swinging arms
- `speed_lines`
- `shockwave_ring` the white ring rolling out from an impact (also of dust)
- `light_chain_burst` lamps bursting one after another down a corridor, glass raining
- `floor_crack_star` plates cracking in a star or spiderweb from a point
- `dust_rain` dust falling straight down at 20 G; `heat_haze` 10 G+ shimmer
- `gravity_ripple` the ring of bent light from the singularity; ships it touches freeze
- `spark_rain` sparks raining from broken lamps or panels
- `shard_spin` tally-wall chunks spinning past the lens in slow motion
- `paper_burst` papers exploding across the floor or lens
- `split_screen` 2–4 panels (`c05_s053`, `c08_s028`, `c09_s003`, `c06_s016`)
- `phone_banner` the reminder banner (§2)
- `warp_streaks` stars stretching into white lines (`c09_s042`)
- `frost_heat` frost growing, then red glow and steam (with `thermal` in `c07_s023`)
- Transitions in the `transition:` field use: `whip_pan`, `match_cut`, `body_wipe`, `particle_wipe`, `motion_cut`, `tilt_cut`, `iris`, `roll`, `hard_cut`.

## 7. Music (`music:`) and sfx naming
Music cues (one per run of shots; change cue only on a story turn):
- `tartarus_drone` low cello drone + distant alarm (`c01_s001`–`c01_s004`, `c03_s021`–`c03_s030`)
- `escape_drums` the Part 1 fight; returns as `breakout_drums` (`c09_s002`–`c09_s016`, building per hit)
- `earth_morning` light, ticking, slightly comic (`c02_s001`–`c02_s006`)
- `shortage_piano` sparse piano, one held note (`c02_s007`–`c02_s014`, `c06_s021`–`c06_s027`)
- `office_pulse` quiet synth pulse, dread behind the door (`c02_s015`–`c02_s030`)
- `chase_drums` fast drums (`c02_s031`–`c02_s033`)
- `night_strings` held strings, fear (`c02_s034`–`c02_s040`)
- `frame_job` cold, stamping bass (`c03_s001`–`c03_s017`)
- `last_view` a single sustained string note (`c03_s019`)
- `intake_low` heavy, sparse, the weakest prisoner (`c04`)
- `kael_theme` low brass and cello, gruff and warm (Kael scenes, `c05_s067`, `c11_s007`)
- `training_montage` drum loop built beat by beat over the years (`c05_s016`–`c05_s061`)
- `team_theme` the found family, light and warm (`c05_s035`–`c05_s052`, `c05_s069`, `c08_s024`–`c08_s033`)
- `archive_dread` (`c06_s004`–`c06_s020`); `grief_silence` near-silence with one heartbeat (`c06_s025`–`c06_s033`)
- `resolve` a rising line (`c06_s034`–`c06_s038`, `c09_s024`–`c09_s028`)
- `level_nine_hell` industrial, distorted (`c07_s009`–`c07_s027`)
- `nox_farewell` (`c07_s029`–`c07_s042`; cuts to nothing at `c07_s038`)
- `plan_clockwork` ticking heist cue (`c08_s006`–`c08_s023`)
- `elena_theme` rainy piano and soft guitar (`c08_s026`–`c08_s034`, `c10_s010`–`c10_s025`)
- `warden_duel` heavy drums and metal (`c09_s010`–`c09_s028`)
- `escape_launch` engine-roar swell (`c09_s034`–`c09_s042`)
- `earth_return` rain, muted, strange (`c10_s001`–`c10_s009`)
- `summit_build` slow tension (`c10_s026`–`c10_s046`); `summit_fight` (`c10_s047`–`c10_s053`)
- `verdict` rising, warm (`c10_s058`–`c10_s065`)
- `learning_to_live` warm piano, autumn (`c11`); the last warm piano note on `c11_s029`
- `silence` explicit no music (impact silences: `c01_s012`, `c05_s064`, `c07_s038`, `c09_s014`)

**sfx naming:** `<category>_<thing>[_<variant>]`, snake_case, the category being a folder of `sfx_library/` (`alarm`, `impact`, `metal`, `door`, `hydraulic`, `glass`, `debris`, `electric`, `ui`, `body`, `rain`, `crowd`, `ship`, `engine`, `explosion`, `heartbeat`, `whoosh`, `drone`, `mech`, `news`, `room`, `nature`, `rock`, `wind`). Examples: `alarm_station_klaxon`, `impact_bass_vacuum` (the vacuum + one bass hit), `metal_plate_buckle`, `hydraulic_piston_hiss`, `glass_lamp_burst`, `chalk_scratch`, `tally_scratch_spoon`, `ui_bracelet_beep`, `ui_hologram_flicker`, `ui_phone_buzz_reminder` (identical in `c02_s029` and `c11_s029`), `metal_handcuff_click` (identical in `c02_s040` and `c10_s058`), `ui_stamp_slam`, `body_thud_floor`, `engine_ship_roar`, `heartbeat_single`. New sounds not in the library are listed by the lint; fetch them once, CC0 only.

## 8. Contradictions and gaps found in the breakdown (for the lead and the user)
1. **Title card:** "no title cards" vs channel title stamp; no spoken title question (§3.1). Subscribe gag line and closing question to the viewer are missing from the verbatim text (§3.7, §3.8). No `FACT:` lines for stickers (§3.3).
2. **Bracelet origin:** never shown going on or the chain breaking; fixed in `c03_s032` / `c04_s005` (§2).
3. **Kael's salute** is called "the one Kael uses" but Kael never uses it before; plant it (§2). The wallet photo of the four (`c11_s011`) is never taken on screen; plant it.
4. **Kirito's build** thickens in the breakdown; `docs/STYLE.md` says the build never changes (§5).
5. **Grunt's size:** "his head reaches Grunt's belt" (about 2×) vs chalk "×3" (`c04_s010`). Proposal: Grunt is 2.4× Kirito's height with the head at the belt, keep the chalk "×3" as a joke on bulk, or change it to "×2" for the Warden only.
6. **Pharmacist:** the breakdown says "him" (`c02_s012`); `voices.yml` casts a female voice (Nina). Pick one before building.
7. **Years at 20 G:** "forty-two years living in exactly this" (`c09_s023`, chalk "42 YEARS") vs the transfer at year 40 and the escape at year 100 (60 years). Reading used here: they worked at Level Nine from year 40, but still sleep in cell 417 in the cell block (the tally wall stays there, as Parts 8–9 need).
8. **Kael and the Warden** are both about twice Kirito's height; keep them apart by silhouette (Kael thin and long, the Warden a wide block of armour).
9. **Lyra's ship in Parts 10–11** is not named; this bible uses Nox's ship (`cockpit`) with the robot doodle on the dashboard.
10. **Old woman** in `c10_s063` must not be the dead woman from Part 2 (`old_woman_2`).
