# Chunk 6 score, built on the shared film kit (post/music.py: D minor, same instruments and reverb as c4).
# Mood (docs/AUDIO.md, Film score): the ascent = rising strings; the deck = threat, then action under the net;
# Nalu's death = choir, then silence; Kirito in the water = one dark swell cut hard; the replay = drone, stingers on the hits.
# score(T, D, L, SR) -> stereo float32 [L, 2], pre-duck (c6_audio.py normalises it to RMS 0.1 and ducks it 24 dB under the voice).
import music

def score(T, D, L, SR):
    S = music.kit(L, SR, seed=6); ch = S.ch

    # s01-s05 the trench floor: dread, low fifths; silence 0.7 s before the ledge breaks (s05 f10), then a stinger
    hit = T('s05', 10)
    S.drone(0.0, hit - 0.7, ch('D2 A2'), 0.30, a=3.0, r=1.2)
    S.strings(T('s02'), hit - 0.7 - T('s02'), ch('D3 A3 F4'), 0.14, a=3.0, r=1.0, cut=900)
    S.taiko(hit, 0.6); S.choir(hit, 1.6, ch('D4 A4 D5'), 0.22, a=0.02, r=1.2)

    # s05 f14 - s12 the ascent: rising strings, chords climb, the filter opens, a pizzicato drive under the speed shots
    a0, a1 = T('s05', 14), T('s12')
    k = (a1 - a0) / 6
    for i, c in enumerate(['D3 A3 F4', 'Bb2 F3 D4', 'F3 C4 A4', 'G3 D4 Bb4', 'C4 G4 E5', 'A3 E4 C#5']):
        S.strings(a0 + i * k, k + 0.8, ch(c), 0.16 + 0.04 * i, a=0.9, r=1.0, cut=900 + 400 * i)
    S.strings(a0 + 2 * k, a1 - a0 - 2 * k, ch('A5'), 0.05, a=2.5, r=1.0, cut=4000)                 # thin high line on top, rising with the light
    S.ostinato(T('s06'), T('s09'), 112, ['D3', 'D3', 'A3', 'D3', 'F3', 'D3', 'C4', 'A3'], 0.10, drum=8, dg=0.18)

    # s13-s15 the deck: threat, a low drone under the Helix fleet
    S.drone(T('s13'), T('s16') - T('s13') + 0.5, ch('D2 A2'), 0.26, a=1.5, r=1.0)
    S.strings(T('s13'), T('s16') - T('s13'), ch('D3 Ab3'), 0.10, a=2.0, r=1.0, cut=800)            # a tritone rub for the cages
    # s16-s19 the net: action ostinato with taiko every 4; the current hits again (s19 f12): stinger
    S.ostinato(T('s16'), T('s19', 12) - 0.6, 104, ['D3', 'F3', 'D3', 'A3', 'D3', 'Bb3', 'D3', 'A3'], 0.12, drum=4, dg=0.28)
    S.taiko(T('s19', 12), 0.55); S.choir(T('s19', 12), 1.4, ch('D4 F4 A4'), 0.18, a=0.02, r=1.0)
    # s19-s21 holding the net: dark strings straining upward, cut dead on the net clang (s21 f34)
    S.prog(T('s19', 20), T('s21', 34) - 0.6, ['D3 A3 F4', 'Bb2 F3 D4', 'G3 D4 Bb4'], S.strings, g=0.16, a=0.8, r=0.05, cut=1200)

    # s22 only rain (no music). s22b-s24 Nalu dies: choir and high thin strings; Dm -> Bb -> Gm -> A, fading out 0.6 s before
    # his body hits the deck (s24 f50); then silence through s25 and s26
    th = T('s24', 50)
    S.prog(T('s22b'), th - 1.2, ['D4 F4 A4', 'Bb3 F4 D5', 'G3 D4 Bb4', 'A3 E4 C#5'], S.choir, g=0.26, a=1.4, r=1.2)
    S.strings(T('s22b', 20), th - 0.6 - T('s22b', 20), ch('A5 D6'), 0.05, a=3.0, r=1.2, cut=5000)

    # s27-s28 Kirito sees it: one dark string swell rising into his anger, cut hard at s29 (N12 on silence)
    S.drone(T('s27'), T('s29') - T('s27'), ch('D2 A2'), 0.22, a=2.0, r=0.02)
    S.strings(T('s28'), T('s29') - T('s28'), ch('D3 A3 D4 F4'), 0.30, a=1.4, r=0.02, cut=1600)

    # s30-s35 the replay (as the hook): drone under the dome, silence 0.7 s before the burst (s32 f11), stingers on the burst
    # and the heli crash (s34 f8), then a low lament under the fire to the end
    b = T('s32', 11)
    S.drone(T('s30'), b - 0.7 - T('s30'), ch('D2 A2'), 0.28, a=1.0, r=0.6); S.swell(b - 1.4, 0.7, 0.18)
    S.taiko(b, 0.7); S.choir(b, 1.8, ch('D4 A4 D5'), 0.24, a=0.02, r=1.4)
    c = T('s34', 8); S.taiko(c, 0.55); S.choir(c, 1.4, ch('Bb3 F4 D5'), 0.2, a=0.02, r=1.0)
    S.strings(c + 0.8, D - c - 0.8, ch('D3 A3 F4'), 0.14, a=1.5, r=1.5, cut=900)
    return S.render()
