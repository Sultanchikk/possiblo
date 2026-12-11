#!/usr/bin/env python3
"""Procedural sound for Possiblo films: sound effects the CC0 library lacks, and the film's music cues.

Everything here is synthesised from scratch with numpy (no samples, no third-party music), so it is free of any licence.
- `sfx(name, **p)` returns a stereo float32 array (n, 2) at SR for one effect (see SFX below).
- `music(name, dur, seed)` returns a stereo cue of `dur` seconds (see MUSIC below); cues are built to run any length.
Used by tools/mix_chunk.py through film/<slug>/sound/map.yml (`syn:` layers) and the shots' `music` field.

usage (audition): python3 tools/sound_synth.py sfx tick out.wav     python3 tools/sound_synth.py music piano_sad 20 out.wav
"""
import sys, numpy as np
from scipy import signal

SR = 48000
NOTE = {n: i for i, n in enumerate(['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'])}
NOTE.update({'Db': 1, 'Eb': 3, 'Gb': 6, 'Ab': 8, 'Bb': 10})

def hz(n):
    """'A4' -> 440.0; numbers pass through."""
    if not isinstance(n, str): return float(n)
    name, octv = n[:-1], int(n[-1])
    return 440.0 * 2 ** ((NOTE[name] + 12 * (octv + 1) - 69) / 12)

def T(d): return np.arange(int(d * SR)) / SR
def rng(seed): return np.random.default_rng(seed)
def st(x, w=0.0):
    """mono -> stereo; w = width (0 = centre) made with a tiny Haas delay on one side."""
    if x.ndim == 2: return x
    if w <= 0: return np.stack([x, x], 1)
    d = int(w * 0.012 * SR); y = np.concatenate([np.zeros(d), x[:len(x) - d]])
    return np.stack([x, y], 1)
def filt(x, kind, f, order=2):
    f = np.atleast_1d(np.clip(np.array(f, float), 20, SR / 2 - 200))
    sos = signal.butter(order, f if len(f) > 1 else f[0], btype=kind, fs=SR, output='sos')
    return signal.sosfilt(sos, x, axis=0)
def lp(x, f, o=2): return filt(x, 'lowpass', f, o)
def hp(x, f, o=2): return filt(x, 'highpass', f, o)
def bp(x, lo, hi, o=2): return filt(x, 'bandpass', [lo, hi], o)
def env_ad(n, a, d, curve=4.0):
    """attack a s (linear) then exponential decay over d s."""
    t = np.arange(n) / SR; e = np.where(t < a, t / max(a, 1e-4), np.exp(-curve * (t - a) / max(d, 1e-4)))
    return e
def fades(x, fi=0.005, fo=0.02):
    n = len(x); a = min(n // 2, int(fi * SR)); b = min(n // 2, int(fo * SR))
    x = x.copy()
    if a: x[:a] *= np.linspace(0, 1, a)[:, None] if x.ndim == 2 else np.linspace(0, 1, a)
    if b: x[n - b:] *= np.linspace(1, 0, b)[:, None] if x.ndim == 2 else np.linspace(1, 0, b)
    return x
def norm(x, peak=0.9):
    m = np.abs(x).max(); return x * (peak / m) if m > 0 else x
def noise(d, seed=0): return rng(seed).standard_normal(int(d * SR))
def brown(d, seed=0):
    x = np.cumsum(noise(d, seed)); x = hp(x, 15); return x / (np.abs(x).max() + 1e-9)
def phase_sine(freq_curve):
    return np.sin(2 * np.pi * np.cumsum(freq_curve) / SR)
def saw(freq_curve, seed=0):
    ph = (np.cumsum(freq_curve) / SR + rng(seed).random()) % 1.0
    return 2 * ph - 1
def mix(*xs):
    n = max(len(x) for x in xs); out = np.zeros((n, 2))
    for x in xs:
        x = st(x); out[:len(x)] += x
    return out
def place(dst, x, t):
    i = int(t * SR)
    if i >= len(dst): return
    x = st(x) if dst.ndim == 2 else x
    m = min(len(x), len(dst) - i); dst[i:i + m] += x[:m]

_IR = {}
def reverb(x, size=2.0, wet=0.3, seed=7, damp=5000):
    """convolution with a decaying stereo noise tail (cheap hall)."""
    key = (size, seed, damp)
    if key not in _IR:
        r = rng(seed); n = int(size * SR); t = np.arange(n) / SR
        e = np.exp(-6.9 * t / size)
        ir = np.stack([lp(r.standard_normal(n), damp) * e, lp(r.standard_normal(n), damp) * e], 1)
        ir[:int(0.01 * SR)] *= np.linspace(0, 1, int(0.01 * SR))[:, None]
        _IR[key] = ir / np.sqrt((ir ** 2).sum(0)).max()
    ir = _IR[key]; x = st(x)
    y = np.stack([signal.fftconvolve(x[:, c], ir[:, c])[:len(x) + len(ir) - 1] for c in range(2)], 1)
    dry = np.zeros_like(y); dry[:len(x)] = x
    return dry * (1 - wet) + y * wet

# ---------------------------------------------------------------- sound effects
def s_tick(pitch=1.0, bright=1.0, seed=1, magic=0.25):
    """clock-like tick; `magic` adds a faint glassy ping (the touch-count tick)."""
    d = 0.12; n = int(d * SR); nz = bp(noise(d, seed), 1800 * pitch, 7000 * min(pitch, 1.3)) * env_ad(n, 0.0005, 0.012, 5)
    body = phase_sine(np.full(n, 1250 * pitch)) * env_ad(n, 0.0005, 0.03, 5)
    ping = phase_sine(np.full(n, 3520 * pitch)) * env_ad(n, 0.001, 0.09, 4) * magic
    return st(fades(norm(nz * 0.9 * bright + body * 0.5 + ping, 0.9), 0.0005, 0.01))
def s_tick_fast(n=8, dur=0.45, pitch=1.15, seed=2):
    out = np.zeros((int((dur + 0.15) * SR), 2))
    for i in range(n): place(out, s_tick(pitch * (1 + 0.04 * i), 0.8, seed + i, 0.15) * (0.6 + 0.4 * i / n), dur * (i / n) ** 0.85)
    return out
def s_chime(f0='E6', dur=1.6, partials=(1, 2.76, 5.4, 8.93), seed=3, soft=0.002, rev=0.25):
    f = hz(f0); t = T(dur); x = np.zeros_like(t)
    for k, p in enumerate(partials):
        x += np.sin(2 * np.pi * f * p * t + k) * np.exp(-t * (2.5 + 2.2 * k) / dur * 2) / (1 + k)
    x *= np.minimum(1, t / soft)
    return reverb(fades(norm(x, 0.8), 0.001, 0.05), 1.8, rev)
def s_bell(f0='D3', dur=6.0, seed=4, lpf=None, rev=0.35):
    """church-like bell: hum, prime, minor third, fifth, octave, upper partials."""
    f = hz(f0); t = T(dur); x = np.zeros_like(t)
    for k, (p, a, dk) in enumerate([(0.5, .6, .5), (1, 1, .8), (1.19, .5, 1.1), (1.5, .35, 1.3), (2, .45, 1.6), (2.51, .25, 2.2), (2.99, .2, 2.8), (4.1, .12, 4)]):
        x += a * np.sin(2 * np.pi * f * p * t + k) * np.exp(-t * dk * 3.2 / dur)
    k0 = int(0.03 * SR); x[:k0] += 0.3 * bp(noise(0.03, seed), 800, 5000)[:k0] * np.linspace(1, 0, k0)
    x *= np.minimum(1, t / 0.002)
    if lpf: x = lp(x, lpf, 4)
    return reverb(fades(norm(x, 0.8), 0.001, 0.2), 3.0, rev)
def s_metal_ring(f0=410, dur=2.5, seed=5, glide=0.0, hit=1.0, rev=0.25):
    """struck metal: inharmonic partials with beating; `glide` = pitch rise in octaves over the sound."""
    r = rng(seed); t = T(dur); x = np.zeros_like(t)
    g = 2 ** (glide * np.minimum(1, t / max(dur * 0.8, 0.01)))
    for k, p in enumerate([1, 1.006, 2.32, 2.33, 4.25, 5.93, 8.1]):
        ff = f0 * p * g; x += np.sin(2 * np.pi * np.cumsum(ff) / SR + r.random() * 6) * np.exp(-t * (1.2 + 0.9 * k) * 3 / dur) / (1 + 0.6 * k)
    n = len(t); click = bp(noise(dur, seed), 1500, 9000) * env_ad(n, 0.0003, 0.01, 5) * hit
    return reverb(fades(norm(x + click * 1.5, 0.85), 0.0003, 0.1), 2.0, rev)
def s_hum(f0=55, dur=3.0, seed=6, tremolo=0.15):
    t = T(dur); x = sum(np.sin(2 * np.pi * f0 * h * t) / h ** 1.3 for h in (1, 2, 3, 4))
    x *= 1 + tremolo * np.sin(2 * np.pi * 0.7 * t); x += 0.15 * lp(noise(dur, seed), 200)
    return st(fades(norm(x, 0.7), 0.25, 0.4), 0.3)
def s_rumble(dur=4.0, seed=7, sub=38, lpf=140):
    t = T(dur); x = lp(brown(dur, seed), lpf, 4) * 2.5 + 0.5 * np.sin(2 * np.pi * sub * t) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.23 * t))
    a = st(lp(brown(dur, seed + 1), lpf, 4) * 2.5 + 0.5 * np.sin(2 * np.pi * sub * t + 1))
    return fades(norm(np.stack([x, a[:, 0]], 1), 0.8), 0.4, 0.6)
