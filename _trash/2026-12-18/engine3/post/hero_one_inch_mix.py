# Mix + encode the hero-moment test (scenes/hero_one_inch.js).
# usage (from engine3/): python3 post/hero_one_inch_mix.py out/hero <out.mp4>
# Sound design: crowd roar hard-cut to silence (the freeze), a slow single heartbeat, the narrator, a low pulse;
# at the snap a whoosh as the glove misses and the crowd roars back.
import sys, subprocess, numpy as np
SR, FPS = 48000, 30
frames, out = sys.argv[1], sys.argv[2]
LIB, LINES = '../sfx_library', '../film/blindfold_boxing/lines'
N = 171; T = N / FPS; mix = np.zeros(int(T * SR) + SR, np.float32)

def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).copy()
def place(x, t, gain=1.0, fade_in=0.0, fade_out=0.0):
    x = x * gain; n = len(x)
    if fade_in: k = min(n, int(fade_in * SR)); x[:k] *= np.linspace(0, 1, k)
    if fade_out: k = min(n, int(fade_out * SR)); x[-k:] *= np.linspace(1, 0, k)
    i = int(t * SR); j = min(len(mix), i + n); mix[i:j] += x[:j - i]
def seg(x, a, b): return x[int(a * SR):int(b * SR)]
def db(v): return 10 ** (v / 20)

# heartbeat: find the loudest thump in the clip and reuse it
hb = load(f'{LIB}/heartbeat/fs232481_RWHeart.wav.ogg'); env = np.convolve(np.abs(hb), np.ones(480) / 480, 'same'); pk = int(np.argmax(env))
beat = hb[max(0, pk - int(0.12 * SR)):pk + int(0.45 * SR)].copy(); beat /= np.abs(beat).max() + 1e-9
crowd = load(f'{LIB}/crowd/fs480802_R15-70-Males_Shouting.wav.ogg'); crowd /= np.abs(crowd).max() + 1e-9
whoosh = load(f'{LIB}/whoosh/fs812666_Sound_Design_Elements_Whoosh_SFX_031.ogg'); whoosh /= np.abs(whoosh).max() + 1e-9
n01 = load(f'{LINES}/n01.mp3')

place(seg(crowd, 2.0, 2.25), 0.0, db(-8), fade_out=0.02)                  # roar ... hard cut: the freeze
for t in (0.55, 1.7, 2.85, 4.0): place(beat, t, db(-6))                    # one slow heartbeat
low = np.sin(2 * np.pi * 42 * np.arange(int(4.3 * SR)) / SR).astype(np.float32) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.9 * np.arange(int(4.3 * SR)) / SR)).astype(np.float32)
place(low, 0.25, db(-24), fade_in=0.8, fade_out=0.3)                       # sub pulse under the freeze
place(seg(n01, 0.0, 0.78), 0.3, db(0))                                      # "One inch."
place(seg(n01, 0.9, 4.1), 1.2, db(0))                                       # "That is how far Dex's glove is from your nose."
pw = int(np.argmax(np.convolve(np.abs(whoosh), np.ones(2400), 'same')))     # whoosh peak lands on the snap
place(whoosh[max(0, pw - int(0.18 * SR)):], 4.5 - 0.18 + 0.05, db(-3), fade_out=0.3)
place(seg(crowd, 3.0, 5.4), 4.58, db(-6), fade_in=0.03, fade_out=0.6)      # the crowd roars back

wav = out + '.wav'; raw = np.clip(mix[:int(T * SR)], -1, 1).tobytes()
# two-step loudness: measure, then gain + true-peak limiter to land on -14 LUFS (loudnorm alone undershoots on short clips)
m = subprocess.run(['ffmpeg', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', 'ebur128', '-f', 'null', '-'], input=raw, capture_output=True).stderr.decode()
I = float([l for l in m.splitlines() if l.strip().startswith('I:')][-1].split()[1])
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'volume={-14 - I:.2f}dB,alimiter=limit=0.89:level=false', wav], input=raw, check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-i', f'{frames}/f_%05d.png', '-i', wav, '-c:v', 'libx264', '-crf', '16', '-pix_fmt', 'yuv420p',
                '-c:a', 'aac', '-b:a', '192k', '-shortest', out], check=True)
subprocess.run(['rm', wav]); print('wrote', out)
