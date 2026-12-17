"""Sound mix for monk_crush chunk c06 (grandpa's house: the photo, the beads, the map, the vow, the nine-second record; then the thousand
steps): voices from shots/c06.yml, CC0 / already-generated SFX from sfx_library/ (no new ElevenLabs spend), small synthesised cues (snips,
wind chimes, ring click, sandal tap, paper taps, clock ticks, the ting, crow caws, odometer ticks, the cable hum) and the music cue of
BIBLE §7 `temple_calm` (the c01 shakuhachi bed, a gentler stretch for the house, the dawn stretch for the steps); ducked under the voices,
-14 LUFS. Event times match scenes/monk_c06.js.

usage: python3 mix_monk_c06.py silent.mp4 out.mp4
"""
import subprocess, sys
from pathlib import Path
import numpy as np
import yaml

ROOT = Path(__file__).resolve().parents[2]
LIB, FILM = ROOT / 'sfx_library', ROOT / 'film/monk_crush'
SR, DUR = 48000, 41.9
N = int(SR * DUR)
voice, sfx, bed, music = (np.zeros((N, 2), np.float32) for _ in range(4))
# times shared with scenes/monk_c06.js
SNIPS = [.35, .7, 1.48, 4.9, 5.8, 7.0, 8.2, 9.3, 33.66]
TICK0, TICKD = 31.35, .165
T_SLAP = 33.6
CLIMB = [33.8 + i * .42 for i in range(1, 6)]
TAPS = [17.46, 17.94]


def load(path, af=None):
    cmd = ['ffmpeg', '-v', 'error', '-i', str(path)] + (['-af', af] if af else []) + ['-f', 'f32le', '-ac', '2', '-ar', str(SR), '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()


def onset(x):
    m = np.abs(x).max(axis=1)
    return int(np.argmax(m > .2 * m.max())) if m.max() > 0 else 0


def place(buf, x, at, gain=1.0, dur=None, fin=.004, fout=.08, align=True, pan=0.0):
    if align:
        x = x[max(0, onset(x) - int(.004 * SR)):]
    if dur:
        x = x[:int(dur * SR)]
    x = x * gain
    n = len(x)
    if n == 0:
        return
    fi, fo = min(n, int(fin * SR)), min(n, int(fout * SR))
    if fi: x[:fi] *= np.linspace(0, 1, fi)[:, None]
    if fo: x[-fo:] *= np.linspace(1, 0, fo)[:, None]
    if pan: x = x * np.array([1 - max(0, pan), 1 + min(0, pan)], np.float32)
    s = int(at * SR); a, b = max(0, s), min(N, s + n)
    if b > a:
        buf[a:b] += x[a - s:b - s]


def loop(buf, x, t0, t1, gain, fin=.3, fout=.5):
    need, out = int((t1 - t0) * SR), []
    while sum(len(o) for o in out) < need:
        out.append(x)
    place(buf, np.concatenate(out)[:need], t0, gain, fin=fin, fout=fout, align=False)


L = lambda p, af=None: load(LIB / p, af)
st = lambda m: np.stack([m, m], 1).astype(np.float32)
tt = lambda d: np.arange(int(d * SR)) / SR
rng = np.random.default_rng(4176)
env = lambda t, a, d: np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / d)


def bandnoise(d, lo, hi):
    n = rng.standard_normal(int(d * SR)); f = np.fft.rfft(n); fr = np.fft.rfftfreq(len(n), 1 / SR); f[(fr < lo) | (fr > hi)] = 0
    x = np.fft.irfft(f, len(n)); return x / (np.abs(x).max() + 1e-9)


def tick(f=2600, d=.05):
    t = tt(d); return st((np.sin(2 * np.pi * f * t) * .6 + bandnoise(d, 1500, 6000) * .4) * env(t, .001, .012))


def ting(f=2093, d=1.2):
    t = tt(d); x = sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t / (d / k ** .7)) for k, a in [(1, 1), (2.76, .5), (5.4, .25)]); return st(x * env(t, .002, 9) / 1.6)