def s_boom(f0=90, f1=36, dur=2.2, seed=8, nz=0.6):
    t = T(dur); fc = f1 + (f0 - f1) * np.exp(-t * 9); x = phase_sine(fc) * env_ad(len(t), 0.002, dur, 5)
    n = lp(noise(dur, seed), 900, 2) * env_ad(len(t), 0.001, 0.35, 5) * nz
    return reverb(fades(norm(x + n, 0.95), 0.001, 0.2), 2.5, 0.2)
def s_whoosh(dur=0.6, lo=300, hi=3500, seed=9, peak=0.6):
    t = T(dur); n = len(t); x = noise(dur, seed); y = np.zeros(n); blk = 256
    pos = t / dur; e = np.where(pos < peak, (pos / peak) ** 2, ((1 - pos) / (1 - peak)) ** 1.5)
    cen = lo * (hi / lo) ** np.where(pos < peak, pos / peak, 1 - 0.5 * (pos - peak) / (1 - peak))
    zi = None
    for i in range(0, n, blk):
        c = cen[i]; sos = signal.butter(2, [c * 0.6, min(c * 1.6, SR / 2 - 500)], 'bandpass', fs=SR, output='sos')
        if zi is None: zi = signal.sosfilt_zi(sos) * 0
        y[i:i + blk], zi = signal.sosfilt(sos, x[i:i + blk], zi=zi)
    y = y * e
    return st(fades(norm(y, 0.85), 0.002, 0.02), 0.6)
def s_hiss(dur=1.5, lo=2500, hi=11000, seed=10, a=0.03, shape='ad', whistle=0.0):
    t = T(dur); n = len(t); x = bp(noise(dur, seed), lo, hi, 2)
    e = env_ad(n, a, dur, 2.5) if shape == 'ad' else np.minimum(1, t / a) * np.minimum(1, (dur - t) / 0.25)
    x = x * e * (1 + 0.15 * lp(noise(dur, seed + 1), 30) * 8)
    if whistle: x += whistle * np.sin(2 * np.pi * np.cumsum(2600 + 300 * t / dur + 40 * np.sin(2 * np.pi * 7 * t)) / SR) * e
    return st(fades(norm(x, 0.8), 0.003, 0.08), 0.5)
def s_crackle(dur=2.0, density=25, seed=11, lo=1500, sizzle=0.0, pitch=1.0):
    r = rng(seed); n = int(dur * SR); x = np.zeros(n)
    for _ in range(int(density * dur)):
        i = r.integers(0, n - 400); L = r.integers(20, 300); x[i:i + L] += r.standard_normal(L) * np.exp(-np.arange(L) / (L / 4)) * r.uniform(0.2, 1)
    x = hp(x, lo * pitch)
    if sizzle: x += sizzle * bp(noise(dur, seed + 1), 4000, 12000) * 0.15
    return st(fades(norm(x, 0.8), 0.01, 0.1), 0.7)
