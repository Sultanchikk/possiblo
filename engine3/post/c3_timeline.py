# Chunk 3 timeline: the single source of truth for shot lengths and voice placement.
# Shot durations follow the voice track; voice cues are cut from the TTS files by time ranges (measured with
# ffmpeg silencedetect -40 dB, d=0.15, then matched to the script text by order and word count).
# usage (from engine3/): python3 post/c3_timeline.py            -> prints the shot table (markdown) and checks overlaps
#                        python3 post/c3_timeline.py --cues     -> prints the absolute cue sheet
import sys
FPS = 30
FILM = '../film'
def path(f): return f'{FILM}/{f}.mp3'

# ---------- voice cues: id -> (file, in, out, text). file is relative to film/ without .mp3.
# Narration: cut here from Trench_TTS/n3, n4 (speech start/end; pad 0.05 s). Dialogue: pre-cut clips, never re-cut.
CUES = {
    # narration n3.mp3 (the fall)
    'N1':  ('Trench_TTS/n3', 0.00, 2.23, 'No body means no questions.'),
    'N2':  ('Trench_TTS/n3', 2.54, 5.65, 'And the trench below this rail is eleven kilometers deep.'),
    'N3a': ('Trench_TTS/n3', 6.16, 6.91, 'Ten meters.'),
    'N3b': ('Trench_TTS/n3', 7.30, 10.25, 'The pressure has doubled. Your ears scream.'),
    'N4':  ('Trench_TTS/n3', 10.57, 12.89, 'Thirty meters. The light turns blue.'),
    'N5':  ('Trench_TTS/n3', 13.26, 15.43, 'Sixty meters. It turns black.'),
    'N6a': ('Trench_TTS/n3', 15.86, 18.92, 'A normal person blacks out after about two minutes without air.'),
    'N6b': ('Trench_TTS/n3', 19.27, 21.58, 'You have used one minute and fifty seconds.'),
    'N7':  ('Trench_TTS/n3', 21.93, 23.32, 'You wake up breathing.'),
    'N8a': ('Trench_TTS/n3', 23.71, 27.15, 'Air gets trapped in the rock down here, like in an upside-down glass.'),
    'N8b': ('Trench_TTS/n3', 27.54, 29.91, 'The tribe has lived in it for eight hundred years.'),
    'N9':  ('Trench_TTS/n3', 30.31, 32.48, 'His name is Nalu. He is the chief.'),
    'N10a': ('Trench_TTS/n3', 32.87, 34.17, "He's two hundred and eighty."),
    'N10b': ('Trench_TTS/n3', 34.49, 36.73, 'Your father zoomed in on his face six months ago.'),
    # narration n4.mp3 (why he trains)
    'M1':  ('Trench_TTS/n4', 0.00, 3.58, "The first friend you make down here is Toa. He's ten, like you."),
    'M2':  ('Trench_TTS/n4', 4.11, 7.00, "He brings you a fish every morning, because you can't catch your own."),
    'M3':  ('Trench_TTS/n4', 7.52, 11.77, "Toa starts teaching you the tribe's words. You get every single one wrong."),
    'M4a': ('Trench_TTS/n4', 12.29, 13.85, 'Toa has never seen the sun.'),
    'M4b': ('Trench_TTS/n4', 14.32, 15.43, 'Nobody down here has.'),
    'M5':  ('Trench_TTS/n4', 15.89, 17.69, "It means: I'll come back for you."),
    'M6a': ('Trench_TTS/n4', 18.23, 21.03, 'For the first time since that night, you sleep until morning.'),
    'M6b': ('Trench_TTS/n4', 21.61, 23.30, "Toa snores. You don't mind."),
    'M7':  ('Trench_TTS/n4', 23.84, 26.65, 'Helix sent a drone to make sure your body was really gone.'),
    'M8':  ('Trench_TTS/n4', 27.14, 28.17, 'It found something better.'),
    'M9a': ('Trench_TTS/n4', 28.63, 31.42, 'His fingers slid out of yours the way the handshake ends.'),
    'M9b': ('Trench_TTS/n4', 31.83, 32.82, 'Fingertips last.'),
    'M9c': ('Trench_TTS/n4', 33.27, 35.34, "You couldn't hold on for three seconds."),
    'M10a': ('Trench_TTS/n4', 35.76, 37.82, 'You lost your mom and dad two weeks ago.'),
    'M10b': ('Trench_TTS/n4', 38.41, 40.47, "You didn't cry then. There wasn't time."),
    'M11': ('Trench_TTS/n4', 41.00, 41.76, 'Now there is.'),
    'M12': ('Trench_TTS/n4', 42.22, 46.16, 'Under water, nobody can see you cry. The sea takes it all.'),
    'M13a': ('Trench_TTS/n4', 46.60, 48.14, "You couldn't save your mom and dad."),
    'M13b': ('Trench_TTS/n4', 48.47, 50.12, "And now you couldn't save Toa."),
    'M14': ('Trench_TTS/n4', 50.46, 53.10, "And if they come back, you won't be able to save anyone."),
    'M15a': ('Trench_TTS/n4', 53.66, 56.65, "Ten minutes ago you were crying. Now you're angry."),
    'M15b': ('Trench_TTS/n4', 57.03, 60.63, "Nalu has seen that change before. It's the one he was waiting for."),
    # dialogue: pre-cut clips from film/lines/ (INDEX.md), used whole: in = 0, out = clip length
    'G1':   ('lines/guard_01', 0.0, 2.46, "Sorry, kid. Boss's orders."),
    'G2':   ('lines/guard_02', 0.0, 2.25, "I know. That's why you're here."),
    'K1':   ('lines/kirito_kid_04', 0.0, 2.56, 'You were in my house. I saw you.'),
    'K2':   ('lines/kirito_kid_05', 0.0, 2.51, 'Where am I? Who are you?'),
    'K3':   ('lines/kirito_kid_06', 0.0, 2.17, 'Mom... Dad...'),
    'K4':   ('lines/kirito_kid_07', 0.0, 2.82, "Way hotter. You can't even look at it."),
    'K5':   ('lines/kirito_kid_08', 0.0, 1.96, "I'll show you. Promise."),
    'K6':   ('lines/kirito_kid_09', 0.0, 4.88, 'I had his hand. I had it. And I let go.'),
    'K7':   ('lines/kirito_kid_10', 0.0, 1.96, "I don't want to be weak anymore."),
    'K8':   ('lines/kirito_kid_11', 0.0, 3.42, "I don't want to lose anybody else. Not one more person."),
    'K9':   ('lines/kirito_kid_12', 0.0, 4.39, 'I want to be stronger. Stronger than them. Stronger than all of them.'),
    'K10':  ('lines/kirito_kid_13', 0.0, 1.96, 'So I never let go again.'),
    'T1':   ('lines/toa_01', 0.0, 4.00, "(laughing) No. That's not how you say it. Again."),
    'T2':   ('lines/toa_02', 0.0, 2.27, 'Is it hot? Like the lamp?'),
    'T3':   ('lines/toa_03', 0.0, 2.04, "Then how do you know it's there?"),
    'L1':   ('lines/nalu_01', 0.0, 4.31, "Easy. You're safe. You were sinking. I pulled you out."),
    'L2':   ('lines/nalu_02', 0.0, 3.24, "Eat. Then sleep. We'll talk when you're ready."),
    'L3':   ('lines/nalu_03', 0.0, 3.16, "I've lost people too. More than I can count."),
    'L4':   ('lines/nalu_04', 0.0, 1.83, "It's okay. Cry."),
    'L5':   ('lines/nalu_05', 0.0, 3.97, "You didn't let go. Your hand wasn't strong enough. That's all."),
    'L6':   ('lines/nalu_06', 0.0, 1.75, 'A hand can get stronger.'),
    'L7':   ('lines/nalu_07', 0.0, 1.31, 'Stronger for what?'),
    'L8':   ('lines/nalu_08', 0.0, 2.06, 'First, you learn to stand.'),
}

