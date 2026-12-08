#!/usr/bin/env python3
"""Chunk 5, The scout: the timeline (source of truth for shot list, edit and sound).

python3 post/c5_timeline.py md   > ../deliver/c5/shotlist.md   (regenerate the shot list)
Import from other scripts: SHOTS, VOICE, timeline().
Times are in seconds from the start of the chunk. 30 fps.
"""
import sys

FPS = 30
TTS = 'film/Trench_TTS/'
LINES = 'film/lines/'

# Voice cues. Narration cut from n7.mp3 (silencedetect -40 dB / 0.35 s, 20 phrases = 20 sentences of the
# 12 NARRATOR lines of Chunk 5). Dialogue: pre-cut clips from film/lines (INDEX.md, chunk 5), used whole.
# id: (source, src_start, src_end, text)
VOICE = {
    'N1':  (TTS + 'n7.mp3', 0.00, 1.30, "Helix didn't stop."),
    'N2a': (TTS + 'n7.mp3', 1.70, 4.41, "After Toa, the drones took three more people."),
    'N2b': (TTS + 'n7.mp3', 4.93, 6.07, "None of them came back."),
    'N3':  (TTS + 'n7.mp3', 6.49, 9.03, "And every time, you trained a little harder."),
    'N4a': (TTS + 'n7.mp3', 9.44, 11.79, "You always knew they'd come back for real one day."),
    'N4b': (TTS + 'n7.mp3', 12.28, 14.97, "Ships that can reach this deep take years to build."),
    'N4c': (TTS + 'n7.mp3', 15.31, 16.01, "About ten."),
    'N5':  (TTS + 'n7.mp3', 16.55, 19.80, "A month before your training is over, Kai swims up to take a look."),
    'KAI1': (LINES + 'kai_01.mp3', 0, 2.32, "They're here. Twelve ships."),
    'KAI2': (LINES + 'kai_02.mp3', 0, 7.19, "There are cages on the decks. A lot of them. And people in huge metal suits, walking on the bottom."),
    'KAI3': (LINES + 'kai_03.mp3', 0, 5.02, "This time they didn't come for one or two of us. They came for everybody."),
    'N6a': (TTS + 'n7.mp3', 20.16, 21.14, "Everyone looks at you."),
    'N6b': (TTS + 'n7.mp3', 21.53, 23.69, "You're the only one here who knows those people."),
    'KIR1': (LINES + 'kirito_02.mp3', 0, 1.47, "I'll go up. I'm ready."),
    'NAL1': (LINES + 'nalu_16.mp3', 0, 5.00, "Not yet. One last dive. Go to the very bottom and bring me a stone from there."),
    'KIR2': (LINES + 'kirito_03.mp3', 0, 2.18, "Now? They could be here any day."),
    'NAL2': (LINES + 'nalu_17.mp3', 0, 0.61, "Then hurry."),
    'N7':  (TTS + 'n7.mp3', 24.09, 26.91, "Down to the bottom and back takes a whole day and a night."),
    'N8a': (TTS + 'n7.mp3', 27.25, 28.15, "You don't ask why."),
    'N8b': (TTS + 'n7.mp3', 28.49, 30.51, "In ten years, he's never been wrong."),
    'N9':  (TTS + 'n7.mp3', 30.91, 33.58, "He wasn't wrong. He just didn't tell you everything."),
    'N10': (TTS + 'n7.mp3', 34.05, 37.04, "You come back with the stone. And half the cave is empty."),
    'PIPI': (LINES + 'pipi_02.mp3', 0, 6.71, "Kirito, when's my dad coming back? He said he went up to fight the metal men. So you wouldn't have to."),
    'N11': (TTS + 'n7.mp3', 37.43, 40.75, "The stone didn't matter. Nalu just needed you gone for a day."),
    'OLD': (LINES + 'old_woman_01.mp3', 0, 4.80, "Nalu said you've already lost your family once. He didn't want you to lose it again."),
    'N12': (TTS + 'n7.mp3', 41.13, 43.00, "They left nineteen hours ago."),
}