def s_bubble(n=4, dur=1.6, seed=12, low=70, high=190, thick=1.0):
    """lava / magma blubs: pitched-up sine pops with a low body."""
    r = rng(seed); out = np.zeros(int((dur + 0.4) * SR))
    for k in range(n):
        L = r.uniform(0.06, 0.16) * thick; t = T(L); f = r.uniform(low, high) * (1 + 1.6 * t / L)
        b = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / L) ** 0.5
        i = int(r.uniform(0, dur) * SR); out[i:i + len(b)] += b * r.uniform(0.5, 1)
    out = lp(out, 900) + 0.12 * lp(brown(len(out) / SR, seed), 120)
    return st(fades(norm(out, 0.85), 0.01, 0.1), 0.4)
def s_boing(f0=180, dur=0.9, seed=13):
    t = T(dur); f = f0 * (1 + 0.35 * np.sin(2 * np.pi * 9 * t) * np.exp(-t * 4)) * (1 + 0.6 * np.exp(-t * 18))
    x = (np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.3 * saw(f * 2)) * env_ad(len(t), 0.003, dur, 4)
    return st(fades(norm(lp(x, 2500), 0.85), 0.001, 0.05))
def s_squeak(f0=1100, dur=0.25, seed=14, glide=0.4, rough=0.3):
    t = T(dur); f = f0 * (1 + glide * t / dur) * (1 + 0.03 * np.sin(2 * np.pi * 37 * t))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * (1 + rough * lp(noise(dur, seed), 300) * 5)
    x *= np.sin(np.pi * t / dur) ** 0.7
    return st(fades(norm(bp(x, 400, 6000), 0.75), 0.003, 0.02))
def s_stretch(dur=0.8, f0=160, f1=420, seed=15):
    """rubber stretch: rising rough tone."""
    t = T(dur); f = f0 * (f1 / f0) ** (t / dur); x = saw(f, seed) * (0.6 + 0.4 * lp(noise(dur, seed), 60) * 10)
    x = bp(x, 200, 3000) * np.sin(np.pi * t / dur) ** 0.6
    return st(fades(norm(x, 0.7), 0.01, 0.03))
def s_slap(dur=0.25, seed=16, low=110, bright=3500):
    t = T(dur); n = len(t); x = lp(noise(dur, seed), bright) * env_ad(n, 0.0005, 0.04, 5) + 0.8 * np.sin(2 * np.pi * low * t) * env_ad(n, 0.001, 0.08, 5)
    return st(fades(norm(x, 0.9), 0.0005, 0.02))
def s_stamp(seed=17):
    """title stamp slam: thump + slap + short metallic ring + room."""
    return reverb(norm(mix(s_boom(120, 45, 1.2, seed, 0.9), s_slap(0.3, seed, 90, 5000) * 0.9, s_metal_ring(230, 0.8, seed, 0, 0.3, 0) * 0.25), 0.95), 1.6, 0.25)
def s_rewind(dur=1.1, seed=18):
    """VHS rewind: warbling rising whirr with scratchy high squeals."""
    t = T(dur); f = 180 * 2 ** (2.3 * t / dur) * (1 + 0.08 * np.sin(2 * np.pi * 13 * t))
    x = saw(f, seed) * 0.5 + 0.4 * np.sin(2 * np.pi * np.cumsum(f * 3.01) / SR)
    x = bp(x, 150, 5000) + 0.35 * bp(noise(dur, seed), 3000, 9000) * (0.5 + 0.5 * np.sin(2 * np.pi * 23 * t))
    x *= np.minimum(1, t / 0.05) * np.minimum(1, (dur - t) / 0.08)
    return st(fades(norm(x, 0.8), 0.005, 0.03), 0.4)
def s_odometer(dur=1.0, n=14, seed=19):
    out = np.zeros((int((dur + 0.2) * SR), 2)); ts = dur * (np.linspace(0, 1, n) ** 1.6)
    for i, tt in enumerate(ts): place(out, s_tick(1.6 + 0.02 * (i % 3), 0.7, seed + i, 0.05) * 0.7, tt)
    place(out, s_tick(1.0, 1.0, seed, 0.4), dur)
    return out
def s_kettle(dur=2.5, seed=20, f0=1750, f1=2350):
    t = T(dur); f = (f0 + (f1 - f0) * np.minimum(1, t / (dur * 0.6))) * (1 + 0.012 * np.sin(2 * np.pi * 5.5 * t))
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / (dur * 0.4)) ** 2
    x = tone * 0.8 + 0.07 * bp(noise(dur, seed), 1500, 7000) * np.minimum(1, t / 0.3)
    return st(fades(norm(x, 0.7), 0.05, 0.15), 0.3)
def s_doorbell(seed=21):
    out = np.zeros((int(2.6 * SR), 2)); place(out, s_chime('E5', 1.4, (1, 2, 3.01, 4.2), seed, 0.002, 0.3), 0); place(out, s_chime('C5', 1.8, (1, 2, 3.01, 4.2), seed, 0.002, 0.3), 0.55)
    return norm(out, 0.8)
def s_siren(dur=6.0, seed=22, far=True):
    t = T(dur); f = 720 + 380 * (0.5 - 0.5 * np.cos(2 * np.pi * t / 3.2)); x = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.25 * np.sin(4 * np.pi * np.cumsum(f) / SR)
    if far: x = lp(x, 1800)
    return reverb(fades(norm(x, 0.6), 0.6, 0.8), 2.5, 0.5 if far else 0.2)
def s_dog(n=2, dur=1.2, seed=23, pitch=1.0, far=True):
    """distant dog barks: short harmonic 'wuf' with a falling pitch and breath noise."""
    r = rng(seed); out = np.zeros(int((dur + 0.5) * SR))
    for k in range(n):
        L = r.uniform(0.11, 0.17); t = T(L); f = pitch * r.uniform(420, 520) * (1 - 0.35 * t / L)
        b = sum(np.sin(2 * np.pi * h * np.cumsum(f) / SR) / h for h in range(1, 9)); b = bp(b, 300, 2500) + 0.4 * bp(noise(L, seed + k), 600, 2500)
        b *= np.sin(np.pi * np.minimum(1, t / L)) ** 0.4 * np.exp(-t * 6)
        place(out, b, k * dur / max(n, 1) + r.uniform(0, 0.05))
    if far: out = lp(out, 1600)
    return reverb(fades(norm(out, 0.8), 0.002, 0.05), 2.2, 0.45 if far else 0.15)
