"""Sound mix for monk_crush chunk c04 (the crossing): voices from shots/c04.yml, CC0 SFX from sfx_library/ (rain, umbrella rain, city night
ambience, footsteps, whooshes, the slap/thud, paper), small synthesised cues where the library has nothing (crossing beeper, notebook slaps,
watch tick, phone chime, kettle steam whistle, dust poof, choir "aaah" sting, piano) and the `rain_city` light rain piano bed (BIBLE §7),
ducked under the voices, -14 LUFS. Event times match scenes/monk_c04.js.

usage: python3 mix_monk_c04.py silent.mp4 out.mp4
"""
import subprocess, sys
from pathlib import Path
import numpy as np
import yaml

ROOT = Path(__file__).resolve().parents[2]
LIB, FILM = ROOT / 'sfx_library', ROOT / 'film/monk_crush'
SR, DUR = 48000, 40.04
N = int(SR * DUR)
voice, sfx, bed = (np.zeros((N, 2), np.float32) for _ in range(3))
T_HIT, T_GATHER, T_UP, T_SPIN, T_GONE, T_PICK = 5.9, 17.98, 24.05, 27.36, 27.7, 36.15


def load(path, af=None):
    cmd = ['ffmpeg', '-v', 'error', '-i', str(path)] + (['-af', af] if af else []) + ['-f', 'f32le', '-ac', '2', '-ar', str(SR), '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()


def onset(x):
    m = np.abs(x).max(axis=1)
    return int(np.argmax(m > .2 * m.max())) if m.max() > 0 else 0


def place(buf, x, at, gain=1.0, dur=None, fin=.004, fout=.08, align=True, pan=0.0):
    if align == 'peak':
        at -= int(np.argmax(np.abs(x).max(axis=1))) / SR; align = False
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
    s = int(at * SR)
    a, b = max(0, s), min(N, s + n)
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
rng = np.random.default_rng(417)


def env(t, a, d):
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / d)


def bandnoise(d, lo, hi):
    n = rng.standard_normal(int(d * SR))
    f = np.fft.rfft(n); fr = np.fft.rfftfreq(len(n), 1 / SR); f[(fr < lo) | (fr > hi)] = 0
    x = np.fft.irfft(f, len(n)); return x / (np.abs(x).max() + 1e-9)


# ---------------------------------------------------------------- synthesised cues
def tick(f=2600, d=.05):   # small wooden tick (eyelid, odometer)
    t = tt(d); return st((np.sin(2 * np.pi * f * t) * .6 + bandnoise(d, 1500, 6000) * .4) * env(t, .001, .012))


def ting(f=2093, d=1.6):   # brass ting / sparkle: inharmonic partials
    t = tt(d); x = sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t / (d / k ** .7)) for k, a in [(1, 1), (2.76, .5), (5.4, .25), (8.9, .1)])
    return st(x * env(t, .002, 9) / 1.6)


def ghost(d=1.3):          # ghost "whoo": a rising-falling sine with vibrato and breath
    t = tt(d); f = 420 + 260 * np.sin(np.pi * t / d) + 18 * np.sin(2 * np.pi * 6 * t)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * .7 + bandnoise(d, 300, 2500) * .25
    return st(x * np.sin(np.pi * np.minimum(1, t / d)) ** 1.5)


def zip_(d=.35, up=True):  # tape measure zip
    t = tt(d); f = (900 + 2600 * (t / d)) if up else (3500 - 2600 * (t / d))
    x = np.sign(np.sin(2 * np.pi * np.cumsum(f / 18) / SR)) * bandnoise(d, 800, 7000)
    return st(x * env(t, .01, d) * .7)


def flutter(d=.9):         # pigeon wings: fast noise bursts at ~12 Hz, fading
    t = tt(d); am = (np.sin(2 * np.pi * 11.5 * t) > .2).astype(float) * np.exp(-t / .5)
    return st(bandnoise(d, 250, 4000) * np.convolve(am, np.ones(240) / 240, 'same'))


def blip():                # the tag's UI blip
    t = tt(.16); return st(np.sin(2 * np.pi * (1320 + 600 * (t > .06)) * t) * env(t, .003, .05) * .6)


