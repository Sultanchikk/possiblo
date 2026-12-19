# Production bible: What If You Woke Up in the Body of the World's Most Dangerous Villain?

Read this whole file before building anything for this film. It is written for the animation session: cast, effects, living backgrounds, sets and fights, so that nothing has to be added after the user sees a render. The script is `film/villain_body/script.md`; this file wins on how things look, the script wins on what happens.

Engine: the Descent studio `engines/descent/studio/` (read its `README.md` and `DIRECTING.md`). Every rule in `CLAUDE.md`, `docs/STYLE.md` and `docs/MOTION_RULES.md` applies; this file adds the film's own decisions.

---

## 0. The ten rules of this film (user, 2026-12-19)
1. **Every fight is dense with effects.** No hit without dust, smoke, a spark or debris; no landing without a dust ring; no fast move without a smear or speed lines. The full catalogue is section 3. If a beat has none of them, it is unfinished.
2. **The background is always alive.** Even in a quiet dialogue shot at least three things move behind the actors: traffic, people walking, screens playing, steam, rain, flags, birds, flickering signs. Section 4 lists the life of every set.
3. **Every character is a 3D human model** (studio rig `cast/body.js` + `cast/sculpt.js` heads, toon cel shading, ink outline), built from scratch for its role at the hero's finish, minor roles included.
4. **Kirito's own body** (chunk 1, the coffin in chunk 8, the news photo in chunk 6): the black stickman of the channel. All shots use the 3D hero `createHero(scene,{skyline:true})` (user, 2026-12-19: "оставляй 3D"), no 2D Kirito in this film. **Kirito inside Vale's body** (chunks 1 freeze, 2–12) is **Vale's 3D human model**: on screen he is a man, not a stickman.
5. **Read at a glance.** Every character has one silhouette and one colour accent nobody else uses (table in section 2).
6. **No copying.** Nothing resembles a real person or an existing comic hero (no chest emblems, no lightning-bolt logos on Flicker, no flag colours on Alden).
7. **Style of effects = the reference look:** flat cel smoke in 2–3 tones with an ink edge, flame tongues with hard edges, white anime spikes, radial lines. Never realistic volumetric smoke or photo particles.
8. **Nothing passes through anything** (Rule 5 in `CLAUDE.md`). Every hit lands on the surface; declared contact only with `world.allow`.
9. **Anger = clean zigzag mouth**, no teeth (all characters).
10. **No blood.** Damage shows as a split lip line, scuffs, torn cloth, dust on clothes, a bruise tint on the cheek at most.

---

