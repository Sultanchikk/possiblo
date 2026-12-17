"""Sound mix for monk_crush chunk c02 (the father, the departure, grandpa, the ramen rule): voices from shots/c02.yml, CC0 SFX from
sfx_library/, small synthesised cues (comb flicks, chain clinks, hanger ticks, honk, squeaks on glass, scrubbing) and the music cues of BIBLE §7:
`peacock_sax` (a synthesised lounge sax line) under the father, one slow sax note at the window, a soft warm bed at grandpa's, `comedy_pizzicato`
in the ramen shop; ducked under the voices, -14 LUFS. Event times match scenes/monk_c02.js.

usage: python3 mix_monk_c02.py silent.mp4 out.mp4
"""
import subprocess, sys
from pathlib import Path
import numpy as np
import yaml

ROOT = Path(__file__).resolve().parents[2]
LIB, FILM = ROOT / 'sfx_library', ROOT / 'film/monk_crush'
SR, DUR = 48000, 48.8
N = int(SR * DUR)
voice, sfx, bed, music = (np.zeros((N, 2), np.float32) for _ in range(4))
CAKE_T = [12.85, 13.05, 13.25, 13.45, 13.65]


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
rng = np.random.default_rng(4172)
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


def squeak(d=.35, f0=1400):
    t = tt(d); f = f0 + 500 * np.sin(2 * np.pi * 7 * t) + 300 * t / d; x = np.sin(2 * np.pi * np.cumsum(f) / SR) * (.5 + .5 * np.sin(2 * np.pi * 23 * t) ** 2)
    return st(x * np.sin(np.pi * t / d) * .35)


def honk(d=.45):
    t = tt(d); x = sum(np.sign(np.sin(2 * np.pi * f * t)) for f in (392, 494)) / 2; return st(x * np.minimum(1, t / .01) * np.minimum(1, (d - t) / .05) * .25)


def sax(f, d, vib=1.0):   # a lounge sax tone: sawtooth through a soft formant, breathy, vibrato growing
    t = tt(d); v = 1 + .008 * vib * np.minimum(1, t / .4) * np.sin(2 * np.pi * 5.5 * t); ph = np.cumsum(f * v) / SR
    saw = 2 * (ph % 1) - 1; spec = np.fft.rfft(saw); fr = np.fft.rfftfreq(len(saw), 1 / SR); spec *= np.exp(-((fr - 900) / 700) ** 2) + .4 * np.exp(-((fr - 2400) / 900) ** 2)
    x = np.fft.irfft(spec, len(saw)); x /= np.abs(x).max() + 1e-9; x += bandnoise(d, f, f * 6) * .08
    e = np.minimum(1, t / .06) * np.minimum(1, (d - t) / .12); return st(x * e * .5)


def pluck(f, d=.4):
    t = tt(d); x = sum(np.sin(2 * np.pi * f * k * t) / k for k in (1, 2, 3)) * np.exp(-t / .12); return st(x * .4)


# ---------------------------------------------------------------- voices (the shot table audio blocks: the narration prelaps its pictures)
for s in yaml.safe_load(open(FILM / 'shots/c02.yml')):
    for a in s.get('audio') or []:
        x = load(FILM / 'lines' / a['file']); seg = x[int(a['start'] * SR):int(a['end'] * SR)]
        place(voice, seg, s['t0'] + a['at'], 1.0, fin=.01, fout=.03, align=False)

# ---------------------------------------------------------------- music
NOTE = {'C4': 261.6, 'D4': 293.7, 'E4': 329.6, 'F4': 349.2, 'G4': 392.0, 'A4': 440.0, 'Bb4': 466.2, 'C5': 523.3, 'D5': 587.3, 'G3': 196.0, 'A3': 220.0}
riff = [(0, 'G4', .3), (.32, 'Bb4', .3), (.64, 'C5', .5), (1.2, 'Bb4', .2), (1.42, 'G4', .55), (2.1, 'F4', .3), (2.42, 'G4', .9)]
for bar in range(7):   # peacock_sax: a cheesy loop under the father (0-22.6), call and answer
    t0 = .2 + bar * 3.2
    for dt, n, d in riff: place(music, sax(NOTE[n] * (1 if bar % 2 == 0 else .89), d), t0 + dt, .2, fin=0, fout=.02, align=False, pan=.2)
place(music, sax(NOTE['D4'], 2.4, vib=2), 30.9, .22, fin=0, fout=.4, align=False)   # one slow sax note at the window
warm = L('generated/monk_c01_temple_calm_a.mp3', 'lowpass=f=4000')[int(20 * SR):]
place(music, warm, 33.36, .35, dur=6.2, fin=.6, fout=1.0, align=False)              # grandpa's: a soft warm bed
for i in range(26):   # comedy_pizzicato in the ramen shop
    place(music, pluck([NOTE['G3'], NOTE['D4'], NOTE['A3'], NOTE['E4']][i % 4] * (2 if i % 8 > 5 else 1)), 39.6 + i * .35, .5, fin=0, fout=.02, align=False)
vl = np.abs(voice).max(1); k = int(.02 * SR); vl = np.convolve(vl, np.ones(k) / k, 'same'); duck = 1 - .6 * np.clip(vl * 6, 0, 1)
music *= np.convolve(duck, np.ones(int(.25 * SR)) / int(.25 * SR), 'same').astype(np.float32)[:, None]