def s_flutter(dur=1.2, rate=11, seed=24, lo=300, hi=3000):
    """wing flaps: amplitude-chopped band noise that slows down."""
    t = T(dur); ph = np.cumsum(rate * (1 - 0.4 * t / dur)) / SR; e = np.maximum(0, np.sin(2 * np.pi * ph)) ** 3
    x = bp(noise(dur, seed), lo, hi) * e * env_ad(len(t), 0.05, dur, 2)
    return st(fades(norm(x, 0.8), 0.01, 0.1), 0.8)
def s_caw(n=3, seed=25, dur=1.6):
    r = rng(seed); out = np.zeros(int((dur + 0.4) * SR))
    for k in range(n):
        L = r.uniform(0.22, 0.32); t = T(L); f = r.uniform(520, 600) * (1 - 0.15 * t / L)
        b = saw(f, seed + k) + 0.5 * bp(noise(L, seed + k), 800, 3000); b = bp(b, 700, 3200) * np.sin(np.pi * t / L) ** 0.3
        place(out, b, k * dur / n)
    return reverb(fades(norm(lp(out, 2500), 0.7), 0.01, 0.05), 2.5, 0.5)
def s_quack(n=2, seed=26):
    out = np.zeros(int(1.0 * SR))
    for k in range(n):
        L = 0.16; t = T(L); f = 310 * (1 - 0.2 * t / L); b = saw(f, seed + k); b = bp(b, 900, 2600) * 2 + bp(b, 300, 700)
        b *= np.sin(np.pi * t / L) ** 0.3; place(out, b, k * 0.28)
    return st(fades(norm(out, 0.8), 0.003, 0.05))
def s_whisper(dur=2.0, seed=27, rate=6.0, voiced=0.0, f0=170):
    """unintelligible whispered syllables (noise through moving formants); `voiced` adds a hummed murmur."""
    r = rng(seed); n = int(dur * SR); t = np.arange(n) / SR
    jit = lp(r.standard_normal(n), 2.0); jit = jit / (np.abs(jit).max() + 1e-9)
    syl = np.maximum(0, np.sin(2 * np.pi * np.cumsum(rate * (1 + 0.6 * jit)) / SR)) ** 1.5 * (0.55 + 0.45 * np.abs(lp(r.standard_normal(n), 1.5)) / 0.02).clip(0, 1)
    src = noise(dur, seed) * 0.6
    if voiced: src = src + voiced * saw(f0 * (1 + 0.05 * np.sin(2 * np.pi * 0.8 * t)), seed)
    F = [(600, 1200), (1600, 2600), (2800, 3800)]; x = sum(bp(src, a, b) for a, b in F) * syl
    return st(fades(norm(x, 0.7), 0.05, 0.15), 0.5)
def s_hum_voice(dur=6.0, seed=28, notes=('E4', 'G4', 'A4', 'G4', 'E4', 'D4', 'E4', 'C4')):
    """a woman humming a simple lullaby, behind a wall (nasal 'mm')."""
    t = T(dur); step = dur / len(notes); f = np.array([hz(notes[min(int(tt / step), len(notes) - 1)]) for tt in t[::64]])
    f = np.repeat(f, 64)[:len(t)]; f = lp(f, 6) * (1 + 0.008 * np.sin(2 * np.pi * 5 * t))
    x = sum(np.sin(2 * np.pi * h * np.cumsum(f) / SR) * (0.9 ** h) for h in range(1, 7))
    x = lp(x, 900) + 0.2 * bp(x, 2200, 3000)
    x *= 0.7 + 0.3 * np.sin(2 * np.pi * t / step) ** 2
    return reverb(fades(norm(x, 0.6), 0.2, 0.4), 1.2, 0.35)
def s_bellows(dur=2.8, seed=29, cycle=1.4):
    """forge bellows: slow push-pull of air (low band noise) with a woody creak at each turn."""
    t = T(dur); e = np.abs(np.sin(np.pi * t / cycle)) ** 1.5
    x = bp(noise(dur, seed), 120, 900) * e * 1.4 + 0.25 * bp(noise(dur, seed + 1), 1500, 4000) * e ** 2
    return st(fades(norm(x, 0.8), 0.05, 0.1), 0.4)
def s_grind(dur=1.5, seed=30, f0=900, lo=1500, hi=6000):
    """grindstone / file: rough band noise with a rotation wobble and a whining tone."""
    t = T(dur); x = bp(noise(dur, seed), lo, hi) * (1 + 0.5 * np.sin(2 * np.pi * 7 * t)) + 0.25 * np.sin(2 * np.pi * f0 * t * (1 + 0.01 * np.sin(2 * np.pi * 3 * t)))
    return st(fades(norm(x * np.minimum(1, t / 0.08), 0.7), 0.02, 0.12), 0.4)
def s_scratch(dur=1.2, seed=31, strokes=6, lo=2500, hi=9000):
    """pencil / chalk strokes: short high band-noise strokes."""
    r = rng(seed); n = int(dur * SR); x = np.zeros(n)
    for k in range(strokes):
        L = int(r.uniform(0.06, 0.2) * SR); i = int(k * n / strokes + r.uniform(0, 0.03) * SR); i = min(i, n - L)
        x[i:i + L] += bp(r.standard_normal(L), lo, hi) * np.sin(np.pi * np.arange(L) / L) ** 0.5 * (1 + 0.6 * np.sin(np.arange(L) * 2 * np.pi * r.uniform(30, 70) / SR))
    return st(fades(norm(x, 0.7), 0.005, 0.03), 0.2)
def s_thermal(dur=1.5, seed=32):
    t = T(dur); f = 5200 + 2200 * t / dur; x = 0.5 * np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.3 * bp(noise(dur, seed), 6000, 12000)
    return st(fades(norm(x * np.minimum(1, t / 0.15), 0.5), 0.05, 0.2))
def s_sizzle(dur=1.5, seed=33, a=0.01):
    return norm(mix(s_hiss(dur, 3000, 12000, seed, a, 'ad') * 0.8, s_crackle(dur, 60, seed, 2500) * 0.6), 0.8)
