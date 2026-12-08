# Chunk 2 score on the shared kit (engine3/post/music.py). Mood (docs/AUDIO.md): tender home, then threat (low drone under the CEO).
# Times are chunk-local seconds (deliver/c2/shotlist.md). score(T, D, L, SR) -> stereo float32 [L, 2], pre-duck (c2_audio.py ducks it).
# Cue map:
#   0-6.2     home morning: soft piano Dm - Bb - F, a few music-box notes
#   6.2-14.8  the feed / the trench: soft strings Dm, Gm, low
#   14.8-16.9 the caves on the trench wall (the tribe's home): HOME motif on music box, the first hint
#   16.9-25.8 the Bajau: warm strings F, C, Dm
#   25.8-30.9 lab: three high piano notes, nothing under "Their cells barely age."
#   30.9-37.4 the shark under the ice: low drone fifths + dark strings
#   37.4-75.8 boardroom: low drone D/A under the CEO, dark strings creep in (cut 900), a swell into "without parents"; out at 75.6
#   75.8-102.4 night kitchen: very sparse; a soft string bed, piano only in the rain-only gaps (s39) and tender under M3 (s40)
#   102.4-114.8 SILENT SCENE: no music
#   114.8-120 the house in the rain: low drone + thin high strings (loss), fades with the chunk
import os, sys
sys.path.insert(0, os.path.dirname(__file__)); import music

def score(T=None, D=None, L=None, SR=44100):
    S = music.kit(L, SR, seed=2)
    # ---- home morning
    for t, c in [(0.0, 'D3 A3 F4'), (2.2, 'Bb2 F3 D4'), (4.3, 'F3 C4 A4')]:
        for i, f in enumerate(S.ch(c)): S.piano(t + i * 0.12, f, 0.22, 3.0, p=-0.3 + 0.3 * i)
    for t, s in [(1.1, 'A5'), (3.3, 'F5'), (5.2, 'D5')]: S.mbox(t, S.n(s), 0.12, p=0.4)
    # ---- the feed / the trench
    S.strings(6.0, 4.6, S.ch('D3 A3 F4'), 0.2, a=1.5, r=1.4, cut=1400)
    S.strings(10.2, 5.0, S.ch('G2 D3 Bb3'), 0.15, a=1.2, r=1.6, cut=1200)
    S.motif(14.9, S.HOME, 0.32, fn=S.mbox, g=0.2)
    # ---- the Bajau
    S.prog(16.9, 25.8, ['F3 C4 A4', 'C3 G3 E4', 'D3 A3 F4'], S.strings, g=0.32, a=1.4, r=1.6, cut=1800)
    # ---- lab
    for t, s in [(26.0, 'A5'), (26.9, 'F5'), (27.8, 'E5')]: S.piano(t, S.n(s), 0.12, 2.5, p=0.2)
    # ---- shark under the ice
    S.drone(30.6, 7.2, S.ch('D2 A2'), 0.14, a=1.5, r=1.8)
    S.strings(31.0, 6.6, S.ch('D2 A2 F3'), 0.14, a=2.0, r=1.8, cut=900)
    # ---- boardroom: the threat
    S.drone(37.4, 38.4, S.ch('D1 A1 D2'), 0.08, a=3.0, r=0.6)
    S.strings(44.0, 12.0, S.ch('D2 A2'), 0.08, a=4.0, r=2.0, cut=700)
    S.strings(56.0, 10.5, S.ch('Bb1 F2 D3'), 0.09, a=2.0, r=2.0, cut=800)
    S.strings(66.0, 9.6, S.ch('G1 D2 Bb2 Db3'), 0.1, a=2.0, r=0.6, cut=900)    # A7-ish tension (Db = C#) under "Kids. Yes."
    S.swell(72.8, 2.8, 0.12)
    # ---- night kitchen: sparse and tender
    S.strings(77.6, 16.8, S.ch('D3 A3'), 0.08, a=3.0, r=2.0, cut=1100)
    for t, s in [(94.7, 'F4'), (95.3, 'A4'), (95.9, 'D5')]: S.piano(t, S.n(s), 0.16, 3.0, p=0.2)
    S.strings(96.4, 5.8, S.ch('Bb2 F3 D4'), 0.12, a=1.6, r=2.4, cut=1500)
    for t, s in [(97.0, 'D5'), (98.4, 'C5'), (99.6, 'A4')]: S.mbox(t, S.n(s), 0.09, p=-0.3)
    # ---- (102.4-114.8 silent scene: nothing)
    # ---- the house in the rain: loss
    S.drone(114.6, 5.4, S.ch('D2 A2'), 0.1, a=1.2, r=2.0)
    S.strings(115.2, 4.8, S.ch('A4 D5'), 0.1, a=1.5, r=2.2, cut=3000)
    return S.render()