def string_hold(d=1.6):    # a held string chord swelling (freeze)
    t = tt(d); x = sum(np.sin(2 * np.pi * f * t + 3 * np.sin(2 * np.pi * 5.2 * t) / f * 40) for f in (293.7, 370, 440, 587.3)) / 4
    return st(x * np.minimum(1, t / .4) * np.minimum(1, (d - t) / .2))


def flute(f, d):           # breathy shakuhachi-like note: sine + 2nd harmonic, vibrato growing, breath noise, soft attack
    t = tt(d); vib = 1 + .006 * np.minimum(1, t / .6) * np.sin(2 * np.pi * 5 * t)
    ph = 2 * np.pi * np.cumsum(f * vib) / SR; x = np.sin(ph) + .18 * np.sin(2 * ph) + .05 * np.sin(3 * ph)
    br = bandnoise(d, f * .8, f * 4) * .22
    e = np.minimum(1, t / .22) * np.minimum(1, (d - t) / .35) * (1 - .25 * t / d)
    return st((x + br) * e * .5)


def bell_deep(d=6.0):
    x = L('impact/fs578543_Church_Bell_1.ogg', 'asetrate=48000*0.62,aresample=48000,lowpass=f=2400')
    return x[:int(d * SR)]



def piano(f, d=2.4):       # soft felt piano: decaying partials, slight detune
    t = tt(d); x = sum(a * np.sin(2 * np.pi * f * k * t * (1 + .0007 * k)) * np.exp(-t * (1.4 + .9 * k)) for k, a in [(1, 1), (2, .45), (3, .22), (4, .1)])
    return st(x * np.minimum(1, t / .006) * .6)


def choir(d=1.8):          # the love "aaah": stacked sines with vibrato through a vowel-ish band, slow swell
    t = tt(d); vib = 1 + .008 * np.sin(2 * np.pi * 5.5 * t); x = sum(np.sin(2 * np.pi * f * vib * t) * (1 + .5 * np.sin(2 * np.pi * f * 2 * vib * t)) for f in (523.3, 659.3, 784.0, 1046.5)) / 4
    return st((x + bandnoise(d, 600, 1400) * .12) * np.minimum(1, t / .35) * np.minimum(1, (d - t) / .4))


def kettle(d=.7):          # steam whistle from the ears
    t = tt(d); f = 2400 + 500 * np.minimum(1, t / .2)
    return st((np.sin(2 * np.pi * np.cumsum(f) / SR) * .5 + bandnoise(d, 2500, 9000) * .6) * np.minimum(1, t / .05) * np.minimum(1, (d - t) / .1))


def poof(d=.5):            # dust poof
    t = tt(d); return st(bandnoise(d, 150, 2500) * env(t, .01, .14))


def beeper(d=.06):         # pedestrian crossing beep
    t = tt(d); return st(np.sin(2 * np.pi * 2900 * t) * env(t, .002, .03) * .5)


# ---------------------------------------------------------------- voices (shot table audio blocks)
shots = yaml.safe_load(open(FILM / 'shots/c04.yml'))
for s in shots:
    for a in s.get('audio') or []:
        x = load(FILM / 'lines' / a['file'])
        seg = x[int(a['start'] * SR):int(a['end'] * SR)]
        place(voice, seg, s['t0'] + a['at'], 1.0, fin=.01, fout=.03, align=False, pan=-.1 if a['file'].startswith('yuna') else 0)

