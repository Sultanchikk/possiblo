# Chunk 3, The fall: shot list

All times are from the start of the chunk (0:00 = 2:45 of the film). Generated from `engine3/post/c3_timeline.py` (the source of truth; edit there, then regenerate with
`python3 post/c3_timeline.py > table` and paste). 30 fps, 1920x1080.

**Length: 3:58 in 109 shots** (median 2.0 s; inserts 0.6–1.4 s). The script slot says 2:45–4:15 (1:30), but the voice
alone is about 2:40 (n3 37 s + n4 61 s + about 60 s of dialogue) plus three silent scenes, so the slot cannot hold it.
Chunk 3 runs 2:45 → 6:43. The lead must shift the later chunks.

## Changes against the script's shot list
- Split for pace: every long beat is broken into 1.5–2.5 s shots (59 → 109). Shot/reverse is written out line by line.
- **No "hair streaming"** in the fall: Kirito has the glossy ball head (user's design). Bubbles stream instead.
- **No separate diagram screen** for the air pocket (STYLE: explanations happen inside the shot). The camera pulls out
  through the rock and chalk draws the upside-down glass (s28).
- Depth counter, the 1:50 timer, "NALU, chief", "280" and "2 weeks later" are chalk inside the shot.
- s36 is a callback to Chunk 2 shot 8 (the zoom on the old man's face): Nalu's close graded as that grainy screen.
- The fist hits (s95–s97) are the chunk's one three-beat moment: heartbeat, impact frames on hit 1, the flame jumps.
- The fall itself (s09–s11) uses anticipation (s09 stillness), slow-mo on the rail and the splash as the impact.

## Voice cuts
- **Dialogue:** the pre-cut clips from `film/lines/` (rows of chunk 3 in `film/lines/INDEX.md`), used whole, never re-cut.
- **Narration:** cut here from `film/Trench_TTS/n3.mp3` and `n4.mp3` (times = speech start/end in the file; pad 0.05 s). Found with silencedetect (-40 dB, 0.15 s) and matched to the script text. The phrase count matches: n3 holds the 10 NARRATOR lines of "The fall", n4 the 15 of "Why he trains". **Not checked by ear.**

| Cue | Source | Line | Shot | Chunk time |
|---|---|---|---|---|
| N1 | `Trench_TTS/n3.mp3` 0.00–2.23 | No body means no questions. | s01 | 0:00.50 |
| N2 | `Trench_TTS/n3.mp3` 2.54–5.65 | And the trench below this rail is eleven kilometers deep. | s05 | 0:08.00 |
| G1 | `lines/guard_01.mp3` (whole clip, 2.46 s) | Sorry, kid. Boss's orders. | s06 | 0:11.40 |
| K1 | `lines/kirito_kid_04.mp3` (whole clip, 2.56 s) | You were in my house. I saw you. | s07 | 0:14.00 |
| G2 | `lines/guard_02.mp3` (whole clip, 2.25 s) | I know. That's why you're here. | s08 | 0:16.80 |
| N3a | `Trench_TTS/n3.mp3` 6.16–6.91 | Ten meters. | s13 | 0:25.90 |
| N3b | `Trench_TTS/n3.mp3` 7.30–10.25 | The pressure has doubled. Your ears scream. | s14 | 0:27.60 |
| N4 | `Trench_TTS/n3.mp3` 10.57–12.89 | Thirty meters. The light turns blue. | s15 | 0:30.90 |
| N5 | `Trench_TTS/n3.mp3` 13.26–15.43 | Sixty meters. It turns black. | s16 | 0:33.50 |
| N6a | `Trench_TTS/n3.mp3` 15.86–18.92 | A normal person blacks out after about two minutes without air. | s17 | 0:36.00 |
| N6b | `Trench_TTS/n3.mp3` 19.27–21.58 | You have used one minute and fifty seconds. | s18 | 0:39.30 |
| N7 | `Trench_TTS/n3.mp3` 21.93–23.32 | You wake up breathing. | s25 | 0:52.00 |
| N8a | `Trench_TTS/n3.mp3` 23.71–27.15 | Air gets trapped in the rock down here, like in an upside-down glass. | s26 | 0:53.70 |
| N8b | `Trench_TTS/n3.mp3` 27.54–29.91 | The tribe has lived in it for eight hundred years. | s28 | 0:58.80 |
| K2 | `lines/kirito_kid_05.mp3` (whole clip, 2.51 s) | Where am I? Who are you? | s31 | 1:05.40 |
| L1 | `lines/nalu_01.mp3` (whole clip, 4.31 s) | Easy. You're safe. You were sinking. I pulled you out. | s32 | 1:08.00 |
| N9 | `Trench_TTS/n3.mp3` 30.31–32.48 | His name is Nalu. He is the chief. | s34 | 1:12.40 |
| N10a | `Trench_TTS/n3.mp3` 32.87–34.17 | He's two hundred and eighty. | s35 | 1:14.80 |
| N10b | `Trench_TTS/n3.mp3` 34.49–36.73 | Your father zoomed in on his face six months ago. | s36 | 1:16.40 |
| K3 | `lines/kirito_kid_06.mp3` (whole clip, 2.17 s) | Mom... Dad... | s39 | 1:22.00 |
| L2 | `lines/nalu_02.mp3` (whole clip, 3.24 s) | Eat. Then sleep. We'll talk when you're ready. | s41 | 1:26.10 |
| M1 | `Trench_TTS/n4.mp3` 0.00–3.58 | The first friend you make down here is Toa. He's ten, like you. | s43 | 1:31.70 |
| M2 | `Trench_TTS/n4.mp3` 4.11–7.00 | He brings you a fish every morning, because you can't catch your own. | s45 | 1:35.50 |
| M3 | `Trench_TTS/n4.mp3` 7.52–11.77 | Toa starts teaching you the tribe's words. You get every single one wrong. | s47 | 1:38.90 |
| T1 | `lines/toa_01.mp3` (whole clip, 4.00 s) | (laughing) No. That's not how you say it. Again. | s51 | 1:44.70 |
| M4a | `Trench_TTS/n4.mp3` 12.29–13.85 | Toa has never seen the sun. | s53 | 1:51.50 |
| M4b | `Trench_TTS/n4.mp3` 14.32–15.43 | Nobody down here has. | s54 | 1:53.30 |
| T2 | `lines/toa_02.mp3` (whole clip, 2.27 s) | Is it hot? Like the lamp? | s55 | 1:54.90 |
| K4 | `lines/kirito_kid_07.mp3` (whole clip, 2.82 s) | Way hotter. You can't even look at it. | s56 | 1:57.20 |
| T3 | `lines/toa_03.mp3` (whole clip, 2.04 s) | Then how do you know it's there? | s57 | 2:00.20 |
| K5 | `lines/kirito_kid_08.mp3` (whole clip, 1.96 s) | I'll show you. Promise. | s58 | 2:02.50 |
| M5 | `Trench_TTS/n4.mp3` 15.89–17.69 | It means: I'll come back for you. | s59 | 2:05.80 |
| M6a | `Trench_TTS/n4.mp3` 18.23–21.03 | For the first time since that night, you sleep until morning. | s60 | 2:07.90 |
| M6b | `Trench_TTS/n4.mp3` 21.61–23.30 | Toa snores. You don't mind. | s61 | 2:11.00 |
| M7 | `Trench_TTS/n4.mp3` 23.84–26.65 | Helix sent a drone to make sure your body was really gone. | s72 | 2:30.10 |
| M8 | `Trench_TTS/n4.mp3` 27.14–28.17 | It found something better. | s73 | 2:33.10 |
| M9a | `Trench_TTS/n4.mp3` 28.63–31.42 | His fingers slid out of yours the way the handshake ends. | s74 | 2:34.50 |
| M9b | `Trench_TTS/n4.mp3` 31.83–32.82 | Fingertips last. | s75 | 2:37.50 |
| M9c | `Trench_TTS/n4.mp3` 33.27–35.34 | You couldn't hold on for three seconds. | s76 | 2:38.80 |
| M10a | `Trench_TTS/n4.mp3` 35.76–37.82 | You lost your mom and dad two weeks ago. | s77 | 2:41.40 |
| M10b | `Trench_TTS/n4.mp3` 38.41–40.47 | You didn't cry then. There wasn't time. | s78 | 2:43.80 |
| M11 | `Trench_TTS/n4.mp3` 41.00–41.76 | Now there is. | s79 | 2:46.50 |
| M12 | `Trench_TTS/n4.mp3` 42.22–46.16 | Under water, nobody can see you cry. The sea takes it all. | s80 | 2:47.70 |
| M13a | `Trench_TTS/n4.mp3` 46.60–48.14 | You couldn't save your mom and dad. | s82 | 2:52.00 |
| M13b | `Trench_TTS/n4.mp3` 48.47–50.12 | And now you couldn't save Toa. | s83 | 2:53.80 |
| M14 | `Trench_TTS/n4.mp3` 50.46–53.10 | And if they come back, you won't be able to save anyone. | s84 | 2:55.70 |
| L3 | `lines/nalu_03.mp3` (whole clip, 3.16 s) | I've lost people too. More than I can count. | s89 | 3:07.20 |
| L4 | `lines/nalu_04.mp3` (whole clip, 1.83 s) | It's okay. Cry. | s90 | 3:10.50 |
| K6 | `lines/kirito_kid_09.mp3` (whole clip, 4.88 s) | I had his hand. I had it. And I let go. | s91 | 3:12.50 |
| L5 | `lines/nalu_05.mp3` (whole clip, 3.97 s) | You didn't let go. Your hand wasn't strong enough. That's all. | s92 | 3:17.50 |
| L6 | `lines/nalu_06.mp3` (whole clip, 1.75 s) | A hand can get stronger. | s93 | 3:21.60 |
| K7 | `lines/kirito_kid_10.mp3` (whole clip, 1.96 s) | I don't want to be weak anymore. | s99 | 3:29.90 |
| K8 | `lines/kirito_kid_11.mp3` (whole clip, 3.42 s) | I don't want to lose anybody else. Not one more person. | s100 | 3:31.90 |
| K9 | `lines/kirito_kid_12.mp3` (whole clip, 4.39 s) | I want to be stronger. Stronger than them. Stronger than all of them. | s101 | 3:35.40 |
| M15a | `Trench_TTS/n4.mp3` 53.66–56.65 | Ten minutes ago you were crying. Now you're angry. | s102 | 3:39.90 |
| M15b | `Trench_TTS/n4.mp3` 57.03–60.63 | Nalu has seen that change before. It's the one he was waiting for. | s103 | 3:43.10 |
| L7 | `lines/nalu_07.mp3` (whole clip, 1.31 s) | Stronger for what? | s105 | 3:47.00 |
| K10 | `lines/kirito_kid_13.mp3` (whole clip, 1.96 s) | So I never let go again. | s106 | 3:48.60 |
| L8 | `lines/nalu_08.mp3` (whole clip, 2.06 s) | First, you learn to stand. | s109 | 3:55.10 |

Not in the voices: the tribe words in s47–s48 (the toa clips hold only his three lines). For
now Toa's mouth moves without a word. Laughter: whatever is in `toa_01` (marked "(laughing)"), plus a splash layer. Kirito's sobs are muffled breath
from the library. These need a decision (see STATUS).

## Shots

### A. The platform, 3 a.m.

**Light:** Cold: half the sodium-white deck lamps on, moonless calm sea, black sky with low cloud. No rain, no storm. Small movers: lamp halos flicker, gulls of spray at the legs, steam from the coffee.

| # | Time | Dur | Size, camera, lens, move | Action (in focus) | Sound / voice |
|---|---|---|---|---|---|
| s01 | 0:00.00 | 3.0 | Extreme wide, eye level from the sea, long lens; slow push-in +4%/s | The Helix platform (hook set, ten years younger): half its lamps on, calm black water. | Generator hum, small waves; **N1** "No body means no questions." |
| s02 | 0:03.00 | 2.0 | Wide, high angle down the walkway, normal lens; slow tilt following them | Two men in black carry Kirito (10) to the rail; one holds him under one arm like a parcel. | Boots on steel grating |
| s03 | 0:05.00 | 1.2 | Insert at deck level, long lens; track with the anchor | A 40 kg anchor scrapes the deck, chained to a small bare ankle. Sparks of rust. | Chain drag |
| s04 | 0:06.20 | 1.6 | Medium, from the deck up at the bridge window, long lens; static, tiny drift | The CEO behind the glass, coffee in hand, steam fogging the window. Deck out of focus. | Hum |
| s05 | 0:07.80 | 3.4 | Low over the rail, wide lens; eased tilt down into the water | Black water far below; chalk draws the trench under it: a line falling to "11 km". | Wind, waves; **N2** "And the trench below this rail is eleven kilometers deep." |
| s06 | 0:11.20 | 2.6 | Close on the guard, slightly high, long lens; static | He cannot look at the boy; eyes on the sea. | **G1** "Sorry, kid. Boss's orders." |
| s07 | 0:13.80 | 2.8 | Close on Kirito, low (camera at the guard's hip), normal lens; slow push-in | Kirito, under the arm, will not look away. Wind on wet skin, lamp catchlights. | **K1** "You were in my house. I saw you." |
| s08 | 0:16.60 | 2.4 | Close on the guard, reverse, long lens; static | He finally looks at him, then away. | **G2** "I know. That's why you're here." |
| s09 | 0:19.00 | 0.6 | Extreme close on Kirito's eyes, low; frozen | Anticipation: 8 frames of stillness, nothing moves but a drip. | Sound drops to one heartbeat |
| s10 | 0:19.60 | 2.2 | Wide side-on at rail height, normal lens; static then whip down | He goes over; the anchor pulls him feet first. Slow-mo 10% for 0.5 s, then snap to 150%. | Wind |

### B. The fall

**Light:** Cool: platform lamps seen from below as wobbling white dots, then blue (30 m), then black (60 m). Small movers: bubbles, silt motes, the chain swinging.

| # | Time | Dur | Size, camera, lens, move | Action (in focus) | Sound / voice |
|---|---|---|---|---|---|
| s11 | 0:21.80 | 1.8 | From under the water looking up, wide lens; static, shake on entry | Impact: a white crater of bubbles; the deck lamps wobble through it. | Splash, then the muffled roar |
| s12 | 0:23.60 | 2.0 | Vertical, looking straight down on him, wide lens; camera falls with him | Feet first, arms up, bubbles streaming from his nose and shirt; the anchor drags him. | Bubbles, low hum |
| s13 | 0:25.60 | 2.0 | Same vertical, closer; slow push-in | Diegetic chalk depth counter in the corner ticks to 10 m. He clutches his ears. | Pressure creak; **N3a** "Ten meters." |
| s14 | 0:27.60 | 3.1 | Extreme close on his ear and hands, side, long lens; static | Chalk arrows press in from every side. His face screws up. | Ear ringing; **N3b** "The pressure has doubled. Your ears scream." |
| s15 | 0:30.70 | 2.6 | Wide from the side, normal lens; slow drift down | 30 m: everything turns blue; the platform is a cluster of dots above. | Low hum; **N4** "Thirty meters. The light turns blue." |
| s16 | 0:33.30 | 2.6 | Same framing, darker; drift down | 60 m: black; only a faint rim of him and his bubbles. Counter 60 m. | Hum drops; **N5** "Sixty meters. It turns black." |
| s17 | 0:35.90 | 3.3 | Extreme close on his face, side, long lens; very slow push-in | The last bubbles leave his mouth. A chalk timer beside him: 1:48... 1:49... | Heartbeat slowing; **N6a** "A normal person blacks out after about two minutes without air." |
| s18 | 0:39.20 | 2.6 | Extreme close on his eyes; static | Timer reaches 1:50. His eyes roll and close. | Heartbeat slower; **N6b** "You have used one minute and fifty seconds." |
| s19 | 0:41.80 | 1.0 | Black | Total darkness. | Heartbeat stops |

### C. The hand (silent scene, 8 s)

**Light:** One source only: a small glowing jellyfish (cool cyan) drifting past. Everything else is black. Small movers: silt in the glow, the jellyfish pulsing.

| # | Time | Dur | Size, camera, lens, move | Action (in focus) | Sound / voice |
|---|---|---|---|---|---|
| s20 | 0:42.80 | 1.6 | Extreme close in the cyan glow, normal lens; static | A dark, scarred hand comes out of the black and grabs the chain. | Chain clink |
| s21 | 0:44.40 | 2.0 | Insert, long lens; static, tiny shake on each hit | A stone knife: three strokes on the iron, sparks in the water; the link opens. | Knife on iron x3 |
| s22 | 0:46.40 | 1.6 | Looking straight down, wide lens; static | The anchor falls away into nothing, chain trailing. | Fading clank |
| s23 | 0:48.00 | 2.0 | Wide on the trench wall, normal lens; pan with them | A dark figure drags the boy sideways into a crack in the wall. | Water rush |
| s24 | 0:50.00 | 1.6 | Inside the cave at the water surface, half-in half-out, wide lens; static | Two heads break the surface into air. Lamp light on the ripples. | Splash, a gasp of air |

### D. The cave

**Light:** Warm: fish-oil lamps, amber, low and flickering; cool blue bounce from the water pool. Small movers: lamp flames, drips from the ceiling, ripples.

| # | Time | Dur | Size, camera, lens, move | Action (in focus) | Sound / voice |
|---|---|---|---|---|---|
| s25 | 0:51.60 | 2.0 | His point of view, lying down, wide lens; fade in from black, focus pulls in | His eyes open: lamp light on the rock ceiling, blurry, then sharp. | Dripping water; **N7** "You wake up breathing." |
| s26 | 0:53.60 | 3.6 | Wide, slow crane up, wide lens | An air pocket the size of a church: fish-oil lamps, fifty small wide-chested people staring at him. | Drips, lamp crackle, murmurs; **N8a** "Air gets trapped in the rock down here, like in an upside-down glass." |
| s27 | 0:57.20 | 1.4 | Close, knee height, normal lens; static | A child hides behind his mother's leg and peeks. | — |
| s28 | 0:58.60 | 2.8 | Cutaway inside the shot: camera pulls out through the rock to a cross-section; chalk | Chalk draws an upside-down glass over the air pocket; water level line; "800 years". | **N8b** "The tribe has lived in it for eight hundred years." |
| s29 | 1:01.40 | 2.2 | Kirito's point of view, floor level looking up, normal lens; tilt down as he sits | An old man sits down in front of him: grey beard, arms like ship ropes, a missing finger, the stone knife at his belt. | Stone scrape |
| s30 | 1:03.60 | 1.6 | Medium, floor level, wide lens; static | Kirito scrambles back across the stone until his back hits the wall. | Scrape, thump |
| s31 | 1:05.20 | 2.6 | Close on Kirito, low, normal lens; slow push-in | Wide eyes, breath steaming. | **K2** "Where am I? Who are you?" |
| s32 | 1:07.80 | 2.6 | Close on Nalu, eye level, long lens; static | Calm face, lamp light in the beard. | **L1** "Easy. You're safe. You were sinking. I pulled you out." |
| s33 | 1:10.40 | 1.9 | Over Kirito's shoulder onto Nalu, low, long lens; static | Nalu nods at the water pool; the wet stone knife at his belt. | — |
| s34 | 1:12.30 | 2.4 | Medium two-shot from the side, knee height; slow push-in | Chalk writes beside him: NALU, chief. | **N9** "His name is Nalu. He is the chief." |
| s35 | 1:14.70 | 1.6 | Close on Nalu, long lens; static | Chalk: 280. | **N10a** "He's two hundred and eighty." |
| s36 | 1:16.30 | 2.6 | Same close, graded as the grainy drone screen from Chunk 2, crash zoom | Callback: the face Dad zoomed in on (grain, scanlines, the old ESTIMATED AGE 280 card). | Zoom whir, low hit; **N10b** "Your father zoomed in on his face six months ago." |
| s37 | 1:18.90 | 1.6 | Close on Kirito, low; static | He stares at him; his lip shakes. | — |
| s38 | 1:20.50 | 1.2 | Insert, floor level, long lens; static | His bare ankle where the chain was: a red ring. | — |
| s39 | 1:21.70 | 2.6 | Close on Kirito, low, long lens; slow push-in | "Mom... Dad..." He stops. Does not finish. | **K3** "Mom... Dad..." |
| s40 | 1:24.30 | 1.6 | Close on Nalu's hand, long lens; static | He holds out a fish, without a word. | — |
| s41 | 1:25.90 | 3.4 | Close on Nalu, warm lamp, long lens; static | He speaks softly. | **L2** "Eat. Then sleep. We'll talk when you're ready." |

### E. Toa (two weeks later)

**Light:** Warm lamps at the cave mouth, the only warm colours in the cave; deep blue water outside. Small movers: ripples on his legs, drips, flames.

| # | Time | Dur | Size, camera, lens, move | Action (in focus) | Sound / voice |
|---|---|---|---|---|---|
| s42 | 1:29.30 | 2.2 | Wide from inside the cave, silhouettes against the blue mouth, wide lens; static | Kirito sits at the mouth, legs in the water. Chalk: 2 weeks later. | Drips, lapping |
| s43 | 1:31.50 | 1.6 | Medium at water level, normal lens; static | A boy pops up and drops a fish in his lap. | Splash, wet slap; **M1** "The first friend you make down here is Toa. He's ten, like you." |
| s44 | 1:33.10 | 2.4 | Close on Toa, low, normal lens; tiny push-in | He grins: a front tooth missing. | — |
| s45 | 1:35.50 | 1.6 | Insert, top-down on his lap; static | A second fish slaps down on the first. | Wet slap; **M2** "He brings you a fish every morning, because you can't catch your own." |
| s46 | 1:37.10 | 1.6 | Close on Kirito, low; static | He looks at the fish, then at Toa. Almost a smile. | — |
| s47 | 1:38.70 | 1.4 | Medium, montage, warm; quick drift | Toa points at a fish and says the word. | Toa mumbles a tribe word; **M3** "Toa starts teaching you the tribe's words. You get every single one wrong." |
| s48 | 1:40.10 | 1.4 | Medium, montage; quick drift | Toa points at a rock, then at a lamp. | — |
| s49 | 1:41.50 | 1.4 | Close on Kirito, montage; static | He repeats it badly, too seriously. | — |
| s50 | 1:42.90 | 1.6 | Wide, montage; static | Toa laughs so hard he falls backwards into the water. | Splash, laughter |
| s51 | 1:44.50 | 4.2 | Medium at water level, Toa in the water, normal lens; static | He laughs, splashes water at him. | **T1** "(laughing) No. That's not how you say it. Again." |
| s52 | 1:48.70 | 2.6 | Top-down on the wet sand, long lens; static | Kirito's finger draws a sun, a car, an ice cream cone. | Finger on sand |
| s53 | 1:51.30 | 2.0 | Close on Toa, low; slow push-in | He stares at the sun drawing for a long time. | **M4a** "Toa has never seen the sun." |
| s54 | 1:53.30 | 1.4 | Insert, long lens; static | His fingertip touches the drawn sun's rays. | **M4b** "Nobody down here has." |
| s55 | 1:54.70 | 2.4 | Two-shot, knee height, normal lens; static | Toa looks up from the sand. | **T2** "Is it hot? Like the lamp?" |
| s56 | 1:57.10 | 2.9 | Close on Kirito, low; static | He shakes his head, eyes wide. | **K4** "Way hotter. You can't even look at it." |
| s57 | 2:00.00 | 2.3 | Close on Toa, low; static | Puzzled. | **T3** "Then how do you know it's there?" |
| s58 | 2:02.30 | 2.1 | Close on Kirito, low; slow push-in | A real smile, the first one. | **K5** "I'll show you. Promise." |
| s59 | 2:04.40 | 3.4 | Extreme close insert on two small hands, long lens; static | The tribe grip: fingers lock, squeeze twice, pull apart slowly, fingertips last. | Skin on skin; **M5** "It means: I'll come back for you." |
| s60 | 2:07.80 | 3.0 | Top-down, night, one lamp; very slow push-in | Both boys asleep on one mat, Toa's arm over Kirito's face. | Toa snoring; **M6a** "For the first time since that night, you sleep until morning." |
| s61 | 2:10.80 | 2.2 | Medium, knee height; static | Toa's mother lays a sealskin over both of them. | **M6b** "Toa snores. You don't mind." |

### F. The drone (silent scene, 10 s)

**Light:** Underwater at 100 m: deep blue; then the drone's yellow headlight from above, the only warm light. Small movers: bubbles, silt, Toa's laughter bubbles.

| # | Time | Dur | Size, camera, lens, move | Action (in focus) | Sound / voice |
|---|---|---|---|---|---|
| s62 | 2:13.00 | 2.4 | Underwater wide, normal lens; slow drift | Toa pulls Kirito outside by the hand. | Laughter in bubbles |
| s63 | 2:15.40 | 1.6 | Medium, normal lens; track | Kirito can barely kick; Toa does flips around him. | — |
| s64 | 2:17.00 | 1.4 | Looking straight up, wide lens; static | A yellow light grows above. | Drone whine rising |
| s65 | 2:18.40 | 1.8 | Wide, low (from below the boys), wide lens; static | A Helix drone, claws open, drops straight at them. Toa turns. | Whine |
| s66 | 2:20.20 | 0.8 | Close, long lens; static | The claws close on Toa's ankle. | Clamp |
| s67 | 2:21.00 | 1.0 | Close on the hands; static | Kirito grabs Toa's hand. | Heartbeat |
| s68 | 2:22.00 | 1.8 | Wide, vertical, from below; static | The drone pulls; Kirito kicks with everything he has. | Motor strain |
| s69 | 2:23.80 | 2.4 | Extreme close, slow-mo 25%; static | The grip slides: wrist, fingers, fingertips. The handshake ending. | Heartbeat louder |
| s70 | 2:26.20 | 1.6 | From below, wide lens; static | Toa is pulled up into the light. Kirito swims after him: two metres, three. | Muffled shout |
| s71 | 2:27.80 | 2.2 | Wide, from the side, normal lens; slow pull-out | The pressure folds him in half; he sinks back. The yellow light shrinks to a dot. | Silence |

### G. Alone (silent scene, 8 s, with narration)

**Light:** Desaturated blue grade; no warm light at all. Only the hum of the deep. Small movers: sob bubbles, silt.

| # | Time | Dur | Size, camera, lens, move | Action (in focus) | Sound / voice |
|---|---|---|---|---|---|
| s72 | 2:30.00 | 3.0 | Close, low, long lens; static | He settles on the rock shelf. | Hum of the deep; **M7** "Helix sent a drone to make sure your body was really gone." |
| s73 | 2:33.00 | 1.4 | Looking straight up, wide lens; static | The yellow dot goes out. | **M8** "It found something better." |
| s74 | 2:34.40 | 3.0 | Close on his empty hand, long lens; static | His fingers shake. | **M9a** "His fingers slid out of yours the way the handshake ends." |
| s75 | 2:37.40 | 1.3 | Extreme close on the fingertips; static | They curl on nothing. | **M9b** "Fingertips last." |
| s76 | 2:38.70 | 2.4 | Close on his face, low; static | He stares at the hand. | **M9c** "You couldn't hold on for three seconds." |
| s77 | 2:41.10 | 2.6 | Wide, a small figure on the shelf, high and far, long lens; static | He hugs his knees. | Muffled sob; **M10a** "You lost your mom and dad two weeks ago." |
| s78 | 2:43.70 | 2.4 | Medium, low; static | Shoulders jerk; tiny bubbles rise from his mouth with each sob. | Sobs, bubbles; **M10b** "You didn't cry then. There wasn't time." |
| s79 | 2:46.10 | 1.6 | Close on his face; static | He cries without a sound. | **M11** "Now there is." |
| s80 | 2:47.70 | 2.4 | Close, the bubbles; tilt up with them | The bubbles drift up and vanish into the dark. | **M12** "Under water, nobody can see you cry. The sea takes it all." |
| s81 | 2:50.10 | 1.8 | Extreme close, his eyes shut; static | Bubbles from his lashes. | — |
| s82 | 2:51.90 | 1.8 | Wide from far above, tiny figure; static | Alone in the dark. | **M13a** "You couldn't save your mom and dad." |
| s83 | 2:53.70 | 1.9 | Insert on his empty hand lying on the rock, long lens; static | It does not move. | **M13b** "And now you couldn't save Toa." |
| s84 | 2:55.60 | 3.0 | Close, low; slow push-in, tunnel vignette closes | He shuts his eyes tight. | **M14** "And if they come back, you won't be able to save anyone." |

### H. Nalu

**Light:** Back in the cave: one warm oil lamp by the edge; behind them, a second lamp by Toa's mother. Small movers: flames, drips, water dripping off them.

| # | Time | Dur | Size, camera, lens, move | Action (in focus) | Sound / voice |
|---|---|---|---|---|---|
| s85 | 2:58.60 | 1.6 | Close on his shoulder, long lens; static | A big scarred hand lands on it. | — |
| s86 | 3:00.20 | 2.6 | Wide underwater, from below; track up | Nalu lifts him without a word and swims him up toward the cave glow. | Water rush |
| s87 | 3:02.80 | 2.2 | Medium at the cave edge, knee height; static | He sets him on the stone by the lamp and sits next to him. | Drips, lamp crackle |
| s88 | 3:05.00 | 2.0 | Long lens over them; rack focus to the back | Toa's mother by another lamp, staring at the sea. | — |
| s89 | 3:07.00 | 3.3 | Two-shot from behind, both looking at the water, low; static | Nalu speaks without looking at him. | **L3** "I've lost people too. More than I can count." |
| s90 | 3:10.30 | 2.0 | Same, slightly closer; static |  | **L4** "It's okay. Cry." |
| s91 | 3:12.30 | 5.0 | Close on Kirito, low, long lens; slow push-in | Tears, voice breaking. | **K6** "I had his hand. I had it. And I let go." |
| s92 | 3:17.30 | 4.1 | Close on Nalu, long lens; static | Calm, firm. | **L5** "You didn't let go. Your hand wasn't strong enough. That's all." |
| s93 | 3:21.40 | 1.9 | Close on Nalu, a little closer; static |  | **L6** "A hand can get stronger." |
| s94 | 3:23.30 | 1.4 | Insert, long lens; static | Nalu taps Kirito's chest twice with one finger. | Two soft taps |
| s95 | 3:24.70 | 2.0 | Close on Kirito, low; static | The crying changes: breathing fast, jaw locks. | Fast breath |
| s96 | 3:26.70 | 1.0 | Low at the floor, wide lens; static, shake on hit | Big moment: his fist hits the stone. Impact frames. | Thud 1 (heartbeat before) |
| s97 | 3:27.70 | 0.7 | Insert on the lamp; static | The flame jumps. | Flame flutter |
| s98 | 3:28.40 | 1.4 | Low at the floor; static, shake on hits | Again. Again. Knuckles bleed. | Thuds 2, 3 |
| s99 | 3:29.80 | 2.0 | Close, low angle, normal lens; static | Through his teeth. | **K7** "I don't want to be weak anymore." |
| s100 | 3:31.80 | 3.5 | Same, slow push-in |  | **K8** "I don't want to lose anybody else. Not one more person." |
| s101 | 3:35.30 | 4.5 | Closer, low; push-in continues | Fist still on the stone. | **K9** "I want to be stronger. Stronger than them. Stronger than all of them." |
| s102 | 3:39.80 | 3.2 | Close on Nalu, long lens; static | He looks at the blood on the stone, then at the boy. | Hard breathing; **M15a** "Ten minutes ago you were crying. Now you're angry." |
| s103 | 3:43.00 | 1.6 | Insert, floor level; static | Blood on the stone, the fist still on it. | **M15b** "Nalu has seen that change before. It's the one he was waiting for." |
| s104 | 3:44.60 | 2.2 | Close on Nalu, long lens; slow push-in | The faintest nod. | — |
| s105 | 3:46.80 | 1.6 | Close on Nalu; static |  | **L7** "Stronger for what?" |
| s106 | 3:48.40 | 2.2 | Close on Kirito, low; static | He looks straight at him. | **K10** "So I never let go again." |
| s107 | 3:50.60 | 2.4 | Low wide, floor level, wide lens; static | Nalu stands and lifts a stone the size of a melon. | Stone scrape |
| s108 | 3:53.00 | 1.8 | Insert, long lens; static | A rope pulled tight around Kirito's waist; the knot. | Rope creak |
| s109 | 3:54.80 | 2.8 | Low wide, Kirito's height, Nalu over him; slow push-in | He looks down at the boy. | **L8** "First, you learn to stand." |
