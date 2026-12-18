# Style test mix + encode: voice on top (levelled, presence EQ), street bed, hand-picked cues, ducking, -14 LUFS.
# usage (from engine3/): python3 post/style_acting_mix.py out/sa ../../look_test/32_animaciya_test.mp4
import sys, glob, subprocess, numpy as np
from scipy.signal import sosfilt, butter
SR, FPS = 44100, 30; LIB = '../sfx_library'; src, dst = sys.argv[1], sys.argv[2]
N = len(glob.glob(f'{src}/f_*.png')); DUR = N / FPS; L = int(DUR * SR)
T_LINE = 4.4   # = T_LINE in scenes/style_acting.js
def load(p, a=0, d=None, ch=2):
    cmd = ['ffmpeg', '-v', 'error', '-ss', str(a)] + (['-t', str(d)] if d else []) + ['-i', p, '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-']
    x = np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).copy(); return x.reshape(-1, ch)
def rms(x): return float(np.sqrt(np.mean(x ** 2)) + 1e-9)
def fade(x, fi, fo): x = x.copy(); a, b = int(fi * SR), int(fo * SR); x[:a] *= np.linspace(0, 1, a)[:, None] if a else 1; x[len(x) - b:] *= np.linspace(1, 0, b)[:, None] if b else 1; return x
def put(buf, x, t, g):
    s = int(t * SR); e = min(L, s + len(x)); buf[s:e] += x[:e - s] * g
VOX = np.zeros((L, 2), np.float32); SFX = np.zeros((L, 2), np.float32)
v = load('../film/lines/kirito_03.mp3', ch=1)[:, 0]; v = sosfilt(butter(4, 85, 'highpass', fs=SR, output='sos'), v)
v = v * (0.12 / rms(v[np.abs(v) > 0.02])); put(VOX, np.stack([v, v], 1).astype(np.float32), T_LINE, 1.0)
bed = load(f'{LIB}/nature/fs546794_city_morning_with_birds_and_traffic.ogg', 20, DUR + 0.1); bed = sosfilt(butter(2, 2500, 'lowpass', fs=SR, output='sos'), bed, axis=0)
put(SFX, fade(bed / rms(bed) * 0.05, 0.6, 0.8), 0, 1.0)                                                              # quiet evening street
wh = load(f'{LIB}/whoosh/fs394181_ARCHERY_flyby_2.wav.ogg'); put(SFX, fade(wh / np.abs(wh).max(), 0.005, 0.1), 6.78, 0.22)   # fist swing
ch = load(f'{LIB}/ui/fs879801_Celesta_Chime_Descending.ogg'); put(SFX, fade(ch / np.abs(ch).max(), 0.002, 0.4), 7.0, 0.3)       # ring + sparkles
# duck the bed/cues -12 dB under the voice
e = np.convolve(np.abs(VOX[:, 0]), np.ones(1323) / 1323, 'same'); on = (e > 0.01).astype(np.float32)
g = np.convolve(on, np.ones(int(0.35 * SR)) / (0.35 * SR), 'same'); duck = 1 - (1 - 10 ** (-12 / 20)) * np.clip(g * 2, 0, 1)
mix = SFX * duck[:, None] + VOX; mix *= np.minimum(1, 0.89 / max(np.abs(mix).max(), 1e-6))
mix.astype(np.float32).tofile(f'{src}_mix.f32')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f'{src}_mix.f32', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(SR), f'{src}_mix.wav'], check=True)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-framerate', str(FPS), '-i', f'{src}/f_%05d.png', '-i', f'{src}_mix.wav', '-c:v', 'libx264', '-crf', '16', '-pix_fmt', 'yuv420p',
                '-c:a', 'aac', '-b:a', '192k', '-shortest', dst], check=True)
print('ok', dst, f'{DUR:.2f}s')