# Sections: (title, light, small movers, assets)
SECTIONS = {
    'A': ('A. Flashback, year 4: the drone (desaturated)',
          'Cool: deep blue under water at the cave mouth, the drone\'s yellow headlight from above is the only warm light. Grade: desaturated, slight grain (flashback).',
          'bubbles, silt motes, the hunters\' hair, the headlight beam swaying',
          'drone (c3 lib/drone.js), two hunters (c3 lib/tribe.js crowd), Kirito at 14 (lib/kirito.js scaled 0.92, level brows)'),
    'B': ('B. Years pass: training and the shipyard',
          'Training: cold blue, plankton glow. Shipyard: night, sodium-orange floodlights and white-blue welding arcs (warm vs cool), rain.',
          'water shock rings, silt, welding sparks, rain, steam',
          'lib/kirito.js; shipyard set lib/c5/shipyard.js (new, c5 only): dry dock, gantry crane, a thick spherical-section hull with the invented Helix mark'),
    'C': ('C. Year 10, the cave: Kai comes back',
          'Warm: fish-oil lamps, amber, low and flickering; cool blue bounce from the water pool. Kai\'s close-ups are lit low, from one lamp.',
          'lamp flames, drips from the ceiling, ripples on the pool, sand grains under the finger',
          'cave + lamps (c3 lib/cave.js), Kai, Pipi (6), mothers, kids, old woman, crowd (c3 lib/tribe.js)'),
    'D': ('D. Every face turns',
          'Same warm lamps; one lamp is behind Kirito so he reads as a silhouette rim from the crowd side.',
          'lamp flicker, a child\'s fingers, drips',
          'tribe, cave (c3); adult Kirito'),
    'E': ('E. Kirito and Nalu',
          'Kirito: lamp key from the left, cool pool bounce from below. Nalu: warm lamp in the beard, dark behind.',
          'flames, drips, breath, ripples',
          'Nalu (c3), adult Kirito, cave (c3)'),
    'F': ('F. Silent scene (12 s): the warriors leave',
          'Cave: the lamps burn low, darker than before. Under water at the mouth: faint blue from above, the warriors as black silhouettes.',
          'bubbles from the dive, rope fibres, the drummer\'s hand, silhouettes kicking',
          'Biscuit (c4 lib/creatures.js), Nalu, Kai, 30 warriors (c3 crowd with stone knives), old women, Pipi, cave'),
    'G': ('G. Next night: the empty cave',
          'Fewer lamps lit (half of them out): the cave is dimmer and colder. Old woman: one lamp, close. Last shot: Kirito lit from below by the pool.',
          'ripples, drips, the falling stone\'s silt puff, a guttering lamp',
          'adult Kirito, Pipi (6), old woman, old people, mothers, kids (c3), black stone (c5)'),
}

