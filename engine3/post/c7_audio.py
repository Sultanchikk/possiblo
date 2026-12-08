# c7 audio mix (copied from hook_audio.py): VOICE stem = n9/n10_ending narration + the pre-cut dialogue clips (rows parsed from
# deliver/c7/shotlist.md), SFX stem = library samples per scene, ducked under the voice, limited, loudness-normalised.
# Then builds ../deliver/c7/c7_preview.mp4 (720p, crf 26) from the shot mp4s.  usage (from engine3/): python3 post/c7_audio.py
import os, re, sys, glob, subprocess, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import c7_music
from scipy.signal import lfilter, butter, sosfilt
OUT = 'out/c7'; FPS = 30; SR = 44100; TTS = '../film/Trench_TTS'; LINES = '../film'; LIB = '../sfx_library'; SH = '../deliver/c7/shots'
def nframes(p): return int(subprocess.run(['ffprobe', '-v', '0', '-count_packets', '-select_streams', 'v', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)
START = {}; n = 0
for i in range(1, 81): START[i] = n; n += nframes(f'{SH}/c7_s{i:02d}.mp4')
TOTAL = n; DUR = TOTAL / FPS; L = int((DUR + 0.5) * SR); rng = np.random.default_rng(7)
VOX = np.zeros(L, np.float32); SFX = np.zeros((L, 2), np.float32); USED = []
def T(shot, f=0): return (START[shot] + f) / FPS
def load(path, a=None, b=None, ch=2):
    cmd = ['ffmpeg', '-v', 'error'] + (['-ss', str(a)] if a is not None else []) + (['-to', str(b)] if b is not None else []) + ['-i', path, '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-']
    x = np.frombuffer(subprocess.run(cmd, capture_output=True).stdout, np.float32).copy(); return x.reshape(-1, ch) if ch > 1 else x
def sos(kind, f, order=2): return butter(order, f, kind, fs=SR, output='sos')
def peq(x, f0, g_db, q=1.0):                                   # RBJ peaking EQ
    A = 10 ** (g_db / 40); w = 2 * np.pi * f0 / SR; al = np.sin(w) / (2 * q)
    b = [1 + al * A, -2 * np.cos(w), 1 - al * A]; a = [1 + al / A, -2 * np.cos(w), 1 - al / A]; return lfilter(np.array(b) / a[0], np.array(a) / a[0], x, axis=0).astype(np.float32)
def rms(x): return float(np.sqrt(np.mean(np.square(x)) + 1e-12))

# ---------- VOICE: every line levelled to the same speech RMS, cleaned and given presence
# ---------- SFX helpers: library sample (trimmed to its first loud onset) or synth fallback
def lib(cat, i=0, dur=None, onset=True, skip=0.0):
    fs = sorted(glob.glob(f'{LIB}/{cat}/*'))
    if not fs: return None
    p = fs[i % len(fs)]; x = load(p, skip, None if dur is None else skip + dur + 2)
    if len(x) < SR * 0.05: return None
    if onset:
        e = np.abs(x).mean(1); thr = e.max() * 0.3; k = int(np.argmax(e > thr)); x = x[max(0, k - int(0.01 * SR)):]
    if dur: x = x[:int(dur * SR)]
    USED.append(os.path.relpath(p, LIB)); return x / (np.abs(x).max() + 1e-6)
def loop(cat, sec, i=0):                                        # bed: loop a sample to length with crossfades
    x = lib(cat, i, onset=False)
    if x is None or len(x) < SR: return None
    out = np.zeros((int(sec * SR), 2), np.float32); xf = int(0.5 * SR); p = 0
    while p < len(out):
        seg = x[:len(out) - p].copy(); w = np.ones(len(seg), np.float32); k = min(xf, len(seg) // 2)
        if k > 0: w[:k] = np.linspace(0, 1, k); w[-k:] = np.linspace(1, 0, k)
        out[p:p + len(seg)] += seg * w[:, None]; p += max(len(seg) - xf, 1)
    return out / (rms(out) / 0.1 + 1e-6)                        # beds normalised to RMS 0.1
def mono(x): return np.stack([x, x], 1).astype(np.float32)
def put(x, t, g=1.0, fi=0.005, fo=0.05):
    if x is None: return
    x = x.copy(); k = min(int(fi * SR), len(x))
    if k: x[:k] *= np.linspace(0, 1, k)[:, None]
    k = min(int(fo * SR), len(x))
    if k: x[-k:] *= np.linspace(1, 0, k)[:, None]
    s = int(t * SR); e = min(L, s + len(x)); SFX[s:e] += x[:e - s] * g
def env(n, a, d): t = np.arange(n) / SR; return (np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)).astype(np.float32)
def noise(sec, col='brown'):
    x = rng.standard_normal(int(sec * SR)).astype(np.float32)
    if col == 'brown': x = np.cumsum(x); x -= np.convolve(x, np.ones(2000) / 2000, 'same'); x /= np.abs(x).max() + 1e-6
    return x
def lp(x, f): return sosfilt(sos('lowpass', f), x, axis=0).astype(np.float32)
def hp(x, f): return sosfilt(sos('highpass', f), x, axis=0).astype(np.float32)
def sine(f, sec): return np.sin(2 * np.pi * f * np.arange(int(sec * SR)) / SR).astype(np.float32)
def either(x, fallback): return x if x is not None else fallback
def beat(t, g=0.9):
    for dt, gg, f in [(0, 1, 52), (0.22, 0.65, 46)]: put(mono(lp(sine(f, 0.3) * env(int(0.3 * SR), 0.004, 0.05), 140)), t + dt, g * gg)
def rotor(t0, sec, rate, g):
    tt = np.arange(int(sec * SR)) / SR; am = 0.55 + 0.45 * np.abs(np.sin(np.pi * rate * tt)) ** 3
    h = lib('helicopter', 0, onset=False);
    if h is not None and len(h) > SR: base = np.resize(h, (int(sec * SR), 2)) * 0.8
    else: base = mono(lp(noise(sec), 400)); base = base * am[:, None]
    put(base, t0, g, 0.05, 0.1)

# ---------- curated cue sheet (files in ../sfx_library, chosen by hand per moment)
def S(f, t, g=1.0, a=0.0, d=None, peak=None, pre=0.03, fi=0.005, fo=0.08, lpf=None, hpf=None, bed=False):
    """place library file f at time t. peak=(lo,hi): start at the loudest point inside that window of the file (minus pre)."""
    p = f'{LIB}/{f}'
    if peak:
        x = load(p, peak[0], peak[1]); e = np.convolve(np.abs(x).mean(1), np.ones(441) / 441, 'same'); a = peak[0] + max(0, np.argmax(e) / SR - pre)
    x = load(p, a, None if d is None else a + d)
    if len(x) == 0: print('MISSING', f); return
    if lpf: x = lp(x, lpf)
    if hpf: x = hp(x, hpf)
    x = x / (rms(x) / 0.1 + 1e-6) if bed else x / (np.abs(x).max() + 1e-6)
    USED.append(f); put(x.astype(np.float32), t, g, fi, fo)
def voice(path, a, b, t, g=1.0):
    x = load(path, a, b, 1); x = sosfilt(sos('highpass', 85, 4), x).astype(np.float32); x = peq(x, 3200, 3.0, 0.8); x = peq(x, 250, -2.0, 1.0)
    act = x[np.abs(x) > 0.02]; x = x * (0.12 / max(rms(act if len(act) > SR * 0.2 else x), 1e-4)) * g
    f = np.ones(len(x), np.float32); k = int(0.01 * SR); f[:k] = np.linspace(0, 1, k); f[-k:] = np.linspace(1, 0, k)
    s = int(t * SR); e = min(L, s + len(x)); VOX[s:e] += (x * f)[:e - s]
# narration + dialogue from the shot list tables
SL = open('../deliver/c7/shotlist.md').read()
for m in re.finditer(r"^\| (N\d+\w*) \| (n9|n10_ending) \| ([\d.]+)\D([\d.]+) \|[^|]*\| s(\d+) f(\d+)", SL, re.M):
    voice(f'{TTS}/{m[2]}.mp3', float(m[3]), float(m[4]), T(int(m[5]), int(m[6])))
for m in re.finditer(r"^\| (D\d+) \| `(lines/\w+\.mp3)` \|[^|]*\|[^|]*\|[^|]*\| s(\d+) f(\d+)", SL, re.M):
    voice(f'{LINES}/{m[2]}', None, None, T(int(m[3]), int(m[4])))
def Fz(p): fs = sorted(glob.glob(f'{LIB}/{p}*')); return os.path.relpath(fs[0], LIB) if fs else None
def B(p, s0, s1, g=0.4, a=0.0, lpf=None, fi=0.4, fo=0.4, f0=0, f1=None):      # bed from shot s0 (frame f0) to the start of shot s1 (or frame f1 of s1)
    f = Fz(p); t0 = T(s0, f0); t1 = T(s1, f1 or 0) if s1 <= 80 else DUR
    if f: S(f, t0, g, a=a, d=t1 - t0, fi=fi, fo=fo, bed=True, lpf=lpf)
def H(p, s, fr=0, g=0.8, peak=(0, 6), d=None, lpf=None, hpf=None, pre=0.02, a=0.0):  # hit at shot s frame fr
    f = Fz(p)
    if f: S(f, T(s, fr), g, a=a, d=d, peak=peak, pre=pre, lpf=lpf, hpf=hpf)
def thump(s, fr, g=0.6, hz=40): put(mono(sine(hz, 2.5) * env(int(2.5 * SR), 0.003, 0.5)), T(s, fr), g)
def burst(s, fr, sec, rate=11, g=0.5, lpf=None):                              # automatic fire: one sharp shot repeated
    f = Fz('gun/fs855655'); x = load(f'{LIB}/{f}', 0, 0.35)
    if lpf: x = lp(x, lpf)
    x = x / (np.abs(x).max() + 1e-6); USED.append(f)
    for k in range(int(sec * rate)): put(x * (0.75 + 0.25 * rng.random()), T(s, fr) + k / rate + rng.random() * 0.02, g)
UW = 700
# A s01-s16: storm, crater fire, distant alarm
B('rain/fs768870', 1, 17, 0.5, a=2); B('wind/fs518090', 1, 17, 0.35, a=5); B('fire/fs483323', 1, 17, 0.35, a=5); B('alarm/fs584287', 1, 4, 0.08, lpf=1200)
H('thunder/fs840628', 12, 0, 0.45, lpf=1800, d=5)
# B s17-s27: exosuit
B('rain/fs344721', 17, 28, 0.45); B('fire/fs483323', 17, 28, 0.25, a=40)
H('mech/fs813053', 17, 6, 0.7); H('mech/fs160718', 17, 14, 0.4, d=1.2); H('metal/fs726486', 18, 2, 0.9); thump(18, 2, 0.7)
H('mech/fs813054', 21, 0, 0.6); H('hydraulic/fs468094', 23, 0, 0.35, d=1.5); H('heartbeat/fs232481', 25, 0, 0.9, d=0.4, lpf=400)
H('metal/fs726486', 25, 12, 1.0); thump(25, 12, 0.8, 36); H('debris/fs132929', 26, 0, 0.7, d=3); H('impact/fs346694', 27, 10, 0.6)
# C s28-s34: 25 rifles, then under water: muffled pings, calm
B('rain/fs768870', 28, 31, 0.4, a=20); burst(28, 8, (START[31] - START[28] - 8) / FPS, 14, 0.45)
B('water/fs875512', 31, 35, 0.45, a=3, lpf=900); burst(31, 0, 1.2, 8, 0.25, lpf=UW)
for k in range(6): H('ui/fs571513', 31 + (k % 3), 10 + k * 12, 0.12, lpf=1500, d=0.6)
# D s35-s45: sea, boats, the whistle, Biscuit, squid
B('rain/fs768870', 35, 46, 0.4, a=40); B('wind/fs518090', 35, 46, 0.3, a=30); B('engine/fs507443', 35, 41, 0.3, a=2, lpf=2500)
H('crowd/fs480802', 36, 4, 0.35, d=2.5)
put(mono(sine(1850, 1.6) * np.minimum(1, np.linspace(0, 10, int(1.6 * SR))) * np.linspace(1, 0.6, int(1.6 * SR)) * 0.25), T(37, 18), 0.5)
put(mono(sine(55, 3.0) * env(int(3.0 * SR), 0.05, 1.2)), T(38, 0), 0.6); B('water/fs875512', 37, 39, 0.3, lpf=900)
H('creature/fs650592', 39, 6, 0.45, lpf=900, d=3); H('water/Monplaisir', 41, 8, 0.9, d=3); H('thunder/fs574412', 41, 14, 0.7, d=4)
H('water/Bathtub', 43, 4, 0.6, d=2); H('water/Monplaisir', 45, 30, 0.8, d=3)
# E s46-s50: chain, cages
B('rain/fs344721', 46, 51, 0.45); B('fire/fs483323', 46, 51, 0.2, a=60)
H('metal/Rusty_metal_door_clasp', 46, 6, 0.6); H('metal/Metal_cabinet', 47, 10, 0.6); H('metal/Door_handle', 48, 30, 0.45); H('metal/Rusty_metal', 48, 90, 0.5)
# F s51-s64: the ship pull
B('ship/fs883848', 51, 53, 0.3, lpf=700); H('mech/fs160718', 52, 6, 0.5, d=1.0); B('engine/fs438073', 53, 54, 0.5, lpf=1200)
H('water/Monplaisir', 54, 30, 0.7, d=2.5); B('water/fs875512', 55, 58, 0.4, lpf=800)
H('ship/fs452104', 56, 20, 0.4, lpf=900, d=3); H('heartbeat/fs232481', 57, 0, 0.9, d=0.3, lpf=400); H('metal/fs726486', 57, 8, 1.0, lpf=1500); thump(57, 8, 0.8, 34)
H('ship/fs452106', 58, 0, 0.6, d=2, lpf=1500); B('engine/fs438073', 58, 59, 0.5, lpf=1800)
B('ship/fs883848', 59, 60, 0.25, lpf=700); H('glass/fs730951', 59, 6, 0.35); H('glass/fs503000', 59, 24, 0.4, d=1.5)
B('engine/fs438073', 60, 61, 0.5, lpf=UW); B('water/fs875512', 60, 63, 0.35, lpf=900); H('rock/fs677716', 61, 10, 0.5, lpf=1200)
B('rain/fs768870', 63, 66, 0.35, a=60); B('engine/fs438073', 63, 64, 0.35, lpf=1500); H('ship/fs452106', 63, 20, 0.5, d=3, lpf=1500)
# G s65-s73: the guard
B('rain/fs768870', 65, 74, 0.4, a=80)
H('water/Bathtub', 65, 10, 0.45, d=2); burst(66, 6, (START[68] - START[66] - 6) / FPS, 11, 0.55)
H('ui/fs634325', 68, 50, 0.6, d=0.2); H('ui/fs634325', 68, 61, 0.6, d=0.2); H('ui/fs634325', 68, 72, 0.6, d=0.2); H('gun/fs561471', 68, 76, 0.4, d=0.8)
H('metal/fs669692', 72, 17, 0.6, d=1.8, lpf=2500)
# H s74-s80: the lab
H('door/fs512470', 74, 8, 0.6, d=2); H('metal/Door_handle', 74, 4, 0.4, d=1.5)
B('house/fs200979', 75, 80, 0.35); B('electric/fs222679', 75, 80, 0.12)
B('ship/fs452104', 80, 81, 0.35, lpf=900)
# ---------- duck SFX under the voice: -14 dB while speaking (30 ms attack, 350 ms release)
e = np.abs(VOX); w = int(0.03 * SR); e = np.convolve(e, np.ones(w) / w, 'same'); on = (e > 0.015).astype(np.float32)
g = np.empty_like(on); a_att = np.exp(-1 / (0.03 * SR)); a_rel = np.exp(-1 / (0.35 * SR)); acc = 0.0
g = lfilter([1 - a_rel], [1, -a_rel], on)                                         # smooth release
g = np.maximum(g, np.convolve(on, np.ones(int(0.03 * SR)) / (0.03 * SR), 'same'))  # fast attack
from scipy.ndimage import maximum_filter1d as _mx; g = np.maximum(g, lfilter([1 - np.exp(-1 / (0.12 * SR))], [1, -np.exp(-1 / (0.12 * SR))], _mx(on, int(0.6 * SR)))); gg = np.clip(g, 0, 1)[:, None];   # hold across word gaps
LOW = sosfilt(sos('lowpass', 160), sosfilt(sos('lowpass', 160), SFX, axis=0), axis=0).astype(np.float32); HI = SFX - LOW   # two-band duck (as c4)
SFX = (HI * (1 - (1 - 10 ** (-22 / 20)) * gg) + LOW * (1 - (1 - 10 ** (-30 / 20)) * gg)) * 0.7
# ---------- MUSIC stem (c7_music.py on the shared kit): RMS 0.1, ducked 24 dB under the voice (held across word gaps)
from scipy.ndimage import maximum_filter1d
MUS = c7_music.score(T, DUR, L, SR); MUS *= 0.1 / (rms(MUS[np.abs(MUS).max(1) > 1e-4]) + 1e-6)
gm = maximum_filter1d(on, int(0.8 * SR)); gm = lfilter([1 - np.exp(-1 / (0.12 * SR))], [1, -np.exp(-1 / (0.12 * SR))], gm)[:, None]
MUS = (MUS * (1 - (1 - 10 ** (-24 / 20)) * np.clip(gm, 0, 1)) * 0.7).astype(np.float32)
mix = SFX + MUS + VOX[:, None]
# fade out + simple lookahead peak limiter at -1 dBFS (no saturation on the voice)
end = int(DUR * SR); fo = int(0.8 * SR); mix[end - fo:end] *= np.linspace(1, 0, fo)[:, None]; mix = mix[:end]
pk = np.abs(mix).max(1); lim = 10 ** (-1 / 20); need = np.minimum(1, lim / np.maximum(pk, 1e-6))
la = int(0.005 * SR); need = -np.convolve(-np.r_[need, np.ones(la)], np.ones(la), 'valid')[:len(need)] if False else need
from scipy.ndimage import minimum_filter1d
need = minimum_filter1d(need, la * 2); gr = lfilter([1 - np.exp(-1 / (0.08 * SR))], [1, -np.exp(-1 / (0.08 * SR))], 1 - need); gr = np.maximum(1 - need, gr)
mix *= (1 - gr)[:, None]
mix.astype(np.float32).tofile(f'{OUT}/c7_mix.f32')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f'{OUT}/c7_mix.f32', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', str(SR), f'{OUT}/c7_mix.wav'], check=True)
VOX[:end].astype(np.float32).tofile(f'{OUT}/c7_vox.f32'); print('rms sfx', round(rms(SFX[:end]), 4), 'mus', round(rms(MUS[:end]), 4)); SFX[:end].astype(np.float32).tofile(f'{OUT}/c7_sfx.f32'); MUS[:end].astype(np.float32).tofile(f'{OUT}/c7_mus.f32')
open(f'{OUT}/c7_concat.txt', 'w').write(''.join(f"file '{os.path.abspath(SH)}/c7_s{i:02d}.mp4'\n" for i in range(1, 81)))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{OUT}/c7_concat.txt', '-i', f'{OUT}/c7_mix.wav', '-vf', 'scale=1280:720', '-c:v', 'libx264', '-crf', '26', '-preset', 'medium',
                '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', '../deliver/c7/c7_preview.mp4'], check=True)
print('duration', DUR, 'library samples used:', sorted(set(USED)))