# ---------------------------------------------------------------- beds
place(bed, L('ui/fs574865_VHS_tape_clicks_rewind_play_mechanical_05.flac.ogg'), 0.0, .5, dur=.4)
rain = L('rain/fs344721_Rain01.wav.ogg', 'lowpass=f=6000'); loop(bed, rain, 22.62, 33.36, .45, fin=.15, fout=.3)
loop(bed, L('nature/fs434024_Bird_Robin_Isolated.ogg', 'volume=0.6'), 33.36, 39.49, .5, fin=.1, fout=.2)
loop(bed, L('water/fs493076_09_Stream_Dirty_Sewer_Dark_Trickling_Burbling_Flowing_Underw.ogg', 'lowpass=f=2500'), 39.49, DUR, .3, fin=.05, fout=.3)   # pots bubbling

# ---------------------------------------------------------------- events
for at in (.35, .6, .9): place(sfx, swish(.14, 2500, 8000), at, .35, align=False)                       # comb flicks
place(sfx, L('body/fs573148_tongue_click.ogg'), 1.32, .7, dur=.3)                                       # finger guns, tongue click
for i in range(3): place(sfx, ting(3200 + 400 * i, .4), 1.66 + .06 * i, .25, align=False)              # three chains clink on "three"
place(sfx, L('impact/Dull_thud.ogg'), 2.93, .5, dur=.4); place(sfx, swish(.3, 400, 3000), 2.9, .5, align=False)   # the wardrobe flung open
for i in range(9): place(sfx, tick(1800 + 90 * i, .04), 2.98 + i * .14, .3, align=False)              # nine hangers slide on "nine"
place(sfx, ting(2637, 1.0), 4.55, .35, align=False)                                                     # ding on "one"
place(sfx, L('ui/fs571513_Soft-Notifications_-_Bell_-_Ding-Dong.mp3.ogg'), 10.2, .6, dur=1.3)          # the doorbell
place(sfx, L('door/fs403898_uPVC_Door_Opening_And_Closing.wav.ogg'), 10.36, .4, dur=.7)
for at in CAKE_T: place(sfx, L('impact/Dull_thud.ogg', 'asetrate=48000*1.3,aresample=48000'), at + .02, .55, dur=.3)   # plonk x5
place(sfx, ting(3136, 1.2), 17.98, .45, align=False)                                                    # the wink sparkle
for i in range(7): place(sfx, L('generated/t01_poster_tear.mp3'), 18.85 + i * .21, .18, dur=.18)       # calendar sheets tear
place(sfx, honk(), 22.75, .45, align=False); place(sfx, honk(.3), 23.3, .35, align=False)              # the red sports car honks
place(sfx, L('door/fs403898_uPVC_Door_Opening_And_Closing.wav.ogg'), 27.6, .35, dur=1.0)
for i in range(4): place(sfx, tick(2300 - 200 * i, .03), 27.3 + .045 * i, .35 - .06 * i, align=False)   # the comb clatters on the shelf
place(sfx, L('engine/fs510830_Car_Reverse_Stop_Handbrake_VW_Scirocco_Engine_continues_.ogg', 'lowpass=f=3000'), 28.0, .3, dur=4.0, fout=1.5)   # the car drives off
place(sfx, swish(.45, 300, 2500), 33.5, .45, align=False)                                                # the shoji slides
place(sfx, ting(2793, 1.6), 33.7, .2, align=False); place(sfx, ting(3520, 1.4), 34.3, .15, align=False)   # wind chime
for i in range(4): place(sfx, swish(.12, 3000, 9000), 35.45 + i * .35, .3, align=False)               # time-lapse jumps
place(sfx, L('generated/t01_chalk_write.mp3'), 37.5, .3, dur=.45)                                       # pencil mark
place(sfx, L('generated/t02_light_click.mp3'), 38.6, .5, dur=.3)                                        # TV off
for i in range(10): place(sfx, swish(.08, 1500, 5000), 39.5 + i * .14, .25, align=False)              # scrubbing
place(sfx, swish(.2, 800, 4000), 41.6, .35, align=False)                                                # the postcard flips
place(sfx, swish(.5, 500, 3000), 42.1, .3, align=False)                                                 # the sleeve wipe
for a, b in ((42.95, 43.35), (43.85, 44.25), (45.3, 45.75)): place(sfx, squeak(b - a), a, .5, align=False)   # finger squeaks on glass
for at in (43.45, 44.35): place(sfx, swish(.12, 2000, 7000), at, .35, align=False)                     # strike-throughs
place(sfx, squeak(.22, 1800), 46.2, .4, align=False)                                                    # the circle
place(sfx, L('whoosh/fs812666_Sound_Design_Elements_Whoosh_SFX_031.ogg'), 47.2, .4, dur=.5)             # snap out
place(sfx, pluck(196, .6), 48.15, .6, align=False)                                                       # the chef's shrug

mix = voice * 1.25 + sfx * 0.212 + bed * 0.35 + music * .15   # user 2026-12-17: music barely audible; sound effects 12 dB under the first mixes; voices louder
mix /= max(1.0, np.abs(mix).max() / .95)

if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit('python3 mix_monk_c02.py silent.mp4 out.mp4')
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
    raw.write_bytes(out.astype(np.float32).tobytes())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', sys.argv[1], '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', str(raw),
                    '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '224k', '-t', str(DUR), '-movflags', '+faststart', sys.argv[2]], check=True)
    raw.unlink(); print('ok', sys.argv[2])
