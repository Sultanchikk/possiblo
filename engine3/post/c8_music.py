# Chunk 8 score (Ending) on the shared film kit (post/music.py). Mood: aftermath, quiet piano; loss for the tribe's farewell;
# tender under water with Pipi (HOME on music box); the final HOME resolves to D major as the camera breaks the surface
# (the second and last D major of the film). score(T, D, L, SR) -> stereo float32 [L, 2], pre-duck (c8_audio.py ducks it).
import os, sys; sys.path.insert(0, os.path.dirname(__file__)); import music

def score(T, D, L, SR, SURF=None, END=None):
    S = music.kit(L, SR); ch = S.ch; END = END or (L / SR - 0.5); SURF = SURF or T('s43', 70)
    # s01: the door slam -> stinger (nothing before it: silence into the hit)
    S.taiko(T('s01', 30), 0.55); S.choir(T('s01', 30), 1.4, ch('D3 A3 D4'), 0.16)
    # bridge, s05-s20: low aftermath drone; no music under the CEO / Kirito exchange at the top (s02-s04)
    S.drone(T('s05'), T('s21') - T('s05') + 1.0, ch('D2 A2'), 0.07, a=3.0, r=2.0)
    S.motif(T('s11'), 'D4 - F4 - A4 - G4 - F4 - E4 - D4', 0.85, g=0.11)                      # quiet piano, sparse
    S.prog(T('s19'), T('s21'), ['G2 D3 Bb3', 'D3 A3 F4'], S.strings, g=0.11, cut=900)          # the CEO led away: dark strings
    # dawn, the tribe's farewell (s21-s26): high thin strings, HOME once on piano while the tribe is on screen
    S.prog(T('s21'), T('s27'), ['D4 F4 A4', 'Bb3 D4 F4', 'G3 Bb3 D4', 'A3 C#4 E4'], S.strings, g=0.11, cut=2600)
    S.motif(T('s22', 10), S.HOME, 0.6, g=0.13)
    # they sink (s27-s30): loss -> wordless choir
    S.prog(T('s27'), T('s31'), ['D3 A3 F4', 'Bb2 F3 D4', 'F3 C4 A4', 'A2 E3 C#4'], S.choir, g=0.15)
    # Kirito stands, the sunrise in his eyes, the dive (s31-s36): rising strings + piano
    S.prog(T('s31'), T('s36', 4), ['G3 Bb3 D4', 'F3 A3 C4', 'Bb3 D4 F4', 'C4 E4 G4', 'A3 C#4 E4'], S.strings, g=0.2, cut=2600)
    S.motif(T('s32'), 'D4 F4 A4 D5 - C5 A4 -', 0.5, g=0.12)
    # under water with Pipi (s37-s42): tender; HOME on music box as Pipi swims in; a soft hit on the punch
    S.prog(T('s37'), T('s43'), ['D3 A3 F4', 'Bb2 F3 D4', 'F3 C4 A4', 'C3 G3 E4', 'D3 A3 F4'], S.strings, g=0.13, cut=1600)
    S.motif(T('s38', 6), S.HOME, 0.45, fn=S.mbox, g=0.15)
    S.taiko(T('s39', 30), 0.25)
    # s43: minor under water, then HOME resolves to D major as the camera breaks the surface
    S.strings(T('s43'), SURF - T('s43') + 0.6, ch('D3 A3 F4'), 0.13, a=1.0, r=0.8, cut=1600)
    S.strings(SURF, END - SURF, ch('D3 A3 F#4 D5'), 0.2, a=1.2, r=1.2, cut=3200)
    S.choir(SURF + 0.2, END - SURF - 0.2, ch('D4 F#4 A4'), 0.09, a=1.0, r=1.2)
    S.motif(SURF + 0.3, 'D5 C#5 A4 F#4 - G4 A4 - D5', 0.3, g=0.2)
    return S.render()
