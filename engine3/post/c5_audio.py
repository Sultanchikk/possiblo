#!/usr/bin/env python3
# Chunk 5 audio (copied from hook_audio.py): VOICE stem from post/c5_timeline.py cues (narration + dialogue, levelled, presence EQ),
# SFX cue sheet from ../sfx_library, SFX ducked 14 dB under the voice, peak limit, loudness -16 LUFS.
# Muxes onto out/c5_video.mp4 (built by post/c5_post.py) -> ../deliver/c5/c5_full.mp4 (1080p) and ../deliver/c5/c5_preview.mp4 (720p, crf 26).
# usage (from engine3/): python3 post/c5_audio.py
import os, sys, glob, subprocess, numpy as np
from scipy.signal import lfilter, butter, sosfilt
from scipy.ndimage import maximum_filter1d
import c5_music
sys.path.insert(0, 'post'); import c5_timeline as TL
OUT = 'out'; FPS = 30; SR = 44100; LIB = '../sfx_library'
SH, TOTAL = TL.timeline(); DUR = TOTAL; L = int((DUR + 0.5) * SR); rng = np.random.default_rng(5)
VOX = np.zeros(L, np.float32); SFX = np.zeros((L, 2), np.float32); USED = []
def T(n, f=0): return (SH[n - 1]['f0'] + f) / FPS
def D(n): return SH[n - 1]['frames'] / FPS
def load(path, a=None, b=None, ch=2):
    cmd = ['ffmpeg', '-v', 'error'] + (['-ss', str(a)] if a is not None else []) + (['-to', str(b)] if b is not None else []) + ['-i', path, '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-']
    x = np.frombuffer(subprocess.run(cmd, capture_output=True).stdout, np.float32).copy(); return x.reshape(-1, ch) if ch > 1 else x
def sos(kind, f, order=2): return butter(order, f, kind, fs=SR, output='sos')
def peq(x, f0, g_db, q=1.0):                                   # RBJ peaking EQ
    A = 10 ** (g_db / 40); w = 2 * np.pi * f0 / SR; al = np.sin(w) / (2 * q)
    b = [1 + al * A, -2 * np.cos(w), 1 - al * A]; a = [1 + al / A, -2 * np.cos(w), 1 - al / A]; return lfilter(np.array(b) / a[0], np.array(a) / a[0], x, axis=0).astype(np.float32)
def rms(x): return float(np.sqrt(np.mean(np.square(x)) + 1e-12))

# ---------- VOICE: every line levelled to the same speech RMS, cleaned and given presence
def voice(path, a, b, t, g=1.0):
    x = load(path, a, b, 1); x = sosfilt(sos('highpass', 85, 4), x).astype(np.float32); x = peq(x, 3200, 3.0, 0.8); x = peq(x, 250, -2.0, 1.0)
    act = x[np.abs(x) > 0.02]; x = x * (0.12 / max(rms(act if len(act) > SR * 0.2 else x), 1e-4)) * g      # speech RMS -18 dBFS
    f = np.ones(len(x), np.float32); k = int(0.01 * SR); f[:k] = np.linspace(0, 1, k); f[-k:] = np.linspace(1, 0, k)
    s = int(t * SR); e = min(L, s + len(x)); VOX[s:e] += (x * f)[:e - s]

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


for s in SH:
    for vid, t in s['vo']:
        p, a, b, _ = TL.VOICE[vid]; voice('../' + p, a, b, t)

def S(f, t, g=1.0, a=0.0, d=None, peak=None, pre=0.03, fi=0.005, fo=0.08, lpf=None, hpf=None, bed=False):
    """place library file f at time t. peak=(lo,hi): start at the loudest point inside that window of the file (minus pre)."""
    p = f'{LIB}/{f}'
    if peak:
        x = load(p, peak[0], peak[1])
        if len(x) < 500: print('peak window empty, using start:', f, peak); x = load(p, 0, peak[1] - peak[0]); peak = (0, peak[1] - peak[0])
        e = np.convolve(np.abs(x).mean(1), np.ones(441) / 441, 'same'); a = peak[0] + max(0, np.argmax(e) / SR - pre)
    x = load(p, a, None if d is None else a + d)
    if len(x) == 0: print('MISSING', f); return
    if lpf: x = lp(x, lpf)
    if hpf: x = hp(x, hpf)
    x = x / (rms(x) / 0.1 + 1e-6) if bed else x / (np.abs(x).max() + 1e-6)
    USED.append(f); put(x.astype(np.float32), t, g, fi, fo)