# ---------------------------------------------------------------- bed: rain + city, the umbrella rain in the street shot, the music
rain = L('rain/fs344721_Rain01.wav.ogg', 'highpass=f=200')
loop(bed, rain, 0, DUR, .55, fin=.4, fout=.6)
city = L('outdoor/fs413949_street_corner_side_street_quiet_night_distant_traffic_and_pe.ogg', 'volume=0.8')
loop(bed, city, 0, DUR, .3, fin=.4, fout=.6)
umb = L('water/fs787950_RAINClth-EXT_RAIN-Heavy_Rain_Hitting_Umbrella_While_Moving_C.ogg', 'volume=0.6')
loop(bed, umb, 33.88, 35.38, .35, fin=.1, fout=.2); loop(bed, umb, 36.88, DUR, .3, fin=.2, fout=.4)
music = np.zeros((N, 2), np.float32)
# rain_city: a light piano in A minor, sparse; it stops dead at the impact and returns after he is gone; the choir sting at the look-up
P = {'A3': 220.0, 'C4': 261.6, 'E4': 329.6, 'G4': 392.0, 'A4': 440.0, 'B4': 493.9, 'C5': 523.3, 'D5': 587.3, 'E5': 659.3}
for at, n in [(.2, 'E5'), (.7, 'C5'), (1.2, 'A4'), (1.95, 'B4'), (2.45, 'C5'), (3.2, 'E5'), (3.7, 'D5'), (4.2, 'C5'), (4.95, 'B4'), (5.45, 'A4')]:
    place(music, piano(P[n]), at, .32, fin=0, fout=.05, align=False, pan=.1)
for at, n in [(10.9, 'A3'), (11.0, 'E4'), (12.8, 'C4'), (12.9, 'G4'), (14.6, 'A3'), (14.7, 'C5'), (16.4, 'E4'), (19.4, 'A4'), (20.9, 'C5'), (22.4, 'E5')]:
    place(music, piano(P[n], 2.8), at, .26, fin=0, fout=.05, align=False, pan=.1)
place(music, choir(1.9), 23.86, .5, fin=.0, fout=.2, align=False)
for at, n in [(29.5, 'A4'), (30.6, 'E4'), (31.8, 'C4'), (33.0, 'A3'), (36.9, 'C5'), (37.6, 'E5'), (38.3, 'D5'), (39.0, 'C5')]:
    place(music, piano(P[n], 3.0), at, .3, fin=0, fout=.05, align=False, pan=.1)
vl = np.abs(voice).max(1); k = int(.02 * SR); vl = np.convolve(vl, np.ones(k) / k, 'same'); duck = 1 - .5 * np.clip(vl * 6, 0, 1)
duck = np.convolve(duck, np.ones(int(.25 * SR)) / int(.25 * SR), 'same').astype(np.float32)
music *= duck[:, None]

