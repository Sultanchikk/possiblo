"""Chunk 4 timeline: the single source of truth for shot lengths and voice placement.

Used by:
  python3 post/c4_timeline.py md   -> writes ../deliver/c4/shotlist.md
  c4_audio.py / c4_full.py (later) -> import SHOTS, VOICE, timeline()

Times: seconds. Chunk-local t=0 is film time 4:15. 30 fps.
Narration (n5, n6) ranges were measured with ffmpeg silencedetect (-35 dB, d=0.35) and matched to the
script text by an offline recogniser (pocketsphinx); boundaries are padded by PAD.
Character lines are the pre-cut clips in film/lines/ (see film/lines/INDEX.md), used whole.
"""
import sys, os

FPS = 30
FILM_T0 = 4 * 60 + 15
PAD = 0.06

# key -> (file, start, end, text). 'n5'/'n6' = film/Trench_TTS/<f>.mp3 cut by range (+PAD);
# 'lines/<clip>' = film/lines/<clip>.mp3 used whole (already cut and padded): start 0, end = clip length.
def src(key):
    f = VOICE[key][0]
    return f'../film/{f}.mp3' if f.startswith('lines/') else f'../film/Trench_TTS/{f}.mp3'
def vlen(key):
    f, a, b, _ = VOICE[key]
    return (b - a) if f.startswith('lines/') else (b - a) + 2 * PAD
VOICE = {
    # ---- n5.mp3: levels 1-3
    'L01': ('n5', 0.00, 3.98, "Nalu's rule is simple. Every time you can stand, you go deeper."),
    'L02': ('n5', 4.45, 8.76, "At three hundred meters, about thirty tons press on your body from every side."),
    'L03': ('n5', 9.17, 10.82, "You can't lift your face off the rock."),
    'L04': ('n5', 11.41, 13.89, "Day forty. You get one elbow under you."),
    'L05': ('n5', 14.34, 17.05, "The kids think it's the funniest thing in eight hundred years."),
    'L06': ('n5', 17.51, 20.56, "Every dive, Nalu makes you hold your breath a little longer."),
    'L07': ('n5', 21.03, 26.55, "A Cuvier's beaked whale once stayed under for two hundred and twenty-two minutes. That's the mammal record."),
    'L08': ('n5', 26.96, 27.99, "You start at two."),
    'L09': ('n5', 28.63, 32.41, "A thousand meters. Over a hundred times the pressure on land."),
    'L10': ('n5', 32.84, 33.70, "It's day one again."),
    'L11': ('n5', 34.11, 38.07, "Then Nalu gives you an anchor from a ship that sank in 1944."),
    'L12': ('n5', 38.52, 41.20, "Water is about eight hundred times denser than air."),
    'L13': ('n5', 41.56, 46.77, "Running down here is like running through wet concrete. Every step. For two years."),
    'L14': ('n5', 47.16, 50.41, "By year three you're faster than most of the fish. Most."),
    'L15': ('n5', 50.95, 54.29, "Year four. Kai's son is born. His name is Pipi."),
    'L16': ('n5', 54.76, 57.70, "The same week, Nalu takes you to three thousand meters."),
    'L17': ('n5', 58.06, 60.00, "You both spend the month learning the same thing."),
    'L18': ('n5', 60.43, 61.78, "He wins by two days."),
    'L19': ('n5', 62.25, 65.59, "Year five. Nalu wants you to break a rock without touching it."),
    'L20': ('n5', 66.02, 68.92, "You punch. The water stops your fist like a wall."),
    'L21': ('n5', 69.37, 73.76, "You punch for eight months. Your knuckles split, heal, and split again."),
    'L22': ('n5', 74.19, 77.14, "Pipi punches next to you every day. He thinks it's a game."),
    'L23': ('n5', 77.59, 81.47, "The mantis shrimp hits so fast the water tears open behind its claw."),
    'L24': ('n5', 81.85, 86.82, "The bubble collapses with a flash of light, and for a split second it's hotter than molten iron."),
    'L25': ('n5', 87.29, 90.20, "The rock didn't feel your fist. It felt the water."),
    # ---- n6.mp3: levels 4-5
    'M01': ('n6', 0.00, 3.12, "Six thousand meters. You're used to this part now."),
    'M02': ('n6', 3.55, 5.45, "What you're not used to is the neighbor."),
    'M03': ('n6', 5.96, 9.63, "Scientists say the megalodon died out three and a half million years ago."),
    'M04': ('n6', 10.12, 13.10, "Scientists have never been six kilometers down this trench."),
    'M05': ('n6', 13.51, 16.27, "For two years, every trip down is a race."),
    'M06': ('n6', 16.65, 20.13, "You lose eleven fish, one sandal and most of your eyebrows."),
    'M07': ('n6', 20.81, 24.11, "Year seven. You spend forty seconds inside a megalodon."),
    'M08': ('n6', 24.57, 27.19, "You come out through the gills. You don't recommend it."),
    'M09': ('n6', 27.80, 29.65, "Year eight. You stop running."),
    'M10': ('n6', 30.07, 33.25, "A shark's snout is packed with sensors. Hundreds of them."),
    'M11': ('n6', 33.68, 35.27, "You just hit all of them at once."),
    'M12': ('n6', 35.70, 39.36, "The next morning it comes back. Not to eat you. To be fed."),
    'M13': ('n6', 39.84, 42.64, "Pipi names it Biscuit. Nobody argues with Pipi."),
    'M14': ('n6', 43.12, 48.53, "By the end of the year you have a shark, a squid, and an eel that was never in a fight. It just likes you."),
    'M15': ('n6', 49.10, 52.48, "This is the bottom. The deepest place on the planet."),
    'M16': ('n6', 52.90, 55.93, "The water here presses a thousand times harder than on land."),
    'M17': ('n6', 56.36, 59.67, "Nalu has never been this deep. Nobody from the tribe has."),
    'M18': ('n6', 60.13, 64.84, "Pipi swam after you. He made it about halfway on his own. Biscuit carried him the rest."),
    'M19': ('n6', 65.29, 69.93, "For six years this kid beat you at everything. Today you carry him home."),
    'M20': ('n6', 70.43, 74.27, "He's smiling. In nine years, you've seen that maybe twice."),
    # ---- dialogue: pre-cut clips from film/lines/ (rows of chunk 4 in film/lines/INDEX.md); never re-cut
    'D01': ('lines/nalu_09', 0.0, 0.862, 'Nalu: Stand up.'),
    'D02': ('lines/kirito_kid_14', 0.0, 0.914, "Kirito (10): (into the rock) I can't."),
    'D03': ('lines/nalu_10', 0.0, 2.090, 'Nalu: Not today. Try anyway.'),
    'D04': ('lines/nalu_11', 0.0, 2.273, 'Nalu: Good. Tomorrow we go deeper.'),
    'D05': ('lines/kirito_kid_15', 0.0, 1.045, 'Kirito (10): How deep?'),
    'D06': ('lines/nalu_12', 0.0, 0.705, 'Nalu: Deeper.'),
    'D07': ('lines/pipi_01', 0.0, 4.519, 'Pipi (4): Dad says if a shark comes, you hit it on the nose. Hard.'),
    'D08': ('lines/nalu_13', 0.0, 1.071, 'Nalu: Where have you been?  [⚠ in INDEX.md]'),
    'D09': ('lines/kirito_01', 0.0, 0.784, 'Kirito (20): At the bottom.'),
    'D10': ('lines/nalu_14', 0.0, 1.280, 'Nalu: ...All the way down?'),
    'D11': ('lines/nalu_15', 0.0, 3.161, "Nalu: Nobody's ever gone that far. Not even me."),
}

