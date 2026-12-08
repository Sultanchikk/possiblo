# Shared film score kit (lead). Extracted from c4_music.py (chunk 4, the reference score) so every chunk uses the same
# instruments, key, reverb and "home" motif. Usage in engine3/post/cN_music.py:
#   import music; S = music.kit(L, SR)            # L samples at SR
#   S.strings(t0, sec, S.ch("D3 A3 F4"), 0.2); S.motif(t0, S.HOME, 0.42, g=0.2); ...
#   MUS = S.render()                               # stereo float32 [L, 2], pre-duck: duck it under the voice in cN_audio.py
# Instruments: strings, choir, piano, mbox, pluck, taiko, drone, swell; helpers: prog, ostinato, motif, n, ch.
# Film palette: D minor; HOME motif D5 C5 A4 F4 - G4 A4 - (the tribe / "home"). D major only at the two arrivals: end of c4 and end of c8.
# Keep cues sparse: music under narration at most mid level, silence before big hits, a stinger (taiko + choir) on impacts.
import numpy as np
from scipy.signal import butter, sosfilt, oaconvolve

NAMES = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
def n(s):
    """'D3', 'Bb2', 'F#4' -> Hz"""
    k = NAMES[s[0]]; i = 1
    while s[i] in '#b': k += 1 if s[i] == '#' else -1; i += 1
    return 440.0 * 2 ** ((k + 12 * (int(s[i:]) + 1) - 69) / 12)
def ch(s): return [n(x) for x in s.split()]

def kit(L, SR, seed=11):
    rng = np.random.default_rng(seed)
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
    def render():
        t = tt(2.6); ir = rng.standard_normal((len(t), 2)).astype(np.float32) * np.exp(-t * 2.4)[:, None]
        ir = lp(ir, 3500); ir[:int(0.02 * SR)] = 0; ir /= np.sqrt((ir ** 2).sum(0, keepdims=True))
        wet = np.stack([oaconvolve(WET[:, c], ir[:, c])[:L] for c in range(2)], 1).astype(np.float32)
        out = M + wet * 0.9
        return (out - lp(out, 35)).astype(np.float32)        # keep sub-rumble out of the music

    import types
    return types.SimpleNamespace(L=L, SR=SR, n=n, ch=ch, HOME=HOME, strings=strings, choir=choir, piano=piano, mbox=mbox, pluck=pluck,
        taiko=taiko, drone=drone, swell=swell, prog=prog, ostinato=ostinato, motif=motif, render=render)
