# Sound for lm01 (loyalty_meter chunk 1): voice from lines/, CC0 crowd beds from sfx_library/, synthesized ticks, alarm, boos,
# kiss-cam organ, chant thickening, stamp, rewind; ducking under the narrator; -14 LUFS. usage: python3 mix_lm01.py video.mp4 out.mp4
import sys, subprocess, numpy as np
SR = 48000; DUR = 32.2; N = int(DUR * SR) + SR
ROOT = '/home/user/possiblo'; L = f'{ROOT}/film/loyalty_meter/lines'; S = f'{ROOT}/sfx_library'
def load(p, ss=None, to=None):
    cmd = ['ffmpeg', '-v', 'error'] + (['-ss', str(ss)] if ss is not None else []) + (['-to', str(to)] if to is not None else []) + ['-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).copy()
db = lambda v: 10 ** (v / 20)
voice = np.zeros(N, np.float32); fx = np.zeros(N, np.float32); mus = np.zeros(N, np.float32)
def put(buf, x, at, g=0.0, fi=0.005, fo=0.02):
    x = x.copy(); a, b = int(fi * SR), int(fo * SR)
    if a: x[:a] *= np.linspace(0, 1, min(a, len(x)))[:len(x[:a])]
    if b: x[-b:] *= np.linspace(1, 0, min(b, len(x)))[-len(x[-b:]):]
    i = int(at * SR); j = min(N, i + len(x)); buf[i:j] += x[:j - i] * db(g)
t = lambda d: np.arange(int(d * SR)) / SR
def norm(x): return x / (np.abs(x).max() + 1e-9)
# ---- voice: n01 in two parts around the chant
put(voice, load(f'{L}/n01.mp3', 0, 10.009), 0.3)
put(voice, load(f'{L}/n01.mp3', 10.009), 13.7)
chant = load(f'{L}/crowd_01.mp3'); put(voice, chant, 10.45, -2)
# chant thickened into a crowd: delayed, pitch-shifted, filtered copies
for k, (dl, pitch, g) in enumerate([(0.03, 0.94, -6), (0.07, 1.06, -7), (0.11, 0.88, -8), (0.05, 1.12, -9), (0.14, 0.97, -8), (0.09, 0.82, -10)]):
    c = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{L}/crowd_01.mp3', '-af', f'asetrate={int(44100*pitch)},aresample={SR},lowpass=f=3500,aecho=0.6:0.5:40:0.3', '-ac', '1', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    put(fx, np.frombuffer(c, np.float32), 10.45 + dl, g)
# ---- beds: arena crowd (excited until the drop), then murmur; gym room tone
arena = load(f'{S}/arena/fs706497_Rogers_Arena_-_NHL_game_atmosphere.ogg', 5, 40)
bed = np.zeros(N, np.float32); bed[:min(N, len(arena))] = arena[:N]; env = np.ones(N, np.float32)
tt = np.arange(N) / SR; env *= np.interp(tt, [0, 0.4, 9.0, 9.3, 10.2, 13.6, 14.5, 26.85, 27.0, 29.2], [0, 1, 1, 0.35, 0.8, 0.9, 0.45, 0.45, 0, 0])
fx += bed * env * db(-14)
cheer = load(f'{S}/arena/fs829453_CRWDReac-SOCCER_Millerntor_Stadium_Crowd_Reaction_Excited_01.ogg'); put(fx, cheer[:int(3.5 * SR)], 3.85, -10, 0.05, 0.8)
gasp = load(f'{S}/arena/fs763993_CRWDReac_Crowd_Gasping_In_Surprise_Voiced_02_ShaneVincent_GS.ogg'); put(fx, gasp, 9.1, -6, 0.01, 0.3)
# ---- synthesized: digital tick, alarm, boos, organ, stamp, rewind
def tick(f=2200, d=0.05): x = t(d); return (np.sin(2 * np.pi * f * x) * np.exp(-x * 90) + 0.4 * np.sin(2 * np.pi * f * 1.5 * x) * np.exp(-x * 140)).astype(np.float32)
for at in [6.25, 8.2, 8.55, 9.05]: put(fx, tick(), at, -8)
for at in [6.27]: put(fx, tick(1650), at, -10)
a = t(1.2); alarm = (np.sign(np.sin(2 * np.pi * 220 * a)) * 0.5 + np.sin(2 * np.pi * 110 * a)) * (np.sin(2 * np.pi * 2.5 * a) > 0) * np.exp(-a * 1.2); put(fx, alarm.astype(np.float32), 9.05, -16)
rng = np.random.default_rng(3)
def boo(d, f0):
    n = rng.standard_normal(int(d * SR)).astype(np.float32); spec = np.fft.rfft(n); fr = np.fft.rfftfreq(len(n), 1 / SR)
    spec *= np.exp(-((fr - f0) / 90) ** 2) + 0.6 * np.exp(-((fr - f0 * 2.1) / 140) ** 2); x = np.fft.irfft(spec, len(n)).astype(np.float32); x = norm(x)
    e = np.minimum(1, t(d) / 0.25) * np.minimum(1, (d - t(d)) / 0.4); return x * e
for k in range(14): put(fx, boo(2.5 + rng.random() * 2.5, 180 + rng.random() * 160), 9.6 + rng.random() * 1.2, -14 - rng.random() * 5, 0.1, 0.4)
for k in range(10): put(fx, boo(2.0 + rng.random() * 2, 170 + rng.random() * 170), 13.5 + rng.random() * 9, -20 - rng.random() * 5, 0.2, 0.6)
shutter = load(f'{S}/ui/fs249750_Camera_shutter_in_Sony_A55.ogg')
for k in range(9): put(fx, shutter, 10.2 + rng.random() * 3.2, -18 - rng.random() * 6)
# kiss-cam organ jingle (3.85) and a soft festival pulse before the drop
def organ(f, d): x = t(d); return (np.sin(2 * np.pi * f * x) + 0.5 * np.sin(4 * np.pi * f * x) + 0.25 * np.sin(6 * np.pi * f * x)) * np.minimum(1, x / 0.01) * np.exp(-x * 1.5)
for i, (n, d) in enumerate([(523.25, 0.18), (659.25, 0.18), (783.99, 0.18), (1046.5, 0.5)]): put(fx, organ(n, d).astype(np.float32) * 0.5, 3.88 + i * 0.17, -12)
beat = np.zeros(N, np.float32)
for i, bt in enumerate(np.arange(0.2, 9.0, 0.5)):
    x = t(0.25); kick = np.sin(2 * np.pi * (55 + 90 * np.exp(-x * 30)) * x) * np.exp(-x * 14); put(mus, kick.astype(np.float32), bt, -14)
    if i % 2: put(mus, (rng.standard_normal(len(t(0.06))) * np.exp(-t(0.06) * 60)).astype(np.float32), bt, -26)
for bar, ch in enumerate([[261.6, 329.6, 392.0], [220.0, 261.6, 329.6], [174.6, 220.0, 261.6], [196.0, 246.9, 293.7]] * 2):
    x = t(1.0); pad = sum(np.sin(2 * np.pi * f * x) for f in ch) / 3 * np.minimum(1, x / 0.05) * np.exp(-x * 0.8); put(mus, pad.astype(np.float32), 0.2 + bar * 1.0, -22)
# after the drop: a low tense drone with a slow heartbeat, building to the freeze
x = t(17.6); drone = (np.sin(2 * np.pi * 55 * x) + 0.6 * np.sin(2 * np.pi * 82.4 * x) + 0.3 * np.sin(2 * np.pi * 110.3 * x)) * np.minimum(1, x / 2) * (0.6 + 0.4 * x / 17.6); put(mus, drone.astype(np.float32) * 0.5, 9.2, -20, 0.5, 0.05)
for bt in np.arange(13.8, 26.8, 0.95): xx = t(0.3); hb = np.sin(2 * np.pi * 48 * xx) * np.exp(-xx * 18); put(mus, hb.astype(np.float32), bt, -15); put(mus, hb.astype(np.float32), bt + 0.22, -19)
# freeze: everything cuts; the stamp thump + ring
x = t(1.6); stamp = (np.sin(2 * np.pi * (45 + 60 * np.exp(-x * 20)) * x) * np.exp(-x * 6) + 0.3 * rng.standard_normal(len(x)) * np.exp(-x * 30)).astype(np.float32); put(fx, stamp, 26.95, -4)
x = t(2.2); ring = (np.sin(2 * np.pi * 880 * x) * 0.3 + np.sin(2 * np.pi * 1320 * x) * 0.15) * np.exp(-x * 1.8)
# rewind: a tape warble, then the PLAY clunk and a cold kitchen tone
x = t(1.0); warb = np.sin(2 * np.pi * np.cumsum(900 + 700 * np.sin(2 * np.pi * 7 * x)) / SR) * 0.4 + 0.25 * rng.standard_normal(len(x)) * (0.5 + 0.5 * np.sin(2 * np.pi * 13 * x)); put(fx, warb.astype(np.float32), 29.18, -14, 0.02, 0.05)
put(fx, tick(400, 0.12) * 2, 30.18, -10)
kettle = load(f'{S}/room/fs205173_QUIET_CLASSROOM_ROOMTONE_02.wav.ogg', 0, 2.1); put(fx, kettle, 30.18, -12, 0.2, 0.3)
# freeze: music and beds stop; only the stamp and its ring
mus[tt > 26.9] = 0; fx_c = fx * np.where((tt > 26.9) & (tt < 29.18), 0.0, 1.0).astype(np.float32)
put(fx_c, stamp, 26.95, -4); put(fx_c, ring.astype(np.float32), 26.95, -18)
# ducking under the voice
ve = np.sqrt(np.convolve(voice ** 2, np.ones(int(0.05 * SR)) / int(0.05 * SR), 'same')); duck = 1 - 0.55 * np.clip(ve / (ve.max() * 0.25), 0, 1)
mix = voice * db(0) + fx_c * duck + mus * duck
mix = mix[:int(DUR * SR)]
mix.astype(np.float32).tofile('/tmp/claude-0/s/674724914878/scratchpad/lm01_mix.f32')
vid, out = sys.argv[1], sys.argv[2]
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', vid, '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '/tmp/claude-0/s/674724914878/scratchpad/lm01_mix.f32',
  '-filter_complex', '[1:a]alimiter=limit=0.9,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', out], check=True)
print('mixed ->', out)