# Kirito model per level: kid = lib/kirito_kid.js (c2), adult = lib/kirito.js
# Shot fields: id, dur (s), cam (size · camera height/angle · lens · move), act (action; focus),
#              sfx, v = [(voice key, offset in shot)], tags (WIN / IMPACT / CHALK / COUNTER / MONTAGE / SPLIT)
LEVELS = []
def level(title, light, kirito, needs):
    LEVELS.append(dict(title=title, light=light, kirito=kirito, needs=needs, shots=[]))
def S(_id, dur, cam, act, sfx='', v=(), tags=''):
    # ids are assigned in order (the _id argument is only a reading aid and may drift)
    n = sum(len(L['shots']) for L in LEVELS) + 1
    LEVELS[-1]['shots'].append(dict(id=f'{n:02d}', dur=dur, cam=cam, act=act, sfx=sfx, v=list(v), tags=tags))

# ======================================================================= LEVEL 1
level('Level 1 — 300 m, year 1', 'Warm cave lamp on the ledge (s01–s03), then the last cold blue from above dying to black; '
      'on the shelf a dim teal glow from bioluminescent plankton, key from above-left.',
      'kid (age 10): thin, shaking arms', 'kirito_kid (c2), Nalu + tribe kids + cave ledge (c3), shelf (c4)')
S('01', 1.8, 'WS · low at the water line, side · 28 mm · slow push-in',
  'The cave-mouth ledge over black water. Nalu ties a stone to Kirito\'s waist. Focus: both; lamp flame flickers.',
  'lamp hiss, drips')
S('02', 1.0, 'Insert · waist height · 85 mm · static',
  'Nalu\'s hands pull the rope knot tight around the stone. Focus: knot; rope fibres, wet skin.',
  'rope creak')
S('03', 1.6, 'MWS · low, side · 35 mm · tiny drift',
  'Nalu steps off and drops. Kirito hesitates one beat, then steps after him.',
  'splash, splash')
S('04', 2.0, 'MS vertical · falls with him, slightly below · 28 mm · track down',
  'He sinks feet-first, cheeks puffed; light dies around him. COUNTER 0 → 300 M ticks up (top right).',
  'rush, low hum, muffled', tags='COUNTER')
S('05', 2.4, 'THE LANDING FRAME · camera on the rock at his side, 0.2 m · 24 mm · static, 3-frame shake on hit',
  'He slams face-down on the shelf, arms spread, cheek on stone; sand puffs out and hangs. Focus: his face.',
  'heavy thud, sand hiss', v=[('L01', 0.5)], tags='LANDING')
S('06', 2.2, 'EWS · top-down, high · 35 mm · slow pull-out',
  'A tiny body on a wide shelf; Nalu lands softly beside him on his feet. Silt settles.',
  'deep bed', v=[])
S('07', 4.6, 'MWS · low side · 35 mm · static',
  'CHALK: arrows close on his body from every side; chalk text "30 TONS". He can\'t move.',
  'chalk scratch, pressure groan', v=[('L02', 0.2)], tags='CHALK')