# ---------- shots (numbered s01.. in order): (seconds, size/camera, action/focus, sound, [(cue, offset s from shot start)])
# Camera vocabulary: height (floor/knee/eye/high/top), angle, lens (wide 24 / normal 35-50 / long 85-135), one eased move.
# Kirito is always filmed from knee height or lower; the guards and the CEO from above or through glass.
SCENES = [
 ('A. The platform, 3 a.m.', 'Cold: half the sodium-white deck lamps on, moonless calm sea, black sky with low cloud. No rain, no storm. '
  'Small movers: lamp halos flicker, gulls of spray at the legs, steam from the coffee.', [
  (3.0, 'Extreme wide, eye level from the sea, long lens; slow push-in +4%/s', 'The Helix platform (hook set, ten years younger): half its lamps on, calm black water.', 'Generator hum, small waves', [('N1', 0.5)]),
  (2.0, 'Wide, high angle down the walkway, normal lens; slow tilt following them', 'Two men in black carry Kirito (10) to the rail; one holds him under one arm like a parcel.', 'Boots on steel grating', []),
  (1.2, 'Insert at deck level, long lens; track with the anchor', 'A 40 kg anchor scrapes the deck, chained to a small bare ankle. Sparks of rust.', 'Chain drag', []),
  (1.6, 'Medium, from the deck up at the bridge window, long lens; static, tiny drift', 'The CEO behind the glass, coffee in hand, steam fogging the window. Deck out of focus.', 'Hum', []),
  (3.4, 'Low over the rail, wide lens; eased tilt down into the water', 'Black water far below; chalk draws the trench under it: a line falling to "11 km".', 'Wind, waves', [('N2', 0.2)]),
  (2.6, 'Close on the guard, slightly high, long lens; static', 'He cannot look at the boy; eyes on the sea.', '', [('G1', 0.2)]),
  (2.8, 'Close on Kirito, low (camera at the guard\'s hip), normal lens; slow push-in', 'Kirito, under the arm, will not look away. Wind on wet skin, lamp catchlights.', '', [('K1', 0.2)]),
  (2.4, 'Close on the guard, reverse, long lens; static', 'He finally looks at him, then away.', '', [('G2', 0.2)]),
  (0.6, 'Extreme close on Kirito\'s eyes, low; frozen', 'Anticipation: 8 frames of stillness, nothing moves but a drip.', 'Sound drops to one heartbeat', []),
  (2.2, 'Wide side-on at rail height, normal lens; static then whip down', 'He goes over; the anchor pulls him feet first. Slow-mo 10% for 0.5 s, then snap to 150%.', 'Wind', []),
 ]),
 ('B. The fall', 'Cool: platform lamps seen from below as wobbling white dots, then blue (30 m), then black (60 m). '
  'Small movers: bubbles, silt motes, the chain swinging.', [
  (1.8, 'From under the water looking up, wide lens; static, shake on entry', 'Impact: a white crater of bubbles; the deck lamps wobble through it.', 'Splash, then the muffled roar', []),
  (2.0, 'Vertical, looking straight down on him, wide lens; camera falls with him', 'Feet first, arms up, bubbles streaming from his nose and shirt; the anchor drags him.', 'Bubbles, low hum', []),
  (2.0, 'Same vertical, closer; slow push-in', 'Diegetic chalk depth counter in the corner ticks to 10 m. He clutches his ears.', 'Pressure creak', [('N3a', 0.3)]),
  (3.1, 'Extreme close on his ear and hands, side, long lens; static', 'Chalk arrows press in from every side. His face screws up.', 'Ear ringing', [('N3b', 0.0)]),
  (2.6, 'Wide from the side, normal lens; slow drift down', '30 m: everything turns blue; the platform is a cluster of dots above.', 'Low hum', [('N4', 0.2)]),
  (2.6, 'Same framing, darker; drift down', '60 m: black; only a faint rim of him and his bubbles. Counter 60 m.', 'Hum drops', [('N5', 0.2)]),
  (3.3, 'Extreme close on his face, side, long lens; very slow push-in', 'The last bubbles leave his mouth. A chalk timer beside him: 1:48... 1:49...', 'Heartbeat slowing', [('N6a', 0.1)]),
  (2.6, 'Extreme close on his eyes; static', 'Timer reaches 1:50. His eyes roll and close.', 'Heartbeat slower', [('N6b', 0.1)]),
  (1.0, 'Black', 'Total darkness.', 'Heartbeat stops', []),
 ]),
 ('C. The hand (silent scene, 8 s)', 'One source only: a small glowing jellyfish (cool cyan) drifting past. Everything else is black. '
  'Small movers: silt in the glow, the jellyfish pulsing.', [
  (1.6, 'Extreme close in the cyan glow, normal lens; static', 'A dark, scarred hand comes out of the black and grabs the chain.', 'Chain clink', []),
  (2.0, 'Insert, long lens; static, tiny shake on each hit', 'A stone knife: three strokes on the iron, sparks in the water; the link opens.', 'Knife on iron x3', []),
  (1.6, 'Looking straight down, wide lens; static', 'The anchor falls away into nothing, chain trailing.', 'Fading clank', []),
  (2.0, 'Wide on the trench wall, normal lens; pan with them', 'A dark figure drags the boy sideways into a crack in the wall.', 'Water rush', []),
  (1.6, 'Inside the cave at the water surface, half-in half-out, wide lens; static', 'Two heads break the surface into air. Lamp light on the ripples.', 'Splash, a gasp of air', []),
 ]),
 ('D. The cave', 'Warm: fish-oil lamps, amber, low and flickering; cool blue bounce from the water pool. '
  'Small movers: lamp flames, drips from the ceiling, ripples.', [
  (2.0, 'His point of view, lying down, wide lens; fade in from black, focus pulls in', 'His eyes open: lamp light on the rock ceiling, blurry, then sharp.', 'Dripping water', [('N7', 0.4)]),
  (3.6, 'Wide, slow crane up, wide lens', 'An air pocket the size of a church: fish-oil lamps, fifty small wide-chested people staring at him.', 'Drips, lamp crackle, murmurs', [('N8a', 0.1)]),
  (1.4, 'Close, knee height, normal lens; static', 'A child hides behind his mother\'s leg and peeks.', '', []),
  (2.8, 'Cutaway inside the shot: camera pulls out through the rock to a cross-section; chalk', 'Chalk draws an upside-down glass over the air pocket; water level line; "800 years".', '', [('N8b', 0.2)]),
  (2.2, 'Kirito\'s point of view, floor level looking up, normal lens; tilt down as he sits', 'An old man sits down in front of him: grey beard, arms like ship ropes, a missing finger, the stone knife at his belt.', 'Stone scrape', []),
  (1.6, 'Medium, floor level, wide lens; static', 'Kirito scrambles back across the stone until his back hits the wall.', 'Scrape, thump', []),
  (2.6, 'Close on Kirito, low, normal lens; slow push-in', 'Wide eyes, breath steaming.', '', [('K2', 0.2)]),
  (2.6, 'Close on Nalu, eye level, long lens; static', 'Calm face, lamp light in the beard.', '', [('L1', 0.2)]),
  (1.9, 'Over Kirito\'s shoulder onto Nalu, low, long lens; static', 'Nalu nods at the water pool; the wet stone knife at his belt.', '', []),
  (2.4, 'Medium two-shot from the side, knee height; slow push-in', 'Chalk writes beside him: NALU, chief.', '', [('N9', 0.1)]),
  (1.6, 'Close on Nalu, long lens; static', 'Chalk: 280.', '', [('N10a', 0.1)]),
  (2.6, 'Same close, graded as the grainy drone screen from Chunk 2, crash zoom', 'Callback: the face Dad zoomed in on (grain, scanlines, the old ESTIMATED AGE 280 card).', 'Zoom whir, low hit', [('N10b', 0.1)]),
  (1.6, 'Close on Kirito, low; static', 'He stares at him; his lip shakes.', '', []),
  (1.2, 'Insert, floor level, long lens; static', 'His bare ankle where the chain was: a red ring.', '', []),
  (2.6, 'Close on Kirito, low, long lens; slow push-in', '"Mom... Dad..." He stops. Does not finish.', '', [('K3', 0.3)]),
  (1.6, 'Close on Nalu\'s hand, long lens; static', 'He holds out a fish, without a word.', '', []),
  (3.4, 'Close on Nalu, warm lamp, long lens; static', 'He speaks softly.', '', [('L2', 0.2)]),
 ]),
 ('E. Toa (two weeks later)', 'Warm lamps at the cave mouth, the only warm colours in the cave; deep blue water outside. '
  'Small movers: ripples on his legs, drips, flames.', [
  (2.2, 'Wide from inside the cave, silhouettes against the blue mouth, wide lens; static', 'Kirito sits at the mouth, legs in the water. Chalk: 2 weeks later.', 'Drips, lapping', []),
  (1.6, 'Medium at water level, normal lens; static', 'A boy pops up and drops a fish in his lap.', 'Splash, wet slap', [('M1', 0.2)]),
  (2.4, 'Close on Toa, low, normal lens; tiny push-in', 'He grins: a front tooth missing.', '', []),
  (1.6, 'Insert, top-down on his lap; static', 'A second fish slaps down on the first.', 'Wet slap', [('M2', 0.0)]),
  (1.6, 'Close on Kirito, low; static', 'He looks at the fish, then at Toa. Almost a smile.', '', []),
  (1.4, 'Medium, montage, warm; quick drift', 'Toa points at a fish and says the word.', 'Toa mumbles a tribe word', [('M3', 0.2)]),
  (1.4, 'Medium, montage; quick drift', 'Toa points at a rock, then at a lamp.', '', []),
  (1.4, 'Close on Kirito, montage; static', 'He repeats it badly, too seriously.', '', []),
  (1.6, 'Wide, montage; static', 'Toa laughs so hard he falls backwards into the water.', 'Splash, laughter', []),
  (4.2, 'Medium at water level, Toa in the water, normal lens; static', 'He laughs, splashes water at him.', '', [('T1', 0.2)]),
  (2.6, 'Top-down on the wet sand, long lens; static', 'Kirito\'s finger draws a sun, a car, an ice cream cone.', 'Finger on sand', []),
  (2.0, 'Close on Toa, low; slow push-in', 'He stares at the sun drawing for a long time.', '', [('M4a', 0.2)]),
  (1.4, 'Insert, long lens; static', 'His fingertip touches the drawn sun\'s rays.', '', [('M4b', 0.0)]),
  (2.4, 'Two-shot, knee height, normal lens; static', 'Toa looks up from the sand.', '', [('T2', 0.2)]),
  (2.9, 'Close on Kirito, low; static', 'He shakes his head, eyes wide.', '', [('K4', 0.1)]),
  (2.3, 'Close on Toa, low; static', 'Puzzled.', '', [('T3', 0.2)]),
  (2.1, 'Close on Kirito, low; slow push-in', 'A real smile, the first one.', '', [('K5', 0.2)]),
  (3.4, 'Extreme close insert on two small hands, long lens; static', 'The tribe grip: fingers lock, squeeze twice, pull apart slowly, fingertips last.', 'Skin on skin', [('M5', 1.4)]),
  (3.0, 'Top-down, night, one lamp; very slow push-in', 'Both boys asleep on one mat, Toa\'s arm over Kirito\'s face.', 'Toa snoring', [('M6a', 0.1)]),
  (2.2, 'Medium, knee height; static', 'Toa\'s mother lays a sealskin over both of them.', '', [('M6b', 0.2)]),
 ]),
 ('F. The drone (silent scene, 10 s)', 'Underwater at 100 m: deep blue; then the drone\'s yellow headlight from above, the only warm light. '
  'Small movers: bubbles, silt, Toa\'s laughter bubbles.', [
  (2.4, 'Underwater wide, normal lens; slow drift', 'Toa pulls Kirito outside by the hand.', 'Laughter in bubbles', []),
  (1.6, 'Medium, normal lens; track', 'Kirito can barely kick; Toa does flips around him.', '', []),
  (1.4, 'Looking straight up, wide lens; static', 'A yellow light grows above.', 'Drone whine rising', []),
  (1.8, 'Wide, low (from below the boys), wide lens; static', 'A Helix drone, claws open, drops straight at them. Toa turns.', 'Whine', []),
  (0.8, 'Close, long lens; static', 'The claws close on Toa\'s ankle.', 'Clamp', []),
  (1.0, 'Close on the hands; static', 'Kirito grabs Toa\'s hand.', 'Heartbeat', []),
  (1.8, 'Wide, vertical, from below; static', 'The drone pulls; Kirito kicks with everything he has.', 'Motor strain', []),
  (2.4, 'Extreme close, slow-mo 25%; static', 'The grip slides: wrist, fingers, fingertips. The handshake ending.', 'Heartbeat louder', []),
  (1.6, 'From below, wide lens; static', 'Toa is pulled up into the light. Kirito swims after him: two metres, three.', 'Muffled shout', []),
  (2.2, 'Wide, from the side, normal lens; slow pull-out', 'The pressure folds him in half; he sinks back. The yellow light shrinks to a dot.', 'Silence', []),
 ]),
 ('G. Alone (silent scene, 8 s, with narration)', 'Desaturated blue grade; no warm light at all. Only the hum of the deep. '
  'Small movers: sob bubbles, silt.', [
  (3.0, 'Close, low, long lens; static', 'He settles on the rock shelf.', 'Hum of the deep', [('M7', 0.1)]),
  (1.4, 'Looking straight up, wide lens; static', 'The yellow dot goes out.', '', [('M8', 0.1)]),
  (3.0, 'Close on his empty hand, long lens; static', 'His fingers shake.', '', [('M9a', 0.1)]),
  (1.3, 'Extreme close on the fingertips; static', 'They curl on nothing.', '', [('M9b', 0.1)]),
  (2.4, 'Close on his face, low; static', 'He stares at the hand.', '', [('M9c', 0.1)]),
  (2.6, 'Wide, a small figure on the shelf, high and far, long lens; static', 'He hugs his knees.', 'Muffled sob', [('M10a', 0.3)]),
  (2.4, 'Medium, low; static', 'Shoulders jerk; tiny bubbles rise from his mouth with each sob.', 'Sobs, bubbles', [('M10b', 0.1)]),
  (1.6, 'Close on his face; static', 'He cries without a sound.', '', [('M11', 0.4)]),
  (2.4, 'Close, the bubbles; tilt up with them', 'The bubbles drift up and vanish into the dark.', '', [('M12', 0.0)]),
  (1.8, 'Extreme close, his eyes shut; static', 'Bubbles from his lashes.', '', []),
  (1.8, 'Wide from far above, tiny figure; static', 'Alone in the dark.', '', [('M13a', 0.1)]),
  (1.9, 'Insert on his empty hand lying on the rock, long lens; static', 'It does not move.', '', [('M13b', 0.1)]),
  (3.0, 'Close, low; slow push-in, tunnel vignette closes', 'He shuts his eyes tight.', '', [('M14', 0.1)]),
 ]),
 ('H. Nalu', 'Back in the cave: one warm oil lamp by the edge; behind them, a second lamp by Toa\'s mother. '
  'Small movers: flames, drips, water dripping off them.', [
  (1.6, 'Close on his shoulder, long lens; static', 'A big scarred hand lands on it.', '', []),
  (2.6, 'Wide underwater, from below; track up', 'Nalu lifts him without a word and swims him up toward the cave glow.', 'Water rush', []),
  (2.2, 'Medium at the cave edge, knee height; static', 'He sets him on the stone by the lamp and sits next to him.', 'Drips, lamp crackle', []),
  (2.0, 'Long lens over them; rack focus to the back', 'Toa\'s mother by another lamp, staring at the sea.', '', []),
  (3.3, 'Two-shot from behind, both looking at the water, low; static', 'Nalu speaks without looking at him.', '', [('L3', 0.2)]),
  (2.0, 'Same, slightly closer; static', '', '', [('L4', 0.2)]),
  (5.0, 'Close on Kirito, low, long lens; slow push-in', 'Tears, voice breaking.', '', [('K6', 0.2)]),
  (4.1, 'Close on Nalu, long lens; static', 'Calm, firm.', '', [('L5', 0.2)]),
  (1.9, 'Close on Nalu, a little closer; static', '', '', [('L6', 0.2)]),
  (1.4, 'Insert, long lens; static', 'Nalu taps Kirito\'s chest twice with one finger.', 'Two soft taps', []),
  (2.0, 'Close on Kirito, low; static', 'The crying changes: breathing fast, jaw locks.', 'Fast breath', []),
  (1.0, 'Low at the floor, wide lens; static, shake on hit', 'Big moment: his fist hits the stone. Impact frames.', 'Thud 1 (heartbeat before)', []),
  (0.7, 'Insert on the lamp; static', 'The flame jumps.', 'Flame flutter', []),
  (1.4, 'Low at the floor; static, shake on hits', 'Again. Again. Knuckles bleed.', 'Thuds 2, 3', []),
  (2.0, 'Close, low angle, normal lens; static', 'Through his teeth.', '', [('K7', 0.1)]),
  (3.5, 'Same, slow push-in', '', '', [('K8', 0.1)]),
  (4.5, 'Closer, low; push-in continues', 'Fist still on the stone.', '', [('K9', 0.1)]),
  (3.2, 'Close on Nalu, long lens; static', 'He looks at the blood on the stone, then at the boy.', 'Hard breathing', [('M15a', 0.1)]),
  (1.6, 'Insert, floor level; static', 'Blood on the stone, the fist still on it.', '', [('M15b', 0.1)]),
  (2.2, 'Close on Nalu, long lens; slow push-in', 'The faintest nod.', '', []),
  (1.6, 'Close on Nalu; static', '', '', [('L7', 0.2)]),
  (2.2, 'Close on Kirito, low; static', 'He looks straight at him.', '', [('K10', 0.2)]),
  (2.4, 'Low wide, floor level, wide lens; static', 'Nalu stands and lifts a stone the size of a melon.', 'Stone scrape', []),
  (1.8, 'Insert, long lens; static', 'A rope pulled tight around Kirito\'s waist; the knot.', 'Rope creak', []),
  (2.8, 'Low wide, Kirito\'s height, Nalu over him; slow push-in', 'He looks down at the boy.', '', [('L8', 0.3)]),
 ]),
]

