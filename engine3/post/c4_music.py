# Chunk 4 score, synthesised (no library music): string pads, soft piano, music box, wordless choir, low drums, sub drones,
# one shared convolution reverb. Key: D minor; the "home" motif (D5 C5 A4 F4) returns in the cave and resolves to D major
# at s142. score(T, D, L, SR) -> stereo float32 [L, 2] (pre-duck; c4_audio.py ducks it under the voice).
import numpy as np
from scipy.signal import butter, sosfilt, oaconvolve

NAMES = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
def n(s):
    """'D3', 'Bb2', 'F#4' -> Hz"""
    k = NAMES[s[0]]; i = 1
    while s[i] in '#b': k += 1 if s[i] == '#' else -1; i += 1
    return 440.0 * 2 ** ((k + 12 * (int(s[i:]) + 1) - 69) / 12)
def ch(s): return [n(x) for x in s.split()]

def score(T, D, L, SR):
    rng = np.random.default_rng(11)
    M = np.zeros((L, 2), np.float32); WET = np.zeros((L, 2), np.float32)
    def sos(kind, f, order=2): return butter(order, f, kind, fs=SR, output='sos')
    def lp(x, f, o=2): return sosfilt(sos('lowpass', f, o), x, axis=0).astype(np.float32)
    def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'bandpass', fs=SR, output='sos'), x, axis=0).astype(np.float32)
    def tt(sec): return np.arange(int(sec * SR)) / SR
    def adsr(N, a, r):
        e = np.ones(N, np.float32); ka, kr = min(N, int(a * SR)), min(N, int(r * SR))
        if ka: e[:ka] = np.linspace(0, 1, ka) ** 1.5
        if kr: e[-kr:] *= np.linspace(1, 0, kr) ** 1.5
        return e
    def add(x, t, g=1.0, wet=0.35):
        s = int(max(0, t) * SR); e = min(L, s + len(x))
        if e <= s: return
        M[s:e] += x[:e - s] * g * (1 - wet * 0.5); WET[s:e] += x[:e - s] * g * wet
    def pan(x, p):  # p in -1..1
        return np.stack([x * np.sqrt((1 - p) / 2), x * np.sqrt((1 + p) / 2)], 1).astype(np.float32)
    def saw(f, sec, ph=0.0):
        t = tt(sec); vib = 1 + 0.0025 * np.sin(2 * np.pi * 5.1 * t + ph)
        p = np.cumsum(f * vib / SR) + ph; return (2 * (p % 1) - 1).astype(np.float32)

    # ---- instruments
    def strings(t0, sec, notes, g=0.3, a=1.2, r=1.5, cut=1800, wet=0.45):
        if sec <= 0: return
        N = int(sec * SR); out = np.zeros((N, 2), np.float32)
        for f in notes:
            for j, (d, p) in enumerate([(-0.006, -0.7), (0.0, 0.0), (0.0065, 0.7)]):
                out += pan(saw(f * (1 + d), sec, rng.random()), p)[:N] / len(notes)
        out = lp(lp(out, cut), cut) * adsr(N, a, r)[:, None] * 0.6; add(out, t0, g, wet)
    def choir(t0, sec, notes, g=0.3, a=0.6, r=1.6):
        N = int(sec * SR); src = np.zeros((N, 2), np.float32)
        for f in notes:
            for d, p in [(-0.004, -0.5), (0.004, 0.5)]: src += pan(saw(f * (1 + d), sec, rng.random()), p)[:N]
        x = bp(src, 600, 900) * 1.0 + bp(src, 1050, 1350) * 0.6 + bp(src, 2400, 2800) * 0.25 + lp(src, 400) * 0.3   # "ah"
        x = x / (np.abs(x).max() + 1e-6) * adsr(N, a, r)[:, None]; add(x, t0, g, 0.6)
    def piano(t0, f, g=0.25, sec=3.0, p=0.0):
        t = tt(sec); x = np.zeros(len(t), np.float32)
        for h in range(1, 8):
            fh = f * h * np.sqrt(1 + 0.0004 * h * h)
            if fh > 9000: break
            x += np.sin(2 * np.pi * fh * t) * h ** -1.4 * np.exp(-t * (0.9 + 0.7 * h) * (f / 440) ** 0.3)
        k = int(0.004 * SR); x[:k] *= np.linspace(0, 1, k); x *= adsr(len(x), 0, 0.3)
        add(pan(x * 0.5, p), t0, g, 0.4)
    def mbox(t0, f, g=0.2, p=0.0):          # music box / celesta: inharmonic tines
        t = tt(2.2); x = (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 6) + 0.1 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 12)) * np.exp(-t * 2.2)
        k = int(0.002 * SR); x[:k] *= np.linspace(0, 1, k); add(pan(x.astype(np.float32) * 0.5, p), t0, g, 0.5)
    def pluck(t0, f, g=0.2, p=0.0):         # pizzicato
        t = tt(0.6); x = np.sin(2 * np.pi * f * t) * np.exp(-t * 9) + 0.4 * np.sin(4 * np.pi * f * t) * np.exp(-t * 16)
        k = int(0.003 * SR); x[:k] *= np.linspace(0, 1, k); add(pan(x.astype(np.float32) * 0.6, p), t0, g, 0.3)
    def taiko(t0, g=0.5, f0=110, f1=48):
        t = tt(1.4); f = f1 + (f0 - f1) * np.exp(-t * 18); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4.5)
        nz = lp(rng.standard_normal(len(t)).astype(np.float32), 900) * np.exp(-t * 30) * 0.5
        add(pan((x + nz).astype(np.float32), 0), t0, g, 0.25)
    def drone(t0, sec, notes, g=0.25, a=2.0, r=2.0):
        N = int(sec * SR); t = tt(sec); x = sum(np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t + 1) for f in notes)
        x = x * (1 + 0.15 * np.sin(2 * np.pi * 0.13 * t)); x = (x / len(notes)).astype(np.float32) * adsr(N, a, r)
        add(pan(x, 0), t0, g, 0.2)
    def swell(t0, sec, g=0.25):              # reversed-cymbal noise swell into a hit
        t = tt(sec); x = rng.standard_normal((len(t), 2)).astype(np.float32); x = x - lp(x, 2500); x *= ((t / sec) ** 3)[:, None]; add(x, t0, g, 0.5)
    def prog(t0, t1, chords, fn, **kw):      # chords spread evenly over [t0, t1], overlapping by 0.6 s
        k = (t1 - t0) / len(chords)
        for i, c in enumerate(chords): fn(t0 + i * k, k + 0.6, ch(c), **kw)
    def ostinato(t0, t1, bpm, notes, g=0.15, fn=None, drum=None, dg=0.35):
        fn = fn or pluck; b = 60 / bpm / 2; i = 0; t = t0
        while t < t1:
            fn(t, n(notes[i % len(notes)]), g, p=0.3 * np.sin(i));
            if drum and i % drum == 0: taiko(t, dg)
            i += 1; t += b
    def motif(t0, notes, beat, fn=piano, g=0.25, **kw):
        for i, s in enumerate(notes.split()):
            if s != '-': fn(t0 + i * beat, n(s), g, **kw)
    HOME = 'D5 C5 A4 F4 - G4 A4 -'

    # ================= level 1 (300 m)
    strings(T('01'), D('01') + D('02') + D('03') + 0.5, ch('D3 A3 F4'), 0.22, 1.0, 1.2)
    motif(T('01', 6), HOME, 0.42, g=0.22)
    drone(T('04'), T('12') - T('04'), ch('D2 A2'), 0.22, 1.5, 1.0)                          # pressure
    strings(T('07'), T('12') - T('07'), ch('D3 Eb3 A3'), 0.12, 2.5, 1.0, cut=900)
    a, b = T('12'), T('18')                                                                  # montage: pulse
    ostinato(a, b, 104, ['D3', 'D3', 'F3', 'A3', 'D3', 'D3', 'G3', 'A3'], 0.16)
    prog(a, b, ['D3 A3 F4', 'Bb2 F3 D4', 'G2 D3 Bb3', 'A2 E3 C#4'], strings, g=0.16, a=0.4, r=0.6)
    strings(T('18'), T('21') - T('18'), ch('A5'), 0.10, 3.0, 0.15, cut=3500)                # breath: thin high note
    drone(T('18'), T('21') - T('18'), ch('D2'), 0.2, 3.0, 0.15)
    # s21: music stops.  s22-s24: the rise
    prog(T('22'), T('24', 4), ['D3 A3 D4', 'Bb2 F3 D4', 'C3 G3 E4'], strings, g=0.26, a=0.5, r=0.4, cut=2600)
    swell(T('23'), T('24', 4) - T('23'), 0.10)
    taiko(T('24', 4), 0.7); choir(T('24', 4), 2.8, ch('D4 F#4 A4'), 0.30, 0.05, 1.5); strings(T('24', 4), 3.2, ch('D3 A3 F#4 D5'), 0.3, 0.05, 1.6, cut=3000)
    motif(T('25'), 'A4 D5 - F#5 E5 D5', 0.3, g=0.18)
    strings(T('26'), T('30') - T('26'), ch('D3 A3 D4'), 0.12, 1.0, 1.5)
    # ================= level 2 (1,000 m)
    drone(T('30'), T('37') - T('30'), ch('C2 G2'), 0.22, 1.0, 1.0)
    strings(T('32'), T('37') - T('32'), ch('C3 Eb3 G3'), 0.12, 2.0, 0.8, cut=1000)
    a, b = T('37'), T('44')
    ostinato(a, b, 118, ['C3', 'C3', 'Eb3', 'G3', 'C3', 'Bb2', 'G2', 'Bb2'], 0.15, drum=4, dg=0.15)
    prog(a, b, ['C3 G3 Eb4', 'Ab2 Eb3 C4', 'Bb2 F3 D4', 'G2 D3 B3'], strings, g=0.16, a=0.3, r=0.5)
    # s44 frozen; s45-46 WIN 2
    swell(T('45'), D('45') - 0.6, 0.10)
    prog(T('45'), T('45', 66), ['C3 G3 E4', 'D3 A3 F#4'], strings, g=0.22, a=0.4, r=0.3, cut=2600)
    for k in range(4): taiko(T('45', 8 + 16 * k), 0.35 + 0.08 * k)
    taiko(T('45', 66), 0.75); choir(T('45', 66), 2.4, ch('D4 F#4 A4 D5'), 0.32, 0.05, 1.3)
    motif(T('47'), 'A3 C#4 E4 A4 E4 C#4', 0.2, fn=pluck, g=0.2)                             # smug
    pluck(T('48', 14), n('Eb4'), 0.25); pluck(T('48', 20), n('D4'), 0.22)                   # grin drops
    # ================= level 3 (3,000 m)
    strings(T('49'), T('52') - T('49') + 0.4, ch('F3 C4 A4'), 0.14, 0.8, 1.0)                # lullaby
    motif(T('49', 6), 'C6 A5 F5 A5 C6 - Bb5 G5 - A5 F5', 0.33, fn=mbox, g=0.2)
    drone(T('52'), T('54') - T('52'), ch('Bb1 F2'), 0.2, 0.8, 0.6)
    a = T('54'); motif(a, 'F4 A4 C5 A4 F4 A4 C5 F5 E5 C5 G4 C5 E5 G5 F5 - D5 Bb4 F4 D4', 0.3, fn=pluck, g=0.18)
    mbox(T('56', 10), n('F6'), 0.2); mbox(T('56', 16), n('A6'), 0.18)
    pluck(T('57', 30), n('D3'), 0.25)
    strings(T('58'), T('62') - T('58'), ch('Bb2 F3 Db4'), 0.12, 1.0, 0.6, cut=1100)
    a, b = T('62'), T('68')
    ostinato(a, b, 124, ['Bb2', 'Bb2', 'Db3', 'F3', 'Bb2', 'Ab2', 'F2', 'Ab2'], 0.17, drum=4, dg=0.28)
    strings(a, b - a, ch('Bb2 F3 Db4'), 0.15, 0.3, 0.4)
    motif(T('68'), 'F4 - A4 - C5', 0.35, g=0.16); piano(T('69', 6), n('F5'), 0.16)
    strings(T('70'), T('74') - T('70'), ch('E5 B5'), 0.07, 1.5, 0.3, cut=5000)               # mantis: glassy
    for k, s in enumerate('E4 G4 B4 E5 B4 G4 E4 F#4'.split()): mbox(T('70') + k * 0.45, n(s), 0.12, p=0.5 - k * 0.12)
    swell(T('73', 20), T('74') - T('73', 20), 0.08)
    # s74 frozen; s75 WIN 3
    taiko(T('75', 29), 0.8); choir(T('75', 29), 3.0, ch('Bb3 D4 F4 Bb4'), 0.34, 0.03, 1.8)
    strings(T('75', 29), T('79') - T('75', 29), ch('Bb2 F3 D4 F4'), 0.26, 0.05, 2.0, cut=2800)
    motif(T('77'), 'F5 Bb5 D6', 0.18, fn=mbox, g=0.18)
    # ================= level 4 (6,000 m)
    drone(T('79'), T('83') - T('79'), ch('A1 E2'), 0.22, 0.8, 0.6)
    drone(T('83'), T('86') - T('83'), ch('D1 Ab1'), 0.32, 2.0, 0.3)                          # the megalodon: tritone
    strings(T('84'), T('86') - T('84'), ch('D2 Ab2 Eb3'), 0.18, 3.0, 0.2, cut=500)
    taiko(T('84', 30), 0.35, 70, 36); taiko(T('85', 20), 0.4, 70, 36)
    a, b = T('86'), T('90')                                                                  # chase
    ostinato(a, b, 150, ['D3', 'D3', 'Eb3', 'D3', 'Ab3', 'G3', 'Eb3', 'D3'], 0.2, drum=2, dg=0.3)
    strings(a, b - a, ch('D3 Ab3 D4'), 0.18, 0.1, 0.3, cut=1600)
    pluck(T('90', 20), n('G2'), 0.2); pluck(T('91', 30), n('Ab2'), 0.18)                      # deflated
    strings(T('92'), T('94') - T('92'), ch('D2 Eb3 A3'), 0.22, 1.0, 0.05, cut=900); swell(T('92'), T('93', 24) - T('92'), 0.10)
    drone(T('95'), T('100') - T('95'), ch('Db2 G2'), 0.2, 0.8, 1.0)                           # inside the mouth
    strings(T('95'), T('99') - T('95'), ch('G4 Ab4'), 0.06, 1.5, 0.8, cut=2400)
    strings(T('101'), T('104') - T('101') + 0.3, ch('D3 A3 F4'), 0.15, 1.2, 0.8)              # cave: home motif
    motif(T('101', 10), HOME, 0.45, g=0.2); motif(T('102', 60), 'F4 A4 D5 - C5', 0.45, g=0.18)
    a, b = T('104'), T('107')                                                                # YEAR 8 duel: build, cut on the stillness
    ostinato(a, T('106'), 132, ['D3', 'D3', 'F3', 'D3', 'G3', 'D3', 'Ab3', 'G3'], 0.18, drum=2, dg=0.35)
    strings(a, b - a, ch('D3 A3 D4'), 0.22, 0.8, 0.05, cut=2200); swell(T('105'), T('106') - T('105'), 0.12)
    strings(T('108'), D('108'), ch('A5'), 0.08, 0.3, 0.2, cut=4000)                           # slow-mo: one held note
    taiko(T('109', 10), 0.85); choir(T('109', 10), 3.2, ch('D4 F#4 A4 D5'), 0.34, 0.02, 2.0)
    strings(T('109', 10), T('111', 40) - T('109', 10), ch('D3 A3 F#4 D5'), 0.26, 0.02, 1.2, cut=3000)
    a = T('111', 40); b = T('114')                                                            # the music comes back
    prog(a, b, ['F3 C4 A4', 'D3 A3 F4', 'Bb2 F3 D4', 'C3 G3 E4'], strings, g=0.2, a=1.0, r=1.0)
    motif(T('112', 20), 'A4 C5 F5 - E5 C5 - D5', 0.4, g=0.16)
    a, b = T('114'), T('120')                                                                # taming, riding: playful
    ostinato(a, T('116'), 100, ['F3', 'C4', 'A3', 'C4'], 0.12)
    ostinato(T('116'), b, 116, ['F3', 'C4', 'A3', 'C4', 'Bb2', 'F3', 'D4', 'F3', 'C3', 'G3', 'E4', 'G3'], 0.15, drum=4, dg=0.18)
    prog(a, b, ['F3 C4 A4', 'Bb2 F3 D4', 'F3 C4 A4', 'C3 G3 E4'], strings, g=0.16, a=0.6, r=0.8)
    motif(T('116', 10), 'A5 C6 F6 - E6 D6 C6 - A5', 0.25, fn=mbox, g=0.17)
    motif(T('117'), 'F5 G5 A5 C6 A5 F5 G5 - F5 A5 C6 F6', 0.2, g=0.15)
    # ================= level 5 (10,935 m)
    drone(T('120'), T('121') - T('120') + 0.3, ch('D1 A1'), 0.3, 0.5, 0.6)                    # into the dark, then silence (s121-122)
    drone(T('123', 6), T('128') - T('123', 6), ch('D2 A2'), 0.22, 0.6, 1.0)                  # the bottom: open fifths, lonely
    strings(T('124'), T('128') - T('124'), ch('D2 A2 E5 A5'), 0.12, 2.0, 1.0, cut=3500)
    piano(T('125', 20), n('A5'), 0.14); piano(T('127', 10), n('E5'), 0.12); piano(T('127', 50), n('D5'), 0.12)
    strings(T('128'), T('129', 22) - T('128'), ch('D3 A3 D4 E4'), 0.22, 0.6, 0.05, cut=2400); swell(T('128'), T('129', 22) - T('128'), 0.12)
    taiko(T('129', 22), 0.7); choir(T('129', 22), 3.0, ch('D4 F#4 A4 D5'), 0.34, 0.04, 1.6)
    strings(T('129', 22), T('131') - T('129', 22) + 0.5, ch('D3 A3 F#4 A4'), 0.24, 0.04, 1.2, cut=3000)
    strings(T('131'), T('135') - T('131'), ch('Bb2 F3 D4'), 0.14, 1.0, 0.8)                    # Pipi sinks down: tender
    motif(T('131', 10), 'D6 C6 A5 F5', 0.5, fn=mbox, g=0.16)
    prog(T('135'), T('136') + 0.6, ['Bb2 F3 D4', 'C3 G3 E4 G4', 'D3 A3 F#4 A4'], strings, g=0.22, a=0.6, r=0.6, cut=2800)
    strings(T('136'), T('142', 20) - T('136'), ch('D3 A3 F4'), 0.09, 1.5, 1.0, cut=1200)       # the talk: barely there
    a = T('142', 20); b = T('142') + D('142') + 0.5                                           # resolution: home motif in D major
    strings(a, b - a + 1.0, ch('D3 A3 F#4 D5'), 0.24, 1.4, 1.2, cut=2600)
    motif(a + 0.4, 'D5 C#5 A4 F#4 - G4 A4 - D5', 0.32, g=0.2)

    # ---- reverb: one shared 2.6 s stereo hall
    t = tt(2.6); ir = rng.standard_normal((len(t), 2)).astype(np.float32) * np.exp(-t * 2.4)[:, None]
    ir = lp(ir, 3500); ir[:int(0.02 * SR)] = 0; ir /= np.sqrt((ir ** 2).sum(0, keepdims=True))
    wet = np.stack([oaconvolve(WET[:, c], ir[:, c])[:L] for c in range(2)], 1).astype(np.float32)
    out = M + wet * 0.9
    return (out - lp(out, 35)).astype(np.float32)        # keep sub-rumble out of the music