S('08', 2.0, 'ECU · rock level · 100 mm macro · push-in',
  'Cheek on the rock: he strains, a vein swells, the face does not move a millimetre; one bubble escapes his lips.',
  'strain through bubbles', v=[('L03', 0.2)])
S('09', 1.2, 'MS · low, looking up at Nalu · 35 mm · static',
  'Nalu stands over him, arms folded.', '', v=[('D01', 0.2)])
S('10', 1.2, 'CU · rock level · 50 mm · static',
  'Kirito, mouth against the stone, bubbles with each word.', '', v=[('D02', 0.2)])
S('11', 2.4, 'MCU · Nalu crouches into frame, low · 50 mm · slow push-in',
  'Nalu, calm. Lips sync.', '', v=[('D03', 0.25)])
S('12', 0.7, 'CU · same as s08 · 85 mm · static',
  'DAY 3 (counter). He pushes. Nothing.', 'drum hit, strained bubble', tags='MONTAGE COUNTER')
S('13', 0.7, 'CU · rock level, front · 85 mm · static',
  'DAY 12. His chin lifts 2 cm and drops.', 'drum hit', tags='MONTAGE COUNTER')
S('14', 0.8, 'MS · side · 50 mm · static',
  'DAY 25. Thin arms shake and give; face back into the sand, puff.', 'drum hit, puff', tags='MONTAGE COUNTER')
S('15', 2.7, 'MS · low front · 35 mm · slow push-in',
  'DAY 40. One elbow under him; he holds it, trembling.', 'drum hit, then hold', v=[('L04', 0.15)], tags='MONTAGE COUNTER')
S('16', 2.9, 'WS · from the shelf looking up · 24 mm · static',
  'Tribe kids swim past upside down, laughing silently in bubbles.', 'kids\' giggles in bubbles', v=[('L05', 0.1)])
S('17', 1.4, 'CU · rock level · 50 mm · static',
  'A kid drops a fish on his head on purpose; it flops off.', 'wet slap, giggles')
S('18', 3.3, 'CU · side, eye level with his face on the rock · 85 mm · push-in',
  'BREATH COUNTER appears under the depth counter. He clamps his mouth shut, cheeks full.', 'heartbeat, muffled',
  v=[('L06', 0.15)], tags='COUNTER')
S('19', 5.8, 'WS · fact cutaway, below the whale · 50 mm · slow tilt down',
  'A beaked whale dives into the dark. A tiny whale icon by the counter: "222 MIN".',
  'whale click, deep bed', v=[('L07', 0.15)], tags='CHALK')
S('20', 1.6, 'CU · rock level · 85 mm · static',
  'His puffed face; the breath counter reads 2:00. A small bubble leaks.', 'bubble', v=[('L08', 0.2)], tags='COUNTER')
S('21', 0.6, 'ECU · sand level · 50 mm · frozen',
  'WIN 1 anticipation: DAY 121. Music stops. Fingers dig into the sand. Silt hangs (8 frames still).',
  'music cut, one heartbeat', tags='WIN')
S('22', 2.0, 'Extreme low, almost under him · 20 mm · slow tilt up, slow-mo',
  'Shaking, he pushes to his knees; sand pours off his back like a curtain.', 'strained breath, heartbeat', tags='WIN')
S('23', 1.4, 'Insert · sand level · 50 mm · static, slow-mo',
  'One foot plants. Then the other.', 'sand crunch', tags='WIN')
S('24', 2.3, 'Extreme low · 20 mm · slow push-in',
  'He stands, wobbling. A glowing jellyfish drifts behind his head like a halo. He raises one fist.',
  'tiny triumphant sting', tags='WIN')
S('25', 1.4, 'WS · side · 35 mm · static',
  'On a rock, a kid claps underwater. No sound. One bubble rises.', 'silence, one bubble')
S('26', 1.6, 'MWS · same as s24 · 24 mm · static',
  'CHALK in shot over him: "STAND-UP TIME: 4 MONTHS".', 'chalk scratch', tags='CHALK')
S('27', 2.4, 'MS · Nalu, low · 50 mm · static', 'Nalu nods once.', '', v=[('D04', 0.2)])
S('28', 1.2, 'CU · Kirito, low · 50 mm · static', 'Kirito, still wobbling.', '', v=[('D05', 0.15)])
S('29', 1.6, 'MWS · low at the shelf edge · 28 mm · static',
  'Nalu: "Deeper." He steps off the edge into black.', 'whoosh down', v=[('D06', 0.15)])

# ======================================================================= LEVEL 2
level('Level 2 — 1,000 m, years 2–3', 'Black. Cyan plankton specks and green glow on the 1944 wreck (fungus, light from below). '
      'Cool key from above-right, very low.',
      'kid (11–12), slightly bigger', 'kirito_kid (c2), Nalu (c3), wreck + anchor + fish (c4)')
S('30', 1.8, 'MS vertical · falls with him · 28 mm · track down',
  'He drops past the dark hull of a wreck. COUNTER 300 → 1,000 M.', 'rush', tags='COUNTER')
S('31', 2.2, 'THE LANDING FRAME (same as s05)',
  'Flat on the floor again, same pose as day one. Sand puffs.', 'thud', v=[('L09', 0.4)], tags='LANDING')