# Shots: (section, dur, camera, action/focus, sound, [(voice id, offset in shot)], tags)
SHOTS = [
    # A. Flashback
    ('A', 2.0, 'WS, from inside the flooded cave tunnel looking out at the mouth, low, 24 mm; static',
     'A yellow Helix drone with claws hovers in the opening, headlight sweeping. Focus: the drone; silt drifts through the beam.',
     'drone whine, deep bed', [('N1', 0.4)], 'FLASHBACK'),
    ('A', 1.4, 'MS, low, 35 mm; tiny drift',
     'Two hunters kick past the camera away from the light, bubbles trailing. Focus: the nearer hunter.',
     'kicks, bubbles', [], ''),
    ('A', 0.8, 'Insert, 85 mm; static',
     'The claws snap open: hydraulic pistons, scratched yellow paint, a stencilled serial.', 'servo clack', [], ''),
    ('A', 1.8, 'WS looking straight up, 24 mm; static',
     'A claw closes on the slower hunter\'s ankle; he is hauled up into the dark, the light shrinking.',
     'muffled shout, motor strain', [], ''),
    ('A', 3.0, 'CU on Kirito (14), camera below him looking up, 50 mm; slow push-in',
     'He kicks after them, too slow; his hand reaches into frame. Focus: his hand; the light far above.',
     'his kick, bubbles', [('N2a', 0.1)], ''),
    ('A', 1.4, 'Insert, his fist, 85 mm; static',
     'His hand closes on water; bubbles escape between his fingers.', 'bubbles', [('N2b', 0.15)], ''),
    # B. Years pass
    ('B', 0.8, 'MS, low, 28 mm; shake on the hit',
     'Kirito punches the water: a ring of bubbles bursts out. COUNTER top-left: YEAR 5.', 'DRUM, water thump', [('N3', 0.1)], 'MONTAGE, COUNTER'),
    ('B', 0.8, 'WS, side, rock level, 35 mm; track',
     'He runs along the seabed with a boulder on his shoulders. COUNTER: YEAR 6.', 'DRUM, footfalls', [], 'MONTAGE'),
    ('B', 1.2, 'MS vertical, falls with him, 28 mm; track down',
     'A deeper dive, into black. COUNTER: YEAR 7.', 'DRUM, rush', [], 'MONTAGE'),
    ('B', 2.6, 'EWS, the shipyard at night, high, 24 mm; slow push-in',
     'A dry dock under floodlights; a huge deep-diving hull in a cradle; a gantry crane; rain. Chalk in the sky: YEAR 7.',
     'rain, distant welding, crane hum', [('N4a', 0.05)], 'CHALK'),
    ('B', 2.7, 'CU, the hull plating, 85 mm; tiny drift',
     'A welder\'s arc runs along a seam on plates as thick as a mattress; sparks pour. Chalk tally ticks YEAR 8 → 9; chalk arrow on the plate: "30 cm STEEL".',
     'welding crackle, sparks', [('N4b', 0.05)], 'CHALK, COUNTER'),
    ('B', 1.6, 'WS, low from the dock floor, 28 mm; slow crane up',
     'The finished hull slides down the slipway into the black sea. Chalk: YEAR 10.',
     'hull groan, big splash', [('N4c', 0.3)], 'CHALK'),
    # C. Year 10, the cave
    ('C', 1.6, 'WS, the cave, eye level, 28 mm; slow push-in',
     'Evening in the air pocket: lamps, families, Pipi (6) splashing at the pool edge. Chalk: YEAR 10. 1 MONTH LEFT.',
     'drips, lamp crackle, murmurs', [], 'CHALK'),
    ('C', 1.8, 'Low at the pool water line, 24 mm; static',
     'Kai bursts up through the surface, gasping, shaking, eyes wide.', 'splash, gasp', [], ''),
    ('C', 1.2, 'MS, a woman, eye level, 50 mm; static',
     'She freezes with a fish basket; behind her, heads turn. The murmur stops.', 'silence, one drip', [], ''),
    ('C', 1.6, 'MWS, low, 35 mm; static',
     'Kai crawls onto the wet sand and kneels, water running off him.', 'water drips off him', [('N5', 0.1)], ''),
    ('C', 1.8, 'Top-down on the wet sand, 35 mm; slow push-in',
     'Kai\'s finger draws a ship hull; then another, and another.', 'finger on sand', [], ''),
    ('C', 2.5, 'CU on Kai, one lamp, low, 50 mm; static',
     'He looks up at them, breathing hard.', 'his breath', [('KAI1', 0.1)], ''),
    ('C', 2.0, 'Top-down, 35 mm; static',
     'Twelve hulls in the sand. The finger adds box cages on their decks.', 'finger on sand', [('KAI2', 0.1)], ''),
    ('C', 2.6, 'CU on Kai, 85 mm; slow push-in', 'His hands are shaking; sand on his fingers.', '', [], ''),
    ('C', 2.9, 'Top-down, 35 mm; static',
     'He draws huge suited figures walking along a line: the bottom. His finger stops.', 'finger on sand, then nothing', [], ''),
    ('C', 2.6, 'ECU on Kai\'s eyes, 85 mm; slow push-in', 'He says it quietly.', '', [('KAI3', 0.1)], ''),
    ('C', 2.6, 'Over Kai\'s shoulder onto the crowd, high, 35 mm; static',
     'The tribe, small from above, listening; a lamp gutters.', 'lamp crackle', [], ''),
    # D. Faces
    ('D', 1.6, 'MS, 50 mm; static', 'A mother pulls her child into her lap.', 'cloth, lamp crackle', [], ''),
    ('D', 1.2, 'Insert, 85 mm; static', 'The old woman\'s hands stop weaving a net.', 'silence', [], ''),
    ('D', 2.0, 'MS, slow pan across faces, 50 mm; pan',
     'One by one, every face turns the same way (screen right).', 'lamp crackle', [], ''),
    ('D', 1.5, 'WS, low, behind Kirito, 28 mm; static',
     'Reverse: all of them looking at him; he sits in the centre, a silhouette.', 'silence', [('N6a', 0.25)], ''),
    ('D', 2.6, 'MS on Kirito, camera at knee height looking up, 28 mm; slow tilt up',
     'He stands up.', 'one drip', [('N6b', 0.1)], ''),
    # E. Kirito and Nalu
    ('E', 1.8, 'CU on Kirito, low, 50 mm; static', 'Level brows, steady.', '', [('KIR1', 0.15)], ''),
    ('E', 2.6, 'CU on Nalu, eye level, 85 mm; static', 'Calm; he shakes his head once.', '', [('NAL1', 0.1)], ''),
    ('E', 2.6, 'Over Nalu\'s shoulder, high onto the pool, 35 mm; static',
     'He nods at the black water of the pool: down.', 'lapping', [], ''),
    ('E', 2.4, 'CU on Kirito, low, 50 mm; static', 'He frowns, glances at the crowd.', '', [('KIR2', 0.1)], ''),
    ('E', 1.2, 'CU on Nalu, 85 mm; static', 'Two words.', '', [('NAL2', 0.15)], ''),
    ('E', 2.0, 'MS on Kirito, low, 35 mm; static',
     'He nods and turns to the water.', 'footsteps on wet rock', [('N7', 0.1)], ''),
    ('E', 1.6, 'Top-down on the pool, 35 mm; static',
     'Chalk over the black water: an arrow down to "11 km" and back up, "1 DAY + 1 NIGHT".', 'chalk', [], 'CHALK'),
    ('E', 3.3, 'CU on Kirito in profile at the pool edge, low, 50 mm; slow push-in',
     'He takes a breath and looks down into the water.', 'his breath', [('N8a', 0.1), ('N8b', 1.15)], ''),
    # F. Silent scene, 12 s
    ('F', 1.6, 'WS, the pool from inside the cave, 24 mm; static',
     'Kirito dives; the surface closes.', 'splash', [], 'SILENT'),
    ('F', 1.6, 'Under water, low looking down, 28 mm; static',
     'He sinks into the black; the huge shape of Biscuit glides past the camera after him.', 'muffled rush, low swish', [], 'SILENT'),
    ('F', 1.8, 'Low angle on Nalu, 28 mm; slow push-in',
     'The water goes still. He stands up.', 'BONE DRUM, low, one beat', [], 'SILENT'),
    ('F', 2.2, 'MS, slow track along a line of warriors, 35 mm; track',
     'Warriors tie stone knives to their forearms; many more behind them.', 'rope creak, drum', [], 'SILENT'),
    ('F', 1.0, 'Insert, 85 mm; static', 'A cord pulled tight around a forearm, the stone blade along it.', 'rope, drum', [], 'SILENT'),
    ('F', 1.6, 'CU, 85 mm; static', 'Nalu\'s hand settles on Kai\'s shoulder. Kai covers it with his own.', 'drum', [], 'SILENT'),
    ('F', 2.2, 'From below, under water, looking up at the mouth, 24 mm; static',
     'They swim out upward one by one, black silhouettes against the faint blue.', 'drum fades to nothing', [], 'SILENT'),
    ('F', 2.9, 'WS, the cave, eye level, 28 mm; slow pull-out',
     'The old women watch the water. Pipi, in the pool, waves at it.', 'drips', [('N9', 0.2)], ''),
    # G. Next night
    ('G', 1.8, 'Low angle from the water surface, 24 mm; static',
     'Next night. Kirito surfaces into the cave, a black stone in his fist, grinning. Chalk: NEXT NIGHT.',
     'splash, breath', [], 'CHALK'),
    ('G', 1.0, 'Insert, 85 mm; static', 'The black stone in his fist, water running off his knuckles.', 'drips', [('N10', 0.1)], ''),
    ('G', 2.2, 'His point of view, slow pan, 35 mm; pan',
     'The cave is half empty: half the lamps out, old people, mothers, kids. No warriors.', 'silence, drips', [], ''),
    ('G', 1.6, 'His point of view, 50 mm; static', 'An old man meets his eyes and looks away.', 'silence', [], ''),
    ('G', 1.4, 'CU on Kirito, low, 50 mm; static', 'The grin starts to fade.', '', [], ''),
    ('G', 2.4, 'MS, low at Pipi\'s height, 35 mm; static',
     'Pipi swims up and tugs his arm.', 'small splash', [('PIPI', 0.5)], ''),
    ('G', 2.4, 'CU on Pipi, from Kirito\'s height looking down, 50 mm; static', 'Pipi looks up at him, hopeful.', '', [], ''),
    ('G', 2.6, 'CU on Kirito, from Pipi\'s height looking up, 50 mm; static', 'He can\'t answer.', '', [], ''),
    ('G', 2.0, 'ECU, his hand, 100 mm; slow-mo 25%',
     'The stone slips from his fingers and sinks out of frame. Background soft.', 'ONE HEARTBEAT', [], 'SLOW-MO'),
    ('G', 1.2, 'Under water, looking down, 50 mm; static', 'The stone falls into the black, a small silt puff.', 'muffled plop', [], ''),
    ('G', 3.6, 'CU on Kirito\'s face, low, 50 mm; static', 'His grin is gone.', 'drips', [('N11', 0.1)], ''),
    ('G', 2.6, 'MS on the old woman by a lamp, eye level, 50 mm; static', 'She speaks without looking up from the flame.', 'lamp crackle', [('OLD', 0.1)], ''),
    ('G', 2.4, 'CU on the old woman, 85 mm; static', 'She looks up at him.', '', [], ''),
    ('G', 3.4, 'CU on Kirito, low, 50 mm; slow push-in',
     'His jaw sets. Hold.', 'lamp crackle, then nothing', [('N12', 0.5)], ''),
]