def s_sneeze(seed=34):
    t = T(0.55); n = len(t); intake = bp(noise(0.55, seed), 800, 3000) * np.where(t < 0.3, (t / 0.3) ** 2, 0) * 0.4
    burst = (bp(noise(0.55, seed + 1), 1500, 7000) + 0.6 * bp(saw(np.full(n, 230)), 400, 1800)) * np.where(t >= 0.33, np.exp(-(t - 0.33) * 14), 0)
    return st(fades(norm(intake + burst, 0.8), 0.01, 0.03))
def s_heat(dur=3.0, seed=35):
    """heat shimmer: high detuned sines with slow tremolo over a low hum."""
    t = T(dur); x = sum(np.sin(2 * np.pi * f * t + i) * (1 + 0.5 * np.sin(2 * np.pi * (0.3 + i * 0.13) * t)) for i, f in enumerate((3100, 3170, 4650))) * 0.2
    return norm(mix(st(x, 0.6), s_hum(48, dur, seed) * 0.6), 0.6)
def s_count_slow(seed=36):
    """one slow, heavy tick (the first count, stretched)."""
    return norm(mix(s_tick(0.7, 1.0, seed, 0.5), s_boom(70, 40, 1.0, seed, 0.1) * 0.35), 0.9)
def s_crunch(dur=0.5, seed=37, lpf=3000):
    """crunching crust / gravel: dense crackles with a low body."""
    r = s_crackle(dur, 260, seed, 300) * 0.9; b = st(lp(noise(dur, seed), 300) * env_ad(int(dur * SR), 0.002, dur * 0.6, 4))
    return norm(lp(mix(r, b * 0.8), lpf), 0.9)
def s_end_sting(seed=38):
    """closing sting: soft chord bloom + chime (D major add9)."""
    out = np.zeros((int(3.5 * SR), 2))
    for i, nn in enumerate(('D3', 'A3', 'D4', 'F#4', 'E5')):
        place(out, s_chime(nn, 3.0, (1, 2.0, 3.0, 4.01), seed + i, 0.004, 0.0) * (0.5 if i < 3 else 0.35), 0.0 + 0.02 * i)
    place(out, s_chime('A6', 1.6, seed=seed), 0.1)
    return reverb(norm(out, 0.8), 2.5, 0.35)

SFX = {k[2:]: v for k, v in dict(globals()).items() if k.startswith('s_')}
def sfx(name, **p):
    return np.asarray(SFX[name](**p), np.float64)

# ---------------------------------------------------------------- music
def i_pad(freqs, dur, cutoff=1200, attack=1.0, release=1.5, detune=0.006, seed=0, vib=0.0):
    """string/synth pad: 3 detuned saws per note through a lowpass."""
    t = T(dur); x = np.zeros((len(t), 2)); r = rng(seed)
    for f in freqs:
        for k, d in enumerate((-detune, 0, detune)):
            ff = hz(f) * (1 + d) * (1 + vib * np.sin(2 * np.pi * (4.8 + 0.4 * k) * t + r.random() * 6))
            s = saw(ff, seed + k); x[:, k % 2] += s * (0.8 if k == 1 else 0.6); x[:, 1 - k % 2] += s * 0.3
    x = lp(x, cutoff, 2) / (len(freqs) * 2.5)
    e = np.minimum(1, t / attack) * np.minimum(1, np.maximum(0, dur - t) / release)
    return x * e[:, None]
def i_piano(f, dur=3.0, vel=0.8, seed=0):
    f = hz(f); t = T(dur); x = np.zeros_like(t); B = 0.0004
    for k in range(1, 12):
        fk = f * k * np.sqrt(1 + B * k * k)
        if fk > SR / 2.2: break
        dk = (0.6 + 0.35 * k) * (1 + f / 600)
        x += np.sin(2 * np.pi * fk * t + k) * np.exp(-t * dk) / k ** (1.1 - 0.3 * vel)
    hmr = lp(noise(0.02, seed), 3000) * vel * 0.3; x[:len(hmr)] += hmr * np.linspace(1, 0, len(hmr))
    x *= np.minimum(1, t / 0.003) * np.minimum(1, np.maximum(0, dur - t) / 0.3)
    return st(x * vel * 0.35, 0.3)
def i_musicbox(f, dur=2.0, vel=0.8):
    f = hz(f); t = T(dur); x = sum(a * np.sin(2 * np.pi * f * p * t) * np.exp(-t * dk) for p, a, dk in ((1, 1, 2.2), (3.98, 0.35, 6), (9.1, 0.12, 12)))
    return st(x * np.minimum(1, t / 0.001) * vel * 0.3)
def i_pluck(f, dur=1.2, vel=0.8, bright=0.5, seed=0):
    """Karplus-Strong string."""
    f = hz(f); N = int(SR / f); r = rng(seed); buf = r.uniform(-1, 1, N); buf = lp(buf, 1500 + 6000 * bright) if N > 20 else buf
    n = int(dur * SR); out = np.zeros(n); b = buf.copy(); k = 0; decay = 0.996
    # vectorised in blocks of one period
    for i in range(0, n, N):
        seg = b.copy(); out[i:i + N] = seg[:min(N, n - i)]
        b = decay * 0.5 * (seg + np.roll(seg, -1))
    return st(out * vel * 0.4 * np.minimum(1, np.maximum(0, dur - np.arange(n) / SR) / 0.05), 0.4)
def i_kick(vel=1.0):
    t = T(0.5); f = 45 + 110 * np.exp(-t * 30); return st(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7) * vel)
def i_taiko(vel=1.0, f0=70, seed=0):
    t = T(1.0); f = f0 * (1 + 0.5 * np.exp(-t * 25)); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4.5) + 0.5 * lp(noise(1.0, seed), 600) * np.exp(-t * 18)
    return st(x * vel * 0.8)
def i_hat(vel=0.5, seed=0, d=0.06):
    t = T(d * 3); return st(hp(noise(d * 3, seed), 7000) * np.exp(-t / d * 4) * vel * 0.35)
def i_snare(vel=0.7, seed=0):
    t = T(0.3); return st((bp(noise(0.3, seed), 1500, 8000) * np.exp(-t * 14) + 0.4 * np.sin(2 * np.pi * 190 * t) * np.exp(-t * 20)) * vel * 0.5)
def i_wood(vel=0.5, f=900):
    t = T(0.12); return st(np.sin(2 * np.pi * f * t) * np.exp(-t * 60) * vel * 0.5)