S('32', 3.4, 'ECU · face in the sand · 85 mm · push-in',
  'He groans into the sand; a cloud of bubbles.', 'groan in bubbles', v=[('L10', 2.2)])
S('33', 1.6, 'MWS · same as s31 · static',
  'CHALK: "STAND-UP TIME: 2 MONTHS" while he gets to his knees.', 'chalk scratch', tags='CHALK')
S('34', 2.2, 'WS · low, the wreck looming · 24 mm · slow crane down',
  'Nalu walks to a rusted ship\'s anchor half buried at the wreck. Points.', 'hull creak', v=[('L11', 0.1)])
S('35', 2.4, 'MS · low · 35 mm · static',
  'Kirito heaves the anchor onto his shoulders and buckles under it. Rust flakes drift.', 'metal groan')
S('36', 2.9, 'CU · his feet sinking · 50 mm · static',
  'CHALK: "WATER ≈ 800 × AIR" beside a tiny chalk balloon vs block.', 'chalk, sand', v=[('L12', 0.1)], tags='CHALK')
S('37', 2.2, 'MWS · side tracking · 85 mm long lens · track',
  'He runs along the floor; each step lifts a slow cloud.', 'drum, heavy steps', v=[('L13', 0.1)])
S('38', 1.4, 'Insert · sand level · 50 mm · track',
  'Feet sink ankle-deep; plumes curl up slowly.', 'drum, step')
S('39', 2.0, 'WS · side · 50 mm · static',
  'He falls, gets up, falls.', 'drum, thud')
S('40', 0.7, 'CU · front · 35 mm · static', 'Faceplant.', 'drum hit', tags='MONTAGE')
S('41', 0.7, 'MS · side · 35 mm · static', 'The anchor rolls off his back.', 'drum hit, clang', tags='MONTAGE')
S('42', 0.7, 'CU · low · 50 mm · static', 'Knees in the sand, a gasp of bubbles.', 'drum hit', tags='MONTAGE')
S('43', 1.3, 'MS · sand level · 85 mm · static',
  'A crab overtakes him, slowly, sideways.', 'drum hit, crab clicks', tags='MONTAGE')
S('44', 0.5, 'MS head-on · knee height · 35 mm · frozen',
  'WIN 2 anticipation: he stands with the anchor, looks down the floor. Music stops.', 'silence, heartbeat', tags='WIN')
S('45', 2.8, 'Head-on, low · 24 mm · slow push-in, slow-mo',
  'He runs straight at the lens with the anchor; sand explodes behind each step; a fish school splits around him.',
  'big footfalls, hit on the last step', tags='WIN IMPACT')
S('46', 1.0, 'Low side · 20 mm · whip-pan, 150% speed',
  'He blows past the camera; speed lines.', 'whoosh', tags='WIN')
S('47', 2.2, 'MWS · side tracking · 50 mm · track',
  'Next to a slow deep-sea fish; he overtakes it, proud grin.', '', v=[('L14', 0.1)])
S('48', 1.5, 'MWS · same · 50 mm · whip-pan',
  'A faster fish shoots past him. His grin drops.', 'zip', v=[])

# ======================================================================= LEVEL 3
level('Level 3 — 3,000 m, years 4–5', 'Cave: warm oil lamps (orange) with cool blue fill from the water. '
      'Floor at 3,000 m: Nalu\'s hand lamp (warm) + violet glow from jellies.',
      'kid growing (13–15): scale kirito_kid up 10–15%', 'kirito_kid (c2), Kai, mother, baby/toddler Pipi, cave (c3); boulder, canyon wall, mantis shrimp (c4)')
S('49', 2.3, 'MS · cave, low · 35 mm · slow push-in',
  'Pipi\'s mother holds a newborn in sealskin by the lamp.', 'baby gurgle, lamp hiss', v=[('L15', 0.1)])
S('50', 2.0, 'MS · two-shot · 35 mm · static',
  'Kai holds the baby out; Kirito takes him like a bomb, arms stiff.', 'gurgle')
S('51', 1.4, 'CU · Kirito · 50 mm · static',
  'Terrified face; the baby grabs his finger.', 'tiny coo')
S('52', 2.2, 'MS vertical · falls with him · 28 mm · track down',
  'COUNTER 1,000 → 3,000 M.', 'rush', v=[('L16', 0.0)], tags='COUNTER')
S('53', 1.6, 'THE LANDING FRAME (same as s05)', 'He lands flat; less sand flies.', 'thud', tags='LANDING')
S('54', 2.4, 'SPLIT SCREEN · identical framing both halves, rock level · 50 mm · static',
  'Left: baby Pipi on his belly lifting his head. Right: Kirito, same pose, same face.', '', v=[('L17', 0.2)], tags='SPLIT')
S('55', 1.3, 'SPLIT · same', 'CHALK across both halves: "STAND-UP TIME: 3 WEEKS".', 'chalk', tags='SPLIT CHALK')
S('56', 1.5, 'SPLIT · same', 'Left: Pipi wobbles up and stands; his mom cheers.', 'mom cheer, muffled', tags='SPLIT')
S('57', 1.8, 'SPLIT · right half pushes in', 'Right: Kirito, still on his knees, turns and looks at the camera.', '', v=[('L18', 0.2)], tags='SPLIT')
S('58', 2.4, 'WS · low · 28 mm · static',
  'Nalu points at a boulder two metres away and mimes: break it, without touching.', '', v=[('L19', 0.1)])