UW = 700
def bed(f, t0, t1, g, a=0.0, lpf=None, hpf=None, fi=0.3, fo=0.3): S(f, t0, g, a=a, d=t1 - t0, fi=fi, fo=fo, bed=True, lpf=lpf, hpf=hpf)
def drum(t, g=0.9, lpf=None): S('drum/fs99742_ADRUM10.wav.ogg', t, g, peak=(0, 1.5), pre=0.01, d=1.2, lpf=lpf)
# ---- A. flashback (s01-s06): muffled water, drone whine, sonar, a shout under water, bubbles
bed('water/fs875512_Ambient_Deep_Bubbly_Rumble_Loop.ogg', 0, T(7), 0.25, a=3, lpf=900)
bed('drone/fs822500_Drone_taking_off_and_landing.ogg', T(1), T(5), 0.2, a=4, lpf=1400, hpf=150)
S('sonar/fs653896_Submarine_sonar_ping.ogg', T(1, 10), 0.3, peak=(0, 3.7), pre=0.02, lpf=2500)
S('hydraulic/fs468094_Hydraulic_press.wav.ogg', T(3, 6), 0.55, peak=(0, 4), pre=0.05, d=0.8, lpf=1800)          # the claw closes
S('crowd/fs480802_R15-70-Males_Shouting.wav.ogg', T(4, 8), 0.25, peak=(0, 6), pre=0.05, d=1.2, lpf=500)        # muffled shout
S('water/fs493077_12_Stream_Muddy_Current_Dark_Trickling_Drips_Flowing_Underwa.ogg', T(5), 0.12, a=2, d=D(5) + D(6), bed=True, lpf=1200)
# ---- B. montage: one drum per cut, water thump, footfalls, rush; shipyard rain, welding, crane hum, hull groan, splash
for n in (7, 8, 9): drum(T(n), 0.14)
S('impact/Dull_thud.ogg', T(7, 6), 0.2, peak=(0, 2), pre=0.01, lpf=600)
for k in range(3): S('impact/fs435837_Footstep_Small-Shells-Stones-Steps-Impacts-Scrapes_02_Mono_9.ogg', T(8, 4 + k * 8), 0.25, peak=(0, 1), lpf=700)
S('whoosh/fs812689_Sound_Design_Elements_Whoosh_SFX_052.ogg', T(9), 0.3, peak=(0, 2.5), pre=0.5, lpf=UW * 2)
drum(T(10), 0.14)
bed('rain/fs768870_heavy_rain_outside.ogg', T(10), T(13), 0.12, a=4)
bed('electric/fs87976_electric.wav.ogg', T(10), T(12), 0.06, a=0, hpf=800)
S('electric/fs222679_AC-buzz_02.ogg', T(11), 0.08, a=0, d=D(11), fi=0.05, fo=0.2, hpf=1200)                # arc crackle, close
bed('ship/fs883848_Spaceship_Engine_Room_Loop.ogg', T(10), T(13), 0.15, a=5, lpf=300)                        # crane hum
S('ship/fs452104_wood_creaks_deep_door_or_ship_hull_close_slow.flac.ogg', T(12), 0.3, peak=(10, 40), pre=0.3, d=1.6, lpf=900)
S('water/Monplaisir_-_16_-_Splash_of_crash_of_smash_of_dash.ogg', T(12, 30), 0.25, peak=(0, 4), pre=0.05, d=2.0)
# ---- C-E. the cave: drips + lamp crackle beds, quiet murmur; it all cuts to silence when Kai surfaces
bed('water/fs464251_Synthetic_Cave_Drips.wav.ogg', T(13), T(37), 0.25)
bed('fire/fs734665_Candle_oil_lamps_-_Lighting.ogg', T(13), T(14), 0.2, a=2)
put(np.stack([lp(noise(D(13) + 0.3), 500)] * 2, 1) * 0.06, T(13), 1.0, 0.3, 0.05)                             # murmur bed (filtered noise)
S('water/Bathtub_water_splashes.ogg', T(14, 2), 0.8, peak=(0, 3), pre=0.03, d=1.4)
put(mono(hp(lp(noise(0.4, 'white'), 2500), 500) * env(int(0.4 * SR), 0.02, 0.15)), T(14, 14), 0.35)          # gasp (breath noise)
S('water/fs792927_Fine_Water_Drop.ogg', T(15, 14), 0.2, hpf=1500)
for n in (17, 19, 21): S('rock/fs144161_Gravel_Pit.wav.ogg', T(n, 2), 0.18, a=3, d=D(n) * (0.8 if n == 21 else 1) - 0.1, fi=0.05, fo=0.1, hpf=1500, bed=True)
bed('fire/fs734665_Candle_oil_lamps_-_Lighting.ogg', T(23), T(29), 0.25, a=4)
S('water/fs792927_Fine_Water_Drop.ogg', T(28, 20), 0.3, hpf=1500)
S('water/fs574546_Waves_ocean_med_good_distinction_between_cu_Saint_John_19092.ogg', T(31), 0.15, a=2, d=D(31), bed=True, lpf=900)   # lapping
for k in range(4): S('impact/fs435837_Footstep_Small-Shells-Stones-Steps-Impacts-Scrapes_02_Mono_9.ogg', T(34, 36 + k * 7), 0.3, peak=(0, 1), lpf=1500)
put(mono(hp(lp(noise(1.0, 'white'), 1800), 300) * env(int(1.0 * SR), 0.4, 0.4)), T(36, 6), 0.25)             # his breath in
# ---- F. silent scene: splash, rush + swish under water, hollow bone drum, slow, fading
S('water/fs666549_Ice_Splash_5.ogg' if os.path.exists(f'{LIB}/water/fs666549_Ice_Splash_5.ogg') else 'water/Bathtub_water_splashes.ogg', T(37, 23), 0.8, peak=(0, 2), pre=0.03)
bed('water/fs875512_Ambient_Deep_Bubbly_Rumble_Loop.ogg', T(38), T(39), 0.5, a=8, lpf=UW)
S('whoosh/fs812685_Sound_Design_Elements_Whoosh_SFX_048.ogg', T(38, 8), 0.6, peak=(0, 2.4), pre=0.6, lpf=UW * 2)
dt = [T(39, 20), T(40, 10), T(40, 50), T(42, 10), T(43, 0), T(43, 40)]
for k, t in enumerate(dt): drum(t, 0.95 * (1 - k / len(dt)) + 0.1, lpf=500)
S('ship/fs452106_wood_creaks_deep_door_or_ship_hull_quicker2.flac.ogg', T(40, 5), 0.25, peak=(0, 18), pre=0.1, d=1.5, hpf=900)   # rope creak
S('ship/fs452106_wood_creaks_deep_door_or_ship_hull_quicker2.flac.ogg', T(41, 2), 0.35, peak=(20, 40), pre=0.05, d=0.8, hpf=1200)
bed('water/fs875512_Ambient_Deep_Bubbly_Rumble_Loop.ogg', T(43), T(44), 0.35, a=20, lpf=UW)
bed('water/fs464251_Synthetic_Cave_Drips.wav.ogg', T(44), T(53), 0.14, a=10)
# ---- G. next night: splash + breath, drips; the drop (s53: only one heartbeat); stone plop under water
S('water/Bathtub_water_splashes.ogg', T(45, 4), 0.6, peak=(0, 3), pre=0.03, d=1.2)
put(mono(hp(lp(noise(0.6, 'white'), 2500), 400) * env(int(0.6 * SR), 0.05, 0.25)), T(45, 16), 0.3)
for n, f in ((46, 6), (47, 30), (49, 10), (55, 40), (55, 90)): S('water/fs792927_Fine_Water_Drop.ogg', T(n, f), 0.3, hpf=1500)
S('water/Bathtub_water_splashes.ogg', T(50, 10), 0.3, peak=(3, 6), pre=0.03, d=0.8)
S('heartbeat/fs232481_RWHeart.wav.ogg', T(53, 18), 1.0, a=0, d=0.8, lpf=400)
S('impact/fs369981_Stone_dropping_to_ground_northern87.ogg', T(54, 24), 0.5, peak=(0, 2), pre=0.01, lpf=500)
bed('water/fs875512_Ambient_Deep_Bubbly_Rumble_Loop.ogg', T(54), T(55), 0.4, a=12, lpf=UW)
bed('fire/fs734665_Candle_oil_lamps_-_Lighting.ogg', T(56), T(58) + D(58) * 0.5, 0.22, a=6, fo=1.2)
# the drop: during s53 everything except the heartbeat goes out (applied to the SFX stem before the mix)
a, b = int(T(53) * SR), int(T(54) * SR); hb = SFX[a:b].copy(); SFX[a:b] = 0
x = load(f'{LIB}/heartbeat/fs232481_RWHeart.wav.ogg', 0, 0.8); x = lp(x, 400) / (np.abs(x).max() + 1e-6); s0 = int(T(53, 18) * SR); SFX[s0:s0 + len(x)] += x[:max(0, min(len(x), L - s0))]