def chord(root, kind='m', octave=3):
    iv = {'m': (0, 3, 7), 'M': (0, 4, 7), 'm7': (0, 3, 7, 10), 'M7': (0, 4, 7, 11), 'add9': (0, 4, 7, 14), 'madd9': (0, 3, 7, 14), 'sus2': (0, 2, 7), 'sus4': (0, 5, 7)}[kind]
    b = NOTE[root] + 12 * (octave + 1)
    return [440 * 2 ** ((b + i - 69) / 12) for i in iv]
def semis(f, s): return f * 2 ** (s / 12)

def _bars(dur, bpm, beats=4): return int(np.ceil(dur / (60 / bpm * beats))) + 1
def _prog(prog, dur, bpm, fn, beats=4):
    """call fn(i, root, kind, t0, bar_len) for each bar, cycling the progression until dur is covered."""
    bl = 60 / bpm * beats
    for i in range(_bars(dur, bpm, beats)): r, k = prog[i % len(prog)]; fn(i, r, k, i * bl, bl)
def _out(dur, tail=4.0): return np.zeros((int((dur + tail) * SR), 2))

def m_drone(dur, seed=0, root='D', dark=300, swell=True, cluster=True):
    out = _out(dur); t = T(dur + 4)
    out += i_pad([hz(root + '1'), hz(root + '2'), semis(hz(root + '2'), 7)], dur + 4, dark, 3.0, 3.0, 0.004, seed)[:len(out)] * 1.4
    out += st(lp(brown(dur + 4, seed), 110, 4) * 0.25)
    if swell: out *= (0.75 + 0.25 * np.sin(2 * np.pi * t / 9.0 - 1.5))[:, None]
    if cluster:
        for k in range(int(dur // 8)):
            place(out, i_pad([semis(hz(root + '3'), 1), hz(root + '3')], 5, 700, 1.8, 2.5, 0.005, seed + k) * 0.35, 3 + k * 8)
    return out
def m_drone_lava_low(dur, seed=0): return m_drone(dur, seed, 'D', 320)
def m_title_sting(dur, seed=0):
    out = _out(max(dur, 3.0)); place(out, s_boom(110, 38, 2.5, seed, 0.5) * 0.9, 0)
    p = i_pad(chord('D', 'm', 3) + [hz('D2')], 3.2, 2600, 0.01, 2.0, 0.008, seed); place(out, p * 1.8, 0)
    place(out, s_metal_ring(147, 3.0, seed, 0, 0.3, 0.2) * 0.25, 0)
    return reverb(out, 2.8, 0.3)
def m_forge_theme_low(dur, seed=0):
    out = _out(dur); bpm = 72; b = 60 / bpm
    def bar(i, r, k, t0, bl):
        place(out, i_pad(chord(r, k, 3), bl + 1.5, 900, 0.8, 1.2, 0.005, seed + i) * 0.9, t0)
        place(out, i_piano(hz(r + '2'), bl + 1, 0.7, seed + i) * 1.3, t0)
        for q in (0, 2): place(out, s_metal_ring(hz(r + '5') * 1.5, 1.2, seed + i * 3 + q, 0, 0.6, 0) * 0.06, t0 + q * b)
    _prog([('D', 'm'), ('A#', 'M'), ('F', 'M'), ('C', 'M')], dur, bpm, bar)
    return reverb(out, 2.2, 0.25)
def m_piano(dur, seed=0, prog=(('A', 'm'), ('F', 'M'), ('C', 'M'), ('G', 'M')), bpm=66, mel=True, low=False, pad=0.35):
    out = _out(dur); b = 60 / bpm; r = rng(seed)
    def bar(i, root, k, t0, bl):
        cs = chord(root, k, 2 if low else 3)
        place(out, i_piano(hz(root + ('1' if low else '2')), bl + 2, 0.75, seed + i), t0)
        if not low:
            for j, f in enumerate([cs[0], cs[1], cs[2], cs[1] * 2 if False else semis(cs[0], 12)]): place(out, i_piano(f, 2.5, 0.45, seed + i + j), t0 + (j + 0.5) * b)
        else:
            place(out, i_piano(cs[1], 3, 0.35, seed + i), t0 + 2 * b)
        if mel and i % 2 == 1: place(out, i_piano(semis(cs[r.integers(0, 3)], 24), 3, 0.42, seed + 50 + i), t0 + b * r.choice([0, 1, 2]))
        if pad: place(out, i_pad(cs, bl + 1, 700, 1.2, 1.2, 0.004, seed + i) * pad, t0)
    _prog(list(prog), dur, bpm, bar)
    return reverb(out, 3.0, 0.35)
def m_piano_sad(dur, seed=0): return m_piano(dur, seed)
def m_piano_low(dur, seed=0): return m_piano(dur, seed, (('D', 'm'), ('A#', 'M'), ('G', 'm'), ('A', 'M')), 56, False, True, 0.3)
def m_piano_note_low(dur, seed=0):
    out = _out(dur)
    for k in range(int(dur // 3.2) + 1): place(out, (i_piano('A1', 5, 0.9, seed + k) + i_piano('A2', 5, 0.5, seed + k)) * 1.2, k * 3.2)
    out[:int((dur + 4) * SR)] += i_pad([hz('A2'), hz('E3')], dur + 4, 400, 2, 3, 0.004, seed)[:len(out)] * 0.25
    return reverb(out, 3.5, 0.4)
def m_drums(dur, seed=0, bpm=120, build=False, dark='D'):
    out = _out(dur); b = 60 / bpm; r = rng(seed)
    nb = int(dur / b) + 2
    for i in range(nb):
        tt = i * b; lvl = min(1, 0.45 + 0.55 * tt / max(dur, 1)) if build else 1.0
        if i % 4 in (0, 2) or (i % 8 == 7): place(out, i_taiko(0.9 * lvl, 62, seed + i), tt)
        if i % 4 == 3: place(out, i_taiko(0.6 * lvl, 95, seed + i), tt + b / 2)
        if not build or tt > dur * 0.4:
            if i % 2: place(out, i_snare(0.35 * lvl, seed + i), tt)
            for h in range(2): place(out, i_hat(0.5 * lvl, seed + i * 2 + h), tt + h * b / 2)
    t = T(dur + 4); f = hz(dark + '2'); ost = saw(np.full(len(t), f), seed) * (np.sin(2 * np.pi * t * bpm / 60 * 2) > 0) * 0.15
    out += st(lp(ost, 500)) * (np.minimum(1, t / (dur * 0.6)) if build else np.ones_like(t))[:, None]
    out += i_pad([hz(dark + '1'), hz(dark + '2')], dur + 4, 250, 1, 2, 0.004, seed)[:len(out)] * 0.6
    return reverb(out, 1.4, 0.15)
def m_fight_drums_start(dur, seed=0): return m_drums(dur, seed, 116, True)
def m_round_drums(dur, seed=0): return m_drums(dur, seed, 124, False)
def m_music_box_warm(dur, seed=0):
    out = _out(dur); bpm = 84; b = 60 / bpm
    mel = ['E5', 'G5', 'C6', 'B5', 'G5', 'E5', 'F5', 'A5', 'C6', 'G5', 'E5', 'D5', 'E5', 'G5', 'A5', 'G5', 'E5', 'C5', 'D5', 'E5', 'D5', 'C5', 'G4', 'C5']
    prog = [('C', 'M'), ('F', 'M'), ('A', 'm'), ('G', 'M'), ('C', 'M'), ('F', 'M'), ('G', 'M'), ('C', 'M')]
    for i in range(int(dur / b) + 2):
        place(out, i_musicbox(mel[i % len(mel)], 2.0, 0.75 if i % 3 == 0 else 0.55), i * b)
        if i % 3 == 0:
            r, k = prog[(i // 3) % len(prog)]; place(out, i_pad(chord(r, k, 3), 3 * b + 1, 900, 0.6, 1.0, 0.004, seed + i) * 0.45, i * b)
            place(out, i_musicbox(hz(r + '4'), 2.5, 0.4), i * b)
    return reverb(out, 2.2, 0.3)
def m_light_pluck_montage(dur, seed=0):
    out = _out(dur); bpm = 112; b = 60 / bpm
    def bar(i, r, k, t0, bl):
        cs = chord(r, k, 4); pat = [0, 1, 2, 1, 0, 2, 1, 2]
        for j in range(8): place(out, i_pluck(cs[pat[j]] * (2 if j == 5 else 1), 0.9, 0.7 if j % 2 == 0 else 0.5, 0.5, seed + i * 8 + j), t0 + j * b / 2)
        place(out, i_pluck(hz(r + '2'), 1.6, 0.9, 0.3, seed + i), t0)
        place(out, i_kick(0.45), t0); place(out, i_kick(0.3), t0 + 2 * b)
        for j in range(8): place(out, i_hat(0.25 if j % 2 else 0.12, seed + j), t0 + j * b / 2)
        place(out, i_pad(cs, bl + 0.5, 1500, 0.3, 0.5, 0.004, seed + i) * 0.25, t0)
    _prog([('G', 'M'), ('D', 'M'), ('E', 'm'), ('C', 'M')], dur, bpm, bar)
    return reverb(out, 1.6, 0.2)
def m_warm_outro(dur, seed=0):
    out = m_piano(dur, seed, (('F', 'M'), ('C', 'M'), ('D', 'm'), ('A#', 'M')), 76, True, False, 0.6)
    return out
def m_tension_low(dur, seed=0):
    out = _out(dur); bpm = 92; b = 60 / bpm; t = T(dur + 4)
    pulse = saw(np.full(len(t), hz('D1')), seed) * (np.sin(2 * np.pi * t * bpm / 60 * 2) > 0.2)
    out += st(lp(pulse, 260, 4) * 0.5)
    out += i_pad([hz('D3'), hz('D#3'), hz('A3')], dur + 4, 600, 3, 3, 0.004, seed)[:len(out)] * 0.45
    for i in range(int(dur / b) + 1):
        if i % 2: place(out, i_hat(0.18, seed + i, 0.03), i * b)
    return reverb(out, 2.0, 0.25)
def m_drone_cooling(dur, seed=0):
    out = _out(dur); t = T(dur + 4)
    p = i_pad(chord('A', 'madd9', 3) + [hz('E5')], dur + 4, 2000, 3, 3, 0.006, seed); cut = np.linspace(1, 0.5, len(p))
    out += p[:len(out)] * cut[:len(out), None] * 0.8
    out += i_pad([hz('A1')], dur + 4, 200, 3, 3, 0.003, seed)[:len(out)] * 0.6
    r = rng(seed)
    for k in range(int(dur / 3.5)): place(out, s_chime(r.choice(['A6', 'E6', 'B6', 'C7']), 2.5, seed=seed + k, rev=0) * 0.08, 1 + k * 3.5 + r.uniform(0, 1))
    return reverb(out, 3.0, 0.35)
def m_drone_heat(dur, seed=0):
    out = m_drone(dur, seed, 'D', 380, True, False) * 0.8; place(out, s_heat(dur + 3, seed) * 0.35, 0); return out
def m_dread_drone_rising(dur, seed=0):
    t = T(dur + 4); g = 2 ** (3 / 12 * np.minimum(1, t / max(dur, 1)))
    x = np.zeros((len(t), 2))
    for k, f in enumerate((hz('D1'), hz('D2'), hz('A2'), hz('D#3'))):
        x += st(saw(f * g * (1 + 0.003 * k), seed + k)) * (0.6 if k < 3 else 0.25)
    cut = 200 + 1400 * np.minimum(1, t / max(dur, 1)) ** 2
    y = np.zeros_like(x); blk = 4800
    for i in range(0, len(x), blk):
        y[i:i + blk] = lp(x[i:i + blk], cut[i], 2)
    y = lp(y, 2500) * (0.5 + 0.5 * np.minimum(1, t / max(dur, 1)))[:, None]
    y += st(bp(noise(dur + 4, seed), 300, 3000) * 0.08 * np.minimum(1, t / max(dur, 1)) ** 2)
    return reverb(y * 0.5, 2.5, 0.25)
def m_strings(dur, seed=0, prog=(('D', 'm'), ('A#', 'M'), ('G', 'm'), ('A', 'M')), bpm=60, oct=3, cut=1100, rise=False, bass=True):
    out = _out(dur)
    def bar(i, r, k, t0, bl):
        lv = (0.5 + 0.5 * min(1, t0 / max(dur, 1))) if rise else 1.0; c = cut * (1 + (1.5 * t0 / max(dur, 1) if rise else 0))
        place(out, i_pad(chord(r, k, oct), bl + 1.6, c, 1.4, 1.6, 0.007, seed + i, 0.004) * lv, t0)
        if bass: place(out, i_pad([hz(r + str(oct - 1))], bl + 1.6, 400, 1.2, 1.6, 0.004, seed + i, 0.003) * 0.7 * lv, t0)
    _prog(list(prog), dur, bpm, bar)
    return reverb(out, 3.0, 0.35)
def m_strings_low(dur, seed=0): return m_strings(dur, seed, oct=3, cut=800)
def m_strings_rise(dur, seed=0): return m_strings(dur, seed, (('D', 'm'), ('F', 'M'), ('G', 'm'), ('A#', 'M'), ('C', 'M'), ('D', 'm')), 64, 3, 1000, True)
def m_strings_resolve(dur, seed=0): return m_strings(dur, seed, (('A#', 'M'), ('C', 'M'), ('D', 'M'), ('D', 'M')), 58, 3, 1600)
def m_grief_strings_warm(dur, seed=0):
    out = m_strings(dur, seed, (('D', 'm'), ('A#', 'M'), ('F', 'M'), ('C', 'M')), 58, 3, 1300)
    out += m_piano(dur, seed + 5, (('D', 'm'), ('A#', 'M'), ('F', 'M'), ('C', 'M')), 58, True, False, 0)[:len(out)] * 0.5
    return out
def m_grief_low_drone(dur, seed=0):
    out = _out(dur); out += i_pad([hz('D2'), hz('F2'), hz('A2')], dur + 4, 380, 3, 3, 0.005, seed, 0.002)[:len(out)] * 1.2
    out += i_pad([hz('D1')], dur + 4, 150, 3, 3, 0.003, seed)[:len(out)] * 0.8
    return reverb(out, 3.0, 0.3)
def m_ladder_theme(dur, seed=0):
    out = _out(dur); bpm = 96; b = 60 / bpm
    def bar(i, r, k, t0, bl):
        cs = chord(r, k, 4)
        for j in range(8): place(out, i_pluck(semis(cs[j % 3], 12 * (j // 3 % 2)), 1.0, 0.55, 0.6, seed + i * 8 + j), t0 + j * b / 2)
        place(out, i_pad(chord(r, k, 3), bl + 1, 1400, 0.6, 1.0, 0.005, seed + i, 0.003) * 0.55, t0)
        place(out, i_piano(hz(r + '2'), bl + 1, 0.6, seed + i), t0)
    _prog([('A', 'm'), ('F', 'M'), ('C', 'M'), ('G', 'M')], dur, bpm, bar)
    return reverb(out, 2.0, 0.25)
def m_timelapse_pulse(dur, seed=0):
    out = _out(dur); bpm = 120; b = 60 / bpm
    def bar(i, r, k, t0, bl):
        cs = chord(r, k, 3)
        for j in range(8): place(out, i_pad([cs[j % 3] * 2], b / 2 * 0.9, 2500, 0.005, 0.05, 0.004, seed + j) * 0.6, t0 + j * b / 2)
        place(out, i_kick(0.5), t0); place(out, i_kick(0.5), t0 + 2 * b)
        place(out, i_pad(cs, bl + 0.4, 800, 0.2, 0.4, 0.005, seed + i) * 0.4, t0)
    _prog([('A', 'm'), ('F', 'M'), ('C', 'M'), ('G', 'M')], dur, bpm, bar)
    return reverb(out, 1.5, 0.2)
def m_tension_rise(dur, seed=0):
    out = m_dread_drone_rising(dur, seed) * 0.8; b0 = 0.5
    tt = 0.0; k = 0
    while tt < dur:
        place(out, i_taiko(0.3 + 0.6 * tt / dur, 60, seed + k) * 0.7, tt); k += 1
        tt += max(0.12, b0 * (1 - 0.8 * tt / dur))
    place(out, s_whoosh(min(dur, 3), 200, 6000, seed, 0.95) * 0.3, max(0, dur - 3))
    return out
def m_sky_iron_motif(dur, seed=0):
    out = _out(dur); out += i_pad([hz('D2'), hz('A2'), hz('F3')], dur + 4, 600, 3, 3, 0.005, seed, 0.002)[:len(out)] * 0.6
    mot = ['D5', 'A5', 'F5', 'E5', 'D5', 'C5', 'D5', 'A4']
    for i in range(int(dur / 0.9) + 1): place(out, s_metal_ring(hz(mot[i % len(mot)]), 2.6, seed + i, 0, 0.2, 0) * 0.18, i * 0.9)
    return reverb(out, 2.8, 0.35)
def m_comedy_pizzicato(dur, seed=0):
    out = _out(dur); bpm = 132; b = 60 / bpm
    mel = ['C4', 'E4', 'G4', 'E4', 'F4', 'D4', 'B3', 'G3', 'C4', 'G4', 'A4', 'F4', 'E4', 'D4', 'C4', 'G3']
    for i in range(int(dur / b) + 1):
        place(out, i_pluck(mel[i % len(mel)], 0.35, 0.7, 0.4, seed + i), i * b)
        if i % 2 == 0: place(out, i_pluck(hz('C3') if (i // 4) % 2 == 0 else hz('G2'), 0.4, 0.7, 0.3, seed + i), i * b)
        if i % 4 == 1: place(out, i_wood(0.35, 1100), i * b)
    return reverb(out, 1.2, 0.15)

MUSIC = {k[2:]: v for k, v in dict(globals()).items() if k.startswith('m_') and k not in ('m_drone', 'm_piano', 'm_drums', 'm_strings')}
_MCACHE = {}
def music(name, dur, seed=0):
    key = (name, round(dur, 3), seed)
    if key not in _MCACHE:
        x = np.asarray(MUSIC[name](dur, seed), np.float64)
        _MCACHE[key] = x / (np.abs(x).max() + 1e-9) * 0.8
    return _MCACHE[key]

def write_wav(path, x):
    import soundfile as sf
    sf.write(path, np.clip(x, -1, 1).astype(np.float32), SR)

if __name__ == '__main__':
    if sys.argv[1] == 'sfx': write_wav(sys.argv[3], sfx(sys.argv[2]))
    elif sys.argv[1] == 'music': write_wav(sys.argv[4], music(sys.argv[2], float(sys.argv[3])))
    elif sys.argv[1] == 'list': print('SFX:', ' '.join(SFX)); print('MUSIC:', ' '.join(MUSIC))