S('59', 1.2, 'CU · Kirito · 50 mm · static', 'Puzzled blink.', '')
S('60', 1.6, 'CU · fist, side · 50 mm · slow-mo', 'He punches; the water stops the fist like a wall; ripples.', 'dull thud', v=[('L20', 0.0)])
S('61', 1.5, 'Insert · fist to boulder · 85 mm · static', 'The fist stalls short of the rock.', '')
S('62', 0.7, 'CU · fist · 50 mm · static', 'DAY 30. Punch. Nothing.', 'drum hit', v=[('L21', 0.1)], tags='MONTAGE COUNTER')
S('63', 0.8, 'ECU · knuckles macro · 100 mm · static', 'Split knuckles; a thread of blood curls into the water.', 'drum hit', tags='MONTAGE')
S('64', 0.7, 'MS · side · 35 mm · static', 'DAY 110. Punch.', 'drum hit', tags='MONTAGE COUNTER')
S('65', 0.8, 'ECU · knuckles · 100 mm · static', 'Scars over scars. Punch.', 'drum hit', tags='MONTAGE')
S('66', 0.8, 'CU · fist wrapped in kelp · 50 mm · static', 'DAY 160. Kelp-wrapped knuckles. Punch.', 'drum hit', tags='MONTAGE COUNTER')
S('67', 0.8, 'MS · front · 35 mm · static', 'DAY 200. Punch.', 'drum hit', tags='MONTAGE COUNTER')
S('68', 2.4, 'MS · Pipi on a ledge, low · 50 mm · static',
  'Pipi, a toddler, punches the water too, copying him, very serious.', 'tiny huffs', v=[('L22', 0.3)])
S('69', 1.2, 'CU · Kirito · 50 mm · static', 'He glances at Pipi; half a smile.', '')
S('70', 2.0, 'Macro · fact cutaway · 100 mm · slow push-in', 'A mantis shrimp in its burrow; eyes swivel.', 'clicks', v=[('L23', 0.1)])
S('71', 1.9, 'Macro · side · 100 mm · slow-mo', 'Claw snaps; a cavitation bubble behind it.', 'snap')
S('72', 2.8, 'Macro · same · static', 'The bubble collapses with a flash. CHALK: thermometer "HOTTER THAN MOLTEN IRON".',
  'crack, chalk', v=[('L24', 0.1)], tags='CHALK')
S('73', 2.3, 'CU · Kirito\'s fist · 85 mm · push-in', 'He looks at his fist. CHALK line from claw to fist.', '', tags='CHALK')
S('74', 0.4, 'MWS · low · 28 mm · frozen', 'WIN 3 anticipation: DAY 241. Total stillness, silt hanging (8+ frames).', 'total silence', tags='WIN COUNTER')
S('75', 1.6, 'CU · fist, side · 50 mm · slow-mo → impact', 'One punch; the water behind the knuckles tears open into a white bubble. 2 inverted frames, flash, ring.',
  'deep thump + 38 Hz sine', tags='WIN IMPACT')
S('76', 2.8, 'WS · low · 24 mm · slow pull-out, slow-mo then 150%', 'The boulder splits, halves slide apart; pull back: the canyon wall behind has cracked too.',
  'crack, long rumble', tags='WIN')
S('77', 1.8, 'CU · Pipi (2) on the ledge · 50 mm · static', 'He stares, punches the water as hard as he can, and falls off.', 'toddler giggle in bubbles')
S('78', 3.3, 'CU · Kirito\'s fist opening, debris drifting · 85 mm · slow push-in',
  'CHALK: arrow fist → water → rock.', 'chalk', v=[('L25', 0.2)], tags='CHALK')

# ======================================================================= LEVEL 4
level('Level 4 — 6,000 m, years 6–8', 'Deep blue-black; cool key from bioluminescent clouds; the shark lit from below by plankton it stirs. '
      'Cave scenes warm. Inside the mouth: green glowing bacteria on the teeth.',
      'adult (16–18): lib/kirito.js, level brows', 'megalodon Biscuit (c4, lib/creatures.js), cliff/arch/crack sets (c4), Pipi age 4 + cave (c3)')
S('79', 1.6, 'MS vertical · falls with him · 28 mm · track down', 'COUNTER 3,000 → 6,000 M.', 'rush', tags='COUNTER')
S('80', 1.6, 'THE LANDING FRAME (same as s05)', 'He lands, pressed down only to one knee.', 'light thud', v=[('M01', 0.4)], tags='LANDING')
S('81', 1.6, 'MS · low · 28 mm · tilt up', 'He stands in seconds and dusts sand off his shorts.', 'sand pat')
S('82', 1.3, 'MWS · same · static', 'CHALK: "STAND-UP TIME: 1 WEEK".', 'chalk', tags='CHALK')
S('83', 2.2, 'Low, past his shoulder, looking up · 24 mm · static', 'A shadow passes over him. Then a fin.', 'low groan', v=[('M02', 0.2)])
S('84', 3.9, 'WS · long lens · 135 mm · slow push-in', 'A head the size of a car slides out of the dark. CHALK measuring line: "18 M".',
  'deep groan', v=[('M03', 0.1)], tags='CHALK')
