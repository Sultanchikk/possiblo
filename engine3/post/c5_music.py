# Chunk 5 score ("The scout"), built on the shared kit (music.py). Mood: curiosity, a light pizzicato ostinato;
# the HOME motif only when the tribe / the cave is on screen. D minor throughout (no D major in c5).
# score(T, D, L, SR) -> stereo float32 [L, 2], pre-duck (c5_audio.py ducks it under the voice).
import music

def score(T, D, L, SR):
    S = music.kit(L, SR, seed=5); ch = S.ch
    # A. flashback s01-s06: low dark drone, a held minor string chord under the loss
    S.drone(T(1), T(7) - T(1) + 0.4, ch('D2 A2'), 0.22, a=1.5, r=1.2)
    S.strings(T(4), T(7) - T(4) + 0.3, ch('D3 F3 A3'), 0.14, a=1.0, r=0.8, cut=1200)
    # B. montage s07-s12: training years -> shipyard. Pizzicato ostinato 108 bpm, taiko every 4 eighths
    S.ostinato(T(7), T(10), 108, 'D4 A3 F4 A3'.split(), g=0.16, drum=8, dg=0.3)
    S.ostinato(T(10), T(13) - 0.6, 108, 'D4 Bb3 G4 Bb3 E4 A3 C#4 A3'.split(), g=0.13, drum=8, dg=0.25)
    S.prog(T(10), T(13) - 0.4, ['Bb2 F3 D4', 'G2 D3 Bb3', 'A2 E3 C#4'], S.strings, g=0.12, cut=1400)
    # C. cave s13: HOME on the music box over the evening cave; cut when Kai bursts up (s14), silence at s15
    S.motif(T(13), S.HOME, 0.2, fn=S.mbox, g=0.16)
    S.strings(T(13), D(13) + 0.3, ch('D3 A3 F4'), 0.1, a=0.6, r=0.5)
    # D. Kai's report s16-s23: curious-uneasy low plucks under the sand drawings, then a held chord
    S.ostinato(T(16, 15), T(22), 84, 'D3 A2 F3 E3'.split(), g=0.1)
    S.drone(T(17), T(24) - T(17), ch('D2 A2'), 0.12, a=2.5, r=1.5)
    S.strings(T(22), T(24) - T(22) + 0.5, ch('Bb2 F3 D4'), 0.12, a=1.5, r=1.2, cut=1200)
    # E. the tribe reacts s24-s27 (no voice): HOME, slow, piano, over Gm -> Bb strings
    S.prog(T(24), T(28), ['G2 D3 Bb3', 'Bb2 F3 D4'], S.strings, g=0.13, cut=1500)
    S.motif(T(24, 6), S.HOME, 0.42, fn=S.piano, g=0.15)
    # E2. the decision s28-s36: dense dialogue, only a low held bed
    S.drone(T(28), T(37) - T(28), ch('D2 A2'), 0.1, a=2.0, r=1.0)
    # F. dive and the warriors s37-s43 (silent shots): choir pad under the dive, taiko pulse under the warriors
    S.choir(T(37), T(40) - T(37) + 0.5, ch('D3 A3 F4'), 0.1, a=1.2, r=1.2)
    S.strings(T(40), T(44) - T(40), ch('D2 A2 F3'), 0.14, a=1.0, r=1.0, cut=1000)
    for i in range(4): S.taiko(T(40) + i * 1.12, 0.22)
    # s44 the old women watch the water: HOME once more, music box, soft
    S.motif(T(44, 6), S.HOME, 0.3, fn=S.mbox, g=0.13)
    # G. return s45-s49: light curious ostinato (the grin), thinning out as he reads the half-empty cave
    S.ostinato(T(45), T(48), 112, 'A3 D4 F4 D4'.split(), g=0.14)
    S.ostinato(T(48), T(50) - 0.3, 112, 'A3 D4'.split(), g=0.08)
    # s50-s52 Pipi: HOME on piano, slow, against Bb -> Gm; music cuts ~0.8 s before the drop
    S.prog(T(50), T(53) - 0.8, ['Bb2 F3 D4', 'G2 D3 Bb3'], S.strings, g=0.1, cut=1200, r=0.6)
    S.motif(T(51), S.HOME, 0.45, fn=S.piano, g=0.12)
    # s53: silence (heartbeat only, SFX). s54 on: the aftermath, low strings Dm -> Bb -> Gm -> A, HOME as a last echo
    S.prog(T(54), T(58) + D(58), ['D2 A2 F3', 'Bb1 F2 D3', 'G1 D2 Bb2', 'A1 E2 C#3'], S.strings, g=0.14, cut=1000, a=1.5)
    S.motif(T(57), 'D5 C5 A4 F4', 0.6, fn=S.mbox, g=0.1)
    S.choir(T(58), D(58), ch('D3 A3'), 0.08, a=1.5, r=1.5)
    S.taiko(T(58, 50), 0.3)
    return S.render()