def flat():
    t = 0.0; out = []; n = 0
    for title, light, shots in SCENES:
        for s in shots:
            n += 1; out.append((title, t, f's{n:02d}') + s); t += s[0]
    return out, t

def cue_sheet():
    rows, total = flat(); sheet = []
    for (_, t, sid, dur, *_rest, cues) in rows:
        for cid, off in cues:
            f, a, b, txt = CUES[cid]; sheet.append((t + off, cid, f, a, b, txt, sid))
    return sorted(sheet), total

def mmss(x): return f'{int(x // 60)}:{x % 60:05.2f}'

if __name__ == '__main__':
    sheet, total = cue_sheet(); bad = []
    for i in range(1, len(sheet)):                    # a line must not start before the previous one has ended (clips carry ~0.05-0.1 s of silence at each end)
        p, c = sheet[i - 1], sheet[i]
        if c[0] < p[0] + (p[4] - p[3]): bad.append(f'{c[1]} starts {p[0] + p[4] - p[3] - c[0]:.2f}s inside {p[1]}')
    used = {c[1] for c in sheet}; bad += [f'unused cue {k}' for k in CUES if k not in used]
    if '--cues' in sys.argv:
        for t, cid, f, a, b, txt, sid in sheet: print(f'{mmss(t)}  {cid:5s} {f}.mp3 {a:.2f}-{b:.2f}  ({sid}) {txt}')
    else:
        rows, _ = flat(); cur = None
        for title, t, sid, dur, cam, act, snd, cues in rows:
            if title != cur:
                light = [l for tt, l, _ in SCENES if tt == title][0]
                print(f'\n### {title}\n\n**Light:** {light}\n\n| # | Time | Dur | Size, camera, lens, move | Action (in focus) | Sound / voice |\n|---|---|---|---|---|---|'); cur = title
            v = '; '.join(f'**{c}** "{CUES[c][3]}"' for c, o in cues )
            print(f'| {sid} | {mmss(t)} | {dur:.1f} | {cam} | {act} | {"; ".join(x for x in (snd, v) if x) or "—"} |')
    print(f'\n<!-- total {total:.1f} s, {sum(len(s) for _, _, s in SCENES)} shots -->', file=sys.stderr)
    for b in bad: print('WARN', b, file=sys.stderr)