S('85', 3.2, 'ECU · shark eye gliding past · 85 mm · track', 'Kirito tiny in the eye\'s reflection.', '', v=[('M04', 0.1)])
S('86', 1.0, 'MS · trailing him · 24 mm · track', 'He swims for his life through a rock arch.', 'drum, rush', v=[('M05', 0.0)], tags='MONTAGE')
S('87', 0.8, 'CU · his feet · 35 mm · whip', 'Jaws snap shut just behind his feet.', 'jaw thud', tags='MONTAGE')
S('88', 1.0, 'MS · whip-pan', 'He jams himself into a crack.', 'drum', tags='MONTAGE')
S('89', 0.8, 'WS · static, shake', 'The shark bites the wall; rock chips fly.', 'crunch', tags='MONTAGE')
S('90', 1.4, 'CU · inside the crack · 35 mm · static', 'He clutches an empty fish net; a sandal floats away.', '', v=[('M06', 0.2)], tags='MONTAGE')
S('91', 2.0, 'MWS · static', 'The sandal sinks past camera; he pats his singed brow line, eyebrows half gone.', '')
S('92', 1.6, 'WS · against a cliff, low · 24 mm · static', 'YEAR 7. No crack to hide in. The shark turns toward him.', 'heartbeat', tags='COUNTER')
S('93', 1.2, 'Over his shoulder · 24 mm · push-in', 'The jaws close around him.', 'huge jaw thud')
S('94', 1.0, 'Black', '—', 'heartbeat')
S('95', 2.2, 'MS · inside the mouth, low · 24 mm · static', 'Lit by glowing bacteria on the teeth: he is wedged upright, arms and legs braced.', 'creak, grunt')
S('96', 1.2, 'CU · his arms on the teeth · 50 mm · shake', 'Arms shaking, holding the jaw open.', 'creak')
S('97', 1.6, 'MS · inside · 28 mm · tilt', 'He shoves off and rolls out over the tongue.', 'wet roll')
S('98', 1.8, 'WS · outside, side · 50 mm · static', 'He squirts out through a gill slit in a puff of water.', 'wash')
S('99', 3.5, 'WS · static', 'The shark swims off. Kirito tumbles, dazed, in a slimy cloud.', 'deep bed', v=[('M07', 0.1)])
S('100', 2.8, 'CU · low · 50 mm · push-in', 'His face, one eye twitching.', '', v=[('M08', 0.1)])
S('101', 2.0, 'MS · cave, warm lamps · 35 mm · static', 'He sits shaking, wrapped in sealskin.', 'lamp hiss')
S('102', 4.7, 'MS · two-shot, low · 35 mm · slow push-in', 'Pipi (4) swims over and gives him a fish bone carved like a shark.', '', v=[('D07', 0.2)])
S('103', 1.4, 'Insert · his hand · 85 mm · static', 'The carved bone shark in his big palm.', '')
S('104', 1.6, 'WS · open water · 35 mm · static', 'YEAR 8. The megalodon charges from the distance.', 'drum', tags='COUNTER')
S('105', 2.0, 'Low · 24 mm · tilt up', 'He sets his feet on a rock.', '', v=[('M09', 0.1)])
S('106', 0.5, 'Insert · feet · 50 mm · static', 'The sand around his feet goes still.', '')
S('107', 1.6, 'Head-on · lens at jaw level · 20 mm · push-in then FREEZE', 'WIN 4: the jaws fill the frame, rushing at the lens. Freeze 8 frames.', 'silence', tags='WIN')
S('108', 1.6, 'MWS · side · 50 mm · slow-mo', 'He steps aside a hand\'s width; the teeth pass by centimetres.', 'heartbeat', tags='WIN')
S('109', 1.2, 'CU · fist on the nose · 35 mm · impact, shake', 'The punch. 2 inverted frames, flash, a white ring of water explodes outward.', 'thunder-thump + 38 Hz sine', tags='WIN IMPACT')
S('110', 2.4, 'WS · low · 20 mm · static, slow-mo then 150%', '18 metres of shark tumble backwards past camera.', 'water roar', tags='WIN')
S('111', 1.8, 'WS · static', 'The shark rolls belly-up and floats away, stunned. Silence beat, then the music.', 'long whale-like groan', tags='WIN')
S('112', 3.4, 'CU · the shark\'s snout drifting · 85 mm · slow push-in', 'CHALK: dots light up across the snout, "HUNDREDS".', 'chalk', v=[('M10', 0.1)], tags='CHALK')
S('113', 1.8, 'MS · low on Kirito · 35 mm · static', 'He looks at his fist.', '', v=[('M11', 0.1)])
S('114', 2.2, 'WS · cave mouth, next day · 28 mm · static', 'The shark circles outside, nervous.', '', v=[('M12', 0.1)])
S('115', 2.4, 'MS · low · 35 mm · slow push-in', 'Kirito holds out a tuna. The shark takes it, very gently.', 'soft gulp')
S('116', 3.0, 'MS · Pipi at the shark\'s nose · 35 mm · static', 'Pipi pats its nose. CHALK name on its flank: "BISCUIT".', 'chalk', v=[('M13', 0.1)], tags='CHALK')
S('117', 2.6, 'WS · playful tracking · 28 mm · track', 'Pipi rides Biscuit round the cave, screaming happily.', 'happy screams', v=[('M14', 0.1)])
S('118', 1.6, 'WS · track', 'A giant squid follows them.', '')
S('119', 1.8, 'MS · track', 'A gulper eel follows too, dopey, just happy.', '')

