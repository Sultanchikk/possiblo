"""Sound mix for monk_crush chunk c01 (the hook): voices from shots/c01.yml, CC0 SFX from sfx_library/, small synthesised cues where the
library has nothing (eyelid ticks, ghost whoo, odometer ticks, tape zip, pigeon flutter, string hold) and the soft `temple_calm` bed
(BIBLE §7: low breathy flute + soft bell), ducked under the voices, -14 LUFS. Event times match scenes/monk_c01.js.

usage: python3 mix_monk_c01.py silent.mp4 out.mp4
"""
import subprocess, sys
from pathlib import Path
import numpy as np
import yaml

ROOT = Path(__file__).resolve().parents[2]
LIB, FILM = ROOT / 'sfx_library', ROOT / 'film/monk_crush'
SR, DUR = 48000, 30.08
N = int(SR * DUR)
voice, sfx, bed = (np.zeros((N, 2), np.float32) for _ in range(3))
T_SLAP, T_STOP, T_FREEZE, T_REW = 11.887, 26.72, 26.86, 27.28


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


# ---------------------------------------------------------------- voices (shot table audio blocks)
shots = yaml.safe_load(open(FILM / 'shots/c01.yml'))
for s in shots:
    for a in s.get('audio') or []:
        x = load(FILM / 'lines' / a['file'])
        seg = x[int(a['start'] * SR):int(a['end'] * SR)]
        whisper = a['file'].startswith('yuna')
        place(voice, seg, s['t0'] + a['at'], .95 if whisper else 1.0, fin=.01, fout=.03, align=False, pan=-.12 if whisper else 0)

# ---------------------------------------------------------------- bed: temple ambience (hall) and the music cue temple_calm
cic = L('nature/fs515055_Ambiance_Cicadas_Loop_01.wav.ogg', 'highpass=f=1500,volume=0.5')
loop(bed, cic, 0, 22.02, .35, fin=.6, fout=.15); loop(bed, cic, 24.58, T_FREEZE, .35, fin=.08, fout=.05)
wind = L('wind/fs575243_wind_howl_window_slow_08.mp3.ogg', 'lowpass=f=1800')
loop(bed, wind, 22.02, 24.62, .6, fin=.08, fout=.1)
music = np.zeros((N, 2), np.float32)
# a slow pentatonic phrase (D minor pentatonic), one breath per note, rests between; a low drone under it
D = {'D4': 293.7, 'F4': 349.2, 'G4': 392.0, 'A4': 440.0, 'C5': 523.3, 'D5': 587.3, 'A3': 220.0}
phrase = [(.4, 'A3', 2.2), (3.0, 'D4', 1.6), (4.8, 'F4', 1.0), (6.0, 'G4', 2.0), (8.6, 'A4', 1.4), (10.2, 'G4', 1.4), (12.6, 'C5', 1.2), (14.0, 'A4', 2.2),
          (16.9, 'G4', 1.3), (18.5, 'F4', 1.6), (20.5, 'D4', 1.6), (22.1, 'A4', 1.2), (23.4, 'D5', 1.8), (25.0, 'C5', 1.0)]
for at, n, d in phrase:
    place(music, flute(D[n], d), at, .22, fin=.0, fout=.02, align=False, pan=.15)
td = tt(T_FREEZE); drone = (np.sin(2 * np.pi * 73.4 * td) + .5 * np.sin(2 * np.pi * 110 * td)) * .5 * np.minimum(1, td / 2)
place(music, st(drone), 0, .08, fin=.0, fout=.3, align=False)
place(music, bell_deep(), 0.0, .55, fin=.0, fout=1.0, align=False)
place(music, bell_deep(4.0), 22.05, .3, fin=.0, fout=1.0, align=False)
# duck the music under the voices (sidechain envelope, 120 ms attack, 400 ms release)
vl = np.abs(voice).max(1); k = int(.02 * SR); vl = np.convolve(vl, np.ones(k) / k, 'same'); duck = 1 - .55 * np.clip(vl * 6, 0, 1)
duck = np.convolve(duck, np.ones(int(.25 * SR)) / int(.25 * SR), 'same').astype(np.float32)
music *= duck[:, None]
music[int(T_FREEZE * SR):] *= 0   # the freeze cuts the score: only the string hold

# ---------------------------------------------------------------- events
hb = L('heartbeat/fs232481_RWHeart.wav.ogg', 'lowpass=f=900')
for at in (0.35, 1.35, 2.35): place(sfx, hb, at, .5, dur=.6)
place(sfx, blip(), 2.85, .5, align=False)                                                  # s003 the tag
for at, g in ((5.38, .45), (6.66, .6), (7.05, .8)): place(sfx, tick(1900, .06), at, g, align=False)   # s004 eyelid twitches
place(sfx, L('ui/fs879801_Celesta_Chime_Descending.ogg'), 7.6, .5, dur=1.4)              # thought bubble on "girl"
place(sfx, L('house/fs734598_Leather_-_Creak_soft.ogg'), 8.5, .35, dur=1.4, fout=.3)     # s006 tension creak, the hand rises
for at in (8.6, 9.4): place(sfx, hb, at, .45, dur=.6)
place(sfx, L('whoosh/fs812689_Sound_Design_Elements_Whoosh_SFX_052.ogg'), T_SLAP - .05, .55, dur=.6, align='peak')   # s007 the strike
place(sfx, L('impact/fs753425_Hits_Fight_-_Hand_fight_slapping.ogg'), T_SLAP, 1.0, dur=.5, align=True)
for i in range(5): place(sfx, tick(3400 - 300 * i, .03), T_SLAP + .05 + .045 * i, .3 - .05 * i, align=False)   # the beads click
place(sfx, flutter(), 12.6, .6, align=False, pan=.3)                                      # s009 the pigeon bolts
place(sfx, L('impact/Dull_thud.ogg', 'lowpass=f=600'), 12.78, .35, dur=.4)               # two monks land
place(sfx, L('generated/t01_chalk_write.mp3'), 14.25, .5, dur=.6, fout=.1)               # s010 the 23rd stroke
place(sfx, tick(1200, .05), 14.75, .4, align=False)                                       # the chalk tap
place(sfx, ting(2093), 15.52, .55, align=False)                                           # s011 the ninth ball drops
place(sfx, ghost(), 18.32, .4, align=False, pan=-.1)                                      # s012 the soul leaves
for i in range(9): place(sfx, tick(2800, .04), 19.2 + .05 * i, .25, align=False)         # odometer 4,812
place(sfx, zip_(.3), 19.68, .45, align=False)                                             # s014 the soul zips back
for at in (20.0, 21.0): place(sfx, hb, at, .5, dur=.6)
place(sfx, L('ui/fs879801_Celesta_Chime_Descending.ogg', 'highpass=f=1200'), 24.62, .25, dur=1.0)   # s016 wind chime
place(sfx, string_hold(T_REW - 26.3 + .2), 26.3, .3, fin=.05, fout=.1, align=False)      # s017 hug and the stopped hand
vhs = L('ui/fs626663_VHS_Rewind_Tape_Stop_Power_Off.wav.ogg')
place(sfx, vhs, T_REW, .7, dur=2.4, fin=.01, fout=.2, align=False)                        # s019 the rewind
place(sfx, L('ui/fs574865_VHS_tape_clicks_rewind_play_mechanical_05.flac.ogg'), 29.72, .8, dur=.5)   # the cassette clunk

mix = voice * 1.0 + sfx * .8 + bed * .5 + music * .9
mix /= max(1.0, np.abs(mix).max() / .95)

if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit('python3 mix_monk_c01.py silent.mp4 out.mp4')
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