## 1. Global look
- **Palette of the city:** night scenes in cool slate blue (#1d2433 shadows, #3a4a66 mid) with warm sodium street lights (#ffb45a) and the cold white of hero-tower light (#e8f0ff). Day scenes: overcast steel sky (#b8c2cf), warm stone (#cbb89a), glass reflections.
- **Hero tower and Alden:** ivory (#efe8da), silver (#b9bec6) and laurel green (#3f6b4a). Silver-and-green appears **only** on Alden, his tower, his banners and his guards. **No gold, no halo, no full cape on Alden** (user, 2026-12-19: the reference has a white-and-gold haloed hero with a gold cape; ours must not look like him). He wears a **half cape** (user, 2026-12-19: "пусть будет полуплащ"), see 2.3.
- **Vale:** black and charcoal (#1a1a1f, #2b2b33) with a deep wine lining (#5a1a2a) visible when the coat swings.
- **Gravity (Vale's power):** never a colour glow. It is shown by **distortion and behaviour**: a heat-haze ripple, lens warping, objects lifting with slow spin, raindrops hanging, dust rings pushed outward, a faint violet-black core only on the "one point" dot (#120a1f core, #6d5a9e thin rim).
- **Light:** one motivated key per shot, a crisp rim on every character, true blacks, bloom only on the hottest points (fire cores, Lumen's light, sparks).

---

## 2. Cast (build each as a full 3D model; ask the user to approve Vale and Alden before the rest)

| Character | Silhouette | Accent | Height |
|---|---|---|---|
| Vale's body (Kirito inside) | tall, long coat to mid-calf, flaring | wine lining | 1.93 m |
| Kirito (own body) | thin stickman, black top, grey jeans | curl on the head | stickman scale |
| Cyrus Alden | broad shoulders, long ceremonial coat, sash across the chest, upright | laurel-green sash | 1.88 m |
| Edgar | thin, straight as a rod, tea tray | white gloves | 1.78 m |
| Wren | athletic, short jacket, scarf tail | cobalt blue | 1.70 m |
| Flicker | wiry, forward lean, goggles | lime yellow | 1.75 m |
| Tether | broad, square, cable coils on both forearms | gunmetal + orange hooks | 1.95 m |
| Brand | tall, lean, long burnt coat | ember red | 1.90 m |
| Lumen (photo + light only) | smiling young man | pure white light | 1.80 m |
| Mother | small, cardigan | moss green | 1.62 m |
| Nia | small, 11, big raincoat | yellow raincoat | 1.40 m |

### 2.1 Dorian Vale's body (the hero on screen for most of the film)
- **Who:** the most wanted man in the city, 34, handsome in an easy, magazine-cover way. Now Kirito's soul is inside, so he **acts like Kirito**: unsure hands, shoulders slightly up, looks around a lot, polite. Only in chunks 10–12 does he move with Vale's body's confidence.
- **Build:** tall (1.93 m), long legs, lean athletic, broad but not bulky shoulders, narrow waist, long neck, big expressive hands with long fingers (the hands are a hero detail: a finger stops a 20-tonne screen).
- **Head and face:** oval face, strong straight jaw with a small chin cleft, high cheekbones, straight nose, wide mouth with a natural slight smile at rest. Eyes almond-shaped, dark grey-green irises (#4b5a52), dark lashes, thick straight dark brows. Hair: black, thick, swept back from the forehead with one loose lock falling over the right brow (it swings in action and is a good secondary-motion detail). Light stubble on the jaw. A thin old scar through the left eyebrow (a short white gap in the brow).
- **Skin:** warm light olive (#c99a78 lit, #8a6250 shade).
- **Costume A, "Vale coat" (chunks 1, 2, 3, 10, 11, 12):** long charcoal wool coat to mid-calf, double-breasted, high collar that can stand up, deep wine satin lining, back vent that splits and flares when he moves, wide cuffs with three dark buttons. Under it a black fitted suit, black shirt without tie, top button open. Black leather boots with low heels. **Wear:** in chunk 1 and the finale the coat is torn: the left sleeve ripped at the shoulder seam, the hem shredded, scorch marks, dust and water stains; one boot scuffed silver at the toe.
- **Costume B, "cell smock" (chunks 4, 5):** grey loose cell smock with a white stencil "H-01" on the back, grey trousers, barefoot. The gravity cuffs: matt black blocks 8 cm long on each wrist, blue LED strip that blinks every second, a seam where they split in chunk 5.
- **Costume C, "base gear" (chunks 6–9):** black training shirt with sleeves pushed to the elbows, black cargo trousers, the same boots, wrist wraps (dark grey tape).
- **Costume D, "funeral" (chunk 8):** a long black hooded rain coat over costume C; the hood shadows the face down to the mouth.
- **Expressions needed:** shock (eyes wide, brows up), polite confusion, pain (one eye shut), strain (jaw clenched, lip line pressed), quiet smile with a split lip, calm focus (half-lidded eyes) for the "one point".
- **Signature poses:** hands raised at shoulder height (surrender), one finger up under the thrown screen, the open palm toward the camera before a gravity move, kneeling on one knee exhausted.

### 2.2 Kirito (own body; chunk 1, the news photo in chunk 6, the coffin in chunk 8)
- The channel's black stickman, user's own design, **do not restyle**: `createHero(scene,{skyline:true})` for 3D (black long-sleeve top, grey jeans with belt, black boots, curl on the head, face K). In ordinary wide shots use the 2D Kirito. **2D Kirito** (user, 2026-12-19): `engines/descent/studio/scenes/lance/hero417.js` (the 2D model: face, clothes, body drawing), `hero.mjs` (2D/3D integration), `rig.mjs` (bones and motion).
- **Costume:** laundromat apron over the top: dark teal canvas apron (#25484a) with a white embroidered "PELL ST. LAUNDRY" on the chest pocket, a pen and a cape tag in the pocket, ties at the back. Earbuds with white cables in chunk 1 (walking home). **Walking home (c01 s036–s049), costume `walk_home`:** apron off, hood up in the rain as the script says (user, 2026-12-19: "следуй по сценарию"): a black hooded top, otherwise his usual look.
- **In the coffin (chunk 8):** only glimpsed under the open lid line from far away; no close-up of the face. Keep it gentle.

### 2.3 Magister Cyrus Alden (antagonist)
- **Who:** the city's head hero, 52, looks like a saint on a poster and smiles for every camera. Inside: cold, calm, patient. He never raises his voice. His smile drops only when the cameras are off (chunk 4).
- **Build:** 1.88 m, broad chest and shoulders, upright military posture, chin slightly raised, moves slowly and precisely; he floats rather than flies (straight body, feet together, coat hanging still, like a figure on a monument).
- **Face:** square face, deep-set pale blue eyes (#a9c4dd), crow's feet, a long straight nose, thin lips, a short neatly trimmed silver beard and moustache. Silver-white hair, combed back, short at the sides. Laugh lines when smiling; when cold, the face goes flat and the eyes narrow.
- **Costume:** an ivory long ceremonial coat to mid-shin, single-breasted with a row of small silver buttons, a stiff stand-up collar with a thin **silver collar ring** at the throat (where the note is pinned in chunk 12), silver piping on the cuffs and hem, a back vent. A **laurel-green silk sash** from the right shoulder to the left hip, fixed with a round silver brooch shaped like a laurel leaf. Pale-grey fitted trousers, ivory leather boots with silver heel plates, ivory gloves. A **half cape** (user, 2026-12-19): ivory, short, from the left shoulder to the waist, silver edge, fixed under the collar ring; it hangs still when he floats and snaps in wind and fights (secondary motion, 3.7). **No full cape, no halo, no gold, no emblem on the chest.** The half cape's exact cut is shown to the user with Alden's design.
- **Powers (all stolen, each with its own look):** ice (pale cyan crystals, frost mist), fire (orange tongues with a yellow core), lightning (white-violet branching arcs), wind (white streak lines with leaves), stone (pavement slabs rising), the white beam (chunk 8, a pure white line with a hot core), **Lumen's light** (soft pure white glow with a faint warm halo, rays). Each power appears with a quick flash of the victim's ledger photo as an insert in chunk 11.
- **Soul erase (chunks 1 flash, 4):** grey smoke-like light pouring from his palm into the target's eyes.
- **Expressions:** the public smile (warm, teeth hidden), the private flat stare, the frown when the erase fails, the shock when Lumen's light shows on live TV.

### 2.4 Edgar (the butler, mentor)
- **Who:** 71, Vale's butler for 31 years. Dry, precise, never in a hurry, never praises. Says "Again." Carries a tea tray in almost every scene and never spills it, even when the room floats (running gag).
- **Build:** thin, 1.78 m, very straight back, long neck, long thin hands.
- **Face:** long narrow face, high forehead, hooked nose, thin grey moustache, deep lines from nose to mouth, heavy-lidded grey eyes, raised left eyebrow as his default "comment". White hair, thin, perfectly parted on the left.
- **Costume:** black tail-less butler suit (black jacket, black waistcoat with a silver watch chain, white shirt, black tie), white cotton gloves, polished black shoes. In chunk 10 a few strands of hair come loose, nothing else changes.
- **Props:** silver tea tray, white porcelain cup and saucer with a thin black rim, teapot, sugar bowl with tongs, one teaspoon (he uses it to flick on the evidence board in chunk 6).
- **Moves:** small, economical; lands on his feet with the tea after floating (chunk 7); dusts his sleeve after breaking out of the ice (chunk 12).

### 2.5 Wren (the honest heroine, ally)
- **Who:** 29, has hunted Vale for six years, trained by Lumen. Serious, quick, says little.
- **Build:** 1.70 m, athletic runner's build, light on her feet, low stance in fights.
- **Face:** heart-shaped face, freckles over the nose, wide dark brown eyes (#4a3426), straight brows, a small scar on the chin. Hair: dark auburn (#6b2f22), tied in a high short ponytail; loose strands around the face.
- **Costume:** cobalt-blue (#1f4fae) fitted hero suit with dark-grey panels on the sides and the inner arms, a short cropped dark-grey jacket over it with rolled sleeves, a long cobalt scarf whose two tails trail behind her (great secondary motion), grey fingerless gloves, dark boots with blue soles. In chunk 9 the jacket is off and her hands are bare and empty.
- **Power, "echo":** she replays the last minute of a place. Look: glowing translucent blue ghost figures (#5fa8ff, 40 % opacity, ink-free soft edges, thin horizontal scan lines moving upward) that repeat what happened, with a crystal shimmer sound. Ghost raindrops hang crooked where gravity was used (chunk 9). In chunk 11 the ghost is giant, projected over the plaza.
- **Fighting style:** dodges by reading her own echo of the opponent a split second early: slides, rolls, kicks; never punches through a shell.

### 2.6 Flicker (hunter, speed)
- **Who:** 26, cocky, chews gum, Alden's fastest. Speaks fast.
- **Build:** 1.75 m, wiry, long legs, leans forward even standing.
- **Face:** narrow face, sharp chin, buzz-cut bleached hair, thin smirk, quick darting eyes; amber-tinted wrap-around goggles pushed up on his forehead when still, down when running.
- **Costume:** lime-yellow (#c7e83a) and black sleek runner suit, black panels on the shoulders, ribbed knee guards, black running shoes with lime soles that glow faintly when he runs. No emblem.
- **Power look:** lime afterimages (5–8 ghost copies fading along the path), speed lines, a fan of fists, a sonic crack ring where he stops, scorched footprints and pebbles flying in his wake. When slowed (chunk 10) the afterimages crowd together and his steps sink in the floor dust.

### 2.7 Tether (hunter, cables)
- **Who:** 40, quiet, heavy, a professional.
- **Build:** 1.95 m, very broad, square torso, thick forearms.
- **Face:** wide flat face, broken nose, small eyes under a heavy brow, shaved head, a short dark beard.
- **Costume:** gunmetal-grey padded armour suit with riveted plates on the chest and shoulders, a wide utility belt; on both forearms big steel cable reels (cylinders with a slot) and on the cable ends orange (#ff7a1a) grappling hooks.
- **Power look:** braided steel cables that fire straight and whip, then wrap tight with a metallic zip sound; they spark when they scrape stone. Cables are real geometry, never pass through bodies (declared contact on the wraps).

### 2.8 Brand (hunter, fire)
- **Who:** 45, cynical, smokes; the one at the funeral "to make sure".
- **Build:** 1.90 m, lean, long arms.
- **Face:** long gaunt face, hollow cheeks, deep-set dark eyes with red rims, a sharp widow's peak of black hair going grey at the temples, burn scars along the left jaw and neck.
- **Costume:** long dark-brown fire-proof coat with scorched hem and singed cuffs, black high-neck shirt, heat-resistant gloves with the fingertips burned away, heavy boots. Ember-red (#e2462a) only from his fire.
- **Power look:** cel fire tongues (hard-edged orange outside, yellow core, dark red tips), heat shimmer around him, floating embers, a pilot flame on one fingertip when idle; when starved of air (chunk 10) the flames shrink, sputter and pop out, leaving smoke curls.

### 2.9 Lumen (only in photos and in his light)
- 30, a kind open face, short curly light-brown hair, a dimple, a light-grey hero jacket; in the photo light glows around his hands. His light is a soft pure white with a faint warm halo and fine rays.

### 2.10 Kirito's mother and Nia
- **Mother:** 49, small, tired kind face, dark hair in a low bun with grey streaks, moss-green cardigan (#5e7048) over a black dress at the funeral, black umbrella. In chunk 12 a cardigan over a T-shirt, folding capes.
- **Nia:** 11, round face, big dark eyes, short black bob with a clip, a yellow raincoat too big for her (#f2c230) over a black dress at the funeral, holding a drawing (a boy in an apron folding a cape, crayon style). In chunk 12 she folds capes at the counter, gold trim inside.

### 2.11 Extras (each built as a proper 3D person, at least 12 distinct variants for crowds)
- **Coffee seller (c02):** 60s, round, apron, cap; drops the cup.
- **Window cleaner (c03):** in a cradle on the 30th floor, squeegee, shocked face.
- **Tourists, commuters, crowd:** mixed ages, builds and skin tones; coats, umbrellas, phones held up; idle loops, not synced. Crowd in the plaza: 50,000 implied by layered stands, near rows fully 3D, far rows simpler, all moving.
- **Tower guards (c05):** ivory riot armour with silver visor lines and a green stripe on the shoulder, batons; they tumble when gravity flips.
- **News anchor (screens):** a neutral studio look, original.
- **Woman in the crowd (c12):** 30s, scarf, points at Alden.

---

## 3. Effects catalogue (use all of these; each line says the look and where it goes)
Engine names: existing `fx/toonfx.js` = `smokePuffs`, `smokeColumn`, `fire`, `dustBurst`, `motes`, `sparks`, `lightShaft`. Everything else is **NEW**: build it once in `engines/descent/studio/fx/` (one module per task, per the studio rules) and reuse.

### 3.1 Contact and impact
| Effect | Look | Use |
|---|---|---|
| Hit spark | white tapered anime spikes with an ink edge at the contact point, 0.2 s, held through freezes | every hit |
| Impact frame | 2–3 frames: inverted black-and-white silhouette + radial lines, then 1 frame 60 % white | 1–3 biggest hits per chunk (marked in the script) |
| Shock ring | thin white ring expanding from the contact point, fades in 0.3 s; a second ring of dust on the ground | big hits, landings, gravity pulses |
| Camera shake | 0.3 s decaying shake after an impact, never otherwise | impacts |
| Hit-stop | 2–4 frames of frozen motion at contact before the knockback | every landed hit |
| Swoosh arc | white arc of the hand or foot path, stays 0.45 s and fades | every strike and throw |
| Smear frame | 1–2 frames of stretched limb or body along the motion | fast strikes, Flicker, throws |
| Speed lines | thin white lines parallel to the motion, or radial for a push-in | runs, falls, charges |

### 3.2 Smoke, dust, debris
| Effect | Look | Use |
|---|---|---|
| Cel dust puff | 3–6 round puffs in 2 tones (light warm grey, shadow grey) with an ink edge, expanding and fading | every footfall push-off in action, every landing, every skid start |
| Dust ring | a flat ring of puffs pushed outward along the ground | landings, gravity pulses, the black dot |
| Skid trench | two grooves carved behind the feet, sparks and pebbles kicked up, dust curling along | knockback skids (c01, c11) |
| Debris | stone chunks and gravel with spin and bounce, little dust puff on each bounce | craters, wall hits, the dam door |
| Crater + cracks | radial cracks drawn into the ground, raised rim, small chunks | c03 landing, c12 Alden pressed down |
| Cel smoke column | big puffs in 3 tones like the reference (dark slate, mid, light rim on the lit side) rising and rolling | explosions (c10 door), fires, the cemetery beam |
| Smoke curl | thin wisps after a flame goes out or from a scorch | Brand's hands, scorch marks |
| Steam | soft white wisps rising and fading | laundromat, alley grate, hot water, the cemetery after the beam |
| Dust motes | slow floating specks in light beams | interiors: laundromat, dam hall, training hall |

### 3.3 Elements
| Effect | Look | Use |
|---|---|---|
| Cel fire | hard-edged tongues (orange, yellow core, dark red tips), flicker on 2s, embers rising | Brand, Alden's fire |
| Embers | tiny orange dots drifting up, some blink out | around fire |
| Heat shimmer | screen-space ripple above heat | Brand, the white cell |
| Ice | pale cyan faceted crystals growing in 3–4 steps, frost mist curling, a crack sound | Alden's ice, Edgar's ice block |
| Lightning | branching white-violet arcs, 2–3 frames each, afterglow on surfaces | Alden |
| Wind | white streak lines, leaves and paper carried along, cloth snapping | Alden's wind, high-altitude falls |
| White beam | a straight white line with a hot core and a glow sleeve, leaves a burning trench | c08 |
| Lumen's light | soft pure white with a warm halo and rays, lights faces in the crowd | c12 |
| Water | splash crowns, droplets, puddle ripples, sheets of water | fountain, river, rain |
| Rain | layered streaks at three depths, splashes on surfaces, drips from edges | c01, c02 night, c08, c09, c11, c12 |

### 3.4 Gravity (the film's signature, shown by behaviour, not glow)
| Effect | Look | Use |
|---|---|---|
| Shell ripple | a thin transparent bubble around Vale's body that refracts the background and ripples from each impact point | every blocked hit |
| Shell flicker | the bubble stutters on and off like a failing bulb, with the POV grey vignette | when he is tired (c03, c05, c11) |
| Lift | objects rise slowly with a gentle spin and wobble, dust falling off them | coin, car, teacups, headstone, cars in c01 |
| Hanging drops | raindrops or water stop in mid-air, bent into rings or lines | alley, c01 freeze, fountain, cemetery roof |
| Heavy press | the ground bowls in, dust ring pushed out, people or things flatten slowly | Flicker in c10, Alden in c12, the car cube |
| Down-flip | everything loose falls toward the ceiling in one sweep, cables go slack | c05 cell |
| Lens warp | screen-space bending of lines around a point | the black dot |
| Black dot | a tiny matt black sphere with a thin violet-black rim, light and particles spiralling into it like water into a drain | c12 |
| Crooked rain | in Wren's echo, raindrops hang slightly tilted where Vale passed | c09 |

### 3.5 Power-specific
- **Flicker:** lime afterimages, fan of fists, sonic crack rings, scorched footprints.
- **Tether:** cable whip arcs, metallic sparks on scrape, tight wraps with real contact.
- **Wren:** blue echo ghosts with scan lines and a crystal shimmer.
- **Alden:** each stolen power with a 0.5 s ledger-photo insert in c11; the grey erase smoke in c04.

### 3.6 Camera and screen devices
- POV vignette (grey edges pulsing with a heartbeat) when exhausted.
- Zoom blur on fast push-ins; whip-pan blur between shots.
- Slow motion for anticipation, snap back to full speed on the hit.
- Freeze frame with particles still drifting slightly (c01, c11).
- VHS rewind with scan lines and tape whirr (after the cold open).
- Match cuts listed in the script (screen cracks to the folds of a real cape, eyes opening).
- Chalk and blueprint overlays for numbers ("GRAVITY SHELL", "8 G", "x5", "1/6 g", "≈ 1 000 000 000 t").
- Sticker fact on every `FACT:` line; odometer on spoken stat numbers (`docs/SIGNATURES.md`).
- End card and closing turn to camera.

### 3.7 Secondary motion (always on)
Coat tails and hem, Vale's loose lock of hair, Wren's scarf tails, Alden's half cape, Edgar's watch chain, apron ties, umbrellas, hood edges, cables swaying, earbud cables, paper in the wind, Nia's drawing, cups rattling.

### 3.8 From the user's reference frames (2026-12-19): add all of these
The user sent nine contact sheets of the reference fights and asked that every effect in them is in the film from the first render. The effects, in the style, not the scenes:
| Effect seen in the reference | How we use it |
|---|---|
| Impact crater with **glowing molten cracks**: broken plates of pavement with hot orange-gold light in the seams, a white flash core, raised rim | c03 landing, c11 Vale thrown into the ground, c12 Alden pressed down (our light colour: hot white-orange, never Alden's accent) |
| **Light pillar**: a thin white beam shooting up into the sky from a big impact, seen from far away | c11 the first big hit on the plaza, seen from a rooftop wide |
| **Mushroom of cel smoke** after an impact: big puffs lit warm orange on top and lavender in the shade, rolling up and out, small figures flying out of it | c10 dam door, c11 café smash, c12 the final press |
| **Low-poly debris with ink edges**: angular stone chunks, some flying past the lens, some settling with dust | every crater, wall hit and the torn screen frame |
| **Sketch overlay frame**: for 1–2 frames the debris and ground are redrawn as white line art over a pale wash (a stylised flash) | the 1–2 biggest impacts per fight, alternating with the inverted impact frame |
| **Cracks under the feet** when a heavy character stands or lands; concrete crumbling with chunks when a hand grips a pole or ledge | Vale landing (c03), Vale's grip on things in close-up (c01, c11), heavy press (c10, c12) |
| **Radial speed-line burst** behind a character at a dramatic turn or reveal | Alden's reveal moments, Vale's "one point" moment |
| **Glass shatter**: big shards with white glints and small fragments, flying toward the camera | c05 89th-floor window, c11 café front |
| **Flight trail**: long thin streaks with small sparkles behind a flying or falling body | Alden floating fast, Vale's jump to the 30th floor and fall in c05 |
| **Live-broadcast overlays** on drone and news shots: "LIVE" tag with a red dot, an original news-channel logo, camera frame corners | every drone POV in c01, c11, c12 (our own channel name, e.g. "CITYWATCH 24", never theirs) |
| **Scope / camera lens POV**: a round lens view with a red recording dot | a drone camera locking onto Vale in c11 |
| **Top-down impact**: shockwave rings and a ring of dust or embers spreading across a plaza seen from above | c01 skid, c11 big hit |
| **Phone screen labels** popping onto a live video with a speed-line burst ("HERO", "VILLAIN") | c02 the 20 phones filming Vale: one phone close-up, the label "VILLAIN" pops on his face |
| **Energy charging**: particles and short streaks converging into a glowing point with sparkle spikes, then a projectile with a motion trail and a shock ring on contact; small electric arcs around the hand | Alden's white beam (c08), Lumen's light (c12) |
| **Concentric hit rings** over the body at the contact point | every blocked hit on Vale's shell |
| **Breath puff with frost particles** out of the mouth after a hit to the body | Brand or Flicker hit hard in c10; Vale hit in c11 |
| **Sparkle glints** on metal, glass and jewellery | Alden's collar ring, cuffs, Edgar's tray, the coin |
| **Sweat drops** flying off on a hit, a single drop on the temple in close-ups | every close-up of strain |
| **Bokeh city lights** in the background of close-ups | every night close-up |
| **Living city behind the action**: lit windows with silhouettes cheering or filming, flags waving, steam from rooftop vents, distant lightning in the clouds, cars | c01, c11, c12 plaza and every rooftop |

---

## 4. Living backgrounds (every set, every shot: at least three moving layers)
| Set | What always moves |
|---|---|
| Laundromat (c01, c12) | dryer drums turning with clothes tumbling, steam from the press, a flickering tube light, a ceiling fan, the TV in the corner, rain on the window, a car passing outside with headlight sweep |
| Night street and alley (c01) | rain at three depths, steam from a grate, a flickering bakery sign, a distant car crossing, a cat on a bin, water dripping from a pipe |
| Kirito's bedroom (c02) | curtain moving in the draft, clock hand, phone screen lighting up, neighbour's window light switching off |
| Penthouse (c02) | city at dawn below: traffic streams, helicopter, clouds drifting, sheets settling |
| Downtown street (c02, c03) | cars and buses in both directions, pedestrians walking and stopping to stare, pigeons, a giant screen playing the news loop, a coffee cart's steam, traffic lights changing, flags on poles |
| Hero tower exterior (c02, c03) | tourists, a fountain, laurel-green banners in the wind, a tour guide's flag, drones, pigeons taking off |
| Rooftops (c03, c09) | antenna lights blinking, water tower drip, laundry on lines, a plane far away, city lights shimmer |
| White cell (c04, c05) | lamp hum flicker, the wall counter ticking, heat shimmer, the camera's red light |
| Tower corridor and window (c05) | alarm lights rotating, guards running in the background, papers sliding |
| River and dam (c05, c06) | river current, moon reflection, mist over the water, insects, blinking dam lights |
| Dam hall and evidence room (c06, c09) | water roaring behind glass, turbines turning, monitors looping footage, dust motes in lamp beams, a pendulum clock |
| Training hall (c07) | turbine shaft turning, light through high grilles moving with clouds, chalk dust, tally marks |
| Cemetery and church (c08) | rain, umbrellas trembling, crows on a fence, leaves blowing, a bell rope swinging, candles in lanterns |
| Plaza (c01, c11, c12) | rain, 50,000 people in layered stands (idle, pointing, filming, ducking), news drones with red lights, giant screens, flags, steam from vents, a news van with a rotating dish |

---

## 5. Sets (build list; clutter list first, ≥ 5 parallax layers, depth of field)
1. **Pell Street laundromat:** washers and dryers in rows, folding counter, racks of hero capes with "TOWER ORDER" tags, a TV, vending machine, plastic chairs, posters, a cat-shaped clock. Warm tube light, steam.
2. **Alley behind the bakery:** brick walls, dumpster with a lid, puddles, a grate with steam, fire escape, pipes, a bakery back door with a sign, bin bags, a cat. Wet reflections.
3. **Kirito's bedroom:** tiny, single bed, shelf with a cup, posters, laundry pile, window to a brick wall.
4. **Vale's penthouse:** 60th floor, glass wall, silk-sheet bed, marble bathroom with a big mirror, the coat on a chair.
5. **Downtown street:** six-lane avenue, coffee cart, giant LED screen on a building, shops, bus stop, a city bus (built as a real model with interior seats visible).
6. **Hero tower:** ivory spire with a silver crest and laurel-green banners, wide stairs, fountain, glass entrance.
7. **Rooftops at the 30th floor:** HVAC units, railings, antennae, a window-cleaner cradle.
8. **Plaza:** a tower block on one side with a **giant LED screen** (about 20 × 11 m, steel frame bolted to the wall, playing the news with Vale's face and a red "WANTED" banner; it is torn off and thrown in c01 and c11, then cracks from the fingertip outward across the face), a fountain, lampposts, a stage, stands for the crowd, giant screens, a news van, café fronts with chairs.
9. **White cell:** curved white walls, lamp wall, ceiling cable mounts, a wall counter, a camera with a red light, a door with a hiss seal.
10. **Tower corridor and window:** white corridor, alarm lights, an 89th-floor window over the river.
11. **River and dam:** the river at night, a 200 m concrete dam with a spillway, the hidden palm-scan door.
12. **Dam interior:** long hall with water roaring behind thick glass, six ceiling turrets, the evidence board room (photos, red strings, monitors), Edgar's tea table, stairs.
13. **Turbine training hall:** huge turbine shafts, concrete floor with tally marks, an old car, benches, high grilles.
14. **Cemetery and church:** wet grass, headstones of many shapes, a stone angel, trees, a small church with a roof walk, the coffin with umbrellas around it.
15. **Night rooftops with a water tower (c09).**

---

## 6. Fights, beat by beat (use the effects in section 3 on every beat)
- **c01 cold open:** ice-fist hit → skid trench with sparks and dust → three cars lifted (lift + dust falling off) → lightning cuts them (arcs, metal halves tumbling, sparks) → fire punch on the shell (shell ripple, hit spark) → through the fountain (water sheet hangs) → Alden tears the LED screen off the wall (bolts shriek, sparks, glass dust, cables whipping, the picture still playing) → throw (swoosh, speed lines, rain streaks bending) → freeze on one finger (cracks spreading across the face on the screen, hanging drops ring, knees trembling).
- **c03 chase:** Flicker's fan of fists (afterimages, shell ripples) → bus flip (sparks, glass, skid) → jump to the 30th floor (speed lines, wind) → Tether's cable yank (whip arc, sparks) → fall and crater (impact frame, crack ring, car alarms) → Brand's fire wall bent around the shell (fire, embers, heat shimmer) → shell flicker, POV vignette → cables wrap, cuffs click.
- **c05 escape:** real punch on bare skin (hit-stop, spark) → down-flip of the room (everything falls to the ceiling, lamps burst with sparks, cuffs split) → corridor on its side (guards tumbling, papers) → window shatter (glass shards with glints) → fall and 8 G pull-out (wind streaks, spray, chalk "8 G").
- **c08 cemetery:** Brand's fire curved into the stone angel (stone chunks, smoke) → rain dome over the mourners (drops sliding on the dome) → headstone wall (lift, grind, dust) → Wren's slide and water sheet (splash, echo ghosts) → her kick on the shell (ripple, one frame upside down) → white beam (trench, steam, smoke column).
- **c09 rooftop chase:** echo ghosts cutting off turns, crooked rain, boots on tin.
- **c10 siege:** door explosion (impact frame, smoke column, debris) → Flicker pressed (heavy press, dust ring, afterimages crowding) → Tether yanked to the ceiling (cable twang, crash debris) → air poured down (fire sputters, smoke curls) → teacup spinning in the empty corridor.
- **c11 plaza beating:** ice fist (photo insert), lightning (photo insert), wind (photo insert), stone wave (photo insert) → café smash (chairs, glass) → Kirito on his back (shell flicker, vignette) → screen throw and catch (as c01) → Wren's giant echo replay on the screens.
- **c12 one point:** black dot (lens warp, spiral) → every power drained into it (fire, ice, lightning, wind spiralling in) → Lumen's light on live TV → note pinned → three pulls (boots, cape, body; cracks in rings, impact frame) → Edgar breaks the ice (shards, frost mist) → applause.

---

## 7. Before every render (checklist)
- Every hit has a spark, hit-stop and a reaction with physics; the biggest ones have an impact frame.
- Every landing and push-off has dust; every fast move has a smear or speed lines.
- At least three moving layers behind the actors in every shot.
- Secondary motion on every cloth and hair item listed in 3.7.
- Nothing passes through anything (`--qa` clean).
- Colours: silver and laurel green only on Alden and his tower, no gold anywhere on him; blue only on Wren; lime only on Flicker.
- Gravity is shown by behaviour (ripple, lift, hang, press), never by a coloured glow, except the black dot's thin rim.