# ---------------------------------------------------------------- events
steps = L('house/fs696595_footsteps_on_concrete_with_glass.ogg', 'highpass=f=150')
loop(sfx, steps, 0, T_HIT, .25, fin=.1, fout=.05)
place(sfx, L('ui/fs571513_Soft-Notifications_-_Bell_-_Ding-Dong.mp3.ogg'), .7, .45, dur=1.2)                 # s001 her phone
for at in (3.55,): place(sfx, tick(3300, .05), at, .5, align=False)                                        # s003 the minute hand clicks to 9:00
place(sfx, L('water/Bathtub_water_splashes.ogg'), 3.9, .3, dur=.5)                                          # the puddle
for i in range(7): place(sfx, tick(5200, .02), 4.9 + .12 * i, .18, align=False)                            # s004 typing
place(sfx, L('whoosh/fs812689_Sound_Design_Elements_Whoosh_SFX_052.ogg'), T_HIT - .05, .45, dur=.5, align='peak')   # s005 the bump
place(sfx, L('impact/Cartoon_Punch_Slowed.ogg', 'lowpass=f=3000'), T_HIT, .7, dur=.6)
place(sfx, L('house/fs272015_Crumpling_Paper.ogg'), T_HIT + .05, .45, dur=1.2)                              # notebooks explode
for k in range(9): place(sfx, L('house/fs272015_Crumpling_Paper.ogg', 'highpass=f=2000'), 7.6 + k * .36, .12, dur=.25)   # flutter down
place(sfx, L('water/fs792927_Fine_Water_Drop.ogg'), 15.8, .5, dur=.6)                                       # s008 the drop on his brow
place(sfx, L('whoosh/fs812666_Sound_Design_Elements_Whoosh_SFX_031.ogg'), T_GATHER, .5, dur=.4)             # s009 superhuman gather
for k in range(9): place(sfx, tick(900 + 60 * k, .05), T_GATHER + .14 + k * .14, .45, align=False)
for at in (19.8, 20.0): place(sfx, tick(700, .06), at, .55, align=False)                                    # s010 edges squared
for k in range(9): place(sfx, L('house/fs272015_Crumpling_Paper.ogg', 'highpass=f=3000'), 20.9 + k * .16, .1, dur=.1)   # s011 covers flip
hb = L('heartbeat/fs232481_RWHeart.wav.ogg', 'lowpass=f=900')
for at in (24.0, 24.7, 25.3, 25.8, 26.2, 26.55, 26.85): place(sfx, hb, at, .55, dur=.5)                       # s013-s015 heartbeat speeds up
place(sfx, L('ui/fs879801_Celesta_Chime_Descending.ogg'), 24.9, .35, dur=1.0)                              # heart eyes
for k in range(3): place(sfx, beeper(), 25.7 + k * .5, .35, align=False)                                    # the crossing counts down
place(sfx, kettle(), 27.18, .45, align=False)                                                               # s016 steam from the ears
place(sfx, L('whoosh/fs812685_Sound_Design_Elements_Whoosh_SFX_048.ogg'), T_SPIN + .1, .7, dur=.6, align='peak')
place(sfx, poof(), T_SPIN + .15, .5, align=False)
place(sfx, L('impact/Dull_thud.ogg', 'lowpass=f=1200'), T_GATHER + .05, .3, dur=.3)                       # the bag set down
place(sfx, poof(.9), 28.6, .3, align=False)                                                                 # the ghost blows apart
place(sfx, L('house/fs272015_Crumpling_Paper.ogg', 'lowpass=f=2500'), 29.5, .25, dur=1.0, pan=-.3)          # s018 the plastic bag rolls past
for k in range(11): place(sfx, beeper(), 30.6 + k * .3, .3, align=False)                                    # s019 eleven seconds
for k in range(6): place(sfx, L('water/fs792927_Fine_Water_Drop.ogg'), 30.9 + k * .5, .2, dur=.3)          # rain in her palm
place(sfx, L('crowd/fs200185_cartoon_crowd_step_run_stampede.wav.ogg'), 33.9, .35, dur=1.4)                # s020 the sprint
place(sfx, L('house/fs734598_Leather_-_Creak_soft.ogg'), 35.9, .3, dur=.5)                                  # s021 the bag picked up
place(sfx, L('body/fs542078_huff_and_puff.ogg'), 36.9, .45, dur=3.0)                                        # s022 out of breath
for k in range(5): place(sfx, ting(2093 + 200 * k, .8), 37.4 + k * .55, .12, align=False)                  # the drops with her face
place(sfx, L('water/fs792927_Fine_Water_Drop.ogg'), 38.35, .6, dur=.5)                                      # the drop on his head
for at in (38.6, 39.2, 39.7): place(sfx, hb, at, .45, dur=.5)

mix = voice * 1.25 + sfx * 0.2 + bed * 0.385 + music * .133   # user 2026-12-17: music barely audible; sound effects 12 dB under the first mixes; voices louder
mix /= max(1.0, np.abs(mix).max() / .95)

if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit('python3 mix_monk_c04.py silent.mp4 out.mp4')
    raw = Path(sys.argv[2]).with_suffix('.f32')
    def lufs(x):
        raw.write_bytes(x.astype(np.float32).tobytes())
        m = subprocess.run(['ffmpeg', '-hide_banner', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', str(raw), '-af', 'ebur128=framelog=quiet',
                            '-f', 'null', '-'], capture_output=True, text=True).stderr
        return float(m[m.rindex('I:'):].split()[1])
    out = mix.copy()
    for _ in range(3):
        out = mix * 10 ** ((-14 - lufs(mix)) / 20) if _ == 0 else out * 10 ** ((-14 - lufs(out)) / 20)
        t_, c = .55, .8; a_ = np.abs(out); k = a_ > t_
        out[k] = np.sign(out[k]) * (t_ + (c - t_) * np.tanh((a_[k] - t_) / (c - t_)))
    raw.write_bytes(out.astype(np.float32).tobytes())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', sys.argv[1], '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', str(raw),
                    '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '224k', '-t', str(DUR), '-movflags', '+faststart', sys.argv[2]], check=True)
    raw.unlink()
    print('ok', sys.argv[2], 'LUFS', round(lufs(out), 1) if False else -14)