def swish(d=.18, lo=900, hi=6000):
    t = tt(d); return st(bandnoise(d, lo, hi) * np.sin(np.pi * t / d) ** 2 * .7)


def snip():   # tiny bonsai scissors: two bright metal ticks 25 ms apart over a short shear hiss
    t = tt(.09); x = bandnoise(.09, 3000, 11000) * env(t, .001, .02) * .5
    for dt, f in ((0, 5200), (.025, 6100)):
        tk = np.zeros_like(t); m = t >= dt; tk[m] = np.sin(2 * np.pi * f * (t[m] - dt)) * env(t[m] - dt, .0005, .008); x = x + tk
    return st(x * .7)


def wood(f=520, d=.18):   # a wooden knock (sandal on stone, a tap)
    t = tt(d); return st((np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 2.3 * t)) * env(t, .001, .03) * .6 + bandnoise(d, 300, 3000) * env(t, .001, .01) * .4)


def chimes(n=4, seed=0):   # glass wind chimes: a few random high bell partials
    r = np.random.default_rng(seed); out = np.zeros((int(2.6 * SR), 2), np.float32)
    for i in range(n):
        x = ting(r.choice([2349, 2637, 2960, 3136, 3520]), 1.8); s = int(r.uniform(0, .9) * SR); out[s:s + len(x)] += x[:len(out) - s] * r.uniform(.4, .8)
    return out


def caw(d=.32, f0=520):   # a crow: a harsh nasal sawtooth with a falling pitch through a formant
    t = tt(d); f = f0 * (1.1 - .25 * t / d); ph = np.cumsum(f) / SR; saw = 2 * (ph % 1) - 1
    spec = np.fft.rfft(saw); fr = np.fft.rfftfreq(len(saw), 1 / SR); spec *= np.exp(-((fr - 1300) / 500) ** 2) + .6 * np.exp(-((fr - 2600) / 700) ** 2)
    x = np.fft.irfft(spec, len(saw)); x /= np.abs(x).max() + 1e-9; x += bandnoise(d, 800, 4000) * .25
    return st(x * np.sin(np.pi * np.minimum(1, t / d)) ** .6 * .45)


def hum(d, f=118):   # the empty cable on its pylons: a low hum with a slow beat
    t = tt(d); x = sum(a * np.sin(2 * np.pi * f * k * t + k) for k, a in [(1, 1), (2, .5), (3, .25), (4.02, .12)]) * (1 + .25 * np.sin(2 * np.pi * .7 * t))
    return st(x / 2.4)


def flutter(d):   # paper in the wind
    t = tt(d); return st(bandnoise(d, 900, 7000) * (.3 + .7 * np.abs(np.sin(2 * np.pi * 7 * t + np.sin(2 * np.pi * 1.3 * t)))) * .35)


# ---------------------------------------------------------------- voices (the shot table audio blocks: the narration prelaps its pictures)
for s in yaml.safe_load(open(FILM / 'shots/c06.yml')):
    for a in s.get('audio') or []:
        x = load(FILM / 'lines' / a['file']); seg = x[int(a['start'] * SR):int(a['end'] * SR)]
        place(voice, seg, s['t0'] + a['at'], 1.0, fin=.01, fout=.03, align=False)