def dur(vid):
    s, a, b, _ = VOICE[vid]
    return b - a


def timeline():
    t = 0.0; out = []
    for i, (sec, d, cam, act, snd, vo, tags) in enumerate(SHOTS, 1):
        out.append(dict(n=i, sec=sec, t=t, d=d, f0=round(t * FPS), frames=round((t + d) * FPS) - round(t * FPS),
                        cam=cam, act=act, snd=snd, vo=[(v, t + o) for v, o in vo], tags=tags))
        t += d
    return out, t


def check(T):
    """Voice cues must not overlap each other; a cue may run over a cut."""
    cues = sorted((t, t + dur(v), v) for s in T for v, t in s['vo'])
    errs = []
    for (a0, a1, va), (b0, b1, vb) in zip(cues, cues[1:]):
        if b0 < a1 + 0.15: errs.append(f'{va} ends {a1:.2f} but {vb} starts {b0:.2f}')
    used = {v for s in T for v, _ in s['vo']}
    errs += [f'unused cue {v}' for v in VOICE if v not in used]
    return errs


def mmss(t):
    return f'{int(t // 60)}:{t % 60:04.1f}'


def md():
    T, total = timeline()
    durs = sorted(s['d'] for s in T); med = durs[len(durs) // 2]
    o = []
    o.append('# Chunk 5, The scout: shot list\n')
    o.append('Generated from `engine3/post/c5_timeline.py` (the source of truth; edit there, then '
             '`python3 engine3/post/c5_timeline.py md > deliver/c5/shotlist.md`). 30 fps, 1920x1080. '
             'Times are from the start of the chunk.\n')
    o.append(f'**Length: {mmss(total)} in {len(T)} shots** (median {med:.1f} s; inserts 0.8–1.2 s). '
             f'The script slot is 9:15–11:15 (2:00); voice alone is 43.0 s narration + 35.3 s dialogue, plus the 12 s silent scene '
             f'and the action beats.\n')
    o.append('## Changes against the script\'s shot list')
    o.append('- Split for pace: 25 → %d shots. Shot/reverse is written out line by line.' % len(T))
    o.append('- Shot 4 (training on the drum) is 3 quick cuts with a YEAR counter; the shipyard (shot 5) is 3 shots with chalk years and a chalk "30 cm STEEL" on the hull.')
    o.append('- Kai\'s sand drawing is intercut with his close-ups, so each thing he says is drawn as he says it (ships → cages → suits).')
    o.append('- "1 DAY + 1 NIGHT" is chalk over the pool (the narrator line about the dive), not a separate screen.')
    o.append('- The silent scene is exactly 12.0 s in 7 shots; "He wasn\'t wrong" lands on the wide of the old women and Pipi waving, as in the script.')
    o.append('- The stone drop (the twist) is slow-mo at 25% with one heartbeat; there is no impact frame (it is a quiet moment, not a hit).')
    o.append('- Kirito in the year-4 flashback is 14: adult `lib/kirito.js` scaled down a little, level brows, filmed mostly as hand and back. **Needs your OK.**\n')
    o.append('## Voice cuts')
    o.append('- **Dialogue:** pre-cut clips from `film/lines/` (chunk 5 rows of `film/lines/INDEX.md`), used whole, never re-cut.')
    o.append('- **Narration:** cut from `film/Trench_TTS/n7.mp3` (43.0 s) by time range (speech found with silencedetect -40 dB / 0.35 s, padded 0.05 s). '
             'The file has 20 phrases; the 12 NARRATOR lines of Chunk 5 have 20 sentences, and the phrase lengths match the sentence lengths. **Not checked by ear.**\n')
    o.append('| Cue | Source | Line | Shot | Chunk time |')
    o.append('|---|---|---|---|---|')
    for s in T:
        for v, t in s['vo']:
            src, a, b, txt = VOICE[v]
            where = f'`{src.replace("film/", "")}` {a:.2f}–{b:.2f}' if 'Trench_TTS' in src else f'`{src.replace("film/", "")}` (whole clip, {b - a:.2f} s)'
            o.append(f'| {v} | {where} | {txt} | s{s["n"]:02d} | {mmss(t)} |')
    o.append('')
    o.append('## Shots')
    cur = None
    for s in T:
        if s['sec'] != cur:
            cur = s['sec']; title, light, movers, assets = SECTIONS[cur]
            o.append(f'\n### {title}')
            o.append(f'- **Light:** {light}')
            o.append(f'- **Small movers:** {movers}')
            o.append(f'- **Assets:** {assets}\n')
            o.append('| # | Time | Dur | Size, camera, lens, move | Action (in focus) | Sound / voice |')
            o.append('|---|---|---|---|---|---|')
        vo = '; '.join(f'**{v}** @{t - s["t"]:+.1f} "{VOICE[v][3]}"' for v, t in s['vo'])
        snd = '; '.join(x for x in [s['snd'], vo] if x)
        tag = f' **[{s["tags"]}]**' if s['tags'] else ''
        o.append(f'| s{s["n"]:02d} | {mmss(s["t"])} | {s["d"]:.1f} | {s["cam"]} | {s["act"]}{tag} | {snd} |')
    o.append('\n## Sound plan')
    o.append('- **Flashback (A):** drone whine (`sonar/` + motor layer, low-passed), muffled bed `water/fs875512`, a muffled shout under water.')
    o.append('- **Montage (B):** one bone-drum hit per cut (`drum/`), water thumps; shipyard: rain `rain/fs768870_heavy_rain_outside`, welding crackle, crane hum, hull groan `ship/fs452104`.')
    o.append('- **Cave (C–E, G):** drips, lamp crackle (`fire/`, quiet), a murmur bed that cuts to silence when Kai surfaces.')
    o.append('- **Silent scene (F):** hollow bone drum, low and slow, fading to nothing as the last silhouette leaves; no music.')
    o.append('- **The drop (s53):** everything drops out except one heartbeat (`heartbeat/fs232481_RWHeart`).')
    o.append('- Voice on top, SFX ducked 14 dB under speech (as in `hook_audio.py`). No music in this chunk except the drums.')
    return '\n'.join(o) + '\n'


if __name__ == '__main__':
    T, total = timeline()
    errs = check(T)
    if errs: print('\n'.join(errs), file=sys.stderr)
    if len(sys.argv) > 1 and sys.argv[1] == 'md':
        print(md(), end='')
    else:
        for s in T: print(f's{s["n"]:02d} {s["sec"]} {mmss(s["t"])} {s["d"]:.1f}s f{s["f0"]}+{s["frames"]} {[v for v, _ in s["vo"]]}')
        print('total', mmss(total))