# ======================================================================= LEVEL 5
level('Level 5 — 10,935 m, years 9–10', 'Total darkness. Only Biscuit\'s glowing eye (amber), the trawler\'s glowing fish (cyan sparks) later. '
      'Final cave scene: warm lamps.',
      'adult (19–20): lib/kirito.js', 'Biscuit (c4), sunken trawler + black floor (c4), Pipi age 6 + Nalu + cave (c3)')
S('120', 2.6, 'MS vertical · falls with him · 28 mm · track down', 'COUNTER 6,000 → 10,935 M: the digits slow down and stop. Light dies completely.', 'rush, then silence', tags='COUNTER')
S('121', 1.4, 'WS · black · 50 mm · static', 'One light: Biscuit\'s glowing eye in the dark.', 'silence')
S('122', 0.4, 'THE LANDING FRAME · frozen', 'WIN 5 anticipation: 8+ frames of stillness.', 'heartbeat', tags='WIN')
S('123', 2.0, 'THE LANDING FRAME (same as s05)', 'He lands on both feet without bending his knees. Impact: the seafloor dents in a ring around his feet.',
  'deep boom + sine', tags='WIN IMPACT LANDING')
S('124', 1.6, 'MWS · same · static', 'CHALK: "STAND-UP TIME: 0 SECONDS".', 'chalk', v=[('M15', 0.2)], tags='CHALK')
S('125', 2.2, 'EWS · low · 24 mm · slow pull-out', 'The bottom: a black plain; his silhouette alone.', 'deep bed')
S('126', 3.2, 'MWS · low · 28 mm · static', 'CHALK: huge pressure arrows, "1,000 ×"; he stands unbothered.', 'chalk', v=[('M16', 0.1)], tags='CHALK')
S('127', 3.5, 'WS · high · 35 mm · slow drift', 'His footprints in the black sand: the only ones ever.', '', v=[('M17', 0.1)])
S('128', 1.6, 'Extreme low · 20 mm · static', 'He grips the hull of a sunken trawler.', 'metal groan')
S('129', 2.4, 'Extreme low · 20 mm · slow crane up', 'He lifts it over his head; a hundred glowing fish pour out of it like sparks.', 'choir hit, metal', tags='WIN')
S('130', 1.4, 'CU · low · 50 mm · static', 'He notices something above and looks up.', '')
S('131', 2.6, 'POV up into the dark · 50 mm · static', 'A tiny shape sinking toward him: Pipi (6), cheeks puffed, waving; Biscuit\'s eye behind.', '', v=[('M18', 0.1)])
S('132', 2.4, 'MS · 50 mm · track down', 'Biscuit nudges Pipi down with its nose.', '')
S('133', 1.8, 'WS · low · 28 mm · static', 'He sets the trawler down; a silt cloud.', 'heavy thud')
S('134', 1.8, 'MS · 35 mm · static', 'He catches Pipi in one arm.', '', v=[('M19', 0.1)])
S('135', 3.2, 'WS vertical · 24 mm · crane up', 'He carries him up in one long push, a streak toward the cave lamps.', 'rush')
S('136', 1.6, 'CU · low on his feet, cave · 50 mm · static', 'Black sand from the bottom on his feet; Nalu\'s eyes find it.', 'lamp hiss')
S('137', 1.4, 'MCU · Nalu · 50 mm · static', '', '', v=[('D08', 0.15)])
S('138', 1.1, 'MCU · Kirito, low · 50 mm · static', '', '', v=[('D09', 0.15)])
S('139', 1.6, 'MCU · Nalu · 50 mm · push-in', '', '', v=[('D10', 0.2)])
S('140', 1.0, 'MCU · Kirito · 50 mm · static', 'He nods.', '')
S('141', 3.3, 'MCU · Nalu · 50 mm · static', '', '', v=[('D11', 0.15)])
S('142', 4.3, 'CU · Nalu · 85 mm · slow push-in', 'He smiles.', 'warm music swell', v=[('M20', 0.2)])


GAP = 0.3   # minimum breath between two voice lines


def fit():
    """Lengthen shots (in 0.1 s steps) until every voice line ends GAP before the next one starts.
    The extra time goes to the shot just before the next line's shot (or that shot itself)."""
    flat = [s for L in LEVELS for s in L['shots']]
    for _ in range(500):
        t, pos = 0.0, []
        for i, s in enumerate(flat):
            for k, off in s['v']:
                f, a, b, _ = VOICE[k]
                pos.append((t + off, t + off + vlen(k), i))
            t += round(s['dur'] * FPS) / FPS
        pos.sort()
        bad = next(((p, q) for p, q in zip(pos, pos[1:]) if p[1] + GAP > q[0] + 1e-6), None)
        if not bad:
            return
        p, q = bad
        j = q[2] - 1 if q[2] - 1 >= p[2] else q[2]
        flat[j]['dur'] = round(flat[j]['dur'] + max(0.1, round(p[1] + GAP - q[0] + 0.049, 1)), 1)


