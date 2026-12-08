# c7 score (the battle), built on the shared kit in music.py. score(T, D, L, SR) -> stereo MUS stem (pre-duck).
#   T(shot, frame) -> seconds in the chunk; D = chunk duration. Mood (docs/AUDIO.md): battle = ostinato 100-120 bpm + taiko,
#   stingers on the hits with 0.5-1 s of silence before them; Nalu's death = choir; the lab = low drone only.
import numpy as np
import music


def score(T, D, L, SR):
    S = music.kit(L, SR, seed=7)
    ch = S.ch

    def stinger(t, g=0.7, chord='D3 A3 D4 F4'):
        S.taiko(t, g); S.taiko(t + 0.02, g * 0.6, f0=80, f1=38); S.choir(t, 2.4, ch(chord), 0.32, a=0.03, r=1.8)

    # A s01-s16: Nalu's death. Loss: choir and high thin strings; the HOME motif once, on the music box, while he smiles (s11-s12)
    S.prog(T(1), T(7), ['D3 A3 F4', 'A2 E3 C#4'], S.strings, g=0.13, cut=900, a=2.0)
    S.prog(T(7), T(11), ['G3 D4 Bb4', 'D4 A4 F5'], S.strings, g=0.12, a=1.5)
    S.motif(T(11), S.HOME, 0.5, fn=S.mbox, g=0.12)
    S.choir(T(13), T(16) - T(13), ch('D4 F4 A4'), 0.2, a=1.5, r=2.0)
    S.strings(T(13), T(16, 20) - T(13), ch('D5 A5'), 0.08, a=2.5, r=2.5, cut=3000)       # high thin strings, out before the impact

    # B s17-s27: exosuit. Silence before the first hit (s18), stinger, then the battle ostinato
    S.drone(T(17), T(18, 2) - T(17) - 0.7, ch('D2 A2'), 0.18, a=1.0, r=0.4)
    stinger(T(18, 2), 0.8)
    S.ostinato(T(19), T(25, 12) - 0.8, 112, 'D3 D3 F3 D3 A3 D3 G3 F3'.split(), g=0.13, drum=8, dg=0.3)
    S.prog(T(19), T(25, 12) - 0.8, ['D3 A3 F4', 'Bb2 F3 D4', 'G2 D3 Bb3', 'A2 E3 C#4'], S.strings, g=0.1, cut=1200, a=0.8, r=0.6)
    stinger(T(25, 12), 0.85, 'Bb2 F3 D4 F4')
    S.strings(T(26), T(28) - T(26), ch('D3 A3 D4'), 0.08, cut=900, a=1.0)

    # C s28-s34: rifles (ostinato), then under water: calm cold drone
    S.ostinato(T(28), T(32), 116, 'D3 F3 D3 A3 D3 G3 D3 F3'.split(), g=0.12, drum=8, dg=0.28)
    S.prog(T(28), T(32), ['D3 A3 F4', 'C3 G3 E4', 'Bb2 F3 D4'], S.strings, g=0.09, cut=1200, a=0.6)
    S.drone(T(32), T(35) - T(32), ch('D2 A2'), 0.2, a=1.5, r=1.2)

    # D s35-s45: boats, Biscuit, squid. Ostinato; dread drone for the eyes; silence; breach stinger (s41); battle again
    S.ostinato(T(35), T(38), 112, 'D3 D3 F3 D3 A3 D3 G3 F3'.split(), g=0.12, drum=8, dg=0.28)
    S.drone(T(38), T(41, 10) - T(38) - 0.9, ch('D2 A2 D3'), 0.22, a=1.2, r=0.5)
    S.strings(T(39), T(41, 10) - T(39) - 0.9, ch('D3 Eb3'), 0.08, cut=700, a=2.0, r=0.4)       # semitone rub under the eyes
    S.swell(T(41, 10) - 1.6, 0.9, 0.18)
    stinger(T(41, 10), 0.9)
    S.ostinato(T(42), T(46), 118, 'D3 F3 A3 F3 D3 G3 A3 C4'.split(), g=0.12, drum=8, dg=0.3)
    S.prog(T(42), T(46), ['D3 A3 F4', 'Bb2 F3 D4', 'C3 G3 E4', 'A2 E3 C#4'], S.strings, g=0.09, cut=1300, a=0.6)

    # E s46-s50: chain climb, cages. Sparse dark strings (dialogue in s49), soft pulse
    S.prog(T(46), T(51), ['D3 A3 F4', 'G2 D3 Bb3', 'A2 E3 C#4'], S.strings, g=0.1, cut=900, a=1.2)
    S.ostinato(T(46), T(48), 100, 'D2 D2 A2 D2'.split(), g=0.1, fn=S.pluck, drum=8, dg=0.2)

    # F s51-s64: the ship pull. Building ostinato at 120; silence before the anchor hit (s57); 3 YEARS swell; CEO's cup
    S.ostinato(T(51), T(57, 8) - 0.8, 120, 'D3 D3 F3 D3 A3 D3 Bb3 A3'.split(), g=0.13, drum=8, dg=0.32)
    S.prog(T(51), T(57, 8) - 0.8, ['D3 A3 F4', 'Bb2 F3 D4', 'G2 D3 Bb3', 'A2 E3 C#4', 'D3 A3 F4', 'C3 G3 E4'], S.strings, g=0.1, cut=1500, a=0.7, r=0.6)
    S.swell(T(57, 8) - 1.7, 0.9, 0.2)
    stinger(T(57, 8), 0.9, 'D3 A3 D4 A4')
    S.ostinato(T(58), T(65), 120, 'D3 F3 A3 D4 A3 F3 G3 A3'.split(), g=0.12, drum=4, dg=0.26)
    S.prog(T(58), T(65), ['D3 A3 F4', 'Bb2 F3 D4', 'F3 C4 A4', 'A2 E3 C#4'], S.strings, g=0.11, cut=1800, a=0.6)

    # G s65-s73: the guard. Tension, low and sparse under the dialogue; stinger when the barrel bends (s72); settle
    S.drone(T(65), T(72, 17) - T(65) - 0.6, ch('D2 A2'), 0.17, a=1.0, r=0.4)
    for s in (66, 67): S.taiko(T(s, 4), 0.35)
    S.strings(T(69), T(72, 17) - T(69) - 0.6, ch('D3 A3 Eb4'), 0.07, cut=800, a=1.5, r=0.4)
    stinger(T(72, 17), 0.7, 'G2 D3 Bb3 D4')
    S.strings(T(73), T(74) - T(73) + 1.0, ch('D3 A3 F4'), 0.07, cut=900, a=0.8, r=1.5)

    # H s74-s80: the PROJECT 300 lab. Low drone only, to the end
    S.drone(T(74), D - T(74), ch('D2 A2'), 0.2, a=2.5, r=2.0)
    return S.render()