# ---------------------------------------------------------------- music: temple_calm (the c01 cue), the house stretch then the dawn stretch
calmA = L('generated/monk_c01_temple_calm_a.mp3', 'lowpass=f=5000')
calmB = L('generated/monk_c01_temple_calm_b.mp3')
place(music, calmA[int(40 * SR):], 0.0, .55, dur=33.75, fin=.8, fout=.25, align=False)
place(music, calmB[int(12 * SR):], 33.62, .75, dur=DUR - 33.62, fin=.08, fout=1.2, align=False)
# the vow: the music thins to almost nothing (the chimes go still, one far crow), back in on "zero"
t = np.arange(N) / SR
vow = 1 - .75 * np.clip((t - 23.4) / .5, 0, 1) * (1 - np.clip((t - 30.3) / .6, 0, 1))
music *= vow[:, None].astype(np.float32)
vl = np.abs(voice).max(1); k = int(.02 * SR); vl = np.convolve(vl, np.ones(k) / k, 'same'); duck = 1 - .6 * np.clip(vl * 6, 0, 1)
music *= np.convolve(duck, np.ones(int(.25 * SR)) / int(.25 * SR), 'same').astype(np.float32)[:, None]

# ---------------------------------------------------------------- beds
birds = L('nature/fs434024_Bird_Robin_Isolated.ogg', 'volume=0.5,highpass=f=1500')
loop(bed, birds, 0.0, 23.6, .35, fin=.4, fout=.6)                                                       # the garden in the morning
loop(bed, birds, 31.2, 33.7, .25, fin=.3, fout=.05)
wind = L('wind/fs575243_wind_howl_window_slow_08.mp3.ogg', 'lowpass=f=1600')
loop(bed, wind, 33.7, DUR, .55, fin=.05, fout=.8)                                                       # the mountain
place(bed, hum(DUR - 39.25), 39.25, .16, fin=.5, fout=.6, align=False)                                  # s020 the cable hums behind him

# ---------------------------------------------------------------- events: the house
for at in SNIPS: place(sfx, snip(), at, .55 if at < 33 else .45, align=False)                         # the bonsai scissors
place(sfx, chimes(3, 1), .05, .3, align=False)                                                           # wind chimes
place(sfx, chimes(4, 2), 3.35, .3, align=False)
place(sfx, chimes(3, 3), 6.4, .22, align=False, fout=.4)
place(sfx, chimes(2, 4)[:int(.35 * SR)], 9.9, .25, align=False, fout=.15)                             # ... and they stop on "girl"
place(sfx, tick(3600, .04), 2.62, .35, align=False); place(sfx, ting(4186, .5), 2.66, .12, align=False)   # the ring click and glint
place(sfx, ting(3136, .7), 3.74, .3, align=False)                                                        # the wink twinkle
place(sfx, wood(480, .2), 5.05, .7, align=False); place(sfx, wood(520, .15), 5.22, .4, align=False)     # a sandal tap
place(sfx, swish(.12, 600, 3000), 9.98, .45, align=False)                                                # the hand jerks up
place(sfx, L('house/fs734598_Leather_-_Creak_soft.ogg'), 10.12, .3, dur=.5, fout=.2)                   # ... grabbed and pulled down
place(sfx, L('generated/t01_floor_creak.mp3', 'asetrate=48000*1.5,aresample=48000,highpass=f=400'), 13.5, .45, dur=.45, fout=.15)   # the drawer
place(sfx, L('generated/monk_c01_temple_bell.mp3', 'lowpass=f=1800'), 14.3, .22, dur=3.4, fin=.05, fout=1.4)   # a soft gong for the photo
for at in TAPS: place(sfx, wood(1100, .06), at, .55, align=False)                                       # two taps on paper
place(sfx, L('generated/monk_c01_beads_click.mp3'), 20.15, .45, dur=.5)                                 # the beads slip off
place(sfx, L('generated/monk_c01_beads_click.mp3'), 21.3, .7, dur=.5)                                   # ... into his palm
place(sfx, L('house/fs272015_Crumpling_Paper.ogg', 'highpass=f=700'), 21.58, .35, dur=.4, fout=.12)    # the map unfolds
place(sfx, wood(900, .05), 22.24, .3, align=False)                                                      # the thumb lands on the corner
for at in (22.62, 22.9): place(sfx, L('generated/monk_c01_beads_click.mp3'), at, .3, dur=.3)           # wound round the wrist
place(sfx, swish(.1, 1500, 6000), 22.82, .3, align=False)                                                # one finger
place(sfx, caw(.34, 480), 25.2, .14, align=False, pan=-.3); place(sfx, caw(.3, 500), 25.62, .1, align=False, pan=-.3)   # one far crow
place(sfx, ting(2637, 1.4), 30.38, .45, align=False)                                                     # the zero: ting
for i in range(9): place(sfx, tick(1900, .045), TICK0 + i * TICKD, .4, align=False)                   # nine clock ticks
place(sfx, ting(3520, .5), 32.72, .25, align=False)                                                      # the pink sparkle
place(sfx, L('whoosh/fs812689_Sound_Design_Elements_Whoosh_SFX_052.ogg'), T_SLAP - .12, .4, dur=.25)    # the strike
place(sfx, L('impact/fs753425_Hits_Fight_-_Hand_fight_slapping.ogg'), T_SLAP, 1.0, dur=.45)            # SLAP
# ---------------------------------------------------------------- events: the steps
for i, at in enumerate(CLIMB[:4]): place(sfx, L('impact/fs422754_Landing_Stone_2.wav.ogg', 'highpass=f=250'), at, .3, dur=.25, pan=.1 * (-1) ** i)   # footsteps on stone
place(sfx, L('generated/monk_c01_pigeon_wings.mp3'), 33.95, .35, dur=1.0)                               # the crows lift off
for at, f in ((33.98, 520), (34.12, 470), (34.4, 540)): place(sfx, caw(.3, f), at, .3, align=False, pan=.2)
for i in range(4): place(sfx, tick(2400, .03), 33.86 + i * .2, .18, align=False)                      # odometer 10, 20, 30
for i in range(12): place(sfx, tick(2600 + 40 * i, .025), 34.72 + i * .04, .12, align=False)          # ... rolling up to 1,000
place(sfx, ting(2093, .9), 35.22, .3, align=False)                                                       # 1,000
place(sfx, flutter(1.6), 35.45, .5, fin=.1, fout=.3, align=False)                                        # the map flutters in the wind
place(sfx, swish(.9, 2500, 9000), 37.85, .22, align=False); place(sfx, tick(3000, .03), 38.6, .25, align=False)   # the blueprint line draws, "11 km"
for at, f in ((38.2, 460), (38.55, 500)): place(sfx, caw(.28, f), at, .08, align=False, pan=-.4)       # crows far below
place(sfx, L('nature/fs434024_Bird_Robin_Isolated.ogg', 'highpass=f=1500'), 40.3, .4, dur=1.0, fout=.3)   # one bird call