def timeline():
    """Return flat list of shots with t0 (chunk-local seconds), frames, level index; checks voice overlaps."""
    fit()
    out, t = [], 0.0
    for li, L in enumerate(LEVELS):
        for s in L['shots']:
            n = round(s['dur'] * FPS)
            out.append(dict(s, t0=t, frames=n, level=li))
            t += n / FPS
    cues = []
    for s in out:
        for k, off in s['v']:
            f, a, b, txt = VOICE[k]
            cues.append((s['t0'] + off, s['t0'] + off + vlen(k), k, s['id']))
    cues.sort()
    errs = [f'voice overlap: {p[2]} (s{p[3]}) runs into {q[2]} (s{q[3]})' for p, q in zip(cues, cues[1:]) if p[1] + GAP > q[0] + 1e-3]
    # a line must not run past the end of the chunk
    end = t
    errs += [f'voice {c[2]} runs past the chunk end' for c in cues if c[1] > end + 1e-6]
    used = {c[2] for c in cues}
    errs += [f'voice {k} not placed' for k in VOICE if k not in used]
    return out, cues, errs


def fmt(t):
    m, s = divmod(t, 60)
    return f'{int(m)}:{s:04.1f}'


def markdown():
    shots, cues, errs = timeline()
    total = shots[-1]['t0'] + shots[-1]['frames'] / FPS
    L = []
    L.append('# Chunk 4 — Ten years, one level at a time: shot list\n')
    L.append(f'Generated from `engine3/post/c4_timeline.py` (edit there, then `python3 post/c4_timeline.py md`).  ')
    L.append(f'**{len(shots)} shots, {fmt(total)} total** (script budget 5:45), film time {fmt(FILM_T0)} – {fmt(FILM_T0 + total)}. '
             f'Median shot {sorted(s["dur"] for s in shots)[len(shots)//2]:.1f} s. 30 fps, 1920×1080.\n')
    L.append('**Devices for the whole chunk.** Top-right white digits: DEPTH counter; under it the STAND-UP timer and the BREATH counter '
             '(from s18). DAY/YEAR counter top-left in montages. Every level opens on THE LANDING FRAME (camera on the rock at his side, '
             '0.2 m high, 24 mm, static): ' + ', '.join('s' + x['id'] for x in shots if 'LANDING' in x['tags']) +
             ' — each time he hits the ground less. Cards are chalk written over the '
             'shot, never separate screens. Impact frames + slow-mo only on the wins (' +
             ', '.join('s' + x['id'] for x in shots if 'IMPACT' in x['tags']) + ').\n')
    L.append('**Abbreviations.** EWS/WS/MWS/MS/MCU/CU/ECU = shot sizes; mm = lens (24 = wide, 85+ = long). '
             'Tags: WIN, IMPACT (3 beats: stillness → 2 inverted frames + flash + ring → 10% slow-mo then 150%), CHALK, COUNTER, MONTAGE (cut on the drum), SPLIT.\n')
    if errs:
        L.append('**Timeline check:** ' + '; '.join(errs) + '\n')
    for li, Lv in enumerate(LEVELS):
        ss = [s for s in shots if s['level'] == li]
        L.append(f'## {Lv["title"]}  ({fmt(ss[0]["t0"])}–{fmt(ss[-1]["t0"] + ss[-1]["frames"]/FPS)} chunk time)\n')
        L.append(f'- **Light:** {Lv["light"]}')
        L.append(f'- **Kirito:** {Lv["kirito"]}')
        L.append(f'- **Assets:** {Lv["needs"]}\n')
        L.append('| # | t | s | Camera (size · height/angle · lens · move) | Action · focus | Sound | Voice |')
        L.append('|---|---|---|---|---|---|---|')
        for s in ss:
            vv = '<br>'.join(f'{k} @+{o:.1f}: “{VOICE[k][3]}”' for k, o in s['v'])
            tags = f' **[{s["tags"]}]**' if s['tags'] else ''
            L.append(f'| {s["id"]} | {fmt(s["t0"])} | {s["dur"]:.1f} | {s["cam"]} | {s["act"]}{tags} | {s["sfx"]} | {vv} |')
        L.append('')
    L.append('## Voice table\n')
    L.append(f'Narration: ranges in `film/Trench_TTS/n5.mp3`, `n6.mp3`, padded by {PAD} s on each side when cut. '
             'Character lines: whole pre-cut clips from `film/lines/` (rows of chunk 4 in `film/lines/INDEX.md`), never re-cut. '
             'Chunk time is where the line starts in this chunk.\n')
    L.append('| Key | File | From | To | Len | Shot | Chunk time | Line |')
    L.append('|---|---|---|---|---|---|---|---|')
    for t0, t1, k, sid in cues:
        f, a, b, txt = VOICE[k]
        fn = f'film/{f}.mp3' if f.startswith('lines/') else f'Trench_TTS/{f}.mp3'
        rng = ('whole clip', '') if f.startswith('lines/') else (f'{a:.2f}', f'{b:.2f}')
        L.append(f'| {k} | {fn} | {rng[0]} | {rng[1]} | {vlen(k):.2f} | s{sid} | {fmt(t0)} | {txt} |')
    L.append('')
    return '\n'.join(L), errs, total, len(shots)


if __name__ == '__main__':
    md, errs, total, n = markdown()
    if len(sys.argv) > 1 and sys.argv[1] == 'md':
        here = os.path.dirname(os.path.abspath(__file__))
        dst = os.path.join(here, '..', '..', 'deliver', 'c4', 'shotlist.md')
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        open(dst, 'w').write(md)
        print('wrote', os.path.normpath(dst))
    print(f'{n} shots, total {fmt(total)}')
    for e in errs:
        print('!!', e)
