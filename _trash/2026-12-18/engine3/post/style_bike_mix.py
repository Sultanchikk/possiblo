# Style test 2 mix + encode: street bed, push-up breaths on the way up, counter ticks, freewheel clicks that follow the wheel speed, whooshes.
# usage (from engine3/): python3 post/style_bike_mix.py out/bk ../../look_test/34_otzhimaniya_velik.mp4
import sys, glob, subprocess, numpy as np
from scipy.signal import sosfilt, butter
SR, FPS = 44100, 30; LIB = '../sfx_library'; src, dst = sys.argv[1], sys.argv[2]
N = len(glob.glob(f'{src}/f_*.png')); DUR = N / FPS; L = int(DUR * SR); rng = np.random.default_rng(3)
REPS, CUTS, T_GO, VMAX, RAMP = [0.25, 1.3, 2.35], [4.0, 6.6], 5.25, 5.2, 1.6     # = scenes/style_bike.js
def load(p, a=0, d=None, ch=2):
    cmd = ['ffmpeg', '-v', 'error', '-ss', str(a)] + (['-t', str(d)] if d else []) + ['-i', p, '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).copy().reshape(-1, ch)
def rms(x): return float(np.sqrt(np.mean(x ** 2)) + 1e-9)
def fade(x, fi, fo):
    x = x.copy(); a, b = int(fi * SR), int(fo * SR)
    if a: x[:a] *= np.linspace(0, 1, a)[:, None]
    if b: x[len(x) - b:] *= np.linspace(1, 0, b)[:, None]
    return x
OUT = np.zeros((L, 2), np.float32)
def put(x, t, g):
    s = int(t * SR); e = min(L, s + len(x)); OUT[s:e] += x[:e - s] * g
bed = load(f'{LIB}/nature/fs546794_city_morning_with_birds_and_traffic.ogg', 30, DUR + 0.1); bed = sosfilt(butter(2, 2500, 'lowpass', fs=SR, output='sos'), bed, axis=0)
put(fade(bed / rms(bed) * 0.05, 0.5, 0.8), 0, 1.0)
BR = f'{LIB}/crowd/fs844843_Rhythmic_Workout_Breathing_Male_Push_Up_Effort_192_kHz_Jeckl.ogg'
for r, a in zip(REPS, [6.36, 7.8, 9.29]):                                     # effort breath as he pushes up
    b = load(BR, a, 0.7); put(fade(b / np.abs(b).max(), 0.01, 0.25), r + 0.5, 0.55)
tick = load(f'{LIB}/ui/fs634325_Click_mouse_movements.ogg', 0, 0.08)
for r in REPS: put(fade(tick / (np.abs(tick).max() + 1e-6), 0.002, 0.03), r + 0.92, 0.18)   # counter pop
# freewheel / chain: a soft click per sprocket tooth, rate follows the wheel speed (silent before T_GO)
t = np.arange(L) / SR; u = np.clip(t - T_GO, 0, None); v = np.where(u < RAMP, VMAX * u / RAMP, VMAX); v[t < CUTS[0]] = 0
ph = np.cumsum(v / (2 * np.pi * 0.34) * 18 / SR); clicks = np.diff(np.floor(ph), prepend=0) > 0
cl = np.zeros(L, np.float32); idx = np.where(clicks)[0]; k = np.exp(-np.arange(int(0.006 * SR)) / (0.0015 * SR)).astype(np.float32)
for i in idx: n = min(len(k), L - i); cl[i:i + n] += k[:n] * rng.standard_normal(n).astype(np.float32)
cl = sosfilt(butter(2, [1800, 7000], 'bandpass', fs=SR, output='sos'), cl).astype(np.float32); cl /= np.abs(cl).max() + 1e-6
put(np.stack([cl, cl], 1) * np.clip(v / VMAX, 0.3, 1)[:, None], 0, 0.12)
wh = load(f'{LIB}/whoosh/fs812689_Sound_Design_Elements_Whoosh_SFX_052.ogg'); wh = wh / np.abs(wh).max()
put(fade(wh, 0.02, 0.3), T_GO + 0.2, 0.18); put(fade(wh, 0.02, 0.4), 9.7, 0.3)        # push off; rides out of frame
mix = OUT * np.minimum(1, 0.89 / max(np.abs(OUT).max(), 1e-6))
mix.astype(np.float32).tofile(f'{src}_mix.f32')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f'{src}_mix.f32', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(SR), f'{src}_mix.wav'], check=True)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-framerate', str(FPS), '-i', f'{src}/f_%05d.png', '-i', f'{src}_mix.wav', '-c:v', 'libx264', '-crf', '16', '-pix_fmt', 'yuv420p',
                '-c:a', 'aac', '-b:a', '192k', '-shortest', dst], check=True)
print('ok', dst, f'{DUR:.2f}s')