mix = voice * 1.25 + sfx * 0.2 + bed * 0.35 + music * .15   # user 2026-12-17: music barely audible; sound effects 12 dB under the first mixes; voices louder
mix /= max(1.0, np.abs(mix).max() / .95)

if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit('python3 mix_monk_c06.py silent.mp4 out.mp4')
    raw = Path(sys.argv[2]).with_suffix('.f32')
    def lufs(x):
        raw.write_bytes(x.astype(np.float32).tobytes())
        m = subprocess.run(['ffmpeg', '-hide_banner', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', str(raw), '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr
        return float(m[m.rindex('I:'):].split()[1])
    out = mix.copy()
    for _ in range(3):
        out = mix * 10 ** ((-14 - lufs(mix)) / 20) if _ == 0 else out * 10 ** ((-14 - lufs(out)) / 20)
        t_, c = .55, .8; a_ = np.abs(out); k = a_ > t_
        out[k] = np.sign(out[k]) * (t_ + (c - t_) * np.tanh((a_[k] - t_) / (c - t_)))
    print('LUFS', round(lufs(out), 2))
    raw.write_bytes(out.astype(np.float32).tobytes())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', sys.argv[1], '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', str(raw),
                    '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '224k', '-t', str(DUR), '-movflags', '+faststart', sys.argv[2]], check=True)
    raw.unlink(); print('ok', sys.argv[2])
