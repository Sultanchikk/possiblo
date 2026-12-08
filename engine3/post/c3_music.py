# Chunk 3 score, built on music.kit (D minor). Mood: dread and the fall; near silence under water; the HOME motif plays
# for the first time when he wakes in the cave (s25). score(T, D, L, SR) -> stereo float32 [L, 2] (pre-duck; c3_audio.py
# normalises it and ducks it 24 dB under the voice).
import music

def score(T, D, L, SR):
    S = music.kit(L, SR, seed=33); ch = S.ch
    # A. platform at night (s01-s10): low fifth drone, dark strings creep in as he goes over the rail
    S.drone(0.5, T('s11') - 1.2, ch('D2 A2'), 0.22, a=4.0, r=1.5)
    S.strings(T('s06'), T('s11') - T('s06') - 0.7, ch('D3 A3 F4'), 0.16, a=3.0, r=0.6, cut=900)
    S.swell(T('s11') - 2.4, 1.7, 0.18)                                 # into the splash; 0.7 s of air before it
    # B. the sink (s11-s19): almost nothing, a very low drone that thins out; silence at the heartbeat
    S.drone(T('s11') + 0.4, T('s18') - T('s11'), ch('D1 A1'), 0.16, a=3.0, r=3.0)
    S.strings(T('s15'), T('s18') - T('s15'), ch('A4 D5'), 0.06, a=2.5, r=2.0, cut=1200)   # thin, high, far away
    # C. the rescue (s20-s23): a slow dark swell, Gm -> A, cut on the release
    S.strings(T('s20'), T('s22') - T('s20') + 0.6, ch('G2 D3 Bb3'), 0.16, a=1.5, r=0.6, cut=900)
    S.strings(T('s22'), T('s23') - T('s22') + 0.4, ch('A2 E3 C#4'), 0.18, a=0.8, r=0.5, cut=1100)
    # D. waking in the cave (s24-s27): first HOME, on the music box over a soft Dm bed
    S.strings(T('s23') + 0.6, T('s28') - T('s24'), ch('D3 A3 F4'), 0.12, a=2.5, r=2.0, cut=1200)
    S.motif(T('s24') + 0.2, S.HOME, 0.3, fn=S.mbox, g=0.24)          # fits the gap before his first line
    # E. the tribe, the cave (s28-s61): sparse, tender; long soft chords, piano HOME when the kid smiles
    S.prog(T('s29'), T('s42'), ['D3 A3 F4', 'Bb2 F3 D4', 'F3 C4 A4', 'C3 G3 E4'], S.strings, g=0.07, a=2.5, r=2.0, cut=1100)
    S.prog(T('s45'), T('s57'), ['D3 A3 F4', 'Bb2 F3 D4', 'G2 D3 Bb3', 'A2 E3 C#4'], S.strings, g=0.07, a=2.5, r=2.0, cut=1100)
    S.motif(T('s58') + 0.2, S.HOME, 0.5, g=0.2)
    S.strings(T('s58'), T('s62') - T('s58'), ch('D3 F3 A3 D4'), 0.08, a=2.0, r=1.2, cut=1300)
    # F. the drone (s62-s71): dread; low fifths, pulse under the whine, swell into the shout, then silence
    S.drone(T('s62'), T('s71') - T('s62'), ch('D2 A2'), 0.2, a=3.0, r=0.4)
    S.ostinato(T('s64'), T('s70'), 96, ['D2', 'D2', 'A2', 'Bb2'], g=0.12, drum=4, dg=0.25)
    S.strings(T('s66'), T('s71') - T('s66'), ch('D3 Eb3 A3'), 0.14, a=3.5, r=0.3, cut=1000)
    S.swell(T('s71') - 1.6, 1.4, 0.2)
    # G. alone (s72-s84): loss; wordless choir and high thin strings
    S.prog(T('s73'), T('s83'), ['D5 A5', 'Bb4 F5', 'G4 D5', 'A4 E5'], S.strings, g=0.06, a=2.5, r=2.5, cut=2600)   # mostly under him
    S.choir(T('s83') + 0.6, T('s86') - T('s83'), ch('D4 A4 F5'), 0.16, a=1.5, r=2.5)                              # the speech gap: the loss
    S.strings(T('s83') + 0.6, T('s86') - T('s83'), ch('D5 A5'), 0.08, a=1.5, r=2.5, cut=3000)
    # H. Nalu (s85-s109): back to the cave; a soft HOME, a building pulse, silence, two stingers on the fist, then the vow
    S.strings(T('s86') + 0.5, T('s92') - T('s86'), ch('F3 C4 A4'), 0.08, a=2.5, r=2.0, cut=1200)
    S.motif(T('s87') + 0.4, S.HOME, 0.5, g=0.18)            # back in the cave, before Nalu speaks
    S.drone(T('s92'), T('s96') - T('s92') - 0.8, ch('D2 A2'), 0.16, a=2.0, r=0.3)
    S.swell(T('s96') - 2.2, 1.4, 0.16)                                 # ends 0.8 s before the first hit
    for t in (T('s96', 12), T('s98', 8)):
        S.taiko(t, 0.6); S.choir(t, 1.1, ch('D4 A4 D5'), 0.16, a=0.02, r=0.9)
    S.prog(T('s99'), T('s109') + 1.5, ['D3 A3 F4', 'Bb2 F3 D4', 'G2 D3 Bb3', 'A2 E3 C#4'], S.strings, g=0.1, a=2.0, r=2.0, cut=1400)
    S.motif(T('s108') + 0.2, S.HOME, 0.5, fn=S.mbox, g=0.16)
    return S.render()