# ---------- duck SFX under the voice: -14 dB while speaking (30 ms attack, 350 ms release)
e = np.abs(VOX); w = int(0.03 * SR); e = np.convolve(e, np.ones(w) / w, 'same'); on = (e > 0.015).astype(np.float32)
g = np.empty_like(on); a_att = np.exp(-1 / (0.03 * SR)); a_rel = np.exp(-1 / (0.35 * SR)); acc = 0.0
g = lfilter([1 - a_rel], [1, -a_rel], on)                                         # smooth release
g = np.maximum(g, np.convolve(on, np.ones(int(0.03 * SR)) / (0.03 * SR), 'same'))  # fast attack
depth = np.full(len(g), 14.0, np.float32); depth[int(T(7) * SR):int(T(13) * SR)] = 20.0   # the montage beds (rain, arc, crane, drums) sit under the voice harder
duck = 1 - (1 - 10 ** (-depth / 20)) * np.clip(g, 0, 1)
SFX *= (duck * 0.7)[:, None]
SFX.astype(np.float32).tofile(f'{OUT}/c5_sfx.f32')
MUS = c5_music.score(T, D, L, SR); MUS *= 0.1 / (rms(MUS[np.abs(MUS).max(1) > 1e-4]) + 1e-6)   # synthesised score, own stem
gm = maximum_filter1d(on, int(0.8 * SR)); gm = lfilter([1 - np.exp(-1 / (0.12 * SR))], [1, -np.exp(-1 / (0.12 * SR))], gm)[:, None]   # hold across word gaps
MUS = MUS * (1 - (1 - 10 ** (-24 / 20)) * np.clip(gm, 0, 1)) * 0.4                 # music ducks 24 dB under the voice
a, b = int((T(53) - 0.8) * SR), int(T(54) * SR); MUS[a - int(0.4 * SR):a] *= np.linspace(1, 0, int(0.4 * SR))[:, None]; MUS[a:b] = 0   # the drop: silence before and during s53
MUS.astype(np.float32).tofile(f'{OUT}/c5_mus.f32')
mix = SFX + MUS + VOX[:, None]
# fade out + simple lookahead peak limiter at -1 dBFS (no saturation on the voice)
end = int(DUR * SR); fo = int(0.8 * SR); mix[end - fo:end] *= np.linspace(1, 0, fo)[:, None]; mix = mix[:end]
pk = np.abs(mix).max(1); lim = 10 ** (-1 / 20); need = np.minimum(1, lim / np.maximum(pk, 1e-6))
la = int(0.005 * SR); need = -np.convolve(-np.r_[need, np.ones(la)], np.ones(la), 'valid')[:len(need)] if False else need
from scipy.ndimage import minimum_filter1d
need = minimum_filter1d(need, la * 2); gr = lfilter([1 - np.exp(-1 / (0.08 * SR))], [1, -np.exp(-1 / (0.08 * SR))], 1 - need); gr = np.maximum(1 - need, gr)
mix *= (1 - gr)[:, None]
os.makedirs('../deliver/c5', exist_ok=True)
mix.astype(np.float32).tofile(f'{OUT}/c5_mix.f32')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f'{OUT}/c5_mix.f32', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', str(SR), f'{OUT}/c5_mix.wav'], check=True)
VOX[:end].astype(np.float32).tofile(f'{OUT}/c5_vox.f32')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f'{OUT}/c5_video.mp4', '-i', f'{OUT}/c5_mix.wav', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', f'{OUT}/c5_full.mp4'], check=True)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f'{OUT}/c5_full.mp4', '-vf', 'scale=1280:720', '-c:v', 'libx264', '-crf', '26', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '../deliver/c5/c5_preview.mp4'], check=True)
print('library samples used:', sorted(set(USED)))
